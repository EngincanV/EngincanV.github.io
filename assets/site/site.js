// Theme lamp, elevator sign and the basement puzzle. The pages work without this file.
(() => {
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };

  /* ---------- Day and night ---------- */
  const lamp = document.querySelector('.lamp');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const isNight = () => (root.dataset.theme || (systemDark.matches ? 'dark' : 'light')) === 'dark';
  const labelLamp = () => { lamp.querySelector('span').textContent = isNight() ? 'Make it day' : 'Make it night'; };
  if (lamp) {
    lamp.hidden = false;
    labelLamp();
    lamp.addEventListener('click', () => {
      root.dataset.theme = isNight() ? 'light' : 'dark';
      store.set('site-theme', root.dataset.theme);
      labelLamp();
    });
    systemDark.addEventListener('change', labelLamp);
  }

  /* ---------- Elevator ---------- */
  const lift = document.querySelector('.lift');
  if (lift) {
    const links = [...lift.querySelectorAll('a')];
    const sign = lift.querySelector('.lift__sign');
    const arrive = id => links.forEach(a => {
      if (a.hash === '#' + id) { a.setAttribute('aria-current', 'true'); sign.textContent = a.dataset.floor; }
      else a.removeAttribute('aria-current');
    });
    const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && arrive(e.target.id)), { rootMargin: '-50% 0px -50% 0px' });
    links.forEach(a => seen.observe(document.querySelector(a.hash)));
    lift.addEventListener('keydown', e => {
      const i = links.indexOf(document.activeElement);
      const to = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: links.length - 1 }[e.key];
      if (i < 0 || to === undefined) return;
      e.preventDefault();
      const next = links[Math.max(0, Math.min(links.length - 1, to))];
      next.focus({ preventScroll: true });
      document.querySelector(next.hash).scrollIntoView();
    });
  }

  /* ---------- Basement: keep the agent in the sandbox ----------
     7x7 grid. You place one wall, then the agent takes one step along its
     shortest way to an edge tile. Every board below was solved in advance. */
  const board = document.querySelector('.board');
  if (!board) return;
  const N = 7, START = 24;
  const BOARDS = [
    [2, 11, 16, 18, 22, 37, 40, 46], [15, 17, 19, 22, 27, 38, 46], [3, 6, 8, 16, 23, 26, 28, 37, 38],
    [6, 11, 15, 18, 27, 30, 31, 36, 44], [0, 1, 14, 17, 23, 28, 33, 38, 45], [7, 9, 10, 15, 26, 31, 33, 41, 44],
    [0, 11, 17, 19, 27, 29, 37, 40, 42], [2, 3, 9, 14, 25, 38, 44, 46], [8, 22, 25, 27, 30, 33, 34, 41, 45],
    [5, 17, 23, 35, 36, 38, 39, 42, 43], [3, 10, 11, 15, 32, 33, 34, 39, 46], [16, 17, 20, 22, 27, 28, 37]
  ];
  const say = document.querySelector('.game__say');
  const again = document.querySelector('.game__again');
  const isEdge = p => p < N || p >= N * (N - 1) || p % N === 0 || p % N === N - 1;
  const around = p => [p >= N && p - N, p % N < N - 1 && p + 1, p < N * (N - 1) && p + N, p % N > 0 && p - 1].filter(x => x !== false);

  // First step of the shortest open path to an edge, or -1 when there is none.
  const nextStep = (from, walls) => {
    const prev = new Map([[from, -1]]), queue = [from];
    for (const p of queue) {
      if (isEdge(p) && p !== from) {
        let x = p;
        while (prev.get(x) !== from) x = prev.get(x);
        return x;
      }
      for (const n of around(p)) if (!walls.has(n) && !prev.has(n)) { prev.set(n, p); queue.push(n); }
    }
    return -1;
  };

  let level = Number(store.get('site-level')) % BOARDS.length || 0;
  let walls, agent, placed, over, focus = START;
  const cells = Array.from({ length: N * N }, (_, p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cell' + (isEdge(p) ? ' cell--edge' : '');
    b.addEventListener('click', () => place(p));
    board.append(b);
    return b;
  });
  const robot = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  robot.setAttribute('viewBox', '0 0 40 40');
  robot.setAttribute('aria-hidden', 'true');
  robot.innerHTML = '<use href="#agent"/>';

  const draw = () => {
    cells.forEach((b, p) => {
      const wall = walls.has(p), here = p === agent;
      b.classList.toggle('cell--wall', wall);
      b.setAttribute('aria-disabled', String(over || wall || here));
      b.setAttribute('aria-label', `Row ${Math.floor(p / N) + 1}, column ${p % N + 1}, ${here ? 'the agent' : wall ? 'wall' : isEdge(p) ? 'exit' : 'sand'}`);
      b.tabIndex = p === focus ? 0 : -1;
    });
    cells[agent].append(robot);
  };
  const start = () => {
    walls = new Set(BOARDS[level]); agent = START; placed = 0; over = false; focus = START;
    board.classList.remove('is-won', 'is-lost');
    say.textContent = `Board ${level + 1} of ${BOARDS.length}. Tap a tile to drop a wall. You go first.`;
    again.textContent = 'Reset the board';
    draw();
  };
  const end = won => {
    over = true;
    board.classList.add(won ? 'is-won' : 'is-lost');
    if (won) {
      say.textContent = `Contained with ${placed} ${placed === 1 ? 'wall' : 'walls'}. It gets some fresh air on the roof now.`;
      store.set('site-caught', '1');
      root.classList.add('caught');
      level = (level + 1) % BOARDS.length;
      store.set('site-level', level);
      again.textContent = 'Next board';
    } else {
      say.textContent = 'It got out. Hope your .env file was not in there.';
      again.textContent = 'Try again';
    }
  };
  const place = p => {
    if (over || walls.has(p) || p === agent) return;
    walls.add(p); placed++; focus = p;
    const to = nextStep(agent, walls);
    if (to < 0) end(true);
    else {
      agent = to;
      if (isEdge(to)) end(false);
      else say.textContent = `${placed} ${placed === 1 ? 'wall' : 'walls'} down. The agent moved to row ${Math.floor(to / N) + 1}, column ${to % N + 1}.`;
    }
    draw();
  };
  board.addEventListener('keydown', e => {
    const p = cells.indexOf(document.activeElement);
    const to = { ArrowUp: p - N, ArrowDown: p + N, ArrowLeft: p % N ? p - 1 : p, ArrowRight: p % N < N - 1 ? p + 1 : p }[e.key];
    if (p < 0 || to === undefined) return;
    e.preventDefault();
    if (!cells[to]) return;
    cells[p].tabIndex = -1; focus = to; cells[to].tabIndex = 0; cells[to].focus();
  });
  again.addEventListener('click', start);
  document.querySelector('.game').hidden = false;
  start();
})();
