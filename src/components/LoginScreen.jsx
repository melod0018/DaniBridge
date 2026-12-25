import React, { useState } from 'react';
import {
  KeyRound,
  GraduationCap,
  ShieldCheck,
  UserPlus,
  Trash2,
  ArrowRight,
  Sparkles,
  Copy,
  Check,
  PauseCircle,
  DoorOpen,
  X,
} from 'lucide-react';
import { COURSE_LEVELS } from '../data/courseData';
import {
  generateRandomAccessCode,
  generateRandomPassword,
  buildTeacherEmailFromName,
} from '../data/authData';
import { DaniAvatar } from './DaniAvatar';
import { DEFAULT_AVATAR_CONFIG } from '../data/avatarOptions';

export function LoginScreen({
  accounts,
  onLoginStudent,
  onDirectorGoogleLogin,
  directorAuthError = '',
}) {
  const [mode, setMode] = useState('student'); // 'student' | 'teacher' | 'director'
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusPopup, setStatusPopup] = useState(null); // { status: 'paused' | 'retired', message: string }

  // Estado del panel del director
  const [directorAuthed, setDirectorAuthed] = useState(false);
  const [dirCode, setDirCode] = useState('');
  const [dirPass, setDirPass] = useState('');
  const [dirError, setDirError] = useState('');

  const [newRole, setNewRole] = useState('student');
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [emailManuallyEdited, setEmailManuallyEdited] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newLevel, setNewLevel] = useState('Starter Kit');
  const [dirNotice, setDirNotice] = useState('');
  const [copiedCode, setCopiedCode] = useState(null);

  const handleGenerateCredentials = (roleOverride = newRole) => {
    const existingCodes = accounts.map((a) => a.code);
    setNewCode(generateRandomAccessCode(roleOverride, existingCodes));
    setNewPass(generateRandomPassword(roleOverride));
    if (roleOverride === 'teacher' && newName.trim() && !emailManuallyEdited) {
      setNewEmail(buildTeacherEmailFromName(newName));
    }
  };

  const handleCopyAccess = (acc) => {
    const roleLabel = acc.role === 'teacher' ? 'Profesor' : 'Estudiante';
    const text = `DaniBridge (${roleLabel}) - ${acc.name}\nCorreo: ${acc.email || 'Sin correo'}\nCódigo: ${acc.code}\nContraseña: ${acc.password}`;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedCode(acc.code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError('');
    setStatusPopup(null);
    setSubmitting(true);
    try {
      const expectedRole = mode === 'teacher' ? 'teacher' : 'student';
      const res = await onLoginStudent(code, password, expectedRole);
      if (!res?.ok) {
        if (
          res?.status === 'paused' ||
          res?.status === 'retired' ||
          res?.status === 'teacher_retired'
        ) {
          setStatusPopup({ status: res.status, message: res.error });
        } else {
          setError(res?.error || 'Correo, código o contraseña incorrectos.');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDirectorLogin = (e) => {
    e.preventDefault();
    setDirError('');
    if (onVerifyDirector(dirCode, dirPass)) {
      setDirectorAuthed(true);
    } else {
      setDirError('Credenciales de director inválidas.');
    }
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setDirNotice('');
    setDirError('');
    const res = onCreateStudentAccount({
      name: newName,
      email: newEmail,
      code: newCode,
      password: newPass,
      level: newLevel,
      role: newRole,
    });
    if (!res.ok) {
      setDirError(res.error);
      return;
    }
    const roleLabel = res.account.role === 'teacher' ? 'Profesor' : 'Estudiante';
    setDirNotice(`${roleLabel} ${res.account.name} (${res.account.email} · ${res.account.code}) creado correctamente.`);
    setNewName('');
    setNewEmail('');
    setEmailManuallyEdited(false);
    setNewCode('');
    setNewPass('');
  };

  return (
    <div className="db-auth-screen">
      <div className="db-auth-card">
        {/* Columna izquierda: Bienvenida con el personaje oficial de Dani */}
        <div className="db-auth-card__visual">
          <div className="db-auth-brand">
            <span>DaniBridge</span>
          </div>

          <div className="db-auth-avatar-stage">
            <DaniAvatar
              config={{ ...DEFAULT_AVATAR_CONFIG, pose: 'neutral' }}
              mode="full"
              className="db-auth-avatar-svg"
            />
          </div>

          <h2>Tu puente al inglés real</h2>
          <p>
            Ingresa con el código y contraseña que te entregó el director de la academia para crear tu personaje y construir tu camino.
          </p>
        </div>

        {/* Columna derecha: Formulario de Estudiante, Profesor o Panel de Director */}
        <div className="db-auth-card__form">
          <div className="db-auth-tabs db-auth-tabs--3">
            <button
              type="button"
              className={`db-auth-tab ${mode === 'student' ? 'db-auth-tab--active' : ''}`}
              onClick={() => {
                setMode('student');
                setCode('');
                setPassword('');
                setError('');
              }}
            >
              <KeyRound size={14} />
              <span>Soy Estudiante</span>
            </button>
            <button
              type="button"
              className={`db-auth-tab ${mode === 'teacher' ? 'db-auth-tab--active' : ''}`}
              onClick={() => {
                setMode('teacher');
                setCode('');
                setPassword('');
                setError('');
              }}
            >
              <GraduationCap size={15} />
              <span>Soy Profesor</span>
            </button>
            <button
              type="button"
              className={`db-auth-tab ${mode === 'director' ? 'db-auth-tab--active' : ''}`}
              onClick={() => {
                setMode('director');
                setDirError('');
              }}
            >
              <ShieldCheck size={14} />
              <span>Director</span>
            </button>
          </div>

          {mode === 'student' || mode === 'teacher' ? (
            <form className="db-form" onSubmit={handleLoginSubmit}>
              <h3>{mode === 'teacher' ? 'Ingreso de Profesor' : 'Ingreso de Estudiante'}</h3>
              <p className="db-form__sub">
                {mode === 'teacher'
                  ? 'Ingresa con tu código docente para personalizar tu personaje y acompañar a tus grupos.'
                  : 'Si es tu primera vez, pasarás directo al estudio para crear tu personaje.'}
              </p>

              <label className="db-field">
                <span>{mode === 'teacher' ? 'Correo o código de profesor' : 'Correo o código de estudiante'}</span>
                <input
                  type="text"
                  placeholder={
                    mode === 'teacher'
                      ? 'teacher.nombre.apellido.danibridge@gmail.com'
                      : 'tu.correo@gmail.com'
                  }
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoComplete="username"
                  required
                />
              </label>

              <label className="db-field">
                <span>Contraseña</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </label>

              {error && <div className="db-form-error">{error}</div>}

              <button
                type="submit"
                className="db-btn db-btn--primary db-btn--full db-btn--lg"
                disabled={submitting}
              >
                <span>
                  {submitting
                    ? 'Verificando...'
                    : mode === 'teacher'
                    ? 'Entrar como Profesor'
                    : 'Entrar a DaniBridge'}
                </span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <div className="db-form">
              <h3>Acceso de Dirección</h3>
              <p className="db-form__sub">
                Ingresa con tu cuenta oficial de Google para ver todos los niveles completados, explorar profesores y estudiantes activos, y confirmar ascensos de nivel.
              </p>

              {(dirError || directorAuthError) && (
                <div className="db-form-error">{dirError || directorAuthError}</div>
              )}

              <button
                type="button"
                className="db-btn db-btn--primary db-btn--full db-btn--lg"
                onClick={() => onDirectorGoogleLogin?.()}
              >
                <ShieldCheck size={17} />
                <span>Iniciar sesión con Google (Director)</span>
              </button>

              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 10, textAlign: 'center' }}>
                Acceso restringido únicamente a cuentas autorizadas de dirección.
              </p>
            </div>
          )}
        </div>
      </div>

      {statusPopup && (
        <div
          onClick={() => setStatusPopup(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'rgba(15, 23, 42, 0.62)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            animation: 'dbPopBackdrop 220ms ease-out forwards',
          }}
        >
          <style>{`
            @keyframes dbPopBackdrop {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes dbPopCard {
              from { opacity: 0; transform: scale(0.92) translateY(10px); }
              to { opacity: 1; transform: scale(1) translateY(0); }
            }
          `}</style>
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 440,
              background: '#1b2236',
              border: '1px solid rgba(148, 163, 184, 0.18)',
              color: '#f1f5f9',
              borderRadius: 20,
              padding: '30px 28px 26px',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
              animation: 'dbPopCard 280ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
          >
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setStatusPopup(null)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                padding: 4,
                borderRadius: 8,
              }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                margin: '0 auto 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  statusPopup.status === 'paused'
                    ? 'rgba(245, 158, 11, 0.16)'
                    : 'rgba(110, 196, 180, 0.16)',
                color: statusPopup.status === 'paused' ? '#f59e0b' : '#6ec4b4',
              }}
            >
              {statusPopup.status === 'paused' ? (
                <PauseCircle size={30} strokeWidth={2.1} />
              ) : (
                <DoorOpen size={28} strokeWidth={2.1} />
              )}
            </div>

            <h3 style={{ margin: '0 0 12px', fontSize: 21, fontWeight: 700, color: '#ffffff' }}>
              {statusPopup.status === 'paused'
                ? 'Cuenta en pausa'
                : statusPopup.status === 'teacher_retired'
                ? 'Acceso desactivado'
                : 'Cuenta inactiva'}
            </h3>
            <p style={{ margin: '0 0 24px', fontSize: 14.5, lineHeight: 1.65, color: '#cbd5e1' }}>
              {statusPopup.message}
            </p>
            <button
              type="button"
              onClick={() => setStatusPopup(null)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 10,
                border: 'none',
                background: '#6ec4b4',
                color: '#0f172a',
                fontSize: 14.5,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(110, 196, 180, 0.28)',
              }}
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
