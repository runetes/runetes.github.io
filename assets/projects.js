// The project selector of runetes.dev and of every <project>.runetes.dev page,
// which all load this one file: a project is added or renamed here only.
// A page without JavaScript keeps its plain "Projects" link.
(() => {
  const groups = [
    ["maiao", "noe", "ingress-allowlisting-controller", "k8s-traffic-controller", "observability-operator"],
    ["go-k8s-toolkit", "go-helm-toolkit", "go-log-toolkit", "go-grafana-toolkit", "go-testutils-toolkit", "go-system-toolkit"],
  ];

  // The styles travel with the script: browsers cache each file on its own, so a
  // rule kept in style.css can be older than the markup it has to style.
  // Colours and radius are the page's own custom properties.
  const styles = `
    .project-menu { position: relative; }
    .project-menu summary {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      color: var(--muted);
      cursor: pointer;
      list-style: none;
    }
    .project-menu summary::-webkit-details-marker { display: none; }
    .project-menu summary::after {
      content: "";
      width: 0.4em;
      height: 0.4em;
      border: solid currentColor;
      border-width: 0 1.5px 1.5px 0;
      transform: translateY(-0.12em) rotate(45deg);
    }
    .project-menu summary:hover,
    .project-menu[open] summary { color: var(--ink); }
    .project-menu ul {
      position: absolute;
      top: calc(100% + 0.75rem);
      left: 0;
      min-width: 17rem;
      max-height: calc(100vh - 5rem);
      overflow-y: auto;
      margin: 0;
      padding: 0.4rem;
      list-style: none;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      box-shadow: 0 18px 40px -24px rgba(7, 30, 21, 0.55);
    }
    .project-menu li.starts-group {
      margin-top: 0.35rem;
      padding-top: 0.35rem;
      border-top: 1px solid var(--line);
    }
    .project-menu li a {
      display: block;
      padding: 0.4rem 0.6rem;
      border-radius: 6px;
    }
    .project-menu li a:hover,
    .project-menu li a[aria-current="page"] {
      background: var(--tint);
      color: var(--ink);
    }
    /* Only the project selector stays in a narrow header; its list spans the
       header rather than hanging off the middle of it. */
    @media (max-width: 860px) {
      .site-header .wrap { position: relative; justify-content: space-between; }
      .site-nav { display: flex; margin-inline-end: 0; }
      .site-nav > a { display: none; }
      .project-menu { position: static; }
      .project-menu ul { top: 100%; right: 0; }
    }
  `;

  const nav = document.querySelector(".site-nav");
  if (!nav) return;
  const style = document.createElement("style");
  style.textContent = styles;
  document.head.append(style);

  const menu = document.createElement("details");
  menu.className = "project-menu";
  const summary = document.createElement("summary");
  summary.textContent = "Projects";
  const list = document.createElement("ul");

  const add = (label, href, startsGroup) => {
    const link = document.createElement("a");
    link.textContent = label;
    link.href = href;
    if (location.hostname === `${label}.runetes.dev`) link.setAttribute("aria-current", "page");
    const item = document.createElement("li");
    if (startsGroup) item.className = "starts-group";
    item.append(link);
    list.append(item);
  };

  groups.forEach((group, g) =>
    group.forEach((name, i) => add(name, `https://${name}.runetes.dev/`, g > 0 && i === 0)),
  );
  add("All projects", "https://runetes.dev/#projects", true);
  menu.append(summary, list);

  const plain = nav.querySelector(':scope > a[href$="#projects"], :scope > a[href$="#open-source"]');
  if (plain) plain.replaceWith(menu);
  else nav.append(menu);

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    menu.open = false;
    summary.focus();
  });
})();
