(function () {
  'use strict';
  var KEY = 'giftledger.v1', LKEY = 'giftledger.lang';
  var T = {
    ar: {
      title: '\u062f\u0641\u062a\u0631 \u0627\u0644\u0647\u062f\u0627\u064a\u0627 \u0648\u0627\u0644\u0646\u0642\u0648\u0637', sub: '\u0633\u062c\u0651\u0644 \u0627\u0644\u0644\u064a \u0623\u0639\u0637\u064a\u062a\u0647 \u0648\u0627\u0644\u0644\u064a \u062c\u0627\u0643\u060c \u0648\u0645\u0627 \u062a\u0646\u0633\u0649 \u062a\u0631\u062f \u0627\u0644\u0648\u0627\u062c\u0628.',
      add: '\u0625\u0636\u0627\u0641\u0629', people: '\u0627\u0644\u0623\u0634\u062e\u0627\u0635', entries: '\u0627\u0644\u0633\u062c\u0644', lang: 'English',
      gave: '\u0623\u0639\u0637\u064a\u062a', got: '\u0627\u0633\u062a\u0644\u0645\u062a', person: '\u0627\u0644\u0627\u0633\u0645', amount: '\u0627\u0644\u0645\u0628\u0644\u063a \u0623\u0648 \u0642\u064a\u0645\u0629 \u0627\u0644\u0647\u062f\u064a\u0629', cur: '\u0627\u0644\u0639\u0645\u0644\u0629', date: '\u0627\u0644\u062a\u0627\u0631\u064a\u062e',
      event: '\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629', note: '\u0645\u0644\u0627\u062d\u0638\u0629 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)', save: '\u062d\u0641\u0638', update: '\u062a\u062d\u062f\u064a\u062b', cancel: '\u0625\u0644\u063a\u0627\u0621', del: '\u062d\u0630\u0641', edit: '\u062a\u0639\u062f\u064a\u0644',
      confirmDel: '\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u0630\u0641\u061f', yesDel: '\u0646\u0639\u0645\u060c \u0627\u062d\u0630\u0641',
      e_wedding: '\u0646\u0642\u0648\u0637 \u0632\u0648\u0627\u062c', e_shagun: '\u0634\u0627\u062c\u064f\u0646 / \u0645\u0648\u064a', e_angpao: '\u0623\u0646\u063a \u0628\u0627\u0648 / \u0638\u0631\u0641 \u0623\u062d\u0645\u0631', e_eid: '\u0639\u064a\u062f\u064a\u0629', e_baby: '\u0645\u0648\u0644\u0648\u062f \u062c\u062f\u064a\u062f',
      e_grad: '\u062a\u062e\u0631\u062c / \u0646\u062c\u0627\u062d', e_condol: '\u0639\u0632\u0627\u0621 / \u0645\u0633\u0627\u0639\u062f\u0629', e_other: '\u0623\u062e\u0631\u0649',
      empty: '\u0645\u0627 \u0641\u064a\u0647 \u0633\u062c\u0644\u0627\u062a \u0628\u0639\u062f. \u0627\u0636\u063a\u0637 \u00ab\u0625\u0636\u0627\u0641\u0629\u00bb \u0648\u0633\u062c\u0651\u0644 \u0623\u0648\u0644 \u0647\u062f\u064a\u0629.', emptyPeople: '\u0645\u0627 \u0641\u064a\u0647 \u0623\u0634\u062e\u0627\u0635 \u0628\u0639\u062f.',
      noMatch: '\u0645\u0627 \u0641\u064a\u0647 \u0646\u062a\u0627\u0626\u062c \u0644\u0644\u0628\u062d\u062b.', search: '\u0628\u062d\u062b \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0629', all: '\u0627\u0644\u0643\u0644',
      totals: '\u0627\u0644\u0645\u062c\u0627\u0645\u064a\u0639 \u062d\u0633\u0628 \u0627\u0644\u0639\u0645\u0644\u0629 (\u0628\u062f\u0648\u0646 \u062a\u062d\u0648\u064a\u0644)', net: '\u0627\u0644\u0635\u0627\u0641\u064a',
      eName: '\u0627\u0643\u062a\u0628 \u0627\u0644\u0627\u0633\u0645.', eAmount: '\u0627\u0643\u062a\u0628 \u0645\u0628\u0644\u063a\u0627\u064b \u0623\u0643\u0628\u0631 \u0645\u0646 \u0635\u0641\u0631.', eCur: '\u0627\u0643\u062a\u0628 \u0631\u0645\u0632 \u0627\u0644\u0639\u0645\u0644\u0629 \u0645\u0646 3 \u0623\u062d\u0631\u0641 \u0645\u062b\u0644 SAR.', eDate: '\u0627\u0644\u062a\u0627\u0631\u064a\u062e \u063a\u064a\u0631 \u0635\u062d\u064a\u062d.',
      youGaveMore: '\u0623\u0646\u062a \u0623\u0639\u0637\u064a\u062a\u0647\u0645 \u0623\u0643\u062b\u0631 \u0628\u0640 ', theyGaveMore: '\u0647\u0645 \u0623\u0639\u0637\u0648\u0643 \u0623\u0643\u062b\u0631 \u0628\u0640 ', even: '\u0645\u062a\u0633\u0627\u0648\u064a',
      export: '\u0646\u0633\u062e\u0629 \u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629 (\u062a\u0646\u0632\u064a\u0644)', import: '\u0627\u0633\u062a\u0631\u062c\u0627\u0639 \u0646\u0633\u062e\u0629', imported: '\u062a\u0645 \u0627\u0644\u0627\u0633\u062a\u0631\u062c\u0627\u0639: ', badFile: '\u0627\u0644\u0645\u0644\u0641 \u063a\u064a\u0631 \u0635\u0627\u0644\u062d.',
      storeBad: '\u0627\u0644\u062a\u062e\u0632\u064a\u0646 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0645\u062a\u0635\u0641\u062d. \u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u0644\u0646 \u062a\u064f\u062d\u0641\u0638 \u0628\u0639\u062f \u0627\u0644\u0625\u063a\u0644\u0627\u0642.',
      privacy: '\u0643\u0644 \u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u062a\u0628\u0642\u0649 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643 \u0641\u0642\u0637. \u0644\u0627 \u062d\u0633\u0627\u0628 \u0648\u0644\u0627 \u0633\u064a\u0631\u0641\u0631. \u0644\u0627 \u062a\u0643\u062a\u0628 \u0641\u064a \u0627\u0644\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0631\u0645\u0648\u0632 \u062a\u062d\u0642\u0642 (OTP) \u0648\u0644\u0627 \u0623\u0631\u0642\u0627\u0645 \u0628\u0637\u0627\u0642\u0627\u062a \u0623\u0648 \u062d\u0633\u0627\u0628\u0627\u062a. \u0645\u0644\u0641 \u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629 \u064a\u062d\u062a\u0648\u064a \u0623\u0633\u0645\u0627\u0621 \u0648\u0645\u0628\u0627\u0644\u063a\u060c \u0641\u062a\u0639\u0627\u0645\u0644 \u0645\u0639\u0647 \u0643\u0645\u0644\u0641 \u062d\u0633\u0627\u0633 \u0648\u0644\u0627 \u062a\u0631\u0633\u0644\u0647 \u0644\u0623\u062d\u062f.',
      count: '\u0633\u062c\u0644', hint: '\u0645\u062b\u0627\u0644: SAR \u0623\u0648 INR \u0623\u0648 USD', saved: '\u062a\u0645 \u0627\u0644\u062d\u0641\u0638.', deleted: '\u062a\u0645 \u0627\u0644\u062d\u0630\u0641.', back: '\u0631\u062c\u0648\u0639'
    },
    en: {
      title: 'Gift Ledger', sub: 'Record what you gave and received, so you can return the favor.',
      add: 'Add', people: 'People', entries: 'Entries', lang: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629',
      gave: 'I gave', got: 'I received', person: 'Name', amount: 'Amount or gift value', cur: 'Currency', date: 'Date',
      event: 'Occasion', note: 'Note (optional)', save: 'Save', update: 'Update', cancel: 'Cancel', del: 'Delete', edit: 'Edit',
      confirmDel: 'Confirm delete?', yesDel: 'Yes, delete',
      e_wedding: 'Wedding nuqoot', e_shagun: 'Shagun / Moi', e_angpao: 'Ang pao / Red envelope', e_eid: 'Eidiya', e_baby: 'New baby',
      e_grad: 'Graduation / Success', e_condol: 'Condolence / Help', e_other: 'Other',
      empty: 'No entries yet. Tap Add and record your first gift.', emptyPeople: 'No people yet.',
      noMatch: 'Nothing matches your search.', search: 'Search by name or note', all: 'All',
      totals: 'Totals by currency (no conversion)', net: 'Net',
      eName: 'Enter a name.', eAmount: 'Enter an amount above zero.', eCur: 'Enter a 3-letter currency code such as USD.', eDate: 'The date is not valid.',
      youGaveMore: 'You gave them more by ', theyGaveMore: 'They gave you more by ', even: 'Even',
      export: 'Backup (download)', import: 'Restore backup', imported: 'Restored: ', badFile: 'This file is not valid.',
      storeBad: 'Storage is not available in this browser. Your data will not be kept after closing.',
      privacy: 'All your data stays on your device. No account, no server. Do not put OTP codes or card or account numbers in notes. The backup file contains names and amounts, so treat it as sensitive and do not share it.',
      count: 'entries', hint: 'Example: SAR, INR or USD', saved: 'Saved.', deleted: 'Deleted.', back: 'Back'
    }
  };
  var EVENTS = ['wedding', 'shagun', 'angpao', 'eid', 'baby', 'grad', 'condol', 'other'];
  var CURS = ['SAR', 'AED', 'KWD', 'QAR', 'BHD', 'OMR', 'EGP', 'JOD', 'USD', 'EUR', 'GBP', 'INR', 'PKR', 'BDT', 'CNY', 'JPY', 'KRW', 'VND', 'IDR', 'MYR', 'SGD', 'TRY'];
  var S = { lang: 'ar', entries: [], tab: 'entries', view: 'main', form: null, editing: null, err: '', msg: '', q: '', dir: 'all', confirm: null, ok: true, lastCur: 'SAR' };

  function load() {
    try {
      var l = localStorage.getItem(LKEY); if (l === 'ar' || l === 'en') S.lang = l;
      var raw = localStorage.getItem(KEY);
      if (raw) { var d = JSON.parse(raw); if (d && Array.isArray(d.entries)) S.entries = d.entries.filter(valid); if (d && d.lastCur) S.lastCur = d.lastCur; }
    } catch (e) { S.ok = false; }
    try { localStorage.setItem('giftledger.probe', '1'); localStorage.removeItem('giftledger.probe'); } catch (e) { S.ok = false; }
  }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify({ entries: S.entries, lastCur: S.lastCur })); S.ok = true; } catch (e) { S.ok = false; } }
  function valid(x) { return x && typeof x.person === 'string' && (x.dir === 'gave' || x.dir === 'got') && typeof x.amount === 'number' && isFinite(x.amount) && x.amount > 0 && typeof x.cur === 'string' && typeof x.date === 'string' && x.id; }
  function t(k) { return T[S.lang][k]; }
  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') n[k] = attrs[k];
      else if (k === 'value') n.value = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function validDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return false;
    var y = +m[1], mo = +m[2], d = +m[3]; if (y < 1900 || y > 2200) return false;
    var dt = new Date(Date.UTC(y, mo - 1, d)); return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
  }
  function fmt(n, cur) {
    var neg = n < 0, v = new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(n));
    return '\u2066' + (neg ? '-' : '') + v + '\u00A0' + cur + '\u2069';
  }
  function round(n) { return Math.round(n * 100) / 100; }
  function uid() { return 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function blank() { return { person: '', dir: 'gave', event: 'wedding', amount: '', cur: S.lastCur, date: today(), note: '' }; }

  function totals(list) {
    var m = {};
    list.forEach(function (e) { var o = m[e.cur] || (m[e.cur] = { gave: 0, got: 0 }); o[e.dir] += e.amount; });
    return m;
  }
  function norm(s) { return s.trim().replace(/\s+/g, ' ').toLowerCase(); }

  function render(keepFocus) {
    var app = document.getElementById('app'); var fid = document.activeElement && document.activeElement.id; var pos = null;
    if (keepFocus && fid) { var a = document.activeElement; try { pos = a.selectionStart; } catch (e) {} }
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('title');
    app.innerHTML = '';
    app.appendChild(S.view === 'form' ? formView() : mainView());
    if (keepFocus && fid) { var n = document.getElementById(fid); if (n) { n.focus(); try { if (pos != null) n.setSelectionRange(pos, pos); } catch (e) {} } }
  }

  function header() {
    return h('div', { class: 'top' }, [
      h('div', null, [h('h1', { text: t('title') }), h('p', { class: 'sub', text: t('sub') })]),
      h('button', { class: 'ghost', id: 'langbtn', text: t('lang'), onclick: function () { S.lang = S.lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem(LKEY, S.lang); } catch (e) {} render(); } })
    ]);
  }

  function mainView() {
    var f = document.createDocumentFragment();
    f.appendChild(header());
    if (!S.ok) f.appendChild(h('div', { class: 'warn', text: t('storeBad') }));
    f.appendChild(h('button', { class: 'primary', id: 'addbtn', style: 'width:100%;margin-top:14px', text: '+ ' + t('add'), onclick: function () { S.form = blank(); S.editing = null; S.err = ''; S.view = 'form'; render(); window.scrollTo(0, 0); } }));
    if (S.msg) f.appendChild(h('div', { class: 'ok', id: 'msg', text: S.msg }));
    if (S.err) f.appendChild(h('div', { class: 'err', id: 'err', text: S.err }));
    if (!S.entries.length) {
      f.appendChild(h('div', { class: 'empty', id: 'empty', text: t('empty') }));
    } else {
      f.appendChild(h('h2', { text: t('totals') }));
      var tt = totals(S.entries);
      Object.keys(tt).sort().forEach(function (c) {
        var o = tt[c], net = round(o.got - o.gave);
        f.appendChild(h('div', { class: 'card tot' }, [
          h('div', null, [h('span', { class: 'sub', text: t('gave') }), h('b', { class: 'gave', text: fmt(round(o.gave), c) })]),
          h('div', null, [h('span', { class: 'sub', text: t('got') }), h('b', { class: 'got', text: fmt(round(o.got), c) })]),
          h('div', null, [h('span', { class: 'sub', text: t('net') }), h('b', { text: (net > 0 ? '+' : '') + fmt(net, c) })])
        ]));
      });
      f.appendChild(h('div', { class: 'tabs' }, ['entries', 'people'].map(function (k) {
        return h('button', { class: S.tab === k ? 'sel' : '', text: t(k), onclick: function () { S.tab = k; S.confirm = null; render(); } });
      })));
      f.appendChild(h('input', { id: 'q', type: 'search', placeholder: t('search'), value: S.q, 'aria-label': t('search'), oninput: function (e) { S.q = e.target.value; render(true); } }));
      f.appendChild(h('div', { class: 'row', style: 'margin-top:8px' }, ['all', 'gave', 'got'].map(function (k) {
        return h('button', { class: S.dir === k ? 'sel' : '', text: t(k), onclick: function () { S.dir = k; render(); } });
      })));
      var list = S.entries.filter(function (e) {
        if (S.dir !== 'all' && e.dir !== S.dir) return false;
        var q = norm(S.q); if (!q) return true;
        return norm(e.person).indexOf(q) >= 0 || norm(e.note || '').indexOf(q) >= 0;
      });
      if (S.tab === 'people') f.appendChild(peopleView(list)); else f.appendChild(entriesView(list));
    }
    f.appendChild(h('div', { style: 'height:16px' }));
    f.appendChild(h('div', { class: 'row' }, [
      h('button', { id: 'exp', text: t('export'), onclick: doExport }),
      h('button', { id: 'impbtn', text: t('import'), onclick: function () { document.getElementById('file').click(); } }),
      h('input', { id: 'file', type: 'file', accept: 'application/json,.json', style: 'display:none', onchange: doImport })
    ]));
    f.appendChild(h('p', { class: 'sub', style: 'margin-top:16px', text: t('privacy') }));
    return f;
  }

  function entriesView(list) {
    var f = document.createDocumentFragment();
    if (!list.length) { f.appendChild(h('div', { class: 'empty', text: t('noMatch') })); return f; }
    list.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }).forEach(function (e) {
      var c = h('div', { class: 'card', 'data-id': e.id }, [
        h('div', { class: 'head' }, [
          h('b', { class: 'note', text: e.person }),
          h('span', { class: 'amt ' + e.dir, text: (e.dir === 'gave' ? '- ' : '+ ') + fmt(e.amount, e.cur) })
        ]),
        h('div', { class: 'sub', text: t(e.dir) + ' | ' + t('e_' + (EVENTS.indexOf(e.event) >= 0 ? e.event : 'other')) + ' | ' + e.date }),
        e.note ? h('p', { class: 'note', text: e.note }) : null
      ]);
      var acts = h('div', { class: 'row' });
      if (S.confirm === e.id) {
        acts.appendChild(h('button', { class: 'danger', text: t('yesDel'), onclick: function () { S.entries = S.entries.filter(function (x) { return x.id !== e.id; }); S.confirm = null; S.msg = t('deleted'); S.err = ''; persist(); render(); } }));
        acts.appendChild(h('button', { text: t('cancel'), onclick: function () { S.confirm = null; render(); } }));
      } else {
        acts.appendChild(h('button', { class: 'ghost', text: t('edit'), onclick: function () { S.form = { person: e.person, dir: e.dir, event: e.event, amount: String(e.amount), cur: e.cur, date: e.date, note: e.note || '' }; S.editing = e.id; S.err = ''; S.view = 'form'; render(); window.scrollTo(0, 0); } }));
        acts.appendChild(h('button', { class: 'ghost', text: t('del'), onclick: function () { S.confirm = e.id; render(); } }));
      }
      c.appendChild(acts); f.appendChild(c);
    });
    return f;
  }

  function peopleView(list) {
    var f = document.createDocumentFragment(); var m = {};
    list.forEach(function (e) {
      var k = norm(e.person); var p = m[k] || (m[k] = { name: e.person, cur: {}, n: 0 });
      var o = p.cur[e.cur] || (p.cur[e.cur] = { gave: 0, got: 0 }); o[e.dir] += e.amount; p.n++;
    });
    var keys = Object.keys(m).sort();
    if (!keys.length) { f.appendChild(h('div', { class: 'empty', text: t('noMatch') })); return f; }
    keys.forEach(function (k) {
      var p = m[k]; var lines = [];
      Object.keys(p.cur).sort().forEach(function (c) {
        var o = p.cur[c], d = round(o.got - o.gave);
        var hint = d === 0 ? t('even') : d < 0 ? t('youGaveMore') + fmt(-d, c) : t('theyGaveMore') + fmt(d, c);
        lines.push(h('div', { class: 'sub', text: t('gave') + ' ' + fmt(round(o.gave), c) + ' | ' + t('got') + ' ' + fmt(round(o.got), c) }));
        lines.push(h('p', { text: hint }));
      });
      f.appendChild(h('div', { class: 'card' }, [h('div', { class: 'head' }, [h('b', { class: 'note', text: p.name }), h('span', { class: 'sub', text: p.n + ' ' + t('count') })])].concat(lines)));
    });
    return f;
  }

  function field(label, id, el) { return h('div', null, [h('label', { for: id, text: label }), el]); }

  function formView() {
    var F = S.form; var f = document.createDocumentFragment();
    f.appendChild(h('div', { class: 'top' }, [h('h1', { text: S.editing ? t('edit') : t('add') }), h('button', { class: 'ghost', text: t('back'), onclick: function () { S.view = 'main'; S.err = ''; render(); } })]));
    f.appendChild(h('div', { class: 'row', style: 'margin-top:8px' }, ['gave', 'got'].map(function (k) {
      return h('button', { class: F.dir === k ? 'sel' : '', id: 'dir_' + k, text: t(k), onclick: function () { F.dir = k; render(); } });
    })));
    f.appendChild(field(t('person'), 'person', h('input', { id: 'person', value: F.person, maxlength: '80', autocomplete: 'off', oninput: function (e) { F.person = e.target.value; } })));
    var cd = h('datalist', { id: 'curs' }, CURS.map(function (c) { return h('option', { value: c }); }));
    f.appendChild(h('div', { class: 'two' }, [
      field(t('amount'), 'amount', h('input', { id: 'amount', type: 'text', inputmode: 'decimal', value: F.amount, autocomplete: 'off', oninput: function (e) { F.amount = e.target.value; } })),
      h('div', null, [h('label', { for: 'cur', text: t('cur') }), h('input', { id: 'cur', list: 'curs', value: F.cur, maxlength: '3', autocomplete: 'off', style: 'text-transform:uppercase', placeholder: 'SAR', oninput: function (e) { F.cur = e.target.value; } }), cd])
    ]));
    var sel = h('select', { id: 'event', onchange: function (e) { F.event = e.target.value; } }, EVENTS.map(function (k) { var o = h('option', { value: k, text: t('e_' + k) }); if (F.event === k) o.selected = true; return o; }));
    f.appendChild(field(t('event'), 'event', sel));
    f.appendChild(field(t('date'), 'date', h('input', { id: 'date', type: 'date', value: F.date, oninput: function (e) { F.date = e.target.value; } })));
    f.appendChild(field(t('note'), 'note', h('textarea', { id: 'note', rows: '2', maxlength: '300', value: F.note, oninput: function (e) { F.note = e.target.value; } })));
    if (S.err) f.appendChild(h('div', { class: 'err', id: 'err', text: S.err }));
    f.appendChild(h('div', { class: 'row', style: 'margin-top:16px' }, [
      h('button', { class: 'primary', id: 'savebtn', text: S.editing ? t('update') : t('save'), onclick: submit }),
      h('button', { text: t('cancel'), onclick: function () { S.view = 'main'; S.err = ''; render(); } })
    ]));
    return f;
  }

  function parseAmount(s) {
    s = String(s).trim().replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x660; }).replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x6F0; }).replace(/\u066B/g, '.').replace(/[,\u066C\s]/g, '');
    if (!/^\d+(\.\d{1,2})?$/.test(s)) { if (/^\d+\.\d+$/.test(s)) return Math.round(parseFloat(s) * 100) / 100; return NaN; }
    return parseFloat(s);
  }

  function submit() {
    var F = S.form, name = F.person.trim().replace(/\s+/g, ' '), amt = parseAmount(F.amount), cur = F.cur.trim().toUpperCase();
    S.err = '';
    if (!name) S.err = t('eName');
    else if (!(amt > 0) || amt > 1e12) S.err = t('eAmount');
    else if (!/^[A-Z]{3}$/.test(cur)) S.err = t('eCur');
    else if (!validDate(F.date)) S.err = t('eDate');
    if (S.err) { render(true); return; }
    var rec = { id: S.editing || uid(), person: name, dir: F.dir, event: F.event, amount: amt, cur: cur, date: F.date, note: F.note.trim() };
    if (S.editing) S.entries = S.entries.map(function (x) { return x.id === S.editing ? rec : x; }); else S.entries.push(rec);
    S.lastCur = cur; S.editing = null; S.form = null; S.view = 'main'; S.msg = t('saved'); persist(); render(); window.scrollTo(0, 0);
  }

  function doExport() {
    var blob = new Blob([JSON.stringify({ app: 'giftledger', version: 1, entries: S.entries }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'gift-ledger-' + today() + '.json';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function doImport(e) {
    var file = e.target.files && e.target.files[0]; if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(r.result); var list = Array.isArray(d) ? d : d.entries;
        if (!Array.isArray(list)) throw 0;
        var good = list.filter(valid).map(function (x) { return { id: String(x.id), person: String(x.person).slice(0, 80), dir: x.dir, event: x.event || 'other', amount: x.amount, cur: String(x.cur).toUpperCase().slice(0, 3), date: x.date, note: String(x.note || '').slice(0, 300) }; });
        if (!good.length) throw 0;
        var ids = {}; S.entries.forEach(function (x) { ids[x.id] = 1; });
        var added = good.filter(function (x) { return !ids[x.id]; });
        S.entries = S.entries.concat(added); persist(); S.err = ''; S.msg = t('imported') + added.length; render();
      } catch (x) { S.msg = ''; S.err = t('badFile'); render(); }
    };
    r.onerror = function () { S.err = t('badFile'); render(); };
    r.readAsText(file);
  }

  window.__gl = { S: S, render: render };
  load(); render();
  if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
})();
