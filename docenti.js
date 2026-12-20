/* Consultazione dell'orario individuale dei docenti */
const data = window.ORARIO_DATA;
const classSelect = document.getElementById('teacherClass');
const teacherSelect = document.getElementById('teacherSelect');
const target = document.getElementById('teacherSummary');

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function availableClasses() {
  return Object.entries(data.classes || {}).filter(([, info]) => !info.notAvailable);
}

function collectTeachers(classFilter) {
  const found = new Set();
  const classes = availableClasses().filter(([name]) => classFilter === 'TUTTE' || name === classFilter);
  classes.forEach(([, info]) => {
    Object.values(info.lessons || {}).forEach(lessons => {
      lessons.forEach(lesson => {
        if (lesson.teacher) found.add(lesson.teacher);
        if (lesson.itp) found.add(lesson.itp);
      });
    });
  });
  return [...found].sort((a, b) => a.localeCompare(b, 'it'));
}

function fillTeacherSelect() {
  const names = collectTeachers(classSelect.value);
  teacherSelect.innerHTML = '<option value="">Seleziona un docente…</option>' +
    names.map(name => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`).join('');
  teacherSelect.disabled = names.length === 0;
  if (!names.length) {
    target.innerHTML = '<p class="empty">Non ci sono docenti disponibili per la selezione scelta.</p>';
  } else {
    target.innerHTML = '<p class="empty">Ora seleziona un docente per visualizzare le sue lezioni.</p>';
  }
}

function renderTeacherSchedule() {
  const selectedName = teacherSelect.value;
  if (!selectedName) {
    target.innerHTML = '<p class="empty">Seleziona un docente per visualizzare il suo orario.</p>';
    return;
  }

  const rows = [];
  availableClasses().filter(([className]) => classSelect.value === 'TUTTE' || className === classSelect.value)
    .forEach(([className, info]) => {
      Object.entries(info.lessons || {}).forEach(([dayKey, lessons]) => {
        lessons.forEach(lesson => {
          let role = '';
          if (lesson.teacher === selectedName) role = 'Docente';
          else if (lesson.itp === selectedName) role = 'ITP';
          if (!role) return;
          const period = data.periods.find(item => item.number === lesson.period);
          const dayIndex = data.dayKeys.indexOf(dayKey);
          rows.push({
            className,
            day: data.days[dayIndex] || dayKey,
            dayIndex,
            periodNumber: lesson.period,
            start: period?.start || '',
            end: period?.end || '',
            subject: lesson.subject || '—',
            role
          });
        });
      });
    });

  rows.sort((a, b) => a.dayIndex - b.dayIndex || a.periodNumber - b.periodNumber || a.className.localeCompare(b.className, 'it'));
  if (!rows.length) {
    target.innerHTML = '<p class="empty">Non risultano lezioni per questo docente nella classe selezionata.</p>';
    return;
  }

  const body = rows.map(row => `<tr><td>${escapeHTML(row.day)}</td><td>${row.periodNumber + 1}ª<br><span class="muted small">${escapeHTML(row.start)}–${escapeHTML(row.end)}</span></td><td>${escapeHTML(row.className)}</td><td>${escapeHTML(row.subject)}</td><td>${row.role}</td></tr>`).join('');
  target.innerHTML = `<div class="teacher-result-heading"><h3>${escapeHTML(selectedName)}</h3><span class="small muted">${rows.length} ${rows.length === 1 ? 'lezione' : 'lezioni'}</span></div><table><thead><tr><th>Giorno</th><th>Ora</th><th>Classe</th><th>Materia</th><th>Ruolo</th></tr></thead><tbody>${body}</tbody></table>`;
}

classSelect.addEventListener('change', () => {
  fillTeacherSelect();
});
teacherSelect.addEventListener('change', renderTeacherSchedule);

// Riutilizza la classe scelta in precedenza nell'app, quando disponibile.
const savedClass = localStorage.getItem('orario-marconi-classe');
if (savedClass && ['3SI', '4SI', '5SI'].includes(savedClass)) classSelect.value = savedClass;
fillTeacherSelect();
