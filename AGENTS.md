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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Public content uses a shared query and server read function; private management uses authenticated server functions with explicit administrator checks so route visibility is not the security boundary.
- Uploaded website media stays in private storage; only references selected in public content can receive temporary signed URLs, preventing exposure of unrelated uploads.
- Keep page rendering under TanStack file routes and the shared shell; use reusable content lists to keep management changes consistent across public pages.
- Keep confirmed legal identifiers in a shared browser-safe business module to preserve formatting across legal pages and metadata.
- Use progressive-enhancement CSS view-timeline reveals and pathname-keyed transitions without mutating server-rendered classes; content stays visible without animation support or with reduced motion.
- Service detail files use an un-nested trailing underscore so the overview cannot swallow the detail page while public URLs remain unchanged.

- Project detail pages use stable project IDs and an un-nested file route to avoid overview interception; validated case-study JSON stays on each editable project row, with founder-reported capabilities separated from unprovided performance evidence.
- Generated project illustrations use CDN asset pointers mapped by stable project ID across lists and detail pages; uploaded project media takes precedence so authentic screenshots can replace illustrations.
- Translate render-facing copy through the shared language context and editorial dictionary; keep source records, technical identifiers and submitted form values unchanged to preserve owner editing and consistent enquiries.

- Keep the technology toolkit and delivery approach in dedicated file routes with shared presentation components, so navigation and detailed content stay consistent.
- Technology logos use the simple-icons library and are labelled as toolkit references, not endorsements.
