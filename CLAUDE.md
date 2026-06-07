# N8N TO APP

Convert n8n Cloud workflows into polished web apps — audit the workflow, build the frontend, ship via GitHub → Vercel.

## Tech Stack
- **Backend:** n8n Cloud
- **Frontend:** Next.js (App Router) + React + Tailwind CSS
- **Version control:** GitHub
- **Hosting:** Vercel (auto-deploys on push to main)

## Monorepo Structure
```
apps/
  [workflow-name]/     # one Next.js app per n8n workflow
    src/app/
    src/components/
    .env.local          # webhook URL — never commit
    package.json
workflows/             # optional: exported n8n workflow JSON for reference
CLAUDE.md
.gitignore
```

## Development Workflow

Every new app follows two phases in order.

### Phase 1 — Audit the n8n Workflow
Before touching any frontend code:
1. Use n8n MCP to inspect the target workflow
2. Confirm a **Webhook** (or other trigger) node exists with the correct HTTP method and **Response Mode: Last Node** or **Respond to Webhook**
3. Confirm the final node returns structured JSON the frontend can consume
4. Fix any gaps using n8n MCP + n8n skills, then validate

### Phase 2 — Build the Frontend
1. Scaffold a new Next.js app in `apps/[workflow-name]/`
2. Build a form that POSTs to the n8n webhook URL
3. Display the n8n JSON response to the user
4. Style with Tailwind CSS
5. Store the webhook URL in `.env.local` as `NEXT_PUBLIC_WEBHOOK_URL`

## Tools & Skills

| Purpose | Use |
|---|---|
| Inspect / edit n8n workflows | n8n MCP tools |
| Write n8n Code nodes | `n8n-code-javascript` skill |
| Configure n8n nodes | `n8n-node-configuration` skill |
| Fix n8n validation errors | `n8n-validation-expert` skill |
| n8n expressions | `n8n-expression-syntax` skill |
| n8n tool selection | `n8n-mcp-tools-expert` skill (consult before any n8n MCP call) |
| Push to GitHub / open PRs | GitHub MCP |
| UI design | frontend-designer skill |

**Always invoke `n8n-mcp-tools-expert` skill before calling any n8n MCP tool.**

## Deployment
1. Push changes to `main` on GitHub
2. Vercel auto-deploys (connect each `apps/[name]` as a separate Vercel project with root directory set to `apps/[name]`)
3. Set `NEXT_PUBLIC_WEBHOOK_URL` as an environment variable in the Vercel project settings

## Rules
- Never hardcode webhook URLs — always use `.env.local` locally and Vercel env vars in prod
- Add `.env.local` and `node_modules/` to `.gitignore`
- Complete Phase 1 before starting Phase 2 — a broken workflow means a broken app
- Keep each app self-contained in its `apps/[name]/` folder
