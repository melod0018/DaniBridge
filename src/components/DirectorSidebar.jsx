import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Users, GraduationCap, Award, Check, Sparkles } from 'lucide-react';

const LEVEL_LIST = [
  { key: 'STARTER KIT', id: 'starter-kit', label: 'Starter Kit' },
  { key: 'A1', id: 'a1', label: 'Nivel A1' },
  { key: 'A2', id: 'a2', label: 'Nivel A2' },
  { key: 'B1', id: 'b1', label: 'Nivel B1' },
  { key: 'B2', id: 'b2', label: 'Nivel B2' },
];

export function DirectorSidebar({
  teachers = [],
  groups = [],
  students = [],
  promotions = [],
  viewedLevelId,
  onSelectLevel,
  onConfirmPromotion,
}) {
  const [expandedLevel, setExpandedLevel] = useState('STARTER KIT');
  const [expandedTeacherKey, setExpandedTeacherKey] = useState(null);

  const pendingPromotions = promotions.filter((p) => p.status === 'pending');

  const getTeachersForLevel = (levelKey) => {
    const lvlGroups = groups.filter((g) => g.level === levelKey && g.active);
    const teacherMap = new Map();
    lvlGroups.forEach((g) => {
      const t = teachers.find((x) => x.id === g.teacher_id);
      const tId = t ? t.id : 'unassigned';
      const tName = t ? t.name : 'Sin profesor asignado';
      if (!teacherMap.has(tId)) {
        teacherMap.set(tId, { id: tId, name: tName, groupIds: [] });
      }
      teacherMap.get(tId).groupIds.push(g.id);
    });
    return Array.from(teacherMap.values());
  };

  const getActiveStudentsForGroups = (groupIds) =>
    students.filter((s) => s.status === 'active' && groupIds.includes(s.group_id));

  return (
    <aside
      data-camera-ignore="true"
      style={{
        position: 'fixed',
        top: 68,
        left: 12,
        bottom: 76,
        width: 270,
        zIndex: 45,
        background: 'rgba(15, 23, 42, 0.94)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(148, 163, 184, 0.22)',
        borderRadius: 16,
        padding: 14,
        color: '#f1f5f9',
        overflowY: 'auto',
        boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Sparkles size={16} color="#38bdf8" />
        <strong style={{ fontSize: 13, letterSpacing: '0.04em', color: '#38bdf8' }}>
          MODO DIRECTOR · NIVELES
        </strong>
      </div>

      {pendingPromotions.length > 0 && (
        <div
          style={{
            marginBottom: 14,
            padding: 10,
            borderRadius: 12,
            background: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(245, 158, 11, 0.45)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#fcd34d', marginBottom: 6 }}>
            <Award size={14} />
            <span>Ascensos por confirmar ({pendingPromotions.length})</span>
          </div>
          {pendingPromotions.map((p) => {
            const st = students.find((s) => s.id === p.student_id);
            const targetGrp = groups.find((g) => g.level === p.to_level && g.active);
            return (
              <div
                key={p.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.7)',
                  borderRadius: 8,
                  padding: '8px 9px',
                  marginTop: 6,
                  fontSize: 12,
                }}
              >
                <div style={{ fontWeight: 600 }}>{st?.name || 'Estudiante'}</div>
                <div style={{ color: '#cbd5e1', fontSize: 11, margin: '2px 0 6px' }}>
                  {p.from_level} → <strong>{p.to_level}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => onConfirmPromotion?.(p, targetGrp?.id || null)}
                  style={{
                    width: '100%',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    background: '#10b981',
                    color: '#022c22',
                    border: 'none',
                    borderRadius: 7,
                    padding: '5px 8px',
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Check size={13} /> Confirmar ascenso
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {LEVEL_LIST.map((lvl) => {
          const isOpen = expandedLevel === lvl.key;
          const isCurrent = viewedLevelId === lvl.id;
          const lvlTeachers = getTeachersForLevel(lvl.key);
          const totalActive = students.filter((s) => s.level === lvl.key && s.status === 'active').length;

          return (
            <div
              key={lvl.key}
              style={{
                borderRadius: 10,
                background: isCurrent ? 'rgba(56, 189, 248, 0.12)' : 'rgba(30, 41, 59, 0.55)',
                border: isCurrent ? '1px solid rgba(56, 189, 248, 0.45)' : '1px solid rgba(148, 163, 184, 0.12)',
                overflow: 'hidden',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setExpandedLevel(isOpen ? null : lvl.key);
                  onSelectLevel?.(lvl.id);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 10px',
                  background: 'transparent',
                  border: 'none',
                  color: '#f1f5f9',
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 700,
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {isOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  {lvl.label}
                </span>
                <span style={{ fontSize: 11, color: '#94a3b8' }}>{totalActive} activos</span>
              </button>

              {isOpen && (
                <div style={{ padding: '4px 10px 10px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {lvlTeachers.length === 0 ? (
                    <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Sin profesores asignados</div>
                  ) : (
                    lvlTeachers.map((t) => {
                      const tKey = `${lvl.key}:${t.id}`;
                      const tOpen = expandedTeacherKey === tKey;
                      const activeStudents = getActiveStudentsForGroups(t.groupIds);
                      return (
                        <div key={tKey}>
                          <button
                            type="button"
                            onClick={() => setExpandedTeacherKey(tOpen ? null : tKey)}
                            style={{
                              width: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '6px 8px',
                              borderRadius: 8,
                              background: 'rgba(15, 23, 42, 0.6)',
                              border: 'none',
                              color: '#e2e8f0',
                              fontSize: 12,
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <GraduationCap size={13} color="#38bdf8" />
                              {t.name}
                            </span>
                            <span style={{ fontSize: 11, color: '#94a3b8' }}>{activeStudents.length}</span>
                          </button>

                          {tOpen && (
                            <div style={{ padding: '6px 4px 2px 14px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                              {activeStudents.length === 0 ? (
                                <span style={{ fontSize: 11, color: '#94a3b8' }}>Sin estudiantes activos</span>
                              ) : (
                                activeStudents.map((st) => (
                                  <div
                                    key={st.id}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                      fontSize: 11.5,
                                      color: '#cbd5e1',
                                      padding: '3px 6px',
                                      borderRadius: 6,
                                      background: 'rgba(255,255,255,0.04)',
                                    }}
                                  >
                                    <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                      <Users size={11} color="#10b981" />
                                      {st.name}
                                    </span>
                                    <span style={{ fontSize: 10.5, color: '#94a3b8' }}>
                                      {Array.isArray(st.completed_ids) ? st.completed_ids.length : 0} cl.
                                    </span>
                                  </div>
                                ))
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
