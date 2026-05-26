# AI Prompt Trace & Replay Kit Lite

Free TypeScript Lite starter for safe AI prompt traces and basic replay checks.

This is the public Lite version of AI Prompt Trace & Replay Kit by ArchiNode.

## What This Includes

- Safe trace event shape
- Email redaction for prompt/response previews
- Prompt and response hashing
- Basic replay hash check
- Demo script
- Tests

## Free Lite vs Paid Kit

| Feature | Lite | Paid Kit |
| --- | --- | --- |
| Safe trace event | Yes | Yes |
| Email redaction | Yes | Yes |
| Replay hash check | Basic | Fuller replay runner |
| JSONL fixtures | No | Yes |
| Timeline formatter | No | Yes |
| Safe trace summary | No | Yes |
| API key/token redaction | No | Yes |
| Next.js route reference | No | Yes |
| Commercial source-code license | No | Yes |

## Quickstart

```bash
pnpm install
pnpm test
pnpm run typecheck
pnpm run build
pnpm run dev
```

## Paid Kit

The paid kit adds JSONL fixtures, timeline summaries, redaction helpers, replay mismatch demos, docs, and a commercial license.

Gumroad:

https://archinode.gumroad.com/l/ai-prompt-trace-replay-kit

## Important

This is starter code, not a hosted observability platform.

It does not replace LangSmith, Langfuse, Helicone, OpenTelemetry, security review, privacy review, or production monitoring.

