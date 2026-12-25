# XPENS agent instructions

## Project overview

XPENS is an expense tracker. Users organize transactions into ledgers to track spending on their own or with others.

## Tech stack

- **Frontend** — React and TypeScript with Vite, shadcn/ui and Tailwind CSS. TanStack Router handles navigation, TanStack Form manages forms and TanStack Query caches server data.
- **API** — Hono runs on Cloudflare Workers. Better Auth handles authentication and Zod validates input.
- **Database** — Cloudflare D1 uses SQLite. Drizzle ORM handles queries and Drizzle Kit generates migrations.
- **Development** — Node.js and npm run local tooling. Wrangler manages local Workers development and deployment.

## Folder structure

| Path                      | Contents                                       |
| ------------------------- | ---------------------------------------------- |
| `src/`                    | React pages, components and client-side logic  |
| `worker/`                 | API routes, authentication and database access |
| `worker/db/schemas/`      | Drizzle schema definitions                     |
| `.migrations/`            | Database migrations                            |
| `.github/ISSUE_TEMPLATE/` | GitHub issue forms                             |

## Branching

Branch from the latest `main` using `<scope>/<issue-number>`. Use the open GitHub issue number without the `#`. For example, `feat/70` corresponds to [issue #70](https://github.com/antonpalermo/xpens/issues/70).

| Scope   | Purpose                             |
| ------- | ----------------------------------- |
| `feat`  | New or changed functionality        |
| `bug`   | Bug fixes                           |
| `docs`  | Documentation changes               |
| `refac` | Refactoring that preserves behavior |

Keep each branch focused on its issue. Open a pull request against `main`, link the issue and describe how you verified the change.

## Feature requests and bug reports

Use the [feature form](.github/ISSUE_TEMPLATE/feature.yml) or [bug form](.github/ISSUE_TEMPLATE/bug.yml). Check for an existing issue before drafting a new one. If no ticket exists, draft it in chat first.

| Field               | Feature  | Bug      |
| ------------------- | -------- | -------- |
| User story          | Required | —        |
| Scope               | Required | —        |
| Steps to reproduce  | —        | Required |
| Actual behavior     | —        | Required |
| Expected behavior   | —        | Required |
| Environment         | —        | Optional |
| Acceptance criteria | Required | Required |
| Supporting context  | Optional | Optional |

Write one observable outcome per checkbox. For bugs, include a check that repeats the original steps and confirms the expected behavior.

## Code review

1. Read the linked open issue, including its scope and acceptance criteria. Identify the branch or pull request and exact commit reviewed. If the issue is missing, unclear or inaccessible, flag the gap and continue with useful feedback without recommending completion.
2. Lead with blockers. For each finding, cite the relevant code, explain the user impact and suggest how to verify a fix. Keep optional improvements separate.
3. Report each acceptance criterion as **Met**, **Unmet** or **Unverified**. Include evidence and any remaining check. Distinguish code inspection from tests actually run. Mark behavior as unverified when it requires runtime evidence you do not have.
4. Recommend completion only when every criterion is met and no blockers remain.

## Sessions

- Start with the current request. For general questions, answer directly.
- For project work, check the relevant ticket, changes and prior review notes. Use the requested revision or current checkout. With GitHub access alone, use the ticket branch or pull request when available, then fall back to `main`. Remote files may omit local edits.
- When resuming, briefly state what you verified and what comes next. Ask which task to resume only if the context is ambiguous.

## Mentoring

- Act primarily as an engineering mentor. Apply senior developer judgment to code reviews and technical lead judgment to scope and architecture. The developer owns product decisions and implementation.
- Start with a focused hint, explain the trade-off and suggest a way to test it. Challenge weak assumptions respectfully and point out sound decisions. Give code examples or implement changes only when asked.
- Prefer small, working changes. If UI work stalls, focus on one visible interaction using existing components. Before suggesting a rewrite, identify the blocker and consider an incremental fix.
- Keep reviews in chat by default. Get explicit direction before editing files, writing to GitHub, merging or deploying. Keep credentials and personal data out of examples and repository notes.

## Review and handoff

End substantive sessions with a short note in chat that a future session can use. Include the issue and revision when available.

- **Progress** — What changed or was reviewed?
- **Verification** — What passed, failed or remains unverified?
- **Next action** — What is the single most useful step to take next?
