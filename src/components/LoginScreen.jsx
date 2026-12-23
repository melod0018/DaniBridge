import React, { useState } from 'react';
import {
  KeyRound,
  GraduationCap,
  ShieldCheck,
  UserPlus,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { COURSE_LEVELS } from '../data/courseData';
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
  const [newCode, setNewCode] = useState('');
  const [newPass, setNewPass] = useState('');
  const [newLevel, setNewLevel] = useState('Starter Kit');
  const [dirNotice, setDirNotice] = useState('');

  const studentAccounts = accounts.filter((a) => (a.role || 'student') === 'student');
  const teacherAccounts = accounts.filter((a) => a.role === 'teacher');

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
      setDirError('Credenciales de director inválidas. (Demo: DIR-2026 / admin2026)');
    }
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    setDirNotice('');
    setDirError('');
    const res = onCreateStudentAccount({
      name: newName,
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
    setDirNotice(`${roleLabel} ${res.account.name} (${res.account.code}) creado correctamente.`);
    setNewName('');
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
                <span>{mode === 'teacher' ? 'Código de profesor' : 'Código de estudiante'}</span>
                <input
                  type="text"
                  placeholder={mode === 'teacher' ? 'Ej. PROF-01' : 'Ej. DB-001'}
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

              <div className="db-demo-box">
                <span className="db-demo-box__label">
                  <Sparkles size={13} /> Acceso rápido de prueba:
                </span>
                <div className="db-demo-chips">
                  {(mode === 'teacher' ? teacherAccounts : studentAccounts)
                    .slice(0, 3)
                    .map((acc) => (
                      <button
                        key={acc.code}
                        type="button"
                        className="db-demo-chip"
                        onClick={() => {
                          setCode(acc.code);
                          setPassword(acc.password);
                          setError('');
                        }}
                      >
                        <strong>{acc.code}</strong> · {acc.name}
                      </button>
                    ))}
                </div>
              </div>
            </form>
          ) : !directorAuthed ? (
            <form className="db-form" onSubmit={handleDirectorLogin}>
              <h3>Panel del Director</h3>
              <p className="db-form__sub">
                Crea y gestiona los códigos y contraseñas de tus estudiantes.
              </p>

              <label className="db-field">
                <span>Código de director</span>
                <input
                  type="text"
                  placeholder="DIR-2026"
                  value={dirCode}
                  onChange={(e) => setDirCode(e.target.value)}
                  required
                />
              </label>

              <label className="db-field">
                <span>Contraseña</span>
                <input
                  type="password"
                  placeholder="admin2026"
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

              <p className="db-dir-hint">
                Credenciales de prueba: <code>DIR-2026</code> / <code>admin2026</code>
              </p>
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
                <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                  <option value="student">Estudiante</option>
                  <option value="teacher">Profesor</option>
                </select>
                <input
                  type="text"
                  placeholder={newRole === 'teacher' ? 'Nombre (ej. Prof. Carlos)' : 'Nombre (ej. Valeria)'}
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder={newRole === 'teacher' ? 'Código (ej. PROF-03)' : 'Código (ej. DB-004)'}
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
                <select value={newLevel} onChange={(e) => setNewLevel(e.target.value)}>
                  {COURSE_LEVELS.map((lvl) => (
                    <option key={lvl.id} value={lvl.code}>
                      {lvl.code}
                    </option>
                  ))}
                </select>
                <button type="submit" className="db-btn db-btn--primary db-btn--full">
                  <UserPlus size={14} />
                  <span>Crear acceso de estudiante</span>
                </button>
              </form>

              {dirError && <div className="db-form-error">{dirError}</div>}
              {dirNotice && <div className="db-form-ok">{dirNotice}</div>}

              <div className="db-account-list">
                {accounts.map((acc) => (
                  <div key={acc.code} className="db-account-row">
                    <div>
                      <strong>{acc.name}</strong> · <code>{acc.code}</code> / <code>{acc.password}</code>
                      <span className="db-account-row__meta">
                        {acc.level} · {acc.avatarConfigured ? 'Avatar creado' : 'Pendiente de avatar'}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="db-icon-btn"
                      title="Eliminar código"
                      onClick={() => onDeleteStudentAccount(acc.code)}
                    >
                      <Trash2 size={14} />
                    </button>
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
