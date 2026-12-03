# 1.2 — Strict tool use: Stop rejecting your own calls

- **Course:** Tool use with the Messages API *(New on Claude Academy)*
- **Section 1:** Reliable calls
- **Lesson URL:** https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use
- **Video URL:** https://www.youtube-nocookie.com/embed/iX5OdlZnmec?enablejsapi=1&origin=https%3A%2F%2Facademy.claude.com&rel=0

---

> **Video Summary:** Strict tool use: Stop rejecting your own calls
SummaryTranscript
When your backend rejects a tool call that Claude itself produced, strict tool use is the fix. The video turns it on for one tool at Meridian, a fictional engineering consultancy, and runs the same 100 requests with it off and on.

Strict tool use: Stop rejecting your own calls

SummaryTranscript

If your backend ever rejected a tool call the model itself produced, well, this is the fix. With strict: true on a tool, the API constrains sampling to your schema's grammar, so Claude cannot emit invalid input. Not "usually valid," just simply cannot. A string where an integer belongs is no longer in the space of things that the model can produce. The schema needs additionalProperties: false, and the cleanest way to keep the API and your backend agreeing is to generate the schema from the same source of truth that your validator uses.

So this could be Pydantic in Python, Zod in TypeScript, etc. Structured outputs are generally available, so the standard path needs no beta header. A schema and a backend that drifts apart is exactly what you'll see in a minute.

The backend wants PE license numbers, and the tool file never says so. Keep the schema itself simple. Put numeric bounds and soft constraints in the field descriptions instead. If you use the SDK's Structured Output Helpers, they make that move for you.

If you need Claude to definitely call one of your tools, well, pair strict with tool_choice, type "any". Together, they mean a tool will be called, and its input will be valid. One caveat though is that the newest models drop forced tool choice. So on Claude Fable 5.1, that pairing returns a 400. It still works on Opus 5 and earlier. Where forced tool choice isn't supported, leave tool_choice on auto and keep strict: true and ask for the tool in your prompt. Make sure you check out the documentation just for the up-to-date specs.

So here's the stamp request tool without strict. The license number is just a string, nothing about the format. So I'm going to run 100 submissions through it and look at the license number. Every rejection is that one field.

So you can see right here "PE 46196" with the space right there. You have just the numbers alone, 71057, and then a couple of unknowns, 79 out of 100 rejected. Here's the definition that the strict run sends.

Okay, we have strict: true right here. And we can see that the license number here can be null. All right, so we have the same 100 requests, but this time with strict: true right here. Let's try it.

And you can see right here that we got zero rejections. That's what grammar constraint means. Strict controls the shape, not the truth. So 28 requests had no license right here. And you can see that all 28 came back null. So none were invented. So that's the whole trick. The API now guarantees the shape of every single call. And the only thing that your validator still checks is the business rules.

Now, four things to know before you ship this. Compiled grammars sit on their own cache, separate from message content for about a day. So keep sensitive data like PHI out of property names, enums, and regex patterns. Numeric bounds like minimum and maximum aren't part of the grammar, so write them into the description yourself. That's why this schema stays simple and why you still validate client-side. Schema limits interact across tools. Four strict tools with six optional parameters each hits the 24-parameter ceiling even though no single tool looks complex.

Past the compiled grammar limits, the API returns a 400 that says "Schema is too complex for compilation." If you're seeing that error right now, split your strict tools across requests or trim optional parameters. And JSON outputs refuse to combine with document citations. Enable citations on a document you provide. Add JSON output and the API returns a 400. Web search is different though. In my test, it ran fine with JSON output, but the JSON came back without any citations. So you'll lose the receipts.

strict: true makes invalid tool input impossible. Generate the schema from Pydantic or Zod. Keep it simple and put soft constraints in descriptions. Watch for interacting limits across tools. And remember that document citations and JSON outputs don't mix. Your backend has a validator. With strict, Claude can't produce input that fails it.

[Watch on YouTube](https://www.youtube.com/watch?v=iX5OdlZnmec)
*The demo in this video was recorded in September 2026. It ran on Claude Haiku 4.5 (`claude-haiku-4-5`). Results may differ on newer models.*

Claude usually follows a tool's `input_schema`, but nothing enforces it by default. So sometimes your backend rejects a tool call Claude made, because the call's input has one of these:

- The stri

---

### Interactive Simulation: Send 100 Requests

{
  "afterOff": "This replays Meridian's two recorded runs. Nothing is sent to Claude.\nSend the requests with strict off. Then turn strict on and send them again.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nOne stamp request per tool call, 100 tool calls in the run\ntools\nstrict\nIt adds strict: true and replaces the schema with the one generated from the Pydantic class.\n{\n  \"name\": \"queue_stamp_request\",\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"type\": \"string\",\n        \"description\": \"Stamping engineer's license number.\"\n      }\n    },\n    …\n  },\n  …\n}\nEach \"…\" line stands for parts of the definition not shown.\nThe backend validator wants pe_license_number to match ^PE-\\d{5}$.\nSendingStart over\nNo strict\nNot sent yet\nstrict: true\nNot sent yet",
  "afterOn": "This replays Meridian's two recorded runs. Nothing is sent to Claude.\nSend the requests with strict off. Then turn strict on and send them again.\nRequest\nmodel\nclaude-haiku-4-5\ntool_choice\n{\"type\": \"any\"}\nmessages\nOne stamp request per tool call, 100 tool calls in the run\ntools\nstrict\nIt adds strict: true and replaces the schema with the one generated from the Pydantic class.\n{\n  \"name\": \"queue_stamp_request\",\n  \"strict\": true,\n  \"input_schema\": {\n    \"properties\": {\n      …\n      \"pe_license_number\": {\n        \"anyOf\": [\n          {\"pattern\": \"^PE-\\\\d{5}$\", \"type\": \"string\"},\n          {\"type\": \"null\"}\n        ],\n        …\n      }\n    },\n    …\n  },\n  …\n}\nThe highlighted lines are what turning strict on changed.\nEach \"…\" line stands for parts of the definition not shown.\nThe backend validator wants pe_license_number to match ^PE-\\d{5}$.\nSendingStart over\nNo strict\n79 of 100 rejected by the validator\nThree of the values Claude sent for pe_license_number\nCase\tValue sent\nq002\t\"PE 46196\"\nq009\t\"71057\"\nq001\t\"<UNKNOWN>\"\nEach one failed with String should match pattern '^PE-\\d{5}$'.\nEvery rejection in this run was on this one field.\nstrict: true\nNot sent yet"
}

---

## Video Transcript (English)

If your backend ever rejected a tool call the model itself produced, well, this is the fix. With strict: true on a tool, the API constrains sampling to your schema's grammar, so Claude cannot emit invalid input. Not "usually valid," just simply cannot. A string where an integer belongs is no longer in the space of things that the model can produce. The schema needs additionalProperties: false, and the cleanest way to keep the API and your backend agreeing is to generate the schema from the same source of truth that your validator uses.

So this could be Pydantic in Python, Zod in TypeScript, etc. Structured outputs are generally available, so the standard path needs no beta header. A schema and a backend that drifts apart is exactly what you'll see in a minute.

The backend wants PE license numbers, and the tool file never says so. Keep the schema itself simple. Put numeric bounds and soft constraints in the field descriptions instead. If you use the SDK's Structured Output Helpers, they make that move for you.

If you need Claude to definitely call one of your tools, well, pair strict with tool_choice, type "any". Together, they mean a tool will be called, and its input will be valid. One caveat though is that the newest models drop forced tool choice. So on Claude Fable 5.1, that pairing returns a 400. It still works on Opus 5 and earlier. Where forced tool choice isn't supported, leave tool_choice on auto and keep strict: true and ask for the tool in your prompt. Make sure you check out the documentation just for the up-to-date specs.

So here's the stamp request tool without strict. The license number is just a string, nothing about the format. So I'm going to run 100 submissions through it and look at the license number. Every rejection is that one field.

So you can see right here "PE 46196" with the space right there. You have just the numbers alone, 71057, and then a couple of unknowns, 79 out of 100 rejected. Here's the definition that the strict run sends.

Okay, we have strict: true right here. And we can see that the license number here can be null. All right, so we have the same 100 requests, but this time with strict: true right here. Let's try it.

And you can see right here that we got zero rejections. That's what grammar constraint means. Strict controls the shape, not the truth. So 28 requests had no license right here. And you can see that all 28 came back null. So none were invented. So that's the whole trick. The API now guarantees the shape of every single call. And the only thing that your validator still checks is the business rules.

Now, four things to know before you ship this. Compiled grammars sit on their own cache, separate from message content for about a day. So keep sensitive data like PHI out of property names, enums, and regex patterns. Numeric bounds like minimum and maximum aren't part of the grammar, so write them into the description yourself. That's why this schema stays simple and why you still validate client-side. Schema limits interact across tools. Four strict tools with six optional parameters each hits the 24-parameter ceiling even though no single tool looks complex.

Past the compiled grammar limits, the API returns a 400 that says "Schema is too complex for compilation." If you're seeing that error right now, split your strict tools across requests or trim optional parameters. And JSON outputs refuse to combine with document citations. Enable citations on a document you provide. Add JSON output and the API returns a 400. Web search is different though. In my test, it ran fine with JSON output, but the JSON came back without any citations. So you'll lose the receipts.

strict: true makes invalid tool input impossible. Generate the schema from Pydantic or Zod. Keep it simple and put soft constraints in descriptions. Watch for interacting limits across tools. And remember that document citations and JSON outputs don't mix. Your backend has a validator. With strict, Claude can't produce input that fails it.
