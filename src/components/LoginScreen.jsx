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
  onVerifyDirector,
  onCreateStudentAccount,
  onDeleteStudentAccount,
}) {
  const [mode, setMode] = useState('student'); // 'student' | 'teacher' | 'director'
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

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

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');
    const expectedRole = mode === 'teacher' ? 'teacher' : 'student';
    const res = onLoginStudent(code, password, expectedRole);
    if (!res.ok) {
      setError(res.error);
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
              config={{ ...DEFAULT_AVATAR_CONFIG, pose: 'saludando' }}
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

              <button type="submit" className="db-btn db-btn--primary db-btn--full db-btn--lg">
                <span>{mode === 'teacher' ? 'Entrar como Profesor' : 'Entrar a DaniBridge'}</span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : !directorAuthed ? (
            <form className="db-form" onSubmit={handleDirectorLogin}>
              <h3>Panel del Director</h3>
              <p className="db-form__sub">
                Crea y gestiona los códigos y contraseñas de tus estudiantes.
              </p>

              <label className="db-field">
                <span>Correo o código de director</span>
                <input
                  type="text"
                  placeholder="director.danibridge@gmail.com"
                  value={dirCode}
                  onChange={(e) => setDirCode(e.target.value)}
                  required
                />
              </label>

              <label className="db-field">
                <span>Contraseña</span>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={dirPass}
                  onChange={(e) => setDirPass(e.target.value)}
                  required
                />
              </label>

              {dirError && <div className="db-form-error">{dirError}</div>}

              <button type="submit" className="db-btn db-btn--primary db-btn--full db-btn--lg">
                <span>Abrir panel de códigos</span>
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <div className="db-director-panel">
              <div className="db-director-panel__head">
                <h3>Códigos de Acceso</h3>
                <button
                  type="button"
                  className="db-btn db-btn--outline db-btn--sm"
                  onClick={() => setDirectorAuthed(false)}
                >
                  Salir
                </button>
              </div>

              <form className="db-director-form" onSubmit={handleCreateAccount}>
                <select
                  value={newRole}
                  onChange={(e) => {
                    const nextRole = e.target.value;
                    setNewRole(nextRole);
                    if (nextRole === 'teacher' && newName.trim() && !emailManuallyEdited) {
                      setNewEmail(buildTeacherEmailFromName(newName));
                    } else if (nextRole === 'student' && !emailManuallyEdited) {
                      setNewEmail('');
                    }
                  }}
                >
                  <option value="student">Estudiante</option>
                  <option value="teacher">Profesor</option>
                </select>
                <input
                  type="text"
                  placeholder={newRole === 'teacher' ? 'Nombre completo (ej. Daniel Melo)' : 'Nombre completo (ej. Karen Alvarado)'}
                  value={newName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setNewName(val);
                    if (newRole === 'teacher' && !emailManuallyEdited) {
                      setNewEmail(buildTeacherEmailFromName(val));
                    }
                  }}
                  required
                />
                <input
                  type="email"
                  className="db-director-form__full"
                  placeholder={
                    newRole === 'teacher'
                      ? 'teacher.nombre.apellido.danibridge@gmail.com'
                      : 'Correo personal del estudiante (ej. nombre@gmail.com)'
                  }
                  value={newEmail}
                  onChange={(e) => {
                    setNewEmail(e.target.value);
                    setEmailManuallyEdited(true);
                  }}
                  required
                />
                <input
                  type="text"
                  placeholder={newRole === 'teacher' ? 'Código (ej. DB-P26-7M4K)' : 'Código (ej. DB-E26-5K8R)'}
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Contraseña"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="db-btn db-btn--outline db-director-form__full"
                  onClick={() => handleGenerateCredentials(newRole)}
                >
                  <Sparkles size={14} />
                  <span>Generar código y contraseña aleatorios</span>
                </button>
                <select
                  className="db-director-form__full"
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value)}
                >
                  {COURSE_LEVELS.map((lvl) => (
                    <option key={lvl.id} value={lvl.code}>
                      {lvl.code}
                    </option>
                  ))}
                </select>
                <button type="submit" className="db-btn db-btn--primary db-btn--full db-director-form__full">
                  <UserPlus size={14} />
                  <span>{newRole === 'teacher' ? 'Crear acceso de profesor' : 'Crear acceso de estudiante'}</span>
                </button>
              </form>

              {dirError && <div className="db-form-error">{dirError}</div>}
              {dirNotice && <div className="db-form-ok">{dirNotice}</div>}

              <div className="db-account-list">
                {accounts.map((acc) => (
                  <div key={acc.code} className="db-account-row">
                    <div>
                      <strong>{acc.name}</strong>{' '}
                      <span className="db-role-pill">
                        {acc.role === 'teacher' ? 'Profesor' : 'Estudiante'}
                      </span>
                      <span className="db-account-row__email">{acc.email}</span>
                      <span className="db-account-row__meta">
                        <code>{acc.code}</code> · <code>{acc.password}</code> · {acc.level}
                      </span>
                    </div>
                    <div className="db-account-row__actions">
                      <button
                        type="button"
                        className="db-icon-btn"
                        title="Copiar correo, código y contraseña"
                        onClick={() => handleCopyAccess(acc)}
                      >
                        {copiedCode === acc.code ? <Check size={14} color="#25B8B0" /> : <Copy size={14} />}
                      </button>
                      <button
                        type="button"
                        className="db-icon-btn"
                        title="Eliminar acceso"
                        onClick={() => onDeleteStudentAccount(acc.code)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
