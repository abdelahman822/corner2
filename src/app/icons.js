window.CORNER_ICONS = {
  home: '<svg viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>',
  var: '<svg viewBox="0 0 24 24"><path d="M5 6h14"/><path d="M8 12h8"/><path d="M10 18h4"/></svg>',
  community: '<svg viewBox="0 0 24 24"><path d="M6 19a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3"/><circle cx="12" cy="8" r="3"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  goal: '<svg viewBox="0 0 24 24"><path d="M12 4c3 0 6 3 6 6 0 5-6 10-6 10S6 15 6 10c0-3 3-6 6-6Z"/><path d="M10 10h4"/><path d="M12 8v4"/></svg>',
  red: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  comments: '<svg viewBox="0 0 24 24"><path d="M7 7h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H10l-3 3V9a2 2 0 0 1 2-2Z"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1Z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M14 6h4a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4"/><path d="m10 12 6-4"/><path d="m10 12 6 4"/><path d="M18 8v8"/></svg>'
};
window.renderCornerIcon = function(name, extraClass) {
  const svg = window.CORNER_ICONS[name] || window.CORNER_ICONS.home || '';
  return `<span class="icon-shell${extraClass ? ' ' + extraClass : ''}">${svg}</span>`;
};
