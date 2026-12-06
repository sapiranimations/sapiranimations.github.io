# Site Brief — 3D Animation Portfolio

<!-- Design + content plan. Location: docs/site-brief.md -->
<!-- Imported by CLAUDE.md. Update this file when a decision changes. -->

## 1. Summary
A small, fast, dark-themed portfolio for a character animator and rigger.
Launch with 1–3 strong projects; the design must look complete with few items and grow cleanly as more are added.

**Specialties:** Character animation, rigging / technical.
Project pages should show both performance (the animation) and the technical side (rig controls, deformation, process).

## 2. Pages

### Home — `index.html`
1. **Header / nav** (every page): name or logo on the left; links: Work, About, Contact.
   "Contact" is a `mailto:` link to my email so it is one click away from anywhere.
2. **Hero (intro + reel, side by side)**
   - Left: one short intro line (name + what I do), e.g. `[NAME] — Character Animator & Rigger`.
   - Right: reel as a Vimeo/YouTube embed with a click-to-load thumbnail. No autoplay.
   - On phones: stacks, intro on top, reel below.
3. **Projects (alternating cards)**
   - Each card: large thumbnail or short muted loop + title + one-line description + "View project" link.
   - Desktop: image left / text right, then swapped on the next card.
   - Phones: stacked, image on top, text below.
4. **Footer** (every page): email, profile links, © year.

### Project page — `projects/[project-name].html`
Built from `projects/_template.html`. Flexible: core sections always appear, optional ones are deleted if unused.

| Section | Required? | Content |
|---|---|---|
| Title + one-liner | Required | Project title, short description |
| **Final result** | Required | Vimeo/YouTube embed, or short muted MP4 loop |
| **Process** | Required | Breakdown video, rig demo, process loop or image(s) |
| Details | Optional | Role, software, year, duration |
| Stills gallery | Optional | Rig controls, turnarounds, process shots |
| Client / brief notes | Optional | For freelance work: brief, what I delivered, result |
| Next project link | Required | Link to the next project (or back to home) |

### About / Contact — `about.html`
- One-line intro at the top (placeholder, optional).
- Email as a large, obvious `mailto:` link.
- Profile links: LinkedIn, ArtStation, Vimeo (add/remove as needed), with accessible labels.
- No contact form, no CV download, no services list (for now).

## 3. Visual design

**Tone:** Dark, cinematic, minimal. The work is the star; the interface stays quiet.

**Colors** (starting values; adjust freely — keep contrast checks passing):
```css
--color-bg:       #0B0D10;  /* near-black page background */
--color-surface:  #15181D;  /* cards, slightly lifted */
--color-text:     #E8ECF1;  /* main text */
--color-muted:    #9AA4B2;  /* secondary text, captions */
--color-accent:   #D2306B;  /* magenta pink: links, buttons, highlights */
--color-border:   #262B33;  /* subtle dividers */
```
Accent is for interactive things only (links, buttons, focus outlines), so it reliably means "clickable."

**Typography** (Google Fonts, clean geometric sans-serif):
- Headings: **Outfit** (weights 500, 700)
- Body: **Inter** (weights 400, 500)
- Fallback stack: `system-ui, -apple-system, "Segoe UI", sans-serif`
- Use `font-display: swap` so text shows immediately while fonts load.

**General feel:**
- Generous spacing, large media, short text.
- Subtle hover effects only (e.g. slight card lift, accent underline). No flashy page animations.

## 4. Media guidelines
| Type | Where it lives | Format / limits |
|---|---|---|
| Reel, full project videos | Vimeo or YouTube | Embed with click-to-load thumbnail |
| Short loops (replacing GIFs) | `assets/video/` | MP4 (H.264), muted, under ~3 MB, with poster image |
| Thumbnails, stills | `assets/images/` | WebP, max 1600px wide, ideally under 200 KB |
| Icons | `assets/icons/` | SVG |

File names: lowercase with hyphens, e.g. `robot-rig-thumb.webp`.

## 5. Content checklist (to fill in)
- [ ] Name / display name: `[NAME]`
- [ ] Intro line: `My pink portfolio ;)`
- [ ] Email: `[EMAIL]`
- [ ] Reel link (Vimeo/YouTube): `[REEL URL]`
- [ ] Profile links: `[LINKEDIN]`, `[ARTSTATION]`, `[VIMEO]`
- [ ] Project 1: title, one-liner, final video, process asset, thumbnail
- [ ] Project 2: (optional at launch)
- [ ] Project 3: (optional at launch)
- [ ] Favicon / logo (optional)

## 6. Open decisions
<!-- Things not decided yet. Claude Code: ask before choosing any of these. -->
- Exact name/logo treatment in the header.
- Project order on the home page.
- Whether to add a services list or CV later.
- Custom domain (e.g. sapiranimations.com) later, vs. staying on `sapiranimations.github.io`.
