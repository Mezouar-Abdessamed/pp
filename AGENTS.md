<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

# Architecture

- TanStack Start file-based routes form a multi-page showcase; shared navigation and footer live in the root route so every page keeps one identity.
- Original game media is served through Lovable asset pointers, with typed URLs centralized in `src/lib/media.ts` to keep asset paths out of page code.
- Character, boss and guard pictures use the anime-style illustrations (`anime-*` entries in `src/lib/media.ts`); the original pixel sprites stay listed there for reference only, so new portrait spots should use the anime versions.
- Verified lore, character abilities, damage values, bosses, locations, and credits live in `src/lib/game-data.ts` as the single content source for the showcase and Codex.
- All visuals use the dark fantasy token system in `src/styles.css`; character and boss accent themes are selected with semantic data attributes rather than hardcoded component colors.
