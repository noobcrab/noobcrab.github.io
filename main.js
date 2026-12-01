// Draws the profile links and the works from works.json, one tab per section:
// Home (everything), Games, Tools, Others (every other kind). A `support` entry
// (Ko-fi) shows on Home only, after every work.
// Adding a work means adding an entry there; nothing here changes.
(function () {
  'use strict';

  const KIND_LABEL = { game: 'Game', tool: 'Tool', mod: 'Mod', app: 'App', support: 'Support' };
  const TABS = ['home', 'games', 'tools', 'others'];

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === undefined || value === null || value === false) continue;
      if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children || []) if (child) node.append(child);
    return node;
  }

  function external(url, label, cls) {
    return el('a', { href: url, class: cls, target: '_blank', rel: 'noopener', text: label });
  }

  function tabOf(work) {
    if (work.kind === 'game') return 'games';
    if (work.kind === 'tool') return 'tools';
    if (work.kind === 'support') return 'home';
    return 'others';
  }

  function item(work) {
    const links = work.links || [];
    const first = links[0];

    const cover = work.image
      ? el(first ? 'a' : 'div', first ? { class: 'cover', href: first.url, target: '_blank', rel: 'noopener', tabindex: '-1', 'aria-label': work.title } : { class: 'cover' }, [
          el('img', { src: work.image, alt: '', loading: 'lazy', decoding: 'async' }),
        ])
      : el(first ? 'a' : 'div', first ? { class: 'cover blank', href: first.url, target: '_blank', rel: 'noopener', tabindex: '-1', 'aria-label': work.title } : { class: 'cover blank' }, [
          el('span', { 'aria-hidden': 'true', text: work.icon || '...' }),
        ]);

    const status = [work.status, work.version && 'v' + work.version].filter(Boolean).join(' · ');
    const meta = el('div', { class: 'meta' }, [
      el('span', { class: 'tag kind', text: KIND_LABEL[work.kind] || work.kind || 'Other' }),
      status && el('span', { class: 'tag', text: status }),
      work.source === 'open' && el('span', { class: 'tag open', text: 'Open source' }),
    ]);

    const facts = [(work.platforms || []).join(' · '), work.price, work.note].filter(Boolean);

    return el('article', { class: work.kind === 'support' ? 'item support' : 'item' }, [
      cover,
      el('div', { class: 'body' }, [
        meta,
        el('h2', { text: work.title }),
        el('p', { class: 'blurb', text: work.blurb }),
        facts.length && el('ul', { class: 'facts' }, facts.map((f) => el('li', { text: f }))),
        links.length && el('div', { class: 'links' }, links.map((l, i) => external(l.url, l.label, i === 0 ? 'btn primary' : 'btn'))),
      ]),
    ]);
  }

  function render(data) {
    const profile = data.profile || {};
    const visible = (data.works || []).filter((w) => !w.hidden);
    const works = visible.filter((w) => w.kind !== 'support').concat(visible.filter((w) => w.kind === 'support'));

    if (profile.name) {
      document.getElementById('name').textContent = profile.name;
      document.title = profile.name;
    }
    if (profile.tagline) document.getElementById('tagline').textContent = profile.tagline;
    const about = document.getElementById('about');
    about.textContent = profile.about || '';
    about.hidden = !profile.about;

    const items = works.map((w) => ({ tab: tabOf(w), node: item(w) }));
    const list = document.getElementById('works');
    const empty = el('p', { class: 'empty', text: 'Nothing here yet.' });
    list.replaceChildren(...items.map((i) => i.node), empty);

    const links = [...document.querySelectorAll('.tabs a')];
    // A section with no work gets no tab (Home always shows).
    const used = new Set(items.map((i) => i.tab));
    for (const a of links) a.hidden = a.dataset.tab !== 'home' && !used.has(a.dataset.tab);

    function show() {
      const hash = location.hash.slice(1);
      const tab = TABS.includes(hash) && used.has(hash) ? hash : 'home';
      for (const a of links) {
        if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
      let shown = 0;
      for (const i of items) {
        i.node.hidden = tab !== 'home' && i.tab !== tab;
        if (!i.node.hidden) shown++;
      }
      empty.hidden = shown > 0;
    }

    window.addEventListener('hashchange', show);
    show();
  }

  fetch('works.json', { cache: 'no-cache' })
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then(render)
    .catch(() => {
      document.getElementById('works').replaceChildren(
        el('p', { class: 'empty' }, ['Could not load the list. Everything is also on ', external('https://noobcrab.itch.io/', 'itch.io'), '.'])
      );
    });
})();
