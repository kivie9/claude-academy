# 6.13 — The web search tool
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289183
- **Bản tiếng Anh nguyên gốc:** [`13-the-web-search-tool.en.md`](./13-the-web-search-tool.en.md)
- **Video bài giảng:** Video Player - 06 - 013 - The Web Search Tool.mp4
- **File phụ đề (.srt):** [`06-13-the-web-search-tool.en.srt`](../../transcripts/06-13-the-web-search-tool.en.srt)
- **Tệp đính kèm trên trang bài học:** [006_web_search_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289183), [006_web_search.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289183)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude includes a built-in web search tool that lets it search the internet for current or specialized information to answer user questions. Unlike other tools where you need to provide the implementation, Claude handles the entire search process automatically - you just need to provide a simple schema to enable it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting Up the Web Search Tool
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To use the web search tool, you create a schema object with these required fields:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search",
    "max_uses": 5
}
```

> **EN:**
> The `max_uses` field limits how many searches Claude can perform. Claude might do follow-up searches based on initial results, so this prevents excessive API calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## How It Works
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you include the web search schema in your tools list, Claude will automatically decide when to search based on your question. For example, asking "What's the best exercise for gaining leg muscle?" might trigger a search for current fitness research.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The response contains several types of blocks:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - TextBlock - Claude's explanation of what it's doing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - ServerToolUseBlock - Shows the exact search query Claude used

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - WebSearchToolResultBlock - Contains the search results

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - WebSearchResultBlock - Individual search results with titles and URLs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - CitationsWebSearchResultLocation - Specific text citations supporting Claude's statements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Restricting Search Domains
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can limit searches to specific domains using the `allowed_domains` field. This is particularly useful when you want authoritative sources:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
web_search_schema = {
    "type": "web_search_20250305",
    "name": "web_search",
    "max_uses": 5,
    "allowed_domains": ["nih.gov"]
}
```

> **EN:**
> This ensures Claude only searches trusted domains like government health sites instead of random fitness blogs with potentially unreliable information.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Rendering Search Results
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The response structure is designed for rich UI rendering. You typically:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Display text blocks as regular content

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Show web search results as a reference list at the top

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Render citations inline with links back to source material

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Highlight cited text to show how Claude supports its statements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This creates a transparent experience where users can verify Claude's sources and understand how it arrived at its conclusions. The citation system helps build trust by showing the evidence behind Claude's responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [006_web_search_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289183) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - [006_web_search.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289183) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** There's another tool built directly into Claude named the web search tool. As the name implies, this tool allows Claude to search the web for up-to-date or specialized information to answer a user's question. For example, if we ask about current events in quantum computing, Claude might decide to use this tool to find some up-to-date articles related to quantum computing and then use that content to formulate an answer. Unlike the text editor tool, we do not have to provide an implementation to actually run the search. The search is done entirely by Claude, and this makes this tool really easy to run and use. Let's write out some code to understand how this tool works. I'm back inside of a notebook. I've created a new one called 006 web search. And I've got a cell down here at the bottom with some typical code for running a request off to Claude. In the cell right above, I'm going to create a new variable called web search schema. This is going to be a schema that we author that we are going to include in our request off-to-Claude, and we're going to list it as a tool. This schema is going to enable the web search functionality. So just like the text editor

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:04]:** tool, we have to provide this very small schema that behind the scenes is going to get expanded into a much larger schema. We're going to add in a couple of fields here, in particular a type with web search underscore 2025 0305 than a name of web underscore search, a max uses of five, and that's it for right now. Now the max uses is the number of times that Claude can run a search. A single search can return multiple different search results, but depending upon the content in those search results, Claude might decide to do a follow-up research. This process can repeat several times, so we are capping the number of times that Claude can search in total to just five.

**VI [01:04]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:47]:** I'm going to go down here after running that cell. And I'm going to ask Claude what's the best exercise for gaining leg muscle. And I'm going to add in that schema that we just put together. So web search schema like so. Now I'm going to run this, and it's going to take a little bit of time to get a response back. The response we get back is going to be quite large, so I can scroll through it here, and we're going to see that there is just a tremendous amount of information here. So to help you understand the response we got back, I want to show you a little part-down version of this response, where I took this messages, content list, and I removed a ton of content out of it just so we can better understand what is going on. So here is a slightly redacted form. Again, this is the content list inside the response message.

**VI [01:47]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:38]:** The content list is going to contain several different blocks, several blocks we have not seen before. Initially, we get back a text block, which is kind of framing the entire response that Claude is giving us. Claude is saying that it's going to do a web search to better understand how to answer the question. Then we're going to see a server tool use block. And inside there is the input to the search tool. We can see that's the exact query that Claude is going to use to search the web. After that, we're going to see a listing of web search tool result block, and inside there are going to be many different web search result block. These are the different search results that Claude has received from that initial query. Now, an actual query response will probably have many different search results. In this case, I removed all of them, but one, just to better understand what's going on here. So this is an actual web search result. We can see the title of the page that Claude fetch, and the actual URL. There's no content inside of here just yet. This is just telling us exactly what Claude found when it did this search.

**VI [02:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:37]:** then Claude is going to begin by answering the user's question. And it's going to answer the user's question with a variety of different text blocks that might include a citations list. The citations list is text that is supposed to support the statements that Claude is making in some way. So in this case, Claude has cited some particular web page right here. And it is using this specific text to support the point or the argument that it's trying to make. When we define the web search schema, there are a variety of different fields that we can add in. There's one field in particular that I really recommend you consider using if you ever have a good understanding of exactly what your users are going to be asking about. So in our case, we asked about the best leg exercises for gaining leg muscle.

**VI [03:37]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:19]:** I don't know if you've ever searched online for exercise advice, but there are a tremendous number of blogs out there with probably just AI-generated content. And the advice that you get out of those blogs might not actually be the most accurate, or even the best idea of how to actually gain leg muscle. On the other hand, there are some websites that collect different publications such as PubMed. So this is a website maintained by the US government. It contains a ton of different scholarly articles around medicine. So we could search through here and find a tremendous amount of evidence-supported exercise advice. So it would be really fantastic if we could somehow tell Claude to only search this web page and content inside of it. That would allow us to make sure that we are giving the best possible advice to our users and not just some randomly generated stuff that we found online. In order to get Claude to only search this page, we're going to find the domain, which is nyh.gov. I'm going to go back over to my notebook. I'm going to find my web search schema, and I'm going to add in an additional field here of allowed domains. I'm going to put in

**VI [04:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:22]:** a list with NIH.gov. This is going to constrain Claude Search to only that domain right there, and it won't try to find anything else. So now if I run this cell again, and then make my request off to Claude again, I'm going to have to wait for the response to come back. But when we do get a response, we should be able to scroll through it a little bit and eventually see that we have a URL right here. And we should only have URLs belonging to the NIH.gov domain. We shouldn't see anything else. So again, this will allow us to make sure that we are giving at least some scientifically supported advice to our users. Now, last thing I'm going to do is show you exactly how we are really intended to use this giant list of different types of blocks that we get back when we make use of this tool. The thought process here is that you're going to render all the text blocks as plain text, and then whenever you get a web search result block or a citation web search result location, you might render those out inside the UI in such a way that makes it obvious to a user that you are trying to support your information in some way. Here's an example of how you might do that.

**VI [05:22]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:25]:** I wrote out a small page that is going to take all those different blocks we saw inside the response message and render them out. At the very top right here, I've got a list of all my web search tool result blocks. So these are the different pages that Claude found when it did the web search. I'm then going to iterate through the entire list of blocks and show the text out of every single text block. Whenever I found a text block that has a citation web search result location, I know that's a long term, so it's one of these right here. Whenever I find one of those, I might render it with a little citation like so, where I'll show the domain, show the title of the page that I found, show the exact address of it, and then the exact cited text as well.

**VI [06:25]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:07]:** Again, this just allows our users to better understand how Claude is actually getting its information.

**VI [07:07]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
