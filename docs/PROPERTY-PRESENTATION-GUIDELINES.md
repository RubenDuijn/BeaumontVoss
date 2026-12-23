# Beaumont & Voss Property Presentation Guidelines

Use these guidelines when creating or refining a dedicated property page. The completed `masia-el-villar.html` page is the visual and technical reference; treat it as an implementation example, not a source of facts or copy for other properties.

Property pages should feel considered and individual while sharing the Beaumont & Voss editorial voice, visual system, accessible interactions, and implementation patterns.

## 1. Editorial identity and writing

- Write as an international property advisory presenting a considered introduction, not as the owner or exclusive listing agent unless that role is explicitly verified and approved.
- Lead with the property's real identity: setting, architecture, landscape, material character, or a distinctive use. Avoid generic luxury language and unsupported superlatives.
- Prefer precise, architectural description and measured claims. Keep paragraphs focused and avoid repeating details that already appear in the specifications.
- Distinguish documented facts from information supplied by an agency or another source. Attribute sourced claims in the text where helpful; do not imply independent verification.
- Do not invent dates, architectural classifications, measurements, condition, availability, permissions, or operating capacity.
- Keep each property's story specific. Reuse the editorial approach, not another property's details or phrasing.

## 2. Page structure and hierarchy

Use the reference page's flow as a starting point. Include only sections that add useful, supported information, and number included sections sequentially. Do not leave empty sections or placeholder headings.

1. **Hero:** property name, concise category or location cue, one editorial line, and a discreet route into the story.
2. **Setting / estate:** geographical context, landscape, relationship to surroundings, and a strong establishing photograph.
3. **Architecture and heritage:** architectural character and verified history, supported by relevant details.
4. **Residences / spaces:** explain the property's arrangement and how its spaces relate. Use only if this distinction is meaningful.
5. **Distinctive spaces or features:** optional editorial section for a genuinely notable feature, such as a historic working space, garden, or outbuilding.
6. **Property information:** concise, scannable specifications and clearly qualified optional opportunities.
7. **Interactive tour:** optional; include only when an authorised direct link is available.
8. **Enquiries:** use the established Beaumont & Voss contact method and accurately describe the advisory or introduction role.
9. **Shared site footer:** retain the existing footer and navigation.

Keep the page focused on one property. Do not create a duplicate portfolio card inside the detail page or add a property to site navigation unless separately requested.

## 3. English and Spanish content

- Provide complete, idiomatic English and Spanish content for all visible copy, including headings, captions, buttons, property labels, image alt text, page title, and metadata.
- Translate for meaning and natural usage rather than word-for-word equivalence. Keep names and established architectural terms consistent.
- Follow the existing `script.js` dictionaries and `data-i18n` / `data-i18n-alt` patterns. Keep the HTML's English fallback copy accurate and in sync with the English dictionary.
- Ensure all translation keys exist in both dictionaries. The language switch must update the full page, including document language, accessible labels, and metadata where configured.
- Attribute agency-supplied information consistently in both languages. Do not make a claim sound independently verified in one language and sourced in the other.

## 4. Photography, pairings, and captions

- Use approved property photography only. Do not substitute stock imagery, fabricate photographs, or alter a property's appearance.
- Select an establishing hero image that communicates the property's character. Use a high-resolution source and a responsive derivative where appropriate.
- Give significant architecture, landscape, and interior images enough space to read clearly. Pair photographs only when their subjects form a meaningful visual or editorial relationship.
- Paired figures should have matching displayed dimensions and aspect ratios, aligned edges, and consistent gaps on desktop. Stack them cleanly on mobile.
- Use `object-fit: cover` only when the crop preserves the important subject. Set `object-position` deliberately for off-centre architecture; use a different frame ratio or contain the image when a crop removes essential detail.
- As starting points, the reference uses square paired architectural frames, about `1.28:1` for paired supporting photographs, and about `1.35:1` to `1.45:1` for detail and landscape frames. These are not fixed requirements; choose a ratio that suits the approved source image and its subject.
- Reserve image space with `aspect-ratio` or explicit dimensions to reduce layout shift. Do not stretch or distort source images.
- Captions should be brief, accurate, and attached to the correct figure. Alt text should describe the informative image, not repeat decorative wording or make unsupported claims.
- Keep figure spacing and caption treatment consistent. Avoid repeating the same image or caption without a clear reason.

## 5. Typography, spacing, colour, and composition

- Reuse the site styles in `styles.css` and property-page patterns in `masia-el-villar.css`; avoid adding one-off design systems.
- The established pairing is Manrope for body/UI text and Cormorant Garamond for major headings and selected editorial accents.
- Use the existing warm-neutral palette through CSS custom properties rather than repeating raw values:

  | Token | Reference value | Use |
  |---|---|---|
  | `--bg` | `#f5f1ea` | Warm page background |
  | `--bg-soft` | `#faf7f2` | Soft surfaces |
  | `--surface` | `#fffdfa` | Cards and panels |
  | `--ink` | `#161412` | Primary text |
  | `--muted` | `#5f5a55` | Secondary text |
  | `--line` | `#ddd5cb` | Rules and borders |
  | `--accent` | `#a67c52` | Editorial accent |
  | `--accent-dark` | `#7b5836` | Darker accent |
  | `--dark` | `#111417` | Dark sections |
  | `--dark-soft` | `#1b2228` | Secondary dark surfaces |

  Maintain readable contrast and keep the shared variables as the source of truth.
- Use generous, responsive spacing and restrained type sizes. Existing `clamp()` patterns are preferred to fixed dimensions where the layout needs to scale.
- Use the page's fluid section padding and grid-gap patterns as a guide; adjust the rhythm to the story rather than applying identical spacing to every section.
- Maintain a clear hierarchy between eyebrow, heading, body, specification labels, captions, and calls to action. Keep section headings consistent.
- Aim for visual rhythm rather than decoration: alternate text and imagery deliberately, preserve whitespace, and use transitions or hover effects sparingly. Respect reduced-motion preferences.
- Keep established card, button, and navigation styles intact. Do not introduce unrelated homepage or site-wide redesigns as part of a property page.

## 6. Specifications and factual verification

- Include only relevant, supplied, and verified specifications. Possible fields include areas, room counts, buildings, amenities, installations, condition, and price; none is mandatory by default.
- Record the source for every material claim before publishing. Label agency-listed or otherwise attributed information clearly and consistently.
- Never infer dimensions, counts, legal permissions, current operation, availability, or condition from photographs or promotional wording.
- Omit unknown or unconfirmed values rather than using guesses, blank values, or success-shaped defaults.
- Keep optional land, buildings, or other opportunities distinct from the main property and state any separate-negotiation qualification where applicable.
- Represent Beaumont & Voss's role accurately. Do not imply ownership, exclusivity, or a direct listing mandate without confirmation.
- Verify that the specifications and editorial narrative agree in both languages. Do not repeat the full specification list in the prose.

## 7. Interactive tours, links, and attribution

- Treat tours and other external experiences as optional. Add one only when the direct URL and permission to promote it are confirmed.
- Link directly to the approved destination. If opening a new tab, use `target="_blank"` with `rel="noopener noreferrer"`.
- Use a visible, descriptive, bilingual call to action. Preserve site contrast and button/link styling; do not use placeholder text or embed third-party content without confirmed support and authorization.
- Place the provider attribution near the tour link, in a discreet but readable style.
- Check all internal destinations, enquiry links, and external links. Do not leave a button pointing to email when its label promises a property page, or vice versa.

## 8. Responsive requirements

- Use the existing responsive patterns and breakpoints in the site's CSS as a starting point; adapt only when the page content requires it.
- Test at representative desktop, tablet, and mobile widths (for example 1440px, 768px, and 390px).
- Confirm there is no horizontal overflow, clipped text, awkward wrapping, overlapping controls, or unbalanced image sizing.
- Stack image pairs, specification rows, and multi-column content at the appropriate breakpoint. Keep captions with their images.
- Confirm touch targets and calls to action remain usable on mobile, and that navigation and language controls remain available.
- Check the entire page, including the final enquiry section and shared footer, not just the hero.

## 9. SEO and social metadata

- Give each property page a unique, accurate `<title>` and concise meta description in both languages.
- Set a canonical URL for the final public page. Keep Open Graph type, URL, title, description, and image aligned with that page.
- Use a representative, approved image for social sharing and ensure the URL resolves publicly.
- Use one descriptive `<h1>`, logical section headings, meaningful section IDs, and descriptive image alt text.
- Avoid keyword stuffing, duplicate metadata, claims not supported by the source material, and links to unpublished or temporary paths.

## 10. Accessibility, image optimization, and technical implementation

- Use semantic landmarks and headings, figures with captions, definition lists for specifications where suitable, and native links/buttons for their intended actions.
- Ensure all controls can be reached by keyboard and have visible focus states. Keep colour contrast sufficient and honor `prefers-reduced-motion`.
- Provide meaningful alt text for informative photographs and empty alt text for purely decorative images.
- Keep useful HTML fallback content when JavaScript is unavailable. Test the bilingual switch and ensure no translation keys or placeholders appear to visitors.
- Use optimized responsive image derivatives, meaningful filenames, `srcset` / `sizes` when useful, lazy loading below the fold, and high fetch priority only for the hero.
- Avoid adding dependencies or infrastructure for static page content. Reuse existing CSS, scripts, and contact patterns.
- Keep pages compatible with the existing static GitHub Pages deployment; do not add a build system or runtime dependency for editorial content.
- Check JavaScript syntax, image paths, link destinations, console errors, and layout after changes. Keep property-specific styles scoped to the page.

## 11. Git, QA, and publication checklist

Before staging:

- [ ] Confirm only the intended page, shared translation, style, or documentation files changed.
- [ ] Review `git status` and the complete diff; leave unrelated and untracked files untouched.
- [ ] Run `node --check script.js` when JavaScript changed and `git diff --check`.
- [ ] Inspect the page in a browser at desktop, tablet, and mobile widths.
- [ ] Verify all page images load, captions match, and there is no horizontal overflow.
- [ ] Switch English and Spanish and review every section, specification, alt text, and CTA.
- [ ] Test internal and external links, including new-tab behavior and security attributes.
- [ ] Search for placeholders, stale copy, broken paths, and unsupported claims.
- [ ] Stage only explicitly named task files; never use `git add .` or `git add -A`.
- [ ] Review the staged diff and confirm no unrelated assets or files are included.
- [ ] Commit with the agreed message and push to the existing branch and remote.
- [ ] Check the deployment workflow and verify the live URL returns successfully with the new page content.

## Reference implementation

- Dedicated page: `masia-el-villar.html`
- Page-specific styles: `masia-el-villar.css`
- Shared translations and interactions: `script.js`
- Homepage portfolio card: `index.html`

Use these files to understand existing structure, responsive behavior, language switching, and contact conventions. Do not copy property-specific copy, specifications, photographs, or facts into another presentation.
