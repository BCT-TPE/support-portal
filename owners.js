// Support Portal: who owns each claim (2026-11-19).
// Shared by index.html (Owner column) and ticket.html (Owner menu and triage), so both pages show the same person.
// Sample data. People and the assignments are made up for the proposal.
(function () {
  var PEOPLE = [
    { id: 'admin', name: 'Admin', ini: 'AD', role: 'Service Ops', tone: '' },
    { id: 'peter', name: 'Péter Nagy', ini: 'PN', role: 'Service Ops', tone: 't1' },
    { id: 'quality', name: 'Quality team queue', ini: 'QT', role: 'Shared queue', tone: 't3' }
  ];
  // Fixed owners for the claims named in the prototype. null = nobody owns it yet (untriaged).
  var FIXED = {
    'TK-26-11-512A': null,
    'TK-26-11-7C2A': 'admin',
    'TK-26-11-407C': 'admin',
    'TK-26-11-44F5': 'admin',
    'TK-26-11-83C4': null,
    'TK-26-11-40CF': 'peter',
    'TK-26-11-D37B': null,
    'TK-26-11-17B5': 'admin'
  };
  function hash(id) { return String(id).split('').reduce(function (n, c) { return n + c.charCodeAt(0); }, 0); }
  // Other claims: in Verification, about a third are unassigned; after Verification someone always owns the claim.
  function ownerOf(id, phase) {
    if (Object.prototype.hasOwnProperty.call(FIXED, id)) return FIXED[id];
    var h = hash(id);
    if (+phase === 0) return [null, 'admin', 'peter'][h % 3];
    return h % 2 ? 'peter' : 'admin';
  }
  function person(id) { return PEOPLE.filter(function (p) { return p.id === id; })[0] || null; }
  window.TG_OWNERS = { people: PEOPLE, ownerOf: ownerOf, person: person };
})();
