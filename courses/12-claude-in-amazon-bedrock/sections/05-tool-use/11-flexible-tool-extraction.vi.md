# 5.11 — Trích xuất dữ liệu linh hoạt với tool

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction
- **Bản tiếng Anh gốc:** [`11-flexible-tool-extraction.en.md`](./11-flexible-tool-extraction.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model đã cập nhật trên Claude Academy:
> ```python
> Analyze the article below and extract key data. Then call the to_json tool.
>
> <article_text>
> {result["text"]}
> </article_text>
>
> When you call to_json, pass in the following structure:
> {{
>     "title": str # title of the article,
>     "author": str # author of the article,
>     "topics": List[str] # List of topics mentioned in the article
> }}
>
> flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
> ```

Việc viết các JSON schema chi tiết để trích xuất dữ liệu có cấu trúc có thể là một nỗi phiền toái thực sự khi làm việc với các công cụ AI. Có một giải pháp thay thế khéo léo cho phép bạn chỉ định cấu trúc dữ liệu mong muốn trực tiếp trong prompt thay vì tạo các schema phức tạp.

## Phương pháp Schema linh hoạt

Thay vì viết một schema chi tiết cho từng tác vụ trích xuất dữ liệu, bạn có thể tạo một tool chung gọi là `to_json` chấp nhận mọi cấu trúc object. Điểm mấu chốt là thiết lập input schema để cho phép các thuộc tính bổ sung, sau đó chỉ định chính xác các yêu cầu của bạn ngay trong prompt.

Phương pháp này loại bỏ một trở ngại lớn — phải liên tục viết và quản lý các JSON schema đồ sộ. Kết quả sẽ không tốt bằng một schema chuyên biệt, nhưng bạn vẫn nhận được đầu ra JSON chất lượng cao với ít công sức thiết lập hơn nhiều.

## Cách hoạt động

Quy trình thực hiện rất đơn giản:

- Tạo một schema linh hoạt duy nhất chấp nhận mọi cấu trúc object

- Trong prompt, chỉ định chính xác cấu trúc dữ liệu bạn muốn

- Yêu cầu Claude gọi tool `to_json` với cấu trúc bạn đã chỉ định

- Sử dụng `tool_choice` để bắt buộc Claude dùng tool của bạn

## Thiết lập Prompt

Khi viết prompt, hãy mô tả thật rõ ràng về cấu trúc bạn mong muốn. Dưới đây là ví dụ về cách cấu trúc yêu cầu của bạn:

```
Analyze the article below and extract key data. Then call the to_json tool.

<article_text>
{result["text"]}
</article_text>

When you call to_json, pass in the following structure:
{{
"title": str # title of the article,
"author": str # author of the article,
"topics": List[str] # List of topics mentioned in the article
}}
```

## Thực hiện lời gọi API

Lời gọi API sử dụng schema linh hoạt và bắt buộc việc sử dụng tool:

```
flexible_result = chat(messages, tools=[to_json_schema], tool_choice="to_json")
```

## Thay đổi cấu trúc dễ dàng

Lợi thế thực sự sẽ thể hiện rõ khi bạn cần chỉnh sửa cấu trúc dữ liệu. Thay vì viết lại toàn bộ schema, bạn chỉ cần cập nhật prompt. Bạn muốn thêm một trường cho số lượng chủ đề? Chỉ cần thêm một dòng:

```
"num_topics": int # Number of topics mentioned
```

Vậy là xong — không cần chỉnh sửa schema.

## Khi nào nên dùng từng hướng tiếp cận

Phương pháp schema linh hoạt hoạt động rất hiệu quả cho:

- Tạo nguyên mẫu nhanh và thử nghiệm

- Các tác vụ trích xuất dữ liệu đơn giản

- Các tình huống mà bạn thường xuyên thay đổi yêu cầu dữ liệu

Hãy gắn bó với các schema chuyên biệt cho:

- Các tác vụ trích xuất dữ liệu quan trọng trên môi trường production

- Các cấu trúc dữ liệu lồng nhau phức tạp

- Khi bạn cần độ chính xác cao nhất có thể

Phương pháp linh hoạt mang lại cho bạn khoảng 90% chất lượng với chỉ 10% công sức thiết lập, rất phù hợp cho hầu hết các trường hợp sử dụng cần trích xuất dữ liệu có cấu trúc mà không phải gánh nặng quản lý schema.

---

## Phụ đề / Lời giảng Video

**[00:00]** Không còn nghi ngờ gì nữa, nhược điểm lớn nhất của việc dùng tool để trích xuất dữ liệu có cấu trúc là phải viết và quản lý những JSON schema khổng lồ này. Vì vậy trong video này, tôi sẽ chỉ cho bạn một mẹo nhỏ để giảm bớt sự phiền phức đó. Đây là những gì chúng ta sẽ làm. Chúng ta sẽ tạo một schema duy nhất với tên gọi đại loại như `to_json`. Sau đó, chúng ta sẽ nói với Claude rằng đầu vào của nó sẽ là một object có bao nhiêu thuộc tính tùy ý Claude muốn thêm. Tiếp theo, bên trong prompt của mình, chúng ta sẽ viết ra cấu trúc thực tế mà chúng ta mong muốn. Tức là liệt kê cụ thể các thuộc tính khác nhau mà chúng ta kỳ vọng cùng các kiểu dữ liệu tương ứng. Và rồi chúng ta sẽ bảo Claude gọi tool này và truyền vào một tham số tuân theo cấu trúc mà chúng ta đã liệt kê trong prompt. Một lần nữa, đây lại là một tình huống mà việc xem qua ví dụ là cách dễ nhất để hiểu chuyện gì đang diễn ra. Vậy hãy cùng đi qua một ví dụ nhanh nhé. Được rồi, quay lại đây, tôi muốn cuộn lên một chút nữa và tìm phần chứa các tool schema.

**[00:56]** Bên trong đây là schema chi tiết bài viết mà chúng ta đã dùng trước đó. Và nếu bạn cuộn xuống, bạn sẽ thấy `to_json` schema, chứa toàn bộ các thuộc tính và mô tả giống hệt như những gì bạn vừa thấy trong sơ đồ cách đây ít phút. Vì vậy, chúng ta sẽ tận dụng schema này như một cách linh hoạt để lấy ra bất kỳ loại cấu trúc dữ liệu nào từ Claude. Được rồi, một lần nữa tôi sẽ đi xuống tận cuối file và chúng ta sẽ bắt đầu trong một cell hoàn toàn mới. Sau đó, tôi sẽ tạo danh sách `messages` của mình, thêm một user message. Và như thường lệ, để tiết kiệm thời gian, tôi sẽ sao chép và dán một chút từ cell phía trên. Vậy nên tôi sẽ vào ngay đây, lấy f-string đó, quay xuống dưới và đặt nó vào ngay đó.

**[01:39]** Tiếp theo, tôi sẽ cập nhật prompt để bảo Claude gọi tool `to_json`. Và ngay bên dưới phần nội dung bài viết, tôi sẽ nói thật rõ ràng với Claude và chỉ cho nó chính xác cách gọi tool đó. Tôi sẽ viết đại ý là khi bạn gọi `to_json`, hãy truyền vào cấu trúc sau đây. Rồi tôi sẽ liệt kê ra tất cả các thuộc tính khác nhau mà chúng ta cần. Lưu ý rằng chúng ta đang ở trong một f-string, nên cần thoát dấu ngoặc nhọn, nghĩa là chỉ cần viết gấp đôi chúng lên. Sau đó tôi sẽ liệt kê `title`. Và tôi sẽ thêm một dòng chú thích nhỏ ở đây để nói rằng nó phải là một chuỗi, và đây sẽ là tiêu đề của bài viết. Tôi sẽ sao chép dòng đó và thay bằng `author`. Còn `topics` sẽ là một danh sách các chuỗi và ghi chú là danh sách các chủ đề được đề cập trong bài viết. Được rồi, vậy là chúng ta đã có user message.

**[02:38]** Bây giờ chúng ta sẽ gọi Claude và nhận về biến `flexible_result`, chỉ để phân biệt với các biến kết quả trước đó mà chúng ta đã khai báo ở đầu file này. Chúng ta sẽ gọi `chat`, truyền vào `messages`. Và chúng ta cũng cần cung cấp danh sách các tool nữa, đừng quên điều đó nhé. Vậy chúng ta muốn dùng `to_json_schema`, và chúng ta muốn bắt buộc việc sử dụng tool (tool use) ở đây. Vì vậy, chúng ta sẽ truyền vào `tool_choice` và chọn sử dụng tool có tên là `to_json`. Được rồi, hãy chạy đoạn này và xem kết quả thế nào. Tôi sẽ in `flexible_result` ra. Và một lần nữa, đây là kết quả của chúng ta. Chúng ta đã nhận được đầu vào gồm `title`, `author`, và danh sách `topics`. Bạn có thể thấy ngay rằng mọi thứ trở nên nhẹ nhàng hơn rất nhiều khi sử dụng kiểu trích xuất dựa trên tool như thế này, bởi vì giờ đây nếu cần thay đổi cấu trúc dữ liệu đầu ra, tất cả những gì chúng ta phải làm là thực hiện một chỉnh sửa cực kỳ đơn giản ngay bên trong prompt này. Chẳng hạn, nếu tôi cũng muốn lấy thêm số lượng chủ đề, ví dụ đặt là `num_topics`,

**[03:44]** hãy để nó là một số nguyên và ghi chú là số lượng chủ đề được đề cập. Và đó là tất cả những gì chúng ta cần làm. Tôi sẽ chạy lại đoạn đó. Sau khi chạy xong, chúng ta có thể in `flexible_result` ra một lần nữa. Và bây giờ chúng ta sẽ thấy số lượng chủ đề cũng được liệt kê. Được rồi, một lần nữa, đây là một cách dễ dàng hơn rất nhiều để chỉ định chính xác cấu trúc dữ liệu bạn muốn khi sử dụng phương pháp trích xuất dựa trên tool. Nhược điểm duy nhất ở đây là nhìn chung kết quả của bạn sẽ không tốt bằng việc viết riêng một schema chuyên biệt. Nhưng bạn vẫn sẽ nhận được JSON, và đó vẫn là JSON chất lượng cao. Chỉ là ở một số mức độ phức tạp cao, bạn có thể nhận thấy cấu trúc nhận được không hoàn hảo như mong đợi. Vì vậy, nếu bạn đang viết một tác vụ trích xuất dữ liệu cực kỳ quan trọng, bạn có thể muốn dùng cấu trúc được định nghĩa cứng như chúng ta đã thấy ở phía trên, nơi bạn liệt kê cụ thể tất cả các thuộc tính khác nhau mà bạn kỳ vọng sẽ thấy bên trong một schema như thế này.
