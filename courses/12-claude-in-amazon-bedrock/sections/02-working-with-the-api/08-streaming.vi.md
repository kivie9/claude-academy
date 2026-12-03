# 2.8 — Streaming

- **Khóa học:** Claude với Amazon Bedrock · **Chương 2:** Làm việc với API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721
- **Bản tiếng Anh gốc:** [`08-streaming.en.md`](./08-streaming.en.md)

---

Khi xây dựng giao diện chat với các mô hình AI, người dùng thường kỳ vọng thấy phản hồi xuất hiện ngay lập tức thay vì phải chờ 10-30 giây để nhận toàn bộ câu trả lời. Hàm `converse_stream` giải quyết vấn đề này bằng cách stream văn bản ngay khi nó được tạo ra, mang lại trải nghiệm người dùng tốt hơn nhiều.

## Cách streaming hoạt động

Thay vì chờ toàn bộ phản hồi được tạo xong, cơ chế streaming gửi trả từng phần văn bản ngay khi chúng sẵn sàng. Dưới đây là cách luồng xử lý thay đổi:

Khi gọi `converse_stream`, bạn sẽ nhận lại ngay một phản hồi ban đầu chứa đối tượng `stream`. Stream này là một generator trả về (yield) các event khi mô hình tạo văn bản. Mỗi event chứa một phần nhỏ (chunk) của toàn bộ phản hồi.

## Triển khai cơ bản

Dưới đây là cách sử dụng `converse_stream` trong code của bạn:

```
messages = []
add_user_message(messages, "Write a 1 sentence description of a fake database")
response = client.converse_stream(messages=messages, modelId=model_id)

for event in response["stream"]:
    print(event)
```

Đoạn code này sẽ in ra tất cả các event khác nhau ngay khi chúng được gửi về. Bạn sẽ thấy phản hồi xuất hiện theo từng phần nhỏ thay vì hiện ra cùng một lúc.

## Tìm hiểu về các Stream Event

Stream này trả về một số loại event khác nhau, mỗi loại phục vụ một mục đích riêng:

Đối với tác vụ tạo văn bản cơ bản, bạn chỉ cần quan tâm đến các event `contentBlockDelta`. Chúng chứa các phần văn bản thực sự được tạo ra mà bạn muốn hiển thị cho người dùng.

Các event luôn được gửi về theo một thứ tự cố định: `messageStart`, nhiều event `contentBlockDelta` chứa văn bản của bạn, tiếp theo là `contentBlockStop`, `messageStop`, và cuối cùng là `metadata`.

## Trích xuất văn bản

Để chỉ lấy phần văn bản được tạo từ mỗi chunk, hãy lọc các event `contentBlockDelta` và trích xuất văn bản:

```
text = ""
for event in response["stream"]:
    if "contentBlockDelta" in event:
        chunk = event["contentBlockDelta"]["delta"]["text"]
        print(chunk, end="")
        text += chunk

print("\n\nTotal Message:\n" + text)
```

Tham số `end=""` loại bỏ ký tự xuống dòng tự động mà hàm print của Python thêm vào, giúp văn bản đang stream hiển thị tự nhiên hơn.

## Ứng dụng thực tế

Trong một ứng dụng thực tế, thay vì in ra từng chunk, bạn thường sẽ:

- Gửi từng chunk tới frontend qua WebSockets hoặc Server-Sent Events

- Cập nhật UI để hiển thị phản hồi đang được nối dài theo thời gian thực

- Lưu trữ tin nhắn hoàn chỉnh sau khi quá trình streaming kết thúc

- Xử lý mọi lỗi có thể xảy ra trong quá trình streaming

Cách tiếp cận streaming này chuyển đổi trải nghiệm người dùng từ "gửi và chờ" sang "gửi và xem phản hồi xuất hiện", giúp các ứng dụng tích hợp AI của bạn phản hồi nhanh nhạy và cuốn hút hơn nhiều.

#### Tải xuống

- [003_Streaming_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721) *(tải từ trang bài học)*

- [003_Streaming.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276721) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Hãy cùng nhìn lại ví dụ giao diện chat ban đầu của chúng ta một lần nữa. Hãy nhớ rằng chúng ta có một giao diện chat chạy trên trang web hoặc ứng dụng di động. Người dùng sẽ gửi một câu hỏi, sau đó server của chúng ta nhận đoạn văn bản đó, đưa vào một user message, gửi lên Bedrock, rồi nhận lại một assistant message, trích xuất văn bản từ đó và gửi xuống trình duyệt để hiển thị nội dung được tạo cho người dùng. Cách này hoạt động bình thường, nhưng có một nhược điểm lớn: khoảng thời gian từ lúc gửi request ban đầu kèm user message đến khi nhận được phản hồi đôi khi có thể mất rất lâu, tùy thuộc vào độ dài của câu trả lời đang được tạo.

**[00:41]** Thời gian đó có thể chỉ khoảng 3 giây, nhưng cũng có thể lên tới 30 giây. Phần lớn người dùng kỳ vọng rằng bất cứ khi nào họ nhập một tin nhắn mở đầu, chẳng hạn như làm thế nào để host một cơ sở dữ liệu Postgres, họ sẽ thấy nội dung bắt đầu xuất hiện trên màn hình ngay lập tức chứ không muốn chờ đợi 30 giây. Để triển khai kiểu phản hồi tức thì này, chúng ta có thể dùng một hàm tương tự như `converse`, chỉ khác một chút về cách hoạt động — đó là hàm `converse_stream`. `converse_stream` cho phép chúng ta stream phản hồi về, tức là trả về từng phần văn bản ngay trong lúc mô hình đang tạo ra chúng. Hãy để tôi minh họa qua vài sơ đồ để bạn nắm thật rõ cách thức hoạt động của nó.

**[01:22]** Một lần nữa, chúng ta có người dùng gửi câu hỏi mở đầu tới server. Sau đó chúng ta gửi một request lên Bedrock, nhưng lần này sử dụng hàm `converse_stream`. Phản hồi nhận về lúc này sẽ có bản chất hơi khác một chút. Ngay lập tức, bạn sẽ nhận được một phản hồi ban đầu. Bên trong phản hồi ban đầu này chưa hề có văn bản được tạo nào cả. Nó chỉ đơn giản là một thông báo từ Bedrock rằng: "Chúng tôi đã nhận được request của bạn và đang tạo văn bản." Tiếp theo, chúng ta sẽ bắt đầu nhận được một luồng các event. Chúng ta sẽ đi sâu hơn vào chi tiết các event này là gì, nhưng hiện tại bạn chỉ cần hiểu rằng chúng chứa từng phần của phản hồi được tạo mà cuối cùng chúng ta muốn gửi trả về cho người dùng.

**[02:03]** Chúng ta sẽ nhận được nhiều event khác nhau. Số lượng event nhận được phụ thuộc vào lượng văn bản đang được tạo. Mỗi event chỉ chứa một phần nhỏ của toàn bộ tin nhắn đang được sinh ra. Ví dụ, event đầu tiên có thể chứa đoạn văn bản "You can", event tiếp theo là "host a", rồi đến "Postgres". Về lý thuyết, sẽ còn thêm các event khác sau đó để hoàn thiện đầy đủ nội dung câu trả lời. Khi nhận được từng event, chúng ta lấy phần văn bản được tạo này, gửi xuống trình duyệt, và trình duyệt hoặc ứng dụng di động sẽ hiển thị phần tin nhắn đó lên màn hình. Rồi chúng ta lặp lại quy trình này cho từng event tiếp theo.

**[02:42]** Như vậy, chúng ta lấy văn bản, gửi xuống trình duyệt và hiển thị lên màn hình. Dần dần, từng chunk sẽ được stream về để người dùng có thể bắt đầu đọc câu trả lời ngay lập tức, sớm nhất có thể. Bây giờ, tôi muốn dành nhiều thời gian để thảo luận về bản chất chính xác của các event này, vì đây thực sự là phần hơi phức tạp khi tìm hiểu cách `converse_stream` hoạt động. Nhưng trước hết, hãy viết một chút code để tự tay thử nghiệm `converse_stream` và hiểu rõ nó. Quay lại trong notebook, tôi lại có một danh sách messages ban đầu khởi tạo rỗng ở đây. Tôi đã thêm vào một tin nhắn với nội dung chỉ là: viết một câu mô tả về một cơ sở dữ liệu giả lập.

**[03:22]** Bây giờ tôi sẽ lấy phản hồi bằng cách gọi `client.converse_stream`. Tôi truyền vào danh sách các tin nhắn của mình, và tất nhiên vẫn cần truyền vào model ID. Hãy nhớ rằng tham số từ khóa cho model ID thực chất là `modelId` (với chữ Id viết hoa), còn biến model ID mà chúng ta đã khai báo trước đó là `model_id`. Hiện tại tôi sẽ chỉ in ra biến `response` thôi. Khi chạy cell này, bạn sẽ thấy chỉ mất khoảng một giây để nhận lại phản hồi ban đầu. Một lần nữa, đây chính là phản hồi ban đầu mà chúng ta đã thấy trong sơ đồ — chính là đối tượng này đây. Bên trong phản hồi ban đầu này thực chất chưa có bất kỳ văn bản được tạo nào. Thay vào đó, chúng ta có một key mới được thêm vào bên trong là `stream`.

**[04:03]** `stream` là một đối tượng event stream. Về bản chất, nó là một generator mà chúng ta có thể duyệt qua. Mỗi giá trị được generator này phát ra (yield) sẽ là một trong các đối tượng event khác nhau. Hãy cập nhật lại code một chút nhé. Tôi sẽ đổi thành `for event in response` — và nhớ rằng đối tượng đó nằm cụ thể tại key `stream` bên trong đối tượng `response`. Sau đó tôi sẽ in ra `event` đó và chạy lại cell này xem chúng ta nhận được gì. Lúc này, một luồng các event khác nhau bắt đầu được in ra. Dù hơi khó quan sát một chút, bạn có thể nhận thấy khi chạy cell, ban đầu bạn sẽ thấy một hoặc hai dòng đầu tiên được in ra trước, chẳng hạn như event đầu tiên.

**[04:48]** Và rồi bạn bắt đầu thấy các event tiếp theo lần lượt xuất hiện với một khoảng trễ nhỏ giữa mỗi lần. Hãy để tôi cho bạn xem một sơ đồ giúp bạn hiểu rõ tất cả những event này là gì. Một lần nữa, bất cứ khi nào chúng ta gửi request lên Bedrock, chúng ta sẽ nhận lại một chuỗi các event khác nhau này. Có nhiều loại event khác nhau được generator đó trả về, và chúng ta đều thấy chúng được in ra khi chạy cell vừa rồi. Chúng ta có thể thấy một event thuộc loại `messageStart`, tiếp theo là loại `contentBlockStart`, rồi `contentBlockDelta`, v.v. Nếu quay lại Jupyter, tôi sẽ thấy chúng ngay tại đây: đây là `messageStart`, và tiếp theo là một số `contentBlockDelta`.

**[05:25]** Và nếu cuộn xuống dưới, cuối cùng tôi sẽ nhận được một sự kiện message stop và một sự kiện metadata. Mỗi sự kiện khác nhau này đều mang một ý nghĩa riêng trong ngữ cảnh phản hồi của chúng ta. Hiện tại, sự kiện duy nhất mà chúng ta thực sự cần tập trung là content block delta. Mỗi sự kiện content block delta chứa một mẩu văn bản nhỏ do mô hình tạo ra. Đây chính là phần văn bản thực tế mà cuối cùng chúng ta sẽ muốn hiển thị cho người dùng hoặc sử dụng theo một cách nào đó. Vì vậy, nếu nhìn lại phần log ngay đây, tôi sẽ thấy bên trong mỗi content block delta có lồng một trường delta rồi đến trường text. Và đó chính là đoạn văn bản thực tế mà tôi quan tâm.

**[06:03]** Như vậy, cuối cùng tôi sẽ nhận được thông điệp được tạo ra ở đây là "the Xenonlin Q7 database is a revolutionary yet entirely...", vân vân, như bạn thấy đấy. Bạn sẽ luôn thấy các sự kiện khác nhau này được liệt kê theo đúng một thứ tự như nhau. Đầu tiên, chúng ta sẽ luôn thấy sự kiện message start. Sau đó là một loạt các sự kiện content block delta, tiếp theo là content block stop, message stop và metadata. Khi chúng ta bắt đầu tìm hiểu những tính năng nâng cao hơn của mô hình, đôi lúc bạn có thể thấy nhiều cặp content block start và stop. Nhưng hiện tại, khi chỉ tạo văn bản thuần túy, chúng ta chỉ nhận về một chuỗi các content block delta và một content block stop duy nhất.

**[06:43]** Thậm chí chúng ta còn không thực sự thấy sự kiện content block start, dù đúng là có sự kiện này. Nó có tồn tại, nhưng nếu chỉ tạo văn bản thì chúng ta sẽ không thấy nó xuất hiện. Sự kiện đó chỉ liên quan khi chúng ta bắt đầu chuyển sang phần tool use, nội dung mà chúng ta sẽ đề cập sau một chút. Vì vậy, nhắc lại là hiện tại, khi chỉ quan tâm đến văn bản, sự kiện duy nhất mà chúng ta thực sự chú ý là content block delta. Với điều đó trong đầu, hãy quay lại code và cập nhật vòng lặp for của chúng ta. Tôi muốn thu thập tất cả các sự kiện content block delta khác nhau. Mỗi khi nhận được một sự kiện như vậy, tôi sẽ thử in ra đoạn văn bản nằm bên trong nó. Đây là cách chúng ta sẽ làm: tôi sẽ cập nhật nội dung của vòng lặp for và viết là if content block delta in event.

**[07:24]** Tức là tôi chỉ đang kiểm tra xem chuỗi đó có xuất hiện trong dictionary event này hay không. Tiếp theo, tôi muốn lấy đoạn văn bản của chunk — tôi sẽ đặt tên biến là chunk — bằng cách truy cập vào event tại content block delta, rồi delta, rồi text. Sau đó, tôi sẽ chỉ in ra đúng phần chunk đó. Tuy nhiên, mỗi lần chúng ta in một chunk bằng hàm print của Python, nó sẽ tự động thêm một ký tự xuống dòng vào cuối câu lệnh print. Thành ra kết quả hiển thị như vậy sẽ hơi khó đọc một chút. Vì thế, tôi khuyên bạn nên thêm từ khóa end.
