/* Local ticket store backed by localStorage. Shared by index.html and ticket.html. */
(function () {
  var KEY = "agentops.sprint.v1";
  var STATUSES = ["New", "In Process", "In Review", "Closed"];
  var TYPES = ["User Story", "Task"];

  function seed() {
    return {
      sprints: [
        { id: "sprint-1", name: "Sprint 1" },
        { id: "sprint-2", name: "Sprint 2" }
      ],
      nextId: 5,
      tickets: [
        { id: 1, type: "User Story", title: "Customer can cancel pending order", status: "In Process", sprintId: "sprint-1", parentId: null, related: [], assignee: "", description: "As a customer, I want to cancel my pending order.", acceptance: "- Pending orders can be cancelled\n- Shipped orders are rejected" },
        { id: 2, type: "Task", title: "Implement cancellation API", status: "In Review", sprintId: "sprint-1", parentId: 1, related: [3], assignee: "", description: "", acceptance: "" },
        { id: 3, type: "Task", title: "Implement order state transition", status: "New", sprintId: "sprint-1", parentId: 1, related: [2], assignee: "", description: "", acceptance: "" },
        { id: 4, type: "User Story", title: "System refunds eligible payments", status: "New", sprintId: "sprint-2", parentId: null, related: [1], assignee: "", description: "", acceptance: "" }
      ]
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* fall through to seed */ }
    var data = seed();
    save(data);
    return data;
  }

  function save(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function find(data, id) {
    for (var i = 0; i < data.tickets.length; i++) {
      if (data.tickets[i].id === id) return data.tickets[i];
    }
    return null;
  }

  function addTicket(data, fields) {
    var t = Object.assign({ related: [], assignee: "", description: "", acceptance: "", parentId: null, status: "New" }, fields);
    t.id = data.nextId++;
    data.tickets.push(t);
    return t;
  }

  function removeTicket(data, id) {
    data.tickets = data.tickets.filter(function (t) { return t.id !== id; });
    data.tickets.forEach(function (t) {
      if (t.parentId === id) t.parentId = null;
      t.related = t.related.filter(function (r) { return r !== id; });
    });
  }

  // Keep "related" links symmetric.
  function setRelated(data, id, relatedIds) {
    data.tickets.forEach(function (t) {
      if (t.id === id) { t.related = relatedIds.slice(); return; }
      var has = t.related.indexOf(id) >= 0;
      var want = relatedIds.indexOf(t.id) >= 0;
      if (want && !has) t.related.push(id);
      if (!want && has) t.related = t.related.filter(function (r) { return r !== id; });
    });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  window.Store = { STATUSES: STATUSES, TYPES: TYPES, load: load, save: save, find: find, addTicket: addTicket, removeTicket: removeTicket, setRelated: setRelated, esc: esc };
})();
