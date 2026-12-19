// Safe to edit by hand
// =============================================================================
// "Start a page": every page template, as one screen
// =============================================================================
// Sanity offers page templates in the + menu of its plain lists. The tables and the New menu make
// a document of a type, with no choice of template, so the choice has a screen of its own here: a
// desk item under Pages (structure.ts, id `new-page`), opened by New > Page. The templates are
// src/sanity/pageTemplates.ts; each link is the same create address the old menu used.
// =============================================================================
import { PAGE_TEMPLATES, TEMPLATE_GROUPS } from '../pageTemplates';
import { useStudioLink } from '../kit/shared';

export function StartAPage() {
  const linkTo = useStudioLink();
  return (
    <div className="fbcm-start">
      <h1 className="fbcm-start__title">Start a page</h1>
      <p className="fbcm-start__lead">
        Pick the one nearest to what you need. It comes with its sections in place and example words
        to replace. Nobody sees it until you press Publish.
      </p>
      {TEMPLATE_GROUPS.map((group) => {
        const list = PAGE_TEMPLATES.filter((t) => t.group === group);
        if (!list.length) return null;
        return (
          <section key={group} className="fbcm-start__group" aria-label={group}>
            <h2>{group}</h2>
            <ul>
              {list.map((t) => {
                const link = linkTo({ create: 'page', template: t.id });
                return (
                  <li key={t.id}>
                    <a href={link.href} onClick={link.onClick}>
                      {t.title}
                    </a>
                    <span>{t.description}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
