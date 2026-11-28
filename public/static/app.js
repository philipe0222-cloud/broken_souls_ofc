/* BROKEN SOULS — comportamento do site.
   Tudo é aprimoramento progressivo: sem JavaScript, as páginas, links e a busca (/busca) continuam funcionando.
   Dados do leitor ficam apenas no localStorage deste navegador. */
(function () {
  'use strict'
  var doc = document
  var root = doc.documentElement
  var $ = function (s, c) { return (c || doc).querySelector(s) }
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)) }

  // ---------------------------------------------------------------- armazenamento
  var K = { prefs: 'bs:prefs', progress: 'bs:progress', read: 'bs:read', favs: 'bs:favs' }
  var DEFAULTS = {
    theme: 'dark',
    reduceMotion: false,
    spoilers: true,
    reader: { size: 18, lh: 1.8, width: 680, font: 'serif', bg: 'auto' }
  }
  function load(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key))
      return v == null ? fallback : v
    } catch (e) { return fallback }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true } catch (e) { return false }
  }
  function getPrefs() {
    var p = load(K.prefs, {})
    var r = Object.assign({}, DEFAULTS.reader, p.reader || {})
    return Object.assign({}, DEFAULTS, p, { reader: r })
  }
  function setPrefs(p) { save(K.prefs, p) }

  // ---------------------------------------------------------------- utilidades
  var toastTimer
  function toast(msg) {
    var t = $('#toast')
    if (!t) return
    t.textContent = msg
    t.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(function () { t.classList.remove('show') }, 2600)
  }
  function el(tag, attrs, children) {
    var n = doc.createElement(tag)
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k]
      else if (k === 'class') n.className = attrs[k]
      else n.setAttribute(k, attrs[k])
    })
    ;(children || []).forEach(function (c) { if (c) n.appendChild(c) })
    return n
  }
  function confirmDialog(title, text, okLabel) {
    return new Promise(function (resolve) {
      var d = $('#confirm-dialog')
      if (!d || !d.showModal) { resolve(window.confirm(text)); return }
      $('#confirm-title').textContent = title
      $('#confirm-text').textContent = text
      $('#confirm-ok').textContent = okLabel || 'Confirmar'
      d.returnValue = ''
      var done = function () { d.removeEventListener('close', done); resolve(d.returnValue === 'ok') }
      d.addEventListener('close', done)
      d.showModal()
    })
  }
  function chaptersList() {
    var n = $('#bs-chapters')
    if (!n) return []
    try { return JSON.parse(n.textContent) } catch (e) { return [] }
  }
  function pctText(p) { return Math.round(p * 100) + '%' }

  // ---------------------------------------------------------------- tema
  function resolvedTheme(pref) {
    if (pref === 'system') return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    return pref
  }
  function applyTheme(pref) {
    var t = resolvedTheme(pref)
    root.setAttribute('data-theme', t)
    root.setAttribute('data-theme-pref', pref)
    var m = $('meta[name="theme-color"]')
    if (m) m.setAttribute('content', t === 'light' ? '#F4F2F7' : '#09080D')
    var b = $('#theme-toggle')
    if (b) b.setAttribute('aria-label', t === 'light' ? 'Mudar para o tema escuro' : 'Mudar para o tema claro')
  }
  function applyMotion(on) {
    if (on) root.setAttribute('data-motion', 'reduce')
    else root.removeAttribute('data-motion')
  }
  function applyReader(r) {
    var s = root.style
    s.setProperty('--r-size', r.size + 'px')
    s.setProperty('--r-lh', String(r.lh))
    s.setProperty('--r-width', r.width + 'px')
    if (r.font === 'sans') s.setProperty('--r-font', 'var(--font-ui)')
    else s.removeProperty('--r-font')
    if (r.bg && r.bg !== 'auto') root.setAttribute('data-rbg', r.bg)
    else root.removeAttribute('data-rbg')
  }
  var prefs = getPrefs()
  applyTheme(prefs.theme)
  applyMotion(prefs.reduceMotion)
  applyReader(prefs.reader)
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', function () {
    if (getPrefs().theme === 'system') applyTheme('system')
  })
  var themeBtn = $('#theme-toggle')
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var p = getPrefs()
    p.theme = resolvedTheme(p.theme) === 'dark' ? 'light' : 'dark'
    setPrefs(p)
    applyTheme(p.theme)
  })

  // ---------------------------------------------------------------- menu
  var menuBtn = $('#menu-toggle')
  function setMenu(open) {
    doc.body.classList.toggle('menu-open', open)
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', String(open))
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
    }
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!doc.body.classList.contains('menu-open')) })
  $$('#main-nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false) }) })
  $$('[data-sub]').forEach(function (li) {
    var btn = $('.sub-btn', li)
    btn.addEventListener('click', function () {
      var open = !li.classList.contains('open')
      li.classList.toggle('open', open)
      btn.setAttribute('aria-expanded', String(open))
    })
  })
  doc.addEventListener('click', function (e) {
    $$('[data-sub].open').forEach(function (li) {
      if (!li.contains(e.target) && window.innerWidth > 900) {
        li.classList.remove('open')
        $('.sub-btn', li).setAttribute('aria-expanded', 'false')
      }
    })
  })
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false) })

  // ---------------------------------------------------------------- voltar / copiar / topo
  $$('[data-back]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      try {
        if (history.length > 1 && doc.referrer && new URL(doc.referrer).origin === location.origin) {
          e.preventDefault()
          history.back()
        }
      } catch (err) { /* segue o link */ }
    })
  })
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
    return new Promise(function (resolve, reject) {
      var ta = el('textarea', { 'aria-hidden': 'true' })
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      doc.body.appendChild(ta)
      ta.select()
      try { doc.execCommand('copy') ? resolve() : reject() } catch (e) { reject(e) }
      ta.remove()
    })
  }
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var u = new URL(b.getAttribute('data-copy') || location.href, location.origin)
      u.searchParams.delete('revelar')
      copyText(u.toString()).then(function () { toast('Link copiado.') }, function () { toast('Não foi possível copiar. Copie o endereço da barra do navegador.') })
    })
  })
  var topBtn = $('#to-top')
  if (topBtn) {
    topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: root.hasAttribute('data-motion') ? 'auto' : 'smooth' }) })
    var onScrollTop = function () { topBtn.hidden = window.scrollY < 700 }
    window.addEventListener('scroll', onScrollTop, { passive: true })
    onScrollTop()
  }

  // ---------------------------------------------------------------- favoritos
  function getFavs() { return load(K.favs, []) }
  function isFav(url) { return getFavs().some(function (f) { return f.url === url }) }
  function toggleFav(url, title, kind) {
    var list = getFavs()
    var i = list.findIndex(function (f) { return f.url === url })
    if (i >= 0) list.splice(i, 1)
    else list.unshift({ url: url, title: title, kind: kind, ts: Date.now() })
    save(K.favs, list)
    return i < 0
  }
  function paintFav(btn, on) {
    btn.setAttribute('aria-pressed', String(on))
    var l = $('[data-fav-label]', btn)
    if (l) l.textContent = on ? 'Nos favoritos' : 'Favoritar'
  }
  $$('[data-fav-url]').forEach(function (b) {
    var url = b.getAttribute('data-fav-url')
    paintFav(b, isFav(url))
    b.addEventListener('click', function () {
      var on = toggleFav(url, b.getAttribute('data-fav-title'), b.getAttribute('data-fav-kind'))
      paintFav(b, on)
      var rb = $('#rb-fav')
      if (rb) rb.setAttribute('aria-pressed', String(on))
      toast(on ? 'Adicionado aos favoritos.' : 'Removido dos favoritos.')
    })
  })

  // ---------------------------------------------------------------- spoilers (aviso de conteúdo sensível)
  var gate = $('[data-gate]')
  if (gate && getPrefs().spoilers === false) location.replace(gate.getAttribute('data-gate-url'))

  // ---------------------------------------------------------------- sumário (scroll-spy)
  var tocLinks = $$('[data-toc-link]')
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {}
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a })
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          tocLinks.forEach(function (a) { a.classList.remove('on'); a.removeAttribute('aria-current') })
          var a = map[en.target.id]
          if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'location') }
        }
      })
    }, { rootMargin: '-80px 0px -70% 0px' })
    $$('.prose h2[id]').forEach(function (h) { if (map[h.id]) io.observe(h) })
  }

  // ---------------------------------------------------------------- filtros (categorias, glossário)
  var filterState = {}
  var glossInput = $('#gloss-filter')
  function refilter() {
    var q = glossInput ? glossInput.value.trim().toLowerCase() : ''
    $$('[data-cat],[data-kind]').forEach(function (n) {
      var ok = true
      if (filterState.cat && filterState.cat !== '*' && n.hasAttribute('data-cat')) ok = ok && n.getAttribute('data-cat') === filterState.cat
      if (filterState.kind && filterState.kind !== '*' && n.hasAttribute('data-kind')) ok = ok && n.getAttribute('data-kind') === filterState.kind
      if (q && n.hasAttribute('data-text')) ok = ok && n.getAttribute('data-text').indexOf(q) >= 0
      n.hidden = !ok
    })
    $$('[data-cat-section]').forEach(function (s) { s.hidden = !$$('li[data-cat]', s).some(function (li) { return !li.hidden }) })
    $$('[data-letter]').forEach(function (s) { s.hidden = !$$('li', s).some(function (li) { return !li.hidden }) })
    var anyGloss = $$('[data-letter]').some(function (s) { return !s.hidden })
    var ge = $('#gloss-empty'); if (ge) ge.hidden = anyGloss
    var cl = $$('ul.news-list li[data-cat]')
    var ce = $('#cat-empty'); if (ce) ce.hidden = cl.some(function (li) { return !li.hidden })
  }
  $$('[data-filter-group]').forEach(function (g) {
    var key = g.getAttribute('data-filter-group')
    filterState[key] = '*'
    $$('[data-filter]', g).forEach(function (b) {
      b.addEventListener('click', function () {
        filterState[key] = b.getAttribute('data-filter')
        $$('[data-filter]', g).forEach(function (o) {
          var on = o === b
          o.classList.toggle('is-on', on)
          o.setAttribute('aria-pressed', String(on))
        })
        refilter()
      })
    })
  })
  if (glossInput) glossInput.addEventListener('input', refilter)

  // ---------------------------------------------------------------- busca
  var sd = $('#search-dialog')
  var sOpen = $('#search-open')
  var sInput = $('#search-input')
  var sRes = $('#search-results')
  var sTimer
  function renderResults(list, q) {
    sRes.textContent = ''
    if (!q) return
    if (!list.length) { sRes.appendChild(el('p', { class: 'muted', text: 'Nada encontrado. Tente outra palavra.' })); return }
    list.forEach(function (r) {
      var a = el('a', { href: r.url }, [
        el('span', { class: 'tag', text: r.kind }),
        el('strong', { text: r.title }),
        r.sensitive ? el('small', { text: 'Conteúdo sensível. A página abre com aviso.' }) : (r.summary ? el('small', { text: r.summary.length > 110 ? r.summary.slice(0, 107) + '…' : r.summary }) : null)
      ])
      sRes.appendChild(a)
    })
    var all = el('a', { href: '/busca?q=' + encodeURIComponent(q) }, [el('strong', { text: 'Ver todos os resultados' })])
    sRes.appendChild(all)
  }
  if (sd && sOpen && sd.showModal) {
    var openSearch = function (e) {
      if (e) e.preventDefault()
      if (!sd.open) sd.showModal()
      sInput.focus()
      sInput.select()
    }
    sOpen.addEventListener('click', openSearch)
    $$('[data-close]', sd).forEach(function (b) { b.addEventListener('click', function () { sd.close() }) })
    sd.addEventListener('click', function (e) { if (e.target === sd) sd.close() })
    sInput.addEventListener('input', function () {
      clearTimeout(sTimer)
      var q = sInput.value.trim()
      if (!q) { sRes.textContent = ''; return }
      sTimer = setTimeout(function () {
        fetch('/api/search?q=' + encodeURIComponent(q))
          .then(function (r) { return r.json() })
          .then(function (list) { if (sInput.value.trim() === q) renderResults(list, q) })
          .catch(function () {})
      }, 160)
    })
    doc.addEventListener('keydown', function (e) {
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var t = e.target
        if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return
        openSearch(e)
      }
    })
  }

  // ---------------------------------------------------------------- prévia de termos (wiki)
  var termCache = null
  function termData() {
    if (termCache) return Promise.resolve(termCache)
    return fetch('/api/terms').then(function (r) { return r.json() }).then(function (d) { termCache = d; return d })
  }
  var pop = null, popFor = null, hideTimer, showTimer
  var coarse = matchMedia('(hover: none)').matches
  var inReader = !!$('.reader')
  function closePop(returnFocus) {
    clearTimeout(hideTimer); clearTimeout(showTimer)
    if (pop) { pop.remove(); pop = null }
    if (returnFocus && popFor) popFor.focus()
    popFor = null
  }
  function openPop(a) {
    termData().then(function (data) {
      var d = data[a.getAttribute('data-wk')]
      if (!d) return
      closePop()
      popFor = a
      var close = el('button', { type: 'button', class: 'btn btn-ghost btn-sm wk-close', text: 'Fechar' })
      var read = el('a', { class: 'btn btn-primary btn-sm', href: d.url, text: 'Ler artigo' })
      if (inReader) { read.setAttribute('target', '_blank'); read.setAttribute('rel', 'noopener') }
      pop = el('div', { class: 'wk-pop', role: 'dialog', 'aria-label': 'Definição: ' + d.term }, [
        el('span', { class: 'tag', text: d.kind }),
        el('strong', { text: d.term }),
        el('p', { text: d.summary }),
        el('div', { class: 'wk-actions' }, [read, close])
      ])
      close.addEventListener('click', function () { closePop(true) })
      pop.addEventListener('mouseenter', function () { clearTimeout(hideTimer) })
      pop.addEventListener('mouseleave', function () { hideTimer = setTimeout(closePop, 220) })
      pop.addEventListener('focusout', function (e) {
        if (!pop || pop.contains(e.relatedTarget) || e.relatedTarget === popFor) return
        hideTimer = setTimeout(closePop, 120)
      })
      doc.body.appendChild(pop)
      var r = a.getBoundingClientRect()
      if (window.innerWidth > 700) {
        var left = Math.min(Math.max(8, r.left + window.scrollX), window.scrollX + window.innerWidth - pop.offsetWidth - 8)
        pop.style.left = left + 'px'
        pop.style.top = (r.bottom + window.scrollY + 8) + 'px'
      }
    })
  }
  doc.addEventListener('mouseover', function (e) {
    var a = e.target.closest && e.target.closest('a.wiki')
    if (!a || coarse) return
    clearTimeout(hideTimer); clearTimeout(showTimer)
    if (a === popFor) return
    showTimer = setTimeout(function () { openPop(a) }, 280)
  })
  doc.addEventListener('mouseout', function (e) {
    var a = e.target.closest && e.target.closest('a.wiki')
    if (!a || coarse) return
    clearTimeout(showTimer)
    hideTimer = setTimeout(closePop, 260)
  })
  doc.addEventListener('focusin', function (e) {
    var a = e.target.closest && e.target.closest('a.wiki')
    if (a && !coarse) { clearTimeout(hideTimer); openPop(a) }
  })
  doc.addEventListener('focusout', function (e) {
    var a = e.target.closest && e.target.closest('a.wiki')
    if (a && pop && !(e.relatedTarget && pop.contains(e.relatedTarget))) hideTimer = setTimeout(closePop, 160)
  })
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.wiki')
    if (a && coarse) { e.preventDefault(); openPop(a); return }
    if (pop && !pop.contains(e.target) && !a) closePop()
  })
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop) { e.stopPropagation(); closePop(true) } }, true)

  // ---------------------------------------------------------------- lightbox (galeria e páginas ilustradas)
  var lb = $('#lightbox')
  if (lb && lb.showModal) {
    var items = []
    var src = $('#bs-gallery') || $('#bs-pages')
    try { items = JSON.parse(src.textContent) } catch (e) { items = [] }
    var idx = 0
    var show = function (i) {
      idx = (i + items.length) % items.length
      var it = items[idx]
      $('#lb-img').src = it.src
      $('#lb-img').alt = it.alt || ''
      $('#lb-title').textContent = it.title || 'Página ' + (idx + 1) + ' de ' + items.length
      $('#lb-cap').textContent = it.caption || ''
    }
    var openLb = function (i) { show(i); if (!lb.open) lb.showModal() }
    $$('[data-gal],[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () { openLb(Number(b.getAttribute('data-gal') || b.getAttribute('data-zoom'))) })
    })
    $('#lb-close').addEventListener('click', function () { lb.close() })
    $('#lb-prev').addEventListener('click', function () { show(idx - 1) })
    $('#lb-next').addEventListener('click', function () { show(idx + 1) })
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close() })
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1)
      if (e.key === 'ArrowRight') show(idx + 1)
    })
  }

  // ---------------------------------------------------------------- capítulos: estado e leitor
  function chapState(slug) {
    var read = load(K.read, {})
    var prog = load(K.progress, {})
    if (read[slug]) return 'read'
    if (prog[slug] && prog[slug].p >= 0.02) return 'reading'
    return 'unread'
  }
  var STATE_LABEL = { read: 'Lido', reading: 'Em leitura', unread: '' }

  // catálogo
  var chapList = $('#chap-list')
  if (chapList) {
    var favs = getFavs()
    var items2 = $$('.chap-item', chapList)
    items2.forEach(function (li) {
      var s = chapState(li.getAttribute('data-slug'))
      li.setAttribute('data-state-v', s)
      var lab = $('[data-state]', li)
      if (lab) lab.textContent = STATE_LABEL[s]
      var link = $('[data-read-link]', li)
      if (link && s === 'reading') link.textContent = 'Continuar leitura'
    })
    var applyChap = function () {
      var q = $('#chap-q').value.trim().toLowerCase()
      var st = $('#chap-state').value
      var arcEl = $('#chap-arc')
      var arc = arcEl ? arcEl.value : ''
      var dir = $('#chap-sort').value
      var sorted = items2.slice().sort(function (a, b) { return (a.getAttribute('data-number') - b.getAttribute('data-number')) * (dir === 'asc' ? 1 : -1) })
      var fv = getFavs()
      var any = false
      sorted.forEach(function (li) {
        chapList.appendChild(li)
        var ok = true
        if (q) ok = ok && li.getAttribute('data-text').indexOf(q) >= 0
        if (arc) ok = ok && li.getAttribute('data-arc') === arc
        if (st === 'fav') ok = ok && fv.some(function (f) { return f.url === '/capitulos/' + li.getAttribute('data-slug') })
        else if (st !== 'all') ok = ok && li.getAttribute('data-state-v') === st
        li.hidden = !ok
        if (ok) any = true
      })
      $('#chap-empty').hidden = any
    }
    ;['chap-q', 'chap-state', 'chap-sort', 'chap-arc'].forEach(function (id) {
      var n = $('#' + id)
      if (n) n.addEventListener(id === 'chap-q' ? 'input' : 'change', applyChap)
    })
    void favs
  }

  // leitor
  var rd = $('.reader')
  if (rd) {
    var slug = rd.getAttribute('data-chapter')
    var number = Number(rd.getAttribute('data-chapter-number'))
    var title = rd.getAttribute('data-chapter-title')
    var area = $('#reader-text') || $('#reader-pages')
    var bar = $('#read-bar')
    var pctOut = $('#rb-pct')
    var restored = false
    var span = function () {
      var top = area.getBoundingClientRect().top + window.scrollY
      return { top: top, len: Math.max(1, area.offsetHeight - window.innerHeight * 0.4) }
    }
    var frac = function () {
      var s = span()
      return Math.min(1, Math.max(0, (window.scrollY - s.top + 80) / s.len))
    }
    var persist = function () {
      if (!restored) return
      var p = frac()
      if (bar) bar.style.width = pctText(p)
      if (pctOut) pctOut.textContent = pctText(p)
      var prog = load(K.progress, {})
      if (p < 0.02 && !prog[slug]) return
      prog[slug] = { p: p, ts: Date.now(), title: title, number: number }
      save(K.progress, prog)
    }
    var tick
    window.addEventListener('scroll', function () {
      if (bar) bar.style.width = pctText(frac())
      if (pctOut) pctOut.textContent = pctText(frac())
      clearTimeout(tick); tick = setTimeout(persist, 250)
    }, { passive: true })
    window.addEventListener('pagehide', persist)
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) persist() })

    // retomar
    var restore = function () {
      var prog = load(K.progress, {})
      var saved = prog[slug]
      var hash = location.hash
      if (!hash && saved && saved.p >= 0.03 && saved.p < 0.985) {
        var s = span()
        window.scrollTo(0, s.top + saved.p * s.len - 80)
        toast('Retomando de onde você parou (' + pctText(saved.p) + ').')
      }
      restored = true
      persist()
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (doc.readyState === 'complete') setTimeout(restore, 50)
    else window.addEventListener('load', function () { setTimeout(restore, 50) })

    // lido / não lido
    var markBtn = $('#mark-read')
    var markLab = $('#mark-read-label')
    var paintRead = function () {
      var r = !!load(K.read, {})[slug]
      markBtn.setAttribute('aria-pressed', String(r))
      markLab.textContent = r ? 'Marcado como lido (desfazer)' : 'Marcar como lido'
    }
    paintRead()
    markBtn.addEventListener('click', function () {
      var r = load(K.read, {})
      if (r[slug]) delete r[slug]; else r[slug] = Date.now()
      save(K.read, r)
      paintRead()
      toast(r[slug] ? 'Capítulo marcado como lido.' : 'Capítulo marcado como não lido.')
    })

    // favorito na barra
    var rbFav = $('#rb-fav')
    var favUrl = '/capitulos/' + slug
    rbFav.setAttribute('aria-pressed', String(isFav(favUrl)))
    rbFav.addEventListener('click', function () {
      var on = toggleFav(favUrl, 'Cap. ' + number + ' · ' + title, 'Capítulo')
      rbFav.setAttribute('aria-pressed', String(on))
      $$('[data-fav-url="' + favUrl + '"]').forEach(function (b) { paintFav(b, on) })
      toast(on ? 'Adicionado aos favoritos.' : 'Removido dos favoritos.')
    })

    // modo foco
    var focusBtn = $('#rb-focus')
    focusBtn.addEventListener('click', function () {
      var on = !doc.body.classList.contains('focus-mode')
      doc.body.classList.toggle('focus-mode', on)
      focusBtn.setAttribute('aria-pressed', String(on))
      toast(on ? 'Modo foco ligado.' : 'Modo foco desligado.')
    })

    // painel de ajustes
    var panel = $('#reader-panel')
    var setBtn = $('#rb-settings')
    var syncPanel = function () {
      var r = getPrefs().reader
      $('#out-size').textContent = r.size
      $('#rd-lh').value = r.lh
      $('#rd-width').value = r.width
      $$('[data-rd-font]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-rd-font') === r.font)) })
      $$('[data-rd-bg]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-rd-bg') === r.bg)) })
    }
    var update = function (patch) {
      var p = getPrefs()
      p.reader = Object.assign(p.reader, patch)
      setPrefs(p)
      applyReader(p.reader)
      syncPanel()
    }
    syncPanel()
    setBtn.addEventListener('click', function () {
      var open = panel.hidden
      panel.hidden = !open
      setBtn.setAttribute('aria-expanded', String(open))
      if (open) $('[data-rd="size+"]', panel).focus()
    })
    $$('[data-rd]', panel).forEach(function (b) {
      b.addEventListener('click', function () {
        var r = getPrefs().reader
        var d = b.getAttribute('data-rd') === 'size+' ? 1 : -1
        update({ size: Math.min(28, Math.max(14, r.size + d)) })
      })
    })
    $$('[data-rd-font]', panel).forEach(function (b) { b.addEventListener('click', function () { update({ font: b.getAttribute('data-rd-font') }) }) })
    $$('[data-rd-bg]', panel).forEach(function (b) { b.addEventListener('click', function () { update({ bg: b.getAttribute('data-rd-bg') }) }) })
    $('#rd-lh').addEventListener('input', function (e) { update({ lh: Number(e.target.value) }) })
    $('#rd-width').addEventListener('input', function (e) { update({ width: Number(e.target.value) }) })
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; setBtn.setAttribute('aria-expanded', 'false'); setBtn.focus() }
    })
    doc.addEventListener('click', function (e) {
      if (!panel.hidden && !panel.contains(e.target) && !setBtn.contains(e.target)) { panel.hidden = true; setBtn.setAttribute('aria-expanded', 'false') }
    })
  }

  // ---------------------------------------------------------------- início: continuar leitura
  var cont = $('#continue-reading')
  if (cont) {
    var pub = chaptersList()
    var prog2 = load(K.progress, {})
    var read2 = load(K.read, {})
    var best = null
    pub.forEach(function (c) {
      var p = prog2[c.slug]
      if (!p || read2[c.slug] || p.p < 0.02 || p.p >= 0.985) return
      if (!best || p.ts > best.p.ts) best = { c: c, p: p }
    })
    if (best) {
      $('#continue-title').textContent = 'Cap. ' + best.c.number + ' · ' + best.c.title
      $('#continue-pct').textContent = pctText(best.p.p) + ' lido'
      $('#continue-link').setAttribute('href', '/capitulos/' + best.c.slug)
      cont.hidden = false
    }
  }

  // ---------------------------------------------------------------- visuais do personagem
  // Sem JS os botões são links (?skin=id). Com JS, trocamos a imagem na hora e atualizamos a URL.
  ;(function initSkins() {
    var stage = $('[data-skin-stage]')
    if (!stage) return
    var img = $('#skin-img', stage)
    var nameEl = $('#skin-name', stage)
    var badge = $('#skin-badge', stage)
    var count = $('#skin-count', stage)
    var btns = $$('.skin-btn', stage)
    var steps = $$('.stage-nav', stage)
    if (!btns.length) return
    var base = location.pathname
    var token = 0
    function current() {
      for (var i = 0; i < btns.length; i++) if (btns[i].getAttribute('aria-current') === 'true') return i
      return 0
    }
    function select(btn, push) {
      var my = ++token
      btns.forEach(function (b) {
        if (b === btn) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current')
      })
      stage.classList.add('is-swapping')
      var src = btn.getAttribute('data-skin-src')
      var pre = new Image()
      var done = function () {
        if (my !== token) return
        img.src = src
        img.alt = btn.getAttribute('data-skin-alt') || ''
        var w = btn.getAttribute('data-skin-w'), h = btn.getAttribute('data-skin-h')
        if (w) img.setAttribute('width', w)
        if (h) img.setAttribute('height', h)
        nameEl.textContent = btn.getAttribute('data-skin-name') || ''
        var main = btn.getAttribute('data-skin-main') === '1'
        badge.textContent = main ? 'Visual principal' : 'Visual'
        badge.setAttribute('data-main', main ? '1' : '0')
        var i = btns.indexOf(btn)
        if (count) count.textContent = (i + 1) + '/' + btns.length
        stage.classList.remove('is-swapping')
      }
      pre.onload = done
      pre.onerror = done
      pre.src = src
      if (push) {
        var url = btn.getAttribute('data-skin-main') === '1' ? base : base + '?skin=' + btn.getAttribute('data-skin')
        try { history.replaceState(null, '', url) } catch (e) {}
      }
      // mantém os links das setas coerentes (anterior/próximo do visual atual)
      var idx = btns.indexOf(btn)
      steps.forEach(function (a) {
        var d = Number(a.getAttribute('data-step')) || 1
        var t = btns[(idx + d + btns.length) % btns.length]
        a.setAttribute('href', t.getAttribute('href'))
      })
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
        e.preventDefault()
        select(b, true)
      })
    })
    steps.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
        e.preventDefault()
        var d = Number(a.getAttribute('data-step')) || 1
        select(btns[(current() + d + btns.length) % btns.length], true)
      })
    })
    // setas esquerda/direita enquanto o foco está na lista
    var list = $('.skin-list', stage)
    if (list) list.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
      var i = btns.indexOf(doc.activeElement)
      if (i < 0) return
      e.preventDefault()
      var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : -1
      var n = btns[(i + d + btns.length) % btns.length]
      n.focus()
      select(n, true)
    })
  })()

  // ---------------------------------------------------------------- preferências
  var form = $('#prefs-form')
  if (form) {
    var sync = function () {
      var p = getPrefs()
      $$('input[name="theme"]').forEach(function (r) { r.checked = r.value === p.theme })
      $('#p-font').value = p.reader.font
      $('#p-bg').value = p.reader.bg
      $('#p-size').value = p.reader.size; $('#p-size-o').textContent = p.reader.size
      $('#p-lh').value = p.reader.lh; $('#p-lh-o').textContent = p.reader.lh
      $('#p-width').value = p.reader.width; $('#p-width-o').textContent = p.reader.width
      $('#p-motion').checked = !!p.reduceMotion
      $('#p-spoilers').checked = p.spoilers !== false
    }
    sync()
    $$('input[name="theme"]').forEach(function (r) {
      r.addEventListener('change', function () { var p = getPrefs(); p.theme = r.value; setPrefs(p); applyTheme(p.theme) })
    })
    var bindR = function (id, key, num) {
      $('#' + id).addEventListener('input', function (e) {
        var p = getPrefs()
        p.reader[key] = num ? Number(e.target.value) : e.target.value
        setPrefs(p); applyReader(p.reader); sync()
      })
    }
    bindR('p-font', 'font'); bindR('p-bg', 'bg'); bindR('p-size', 'size', true); bindR('p-lh', 'lh', true); bindR('p-width', 'width', true)
    $('#p-motion').addEventListener('change', function (e) { var p = getPrefs(); p.reduceMotion = e.target.checked; setPrefs(p); applyMotion(p.reduceMotion) })
    $('#p-spoilers').addEventListener('change', function (e) { var p = getPrefs(); p.spoilers = e.target.checked; setPrefs(p); toast(p.spoilers ? 'Spoilers evitados.' : 'Avisos de spoiler desligados.') })
    $('#reset-prefs').addEventListener('click', function () {
      confirmDialog('Restaurar preferências?', 'Tema, leitor, movimento e spoilers voltam ao padrão. Progresso e favoritos não são alterados.', 'Restaurar').then(function (ok) {
        if (!ok) return
        try { localStorage.removeItem(K.prefs) } catch (e) {}
        var p = getPrefs()
        applyTheme(p.theme); applyMotion(p.reduceMotion); applyReader(p.reader); sync()
        toast('Preferências restauradas.')
      })
    })
  }

  // limpar histórico (Preferências e Minha leitura)
  $$('#clear-history').forEach(function (b) {
    b.addEventListener('click', function () {
      confirmDialog('Limpar histórico e favoritos?', 'Isto apaga o progresso, os capítulos marcados como lidos e todos os favoritos deste navegador. Suas preferências não mudam. Não é possível desfazer.', 'Apagar').then(function (ok) {
        if (!ok) return
        try { localStorage.removeItem(K.progress); localStorage.removeItem(K.read); localStorage.removeItem(K.favs) } catch (e) {}
        toast('Histórico e favoritos apagados.')
        renderMyReading()
      })
    })
  })

  // ---------------------------------------------------------------- minha leitura
  function renderMyReading() {
    var host = $('#ml-continue')
    if (!host) return
    var pub = chaptersList()
    var prog = load(K.progress, {})
    var read = load(K.read, {})
    var favsL = getFavs()

    var empty = function (text, links) {
      var d = el('div', { class: 'empty' }, [el('p', { text: text })])
      if (links) {
        var row = el('div', { class: 'btn-row' })
        links.forEach(function (l) { row.appendChild(el('a', { class: 'btn', href: l[1], text: l[0] })) })
        d.appendChild(row)
      }
      return d
    }
    var list = function (rows) {
      var ul = el('ul', { class: 'ml-list' })
      rows.forEach(function (r) {
        ul.appendChild(el('li', {}, [el('a', { href: r.href }, [el('span', { text: r.title }), el('small', { text: r.meta })])]))
      })
      return ul
    }

    // continuar
    host.textContent = ''
    var resume = pub.filter(function (c) { var p = prog[c.slug]; return p && !read[c.slug] && p.p >= 0.02 && p.p < 0.985 })
      .sort(function (a, b) { return prog[b.slug].ts - prog[a.slug].ts })
    if (resume.length) host.appendChild(list(resume.slice(0, 3).map(function (c) { return { href: '/capitulos/' + c.slug, title: 'Cap. ' + c.number + ' · ' + c.title, meta: pctText(prog[c.slug].p) + ' lido' } })))
    else host.appendChild(empty(pub.length ? 'Nenhuma leitura em andamento.' : 'O primeiro capítulo está em preparação. Quando houver capítulos, sua leitura em andamento aparece aqui.', pub.length ? [['Ver capítulos', '/capitulos']] : [['Conhecer a obra', '/obra'], ['Ver novidades', '/novidades']]))

    // favoritos
    var fh = $('#ml-favs'); fh.textContent = ''
    if (favsL.length) fh.appendChild(list(favsL.map(function (f) { return { href: f.url, title: f.title, meta: f.kind } })))
    else fh.appendChild(empty('Você ainda não favoritou nada. Use o botão “Favoritar” nas páginas de personagens, lugares, regras, glossário e capítulos.', [['Ver personagens', '/personagens'], ['Abrir glossário', '/glossario']]))

    // histórico
    var hh = $('#ml-hist-list'); hh.textContent = ''
    var hist = pub.filter(function (c) { return read[c.slug] || (prog[c.slug] && prog[c.slug].p >= 0.02) })
      .sort(function (a, b) { return ((prog[b.slug] || {}).ts || read[b.slug] || 0) - ((prog[a.slug] || {}).ts || read[a.slug] || 0) })
    if (hist.length) hh.appendChild(list(hist.map(function (c) { return { href: '/capitulos/' + c.slug, title: 'Cap. ' + c.number + ' · ' + c.title, meta: read[c.slug] ? 'Lido' : pctText(prog[c.slug].p) + ' lido' } })))
    else hh.appendChild(empty('Nenhum capítulo no histórico ainda.'))
  }
  renderMyReading()
})()
