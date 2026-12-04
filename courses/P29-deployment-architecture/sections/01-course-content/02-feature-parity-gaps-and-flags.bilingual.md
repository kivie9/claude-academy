# 1.2 — Feature parity gaps and flags
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Deployment Architecture · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/deployment-architecture/486596
- **Bản tiếng Anh nguyên gốc:** [`02-feature-parity-gaps-and-flags.en.md`](./02-feature-parity-gaps-and-flags.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 2 OF 5 · DEPLOYMENT ARCHITECTURE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Flag the gaps before the contract
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can name the capability gaps of each deployment path and put them in front of the client without losing the deal.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 1 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why timing determines the outcome

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Every gap gets discovered. The only question is by whom, and when
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> In Lesson 3.1 you recommended a path. The same CLI runs on all of them, but the surface around it differs, and those differences surface mid-activation if you let them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On a 30-day activation the pattern is predictable:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Week one:** a champion asks where a feature went
> - **Week two:** the CoE asks why the metrics dashboard is empty
> - **Day 30:** the **biggest-gaps report** either contains items the client has known about since contract time, or items they're hearing for the first time with your name attached

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A one-page gap memo, delivered with the path recommendation before signature, is the cheapest insurance in this course. It's the same discipline as flagging scope exclusions in an SOW: nobody disputes a line they agreed to.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Working rule

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A gap flagged at contract time is consulting. The same gap discovered in week three is **a defect with your name on it**.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The gap map**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 2 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Why timing determines the outcome**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The gap map

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Six gaps that belong in your memo
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the differences between the cloud paths and Enterprise direct that clients actually hit. Match them to the path you recommended in 3.1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Bedrock · Capability

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> WebSearch is unavailable

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The built-in WebSearch tool does not work on Bedrock. Teams that lean on live documentation lookups need an approved MCP alternative, scoped during pre-kickoff, not improvised in week two.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All cloud paths · Product surface

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No bundled Claude on the web

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Only Teams and Enterprise direct include the web surface. On Bedrock, Vertex, or Foundry, business stakeholders have no chat surface unless the client buys one separately. This surfaces the first time an executive asks for a demo.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All cloud paths · Compliance

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic ZDR does not apply

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Zero data retention is an Enterprise-direct capability. On the cloud paths, retention follows the provider policies the client already governs. Accurate framing, as you practiced in 3.1: different control, not absent control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All cloud paths · Operations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model versions are the client's job

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Aliases like **sonnet** resolve to defaults that can lag releases or point at models the account hasn't enabled. Background tasks also default to the primary model rather than a cheaper Haiku-class one. Pin versions in shared settings before rollout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> All cloud paths · Measurement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Telemetry defaults to off

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anthropic metrics, error reporting, and **/feedback** submission are disabled by default on third-party paths; feedback writes a local bundle instead. The adoption metrics the CoE reviews weekly need OTel or a gateway, which Lesson 3.4 covers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Vertex · Lead times and defaults

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Vertex has its own fine print

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Allow 24 to 48 hours for Model Garden access approval**
> - **Enable MCP tool search explicitly:** off by default, so large tool catalogs load upfront if left unconfigured
> - **Verify prompt caching by region:** availability varies on both Vertex and Bedrock; if cache counts sit at zero, check the region

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A gap memo is one page, not a risk register
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Structure each line the same way:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Name the gap:** which capability is absent or reduced on this path
> - **Place the moment:** which week, which person, which meeting the client would have hit it
> - **Lead with the mitigation:** the plan already in place, stated before the limitation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **"WebSearch is unavailable on Bedrock; your platform docs team would hit this in week one; we'll scope an approved MCP alternative in pre-kickoff"** reads as preparation. A bare feature comparison table reads as a reason to stall the deal. Lead with the mitigation, and the memo becomes evidence you've done this before.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Scenario · Hold the line**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 3: SCORED SCENARIO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The gap map**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · Hold the line

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Northgate Logistics signed Bedrock. The gaps start arriving
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You wrote the gap memo at contract time. Now the activation is live and the gaps surface one by one. Three decisions, six points.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Northgate Logistics · Weeks 0 to 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Same rules as Meridian. **Click a card to commit.** Green is a strong call, orange is defensible, grey costs you the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Credibility · **0** / 6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 3 · Contract week

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CTO reads your gap memo and frowns: **"If I show security this list, they'll stall the whole deal. Can we trim it?"**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep every line, reframe each as a mitigation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each gap stays, paired with the moment it would surface and the plan already in place. Offer to walk security through it yourself.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Trim it to the two gaps security would care about

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keep ZDR and telemetry, drop the product-surface items. The CTO knows their security team best.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Move the memo to the kickoff deck instead

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Take it out of the contract conversation entirely and present it at kickoff once the deal is safe.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 2 of 3 · Week two

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A champion posts in the activation channel: **"WebSearch just doesn't work for anyone. Is our install broken?"** Twenty developers are watching the thread.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> File a support ticket and post that it's under investigation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Treat it as a possible defect until confirmed. Better safe than wrong in front of twenty people.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reply with the memo line and the planned alternative

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> WebSearch is unavailable on Bedrock, it was flagged at contract, and the approved MCP alternative is in the catalog. Link both.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Suggest developers use claude.ai in the browser for lookups

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Quick unblock: personal Claude accounts can search the web while you sort out a longer-term answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 3 of 3 · CoE metrics review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CoE lead pulls up the weekly review: **"Where's our usage data? The plan says we track DAU and cost per developer, and I see nothing."**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Explain the default and propose the fix

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Telemetry to Anthropic is off by default on Bedrock. The data lives in their own stack: OTel for usage events, Cost Explorer for spend, or centralized via the gateway you'll design next lesson.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tell them the Anthropic dashboard should have it

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The Console has usage views; promise to find the right link after the meeting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run a developer survey to cover this week

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Self-reported usage and hours saved keep the review alive while the instrumentation question gets sorted later.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim-steps SCORE PANEL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Engagement debrief

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0 / 6

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The path you took

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run the scenario again

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> /cs-sim

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ LESSON 2 OF 5 COMPLETE No surprises in the file. *Now make it connect.* Every path has gaps, and the **gap memo** turns them from week-three defects into contract-time line items with **mitigations** already attached. UP NEXT · LESSON 3 Corporate proxy configuration The network posture that decides whether day-one installs work: HTTPS_PROXY, TLS inspection, and the allowlist to hand the client's network team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
