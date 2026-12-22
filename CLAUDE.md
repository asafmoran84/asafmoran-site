# CLAUDE.md

Guidance for Claude Code when working in this repository.

> Carried over from `coaching-site/CLAUDE.md`, which the owner deleted in September 2026 when
> this site replaced it. The confirmed facts and standing rules below survived only in a
> conversation transcript — treat them as settled, not as something to re-derive.

## What this is

`asafmoran.co.il` — a marketing site for **Asaf Moran**, a personal coach for clarity in life
and business. Static HTML/CSS/JS, no build step, six languages, three coaching packages that all
funnel to a pre-filled WhatsApp message.

Pages: `index.html`, `privacy.html`, `accessibility.html`, `suitability.html`, `mentoring-packages.html`, `services.html`, `credentials.html`, `videos.html`.

## No toolchain — this is deliberate

`node`, `npm`, `python` and ImageMagick are **not installed on this machine** (verified).
`git` ships with Git Bash, so it works from the Bash tool but is absent from the PowerShell PATH.
There is no bundler, package manager, test runner, or repo. Do not introduce a dependency
without saying plainly that it requires installing a toolchain first.

- **Images cannot be generated here.** Cropping and resizing an image that already exists on disk
  *is* possible with `System.Drawing` from PowerShell — that is how the portrait crops were made.
- Logos and icons are hand-written SVG. That is the right format anyway.
- All JS is ES5-style (`var`, `function`, no modules) so it runs straight from `file://`.

## ⚠️ There is no version control here — and files have been lost

On 7 September 2026 the five root-level files (`index.html`, `privacy.html`,
`accessibility.html`, `README.md`, `CLAUDE.md`) vanished from disk mid-session, between a
successful edit and the next read. They were not in the Recycle Bin and the cause was never
established. They had to be rebuilt from the conversation transcript.

Everything under `assets/` and `docs/` survived, which is why the language files, CSS, JS and
images were unaffected.

**Before any bulk edit, make a copy** — `Copy-Item -Recurse` to a dated folder outside the
project, or `git init` and commit. Nothing else in this project protects against a repeat.

## Preview and verification

```powershell
Invoke-Item "$HOME\asafmoran-site\index.html"   # Ctrl+Shift+R, not Ctrl+R - file:// caches hard
```

**Syntax-check the JS** with the Windows JScript engine as a parser — `new Function(src)` parses
without executing DOM code:

```powershell
cscript //Nologo //E:JScript syntax.js
```

⚠️ **JScript is an ES3-era parser and reports a false `Expected identifier` on `.catch(` and
`.finally(`** — reserved words are legal as property names in every browser that supports
`fetch`. `main.js` fails this check for that reason alone. Verified with an isolated probe; do
not "fix" it by contorting the promise chain.

**Check that every i18n key used in markup exists in all six languages** after any copy change.
The check must also resolve the keys that `widgets.js` builds at runtime via `opt(...)` and
`setAttribute("data-i18n-attr", ...)`, or it reports false positives.

Other structural checks that have caught real bugs: tag balance (strip comments and `<script>`
first), every internal link and asset reference resolves, every anchor `href="#x"` has a
matching `id`, every class used in HTML has a CSS rule, and `[À-ÿ]{2,}` runs are zero
in every Hebrew file (mojibake).

When reading files in a check script, **guard against null** — `ReadAllText` throws on a missing
file and the function then returns `$null`, which produces a wall of confusing regex errors
rather than a clear "file missing".

Always read with explicit UTF-8 and write site files with `UTF8Encoding($false)` (no BOM).
**PowerShell 5.1 reads `.ps1` as ANSI** — any script containing Hebrew must be saved with a UTF-8
**BOM** or its string literals turn to garbage.

## Architecture

| File | Owns |
|---|---|
| `assets/js/config.js` | **The only file that normally needs editing.** WhatsApp number, e-mail, guide path, language list |
| `assets/css/style.css` | Design tokens, all components, and every accessibility display mode |
| `assets/js/lang/<code>.js` | Site copy, one file per language |
| `assets/js/lang/legal.js` | Privacy policy + accessibility statement, all six languages in one file |
| `assets/js/i18n.js` | Swaps `[data-i18n]` nodes, sets `lang`/`dir`, rebuilds the WhatsApp links |
| `assets/js/widgets.js` | Injects the floating WhatsApp button and the accessibility panel into every page |
| `assets/js/a11y.js` | Accessibility state, persistence, focus trap |
| `assets/js/main.js` | Sticky header, mobile nav, scroll reveal, dormant lead-form handler |

Script order matters: `config` → the six `lang` files → `legal` (legal pages only) → `widgets`
→ `a11y` → `i18n` → `main`. `widgets.js` must run before `a11y.js` and `i18n.js`, because they
bind to markup it injects.

Five decisions that are not obvious from any single file:

**1. The site always opens in Hebrew.** Language precedence is `?lang=` → the visitor's own
earlier menu choice → Hebrew. The browser's language is deliberately *not* consulted unless
`useBrowserLanguage` is turned on. An earlier version did consult it, and the owner opened his
own site in English — treat that as a bug class, not a preference. Relatedly, a language is
persisted **only** when the visitor picks it from the menu, never on the default render, so an
auto-applied language can never get stuck in `localStorage`.

**2. RTL is structural, not patched on.** Layout uses logical properties (`inset-inline-start`,
`margin-block-end`, `border-inline-start`) throughout, so Hebrew/Arabic and the four LTR
languages share one stylesheet. `transform: translateX()` is physical and does **not** flip —
the accessibility panel needs its explicit `html[dir="rtl"]` rule for exactly this reason.

**3. Text content never lives in the HTML.** Markup carries `data-i18n` keys and placeholder
text only. Changing copy means editing the key in **all six** language files, never the HTML.

**4. The guide is delivered by WhatsApp, not by the site.** A static page cannot know that
someone messaged the owner's phone, so the lead-magnet form was removed in favour of the
WhatsApp Business automatic greeting, which carries a link to the PDF hosted on this site.
`docs/whatsapp-greeting.md` holds the ready-to-paste text. The form's handler in `main.js` and
its keys in `config.js` and the language files are dormant, not deleted, so the e-mail route can
be restored in one step — do not prune them as dead code.

**5. The site is multilingual; the service is not.** Sessions are held in Hebrew only. This is
stated in FAQ item 7 and inside the language dropdown itself (`lang.note`), which is the moment
a visitor forms the wrong expectation. Any new page carrying a language switcher must carry that
note too, and `availableLanguage` in the JSON-LD stays `Hebrew` no matter how many languages the
interface offers.

## Content rules — read before writing any copy

- **Never invent testimonials, client counts, credentials, or years of experience.** A previous
  version shipped five fabricated testimonials with names and cities. Ask instead.
- **He holds no coaching certification**, and the site must not imply one. Coaching is not a
  regulated profession in Israel, so this is fine — but any claim of certification is not.
- **The biography must never imply that coaching treated his illness.** Copy must be worded so
  coaching addresses *how he rebuilt a working day*, not the medical condition — otherwise the
  page contradicts the footer disclaimer and reads as a health claim.
- The footer disclaimer states coaching is not psychological, psychiatric or medical treatment.
  It is on every page and stays on every new one.
- Code comments in English; all user-facing text in Hebrew (and its five translations).
- Hebrew typography uses `״` and `׳`, not ASCII quotes.
- Every interactive element needs an accessible name; decorative SVG and emoji get
  `aria-hidden="true"`.

## Confirmed facts

Former lawyer. A rare cerebrovascular illness 8 years ago left him with a disability. No coaching
certification. Meetings by Google Meet **or in a clinic**. Phone `054-4601984`, WhatsApp
`972544601984`, e-mail `asafmoran84@gmail.com`. Sells only three packages — 1, 3 and 6 months,
no single sessions.

**Sessions are conducted in Hebrew only.** A trainee who wants another language is responsible
for bringing an interpreter at their own expense.

**Hours** (Sun–Thu both): business hours **9:00–15:00**; WhatsApp text support **15:00–20:00**.
He noted these depend on circumstances, being self-employed — treat them as current, not fixed.

Tagline: **מתקיעות - לפעולה**. It sits in the footer and in the JSON-LD `slogan`,
deliberately **not** in the header — he asked for it out of the header, and the keywords are
already carried by the title, description, H1 and structured data.

**Published prices** (his decision: *"a site that offers services without a price is not
serious"*):

| Package | Sessions | Price | Terms |
|---|---|---|---|
| 1 month (trial) | 2 | 700 ₪ | one payment, 350 ₪/session |
| 3 months (best value) | 6 | 1,950 ₪ (was 2,100) | 3 × 650 ₪, 325 ₪/session |
| 6 months (in depth) | 12 | 3,600 ₪ (was 4,200) | 6 × 600 ₪, 300 ₪/session |

Gifts by e-mail: 2 / 5 / "8 tools and up". **Open question:** the predecessor project recorded
the 6-month tier as 10 gifts. Never invent names for unnamed gifts — render them as a count.

**The clinic is not chosen yet** (expected mid-September 2026). He rejected one candidate for
not being physically accessible. The moment a physical address exists, `accessibility.html` must
describe that location's accessibility, and the Google profile's accessibility attributes must
be filled in.

**The biography is his own authored text**, supplied September 2026 and used verbatim in Hebrew
(`about.*` keys), translated into the other five languages. Do not rewrite it. It says real
rehabilitation "is not only physical — it begins in the mind": that is his framing of agency,
not a medical claim, and the separation must be preserved in any edit or retranslation.

## Standing rules from the owner

**Every site built for him ships with a working accessibility toolbar.** He checks it feature by
feature. This is his own requirement, not a legal minimum — the same reasoning led him to reject
a clinic that was not physically accessible.

**Never delete or narrow scope he did not ask you to delete.** A shop was once removed because an
answer about packages was read as permission to drop the cart. It was not. If something looks
redundant, say so and let him decide.

**Never fill his personal story in for him.** Confirmed facts can be stated; the wording of the
illness and the career change is his to approve.

## Accessibility

Targets Israeli standard IS 5568 (WCAG 2.0 AA), a legal requirement for a business serving the
public. `accessibility.html` is the required statement, and **its feature list must stay in sync
with what the widget actually does** — a statement claiming capabilities the site lacks is itself
a violation. It has already drifted twice in the predecessor project.

The widget is custom-built, not a third-party overlay, and does not by itself make the site
compliant — the semantic markup, keyboard reachability, ARIA labelling and skip links do.

The site has never been tested with a real screen reader. `Microsoft Asaf - Hebrew (Israel)` is
installed on this machine and available to NVDA under *Windows OneCore voices*.

## Before this goes live — open items

1. **The guide PDF does not exist yet.** `config.js` points at `assets/guides/eisenhower.pdf`
   and the WhatsApp greeting references that public URL. Nothing works until it is uploaded.
2. **Meeting location** is still unstated on the site — Google Meet confirmed, clinic pending.
3. **Legal texts are working drafts** — a lawyer and an accessibility auditor should review
   `legal.js` before launch.
4. **Do not upload** `docs/`, `logo-preview.html`, `README.md`, `CLAUDE.md`.
5. **The source portrait is only 1024×1024**, limiting hero sharpness on large screens.
6. **The five non-Hebrew languages are not separately indexable** — they share one URL and are
   swapped by JS. Given that sessions are Hebrew-only, this is a correct fit rather than a gap.
   The highest-value SEO work left is not in the code: a Google Business Profile, submitting the
   sitemap in Search Console, and real client reviews.

## Encoding: a mistake that cost a file

`perl -pi -e` **without `-CSD`** reads UTF-8 as Latin-1 and re-encodes it, doubling every Hebrew
byte. This silently corrupted a file in the predecessor project, and the damage was only partly
reversible. **Use `sed` for these files, or `perl -CSD`. Never plain `perl -pi`.**
