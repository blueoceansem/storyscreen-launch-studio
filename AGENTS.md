<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

# Project rules

- Landing page sections live in `src/components/lp/`; dark sections add the `dark` class on the `<section>` so tokens flip locally — keeps the alternating light/dark rhythm in one token set.
- CTA buttons use `ShinyButton` (`.shiny-cta` in styles.css) — single source for the animated CTA style.
- System screens are real client screenshots/video stored as `.asset.json` pointers in `src/assets/` and rendered through `src/components/lp/screens.tsx` — one place to swap or add screens.
- Render the single lead form in the final conversion section. Earlier CTAs link to the relevant section without opening a popup.
- Load the supplied Tag Manager snippet in the root head, initializing dataLayer before the asynchronous script so tracking is available across routes without duplicate navigation events.
