# 6.2 — Exercise
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** MSO Foundations · **Chương 6:** Module Wrap-up
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/mso-foundations/486742/scorm/1zuxexjatih0p
- **Bản tiếng Anh nguyên gốc:** [`02-exercise.en.md`](./02-exercise.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

## Exercise: predict the behavior
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Exercise · Predict the Behavior · 6 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try it now. Each scenario below presents a configuration drawn from one of this module’s four foundations, sampling, prompting mode, request shape, and the context budget. For each one, select the answer that predicts the correct behavior and identifies the reason why. Partial credit is available when you answer three of four correctly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Scenario 1
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a classification task run at temperature 0 versus the same task run at a high temperature. Predict how the outputs differ across repeated runs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **A.** At a low temperature, the model concentrates probability on the most likely tokens, so repeated runs return the same label far more consistently, though never with guaranteed determinism, even at temperature 0. At a high temperature, the distribution spreads out, so wording and even the chosen label can vary. For a classifier you want the low-temperature, repeatable behavior.
> - **B.** Both configurations return identical output every run, because temperature only affects response length, not which tokens are chosen.
> - **C.** The high-temperature run is more accurate, because spreading the distribution lets the model consider more of the correct answers.
> - **D.** Temperature has no effect on a classification task, because classification always returns a fixed label regardless of sampling.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Scenario 2
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a task that keeps returning output in the wrong structure under a zero-shot prompt. Predict what changes if you switch to multi-shot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **A.** Switching to multi-shot retrains the model on the new structure, so the change is permanent across every future call once the examples are sent.
> - **B.** Adding two or three correct input-output examples shows the model the exact structure to match, which usually fixes a structure problem that more instruction text did not. The cost is extra tokens on every call, so add the fewest examples that make the output reliable.
> - **C.** Multi-shot will not help a structure problem; only raising the temperature changes the shape of the output.
> - **D.** Multi-shot lowers the token cost per call, because examples let the model produce shorter responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Scenario 3
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a pipeline that must process 50,000 documents overnight with no user waiting. Predict which request shape fits and why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **A.** A synchronous loop fits best, because calling the API once per document is the simplest pattern and avoids the overhead of submitting a batch.
> - **B.** Streaming fits best, because sending the response in pieces lets the pipeline start processing each document sooner.
> - **C.** The batch pattern fits: submit the requests in a batch and poll for completion, accepting longer latency for a lower per-token cost. A synchronous loop would hit rate limits and tie up the application, and streaming buys nothing because no user is watching.
> - **D.** A larger context window fits best, because fitting all 50,000 documents into one request avoids making repeated calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Scenario 4
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Consider a long multi-turn agent session whose context window keeps filling. Predict the symptoms and name the budget at fault.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **A.** The model silently drops the oldest turns to make room, so the session continues but quietly loses early context without any error.
> - **B.** The context window is a fixed token budget; as history and tool results accumulate it fills. An input that is already oversized is rejected with an error before generation, while a request that fits on input but reaches the ceiling mid-generation comes back with truncated output and a model_context_window_exceeded stop reason. The symptom is a session that ran fine in testing failing once inputs grow, which is why the application must trim or summarize history.
> - **C.** The symptom is slower sampling, and the budget at fault is the temperature setting, which must be lowered as the session grows.
> - **D.** There is no fixed budget; the window expands automatically to hold whatever history accumulates, so a long session never fails for this reason.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
