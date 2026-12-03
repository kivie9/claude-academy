# 6.10 — Gọi tool chi tiết (Fine-grained tool calling)

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160
- **Bản tiếng Anh gốc:** [`10-fine-grained-tool-calling.en.md`](./10-fine-grained-tool-calling.en.md)

---

Khi kết hợp tool use với streaming trong Claude, bạn sẽ nhận được các cập nhật theo thời gian thực ngay khi AI đang tạo các tham số (arguments) cho tool. Điều này mang lại trải nghiệm người dùng phản hồi nhanh hơn, nhưng có một số chi tiết quan trọng bạn cần hiểu về cách tính năng này hoạt động ở phía sau.

## Streaming tool cơ bản

Khi bật streaming, Claude sẽ trả về nhiều loại event (sự kiện) khác nhau trong quá trình xử lý request của bạn. Bạn hẳn đã quen với những event như `ContentBlockDelta` khi tạo văn bản thông thường. Đối với tool use, bạn cũng cần xử lý thêm một loại event mới có tên là `InputJsonEvent`.

Mỗi `InputJsonEvent` chứa hai thuộc tính quan trọng:

- partial_json - Một đoạn (chunk) JSON đại diện cho một phần các tham số của tool

- snapshot - Chuỗi JSON tích lũy được ghép từ tất cả các chunk đã nhận cho đến thời điểm hiện tại

Dưới đây là cách bạn xử lý các event này trong pipeline streaming của mình:

```
for chunk in stream:
if chunk.type == "input_json":
# Process the partial JSON chunk
print(chunk.partial_json)
# Or use the complete snapshot so far
current_args = chunk.snapshot
```

## Cơ chế kiểm tra tính hợp lệ JSON

Đây là chỗ mọi thứ trở nên thú vị. Anthropic API không gửi ngay lập tức từng chunk cho bạn ngay khi Claude tạo ra nó. Thay vào đó, API sẽ đệm (buffer) các chunk lại và kiểm tra tính hợp lệ trước.

API sẽ đợi cho đến khi có đủ một cặp key-value hoàn chỉnh ở cấp cao nhất (top-level) rồi mới gửi dữ liệu đi. Ví dụ, nếu tool của bạn kỳ vọng cấu trúc sau:

```
{
"abstract": "This paper presents a novel...",
"meta": {
"word_count": 847,
"review": "This paper introduces QuanNet..."
}
}
```

API sẽ:

- Đợi cho đến khi toàn bộ giá trị của `abstract` được tạo xong

- Kiểm tra cặp key-value đó dựa trên schema của bạn

- Gửi toàn bộ các chunk đã đệm của `abstract` cùng một lúc

- Lặp lại quy trình tương tự cho đối tượng `meta`

Quy trình kiểm tra này lý giải tại sao bạn vẫn thấy có độ trễ rồi sau đó văn bản mới ùa về cùng lúc, ngay cả khi đã bật streaming. Các chunk đang bị giữ lại cho đến khi có một cặp key-value cấp cao nhất hoàn chỉnh và hợp lệ.

## Gọi tool chi tiết (Fine-Grained Tool Calling)

Nếu bạn cần streaming nhanh hơn và chi tiết hơn — chẳng hạn để hiển thị cập nhật ngay lập tức cho người dùng hoặc bắt đầu xử lý sớm các kết quả từng phần — bạn có thể bật fine-grained tool calling.

Fine-grained tool calling làm một việc chính: tắt bước kiểm tra tính hợp lệ JSON ở phía API. Điều này có nghĩa là:

- Bạn nhận được các chunk ngay khi Claude vừa tạo ra chúng

- Không còn độ trễ do đệm dữ liệu giữa các key cấp cao nhất

- Cơ chế streaming sát với kiểu truyền thống hơn

- Lưu ý quan trọng: Tính năng kiểm tra JSON đã bị tắt - code của bạn phải tự xử lý trường hợp JSON không hợp lệ

Bạn có thể bật tính năng này bằng cách thêm `fine_grained=True` vào lời gọi API của mình:

```
run_conversation(
messages,
tools=[save_article_schema],
fine_grained=True
)
```

Với fine-grained tool calling, bạn có thể nhận được giá trị `word_count` sớm hơn rất nhiều trong luồng stream mà không cần đợi toàn bộ đối tượng `meta` hoàn tất.

## Xử lý JSON không hợp lệ

Khi sử dụng fine-grained tool calling, Claude có thể tạo ra JSON không hợp lệ như `"word_count": undefined` thay vì một con số đúng chuẩn. Ứng dụng của bạn cần xử lý những trường hợp này một cách an toàn:

```
try:
parsed_args = json.loads(chunk.snapshot)
except json.JSONDecodeError:
# Handle invalid JSON appropriately
print("Received invalid JSON, continuing...")
```

Nếu không dùng fine-grained tool calling, bộ kiểm tra của API sẽ bắt lỗi này và có thể bọc các giá trị có vấn đề vào trong chuỗi (string), dẫn đến việc không khớp với schema mà bạn mong đợi.

## Khi nào nên dùng Fine-Grained Tool Calling

Hãy cân nhắc bật fine-grained tool calling khi:

- Bạn cần hiển thị cho người dùng tiến trình tạo tham số tool theo thời gian thực

- Bạn muốn bắt đầu xử lý các kết quả từng phần của tool càng sớm càng tốt

- Độ trễ do đệm dữ liệu ảnh hưởng tiêu cực đến trải nghiệm người dùng

- Bạn sẵn sàng tự triển khai cơ chế xử lý lỗi JSON chặt chẽ

Với hầu hết các ứng dụng, hành vi mặc định có kèm kiểm tra hợp lệ là hoàn toàn đủ dùng. Nhưng khi bạn cần độ phản hồi nhanh hơn nữa, fine-grained tool calling sẽ trao cho bạn quyền kiểm soát để nhận các chunk nhanh nhất có thể ngay khi Claude tạo ra chúng.

#### Tải xuống

- [003_tool_streaming.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160) *(tải từ trang bài học)*

- [003_tool_streaming_completed.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ cùng tìm hiểu cách kết hợp tool use với streaming. Chắc bạn vẫn nhớ trước đây chúng ta đã nói về việc streaming từ API. Streaming giúp chúng ta cho người dùng thấy rõ hơn những gì đang diễn ra trong ứng dụng. Vì vậy, bất cứ khi nào bật streaming và gửi một request đến Claude, chúng ta sẽ nhận được một phản hồi ban đầu, rồi sau đó là một chuỗi các event (sự kiện) khác nhau. Mỗi event sẽ chứa thêm một phần văn bản mà chúng ta có thể muốn hiển thị cho người dùng. Bạn có thể nhớ rằng có rất nhiều loại event khác nhau mà ứng dụng cần xử lý, và một loại rất phổ biến cần chú ý là Content Block Delta. Để sử dụng tool cùng với streaming, chúng ta sẽ cần xử lý thêm một loại event nữa, gọi là input JSON event. Giờ đây, khi bật streaming và dùng tool, Claude có thể trả về cho chúng ta loại event mới này. Đối tượng event này sẽ có hai thuộc tính quan trọng. Đầu tiên là partial JSON, chứa một đoạn JSON đại diện cho một phần tham số mà Claude muốn truyền vào tool của chúng ta.

**[01:03]** Chúng ta cũng sẽ nhận được một thuộc tính nữa gọi là snapshot, đây là tổng hợp tích lũy của tất cả các đoạn partial JSON đã nhận được cho đến thời điểm đó. Để bạn hình dung rõ hơn cách hoạt động, tôi đã chuẩn bị một notebook mới tên là 003 tool streaming, được đính kèm trong bài học này. Notebook này có chứa hàm run conversation đã được chỉnh sửa. Nó sẽ sử dụng một hàm mới tên là chat stream để mở luồng phản hồi từ Anthropic API. Sau đó, với mỗi chunk trong luồng stream đó, chúng ta sẽ xử lý tùy theo loại chunk nhận được. Trong trường hợp nhận được một input JSON chunk, tạm thời chúng ta sẽ chỉ in nó ra. Bây giờ tôi sẽ cuộn xuống phía dưới, nơi tôi đã chuẩn bị sẵn một prompt cùng với một tool mới có tên là save article schema.

**[01:44]** Tôi sẽ chạy notebook này để xem điều gì xảy ra. Rất nhanh chóng, chúng ta sẽ thấy từng chunk của phản hồi hiện lên, bao gồm cả các tham số cho tool call. Bạn sẽ để ý thấy notebook này cũng đang tạo một bài báo học thuật, chỉ khác một vài thuộc tính so với trước đây. Thực ra, về cơ bản thì tool streaming cũng chỉ có vậy thôi. Chúng ta chủ yếu chỉ cần đảm bảo rằng mình có xử lý thêm loại event mới đó. Tuy nhiên, có một khía cạnh khác của tool streaming mà tôi muốn chia sẻ với bạn, xoay quanh một tính năng rất đặc thù mà có thể bạn sẽ chẳng bao giờ cần dùng tới. Hãy để tôi tóm tắt nhanh qua để bạn tự quyết định xem có muốn tìm hiểu sâu về tính năng chuyên biệt này hay không. Nếu tôi chạy lại notebook này, bạn sẽ thấy có vẻ như chúng ta đang có cơ chế streaming. Văn bản đang xuất hiện theo từng chunk một.

**[02:30]** Nhưng riêng với các tham số của tool call, bạn sẽ để ý thấy chúng ta phải ngồi đợi vài giây. Rồi đột nhiên, một khối văn bản khổng lồ xuất hiện cùng lúc. Việc có độ trễ lớn như vậy rồi mới nhận được một đoạn văn bản dài có thể chẳng phải vấn đề gì với bạn. Tuy nhiên, biết đâu bạn đang phát triển một ứng dụng mà ở đó việc hiển thị các cập nhật nội dung thật chính xác cho người dùng càng sớm càng tốt lại rất quan trọng. Hoặc có thể bạn muốn nhận từng phần của một tool call càng nhanh càng tốt để bắt đầu xử lý công việc sớm nhất có thể. Vì vậy, trong phần còn lại của video này, tôi sẽ giúp bạn hiểu tại sao lại có độ trễ lớn rồi mới hiện ra một khối văn bản lớn như vậy. Và tôi cũng sẽ giới thiệu một tính năng trong Anthropic API giúp loại bỏ độ trễ đó. Nào, hãy bắt đầu thôi. Đầu tiên, tôi muốn làm rõ về tool mà tôi đã thêm vào notebook này.

**[03:18]** Tôi đã điều chỉnh nhẹ tool tạo bài báo học thuật mà chúng ta dùng trước đó. Chúng ta vẫn tạo một bài báo, nhưng lần này cấu trúc đầu vào (input) có đôi chút khác biệt. Tôi có để một ví dụ về đầu vào mong đợi ở góc dưới bên trái. Theo đó, chúng ta kỳ vọng nhận được một key là abstract — đóng vai trò như bản tóm tắt của bài nghiên cứu — và một đối tượng meta. Đối tượng meta này sẽ có word count và review, trong đó review về mặt lý thuyết có thể là một bài đánh giá khá dài về bài báo vừa được tạo. Bây giờ, từ ví dụ đầu vào ngay tại đây, có một điểm tôi muốn xem xét nhanh và nhấn mạnh cho bạn thấy. Trong đối tượng lớn mà chúng ta nhận được, có hai key ở cấp cao nhất (top-level keys) — tức là các key nằm ở lớp ngoài cùng của toàn bộ đối tượng lớn đó: một là abstract và hai là meta. Đó là lý do chúng ta gọi chúng là các top-level keys.

**[04:04]** meta sẽ trỏ đến một object chứa thêm một số cặp key-value bên trong, nhưng nhắc lại một lần nữa, hai top-level key vẫn là abstract và meta. Bạn hãy tạm ghi nhớ điều này nhé. Bây giờ, tôi muốn giúp bạn hiểu những gì diễn ra bên dưới Anthropic API mỗi khi chúng ta tạo các tham số cho một tool call ở chế độ streaming. Cách hoạt động của nó không hoàn toàn như bạn vẫn tưởng đâu. Trong sơ đồ ở góc trên bên trái này, lệnh gọi của chúng ta đang được gửi tới Anthropic API. Khi nhận được request, Claude sẽ bắt đầu tạo dữ liệu JSON làm đầu vào cho tool call. Dữ liệu JSON này không được tạo ra cùng một lúc mà được sinh ra từng chunk một. Lúc này, một điều khá bất ngờ xảy ra: Anthropic API không lấy từng chunk đó để gửi ngay lập tức về server của chúng ta, mà sẽ giữ chúng lại một lúc.

**[04:53]** Lý do API giữ lại các chunk này là vì đôi khi Claude có thể tạo ra JSON không hợp lệ. Do đó, thay vì gửi ngay từng chunk cho chúng ta, API sẽ thực hiện một bước kiểm tra (validation) để đảm bảo dữ liệu gửi về là JSON hợp lệ. Hãy để tôi minh họa cách bước kiểm tra này hoạt động. Trước hết, nhắc lại là chúng ta có hai top-level key cho tool call này: abstract và meta. API sẽ không đợi toàn bộ object được tạo xong rồi mới kiểm tra, mà chỉ đợi một cặp key-value ở top-level được tạo xong là đủ. Cụ thể với key abstract, Anthropic API sẽ đợi cho đến khi thấy dấu ngoặc kép đóng của chuỗi giá trị abstract. Ngay khi nhìn thấy dấu ngoặc kép đóng ở tận cùng bên phải tại chunk thứ tư, API biết rằng đã có ít nhất một cặp key-value được tạo xong — trong trường hợp này là cặp key-value abstract. Sau đó, API sẽ tiến hành kiểm tra riêng lẻ chính cặp key-value đó.

**[05:49]** Nó sẽ đối chiếu cặp này với JSON schema mà chúng ta đã cung cấp để đảm bảo JSON được tạo ra là hợp lệ. Nếu hợp lệ, từng chunk gốc đã được tạo sẽ được gửi về server của chúng ta. Lưu ý rằng chúng ta vẫn nhận về từng chunk riêng lẻ chứ không phải cả cặp key-value gộp thành một chunk duy nhất. Nếu bạn log ra toàn bộ các chunk nhận được trong notebook, bạn sẽ thấy thực tế chúng ta nhận rất nhiều chunk riêng lẻ khác nhau. Chỉ là tất cả chúng tình cờ đến server gần như cùng một lúc, bởi vì các chunk đã được lưu đệm (buffer) trên API để đi qua bước kiểm tra này. Tiếp theo, quá trình sinh dữ liệu sẽ tiếp tục với top-level key meta. Một lần nữa, API sẽ đợi cho đến khi toàn bộ cặp key-value ở top-level của meta được tạo xong, rồi kiểm tra nó và gửi từng chunk riêng lẻ về server của chúng ta. Đó chính là lý do dù đã bật streaming, chúng ta vẫn gặp những khoảng khựng khá lớn khi các chunk bị giữ lại ở bộ đệm trên API, rồi đột nhiên thấy một loạt chunk hoặc cả một đoạn text lớn xuất hiện ồ ạt cùng một lúc.

**[06:50]** Một lần nữa, hành vi này có thể hoàn toàn ổn với bạn — có thể bạn không bận tâm đến bước lưu đệm và kiểm tra đó. Nhưng nếu bạn đang xây dựng một UI muốn hiển thị cập nhật cho người dùng càng sớm càng tốt, hoặc muốn xử lý một phần tool càng nhanh càng tốt, thì khoảng khựng lớn như vậy có thể sẽ hơi khó chịu. Nếu đúng như vậy, tôi có tin vui cho bạn đây: API có một tính năng gọi là Fine-Grained Tool Calling. Về cốt lõi, Fine-Grained Tool Calling chỉ làm đúng một việc: tắt bước kiểm tra JSON. Khi bạn bật fine-grained tool calling, API sẽ đợi Claude tạo ra một vài chunk, gộp chúng lại rồi gửi xuống server của bạn. Nhờ tính năng này, bạn sẽ thấy đầu ra streaming theo kiểu truyền thống hơn khi tạo đầu vào cho tool. Tôi muốn nhấn mạnh lại rằng với fine-grained tool calling, bước kiểm tra JSON trên API sẽ bị tắt. Vì vậy, code chạy trên server của bạn cần mặc định rằng mình có thể nhận phải JSON không hợp lệ và phải triển khai cơ chế xử lý lỗi phù hợp. Notebook mà chúng ta đang làm việc đã được thiết lập sẵn cho fine-grained tool calling.

**[07:52]** Hãy xem điều gì xảy ra với response khi chúng ta bật tính năng này lên. Tôi sẽ cuộn xuống lệnh gọi run conversation ngay đây và thêm tùy chọn fine-grained tool như thế này. Bây giờ tôi sẽ chạy nó. Và bạn sẽ thấy khi chạy đến phần tool call, chúng ta nhận được trải nghiệm streaming đúng kiểu truyền thống hơn nhiều — từng chunk một chỉ gồm một lượng nhỏ text mỗi lần. Một lần nữa, điều này giúp chúng ta xử lý một phần của tool call nhanh hơn rất nhiều. Chẳng hạn, giả sử giá trị word count ngay tại đây rất quan trọng với chúng ta. Nếu không có fine-grained tool calling, chúng ta sẽ phải đợi toàn bộ phần text này được tạo xong thì mới tiếp cận được giá trị word count. Nhưng khi chạy lại với fine-grained tool calling, chúng ta có thể lấy được giá trị word count nhanh hơn hẳn mà không cần chờ toàn bộ phần text phía sau được sinh ra. Lúc này, có thể bạn sẽ tò mò: chuyện gì thực sự xảy ra nếu JSON được tạo ra bị lỗi? Tôi đã chuẩn bị sẵn một prompt gần như chắc chắn sẽ khiến mô hình tạo ra JSON không hợp lệ. Tôi sẽ dán nhanh nó vào đây. Và

**[08:56]** sau đó tôi cũng sẽ thêm một tham số bổ sung vào hàm run conversation để đảm bảo mô hình thực sự tạo ra đoạn JSON không hợp lệ đó. Tham số thêm vào đây chỉ đơn giản là ép buộc tool call — tôi đang buộc mô hình luôn gọi tool save article mà chúng ta đã thiết lập. Bây giờ tôi sẽ chạy đoạn code này. Bạn sẽ thấy ban đầu mọi thứ diễn ra bình thường, nhưng rất nhanh sau đó chúng ta sẽ gặp lỗi. Lý do gây ra lỗi — cũng chính là mục đích thực sự của prompt này — liên quan đến giá trị word count mà chúng ta vừa thấy. Theo đúng định nghĩa, word count phải là một số, nhưng prompt này sẽ ép giá trị của word count thành undefined. Lưu ý rằng undefined không phải là một giá trị hợp lệ trong JSON; giá trị tương đương trong JSON phải là null. Vì vậy, nếu nhận được giá trị undefined trong JSON, đó sẽ là JSON không hợp lệ và sẽ gây ra lỗi parse. Và đó chính xác là những gì chúng ta thấy ở bên dưới: nếu cuộn xuống thêm một chút, chúng ta sẽ thấy lỗi báo rằng có JSON không hợp lệ, cụ thể là vì chúng ta nhận được word count là undefined. Có lẽ bạn cũng hơi tò mò xem chuyện gì sẽ xảy ra trong tình huống này nếu chúng ta không dùng fine-grained tool calling.

**[09:58]** Nếu tôi comment phần đó lại và chạy lại một lần nữa, bước kiểm tra lúc này sẽ được thực hiện. Hãy xem cách API xử lý trường hợp này. Cuối cùng, API vẫn đưa phần meta vào, nhưng thay vì là một object thực sự, nó sẽ bọc toàn bộ nội dung đó vào trong một string. Như vậy về mặt kỹ thuật, response lúc này không còn tuân theo đúng đặc tả JSON schema nữa — schema mà chúng ta cung cấp quy định meta phải là một object gồm word count kiểu số và review kiểu chuỗi, nhưng giờ đây meta lại trở thành một string thay vì object. Được rồi, hãy cùng tổng kết lại. Một lần nữa, bản thân tool streaming không quá phức tạp; chúng ta có thể dễ dàng tích hợp nó vào bất kỳ pipeline streaming nào mà bạn đã xây dựng sẵn. Với tool streaming mặc định, nếu bạn đang tạo một cặp key-value ở top-level có kích thước lớn, quá trình sinh dữ liệu sẽ bị trễ vì API cần thực hiện bước kiểm tra. Nếu điều đó là vấn đề lớn đối với bạn, bạn luôn có thể bật fine-grained tool streaming để có trải nghiệm streaming truyền thống hơn, nhưng đổi lại bạn sẽ phải đánh đổi bước kiểm tra hợp lệ đó.
