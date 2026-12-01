# SYSTEM-SHEET — Lucas Pamplona, portfolio

## Product

- **What it does:** presents Lucas's work, experience, skills and contact route to a hiring manager or client.
- **Who uses it, how often:** a visitor arrives once from a CV, a referral or a search; they scan, open one or two routes, and leave. Personality is allowed; density is not.
- **Stack / where the markup lands:** Vite 6 + React 18 + TypeScript, React Router 6, i18next PT/EN, SCSS modules.
- **The moment of care:** the Work Index plate. It is the one place where browsing work feels designed rather than listed.

## Route map

| route | job (one line) | layout family | in the shell? | traffic |
|---|---|---|---|---|
| `/` | who he is, then the work index | title block + index + capabilities | yes | high |
| `/about` | the story, experience, education, full skill set | editorial profile + ledger | yes | medium |
| `/projects` | every project, filterable by stack | index + filter | yes | high |
| `/contact` | send a message or use a direct channel | split form / direct | yes | medium |
| `/…` | unknown route | 404 statement | yes | low |

**The shell**
- structure: sticky hairline masthead (name, nav, PT/EN), main, ruled footer (sitemap, channels, copyright).
- collapses to: name + PT/EN + menu button; nav opens as a full-width paper panel under the masthead.
- current-route indicator: accent colour plus a 2px accent rule under the active nav link, `aria-current="page"`.

**Build order:** tokens → shell → Work Index → home → projects → about → contact.

## Component inventory

| component | variants (name them all) | budget | where used |
|---|---|---|---|
| button | solid / quiet | 2 | hero, CTA, contact, success |
| filter button | rest / active | 2 | projects |
| input | rest / error | 2 | contact |
| textarea | rest / error | 2 | contact |
| nav link | rest / active | 2 | masthead |
| lang toggle | rest | 1 | masthead |

**Non-control components**

| component | variants | where used |
|---|---|---|
| tech field | rest / filtered | home |
| project selector | rest / active | home |
| project row | static / selected | home, projects |
| capability group | single | home, about |
| ledger row | single | about |
| stat | single | home |

**Rule:** a variant not on this list does not get built.

## State matrix

| component | default | hover | focus-visible | active | disabled | loading | empty | error | selected |
|---|---|---|---|---|---|---|---|---|---|
| button | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | n/a | n/a | n/a |
| filter button | ✓ | ✓ | ✓ | ✓ | n/a | n/a | n/a | n/a | ✓ |
| input | ✓ | n/a | ✓ | n/a | n/a | n/a | n/a | ✓ | n/a |
| work row | ✓ | ✓ | ✓ | ✓ | n/a | n/a | n/a | n/a | ✓ |
| nav link | ✓ | ✓ | ✓ | ✓ | n/a | n/a | n/a | n/a | ✓ |

**Contrast survives every state.** Nothing dims text with opacity. Disabled buttons use `--paper-sunk` with `--ink` and a reduced border, measured ≥4.5:1. Errors use `--accent-deep` on paper, ≥7:1, plus a leading rule so colour is not the only signal.

**How each state is reachable.** Route directly (`/contact`), submit the form empty for errors, submit valid content for success, choose a filter with no matches by URL is not possible (filters are client state) so the empty state is exercised by the E2E test through the UI.

- mechanism: React state and router; no hidden fixture.
- URLs: `/`, `/about`, `/projects`, `/contact`.

**Empty / loading / error**

| screen | empty state says | the one action that fills it |
|---|---|---|
| projects filter | "No projects match the selected filter." + reset to All | choose All |
| contact | n/a | n/a |
| page chunk | "Loading…" text fallback, no spinner | wait |

## Density

- **Ledger:** one row per role/school; period right-aligned with `tabular-nums`; no sticky header (short list).
- **What gets truncated:** nothing. Descriptions wrap; long school names wrap within their column.

## Gate checklist

- [x] every route has a one-line job and a layout family
- [x] the shell is described, including mobile collapse and current-route indicator
- [x] every component has a named, justified variant count
- [x] every interactive component's focus-visible is designed
- [x] empty / loading / error copy is written
- [x] build order is by traffic
- [x] one peak, justified
