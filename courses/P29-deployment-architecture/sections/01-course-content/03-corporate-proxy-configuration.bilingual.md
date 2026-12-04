# 1.3 — Corporate proxy configuration
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Deployment Architecture · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/deployment-architecture/486597
- **Bản tiếng Anh nguyên gốc:** [`03-corporate-proxy-configuration.en.md`](./03-corporate-proxy-configuration.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LESSON 3 OF 5 · DEPLOYMENT ARCHITECTURE

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Day 1 lives or dies at the proxy
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson you can configure Claude Code for a proxied, TLS-inspected corporate network and hand the client's network team the exact allowlist they'll ask for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 1 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where installs break

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The first support ticket of every enterprise activation is a network ticket
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The activation plan calls it "setup support: confirm blockers prior to kickoff." In practice it means one thing: find out what sits between the developer's terminal and the model endpoint before forty people install at once.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Two different components can sit in that path, and they solve different problems. A **corporate proxy** routes outbound traffic through the client's network perimeter for monitoring and policy enforcement; you configure Claude Code to pass through it. An **LLM gateway** sits in front of the model provider to handle auth, budgets, and usage attribution; that's Lesson 3.4. They stack: plenty of clients run both. This lesson is the perimeter half, and it's pure pre-kickoff work, because the failure mode is forty developers with hanging terminals in the first hour of Week 1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Corporate proxy · This lesson

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Gets traffic out of the building

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The client's existing network perimeter: HTTP/HTTPS proxy, TLS inspection, firewall allowlists. Claude Code respects the standard proxy environment variables. Owned by the network and security teams.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> LLM gateway · Lesson 3.4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Controls what happens to model traffic

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Centralized auth, usage tracking, budgets, audit. A service the client deploys deliberately, not perimeter plumbing they already have. Configured through base-URL overrides rather than proxy variables.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **The proxy variables**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 2 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **Where installs break**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The proxy variables

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four environment variables cover most networks
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Configuration detail ahead: developers and architects, this is yours. Business-facing consultants can skip to Topic 4, where the allowlist conversation lives.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Route Claude Code through the corporate proxy export HTTPS_PROXY=https://proxy.client.com:8080 # HTTP fallback if the proxy has no HTTPS endpoint export HTTP_PROXY=http://proxy.client.com:8080 # Keep internal hosts off the proxy (comma- or space-separated) export NO_PROXY="localhost,.client.com,169.254.169.254" # Proxy requires basic auth? Credentials go in the URL -- # from a secrets manager, never hardcoded in a script export HTTPS_PROXY=http://user:pass@proxy.client.com:8080
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Proxy env vars are OS-level and cannot be set via Claude Code's settings files. To deploy them org-wide, use MDM: **Jamf or Kandji** on macOS, **Windows registry policy** on Windows. Two boundaries to know before the client asks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Rule out SOCKS proxies:** not supported; if the client runs SOCKS for other engineering tools, it's not a viable path for Claude Code
> - **Escalate NTLM or Kerberos auth to the gateway:** Claude Code can't speak either protocol directly; an LLM gateway that handles enterprise auth becomes the answer, which is one more reason 3.4 matters

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **TLS inspection and trust**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 3 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The proxy variables**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TLS inspection and trust

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## "Self-signed certificate in chain" means the proxy is working as designed
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> TLS-inspecting proxies like Zscaler or Netskope re-sign traffic with the corporate root CA. Claude Code trusts the OS system trust store by default, so on a well-managed fleet this usually just works.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When it doesn't, the corporate root certificate isn't where Node can see it. The fix is to point at it directly, not to disable verification. Any suggestion of turning off TLS checks fails the client's own security review, and it should.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Trust the corporate root CA directly export NODE_EXTRA_CA_CERTS=/etc/ssl/corp-root-ca.pem # Control which trust stores are used (default: system) export CLAUDE_CODE_CERT_STORE=system # Client-certificate (mTLS) environments export CLAUDE_CODE_CLIENT_CERT=/path/to/client-cert.pem export CLAUDE_CODE_CLIENT_KEY=/path/to/client-key.pem
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Next: **The allowlist conversation**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 4 ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **TLS inspection and trust**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The allowlist conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## "Which domains does this thing need?" deserves a prepared answer
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The network team will ask. Handing them the list in the first meeting, with rationale per domain, is the difference between a same-week approval and a three-week change request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Model and API

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> api.anthropic.com

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude API requests on the direct path, and the **WebFetch domain safety check** on every path. Block it on a Bedrock deployment and WebFetch fails even though model traffic flows fine, unless settings disable the preflight.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Authentication

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> claude.ai · platform.claude.com

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Account authentication for claude.ai and Console accounts respectively. On Bedrock, Vertex, and Foundry, auth goes to the cloud provider instead, so these mostly matter on the direct path.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Distribution

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> downloads.claude.ai

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Native installer, auto-updater, and plugin executable downloads. Clients that distribute Claude Code through their own artifact registry can often skip this for end users.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Cloud paths

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Provider endpoints instead

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On Bedrock, Vertex, or Foundry, model and auth traffic go to the provider's endpoints, which are usually already reachable. Optional telemetry to Anthropic defaults off, as flagged in 3.2. Verify the final posture with **/status** inside Claude Code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Once the allowlist is approved, the next question from IT is usually: "How do we make sure every developer uses the right configuration?" That is what managed settings is for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What it is

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The org-level policy layer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `managed-settings.json` sits at the top of Claude Code's settings hierarchy, above user and project settings. Rules set here cannot be overridden by individual developers. Use it to lock permissions, enforce allowed MCP servers, require SSO login, and pin version floors across the org.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> How it reaches developer machines

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Three delivery paths

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Server-managed** via the Anthropic admin console, Enterprise only. **MDM/OS-level** via plist on macOS or registry on Windows; deploy through Jamf, Kandji, or similar. **File-based**: write `managed-settings.json` to the system directory for the OS. All three require admin rights, which is the point.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Next: **Scenario: the install clinic**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TOPIC 5: SCORED SCENARIO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Back: **The allowlist conversation**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scenario · The install clinic

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Forty terminals at Halvern Bank, all hanging
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Week 1, Day 1. The kickoff went well, the install session is now, and nothing connects. Four decisions, eight points.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Simulation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Halvern Bank · Day-one install clinic

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Click a card to commit.** Choices lock, consequences land. Green is a strong call, orange is defensible, grey costs you the room.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Credibility · **0** / 8

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 1 of 4 · Everything hangs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Every developer's first prompt spins forever. **Forty people, one hour booked, zero working installs.** Your first move?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Get the network team on the call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask the two questions that matter: does outbound traffic transit a proxy, and is TLS inspection on? Everything every terminal does next depends on those answers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Have everyone uninstall and reinstall

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Forty identical failures suggest a bad build. A clean reinstall rules it out fastest.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Test one laptop on a phone hotspot

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If it works off the corporate network, you've isolated the problem to the perimeter in five minutes.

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
> Decision 2 of 4 · Proxy confirmed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The network team confirms: all outbound traffic transits **proxy.halvern.net:8080**. How do you roll out the fix to forty machines?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Post export commands in the channel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Everyone adds HTTPS_PROXY to their shell profile. Works within the hour for whoever does it right.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Push HTTPS_PROXY and NO_PROXY via MDM

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Proxy env vars are OS-level; deploy via Jamf or Kandji on macOS, registry policy on Windows. Every existing machine picks it up, and new machines get it on enroll.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask for the SOCKS endpoint instead

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Halvern also runs a SOCKS5 proxy for engineering tools; point Claude Code at that and skip the HTTP proxy entirely.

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
> Decision 3 of 4 · The certificate error

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Proxy configured, new error: **"self-signed certificate in certificate chain."** A developer suggests a flag he found on Stack Overflow: NODE_TLS_REJECT_UNAUTHORIZED=0.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use the flag as a temporary unblock

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It gets forty people working today. Swap in the proper fix once the clinic is over.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Point NODE_EXTRA_CA_CERTS at the corporate root CA

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The TLS-inspecting proxy is re-signing traffic; trust its root certificate explicitly and ship that in the same managed settings block.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Request a TLS-inspection bypass for the API domains

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask the network team to exempt api.anthropic.com from inspection. Legitimate, but it's a security change request with its own approval cycle.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> STEP 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision 4 of 4 · Security wants the list

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Installs work. Halvern's security lead asks for **"the definitive list of every domain this tool talks to,"** in writing, before wave two.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Choose your move

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Send the allowlist with rationale per domain

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> API, auth, and download domains, each with its purpose, plus the WebFetch preflight nuance and which telemetry endpoints are optional and how to disable them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Suggest allowing *.anthropic.com and *.claude.ai

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Wildcards cover whatever the product needs now and later, and it's one line in the proxy config.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Select

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tell them it's all standard HTTPS on port 443

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It rides the same rails as any SaaS tool; no special firewall treatment needed.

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
> 0 / 8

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
> ═══ LESSON CLOSE ═══ LESSON 3 OF 5 COMPLETE Traffic gets out of the building. *Now govern it.* Proxy posture is pre-kickoff work: **HTTPS_PROXY** deployed via MDM, the corporate root CA trusted explicitly, and an **allowlist** the network team can approve in one reading. UP NEXT · LESSON 4 The LLM gateway pattern Centralized auth, per-team budgets, and the usage attribution that unblocks the CoE metrics review, designed once for every developer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
