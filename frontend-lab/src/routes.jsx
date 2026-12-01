const modules = import.meta.glob("./pages/*.jsx", { eager: true });

function kebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();
}

function title(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ");
}

export const routes = Object.entries(modules)
  .map(([file, mod]) => {
    const name = file.split("/").pop().replace(/\.jsx$/, "");
    const path = mod.path ?? (name.toLowerCase() === "home" ? "/" : `/${kebab(name)}`);

    return {
      id: name,
      path,
      label: mod.label ?? title(name),
      Component: mod.default,
    };
  })
  .sort((a, b) => {
    if (a.path === "/") return -1;
    if (b.path === "/") return 1;
    return a.path.localeCompare(b.path);
  });

export const navLinks = routes.filter((route) => !route.path.includes(":"));
