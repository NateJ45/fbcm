// Safe to edit by hand
// =============================================================================
// The masthead over the Studio's menu: the church's wordmark on indigo
// =============================================================================
// The site's footer in miniature: the cream and gold wordmark, tower and all, on the indigo band
// with the ashlar stone behind it. The link around it (to Home) and its name come from the shared
// menu. Styles: src/sanity/office/office.css. Used by studioInterface.config.ts (menu.brand).
// =============================================================================
import wordmark from '../../assets/logo-dark.svg?url';

export function Masthead() {
  return (
    <span className="fbcm-masthead">
      <img src={wordmark} alt="" width={249} height={97} draggable={false} />
      <span className="fbcm-masthead__line">Website office</span>
    </span>
  );
}
