# 3.2 — Web search: Answers from the sites you trust
**Tiêu đề (VI):** Web search: Câu trả lời từ những trang web bạn tin cậy
- **Khóa học:** Tool use with the Messages API · **Chương 3:** Tools Anthropic provides
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/web-search
- **Bản tiếng Anh nguyên gốc:** [`02-web-search-answers-from-the-sites-you-trust.en.md`](./02-web-search-answers-from-the-sites-you-trust.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Web search: Answers from the sites you trust

**VI:** Web search: Câu trả lời từ những trang web bạn tin cậy

> **EN:**
> SummaryTranscript

**VI:** Tóm tắt / Bản ghi

> **EN:**
> A web search tool that dumps 10 raw results into your context window costs you tokens on nine pages that you just simply didn't need. Dynamic filtering fixes that. Web search is a server-side tool, just like our code execution tool. Anthropic runs a search, and you write no handler code. With dynamic filtering, Claude writes and runs code in a sandbox on Anthropic's side to post-process the search results before they reach the context window. Only the relevant hits survive. On search-heavy agents, that's the difference between paying for 10 pages and paying for the two sentences that mattered.

**VI:** Một công cụ web search đổ thẳng 10 kết quả thô vào **context window** (cửa sổ ngữ cảnh) sẽ làm bạn tốn token cho 9 trang mà bạn vốn chẳng hề cần đến. Dynamic filtering (lọc động) giải quyết vấn đề đó. Web search là một server-side tool, tương tự như công cụ thực thi code của chúng tôi. Anthropic sẽ chạy tìm kiếm và bạn không cần viết code xử lý (handler). Với dynamic filtering, Claude tự viết và chạy code trong một sandbox phía Anthropic để hậu xử lý kết quả tìm kiếm trước khi chúng đi vào context window. Chỉ những kết quả phù hợp mới được giữ lại. Đối với các agent tìm kiếm nhiều, đó chính là sự khác biệt giữa việc phải trả tiền cho cả 10 trang với việc chỉ trả tiền cho hai câu thực sự quan trọng.

> **EN:**
> The sandbox is auto-provisioned. You don't set anything up. One capability note, though, is that dynamic filtering needs a model that supports programmatic tool calling. On models that don't, set allowed_callers to direct, or the API 400s. Check the web search tool page for supported models.

**VI:** Sandbox được cấp phát tự động, bạn không cần thiết lập gì cả. Tuy nhiên, có một lưu ý về khả năng hỗ trợ: dynamic filtering yêu cầu model phải hỗ trợ programmatic tool calling (gọi tool theo chương trình). Trên các model không hỗ trợ, hãy đặt `allowed_callers` thành `direct`, nếu không API sẽ trả về lỗi 400. Hãy kiểm tra trang tài liệu về công cụ web search để xem danh sách các model được hỗ trợ.

> **EN:**
> Now I have a proposal here that claims a specific CSA structural requirement. I want Claude to verify against the actual standard and I want to control where it looks.

**VI:** Giờ tôi có một bản đề xuất ở đây nêu ra một yêu cầu kết cấu cụ thể theo tiêu chuẩn CSA. Tôi muốn Claude đối chiếu với tiêu chuẩn thực tế và muốn kiểm soát những nguồn mà nó tìm kiếm.

> **EN:**
> So I'm going to lock the allowed_domains to the official sources. So ontario.ca, canada.ca, csagroup.org, cwbgroup.org. So when we run it. Claude does a search and it filters the run server side.

**VI:** Vì vậy tôi sẽ khóa `allowed_domains` chỉ trỏ tới các nguồn chính thức: ontario.ca, canada.ca, csagroup.org, cwbgroup.org. Khi chúng ta chạy, Claude sẽ tìm kiếm và lọc kết quả ngay phía server.

> **EN:**
> And we get the answer back with a verification and something that we didn't have to build. And automatic citations pointing at the exact source. Three of the four referencescheck out. The fourth is wrong. The full-time engineer rule is Division 1, not 3. And on A23.3, it says plainly it couldn't confirm the exact subclause number.

**VI:** Và chúng ta nhận lại câu trả lời kèm kết quả xác minh — một tính năng mà ta không hề phải tự xây dựng — cùng các trích dẫn tự động trỏ đến chính xác từng nguồn. Ba trong bốn tài liệu tham chiếu đều khớp. Mục thứ tư bị sai: quy định về kỹ sư toàn thời gian nằm ở Division 1, không phải Division 3. Còn với tiêu chuẩn A23.3, Claude nêu rõ rằng nó không thể xác nhận chính xác số hiệu tiểu mục.

> **EN:**
> Nice. We get the sources right here. For a consultancy whose proposals carry actual professional liability, cited answers aren't just like a nice-to-have. They're basically the whole product. One trap from JSON outputs. Document citations refuse to combine with them. Enable citations on a document you provide. Add JSON output and the API returns a 400. Web search is different though. It runs with JSON output, but the JSON comes back without citations. So you do lose the receipts.

**VI:** Tuyệt vời. Chúng ta có ngay các nguồn tham chiếu ở đây. Đối với một đơn vị tư vấn mà các bản đề xuất đi kèm trách nhiệm pháp lý nghề nghiệp thực sự, câu trả lời có trích dẫn nguồn không chỉ là tính năng cộng thêm cho đẹp, mà gần như là giá trị cốt lõi của cả sản phẩm. Có một cái bẫy với JSON output: tính năng trích dẫn tài liệu không thể dùng chung với nó. Nếu bạn bật trích dẫn trên một tài liệu mình cung cấp rồi thêm JSON output, API sẽ trả về lỗi 400. Web search thì hơi khác: nó vẫn chạy được với JSON output, nhưng JSON trả về sẽ không có trích dẫn. Tức là bạn sẽ mất đi phần bằng chứng xác thực.

> **EN:**
> So here's everything that I'm deliberately not putting in this video. Per-search pricing, the org-level enablement toggle, max_uses caps, domain allow versus block rules. All of this is on the docs page and all of it changes faster than this video will. So check out the web search tool and read it the day you build because things are changing.

**VI:** Đây là những thứ tôi chủ đích không đưa vào video này: mức giá cho mỗi lượt tìm kiếm, công tắc bật/tắt ở cấp tổ chức, giới hạn `max_uses`, cũng như quy tắc cho phép hay chặn domain. Tất cả đều nằm trên trang tài liệu và thay đổi nhanh hơn tốc độ cập nhật của video này. Vì vậy hãy xem trang tài liệu về công cụ web search và đọc lại đúng vào ngày bạn bắt tay xây dựng, vì mọi thứ vẫn đang liên tục thay đổi.

> **EN:**
> And one thing to know is that availability will differ by cloud. As of this recording, web search isn't on Amazon Bedrock at all, and Claude on Google Cloud gets basic search without dynamic filtering. So if you're on a cloud platform, check the availability table before you design around this tool.

**VI:** Và một điều cần biết nữa là mức độ hỗ trợ sẽ khác nhau tùy nền tảng cloud. Tính đến thời điểm quay video này, web search hoàn toàn chưa có trên Amazon Bedrock, còn Claude trên Google Cloud chỉ có tính năng tìm kiếm cơ bản chứ chưa có dynamic filtering. Vì thế, nếu bạn đang dùng một nền tảng cloud, hãy kiểm tra bảng trạng thái hỗ trợ trước khi thiết kế hệ thống xoay quanh công cụ này.

> **EN:**
> Quick recap: dynamic filtering runs Claude-written code server side, so only relevant results reach your context. Domain locks control where it looks, citations come free, and they don't mix with structured outputs. Everything that changes monthly lives in the docs, and platform support varies, so check before you architect. Live data filtered before you pay for it, with receipts.

**VI:** Tóm tắt nhanh: dynamic filtering chạy code do Claude viết ở phía server, nhờ vậy chỉ những kết quả liên quan mới đi vào context của bạn. Giới hạn domain kiểm soát nơi Claude tìm kiếm, trích dẫn đi kèm miễn phí và không dùng chung được với structured outputs. Mọi thông số thay đổi hằng tháng đều nằm trong tài liệu, và mức hỗ trợ theo nền tảng có sự khác biệt, nên hãy kiểm tra trước khi thiết kế kiến trúc. Dữ liệu thời gian thực được lọc trước khi bạn phải trả tiền cho token, kèm theo đầy đủ nguồn đối chứng.

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

> **EN:**
> Claude answers from what it learned in training, so it doesn't know about anything newer than that, or anything that was never in it. When a question needs those facts, someone has to look them up, and that legwork falls to you.

**VI:** Claude trả lời dựa trên những gì nó đã học trong quá trình huấn luyện, nên sẽ không biết về những thông tin mới hơn thời điểm đó hoặc những gì chưa từng có trong dữ liệu huấn luyện. Khi một câu hỏi cần đến những dữ kiện đó, ai đó phải tự đi tra cứu — và phần việc chân tay đó thường rơi vào tay bạn.

> **EN:**
> **With the web search tool, Claude does that legwork itself, searching the web while it works on your request and answering from what it finds.**

**VI:** **Với công cụ web search, Claude sẽ tự đảm nhận việc tra cứu đó — tìm kiếm trên web trong lúc xử lý yêu cầu của bạn và trả lời dựa trên những gì tìm được.**

> **EN:**
> One of Meridian's proposals cites four Canadian engineering standards by clause, and Meridian carries professional liability if any reference is wrong. So before the proposal goes out, Meridian wants each reference checked against official sources.

**VI:** Một trong các bản đề xuất của Meridian trích dẫn bốn tiêu chuẩn kỹ thuật của Canada theo từng điều khoản, và Meridian phải chịu trách nhiệm pháp lý nghề nghiệp nếu bất kỳ trích dẫn nào bị sai. Vì vậy, trước khi gửi bản đề xuất đi, Meridian muốn kiểm tra từng trích dẫn dựa trên các nguồn chính thức.

## Add the tool to your request
## Thêm công cụ vào request của bạn

> **EN:**
> Web search is a server tool. It runs on Anthropic's infrastructure, so you don't write a handler for it or send back a `tool_result`.

**VI:** Web search là một công cụ phía server. Nó chạy trên hạ tầng của Anthropic, vì vậy bạn không cần viết handler cho nó hay gửi trả lại `tool_result`.

> **EN:**
> **Adding it takes one entry in your `tools` list.** The entry's `type` picks the version of the tool, and Meridian sets it to `web_search_20260209`. Its `name` is always `web_search`. The [tool reference](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools) lists the current versions, so copy the `type` value from there.

**VI:** **Để thêm công cụ này, bạn chỉ cần một phần tử trong danh sách `tools`.** Trường `type` của phần tử đó chọn phiên bản của công cụ, và Meridian đặt giá trị là `web_search_20260209`. Trường `name` luôn là `web_search`. Trang [tài liệu tham khảo công cụ](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools) liệt kê các phiên bản hiện hành, vì vậy hãy sao chép giá trị `type` từ đó.

> **EN:**
> On Claude 4.6 and later models, `web_search_20260209` and later versions use dynamic filtering by default. Claude runs code that filters the search results, so only relevant content reaches the context window.

**VI:** Trên Claude 4.6 và các model mới hơn, `web_search_20260209` cùng các phiên bản sau đó sử dụng dynamic filtering theo mặc định. Claude sẽ chạy code để lọc kết quả tìm kiếm, nhờ vậy chỉ nội dung liên quan mới đi vào context window.

> **EN:**
> Claude usually does all its searching during one request. Your code sends that request and gets back the finished answer.

**VI:** Claude thường thực hiện toàn bộ quá trình tìm kiếm trong một request duy nhất. Code của bạn gửi request đó đi và nhận về câu trả lời hoàn chỉnh.

> **EN:**
> The API can pause a long-running turn and return a `stop_reason` of `pause_turn`. When it does, send the response's content back as an assistant message, with the same `tools`, and Claude continues.

**VI:** API có thể tạm dừng một lượt xử lý kéo dài và trả về `stop_reason` là `pause_turn`. Khi điều đó xảy ra, hãy gửi lại phần nội dung của response dưới dạng một assistant message cùng với danh sách `tools` như cũ, và Claude sẽ tiếp tục.

> **EN:**
> [Each search is billed](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#usage-and-pricing) on top of what you pay for tokens. [Not every cloud platform offers web search](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock#features-not-supported).

**VI:** [Mỗi lượt tìm kiếm được tính phí riêng](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#usage-and-pricing) bên cạnh chi phí token mà bạn trả. [Không phải nền tảng cloud nào cũng cung cấp web search](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock#features-not-supported).

## Name the sites Claude may use
## Chỉ định các trang web Claude được phép dùng

> **EN:**
> So far, nothing in the request limits which sites Claude can search, and that's a problem for Meridian. The open web is full of forum posts and reseller sites, but Meridian can stand behind only official sources.

**VI:** Đến lúc này, chưa có gì trong request giới hạn những trang web mà Claude có thể tìm kiếm — và đó là vấn đề đối với Meridian. Mạng internet công khai đầy rẫy bài đăng diễn đàn và trang bán lại, trong khi Meridian chỉ có thể chịu trách nhiệm với các nguồn chính thức.

> **EN:**
> So you tell the search where it may look. **`allowed_domains` is another field in the tool's entry, and it limits search results to the sites you name.** Meridian names four sites. Two belong to the bodies that publish these standards and certify to them, `csagroup.org` and `cwbgroup.org`. Two belong to governments, `ontario.ca` and `canada.ca`.

**VI:** Vì thế, bạn cần chỉ định nơi công cụ tìm kiếm được phép tra cứu. **`allowed_domains` là một trường khác trong phần tử cấu hình của công cụ, giúp giới hạn kết quả tìm kiếm trong phạm vi các trang web bạn liệt kê.** Meridian chỉ định bốn trang: hai trang thuộc các tổ chức ban hành và chứng nhận các tiêu chuẩn này (`csagroup.org` và `cwbgroup.org`), và hai trang thuộc chính phủ (`ontario.ca` và `canada.ca`).

> **EN:**
> `allowed_domains` takes a list. Write each item as a bare domain with no `https://`, and its subdomains are included.

**VI:** `allowed_domains` nhận vào một danh sách. Hãy viết mỗi mục dưới dạng domain trần không có `https://`, và các subdomain của nó cũng sẽ được bao gồm.

## Read the answer and its sources
## Đọc câu trả lời và nguồn trích dẫn

> **EN:**
> Claude's answer can arrive in several `text` blocks, with the searches in between. **So join every `text` block to get the whole answer.**

**VI:** Câu trả lời của Claude có thể được trả về thành nhiều block `text` khác nhau, xen kẽ bởi các lượt tìm kiếm. **Do đó, hãy ghép tất cả các block `text` lại để thu được câu trả lời hoàn chỉnh.**

> **EN:**
> Each search also adds a `web_search_tool_result` block to the response. It holds the list of results the search returned, and each result has a `title` and a `url`.

**VI:** Mỗi lượt tìm kiếm cũng thêm một block `web_search_tool_result` vào response. Block này chứa danh sách các kết quả mà lượt tìm kiếm trả về, và mỗi kết quả đều có `title` cùng `url`.

> **EN:**
> Of Meridian's four references, Claude found that two check out, a third checks out except for its subclause number, and the fourth is wrong.

**VI:** Trong số bốn tài liệu tham chiếu của Meridian, Claude phát hiện có hai mục chính xác, mục thứ ba đúng ngoại trừ số hiệu tiểu mục, và mục thứ tư bị sai.

## Put the program together
## Ghép nối thành chương trình hoàn chỉnh

> **EN:**
> Meridian's program puts these steps together. In the program, `excerpt` holds the passage from the proposal, and `QUESTION` holds Meridian's question.

**VI:** Chương trình của Meridian ghép nối các bước trên lại với nhau. Trong chương trình này, `excerpt` chứa đoạn trích từ bản đề xuất, còn `QUESTION` chứa câu hỏi của Meridian.

> **EN:**
> Select the line of the program that does this job.

**VI:** Chọn dòng lệnh trong chương trình thực hiện nhiệm vụ này.

> **EN:**
> Job 1 of 5

**VI:** Nhiệm vụ 1 / 5

> **EN:**
> Claude's reply comes in several pieces with searches in between, and you want to read it whole.

**VI:** Phản hồi của Claude được chia thành nhiều phần xen kẽ các lượt tìm kiếm, và bạn muốn đọc toàn bộ câu trả lời.

> **EN:**
> TOOLS = [{    "type": "web_search_20260209",    "name": "web_search",    "allowed_domains": ["csagroup.org", "cwbgroup.org",                        "ontario.ca", "canada.ca"],}]

**VI:** TOOLS = [{    "type": "web_search_20260209",    "name": "web_search",    "allowed_domains": ["csagroup.org", "cwbgroup.org",                        "ontario.ca", "canada.ca"],}]

> **EN:**
> def answer(resp):    return "".join(b.text for b in resp.content if b.type == "text")

**VI:** def answer(resp):    return "".join(b.text for b in resp.content if b.type == "text")

> **EN:**
> messages = [{"role": "user", "content": QUESTION + excerpt}]resp = client.messages.create(    model="claude-sonnet-5", max_tokens=4096,    tools=TOOLS, messages=messages,)print(answer(resp))

**VI:** messages = [{"role": "user", "content": QUESTION + excerpt}]resp = client.messages.create(    model="claude-sonnet-5", max_tokens=4096,    tools=TOOLS, messages=messages,)print(answer(resp))

> **EN:**
> for block in resp.content:    if block.type == "web_search_tool_result":        if isinstance(block.content, list):            for result in block.content:                print(result.title, result.url)

**VI:** for block in resp.content:    if block.type == "web_search_tool_result":        if isinstance(block.content, list):            for result in block.content:                print(result.title, result.url)

> **EN:**
> Next jobStart over

**VI:** Nhiệm vụ tiếp theo / Bắt đầu lại

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - Web search is a server tool, so you add one entry to `tools` and don't write a handler. Claude usually does all its searching during one request.

**VI:** - Web search là một server tool, vì vậy bạn chỉ cần thêm một phần tử vào `tools` và không phải viết handler. Claude thường thực hiện toàn bộ quá trình tìm kiếm trong một request duy nhất.

> **EN:**
> - `allowed_domains` limits search results to the sites you name.

**VI:** - `allowed_domains` giới hạn kết quả tìm kiếm trong phạm vi các trang web bạn chỉ định.

> **EN:**
> - On Claude 4.6 and later models, dynamic filtering is on by default in `web_search_20260209` and later versions, so only relevant content reaches the context window.

**VI:** - Trên Claude 4.6 và các model mới hơn, dynamic filtering được bật mặc định trong `web_search_20260209` và các phiên bản sau đó, nhờ vậy chỉ nội dung liên quan mới đi vào context window.
