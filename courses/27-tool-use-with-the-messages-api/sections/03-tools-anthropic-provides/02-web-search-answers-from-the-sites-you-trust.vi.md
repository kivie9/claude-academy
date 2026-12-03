# 3.2 — Web search: Câu trả lời từ những trang web bạn tin cậy

- **Khóa học:** Tool use với Messages API · **Chương 3:** Các tool do Anthropic cung cấp
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/web-search
- **Bản tiếng Anh gốc:** [`02-web-search-answers-from-the-sites-you-trust.en.md`](./02-web-search-answers-from-the-sites-you-trust.en.md)

---

Web search: Câu trả lời từ những trang web bạn tin cậy

Tóm tắt / Bản ghi

Một công cụ web search đổ thẳng 10 kết quả thô vào **context window** (cửa sổ ngữ cảnh) sẽ làm bạn tốn token cho 9 trang mà bạn vốn chẳng hề cần đến. Dynamic filtering (lọc động) giải quyết vấn đề đó. Web search là một server-side tool, tương tự như công cụ thực thi code của chúng tôi. Anthropic sẽ chạy tìm kiếm và bạn không cần viết code xử lý (handler). Với dynamic filtering, Claude tự viết và chạy code trong một sandbox phía Anthropic để hậu xử lý kết quả tìm kiếm trước khi chúng đi vào context window. Chỉ những kết quả phù hợp mới được giữ lại. Đối với các agent tìm kiếm nhiều, đó chính là sự khác biệt giữa việc phải trả tiền cho cả 10 trang với việc chỉ trả tiền cho hai câu thực sự quan trọng.

Sandbox được cấp phát tự động, bạn không cần thiết lập gì cả. Tuy nhiên, có một lưu ý về khả năng hỗ trợ: dynamic filtering yêu cầu model phải hỗ trợ programmatic tool calling (gọi tool theo chương trình). Trên các model không hỗ trợ, hãy đặt `allowed_callers` thành `direct`, nếu không API sẽ trả về lỗi 400. Hãy kiểm tra trang tài liệu về công cụ web search để xem danh sách các model được hỗ trợ.

Giờ tôi có một bản đề xuất ở đây nêu ra một yêu cầu kết cấu cụ thể theo tiêu chuẩn CSA. Tôi muốn Claude đối chiếu với tiêu chuẩn thực tế và muốn kiểm soát những nguồn mà nó tìm kiếm.

Vì vậy tôi sẽ khóa `allowed_domains` chỉ trỏ tới các nguồn chính thức: ontario.ca, canada.ca, csagroup.org, cwbgroup.org. Khi chúng ta chạy, Claude sẽ tìm kiếm và lọc kết quả ngay phía server.

Và chúng ta nhận lại câu trả lời kèm kết quả xác minh — một tính năng mà ta không hề phải tự xây dựng — cùng các trích dẫn tự động trỏ đến chính xác từng nguồn. Ba trong bốn tài liệu tham chiếu đều khớp. Mục thứ tư bị sai: quy định về kỹ sư toàn thời gian nằm ở Division 1, không phải Division 3. Còn với tiêu chuẩn A23.3, Claude nêu rõ rằng nó không thể xác nhận chính xác số hiệu tiểu mục.

Tuyệt vời. Chúng ta có ngay các nguồn tham chiếu ở đây. Đối với một đơn vị tư vấn mà các bản đề xuất đi kèm trách nhiệm pháp lý nghề nghiệp thực sự, câu trả lời có trích dẫn nguồn không chỉ là tính năng cộng thêm cho đẹp, mà gần như là giá trị cốt lõi của cả sản phẩm. Có một cái bẫy với JSON output: tính năng trích dẫn tài liệu không thể dùng chung với nó. Nếu bạn bật trích dẫn trên một tài liệu mình cung cấp rồi thêm JSON output, API sẽ trả về lỗi 400. Web search thì hơi khác: nó vẫn chạy được với JSON output, nhưng JSON trả về sẽ không có trích dẫn. Tức là bạn sẽ mất đi phần bằng chứng xác thực.

Đây là những thứ tôi chủ đích không đưa vào video này: mức giá cho mỗi lượt tìm kiếm, công tắc bật/tắt ở cấp tổ chức, giới hạn `max_uses`, cũng như quy tắc cho phép hay chặn domain. Tất cả đều nằm trên trang tài liệu và thay đổi nhanh hơn tốc độ cập nhật của video này. Vì vậy hãy xem trang tài liệu về công cụ web search và đọc lại đúng vào ngày bạn bắt tay xây dựng, vì mọi thứ vẫn đang liên tục thay đổi.

Và một điều cần biết nữa là mức độ hỗ trợ sẽ khác nhau tùy nền tảng cloud. Tính đến thời điểm quay video này, web search hoàn toàn chưa có trên Amazon Bedrock, còn Claude trên Google Cloud chỉ có tính năng tìm kiếm cơ bản chứ chưa có dynamic filtering. Vì thế, nếu bạn đang dùng một nền tảng cloud, hãy kiểm tra bảng trạng thái hỗ trợ trước khi thiết kế hệ thống xoay quanh công cụ này.

Tóm tắt nhanh: dynamic filtering chạy code do Claude viết ở phía server, nhờ vậy chỉ những kết quả liên quan mới đi vào context của bạn. Giới hạn domain kiểm soát nơi Claude tìm kiếm, trích dẫn đi kèm miễn phí và không dùng chung được với structured outputs. Mọi thông số thay đổi hằng tháng đều nằm trong tài liệu, và mức hỗ trợ theo nền tảng có sự khác biệt, nên hãy kiểm tra trước khi thiết kế kiến trúc. Dữ liệu thời gian thực được lọc trước khi bạn phải trả tiền cho token, kèm theo đầy đủ nguồn đối chứng.

*Bản demo trong video này được ghi hình vào tháng 9 năm 2026, chạy trên Claude Sonnet 5 (`claude-sonnet-5`). Kết quả có thể khác trên các model mới hơn.*

Claude trả lời dựa trên những gì nó đã học trong quá trình huấn luyện, nên sẽ không biết về những thông tin mới hơn thời điểm đó hoặc những gì chưa từng có trong dữ liệu huấn luyện. Khi một câu hỏi cần đến những dữ kiện đó, ai đó phải tự đi tra cứu — và phần việc chân tay đó thường rơi vào tay bạn.

**Với công cụ web search, Claude sẽ tự đảm nhận việc tra cứu đó — tìm kiếm trên web trong lúc xử lý yêu cầu của bạn và trả lời dựa trên những gì tìm được.**

Một trong các bản đề xuất của Meridian trích dẫn bốn tiêu chuẩn kỹ thuật của Canada theo từng điều khoản, và Meridian phải chịu trách nhiệm pháp lý nghề nghiệp nếu bất kỳ trích dẫn nào bị sai. Vì vậy, trước khi gửi bản đề xuất đi, Meridian muốn kiểm tra từng trích dẫn dựa trên các nguồn chính thức.

## Thêm công cụ vào request của bạn

Web search là một công cụ phía server. Nó chạy trên hạ tầng của Anthropic, vì vậy bạn không cần viết handler cho nó hay gửi trả lại `tool_result`.

**Để thêm công cụ này, bạn chỉ cần một phần tử trong danh sách `tools`.** Trường `type` của phần tử đó chọn phiên bản của công cụ, và Meridian đặt giá trị là `web_search_20260209`. Trường `name` luôn là `web_search`. Trang [tài liệu tham khảo công cụ](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference#anthropic-provided-tools) liệt kê các phiên bản hiện hành, vì vậy hãy sao chép giá trị `type` từ đó.

Trên Claude 4.6 và các model mới hơn, `web_search_20260209` cùng các phiên bản sau đó sử dụng dynamic filtering theo mặc định. Claude sẽ chạy code để lọc kết quả tìm kiếm, nhờ vậy chỉ nội dung liên quan mới đi vào context window.

Claude thường thực hiện toàn bộ quá trình tìm kiếm trong một request duy nhất. Code của bạn gửi request đó đi và nhận về câu trả lời hoàn chỉnh.

API có thể tạm dừng một lượt xử lý kéo dài và trả về `stop_reason` là `pause_turn`. Khi điều đó xảy ra, hãy gửi lại phần nội dung của response dưới dạng một assistant message cùng với danh sách `tools` như cũ, và Claude sẽ tiếp tục.

[Mỗi lượt tìm kiếm được tính phí riêng](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#usage-and-pricing) bên cạnh chi phí token mà bạn trả. [Không phải nền tảng cloud nào cũng cung cấp web search](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock#features-not-supported).

## Chỉ định các trang web Claude được phép dùng

Đến lúc này, chưa có gì trong request giới hạn những trang web mà Claude có thể tìm kiếm — và đó là vấn đề đối với Meridian. Mạng internet công khai đầy rẫy bài đăng diễn đàn và trang bán lại, trong khi Meridian chỉ có thể chịu trách nhiệm với các nguồn chính thức.

Vì thế, bạn cần chỉ định nơi công cụ tìm kiếm được phép tra cứu. **`allowed_domains` là một trường khác trong phần tử cấu hình của công cụ, giúp giới hạn kết quả tìm kiếm trong phạm vi các trang web bạn liệt kê.** Meridian chỉ định bốn trang: hai trang thuộc các tổ chức ban hành và chứng nhận các tiêu chuẩn này (`csagroup.org` và `cwbgroup.org`), và hai trang thuộc chính phủ (`ontario.ca` và `canada.ca`).

`allowed_domains` nhận vào một danh sách. Hãy viết mỗi mục dưới dạng domain trần không có `https://`, và các subdomain của nó cũng sẽ được bao gồm.

## Đọc câu trả lời và nguồn trích dẫn

Câu trả lời của Claude có thể được trả về thành nhiều block `text` khác nhau, xen kẽ bởi các lượt tìm kiếm. **Do đó, hãy ghép tất cả các block `text` lại để thu được câu trả lời hoàn chỉnh.**

Mỗi lượt tìm kiếm cũng thêm một block `web_search_tool_result` vào response. Block này chứa danh sách các kết quả mà lượt tìm kiếm trả về, và mỗi kết quả đều có `title` cùng `url`.

Trong số bốn tài liệu tham chiếu của Meridian, Claude phát hiện có hai mục chính xác, mục thứ ba đúng ngoại trừ số hiệu tiểu mục, và mục thứ tư bị sai.

## Ghép nối thành chương trình hoàn chỉnh

Chương trình của Meridian ghép nối các bước trên lại với nhau. Trong chương trình này, `excerpt` chứa đoạn trích từ bản đề xuất, còn `QUESTION` chứa câu hỏi của Meridian.

Chọn dòng lệnh trong chương trình thực hiện nhiệm vụ này.

Nhiệm vụ 1 / 5

Phản hồi của Claude được chia thành nhiều phần xen kẽ các lượt tìm kiếm, và bạn muốn đọc toàn bộ câu trả lời.

TOOLS = [{    "type": "web_search_20260209",    "name": "web_search",    "allowed_domains": ["csagroup.org", "cwbgroup.org",                        "ontario.ca", "canada.ca"],}]

def answer(resp):    return "".join(b.text for b in resp.content if b.type == "text")

messages = [{"role": "user", "content": QUESTION + excerpt}]resp = client.messages.create(    model="claude-sonnet-5", max_tokens=4096,    tools=TOOLS, messages=messages,)print(answer(resp))

for block in resp.content:    if block.type == "web_search_tool_result":        if isinstance(block.content, list):            for result in block.content:                print(result.title, result.url)

Nhiệm vụ tiếp theo / Bắt đầu lại

## Điểm chính cần nhớ

- Web search là một server tool, vì vậy bạn chỉ cần thêm một phần tử vào `tools` và không phải viết handler. Claude thường thực hiện toàn bộ quá trình tìm kiếm trong một request duy nhất.

- `allowed_domains` giới hạn kết quả tìm kiếm trong phạm vi các trang web bạn chỉ định.

- Trên Claude 4.6 và các model mới hơn, dynamic filtering được bật mặc định trong `web_search_20260209` và các phiên bản sau đó, nhờ vậy chỉ nội dung liên quan mới đi vào context window.
