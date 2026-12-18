const $ = id => document.getElementById(id);

const KEY = 'projectflow_demo_v1';

let data = JSON.parse(localStorage.getItem(KEY) || 'null') || {
  projects: [],
  tasks: [],
  milestones: [],
  times: [],
  clients: [],
  team: [],
  files: []
};

let currentUser = { email: '', role: 'Admin' };

function save() {
  localStorage.setItem(KEY, JSON.stringify(data));
  render();
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p =>
    p.classList.remove('active')
  );

  $(id).classList.add('active');

  document.querySelectorAll('.nav button[data-page]').forEach(b =>
    b.classList.toggle('active', b.dataset.page === id)
  );

  $('pageTitle').textContent =
    document.querySelector(`[data-page="${id}"]`)
      .textContent.trim().replace(/^[^ ]+ /, '');

  $('sidebar').classList.remove('open');
  render();
}

document.querySelectorAll('.nav button[data-page]').forEach(b => {
  b.addEventListener('click', () => showPage(b.dataset.page));
});

$('menuBtn').onclick = () =>
  $('sidebar').classList.toggle('open');

$('loginForm').onsubmit = e => {
  e.preventDefault();

  currentUser = {
    email: $('loginEmail').value,
    role: $('loginRole').value
  };

  $('loginScreen').style.display = 'none';
  $('app').style.display = 'flex';

  $('roleLabel').textContent = currentUser.role;
  $('userLabel').textContent = currentUser.email;

  render();
};

$('logoutBtn').onclick = () => {
  $('app').style.display = 'none';
  $('loginScreen').style.display = 'block';
};

function openForm(id) {
  $(id).style.display = 'block';
}

function closeForm(id) {
  $(id).style.display = 'none';
}

function statusPill(s) {
  let c = s === 'Done' || s === 'Completed'
    ? 'green'
    : s === 'High'
    ? 'red'
    : s === 'In Progress'
    ? 'orange'
    : '';

  return `<span class="pill ${c}">${esc(s)}</span>`;
}

function projectOptions() {
  let opts = data.projects.map(p =>
    `<option value="${p.id}">${esc(p.name)}</option>`
  ).join('');

  $('taskProject').innerHTML = opts;
  $('milestoneProject').innerHTML = opts;
}

$('projectFormEl').onsubmit = e => {
  e.preventDefault();

  let id = $('projectId').value;

  let obj = {
    id: id || Date.now().toString(),
    name: $('projectName').value,
    client: $('projectClient').value,
    budget: $('projectBudget').value,
    deadline: $('projectDeadline').value,
    status: $('projectStatus').value,
    description: $('projectDescription').value
  };

  if (id) {
    data.projects = data.projects.map(x => x.id === id ? obj : x);
  } else {
    data.projects.push(obj);
  }

  e.target.reset();
  $('projectId').value = '';
  closeForm('projectForm');
  save();
};

function editProject(id) {
  let p = data.projects.find(x => x.id === id);
  if (!p) return;

  $('projectId').value = p.id;
  $('projectName').value = p.name;
  $('projectClient').value = p.client;
  $('projectBudget').value = p.budget;
  $('projectDeadline').value = p.deadline;
  $('projectStatus').value = p.status;
  $('projectDescription').value = p.description;

  openForm('projectForm');
}

function deleteItem(type, id) {
  if (confirm('Delete this item?')) {
    data[type] = data[type].filter(x => x.id !== id);
    save();
  }
}

$('taskFormEl').onsubmit = e => {
  e.preventDefault();

  let id = $('taskId').value;

  let obj = {
    id: id || Date.now().toString(),
    name: $('taskName').value,
    project: $('taskProject').value,
    assignee: $('taskAssignee').value,
    priority: $('taskPriority').value,
    deadline: $('taskDeadline').value,
    status: $('taskStatus').value
  };

  if (id) {
    data.tasks = data.tasks.map(x => x.id === id ? obj : x);
  } else {
    data.tasks.push(obj);
  }

  e.target.reset();
  $('taskId').value = '';
  closeForm('taskForm');
  save();
};

function editTask(id) {
  let t = data.tasks.find(x => x.id === id);
  if (!t) return;

  $('taskId').value = t.id;
  $('taskName').value = t.name;
  $('taskProject').value = t.project;
  $('taskAssignee').value = t.assignee;
  $('taskPriority').value = t.priority;
  $('taskDeadline').value = t.deadline;
  $('taskStatus').value = t.status;

  openForm('taskForm');
}

function moveTask(id, status) {
  let t = data.tasks.find(x => x.id === id);

  if (t) {
    t.status = status;
    save();
  }
}

$('milestoneFormEl').onsubmit = e => {
  e.preventDefault();

  data.milestones.push({
    id: Date.now().toString(),
    name: $('milestoneName').value,
    project: $('milestoneProject').value,
    date: $('milestoneDate').value,
    status: $('milestoneStatus').value
  });

  e.target.reset();
  closeForm('milestoneForm');
  save();
};

$('timeForm').onsubmit = e => {
  e.preventDefault();

  data.times.push({
    id: Date.now().toString(),
    task: $('timeTask').value,
    date: $('timeDate').value,
    hours: Number($('timeHours').value),
    person: $('timePerson').value
  });

  e.target.reset();
  save();
};

$('clientFormEl').onsubmit = e => {
  e.preventDefault();

  data.clients.push({
    id: Date.now().toString(),
    name: $('clientName').value,
    email: $('clientEmail').value,
    phone: $('clientPhone').value,
    company: $('clientCompany').value,
    notes: $('clientNotes').value
  });

  e.target.reset();
  closeForm('clientForm');
  save();
};

$('teamFormEl').onsubmit = e => {
  e.preventDefault();

  data.team.push({
    id: Date.now().toString(),
    name: $('teamName').value,
    email: $('teamEmail').value,
    role: $('teamRole').value,
    workload: $('teamWorkload').value
  });

  e.target.reset();
  closeForm('teamForm');
  save();
};

$('fileForm').onsubmit = e => {
  e.preventDefault();

  let f = $('fileInput').files[0];
  if (!f) return;

  data.files.push({
    id: Date.now().toString(),
    name: f.name,
    size: f.size,
    type: f.type
  });

  e.target.reset();
  save();
};

function render() {
  projectOptions();

  $('projectsBody').innerHTML = data.projects.map(p =>
    `<tr>
      <td><b>${esc(p.name)}</b><br><small>${esc(p.description)}</small></td>
      <td>${esc(p.client)}</td>
      <td>${esc(p.budget || '—')}</td>
      <td>${esc(p.deadline || '—')}</td>
      <td>${statusPill(p.status)}</td>
      <td>
        <div class="actions">
          <button class="small secondary" onclick="editProject('${p.id}')">Edit</button>
          <button class="small danger" onclick="deleteItem('projects','${p.id}')">Delete</button>
        </div>
      </td>
    </tr>`
  ).join('') ||
  '<tr><td colspan="6" class="empty">No projects yet. Add your first project.</td></tr>';

  $('tasksBody').innerHTML = data.tasks.map(t =>
    `<tr>
      <td>${esc(t.name)}</td>
      <td>${esc(data.projects.find(p => p.id === t.project)?.name || '—')}</td>
      <td>${esc(t.assignee)}</td>
      <td>${statusPill(t.priority)}</td>
      <td>${esc(t.deadline || '—')}</td>
      <td>${statusPill(t.status)}</td>
      <td>
        <div class="actions">
          <button class="small secondary" onclick="editTask('${t.id}')">Edit</button>
          <button class="small danger" onclick="deleteItem('tasks','${t.id}')">Delete</button>
        </div>
      </td>
    </tr>`
  ).join('') ||
  '<tr><td colspan="7" class="empty">No tasks yet.</td></tr>';

  $('kanban').innerHTML = ['To Do', 'In Progress', 'Done'].map(s =>
    `<div class="kanban-col">
      <h3>${s} · ${data.tasks.filter(t => t.status === s).length}</h3>
      ${
        data.tasks.filter(t => t.status === s).map(t =>
          `<div class="task-card">
            <strong>${esc(t.name)}</strong>
            <small>${esc(t.assignee || 'Unassigned')} · ${esc(t.priority)}</small>
            <p><small>Due: ${esc(t.deadline || '—')}</small></p>
            <select onchange="moveTask('${t.id}',this.value)">
              <option ${s === 'To Do' ? 'selected' : ''}>To Do</option>
              <option ${s === 'In Progress' ? 'selected' : ''}>In Progress</option>
              <option ${s === 'Done' ? 'selected' : ''}>Done</option>
            </select>
          </div>`
        ).join('') || '<div class="empty">No tasks</div>'
      }
    </div>`
  ).join('');

  $('milestonesBody').innerHTML = data.milestones.map(m =>
    `<tr>
      <td>${esc(m.name)}</td>
      <td>${esc(data.projects.find(p => p.id === m.project)?.name || '—')}</td>
      <td>${esc(m.date || '—')}</td>
      <td>${statusPill(m.status)}</td>
      <td><button class="small danger" onclick="deleteItem('milestones','${m.id}')">Delete</button></td>
    </tr>`
  ).join('') ||
  '<tr><td colspan="5" class="empty">No milestones added.</td></tr>';

  $('timeBody').innerHTML = data.times.map(t =>
    `<tr>
      <td>${esc(t.task)}</td>
      <td>${esc(t.date)}</td>
      <td>${t.hours}</td>
      <td>${esc(t.person)}</td>
      <td><button class="small danger" onclick="deleteItem('times','${t.id}')">Delete</button></td>
    </tr>`
  ).join('') ||
  '<tr><td colspan="5" class="empty">No time entries.</td></tr>';

  $('totalHours').textContent =
    data.times.reduce((a, t) => a + t.hours, 0).toFixed(1);

  $('clientsBody').innerHTML = data.clients.map(c =>
    `<tr>
      <td>${esc(c.name)}</td>
      <td>${esc(c.company)}</td>
      <td>${esc(c.email)}</td>
      <td>${esc(c.phone)}</td>
      <td>${esc(c.notes)}</td>
      <td><button class="small danger" onclick="deleteItem('clients','${c.id}')">Delete</button></td>
    </tr>`
  ).join('') ||
  '<tr><td colspan="6" class="empty">No clients added.</td></tr>';

  $('teamBody').innerHTML = data.team.map(m =>
    `<tr>
      <td>${esc(m.name)}</td>
      <td>${esc(m.email)}</td>
      <td>${esc(m.role)}</td>
      <td>${esc(m.workload)}</td>
      <td><button class="small danger" onclick="deleteItem('team','${m.id}')">Delete</button></td>
    </tr>`
  ).join('') ||
  '<tr><td colspan="5" class="empty">No team members added.</td></tr>';

  $('filesList').innerHTML = data.files.map(f =>
    `<div class="file-item">
      <span>📄 ${esc(f.name)} <small class="muted">(${(f.size / 1024).toFixed(1)} KB)</small></span>
      <button class="small danger" onclick="deleteItem('files','${f.id}')">Remove</button>
    </div>`
  ).join('') ||
  '<div class="empty">No files attached.</div>';

  let done = data.tasks.filter(t => t.status === 'Done').length;

  $('statProjects').textContent = data.projects.length;
  $('statTasks').textContent = data.tasks.length;
  $('statDone').textContent = done;
  $('statTeam').textContent = data.team.length;

  $('dashboardProjects').innerHTML = data.projects.slice(0, 5).map(p =>
    `<p><b>${esc(p.name)}</b> · ${statusPill(p.status)}
    <span class="muted">Deadline: ${esc(p.deadline || '—')}</span></p>`
  ).join('') || '<div class="empty">No projects yet.</div>';

  let upcoming = data.tasks
    .filter(t => t.deadline && t.status !== 'Done')
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  $('upcoming').innerHTML = upcoming.map(t =>
    `<p>${esc(t.name)} — <b>${esc(t.deadline)}</b></p>`
  ).join('') || '<div class="empty">No upcoming task deadlines.</div>';

  $('reportProjects').textContent = data.projects.length;
  $('reportDone').textContent = done;

  $('reportHours').textContent =
    data.times.reduce((a, t) => a + t.hours, 0).toFixed(1);

  $('reportMilestones').textContent =
    data.milestones.filter(m => m.status === 'Completed').length;

  let pct = data.tasks.length
    ? Math.round(done / data.tasks.length * 100)
    : 0;

  $('reportProgress').innerHTML =
    `<p>${done} of ${data.tasks.length} tasks completed (${pct}%)</p>
    <div class="progress"><span style="width:${pct}%"></span></div>`;

  $('adminTeam').textContent = data.team.length;
  $('adminClients').textContent = data.clients.length;

  $('adminActive').textContent =
    data.projects.filter(p => p.status === 'In Progress').length;

  $('adminFiles').textContent = data.files.length;
}

function resetDemo() {
  if (confirm('This will permanently clear all demo data in this browser. Continue?')) {
    data = {
      projects: [],
      tasks: [],
      milestones: [],
      times: [],
      clients: [],
      team: [],
      files: []
    };

    save();
  }
}

render();