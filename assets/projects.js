// The project selector of runetes.dev and of every <project>.runetes.dev page,
// which all load this one file: a project is added or renamed here only.
// A page without JavaScript keeps its plain "Projects" link.
(() => {
  const groups = [
    ["maiao", "noe", "ingress-allowlisting-controller", "k8s-traffic-controller", "observability-operator"],
    ["go-k8s-toolkit", "go-helm-toolkit", "go-log-toolkit", "go-grafana-toolkit", "go-testutils-toolkit", "go-system-toolkit", "dynamic-controller-runtime"],
  ];

  const nav = document.querySelector(".site-nav");
  if (!nav) return;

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
