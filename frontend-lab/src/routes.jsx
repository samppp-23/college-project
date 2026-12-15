import { lazy } from "react";

const pageModules = import.meta.glob("./pages/*.jsx");

function kebab(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();
}

function title(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ");
}

const pathOverrides = {
  UserDetail: "/users/:id",
};

export const routes = Object.entries(pageModules)
  .map(([file, loader]) => {
    const name = file
      .split("/")
      .pop()
      .replace(/\.jsx$/, "");
    const path =
      pathOverrides[name] ??
      (name.toLowerCase() === "home" ? "/" : `/${kebab(name)}`);

    return {
      id: name,
      path,
      label: title(name),
      Component: lazy(loader),
      prefetch: loader,
    };
  })
  .sort((a, b) => {
    if (a.path === "/") return -1;
    if (b.path === "/") return 1;
    return a.path.localeCompare(b.path);
  });

export const navLinks = routes.filter((route) => !route.path.includes(":"));
