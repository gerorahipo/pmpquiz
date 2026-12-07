import { useState } from 'react'
import type { FormEvent } from 'react'
import { useI18n } from '../i18n'
import { useAuth } from '../auth'
import { clearAllExamSessions } from '../lib/examSession'
import { LANGS, type UIKey } from '../i18n/translations'
import { ApiError, api } from '../api'
import type { Lang } from '../types'
import Avatar from '../components/Avatar'

type Feedback = { kind: 'ok' | 'err'; key: UIKey } | null

function errorKeyFor(err: unknown): UIKey {
  if (err instanceof ApiError) {
    if (err.status === 0) return 'errNetwork'
    if (err.status === 403) return 'errWrongPassword'
    if (err.status === 409) return 'errEmailTaken'
    if (err.status === 422) return 'errValidation'
  }
  return 'errGeneric'
}

function Message({ feedback }: { feedback: Feedback }) {
  const { t } = useI18n()
  if (!feedback) return null
  return (
    <p className={feedback.kind === 'ok' ? 'form-success' : 'auth-error'} role={feedback.kind === 'ok' ? 'status' : 'alert'}>
      {t(feedback.key)}
    </p>
  )
}

export default function Profile() {
  const { t, lang, setLang } = useI18n()
  const { user, updateUser, logout } = useAuth()

  // `user` is guaranteed by App (profile is only routed when signed in).
  const me = user!

  const [name, setName] = useState(me.displayName ?? '')
  const [nameFb, setNameFb] = useState<Feedback>(null)

  const [newEmail, setNewEmail] = useState('')
  const [emailPwd, setEmailPwd] = useState('')
  const [emailFb, setEmailFb] = useState<Feedback>(null)

  const [curPwd, setCurPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [confirmPwd, setConfirmPwd] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [pwdFb, setPwdFb] = useState<Feedback>(null)

  const [dataFb, setDataFb] = useState<Feedback>(null)
  const [confirming, setConfirming] = useState<'reset' | 'delete' | null>(null)
  const [confirmPwdValue, setConfirmPwdValue] = useState('')
  const [confirmFb, setConfirmFb] = useState<Feedback>(null)

  const [busy, setBusy] = useState(false)

  const run = async (fn: () => Promise<void>, onError: (k: UIKey) => void) => {
    setBusy(true)
    try {
      await fn()
    } catch (err) {
      onError(errorKeyFor(err))
    } finally {
      setBusy(false)
    }
  }

  const saveName = (e: FormEvent) => {
    e.preventDefault()
    setNameFb(null)
    if (name.trim().length > 80) return setNameFb({ kind: 'err', key: 'errNameTooLong' })
    void run(
      async () => {
        const r = await api.updateName(name.trim())
        updateUser(r.user)
        setName(r.user.displayName ?? '')
        setNameFb({ kind: 'ok', key: 'savedOk' })
      },
      (key) => setNameFb({ kind: 'err', key }),
    )
  }

  const saveEmail = (e: FormEvent) => {
    e.preventDefault()
    setEmailFb(null)
    void run(
      async () => {
        const r = await api.updateEmail(newEmail.trim(), emailPwd)
        updateUser(r.user, r.token)
        setNewEmail('')
        setEmailPwd('')
        setEmailFb({ kind: 'ok', key: 'emailChangedOk' })
      },
      (key) => setEmailFb({ kind: 'err', key }),
    )
  }

  const savePassword = (e: FormEvent) => {
    e.preventDefault()
    setPwdFb(null)
    if (newPwd.length < 8) return setPwdFb({ kind: 'err', key: 'errValidation' })
    if (newPwd !== confirmPwd) return setPwdFb({ kind: 'err', key: 'errPasswordMismatch' })
    if (newPwd === curPwd) return setPwdFb({ kind: 'err', key: 'errPasswordSame' })
    void run(
      async () => {
        await api.updatePassword(curPwd, newPwd)
        setCurPwd('')
        setNewPwd('')
        setConfirmPwd('')
        setPwdFb({ kind: 'ok', key: 'passwordChangedOk' })
      },
      (key) => setPwdFb({ kind: 'err', key }),
    )
  }

  const downloadData = () => {
    setDataFb(null)
    void run(
      async () => {
        const data = await api.exportData()
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `pmpquiz-data-${new Date().toISOString().slice(0, 10)}.json`
        document.body.appendChild(a)
        a.click()
        a.remove()
        URL.revokeObjectURL(url)
      },
      (key) => setDataFb({ kind: 'err', key }),
    )
  }

  const openConfirm = (kind: 'reset' | 'delete') => {
    setConfirming(kind)
    setConfirmPwdValue('')
    setConfirmFb(null)
    setDataFb(null)
  }

  const submitConfirm = (e: FormEvent) => {
    e.preventDefault()
    setConfirmFb(null)
    const kind = confirming
    void run(
      async () => {
        if (kind === 'delete') {
          await api.deleteAccount(confirmPwdValue)
          if (user) clearAllExamSessions(user.id)
          logout()
        } else {
          await api.resetProgress(confirmPwdValue)
          if (user) clearAllExamSessions(user.id)
          setConfirming(null)
          setConfirmPwdValue('')
          setDataFb({ kind: 'ok', key: 'progressResetOk' })
        }
      },
      (key) => setConfirmFb({ kind: 'err', key }),
    )
  }

  const memberSince = me.createdAt
    ? new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { dateStyle: 'long' }).format(new Date(me.createdAt.replace(' ', 'T')))
    : null

  return (
    <div className="page profile-page">
      <div className="profile-hero card">
        <Avatar displayName={me.displayName} email={me.email} size="lg" />
        <div className="profile-hero-text">
          <h1>{me.displayName || t('noDisplayName')}</h1>
          <p className="muted">{me.email}</p>
          {memberSince && <p className="muted profile-since">{t('memberSince', { date: memberSince })}</p>}
        </div>
      </div>

      <section className="card">
        <h2>{t('profileInfoTitle')}</h2>
        <form className="auth-form" onSubmit={saveName}>
          <label className="field">
            <span>{t('displayName')}</span>
            <input type="text" maxLength={80} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            <small className="field-hint">{t('displayNameHint')}</small>
          </label>
          <Message feedback={nameFb} />
          <div className="btn-row profile-actions">
            <button className="btn btn-cta" type="submit" disabled={busy || name.trim() === (me.displayName ?? '')}>
              {t('save')}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>{t('profileEmailTitle')}</h2>
        <p className="muted">{me.email}</p>
        <form className="auth-form" onSubmit={saveEmail}>
          <label className="field">
            <span>{t('newEmail')}</span>
            <input type="email" autoComplete="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
          </label>
          <label className="field">
            <span>{t('currentPassword')}</span>
            <input type="password" autoComplete="current-password" required value={emailPwd} onChange={(e) => setEmailPwd(e.target.value)} />
          </label>
          <Message feedback={emailFb} />
          <div className="btn-row profile-actions">
            <button className="btn btn-cta" type="submit" disabled={busy}>
              {t('changeEmail')}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>{t('profilePasswordTitle')}</h2>
        <form className="auth-form" onSubmit={savePassword}>
          <label className="field">
            <span>{t('currentPassword')}</span>
            <input type={showPwd ? 'text' : 'password'} autoComplete="current-password" required value={curPwd} onChange={(e) => setCurPwd(e.target.value)} />
          </label>
          <label className="field">
            <span>{t('newPassword')}</span>
            <input type={showPwd ? 'text' : 'password'} autoComplete="new-password" required minLength={8} value={newPwd} onChange={(e) => setNewPwd(e.target.value)} />
            <small className="field-hint">{t('passwordHint')}</small>
          </label>
          <label className="field">
            <span>{t('confirmPassword')}</span>
            <input type={showPwd ? 'text' : 'password'} autoComplete="new-password" required minLength={8} value={confirmPwd} onChange={(e) => setConfirmPwd(e.target.value)} />
          </label>
          <label className="check-row">
            <input type="checkbox" checked={showPwd} onChange={(e) => setShowPwd(e.target.checked)} />
            <span>{t('showPassword')}</span>
          </label>
          <Message feedback={pwdFb} />
          <div className="btn-row profile-actions">
            <button className="btn btn-cta" type="submit" disabled={busy}>
              {t('changePassword')}
            </button>
          </div>
        </form>
      </section>

      <section className="card">
        <h2>{t('profilePrefsTitle')}</h2>
        <label className="field profile-lang">
          <span>{t('languageLabel')}</span>
          <select value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      <section className="card">
        <h2>{t('profileDataTitle')}</h2>
        <p className="muted">{t('profileDataDesc')}</p>
        <div className="btn-row">
          <button className="btn btn-secondary" type="button" onClick={downloadData} disabled={busy}>
            {t('exportData')}
          </button>
        </div>
        <Message feedback={dataFb} />
      </section>

      <section className="card danger-zone">
        <h2>{t('dangerZone')}</h2>

        <div className="danger-item">
          <div>
            <strong>{t('resetProgress')}</strong>
            <p className="muted">{t('resetProgressDesc')}</p>
          </div>
          <button className="btn btn-danger" type="button" onClick={() => openConfirm('reset')} disabled={busy}>
            {t('resetProgress')}
          </button>
        </div>

        <div className="danger-item">
          <div>
            <strong>{t('deleteAccount')}</strong>
            <p className="muted">{t('deleteAccountDesc')}</p>
          </div>
          <button className="btn btn-danger" type="button" onClick={() => openConfirm('delete')} disabled={busy}>
            {t('deleteAccount')}
          </button>
        </div>

        {confirming && (
          <form className="auth-form danger-confirm" onSubmit={submitConfirm}>
            <p>
              <strong>{confirming === 'delete' ? t('deleteAccount') : t('resetProgress')}</strong> — {t('confirmWithPassword')}
            </p>
            <label className="field">
              <span>{t('password')}</span>
              <input
                type="password"
                autoComplete="current-password"
                required
                autoFocus
                value={confirmPwdValue}
                onChange={(e) => setConfirmPwdValue(e.target.value)}
              />
            </label>
            <Message feedback={confirmFb} />
            <div className="btn-row">
              <button className="btn btn-danger-solid" type="submit" disabled={busy}>
                {confirming === 'delete' ? t('confirmDelete') : t('confirmResetBtn')}
              </button>
              <button className="btn btn-secondary" type="button" onClick={() => setConfirming(null)} disabled={busy}>
                {t('cancel')}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  )
}
