# 4.1 — Moving an asset from private reuse into shared infrastructure a maintainer accepts
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Accelerators & IP Contribution · **Chương 4:** Contributing Back
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/accelerators-ip-contribution/486746/scorm/1gpfepjydcsjm
- **Bản tiếng Anh nguyên gốc:** [`01-moving-an-asset-from-private-reuse-into-shared-infrastructure-a-maintainer-accep.en.md`](./01-moving-an-asset-from-private-reuse-into-shared-infrastructure-a-maintainer-accep.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Contributing Back · · · 12 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You have already done most of the work that makes an asset shareable. When you packaged it for your own team to reuse, you pulled out the parameters, wrote down the assumptions, and bundled the eval. The parameters show the asset can be configured rather than rewritten. The documented assumptions tell the maintainer what environment the asset expects. The bundled eval gives them a way to confirm it still works. An asset packaged for internal reuse is already close to what a maintainer needs to accept it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The contribution channel is designed to receive that packaged asset. It carries the version, the installation steps, and the components as a single unit, so a team that never spoke to you can install it and get the same working setup.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Match the contribution to the channel built for it
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Contributing back means moving an asset from private reuse to shared infrastructure through a documented channel. Each channel is built for a specific kind of contribution. The Claude Cookbook is a GitHub repository of focused reference implementations. It is designed for self-contained single- or multi-pattern implementations demonstrated clearly and working end to end. Open-source MCP servers and tools each live in their own repository with their own contribution conventions. Sending a full multi-component application to the Cookbook is a mismatch. The repository is set up to review one focused pattern rather than an entire application, so a submission that large does not fit what reviewers are looking for and will stall. The first step is matching the contribution to the channel built for it. Putting a full application where a focused example belongs is one of the most common reasons a contribution never gets reviewed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What makes verifying a contribution possible
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A maintainer accepts a contribution they can verify. The bar is set by what they need to check, not by how clever the code is. Four things make that verification possible:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1The code does one thing. A sprawling contribution forces a reviewer to reconstruct your intent before evaluating it.
> - 2An example shows it running. A reviewer should not have to build a harness to see the behavior.
> - 3A test proves it works. A test lets a maintainer verify the result without reproducing the reasoning themselves.
> - 4A short statement names the assumptions. Otherwise, the first failure becomes the maintainer's problem.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Rights and attribution come before technical review
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Licensing and attribution decide whether a contribution can be accepted at all, which is why they come before the technical review. Code carried in from a customer engagement may have constraints on where it can go. Confirming you have the right to contribute it, and attributing anything you built on, is a gate the contribution must pass first. Skipping this is what turns a contribution into a problem the legal team must unwind later.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The example worked here is the customer service agent case. A reusable conversation-handling pattern, built during an engagement, gets stripped of customer specifics and prepared as a general example for the Cookbook. The contribution-back motion is shared across all three roles in this curriculum. Your job as the Developer is technical readiness: the focused code, the example, the test, the assumptions, and the rights check. The engagement context comes from the broader team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### The contribution-readiness reference
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> | Channel | What a maintainer checks | Licensing and attribution | The example and test bar to clear |
> | --- | --- | --- | --- |
> | Cookbook for a focused example, or the tool or server's own repository for a tool or fix. | That the code does one thing and that they can read it in full. | Confirm that you have the right to contribute code from an engagement, with prior work attributed. | A runnable example plus a test that proves the behavior, not just a description of it. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Handles well

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A packaged asset needs only the example, test, and rights check to become shared infrastructure others build on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Adds cost or complexity

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Clearing the maintainer bar and the licensing gate is real work on top of making the code run for you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use a different approach

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When code carries an engagement licensing constraint you cannot clear, do not contribute it: escalate to the owner instead.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
