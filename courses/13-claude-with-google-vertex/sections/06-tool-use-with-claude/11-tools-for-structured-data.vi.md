# 6.11 — Dùng tool cho dữ liệu có cấu trúc

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data
- **Bản tiếng Anh gốc:** [`11-tools-for-structured-data.en.md`](./11-tools-for-structured-data.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã cài đặt/model đã được cập nhật trên Claude Academy:
> ```python
> article_summary_schema = {
>     "name": "article_summary",
>     "description": "Extracts structured data from articles",
>     "input_schema": {
>         "type": "object",
>         "properties": {
>             "title": {"type": "string"},
>             "author": {"type": "string"},
>             "key_insights": {
>                 "type": "array",
>                 "items": {"type": "string"}
>             }
>         }
>     }
> }
>
> response = chat(
>     messages,
>     tools=[article_summary_schema],
>     tool_choice={"type": "tool", "name": "article_summary"}
> )
> ```

Khi bạn cần lấy dữ liệu có cấu trúc từ Claude, có hai hướng tiếp cận chính: kỹ thuật dựa trên prompt sử dụng message prefill (điền trước tin nhắn) và stop sequence (chuỗi dừng), hoặc một phương pháp ổn định hơn bằng cách sử dụng tool. Dù cách tiếp cận dựa trên prompt đơn giản hơn khi thiết lập, việc dùng tool mang lại kết quả đáng tin cậy hơn dù độ phức tạp tăng thêm.

## Dùng tool cho dữ liệu có cấu trúc

Cách tiếp cận dựa trên tool hoạt động bằng cách tạo một JSON schema định nghĩa chính xác cấu trúc dữ liệu bạn muốn trích xuất. Thay vì hy vọng Claude định dạng câu trả lời đúng ý, về bản chất bạn đang cung cấp cho Claude một hàm để gọi với các tham số cụ thể khớp với cấu trúc đầu ra mong muốn.

Quy trình hoạt động như sau:

- Viết một schema mô tả cấu trúc dữ liệu bạn cần lấy

- Bắt buộc Claude sử dụng một tool thông qua tham số `tool_choice`

- Trích xuất dữ liệu có cấu trúc từ phản hồi tool use

- Không cần gửi phản hồi tiếp theo — bạn đã hoàn tất ngay khi nhận được dữ liệu

Ví dụ, nếu bạn muốn trích xuất số dư tài chính và các điểm chính từ một báo cáo, schema của bạn sẽ định nghĩa chúng lần lượt là một số nguyên (integer) và một mảng chuỗi (array of strings).

## Kiểm soát Tool Use

Một phần quan trọng của kỹ thuật này là đảm bảo Claude thực sự gọi tool của bạn. Bạn có thể kiểm soát hành vi này bằng tham số `tool_choice`:

- `{"type": "auto"}` - Model tự quyết định có cần dùng tool hay không (mặc định)

- `{"type": "any"}` - Model bắt buộc phải dùng một tool, nhưng có thể tự chọn tool nào

- `{"type": "tool", "name": "TOOL_NAME"}` - Model bắt buộc phải dùng đúng tool được chỉ định

Để trích xuất dữ liệu có cấu trúc, bạn thường sẽ muốn chọn tùy chọn thứ ba nhằm đảm bảo Claude gọi đúng tool chứa schema cụ thể của bạn.

## Ví dụ triển khai

Giả sử bạn muốn trích xuất tiêu đề, tác giả và các điểm chính từ một bài viết. Đầu tiên, bạn cần tạo một tool schema:

```
article_summary_schema = {
    "name": "article_summary",
    "description": "Extracts structured data from articles",
    "input_schema": {
        "type": "object",
        "properties": {
            "title": {"type": "string"},
            "author": {"type": "string"},
            "key_insights": {
                "type": "array",
                "items": {"type": "string"}
            }
        }
    }
}
```

Sau đó, bạn gọi Claude kèm theo tool đó và bắt buộc model sử dụng nó:

```
response = chat(
    messages,
    tools=[article_summary_schema],
    tool_choice={"type": "tool", "name": "article_summary"}
)
```

Phản hồi sẽ chứa một block tool use với dữ liệu có cấu trúc nằm trong trường `input`. Bạn có thể truy cập trực tiếp dữ liệu này:

```
structured_data = response.content[0].input
```

## Khi nào nên dùng từng hướng tiếp cận

Hãy chọn cách xuất dữ liệu có cấu trúc dựa trên prompt khi bạn cần sự nhanh gọn và đơn giản. Dùng tool khi bạn cần độ tin cậy được đảm bảo và có thể xử lý phần thiết lập phức tạp hơn. Cả hai kỹ thuật đều hữu ích tùy thuộc vào bài toán và yêu cầu cụ thể của bạn.

#### Tải xuống

- [002_structured_data_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

- [002_structured_data.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Ở phần trước của khóa học, chúng ta đã nói về cách lấy đầu ra có cấu trúc (structured output) từ Claude bằng một số kỹ thuật khéo léo. Cụ thể, chúng ta đã thảo luận việc dùng message prefill và stop sequence, kết hợp với một prompt có cấu trúc chặt chẽ để thu về dữ liệu JSON từ Claude. Cách này chắc chắn hoạt động tốt và rất dễ thiết lập, nhưng chúng ta có thể đạt được đầu ra đáng tin cậy hơn nữa bằng cách tận dụng tool một cách khéo léo. Vì vậy, chúng ta sẽ tìm hiểu cách triển khai đầu ra có cấu trúc chỉ bằng tool mà không cần bận tâm đến việc điền trước tin nhắn hay chuỗi dừng. Tôi đoán một trong những câu hỏi đầu tiên của bạn sẽ là: tại sao chúng ta phải học kiểu lấy đầu ra có cấu trúc trước đó khi mà ngay từ đầu ta có thể dùng tool luôn?

**[00:39]** Câu trả lời rất đơn giản. Việc sử dụng tool để tạo đầu ra có cấu trúc đòi hỏi nhiều bước thiết lập hơn và độ phức tạp cũng cao hơn nhiều. Do đó, việc nắm cả hai phương pháp lấy dữ liệu có cấu trúc là rất hữu ích, vì trong một số tình huống bạn chỉ cần dùng cách dựa trên prompt, còn ở những tình huống khác bạn sẽ muốn dùng tool. Nào, hãy cùng xem cách chúng ta tận dụng tool để tạo dữ liệu có cấu trúc. Như tôi vừa đề cập, đây là một phương pháp thay thế để trích xuất dữ liệu có cấu trúc — chủ yếu là JSON — từ một nguồn dữ liệu nào đó. Cách này đáng tin cậy hơn các kỹ thuật trước đây chúng ta đã xem, nhưng đổi lại việc thiết lập phức tạp hơn nhiều. Ý tưởng chung là chúng ta sẽ viết một đặc tả JSON schema cho một tool, trong đó phần đầu vào chính là cấu trúc dữ liệu mà ta đang tìm kiếm. Quay lại ví dụ vừa rồi khi xem xét prompt này, bạn có thể hình dung chúng ta đang yêu cầu Claude xem qua một báo cáo tài chính và trích xuất ra số dư dưới dạng số nguyên cùng một danh sách các điểm chính dưới dạng danh sách chuỗi.

**[01:36]** Vì vậy, nếu muốn giải quyết bài toán này bằng đầu ra có cấu trúc dựa trên tool, chúng ta sẽ viết một đặc tả JSON schema với phần đầu vào gồm số dư là một số nguyên và các điểm chính là một danh sách chuỗi. Sau đó, chúng ta đưa đặc tả JSON schema này cho Claude cùng với dữ liệu tài chính cần trích xuất thông tin. Lúc này, hãy để tôi cho bạn xem sơ đồ luồng xử lý vì nhìn ở dạng sơ đồ sẽ dễ hiểu hơn nhiều. Được rồi, cũng giống như trước, chúng ta sẽ viết một prompt hợp lý cho Claude — chẳng hạn yêu cầu phân tích báo cáo tài chính được nộp và gọi một tool đã cung cấp. Đi kèm với prompt chứa toàn bộ dữ liệu báo cáo này, chúng ta cũng truyền vào schema đó. Tất cả sẽ được gửi tới Claude, và Claude sẽ đọc prompt này.

**[02:21]** Nó sẽ thấy tool đang có sẵn và kiểu như: "Tuyệt vời, mình sẽ gọi tool phân tích tài chính này và đảm bảo truyền các tham số khớp đúng với cấu trúc này." Sau đó, Claude sẽ phản hồi lại chúng ta bằng một block tool use. Bên trong block đó, nó yêu cầu gọi tool phân tích tài chính, và phần input đi kèm sẽ khớp chính xác với những gì chúng ta đã định nghĩa trong schema phân tích tài chính này. Nhờ vậy, chúng ta sẽ nhận lại một số dư dạng số nguyên và các điểm chính là một danh sách chuỗi. Một khi đã có dữ liệu đó thì coi như xong. Khác với các lần gọi tool thông thường — nơi ta thường phải gửi lại một block tool-result — ở đây ta không cần làm vậy vì mục tiêu duy nhất chỉ là lấy đoạn JSON đã trích xuất. Thế thôi. Ngay khi nhận được tin nhắn phản hồi từ assistant, ta chỉ việc kết thúc luồng sau khi có JSON mà không cần gửi thêm yêu cầu nào nữa. Điều cuối cùng tôi muốn lưu ý là phần cốt lõi của kỹ thuật này là đảm bảo Claude thực sự gọi tool mà ta đã cung cấp. Để bắt buộc Claude gọi một tool cụ thể, ta có thể truyền tham số tool choice khi gọi hàm clientmessages.create. Cụ thể,

**[03:26]** chúng ta có thể truyền một tool choice là một dictionary có type là tool cùng với name của tool mà chúng ta muốn bắt buộc Claude phải gọi. Trong trường hợp này, nếu chúng ta cung cấp một schema có tên là analyze financial statement, chúng ta sẽ điền analyze financial statement vào ngay đó như thế này. Giờ thì khi đã nắm được cách mọi thứ vận hành, hãy quay lại notebook của chúng ta để thực hành trực tiếp. Ở đây, tôi đang mở một notebook mới tên là 002 Structured Data — notebook này có được đính kèm trong bài học. Nó có toàn bộ code giống như notebook trước đó chúng ta đã làm việc. Điểm khác biệt duy nhất là tôi đã thêm một cell mới ở phía dưới cùng này. Cell này sẽ yêu cầu Claude viết một đoạn bài báo học thuật về khoa học máy tính, có kèm theo tiêu đề và tên tác giả.

**[04:08]** Tôi sẽ chạy nhanh cell này để xem bài viết được tạo ra. Bài viết này có tiêu đề, tên tác giả và một đoạn nội dung đi kèm. Giờ tôi muốn thử trích xuất một số dữ liệu JSON từ đoạn văn bản này. Cụ thể, tôi muốn lấy ra tiêu đề dạng chuỗi, tác giả dạng chuỗi, và một danh sách chuỗi chứa các điểm chính từ bài viết. Để làm được điều đó, chúng ta sẽ viết định nghĩa schema cho một tool mới. Schema của chúng ta sẽ quy định rõ cho Claude rằng để gọi tool này, nó phải truyền vào các tham số gồm tiêu đề dạng chuỗi, tác giả dạng chuỗi và một danh sách các điểm chính cũng ở dạng danh sách chuỗi. Và hãy nhớ, cách dễ nhất để tạo một định nghĩa tool mới là nhờ chính Claude hỗ trợ. Vì vậy, tôi lại mở trình duyệt lên, mở sẵn trang tài liệu về tool use ngay đây, và tôi sẽ lại sao chép nội dung trang này.

**[05:00]** Tôi sẽ yêu cầu Claude viết một tool schema cho hàm có tên Article Summary. Hàm này sẽ được gọi với một `title` (kiểu string), một `author` (kiểu string) và một danh sách các `key insights` (điểm chính). Tôi sẽ dán tài liệu hướng dẫn vào và chạy lệnh này. Phản hồi trả về sẽ là định nghĩa tool cho article summary. Bây giờ tôi sẽ sao chép đoạn này và đưa trở lại notebook của mình. Tôi cuộn lên cell chứa tất cả các tool và schema khác, dán nó vào đây và đặt tên là article summary schema. Xong rồi. Tôi cũng sẽ chạy cell đó luôn nhé. Việc tiếp theo tôi muốn làm là cập nhật phần triển khai hàm `chat` của chúng ta.

**[05:38]** Ở cell ngay phía trên phần helper functions, tôi sẽ tìm đến hàm `chat`. Hãy nhớ rằng một yếu tố then chốt của thao tác trích xuất JSON này là đảm bảo Claude luôn gọi đúng tool cụ thể mà bạn đã tạo. Vì vậy, chúng ta cần đảm bảo hàm `chat` có thể nhận thêm tham số `tool_choice`, và giá trị `tool_choice` này sẽ được truyền tiếp vào lời gọi hàm `client.messages.create` thực tế. Quay lại đây, tôi sẽ thêm một tham số nữa là `tool_choice`, và đặt giá trị mặc định cho nó là `None`. Sau đó, chúng ta sẽ thiết lập nó tương tự như cách thiết lập `tools` ngay tại đây: nếu `tool_choice` được truyền vào, thì `params.tool_choice` sẽ bằng `tool_choice`. Tôi cũng sẽ chạy cell này luôn. Và tôi nghĩ chúng ta đã có đủ mọi thứ cần thiết để chạy thử một chút ở đây. Ở cuối notebook, tôi sẽ thêm một cell mới, tạo biến `messages` và thêm vào một user message.

**[06:33]** Và tôi muốn đưa đoạn văn bản chúng ta vừa nhận được từ phản hồi của cell trước vào ngay đây. Vì vậy, tôi sẽ thêm phần văn bản lấy từ message của `response`. Thao tác đó sẽ trích xuất toàn bộ văn bản từ phản hồi này và thêm vào dưới dạng một user message thuần văn bản. Tôi sẽ gọi hàm `chat` với danh sách `messages`. Tiếp theo, chúng ta cần cung cấp danh sách các tool, ở đây chỉ gồm article summary schema. Cuối cùng, chúng ta muốn ép Claude phải gọi đúng tool cụ thể đó. Vì vậy, chúng ta sẽ truyền vào một `tool_choice`, là một dictionary với `type` là `tool` và `name` là `article_summary`. Sau đó tôi sẽ lưu file này lại để định dạng lại code. Xong rồi, trông gọn hơn hẳn. Được rồi, bây giờ hãy chạy thử và xem chúng ta nhận lại được gì nhé. Bên trong message phản hồi, chúng ta có một tool use block chứa phần `input` như thường lệ. Và `input` ở đây là một dictionary chứa toàn bộ dữ liệu mà chúng ta đã yêu cầu.

**[07:32]** Ở đây có `title`, `author`, và `key insights` là một danh sách gồm nhiều chuỗi khác nhau. Vì vậy, nếu chỉ muốn truy cập riêng phần dữ liệu đó, chúng ta có thể gán kết quả của lời gọi `chat` vào `response` rồi in ra `response.content[0].input` như thế này. Giờ hãy để tôi chạy lại đoạn này, và thế là chúng ta đã có được dữ liệu có cấu trúc của mình.
