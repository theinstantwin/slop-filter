/**
 * Options page, Activity panel. A classic script loaded after settings.js, so
 * `st`, `el` and the other panels' functions are page globals (under Node,
 * settings.js publishes them on globalThis first).
 */

/**
 * Pure model for the panel (no DOM). Phrase counts come from st.counters, a
 * snapshot read once at page load. Category totals are summed from each
 * category's phrases, not stored. Promoted/Boosted match no phrase (a hidden ad
 * fires no rule), so their stored counts show as rows only when nonzero.
 * Returns { byCategory, byPhrase }.
 */
function activityModel(counters, categories) {
  // phrase -> category name; the first category in display order wins when a
  // phrase appears in several. Keys are lowercase: rules are stored lowercase
  // but counters keep the post's casing ("Hot take"), and without folding a
  // capitalized catch would land in "(removed)" like a genuinely deleted phrase.
  const owner = new Map();
  for (const cat of categories) {
    if (!cat.rules) continue; // counting categories (hashtags etc.) own no phrases
    for (const phrase of cat.rules) {
      const key = phrase.toLowerCase();
      if (!owner.has(key)) owner.set(key, cat.name);
    }
  }

  // A counting category has no single phrase: findMatches synthesizes one per
  // exact count ("5 hashtags", "6 hashtags"), which would fragment into a
  // permanent By-phrase row per count. Map each unit back to its category and
  // roll every "<n> <unit>" counter into one By-category total.
  const unitToCategory = new Map();
  for (const cat of categories) {
    if (cat.counting && cat.unit) unitToCategory.set(cat.unit, cat.name);
  }
  const countingPhraseRe = /^\d+ (.+)$/;

  // A phrase with no typed rule may still belong to a category (Sponsored and
  // Labs match by pattern, templates by "___"). Ask the matcher with every
  // category forced on before calling it removed.
  const matchAll = categories.filter(c => !c.counting).map(c => ({ ...c, on: true, off: [] }));
  const ownerOf = phrase => {
    const typed = owner.get(phrase.toLowerCase());
    if (typed) return typed;
    const hit = st.findMatches ? st.findMatches(phrase, { categories: matchAll })[0] : null;
    return hit ? hit.filterName : '(removed)';
  };

  // Counters keep the post's own casing ("#ad", "#Ad"); fold them into one row,
  // shown in whichever casing was caught most.
  const folded = new Map();
  for (const [phrase, { caught, readPast }] of Object.entries(counters.phrases || {})) {
    const key = phrase.toLowerCase();
    const f = folded.get(key);
    if (!f) { folded.set(key, { phrase, caught, readPast, top: caught }); continue; }
    if (caught > f.top) { f.phrase = phrase; f.top = caught; }
    f.caught += caught; f.readPast += readPast;
  }

  const catTotals = new Map();
  const byPhrase = [];
  for (const { phrase, caught, readPast } of folded.values()) {
    const countingMatch = phrase.match(countingPhraseRe);
    const countingCategoryName = countingMatch ? unitToCategory.get(countingMatch[1]) : undefined;
    if (countingCategoryName) {
      catTotals.set(countingCategoryName, (catTotals.get(countingCategoryName) || 0) + caught);
      continue; // counting categories get no By-phrase row
    }

    const categoryName = ownerOf(phrase);
    if (categoryName !== '(removed)') {
      catTotals.set(categoryName, (catTotals.get(categoryName) || 0) + caught);
    }
    const misfiring = caught >= 10 && readPast / caught >= 0.30;
    byPhrase.push({ phrase, categoryName, caught, readPast, misfiring });
  }
  byPhrase.sort((a, b) => b.caught - a.caught);

  const byCategory = [...catTotals].map(([name, caught]) => ({ name, caught }));
  // Promoted/Boosted are stored counts; zero renders no row.
  if (counters.promoted) byCategory.push({ name: 'Promoted', caught: counters.promoted });
  if (counters.boosted) byCategory.push({ name: 'Boosted', caught: counters.boosted });
  byCategory.sort((a, b) => b.caught - a.caught);

  return { byCategory, byPhrase };
}

const PHRASES_SHOWN = 10; // the long tail of one-off catches waits behind "Show all"

/** Draws the headline, By-category bars and By-phrase rows from activityModel. */
function renderStats(doc, { all = false } = {}) {
  const model = activityModel(st.counters, st.settings.categories);
  const { byCategory, byPhrase } = model;
  const max = byCategory[0]?.caught || 1;
  const empty = !byCategory.length && !byPhrase.length;
  doc.getElementById('stats-empty').hidden = !empty;
  doc.getElementById('stats').hidden = empty;
  doc.getElementById('phrase-head').hidden = !byPhrase.length;

  // Category totals leave out phrases that no longer belong to a category.
  const sum = rows => rows.reduce((n, r) => n + r.caught, 0);
  const total = sum(byCategory) + sum(byPhrase.filter(p => p.categoryName === '(removed)'));
  doc.getElementById('hero-total').textContent = total.toLocaleString();
  const top = byPhrase[0];
  doc.getElementById('hero-top').hidden = !top;
  if (top) {
    doc.getElementById('hero-phrase').textContent = `“${top.phrase}”`;
    doc.getElementById('hero-phrase-cap').textContent =
      `is your most-caught phrase, ${top.caught.toLocaleString()} time${top.caught === 1 ? '' : 's'}`;
  }

  const chost = doc.getElementById('cat-stats');
  chost.textContent = '';
  for (const c of byCategory) {
    const row = el('div', 'cstat');
    row.appendChild(el('div', 'cstat-name', c.name));
    const track = el('div', 'cstat-track');
    const bar = el('div', 'cstat-bar');
    // Leave room for the count, or only the longest bar shrinks and the scale lies.
    bar.style.width = `calc((100% - 56px) * ${c.caught / max})`;
    track.append(bar, el('span', 'cstat-n', c.caught.toLocaleString()));
    row.appendChild(track);
    chost.appendChild(row);
  }

  const phost = doc.getElementById('phrase-stats');
  phost.textContent = '';
  for (const p of all ? byPhrase : byPhrase.slice(0, PHRASES_SHOWN)) phost.appendChild(renderPhraseStat(doc, p));

  const more = doc.getElementById('phrase-more');
  more.hidden = all || byPhrase.length <= PHRASES_SHOWN;
  more.textContent = `Show all ${byPhrase.length} phrases`;
  more.onclick = () => renderStats(doc, { all: true });
}

function renderPhraseStat(doc, p) {
  const row = el('div', 'pstat');
  const main = el('div', 'pstat-main');
  main.appendChild(el('div', 'pstat-phrase', `“${p.phrase}”`));
  if (p.misfiring) {
    const note = el('div', 'pstat-note', `You opened ${p.readPast} of these ${p.caught} posts anyway. `);
    const cat = st.settings.categories.find(c => c.name === p.categoryName);
    if (cat) {
      const review = el('button', 'pstat-review', 'Too broad?');
      review.type = 'button';
      review.setAttribute('aria-label', `Review “${p.phrase}” in Filters`);
      review.addEventListener('click', () =>
        applyHash(doc, '#' + new URLSearchParams({ cat: cat.id, phrase: p.phrase })));
      note.appendChild(review);
    }
    main.appendChild(note);
  }
  row.append(main, el('span', 'pstat-cat', p.categoryName), el('span', 'pstat-n', p.caught.toLocaleString()));
  return row;
}

if (typeof module !== 'undefined') {
  Object.assign(module.exports, {
    activityModel, renderStats
  });
}
