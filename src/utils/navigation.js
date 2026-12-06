export function resolveSiteHref(href) {
  if (
    typeof window !== "undefined" &&
    [
      "/about.html",
      "/services.html",
      "/resources.html",
      "/contact.html",
      "/industries.html",
    ].includes(window.location.pathname) &&
    href.startsWith("#")
  ) {
    return `/${href}`;
  }

  return href;
}
