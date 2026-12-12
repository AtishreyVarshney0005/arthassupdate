import { site } from "../data/content";
import { resolveSiteHref } from "../utils/navigation";

export default function Logo() {
  return (
    <a className="logo" href={resolveSiteHref("#home")} aria-label={`${site.name} home`}>
      <img className="logo-image" src="/logo-optimized.webp" alt={`${site.name} — Digital Growth & Creative`} width="180" height="58" />
    </a>
  );
}
