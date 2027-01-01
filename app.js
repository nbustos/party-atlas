(() => {
  const { countries, asOf, gdpSource } = window.ATLAS;
  const $ = (id) => document.getElementById(id);
  const ROLE = { g: "Government", s: "Gov. ally", o: "Opposition", n: "Other" };
  const FILTERS = [["all", "All"], ["gov", "Government & allies"], ["o", "Opposition"], ["n", "Other"]];
  const state = { index: 0, filter: "all" };

  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const svg = (tag, attrs) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  };
  const toParty = ([name, short, seats, role, lean, ideology, leader, color, note], id) =>
    ({ id, name, short, seats, role, lean, ideology, leader, color, note });
  const share = (seats, total) => `${(100 * seats / total).toFixed(seats / total < 0.01 ? 1 : 0)}%`;
  const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

  /* Seat positions on concentric arcs, ordered left to right. */
  function layout(count) {
    let rows = 1;
    while (rows < 14 && count > rows * rows * 3.2) rows++;
    const radii = Array.from({ length: rows }, (_, i) => 0.45 + 0.55 * (rows === 1 ? 1 : i / (rows - 1)));
    const sum = radii.reduce((a, b) => a + b, 0);
    let left = count;
    const seats = [];
    radii.forEach((r, i) => {
      const n = i === rows - 1 ? left : Math.round(count * r / sum);
      left -= n;
      for (let j = 0; j < n; j++) {
        const angle = Math.PI - (n === 1 ? Math.PI / 2 : (j / (n - 1)) * Math.PI);
        seats.push({ angle, x: r * Math.cos(angle), y: -r * Math.sin(angle) });
      }
    });
    const gap = 0.55 / Math.max(rows - 1, 4);
    const arc = Math.PI * sum / count;
    return { seats: seats.sort((a, b) => b.angle - a.angle), radius: 0.45 * Math.min(gap, arc) };
  }

  function drawHemicycle(country, parties) {
    const seated = parties.filter((p) => p.seats > 0)
      .sort((a, b) => (a.lean ?? 9) - (b.lean ?? 9) || b.seats - a.seats);
    const total = seated.reduce((n, p) => n + p.seats, 0);
    // Very large chambers are drawn with one dot per several seats.
    const per = Math.max(1, Math.ceil(total / 700));
    const dots = Math.round(total / per);
    const { seats, radius } = layout(dots);
    const root = svg("svg", { viewBox: "-1.06 -1.06 2.12 1.14", role: "img",
      "aria-label": `${country.chamber}: ${seated.map((p) => `${p.name} ${p.seats}`).join(", ")}` });

    let done = 0, used = 0;
    for (const p of seated) {
      done += p.seats;
      const end = Math.round((done / total) * dots);
      const group = svg("g", { fill: p.color, "data-id": p.id });
      for (const s of seats.slice(used, end)) group.append(svg("circle", { cx: s.x, cy: s.y, r: radius }));
      used = end;
      group.addEventListener("pointerenter", () => highlight(p, country));
      group.addEventListener("pointerleave", () => highlight(null, country));
      group.addEventListener("click", () => reveal(p.id));
      root.append(group);
    }
    const label = svg("text", { x: 0, y: -0.04, "text-anchor": "middle", class: "total" });
    label.textContent = country.total.toLocaleString("en");
    const sub = svg("text", { x: 0, y: 0.05, "text-anchor": "middle", class: "total-sub" });
    sub.textContent = per > 1 ? `seats · 1 dot ≈ ${per}` : "seats";
    root.append(label, sub);
    $("hemicycle").replaceChildren(root);
  }

  function highlight(party, country) {
    $("hemicycle").classList.toggle("dimmed", !!party);
    document.querySelectorAll("#hemicycle g").forEach((g) => g.classList.toggle("on", !!party && +g.dataset.id === party.id));
    $("readout").textContent = party
      ? `${party.name}: ${party.seats.toLocaleString("en")} seats (${share(party.seats, country.total)})`
      : "Hover or tap a party to explore the chamber.";
  }

  function reveal(id) {
    if (!document.getElementById(`party-${id}`)) setFilter("all");
    const card = document.getElementById(`party-${id}`);
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("flash");
    void card.offsetWidth;
    card.classList.add("flash");
  }

  function card(party, country) {
    const box = el("article", "card");
    box.id = `party-${party.id}`;
    box.style.setProperty("--party", party.color);

    const top = el("div", "card-top");
    top.append(el("span", "abbr", party.short), el("span", `role role-${party.role}`, ROLE[party.role]));

    const count = el("p", "count");
    if (party.seats === null) count.append(el("small", "", "Included in a bloc above"));
    else count.append(el("b", "", party.seats.toLocaleString("en")), el("small", "", ` seats · ${share(party.seats, country.total)}`));

    const bar = el("div", "bar");
    bar.append(el("i"));
    bar.firstChild.style.width = `${party.seats ? Math.max(1, 100 * party.seats / country.total) : 0}%`;

    box.append(top, el("h3", "", party.name), count, bar);
    if (party.ideology) box.append(el("p", "ideology", party.ideology));
    if (party.leader) box.append(el("p", "leader", `Led by ${party.leader}`));
    if (party.note) box.append(el("p", "note", party.note));
    if (party.lean !== null) {
      const scale = el("div", "lean");
      const words = ["Far left", "Left", "Centre-left", "Centre", "Centre-right", "Right", "Far right"][party.lean + 3];
      scale.title = words;
      scale.setAttribute("role", "img");
      scale.setAttribute("aria-label", `Political position: ${words}`);
      const dot = el("i");
      dot.style.left = `${(party.lean + 3) / 6 * 100}%`;
      scale.append(dot);
      box.append(scale, el("p", "lean-label", words));
    }
    const [history, websites = []] = window.PARTY_DETAILS[country.code]?.[party.short] || [];
    const background = el("details", "background");
    background.append(el("summary", "", "History & websites"));
    background.append(el("p", "history", history || "Historical background is not available for this entry."));
    if (websites.length) {
      const links = el("ul", "website-links");
      for (const [name, url] of websites) {
        const item = el("li");
        const link = el("a", "", `${name} website ↗`);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        item.append(link);
        links.append(item);
      }
      background.append(links);
    } else {
      background.append(el("p", "website-unavailable", "No organisation website is listed for this entry."));
    }
    box.append(background);
    box.addEventListener("pointerenter", () => party.seats > 0 && highlight(party, country));
    box.addEventListener("pointerleave", () => highlight(null, country));
    return box;
  }

  const matches = (p) => state.filter === "all" || (state.filter === "gov" ? p.role === "g" || p.role === "s" : p.role === state.filter);

  function drawCards() {
    const country = countries[state.index];
    const parties = country.parties.map(toParty);
    // Placeholder rows (independents, vacancies, residual blocs) stay in the chart only.
    const real = parties.filter((p) => !/^(Other|Ind\.|Vacant|NI|Mixed)$/.test(p.short));
    const list = country.noParties ? [] : real.filter(matches);
    $("cards").replaceChildren(...list.map((p) => card(p, country)));
    $("notice").hidden = list.length > 0;
    $("notice").textContent = country.noParties || "No parties in this category.";
    $("filters").hidden = !!country.noParties;
    [...$("filters").children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === state.filter));
  }

  function setFilter(f) { state.filter = f; drawCards(); }

  function render() {
    const c = countries[state.index];
    $("flag").src = `flags/${c.code}.svg`;
    $("flag").alt = `Flag of ${c.name}`;
    $("rank").textContent = `#${state.index + 1} economy · US$${(c.gdp / 1000).toFixed(2)} trillion`;
    $("name").textContent = c.name;
    $("summary").textContent = c.summary;
    $("system").textContent = c.system;
    $("head").textContent = c.head;
    $("chamber-name").textContent = c.chamber;
    $("seat-note").textContent = c.seatNote;
    document.title = `${c.name} — Party Atlas`;
    const parties = c.parties.map(toParty).filter((p) => p.seats !== null);
    drawHemicycle(c, parties);
    highlight(null, c);
    drawCards();
    document.querySelectorAll("#rail a").forEach((a, i) => {
      const on = i === state.index;
      a.toggleAttribute("aria-current", on);
      if (on) a.parentElement.scrollTo({ left: a.offsetLeft - a.parentElement.clientWidth / 2 + a.clientWidth / 2, behavior: "smooth" });
    });
    $("stage").classList.remove("enter");
    void $("stage").offsetWidth;
    $("stage").classList.add("enter");
  }

  function fromHash() {
    const i = countries.findIndex((c) => `#${c.code}` === location.hash);
    state.index = i < 0 ? 0 : i;
    state.filter = "all";
    render();
  }
  const go = (i) => { location.hash = countries[(i + countries.length) % countries.length].code; };

  countries.forEach((c, i) => {
    const a = el("a");
    a.href = `#${c.code}`;
    const img = el("img");
    img.src = `flags/${c.code}.svg`;
    img.alt = "";
    a.append(img, el("span", "", c.name));
    a.title = `#${i + 1} ${c.name}`;
    $("rail").append(a);
  });
  for (const [f, text] of FILTERS) {
    const b = el("button", "", text);
    b.dataset.f = f;
    b.addEventListener("click", () => setFilter(f));
    $("filters").append(b);
  }

  $("search").addEventListener("input", (e) => {
    const q = plain(e.target.value.trim());
    const links = [...$("rail").children];
    countries.forEach((c, i) => {
      const hit = !q || plain(c.name).includes(q) || c.parties.some((p) => plain(p[0]).includes(q) || plain(p[1]) === q);
      links[i].hidden = !hit;
    });
  });
  $("search").addEventListener("keydown", (e) => {
    const first = [...$("rail").children].find((a) => !a.hidden);
    if (e.key === "Enter" && first) location.hash = first.hash;
  });
  $("prev").addEventListener("click", () => go(state.index - 1));
  $("next").addEventListener("click", () => go(state.index + 1));
  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input") || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "ArrowLeft") go(state.index - 1);
    if (e.key === "ArrowRight") go(state.index + 1);
  });
  window.addEventListener("hashchange", fromHash);
  $("as-of").textContent = asOf;
  $("gdp-source").textContent = gdpSource;
  fromHash();
})();
