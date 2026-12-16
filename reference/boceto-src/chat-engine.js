/* Profile chat engine (prototype). Matches the question against KB keywords locally.
   Bilingual: if KB_EN is defined, answers/labels follow the current language and keywords of both languages match.
   Production note: replace `answerFor` with a call to an LLM that receives this KB as context. */
(function () {
  var EN = typeof KB_EN !== 'undefined' ? KB_EN : null;
  var GREET_EN = typeof KB_GREETING_EN !== 'undefined' ? KB_GREETING_EN : null;
  var FALL_EN = typeof KB_FALLBACK_EN !== 'undefined' ? KB_FALLBACK_EN : null;
  var lang = 'es';
  var S = {
    es: { bot: 'Perfil de Javier', user: 'Vos', src: 'Fuente en el CV: ', follow: 'Seguí preguntando', typing: 'Escribiendo la respuesta…', hint: 'Escribí una pregunta o elegí una sugerida.' },
    en: { bot: "Javier's profile", user: 'You', src: 'Source in the CV: ', follow: 'Keep asking', typing: 'Writing the answer…', hint: 'Type a question or pick a suggested one.' }
  };
  var norm = function (s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  };
  var byId = {};
  KB.forEach(function (e) { byId[e.id] = e; });

  /* Entry resolved for the current language (falls back to Spanish). */
  function view(e) {
    if (lang === 'en' && EN && EN[e.id]) {
      return { id: e.id, label: EN[e.id].label, html: EN[e.id].html, src: EN[e.id].src, follow: e.follow };
    }
    return e;
  }
  function special(es, en) {
    if (lang === 'en' && en) return { id: es.id, html: en.html, src: '', follow: es.follow };
    return es;
  }
  function allKw(e) { return EN && EN[e.id] ? e.kw.concat(EN[e.id].kw) : e.kw; }

  function find(q) {
    var n = ' ' + norm(q) + ' ';
    var best = null, top = 0;
    KB.forEach(function (e) {
      var s = 0;
      allKw(e).forEach(function (k) {
        var hit = k.length < 4 ? n.indexOf(' ' + k + ' ') > -1 : n.indexOf(k) > -1;
        if (hit) s += k.length > 5 ? 3 : 2;
      });
      if (s > top) { top = s; best = e; }
    });
    return best;
  }
  window.ProfileChat = {
    find: find, KB: KB, norm: norm,
    label: function (id) { return byId[id] ? view(byId[id]).label : ''; },
    lang: function () { return lang; }
  };

  window.initProfileChat = function (root, opts) {
    opts = opts || {};
    if (opts.lang) lang = opts.lang;
    var log = root.querySelector('[data-chat-log]');
    var form = root.querySelector('[data-chat-form]');
    var input = root.querySelector('[data-chat-input]');
    var hint = root.querySelector('[data-chat-hint]');
    var reset = root.querySelector('[data-chat-reset]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var busy = false;

    function el(tag, cls, html) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (html != null) n.innerHTML = html;
      return n;
    }
    function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function scrollTo(node) {
      var top = node.offsetTop - 8;
      if (log.scrollTo) log.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' }); else log.scrollTop = top;
    }
    function followHtml(ids) {
      var items = (ids || []).map(function (id) { return byId[id]; }).filter(Boolean);
      if (!items.length) return '';
      return '<div class="msg__follow"><span class="msg__follow-t">' + S[lang].follow + '</span>' +
        items.map(function (e) { return '<button type="button" class="chip" data-id="' + e.id + '">' + esc(view(e).label) + '</button>'; }).join('') + '</div>';
    }
    function botNode(entry) {
      var n = el('article', 'msg msg--bot');
      n.innerHTML = '<div class="msg__who">' + S[lang].bot + '</div><div class="msg__body">' + entry.html + '</div>' +
        (entry.src ? '<p class="msg__src">' + S[lang].src + esc(entry.src) + '</p>' : '') + followHtml(entry.follow);
      return n;
    }
    function userNode(text) {
      var n = el('div', 'msg msg--user');
      n.innerHTML = '<div class="msg__who">' + S[lang].user + '</div><div class="msg__body"><p>' + esc(text) + '</p></div>';
      return n;
    }
    function typingNode() {
      return el('div', 'msg msg--bot msg--typing', '<div class="msg__who">' + S[lang].bot + '</div><div class="msg__body" role="status"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr">' + S[lang].typing + '</span></div>');
    }

    function greet() {
      if (opts.greet === false) return;
      log.appendChild(botNode(special(KB_GREETING, GREET_EN)));
    }
    function setStarted(v) { if (v) root.setAttribute('data-started', 'true'); else root.removeAttribute('data-started'); }

    function ask(text, id) {
      text = (text || '').trim();
      if (!text || busy) return;
      busy = true;
      setStarted(true);
      if (hint) hint.textContent = '';
      var u = userNode(text);
      log.appendChild(u);
      scrollTo(u);
      var t = typingNode();
      log.appendChild(t);
      var found = (id && byId[id]) || find(text);
      var entry = found ? view(found) : special(KB_FALLBACK, FALL_EN);
      setTimeout(function () {
        var b = botNode(entry);
        log.replaceChild(b, t);
        scrollTo(b);
        busy = false;
        root.dispatchEvent(new CustomEvent('profilechat:answered', { detail: { id: entry.id } }));
      }, reduce ? 0 : 700);
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = input.value.trim();
      if (!v) { if (hint) hint.textContent = S[lang].hint; input.focus(); return; }
      input.value = '';
      ask(v);
      input.focus();
    });
    root.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-q],[data-id]');
      if (!b || !root.contains(b)) return;
      var id = b.getAttribute('data-id');
      var q = b.getAttribute('data-q') || (id && byId[id] && view(byId[id]).label);
      ask(q, id);
    });
    if (reset) reset.addEventListener('click', function () {
      log.innerHTML = ''; busy = false; setStarted(false); greet(); input.focus();
    });
    greet();
    return {
      ask: ask,
      root: root,
      /* Switch language. Re-renders the greeting only if the conversation has not started. */
      setLang: function (l) {
        lang = l === 'en' ? 'en' : 'es';
        if (hint) hint.textContent = '';
        if (!log.querySelector('.msg--user')) { log.innerHTML = ''; greet(); }
      }
    };
  };
})();
