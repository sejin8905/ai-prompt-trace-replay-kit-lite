import { describe, expect, it } from "vitest";
import {
  createLiteTraceEvent,
  hashText,
  redactEmailLite,
  replayLiteTrace
} from "../src/index.js";

describe("AI Prompt Trace & Replay Kit Lite", () => {
  it("redacts emails in prompt previews", () => {
    expect(redactEmailLite("Email jane@example.com")).toBe(
      "Email [REDACTED_EMAIL]"
    );
  });

  it("creates safe trace events without raw prompt fields", () => {
    const event = createLiteTraceEvent({
      label: "prompt",
      prompt: "Email jane@example.com"
    });

    expect(event.promptPreview).toBe("Email [REDACTED_EMAIL]");
    expect(event.promptHash).toBe(hashText("Email jane@example.com"));
    expect("raw" in event).toBe(false);
  });

  it("checks replay output hashes", () => {
    const event = createLiteTraceEvent({
      label: "response",
      response: "billing"
    });

    expect(replayLiteTrace(event, "billing").matched).toBe(true);
    expect(replayLiteTrace(event, "refund").matched).toBe(false);
  });
});

