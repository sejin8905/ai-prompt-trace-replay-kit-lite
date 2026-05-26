import {
  createLiteTraceEvent,
  replayLiteTrace
} from "../src/index.js";

const event = createLiteTraceEvent({
  label: "support classifier",
  prompt: "Classify the support request from jane@example.com.",
  response: "billing"
});

console.log(event);
console.log(replayLiteTrace(event, "billing"));

