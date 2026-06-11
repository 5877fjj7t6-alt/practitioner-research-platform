/* Practitioner Research Companion — application logic
   Single-page app with hash routing. Project data persists in
   localStorage on the user's device; Export/Import moves it. */

(function () {
  "use strict";

  var STORE_KEY = "prc_projects_v1";
  var $app = document.getElementById("app");

  /* ---------------- storage ---------------- */

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? JSON.parse(raw) : { projects: [] };
    } catch (e) {
      return { projects: [] };
    }
  }

  function save(store) {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }

  function uid() {
    return "p" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  /* ---------------- helpers ---------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function stageById(id) {
    for (var i = 0; i < PRC_DATA.stages.length; i++) {
      if (PRC_DATA.stages[i].id === id) return PRC_DATA.stages[i];
    }
    return null;
  }

  function getProject(id) {
    var store = load();
    for (var i = 0; i < store.projects.length; i++) {
      if (store.projects[i].id === id) return { store: store, project: store.projects[i] };
    }
    return null;
  }

  /* progress: fraction of all checklist items checked across all stages */
  function projectProgress(p) {
    var total = 0, done = 0;
    PRC_DATA.stages.forEach(function (s) {
      var items = PRC_DATA.checklists[s.id] || [];
      var checks = (p.checks && p.checks[s.id]) || [];
      total += items.length;
      items.forEach(function (_, i) { if (checks[i]) done++; });
    });
    return total ? Math.round((done / total) * 100) : 0;
  }

  function stageProgress(p, stageId) {
    var items = PRC_DATA.checklists[stageId] || [];
    var checks = (p.checks && p.checks[stageId]) || [];
    var done = 0;
    items.forEach(function (_, i) { if (checks[i]) done++; });
    return items.length ? Math.round((done / items.length) * 100) : 0;
  }

  function setNav(name) {
    var links = document.querySelectorAll("#main-nav a");
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === name);
    });
  }

  /* ---------------- views ---------------- */

  function viewHome() {
    setNav("home");
    var store = load();
    var projects = store.projects;

    var projectCards = projects.slice(0, 3).map(function (p) {
      var stage = stageById(p.currentStage) || PRC_DATA.stages[0];
      var pct = projectProgress(p);
      return '<div class="card project-card">' +
        '<h3><a href="#/projects/' + p.id + '">' + esc(p.title) + '</a></h3>' +
        '<div class="project-meta"><span>Stage ' + stage.number + ': ' + esc(stage.title) + '</span><span>' + pct + '% of checklist complete</span></div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '</div>';
    }).join("");

    var cycle = PRC_DATA.stages.map(function (s) {
      return '<a class="cycle-step" style="border-top-color:' + s.color + '" href="#/learn/' + s.id + '">' +
        '<span class="step-n">STAGE ' + s.number + '</span>' +
        '<span class="step-t">' + esc(s.title) + '</span>' +
        '</a>';
    }).join("");

    $app.innerHTML =
      '<h1>Welcome</h1>' +
      '<p class="lead">This app accompanies <em>' + esc(PRC_DATA.book.title) + '</em> (' + esc(PRC_DATA.book.publisher) + ', ' + PRC_DATA.book.year + '). ' +
      'Learn the seven-stage practitioner research cycle, then use the project workspace to carry a real project from first observation to published result.</p>' +

      '<h2>The Seven-Stage Cycle</h2>' +
      '<div class="cycle-row">' + cycle + '</div>' +

      '<h2>Your Projects</h2>' +
      (projects.length
        ? projectCards + '<p><a class="btn secondary" href="#/projects">View all projects (' + projects.length + ')</a></p>'
        : '<div class="empty-state"><p><strong>No projects yet.</strong></p>' +
          '<p>Start by working through <a href="#/learn/orientation">Orientation</a>, or create a project now and let the stage checklists guide you.</p>' +
          '<p><a class="btn" href="#/projects/new">Create your first project</a></p></div>') +

      '<div class="grid grid-3" style="margin-top:1.5rem">' +
      '<div class="card"><h3>Learn the Cycle</h3><p class="muted small">Each stage explained: activities, outputs, pitfalls, and reflection questions.</p><a class="btn secondary small-btn" href="#/learn">Open</a></div>' +
      '<div class="card"><h3>Worksheets &amp; Tools</h3><p class="muted small">Practical worksheets: refining questions, mapping stakeholders, matching methods, planning dissemination.</p><a class="btn secondary small-btn" href="#/tools">Open</a></div>' +
      '<div class="card"><h3>Glossary</h3><p class="muted small">' + PRC_DATA.glossary.length + ' key terms in plain language.</p><a class="btn secondary small-btn" href="#/glossary">Open</a></div>' +
      '</div>';
  }

  function viewLearn() {
    setNav("learn");
    var cards = PRC_DATA.stages.map(function (s) {
      return '<a class="cycle-step" style="border-top-color:' + s.color + '" href="#/learn/' + s.id + '">' +
        '<span class="step-n">STAGE ' + s.number + '</span>' +
        '<span class="step-t">' + esc(s.title) + '</span>' +
        '<span class="muted small">' + esc(s.tagline) + '</span>' +
        '</a>';
    }).join("");

    $app.innerHTML =
      '<h1>Learn the Cycle</h1>' +
      '<p class="lead">Practitioner research moves through seven stages. The cycle is iterative: documentation often surfaces the next orientation, and projects loop back when reality demands it. Work through the stages in order on your first project; after that, use them as a working map.</p>' +
      '<div class="cycle-row" style="flex-direction:column">' + cards + '</div>';
  }

  function viewStage(stageId) {
    setNav("learn");
    var s = stageById(stageId);
    if (!s) { location.hash = "#/learn"; return; }
    var idx = PRC_DATA.stages.indexOf(s);
    var prev = PRC_DATA.stages[idx - 1];
    var next = PRC_DATA.stages[idx + 1];

    var stageTools = PRC_DATA.tools.filter(function (t) { return t.stage === s.id; });

    $app.innerHTML =
      '<div class="stage-hero" style="background:' + s.color + '">' +
      '<span class="small" style="opacity:.85">STAGE ' + s.number + ' OF 7</span>' +
      '<h1>' + esc(s.title) + '</h1>' +
      '<p>' + esc(s.tagline) + '</p>' +
      '</div>' +

      '<p class="lead">' + esc(s.overview) + '</p>' +

      '<div class="grid grid-2">' +
      '<div class="card"><h3>Key Activities</h3><ul class="tick">' +
      s.keyActivities.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") +
      '</ul></div>' +
      '<div class="card"><h3>What This Stage Produces</h3><ul class="tick">' +
      s.outputs.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") +
      '</ul></div>' +
      '<div class="card"><h3>Common Pitfalls</h3><ul class="warn">' +
      s.pitfalls.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") +
      '</ul></div>' +
      '<div class="card"><h3>Reflection Questions</h3><ul>' +
      s.reflection.map(function (r) { return "<li><em>" + esc(r) + "</em></li>"; }).join("") +
      '</ul></div>' +
      '</div>' +

      (stageTools.length
        ? '<h2>Worksheets for this stage</h2>' + stageTools.map(function (t) {
            return '<div class="card"><h3>' + esc(t.title) + '</h3><p class="muted">' + esc(t.description) + '</p>' +
              '<a class="btn secondary small-btn" href="#/tools/' + t.id + '">Open worksheet</a></div>';
          }).join("")
        : "") +

      '<div class="stage-nav">' +
      (prev ? '<a class="btn secondary" href="#/learn/' + prev.id + '">&larr; ' + esc(prev.title) + '</a>' : '<span></span>') +
      (next ? '<a class="btn" href="#/learn/' + next.id + '">' + esc(next.title) + ' &rarr;</a>'
            : '<a class="btn" href="#/learn/orientation">Begin the next cycle &rarr;</a>') +
      '</div>';
  }

  function viewProjects() {
    setNav("projects");
    var store = load();
    var projects = store.projects;

    var rows = projects.map(function (p) {
      var stage = stageById(p.currentStage) || PRC_DATA.stages[0];
      var pct = projectProgress(p);
      var pubs = (p.outputs || []).filter(function (o) { return o.type === "publication"; }).length;
      return '<div class="card project-card" style="border-left-color:' + stage.color + '">' +
        '<h3><a href="#/projects/' + p.id + '">' + esc(p.title) + '</a></h3>' +
        (p.question ? '<p class="muted small" style="margin:.2rem 0">' + esc(p.question) + '</p>' : "") +
        '<div class="project-meta">' +
        '<span>Stage ' + stage.number + ': ' + esc(stage.title) + '</span>' +
        '<span>Started ' + esc(p.created) + '</span>' +
        (p.team && p.team.length ? '<span>Team: ' + esc(p.team.join(", ")) + '</span>' : "") +
        (pubs ? '<span>' + pubs + ' publication' + (pubs > 1 ? "s" : "") + '</span>' : "") +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="muted small">' + pct + '% of stage checklists complete</span>' +
        '</div>';
    }).join("");

    $app.innerHTML =
      '<h1>My Projects</h1>' +
      '<div class="toolbar">' +
      '<a class="btn" href="#/projects/new">+ New project</a>' +
      '<span class="spacer"></span>' +
      '<button class="btn secondary small-btn" onclick="PRC.exportData()">Export data</button>' +
      '<button class="btn secondary small-btn" onclick="PRC.importData()">Import data</button>' +
      '</div>' +
      (projects.length ? rows :
        '<div class="empty-state"><p><strong>No projects yet.</strong></p>' +
        '<p>A project gives you a workspace with per-stage checklists, a research journal, milestones, and a record of results and publications.</p>' +
        '<p><a class="btn" href="#/projects/new">Create your first project</a></p></div>');
  }

  function viewProjectForm(id) {
    setNav("projects");
    var p = null;
    if (id) {
      var found = getProject(id);
      if (found) p = found.project;
    }

    var stageOpts = PRC_DATA.stages.map(function (s) {
      var sel = p && p.currentStage === s.id ? " selected" : "";
      return '<option value="' + s.id + '"' + sel + '>Stage ' + s.number + ": " + esc(s.title) + "</option>";
    }).join("");

    $app.innerHTML =
      '<h1>' + (p ? "Edit Project" : "New Project") + '</h1>' +
      '<div class="card" style="max-width:680px">' +
      '<label for="f-title">Project title *</label>' +
      '<input type="text" id="f-title" value="' + esc(p ? p.title : "") + '" placeholder="e.g., Reducing missed follow-up appointments at the Eastside clinic">' +
      '<label for="f-question">Research question (can be refined later)</label>' +
      '<textarea id="f-question" placeholder="What are the main reasons newly referred patients miss follow-up appointments?">' + esc(p ? p.question : "") + '</textarea>' +
      '<label for="f-setting">Practice setting</label>' +
      '<input type="text" id="f-setting" value="' + esc(p ? p.setting : "") + '" placeholder="e.g., Community health center, inpatient unit, school social work office">' +
      '<label for="f-team">Team members (comma-separated)</label>' +
      '<input type="text" id="f-team" value="' + esc(p && p.team ? p.team.join(", ") : "") + '" placeholder="e.g., J. Rivera (nurse), T. Okafor (social worker)">' +
      '<label for="f-stage">Current stage</label>' +
      '<select id="f-stage">' + stageOpts + '</select>' +
      '<div class="toolbar" style="margin-top:1.2rem">' +
      '<button class="btn" onclick="PRC.saveProject(' + (p ? "'" + p.id + "'" : "null") + ')">' + (p ? "Save changes" : "Create project") + '</button>' +
      '<a class="btn secondary" href="#/projects' + (p ? "/" + p.id : "") + '">Cancel</a>' +
      (p ? '<span class="spacer"></span><button class="btn danger small-btn" onclick="PRC.deleteProject(\'' + p.id + '\')">Delete project</button>' : "") +
      '</div></div>';
  }

  function viewProjectDetail(id, activeStageId) {
    setNav("projects");
    var found = getProject(id);
    if (!found) { location.hash = "#/projects"; return; }
    var p = found.project;
    var stage = stageById(p.currentStage) || PRC_DATA.stages[0];
    var shown = stageById(activeStageId) || stage;
    var pct = projectProgress(p);

    /* stage tabs */
    var tabs = PRC_DATA.stages.map(function (s) {
      var act = s.id === shown.id;
      return '<button class="stage-tab' + (act ? " active" : "") + '"' +
        (act ? ' style="background:' + s.color + '"' : "") +
        ' onclick="PRC.go(\'#/projects/' + p.id + "/" + s.id + '\')">' +
        s.number + ". " + esc(s.title) +
        '<span class="pct">' + stageProgress(p, s.id) + "%</span></button>";
    }).join("");

    /* checklist for shown stage */
    var items = PRC_DATA.checklists[shown.id] || [];
    var checks = (p.checks && p.checks[shown.id]) || [];
    var checklist = items.map(function (item, i) {
      var done = !!checks[i];
      return '<div class="checklist-item' + (done ? " done" : "") + '">' +
        '<input type="checkbox" id="chk-' + i + '"' + (done ? " checked" : "") +
        ' onchange="PRC.toggleCheck(\'' + p.id + "','" + shown.id + "'," + i + ')">' +
        '<span><label for="chk-' + i + '" style="display:inline;font-weight:400;margin:0">' + esc(item) + "</label></span></div>";
    }).join("");

    /* notes (most recent first) */
    var notes = (p.notes || []).slice().reverse().map(function (n, ri) {
      var realIdx = p.notes.length - 1 - ri;
      var ns = stageById(n.stage);
      return '<div class="note-entry">' +
        '<div class="note-date">' + esc(n.date) + (ns ? " · " + esc(ns.title) : "") +
        ' <a href="javascript:void(0)" class="small" onclick="PRC.deleteNote(\'' + p.id + "'," + realIdx + ')">delete</a></div>' +
        '<div>' + esc(n.text) + "</div></div>";
    }).join("");

    /* outputs */
    var outputs = (p.outputs || []).map(function (o, i) {
      return '<div class="output-row">' +
        '<span><span class="tag ' + esc(o.type) + '">' + esc(o.type) + '</span> ' +
        "<strong>" + esc(o.title) + "</strong>" +
        (o.detail ? ' <span class="muted small">· ' + esc(o.detail) + "</span>" : "") + "</span>" +
        '<span class="small"><span class="muted">' + esc(o.date) + '</span> <a href="javascript:void(0)" onclick="PRC.deleteOutput(\'' + p.id + "'," + i + ')">delete</a></span>' +
        "</div>";
    }).join("");

    /* milestones */
    var milestones = (p.milestones || []).map(function (m, i) {
      return '<div class="checklist-item' + (m.done ? " done" : "") + '">' +
        '<input type="checkbox"' + (m.done ? " checked" : "") + ' onchange="PRC.toggleMilestone(\'' + p.id + "'," + i + ')">' +
        "<span>" + esc(m.title) + (m.due ? ' <span class="muted small">(due ' + esc(m.due) + ")</span>" : "") +
        ' <a href="javascript:void(0)" class="small" onclick="PRC.deleteMilestone(\'' + p.id + "'," + i + ')">delete</a></span></div>';
    }).join("");

    var stageOpts = PRC_DATA.stages.map(function (s) {
      return '<option value="' + s.id + '"' + (p.currentStage === s.id ? " selected" : "") + '>Stage ' + s.number + ": " + esc(s.title) + "</option>";
    }).join("");

    $app.innerHTML =
      '<a class="small" href="#/projects">&larr; All projects</a>' +
      '<h1 style="margin-top:.3rem">' + esc(p.title) + '</h1>' +
      (p.question ? '<p class="lead" style="margin-top:0">' + esc(p.question) + "</p>" : "") +
      '<div class="project-meta">' +
      (p.setting ? "<span>Setting: " + esc(p.setting) + "</span>" : "") +
      (p.team && p.team.length ? "<span>Team: " + esc(p.team.join(", ")) + "</span>" : "") +
      "<span>Started " + esc(p.created) + "</span>" +
      '<span><a href="#/projects/' + p.id + '/edit">Edit details</a></span>' +
      "</div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<span class="muted small">' + pct + "% of all stage checklists complete</span>" +

      '<div class="toolbar"><label style="margin:0;font-weight:600" for="cur-stage">Current stage:</label>' +
      '<select id="cur-stage" style="width:auto" onchange="PRC.setStage(\'' + p.id + '\', this.value)">' + stageOpts + "</select>" +
      '<a class="btn secondary small-btn" href="#/learn/' + p.currentStage + '">Read about this stage</a></div>' +

      '<h2>Stage Checklists</h2>' +
      '<div class="stage-tabs">' + tabs + "</div>" +
      '<div class="card"><h3 style="color:' + shown.color + '">Stage ' + shown.number + ": " + esc(shown.title) + "</h3>" +
      '<p class="muted small">' + esc(shown.tagline) + "</p>" + checklist + "</div>" +

      '<div class="grid grid-2">' +

      '<div class="card"><h3>Research Journal</h3>' +
      '<p class="muted small">Observations, decisions, surprises. Entries are tagged with the current stage.</p>' +
      '<textarea id="new-note" placeholder="What happened, what you decided, what surprised you..."></textarea>' +
      '<div style="margin-top:.5rem"><button class="btn small-btn" onclick="PRC.addNote(\'' + p.id + '\')">Add entry</button></div>' +
      '<div style="margin-top:.8rem">' + (notes || '<p class="muted small">No entries yet.</p>') + "</div></div>" +

      '<div class="card"><h3>Milestones</h3>' +
      '<input type="text" id="new-milestone" placeholder="e.g., IRB submission">' +
      '<label class="small" for="new-milestone-due" style="margin-top:.4rem">Due date (optional)</label>' +
      '<input type="date" id="new-milestone-due">' +
      '<div style="margin-top:.5rem"><button class="btn small-btn" onclick="PRC.addMilestone(\'' + p.id + '\')">Add milestone</button></div>' +
      '<div style="margin-top:.8rem">' + (milestones || '<p class="muted small">No milestones yet.</p>') + "</div></div>" +

      "</div>" +

      '<div class="card"><h3>Results, Publications &amp; Presentations</h3>' +
      '<p class="muted small">The permanent record of what this project produced.</p>' +
      '<div class="grid grid-3">' +
      '<div><label for="new-output-type">Type</label><select id="new-output-type">' +
      '<option value="result">Result / finding</option><option value="publication">Publication</option><option value="presentation">Presentation</option></select></div>' +
      '<div style="grid-column:span 2"><label for="new-output-title">Title</label><input type="text" id="new-output-title" placeholder="e.g., 40% of missed appointments traced to transportation barriers"></div>' +
      "</div>" +
      '<label for="new-output-detail">Detail (journal, venue, citation — optional)</label>' +
      '<input type="text" id="new-output-detail" placeholder="e.g., Journal of Community Health Nursing, 2027">' +
      '<div style="margin-top:.6rem"><button class="btn small-btn" onclick="PRC.addOutput(\'' + p.id + '\')">Add to record</button></div>' +
      '<div style="margin-top:.8rem">' + (outputs || '<p class="muted small">Nothing recorded yet.</p>') + "</div></div>";
  }

  function viewTools(toolId) {
    setNav("tools");
    if (toolId) {
      var t = null;
      PRC_DATA.tools.forEach(function (x) { if (x.id === toolId) t = x; });
      if (!t) { location.hash = "#/tools"; return; }
      var s = stageById(t.stage);
      $app.innerHTML =
        '<a class="small" href="#/tools">&larr; All tools</a>' +
        '<h1 style="margin-top:.3rem">' + esc(t.title) + "</h1>" +
        (s ? '<p><span class="stage-chip" style="background:' + s.color + '">Stage ' + s.number + ": " + esc(s.title) + "</span></p>" : "") +
        '<p class="lead">' + esc(t.description) + "</p>" +
        '<div class="card"><ol class="tool-steps">' +
        t.steps.map(function (st) { return "<li>" + esc(st) + "</li>"; }).join("") +
        "</ol></div>" +
        '<p><button class="btn secondary" onclick="window.print()">Print this worksheet</button></p>';
      return;
    }

    var byStage = PRC_DATA.stages.map(function (s) {
      var tools = PRC_DATA.tools.filter(function (t) { return t.stage === s.id; });
      if (!tools.length) return "";
      return '<h2 style="color:' + s.color + '">Stage ' + s.number + ": " + esc(s.title) + "</h2>" +
        '<div class="grid grid-2">' +
        tools.map(function (t) {
          return '<div class="card"><h3>' + esc(t.title) + '</h3><p class="muted small">' + esc(t.description) + '</p>' +
            '<a class="btn secondary small-btn" href="#/tools/' + t.id + '">Open</a></div>';
        }).join("") + "</div>";
    }).join("");

    $app.innerHTML =
      "<h1>Worksheets &amp; Tools</h1>" +
      '<p class="lead">Practical, printable worksheets keyed to the stage where they are most useful. Each one turns a stage concept into concrete steps you can complete in a sitting.</p>' +
      byStage;
  }

  function viewGlossary() {
    setNav("glossary");
    var items = PRC_DATA.glossary.slice().sort(function (a, b) {
      return a.term.localeCompare(b.term);
    }).map(function (g) {
      return '<div class="glossary-item"><dt>' + esc(g.term) + "</dt><dd>" + esc(g.def) + "</dd></div>";
    }).join("");
    $app.innerHTML =
      "<h1>Glossary</h1>" +
      '<p class="lead">Key terms of practitioner research, in plain language.</p>' +
      '<div class="card"><dl style="margin:0">' + items + "</dl></div>";
  }

  /* ---------------- actions (exposed as PRC.*) ---------------- */

  window.PRC = {

    go: function (hash) { location.hash = hash; },

    saveProject: function (id) {
      var title = document.getElementById("f-title").value.trim();
      if (!title) { alert("Please give the project a title."); return; }
      var store = load();
      var data = {
        title: title,
        question: document.getElementById("f-question").value.trim(),
        setting: document.getElementById("f-setting").value.trim(),
        team: document.getElementById("f-team").value.split(",").map(function (t) { return t.trim(); }).filter(Boolean),
        currentStage: document.getElementById("f-stage").value
      };
      if (id) {
        store.projects.forEach(function (p) {
          if (p.id === id) {
            p.title = data.title; p.question = data.question;
            p.setting = data.setting; p.team = data.team; p.currentStage = data.currentStage;
          }
        });
        save(store);
        location.hash = "#/projects/" + id;
      } else {
        var p = {
          id: uid(), created: today(),
          title: data.title, question: data.question, setting: data.setting,
          team: data.team, currentStage: data.currentStage,
          checks: {}, notes: [], outputs: [], milestones: []
        };
        store.projects.push(p);
        save(store);
        location.hash = "#/projects/" + p.id;
      }
    },

    deleteProject: function (id) {
      if (!confirm("Delete this project and all its checklists, notes, and records? This cannot be undone.")) return;
      var store = load();
      store.projects = store.projects.filter(function (p) { return p.id !== id; });
      save(store);
      location.hash = "#/projects";
    },

    setStage: function (id, stageId) {
      var found = getProject(id);
      if (!found) return;
      found.project.currentStage = stageId;
      save(found.store);
      render();
    },

    toggleCheck: function (id, stageId, idx) {
      var found = getProject(id);
      if (!found) return;
      var p = found.project;
      if (!p.checks) p.checks = {};
      if (!p.checks[stageId]) p.checks[stageId] = [];
      p.checks[stageId][idx] = !p.checks[stageId][idx];
      save(found.store);
      render();
    },

    addNote: function (id) {
      var text = document.getElementById("new-note").value.trim();
      if (!text) return;
      var found = getProject(id);
      if (!found) return;
      found.project.notes = found.project.notes || [];
      found.project.notes.push({ date: today(), stage: found.project.currentStage, text: text });
      save(found.store);
      render();
    },

    deleteNote: function (id, idx) {
      var found = getProject(id);
      if (!found) return;
      found.project.notes.splice(idx, 1);
      save(found.store);
      render();
    },

    addMilestone: function (id) {
      var title = document.getElementById("new-milestone").value.trim();
      if (!title) return;
      var due = document.getElementById("new-milestone-due").value;
      var found = getProject(id);
      if (!found) return;
      found.project.milestones = found.project.milestones || [];
      found.project.milestones.push({ title: title, due: due, done: false });
      save(found.store);
      render();
    },

    toggleMilestone: function (id, idx) {
      var found = getProject(id);
      if (!found) return;
      found.project.milestones[idx].done = !found.project.milestones[idx].done;
      save(found.store);
      render();
    },

    deleteMilestone: function (id, idx) {
      var found = getProject(id);
      if (!found) return;
      found.project.milestones.splice(idx, 1);
      save(found.store);
      render();
    },

    addOutput: function (id) {
      var title = document.getElementById("new-output-title").value.trim();
      if (!title) return;
      var found = getProject(id);
      if (!found) return;
      found.project.outputs = found.project.outputs || [];
      found.project.outputs.push({
        type: document.getElementById("new-output-type").value,
        title: title,
        detail: document.getElementById("new-output-detail").value.trim(),
        date: today()
      });
      save(found.store);
      render();
    },

    deleteOutput: function (id, idx) {
      var found = getProject(id);
      if (!found) return;
      found.project.outputs.splice(idx, 1);
      save(found.store);
      render();
    },

    exportData: function () {
      var blob = new Blob([JSON.stringify(load(), null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "practitioner-research-projects-" + today() + ".json";
      a.click();
      URL.revokeObjectURL(a.href);
    },

    importData: function () {
      var input = document.createElement("input");
      input.type = "file";
      input.accept = ".json,application/json";
      input.onchange = function () {
        var file = input.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var data = JSON.parse(reader.result);
            if (!data || !Array.isArray(data.projects)) throw new Error("bad format");
            if (!confirm("Import " + data.projects.length + " project(s)? This replaces the data currently on this device.")) return;
            save(data);
            render();
          } catch (e) {
            alert("That file does not look like a Practitioner Research Companion export.");
          }
        };
        reader.readAsText(file);
      };
      input.click();
    }
  };

  /* ---------------- router ---------------- */

  function render() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\//, "").split("/").filter(Boolean);

    if (parts.length === 0) return viewHome();

    switch (parts[0]) {
      case "learn":
        return parts[1] ? viewStage(parts[1]) : viewLearn();
      case "projects":
        if (!parts[1]) return viewProjects();
        if (parts[1] === "new") return viewProjectForm(null);
        if (parts[2] === "edit") return viewProjectForm(parts[1]);
        return viewProjectDetail(parts[1], parts[2]);
      case "tools":
        return viewTools(parts[1]);
      case "glossary":
        return viewGlossary();
      default:
        return viewHome();
    }
  }

  window.addEventListener("hashchange", function () {
    render();
    window.scrollTo(0, 0);
  });
  render();

})();
