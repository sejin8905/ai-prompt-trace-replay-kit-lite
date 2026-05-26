import { createHash, randomUUID } from "node:crypto";

export interface LiteTraceEvent {
  traceId: string;
  stepId: string;
  label: string;
  promptPreview?: string;
  responsePreview?: string;
  promptHash?: string;
  responseHash?: string;
}

export function hashText(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export function redactEmailLite(value: string): string {
  return value.replace(
    /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
    "[REDACTED_EMAIL]"
  );
}

export function createLiteTraceEvent(input: {
  traceId?: string;
  label: string;
  prompt?: string;
  response?: string;
}): LiteTraceEvent {
  return {
    traceId: input.traceId ?? `trace_${randomUUID()}`,
    stepId: `step_${randomUUID()}`,
    label: input.label,
    promptPreview:
      input.prompt === undefined ? undefined : redactEmailLite(input.prompt),
    responsePreview:
      input.response === undefined ? undefined : redactEmailLite(input.response),
    promptHash: input.prompt === undefined ? undefined : hashText(input.prompt),
    responseHash:
      input.response === undefined ? undefined : hashText(input.response)
  };
}

export function replayLiteTrace(
  event: LiteTraceEvent,
  output: string
): { matched: boolean; expectedHash?: string; actualHash: string } {
  const actualHash = hashText(output);
  return {
    matched: event.responseHash === actualHash,
    expectedHash: event.responseHash,
    actualHash
  };
}

