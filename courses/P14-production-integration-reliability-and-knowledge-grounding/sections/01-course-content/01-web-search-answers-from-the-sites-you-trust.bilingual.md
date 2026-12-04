# 1.1 — Web search: Answers from the sites you trust
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production Integration, Reliability, and Knowledge Grounding · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-integration-reliability-and-knowledge-grounding/489366
- **Bản tiếng Anh nguyên gốc:** [`01-web-search-answers-from-the-sites-you-trust.en.md`](./01-web-search-answers-from-the-sites-you-trust.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Web search: Answers from the sites you trust](https://www.youtube-nocookie.com/embed/JPDMo4M3kME)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The web search tool lets Claude search the web while it works on your request. Dynamic filtering keeps only the relevant parts of the search results, so you use fewer tokens on search-heavy requests. Meridian, a fictional engineering consultancy, cites engineering standards in its proposals.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude answers from what it learned in training, so it doesn't know about anything newer than that, or anything that was never in it. When a question needs those facts, someone has to look them up, and that legwork falls to you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **With the web search tool, Claude does that legwork itself, searching the web while it works on your request and answering from what it finds.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One of Meridian's proposals cites four Canadian engineering standards by clause, and Meridian carries professional liability if any reference is wrong. So before the proposal goes out, Meridian wants each reference checked against official sources.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Add the tool to your request
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Web search is a server tool. It runs on Anthropic's infrastructure, so you don't write a handler for it or send back a `tool_result`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Adding it takes one entry in your `tools` list.** The entry's `type` picks the version of the tool, and Meridian sets it to `web_search_20260209`. Its `name` is always `web_search`. The [tool reference](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools) lists the current versions, so copy the `type` value from there.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> On Claude 4.6 and later models, `web_search_20260209` and later versions use dynamic filtering by default. Claude runs code that filters the search results, so only relevant content reaches the context window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude usually does all its searching during one request. Your code sends that request and gets back the finished answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The API can pause a long-running turn and return a `stop_reason` of `pause_turn`. When it does, send the response's content back as an assistant message, with the same `tools`, and Claude continues.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> [Each search is billed](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#usage-and-pricing) on top of what you pay for tokens. [Not every cloud platform offers web search](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock#features-not-supported).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Name the sites Claude may use
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> So far, nothing in the request limits which sites Claude can search, and that's a problem for Meridian. The open web is full of forum posts and reseller sites, but Meridian can stand behind only official sources.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> So you tell the search where it may look. **`allowed_domains` is another field in the tool's entry, and it limits search results to the sites you name.** Meridian names four sites. Two belong to the bodies that publish these standards and certify to them, `csagroup.org` and `cwbgroup.org`. Two belong to governments, `ontario.ca` and `canada.ca`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `allowed_domains` takes a list. Write each item as a bare domain with no `https://`, and its subdomains are included.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Read the answer and its sources
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude's answer can arrive in several `text` blocks, with the searches in between. **So join every `text` block to get the whole answer.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each search also adds a `web_search_tool_result` block to the response. It holds the list of results the search returned, and each result has a `title` and a `url`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Of Meridian's four references, Claude found that two check out, a third checks out except for its subclause number, and the fourth is wrong.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Put the program together
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Meridian's program puts these steps together. In the program, `excerpt` holds the passage from the proposal, and `QUESTION` holds Meridian's question.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Web search is a server tool, so you add one entry to `tools` and don't write a handler. Claude usually does all its searching during one request.
> - `allowed_domains` limits search results to the sites you name.
> - On Claude 4.6 and later models, dynamic filtering is on by default in `web_search_20260209` and later versions, so only relevant content reaches the context window.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
