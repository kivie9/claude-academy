# 6.10 — Fine grained tool calling
**Tiêu đề (VI):** Gọi tool chi tiết (Fine-grained tool calling)
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160
- **Bản tiếng Anh nguyên gốc:** [`10-fine-grained-tool-calling.en.md`](./10-fine-grained-tool-calling.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you combine tool use with streaming in Claude, you get real-time updates as the AI generates tool arguments. This creates a more responsive user experience, but there are some important details to understand about how it works behind the scenes.

**VI:** Khi kết hợp tool use với streaming trong Claude, bạn sẽ nhận được các cập nhật theo thời gian thực ngay khi AI đang tạo các tham số (arguments) cho tool. Điều này mang lại trải nghiệm người dùng phản hồi nhanh hơn, nhưng có một số chi tiết quan trọng bạn cần hiểu về cách tính năng này hoạt động ở phía sau.

## Basic Tool Streaming
## Streaming tool cơ bản

> **EN:**
> With streaming enabled, Claude sends back different types of events as it processes your request. You're already familiar with events like `ContentBlockDelta` for regular text generation. For tool use, you'll also need to handle a new event type called `InputJsonEvent`.

**VI:** Khi bật streaming, Claude sẽ trả về nhiều loại event (sự kiện) khác nhau trong quá trình xử lý request của bạn. Bạn hẳn đã quen với những event như `ContentBlockDelta` khi tạo văn bản thông thường. Đối với tool use, bạn cũng cần xử lý thêm một loại event mới có tên là `InputJsonEvent`.

> **EN:**
> Each `InputJsonEvent` contains two key properties:

**VI:** Mỗi `InputJsonEvent` chứa hai thuộc tính quan trọng:

> **EN:**
> - partial_json - A chunk of JSON representing part of the tool arguments

**VI:** - partial_json - Một đoạn (chunk) JSON đại diện cho một phần các tham số của tool

> **EN:**
> - snapshot - The cumulative JSON built up from all chunks received so far

**VI:** - snapshot - Chuỗi JSON tích lũy được ghép từ tất cả các chunk đã nhận cho đến thời điểm hiện tại

> **EN:**
> Here's how you handle these events in your streaming pipeline:

**VI:** Dưới đây là cách bạn xử lý các event này trong pipeline streaming của mình:

```
for chunk in stream:
if chunk.type == "input_json":
# Process the partial JSON chunk
print(chunk.partial_json)
# Or use the complete snapshot so far
current_args = chunk.snapshot
```

## How JSON Validation Works
## Cơ chế kiểm tra tính hợp lệ JSON

> **EN:**
> Here's where things get interesting. The Anthropic API doesn't immediately send you every chunk as Claude generates it. Instead, it buffers chunks and validates them first.

**VI:** Đây là chỗ mọi thứ trở nên thú vị. Anthropic API không gửi ngay lập tức từng chunk cho bạn ngay khi Claude tạo ra nó. Thay vào đó, API sẽ đệm (buffer) các chunk lại và kiểm tra tính hợp lệ trước.

> **EN:**
> The API waits for complete top-level key-value pairs before sending anything. For example, if your tool expects this structure:

**VI:** API sẽ đợi cho đến khi có đủ một cặp key-value hoàn chỉnh ở cấp cao nhất (top-level) rồi mới gửi dữ liệu đi. Ví dụ, nếu tool của bạn kỳ vọng cấu trúc sau:

```
{
"abstract": "This paper presents a novel...",
"meta": {
"word_count": 847,
"review": "This paper introduces QuanNet..."
}
}
```

> **EN:**
> The API will:

**VI:** API sẽ:

> **EN:**
> - Wait until the entire `abstract` value is complete

**VI:** - Đợi cho đến khi toàn bộ giá trị của `abstract` được tạo xong

> **EN:**
> - Validate that key-value pair against your schema

**VI:** - Kiểm tra cặp key-value đó dựa trên schema của bạn

> **EN:**
> - Send all the buffered chunks for `abstract` at once

**VI:** - Gửi toàn bộ các chunk đã đệm của `abstract` cùng một lúc

> **EN:**
> - Repeat the process for the `meta` object

**VI:** - Lặp lại quy trình tương tự cho đối tượng `meta`

> **EN:**
> This validation process explains why you see delays followed by bursts of text, even with streaming enabled. The chunks are being held back until a complete, valid top-level key-value pair is ready.

**VI:** Quy trình kiểm tra này lý giải tại sao bạn vẫn thấy có độ trễ rồi sau đó văn bản mới ùa về cùng lúc, ngay cả khi đã bật streaming. Các chunk đang bị giữ lại cho đến khi có một cặp key-value cấp cao nhất hoàn chỉnh và hợp lệ.

## Fine-Grained Tool Calling
## Gọi tool chi tiết (Fine-Grained Tool Calling)

> **EN:**
> If you need faster, more granular streaming - perhaps to show users immediate updates or start processing partial results quickly - you can enable fine-grained tool calling.

**VI:** Nếu bạn cần streaming nhanh hơn và chi tiết hơn — chẳng hạn để hiển thị cập nhật ngay lập tức cho người dùng hoặc bắt đầu xử lý sớm các kết quả từng phần — bạn có thể bật fine-grained tool calling.

> **EN:**
> Fine-grained tool calling does one main thing: it disables JSON validation on the API side. This means:

**VI:** Fine-grained tool calling làm một việc chính: tắt bước kiểm tra tính hợp lệ JSON ở phía API. Điều này có nghĩa là:

> **EN:**
> - You get chunks as soon as Claude generates them

**VI:** - Bạn nhận được các chunk ngay khi Claude vừa tạo ra chúng

> **EN:**
> - No buffering delays between top-level keys

**VI:** - Không còn độ trễ do đệm dữ liệu giữa các key cấp cao nhất

> **EN:**
> - More traditional streaming behavior

**VI:** - Cơ chế streaming sát với kiểu truyền thống hơn

> **EN:**
> - Critical: JSON validation is disabled - your code must handle invalid JSON

**VI:** - Lưu ý quan trọng: Tính năng kiểm tra JSON đã bị tắt - code của bạn phải tự xử lý trường hợp JSON không hợp lệ

> **EN:**
> Enable it by adding `fine_grained=True` to your API call:

**VI:** Bạn có thể bật tính năng này bằng cách thêm `fine_grained=True` vào lời gọi API của mình:

```
run_conversation(
messages,
tools=[save_article_schema],
fine_grained=True
)
```

> **EN:**
> With fine-grained tool calling, you might receive a `word_count` value much earlier in the stream, without waiting for the entire `meta` object to be completed.

**VI:** Với fine-grained tool calling, bạn có thể nhận được giá trị `word_count` sớm hơn rất nhiều trong luồng stream mà không cần đợi toàn bộ đối tượng `meta` hoàn tất.

## Handling Invalid JSON
## Xử lý JSON không hợp lệ

> **EN:**
> When using fine-grained tool calling, Claude might generate invalid JSON like `"word_count": undefined` instead of a proper number. Your application needs to handle these cases gracefully:

**VI:** Khi sử dụng fine-grained tool calling, Claude có thể tạo ra JSON không hợp lệ như `"word_count": undefined` thay vì một con số đúng chuẩn. Ứng dụng của bạn cần xử lý những trường hợp này một cách an toàn:

```
try:
parsed_args = json.loads(chunk.snapshot)
except json.JSONDecodeError:
# Handle invalid JSON appropriately
print("Received invalid JSON, continuing...")
```

> **EN:**
> Without fine-grained tool calling, the API's validation would catch this error and potentially wrap problematic values in strings, which might not match your expected schema.

**VI:** Nếu không dùng fine-grained tool calling, bộ kiểm tra của API sẽ bắt lỗi này và có thể bọc các giá trị có vấn đề vào trong chuỗi (string), dẫn đến việc không khớp với schema mà bạn mong đợi.

## When to Use Fine-Grained Tool Calling
## Khi nào nên dùng Fine-Grained Tool Calling

> **EN:**
> Consider enabling fine-grained tool calling when:

**VI:** Hãy cân nhắc bật fine-grained tool calling khi:

> **EN:**
> - You need to show users real-time progress on tool argument generation

**VI:** - Bạn cần hiển thị cho người dùng tiến trình tạo tham số tool theo thời gian thực

> **EN:**
> - You want to start processing partial tool results as quickly as possible

**VI:** - Bạn muốn bắt đầu xử lý các kết quả từng phần của tool càng sớm càng tốt

> **EN:**
> - The buffering delays negatively impact your user experience

**VI:** - Độ trễ do đệm dữ liệu ảnh hưởng tiêu cực đến trải nghiệm người dùng

> **EN:**
> - You're comfortable implementing robust JSON error handling

**VI:** - Bạn sẵn sàng tự triển khai cơ chế xử lý lỗi JSON chặt chẽ

> **EN:**
> For most applications, the default behavior with validation is perfectly adequate. But when you need that extra responsiveness, fine-grained tool calling gives you the control to get chunks as fast as Claude can generate them.

**VI:** Với hầu hết các ứng dụng, hành vi mặc định có kèm kiểm tra hợp lệ là hoàn toàn đủ dùng. Nhưng khi bạn cần độ phản hồi nhanh hơn nữa, fine-grained tool calling sẽ trao cho bạn quyền kiểm soát để nhận các chunk nhanh nhất có thể ngay khi Claude tạo ra chúng.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_tool_streaming.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160) *(tải từ trang bài học)*

**VI:** - [003_tool_streaming.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160) *(tải từ trang bài học)*

> **EN:**
> - [003_tool_streaming_completed.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160) *(tải từ trang bài học)*

**VI:** - [003_tool_streaming_completed.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/313160) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to take a look at combining together tool use with streaming. You'll recall that we discussed streaming from the API earlier. Streaming allows us to give users a better idea of what's going on in our app. So whenever we have streaming enabled and we make a request off to Claude, we're going to get back some initial response, and then we'll receive a series of different events. And each event will have some additional piece of text that we might want to display to the user. You might recall that there are many different types of events that we might need to handle inside of our application, and a very common one that we need to be on the lookout for is Content Block Delta. To make use of tools with streaming, we're going to add in an additional type of event that we need to handle. And it's called the input JSON event. So now, if we turn on streaming and try to make use of tools, Claude might send back a new type of event to us called the input JSON event. This object is going to have two important properties on it. First, there's going to be a partial JSON, which is going to be a piece of JSON that represents a part of an argument that Claude wants to send into our tool.

**VI [00:00]:** Trong video này, chúng ta sẽ cùng tìm hiểu cách kết hợp tool use với streaming. Chắc bạn vẫn nhớ trước đây chúng ta đã nói về việc streaming từ API. Streaming giúp chúng ta cho người dùng thấy rõ hơn những gì đang diễn ra trong ứng dụng. Vì vậy, bất cứ khi nào bật streaming và gửi một request đến Claude, chúng ta sẽ nhận được một phản hồi ban đầu, rồi sau đó là một chuỗi các event (sự kiện) khác nhau. Mỗi event sẽ chứa thêm một phần văn bản mà chúng ta có thể muốn hiển thị cho người dùng. Bạn có thể nhớ rằng có rất nhiều loại event khác nhau mà ứng dụng cần xử lý, và một loại rất phổ biến cần chú ý là Content Block Delta. Để sử dụng tool cùng với streaming, chúng ta sẽ cần xử lý thêm một loại event nữa, gọi là input JSON event. Giờ đây, khi bật streaming và dùng tool, Claude có thể trả về cho chúng ta loại event mới này. Đối tượng event này sẽ có hai thuộc tính quan trọng. Đầu tiên là partial JSON, chứa một đoạn JSON đại diện cho một phần tham số mà Claude muốn truyền vào tool của chúng ta.

> **EN [01:03]:** We're also going to get something called a snapshot, which is a cumulative sum of all the different partial JSON pieces that we have received so far. To give you a better idea of how this works, I put together a new notebook called 003 tool streaming. It's attached to this lecture. This notebook contains a modified run conversation function. It's going to use a new function called chat stream to open up a response stream from the Anthropic API. Then for every chunk in that stream, we're going to process each one depending upon the type of chunk it is. In the case of receiving an input JSON chunk, all we're going to do right now is print it out. So I'm going to go down to the bottom where I've already put together a prompt along with a new tool called save article schema.

**VI [01:03]:** Chúng ta cũng sẽ nhận được một thuộc tính nữa gọi là snapshot, đây là tổng hợp tích lũy của tất cả các đoạn partial JSON đã nhận được cho đến thời điểm đó. Để bạn hình dung rõ hơn cách hoạt động, tôi đã chuẩn bị một notebook mới tên là 003 tool streaming, được đính kèm trong bài học này. Notebook này có chứa hàm run conversation đã được chỉnh sửa. Nó sẽ sử dụng một hàm mới tên là chat stream để mở luồng phản hồi từ Anthropic API. Sau đó, với mỗi chunk trong luồng stream đó, chúng ta sẽ xử lý tùy theo loại chunk nhận được. Trong trường hợp nhận được một input JSON chunk, tạm thời chúng ta sẽ chỉ in nó ra. Bây giờ tôi sẽ cuộn xuống phía dưới, nơi tôi đã chuẩn bị sẵn một prompt cùng với một tool mới có tên là save article schema.

> **EN [01:44]:** I'm going to run this notebook and let's just see what happens. Pretty quickly, we'll see each chunk of the response come in, including the arguments for the tool call. You'll notice that this notebook is also generating a scholarly article, just with a few different properties compared to what we had previously. Now, to be honest, there isn't really a lot more to tool streaming beyond this. We really just need to make sure that we handle that additional type of event. Having said that, there is one other aspect of tool streaming that I would like to tell you about, but it's around a very, very particular feature that you might not ever need to make use of. So let me give you a very quick overview, and then you can decide if you want to hear about this very specialized feature or not. If I rerun this notebook, you might notice that it appears that we are getting streaming behavior. Text is appearing chunk by chunk.

**VI [01:44]:** Tôi sẽ chạy notebook này để xem điều gì xảy ra. Rất nhanh chóng, chúng ta sẽ thấy từng chunk của phản hồi hiện lên, bao gồm cả các tham số cho tool call. Bạn sẽ để ý thấy notebook này cũng đang tạo một bài báo học thuật, chỉ khác một vài thuộc tính so với trước đây. Thực ra, về cơ bản thì tool streaming cũng chỉ có vậy thôi. Chúng ta chủ yếu chỉ cần đảm bảo rằng mình có xử lý thêm loại event mới đó. Tuy nhiên, có một khía cạnh khác của tool streaming mà tôi muốn chia sẻ với bạn, xoay quanh một tính năng rất đặc thù mà có thể bạn sẽ chẳng bao giờ cần dùng tới. Hãy để tôi tóm tắt nhanh qua để bạn tự quyết định xem có muốn tìm hiểu sâu về tính năng chuyên biệt này hay không. Nếu tôi chạy lại notebook này, bạn sẽ thấy có vẻ như chúng ta đang có cơ chế streaming. Văn bản đang xuất hiện theo từng chunk một.

> **EN [02:30]:** But for our tool call arguments in particular, you'll notice that we have to sit around and wait for a few seconds. And then all of a sudden, a giant chunk of text appears. The fact that there's this really big delay and then we get a giant chunk of text might not be a big deal to you at all. However, you might be working on an application where it's really important to show very precise content updates to your users as soon as possible. Or perhaps you want to receive portions of a tool call as quickly as possible so you can start doing some processing work as fast as you possibly can. So in the remainder of this video, I'm going to help you understand why there is that big delay and then a giant chunk of text appears. And I'm going to show you a feature in the Anthropic API to get rid of that delay. So let's get to it. The first thing I would like to do is clarify the tool that I have added into this notebook.

**VI [02:30]:** Nhưng riêng với các tham số của tool call, bạn sẽ để ý thấy chúng ta phải ngồi đợi vài giây. Rồi đột nhiên, một khối văn bản khổng lồ xuất hiện cùng lúc. Việc có độ trễ lớn như vậy rồi mới nhận được một đoạn văn bản dài có thể chẳng phải vấn đề gì với bạn. Tuy nhiên, biết đâu bạn đang phát triển một ứng dụng mà ở đó việc hiển thị các cập nhật nội dung thật chính xác cho người dùng càng sớm càng tốt lại rất quan trọng. Hoặc có thể bạn muốn nhận từng phần của một tool call càng nhanh càng tốt để bắt đầu xử lý công việc sớm nhất có thể. Vì vậy, trong phần còn lại của video này, tôi sẽ giúp bạn hiểu tại sao lại có độ trễ lớn rồi mới hiện ra một khối văn bản lớn như vậy. Và tôi cũng sẽ giới thiệu một tính năng trong Anthropic API giúp loại bỏ độ trễ đó. Nào, hãy bắt đầu thôi. Đầu tiên, tôi muốn làm rõ về tool mà tôi đã thêm vào notebook này.

> **EN [03:18]:** So I've slightly adjusted the tool that we had previously that was generating a scholarly article. We're still generating an article, but now it has a slightly different input structure to it. I've got an example of the expected input on the bottom left hand side. So we expect to receive a key of abstract that's kind of like a summary of a scholarly paper and a meta object. And the meta object is going to have a word count and a review. And the review in the theories can be some long review of the particular paper that's been generated. Now, out of this example input right here, there's something that I really just want to examine really quickly or just kind of point out. In this big object that we get, we're going to have two top level keys. In other words, the top level keys inside the entire big object. There's abstract and there's meta. So we would refer to those as top level keys.

**VI [03:18]:** Tôi đã điều chỉnh nhẹ tool tạo bài báo học thuật mà chúng ta dùng trước đó. Chúng ta vẫn tạo một bài báo, nhưng lần này cấu trúc đầu vào (input) có đôi chút khác biệt. Tôi có để một ví dụ về đầu vào mong đợi ở góc dưới bên trái. Theo đó, chúng ta kỳ vọng nhận được một key là abstract — đóng vai trò như bản tóm tắt của bài nghiên cứu — và một đối tượng meta. Đối tượng meta này sẽ có word count và review, trong đó review về mặt lý thuyết có thể là một bài đánh giá khá dài về bài báo vừa được tạo. Bây giờ, từ ví dụ đầu vào ngay tại đây, có một điểm tôi muốn xem xét nhanh và nhấn mạnh cho bạn thấy. Trong đối tượng lớn mà chúng ta nhận được, có hai key ở cấp cao nhất (top-level keys) — tức là các key nằm ở lớp ngoài cùng của toàn bộ đối tượng lớn đó: một là abstract và hai là meta. Đó là lý do chúng ta gọi chúng là các top-level keys.

> **EN [04:04]:** Meta is going to point to an object that has some additional key value pairs inside of it, but again, the top level keys are abstract and meta. So just keep then your head for a little bit. So now I want to help you understand what goes on behind the scenes inside the Anthropic API whenever we generate some arguments for a tool call in streaming mode. So it doesn't quite behave as you might expect. In this diagram on the top left-hand side, I've got our call being sent off to the Anthropic API. Once it receives our request, Claude will start to generate some JSON, which will be the input to our tool call. The JSON isn't generated all at once. Instead, it is created chunk by chunk. Now, something kind of surprising happens at this point. The Anthropic API doesn't immediately take these chunks and send them right back to our server immediately. Instead, it's going to hang on to them for a little bit of time.

**VI [04:04]:** meta sẽ trỏ đến một object chứa thêm một số cặp key-value bên trong, nhưng nhắc lại một lần nữa, hai top-level key vẫn là abstract và meta. Bạn hãy tạm ghi nhớ điều này nhé. Bây giờ, tôi muốn giúp bạn hiểu những gì diễn ra bên dưới Anthropic API mỗi khi chúng ta tạo các tham số cho một tool call ở chế độ streaming. Cách hoạt động của nó không hoàn toàn như bạn vẫn tưởng đâu. Trong sơ đồ ở góc trên bên trái này, lệnh gọi của chúng ta đang được gửi tới Anthropic API. Khi nhận được request, Claude sẽ bắt đầu tạo dữ liệu JSON làm đầu vào cho tool call. Dữ liệu JSON này không được tạo ra cùng một lúc mà được sinh ra từng chunk một. Lúc này, một điều khá bất ngờ xảy ra: Anthropic API không lấy từng chunk đó để gửi ngay lập tức về server của chúng ta, mà sẽ giữ chúng lại một lúc.

> **EN [04:53]:** The reason for hanging onto these chunks is that Claude can sometimes generate invalid JSON. So rather than immediately sending each chunk to us, the API is going to attempt to do a validation step, where it makes sure that it is sending us valid JSON. Let me show you how the validation step works. First, as a reminder, we have two top-level keys for our tool call, abstract and meta. So the API isn't going to wait for the entire object to be generated to do the validation. Instead, it will wait for a single top-level key value pair to be generated. So in the case of the abstract key, the Anthropic API will wait until it sees a closing quote for the abstract value string. As soon as it sees that closing quote on the very far right-hand side on chunk number four, then the API knows that it has at least one key value pair generated. In this case, the abstract key value pair. The API will then attempt to validate just that key value pair in isolation.

**VI [04:53]:** Lý do API giữ lại các chunk này là vì đôi khi Claude có thể tạo ra JSON không hợp lệ. Do đó, thay vì gửi ngay từng chunk cho chúng ta, API sẽ thực hiện một bước kiểm tra (validation) để đảm bảo dữ liệu gửi về là JSON hợp lệ. Hãy để tôi minh họa cách bước kiểm tra này hoạt động. Trước hết, nhắc lại là chúng ta có hai top-level key cho tool call này: abstract và meta. API sẽ không đợi toàn bộ object được tạo xong rồi mới kiểm tra, mà chỉ đợi một cặp key-value ở top-level được tạo xong là đủ. Cụ thể với key abstract, Anthropic API sẽ đợi cho đến khi thấy dấu ngoặc kép đóng của chuỗi giá trị abstract. Ngay khi nhìn thấy dấu ngoặc kép đóng ở tận cùng bên phải tại chunk thứ tư, API biết rằng đã có ít nhất một cặp key-value được tạo xong — trong trường hợp này là cặp key-value abstract. Sau đó, API sẽ tiến hành kiểm tra riêng lẻ chính cặp key-value đó.

> **EN [05:49]:** It's going to compare it against the JSON schema that we provided and make sure that valid JSON has been produced. If it is valid, then each of the original chunks that were produced will be sent back down to our server. Note that we do get each individual chunk, not the entire key value pair as one single chunk. If you're to log out all the different chunks that we receive inside of our notebook, you will see that we do in fact receive a ton of different individual chunks. They just all happen to arrive at our server at just about the same time, because the chunks have been buffered on the API so that it can go through this validation step. Then this generation process is going to continue with the meta top level key. So once again, the API will wait until the entire meta top level key value pair is generated. It's then going to validate it and then send us each of the individual chunks back down to our server. So this is why, even with streaming enabled, we end up getting these really big pauses as the chunks are buffered on the API. And then all of a sudden, we see a big group of chunks appear or big chunk of text appear all at once, all of a sudden.

**VI [05:49]:** Nó sẽ đối chiếu cặp này với JSON schema mà chúng ta đã cung cấp để đảm bảo JSON được tạo ra là hợp lệ. Nếu hợp lệ, từng chunk gốc đã được tạo sẽ được gửi về server của chúng ta. Lưu ý rằng chúng ta vẫn nhận về từng chunk riêng lẻ chứ không phải cả cặp key-value gộp thành một chunk duy nhất. Nếu bạn log ra toàn bộ các chunk nhận được trong notebook, bạn sẽ thấy thực tế chúng ta nhận rất nhiều chunk riêng lẻ khác nhau. Chỉ là tất cả chúng tình cờ đến server gần như cùng một lúc, bởi vì các chunk đã được lưu đệm (buffer) trên API để đi qua bước kiểm tra này. Tiếp theo, quá trình sinh dữ liệu sẽ tiếp tục với top-level key meta. Một lần nữa, API sẽ đợi cho đến khi toàn bộ cặp key-value ở top-level của meta được tạo xong, rồi kiểm tra nó và gửi từng chunk riêng lẻ về server của chúng ta. Đó chính là lý do dù đã bật streaming, chúng ta vẫn gặp những khoảng khựng khá lớn khi các chunk bị giữ lại ở bộ đệm trên API, rồi đột nhiên thấy một loạt chunk hoặc cả một đoạn text lớn xuất hiện ồ ạt cùng một lúc.

> **EN [06:50]:** Now, again, this behavior might be okay for you. You might not mind this buffering and validation step. But if you are building a UI where you want to show users updates as soon as possible, or if you want to do some tool processing as soon as possible, then this big pause might be a little irritating. Now, if that's the case, I do have good news. There is a feature in the API called Fine-Grained Tool Calling. At its core, Fine-Grained Tool Calling does really just one thing. It disables the JSON validation step. So if you enable fine-grained tool calling, the API will wait for Claude to generate a couple of chunk chunks. It's going to join them together and then send that big chunk down to your server. So this feature, you will see a more traditional streaming output when generating tool inputs. I do want to repeat with fine-grained tool calling JSON validation on the API is disabled. So your code running on your server now really should assume that you might be given invalid JSON and you should implement some appropriate error handling. The notebook that we were working on is set up for fine-grained tool calling.

**VI [06:50]:** Một lần nữa, hành vi này có thể hoàn toàn ổn với bạn — có thể bạn không bận tâm đến bước lưu đệm và kiểm tra đó. Nhưng nếu bạn đang xây dựng một UI muốn hiển thị cập nhật cho người dùng càng sớm càng tốt, hoặc muốn xử lý một phần tool càng nhanh càng tốt, thì khoảng khựng lớn như vậy có thể sẽ hơi khó chịu. Nếu đúng như vậy, tôi có tin vui cho bạn đây: API có một tính năng gọi là Fine-Grained Tool Calling. Về cốt lõi, Fine-Grained Tool Calling chỉ làm đúng một việc: tắt bước kiểm tra JSON. Khi bạn bật fine-grained tool calling, API sẽ đợi Claude tạo ra một vài chunk, gộp chúng lại rồi gửi xuống server của bạn. Nhờ tính năng này, bạn sẽ thấy đầu ra streaming theo kiểu truyền thống hơn khi tạo đầu vào cho tool. Tôi muốn nhấn mạnh lại rằng với fine-grained tool calling, bước kiểm tra JSON trên API sẽ bị tắt. Vì vậy, code chạy trên server của bạn cần mặc định rằng mình có thể nhận phải JSON không hợp lệ và phải triển khai cơ chế xử lý lỗi phù hợp. Notebook mà chúng ta đang làm việc đã được thiết lập sẵn cho fine-grained tool calling.

> **EN [07:52]:** So let's see what happens to our response when we turn it on. I'm going to go down to the run conversation call right here and I'm going to add in a fine-grained tool like so. I'm going to run this. And now we're going to see that when we eventually get down to the tool call, we're going to get a lot more kind of classic streaming experience here, where we get chunked by chunk just a little bit of text at a time. So again, this would allow us to process some part of the tool call much more quickly. Let's say, for example, that the word count value right here was really important to us. Without fine-grained tool calling, we would have to wait for all this text right here to be generated before we ever got access to the word count. But if I run this again with fine-grained tool calling, we'll see that now we can get that word count value much more quickly. We don't have to wait for all this additional text to be generated. Now, you might be kind of curious what does happen exactly when we get some invalid JSON generated. Well, I put together a prompt that's going to just about guarantee that we will get some invalid JSON generated. I'm going to copy paste it in here really quickly. And

**VI [07:52]:** Hãy xem điều gì xảy ra với response khi chúng ta bật tính năng này lên. Tôi sẽ cuộn xuống lệnh gọi run conversation ngay đây và thêm tùy chọn fine-grained tool như thế này. Bây giờ tôi sẽ chạy nó. Và bạn sẽ thấy khi chạy đến phần tool call, chúng ta nhận được trải nghiệm streaming đúng kiểu truyền thống hơn nhiều — từng chunk một chỉ gồm một lượng nhỏ text mỗi lần. Một lần nữa, điều này giúp chúng ta xử lý một phần của tool call nhanh hơn rất nhiều. Chẳng hạn, giả sử giá trị word count ngay tại đây rất quan trọng với chúng ta. Nếu không có fine-grained tool calling, chúng ta sẽ phải đợi toàn bộ phần text này được tạo xong thì mới tiếp cận được giá trị word count. Nhưng khi chạy lại với fine-grained tool calling, chúng ta có thể lấy được giá trị word count nhanh hơn hẳn mà không cần chờ toàn bộ phần text phía sau được sinh ra. Lúc này, có thể bạn sẽ tò mò: chuyện gì thực sự xảy ra nếu JSON được tạo ra bị lỗi? Tôi đã chuẩn bị sẵn một prompt gần như chắc chắn sẽ khiến mô hình tạo ra JSON không hợp lệ. Tôi sẽ dán nhanh nó vào đây. Và

> **EN [08:56]:** then I'm also going to add in an additional argument to the run conversation function. Just make sure that we do, in fact, get that invalid JSON generated. So the extra argument I added on here is just a force tool call. I'm forcing the model to always call the save article model that we've put together. So I'm going to run this. And we'll see that initially everything is going to go fine, but then very quickly we're going to end up getting an error. So the reason we're getting an error and what this prompt right here really does, we just saw that word count value. So word count is supposed to be a number. This prompt is going to force a word count value of undefined. And just so you know, undefined is not a valid value in JSON. The equivalent JSON value would be null. So if we ever get a value in JSON of undefined, that would be invalid JSON. And we'd cause a parsing error. And so that's exactly what we see down here. If I scroll down a little bit more, I'll see an error something around. Yeah, we've got some invalid JSON. And specifically is because we got a word count of undefined. And it might be kind of curious what would happen here if we were not using fine-grained tool calling. You just might be a little bit curious.

**VI [08:56]:** sau đó tôi cũng sẽ thêm một tham số bổ sung vào hàm run conversation để đảm bảo mô hình thực sự tạo ra đoạn JSON không hợp lệ đó. Tham số thêm vào đây chỉ đơn giản là ép buộc tool call — tôi đang buộc mô hình luôn gọi tool save article mà chúng ta đã thiết lập. Bây giờ tôi sẽ chạy đoạn code này. Bạn sẽ thấy ban đầu mọi thứ diễn ra bình thường, nhưng rất nhanh sau đó chúng ta sẽ gặp lỗi. Lý do gây ra lỗi — cũng chính là mục đích thực sự của prompt này — liên quan đến giá trị word count mà chúng ta vừa thấy. Theo đúng định nghĩa, word count phải là một số, nhưng prompt này sẽ ép giá trị của word count thành undefined. Lưu ý rằng undefined không phải là một giá trị hợp lệ trong JSON; giá trị tương đương trong JSON phải là null. Vì vậy, nếu nhận được giá trị undefined trong JSON, đó sẽ là JSON không hợp lệ và sẽ gây ra lỗi parse. Và đó chính xác là những gì chúng ta thấy ở bên dưới: nếu cuộn xuống thêm một chút, chúng ta sẽ thấy lỗi báo rằng có JSON không hợp lệ, cụ thể là vì chúng ta nhận được word count là undefined. Có lẽ bạn cũng hơi tò mò xem chuyện gì sẽ xảy ra trong tình huống này nếu chúng ta không dùng fine-grained tool calling.

> **EN [09:58]:** So if I comment that out and I run this again. So now the validation step is going to occur. So let's see how this gets treated. So what the API ends up doing here is it's still going to put in that meta object. But instead of actually being an object, it's going to wrap the entire thing in a string. So now technically, we're really not following the JSON spec in the response here. Our JSON schema, the one we provided, said meta must be an object that had a word count that's a number and a review that's a string. So now meta is a string instead of an object. All right, so let's wrap things up. Once again, tool streaming by itself, not too crazy. We can easily add it into any kind of streaming pipeline you might have already put together. With default tool streaming, if you're generating a large top-level key-value pair, there will be a delay in that generation because the API does some validation step. And if that's a big deal to you, you can always turn on fine-grained tool streaming, which is going to give you a little bit more classic streaming experience, but at the cost of that validation step.

**VI [09:58]:** Nếu tôi comment phần đó lại và chạy lại một lần nữa, bước kiểm tra lúc này sẽ được thực hiện. Hãy xem cách API xử lý trường hợp này. Cuối cùng, API vẫn đưa phần meta vào, nhưng thay vì là một object thực sự, nó sẽ bọc toàn bộ nội dung đó vào trong một string. Như vậy về mặt kỹ thuật, response lúc này không còn tuân theo đúng đặc tả JSON schema nữa — schema mà chúng ta cung cấp quy định meta phải là một object gồm word count kiểu số và review kiểu chuỗi, nhưng giờ đây meta lại trở thành một string thay vì object. Được rồi, hãy cùng tổng kết lại. Một lần nữa, bản thân tool streaming không quá phức tạp; chúng ta có thể dễ dàng tích hợp nó vào bất kỳ pipeline streaming nào mà bạn đã xây dựng sẵn. Với tool streaming mặc định, nếu bạn đang tạo một cặp key-value ở top-level có kích thước lớn, quá trình sinh dữ liệu sẽ bị trễ vì API cần thực hiện bước kiểm tra. Nếu điều đó là vấn đề lớn đối với bạn, bạn luôn có thể bật fine-grained tool streaming để có trải nghiệm streaming truyền thống hơn, nhưng đổi lại bạn sẽ phải đánh đổi bước kiểm tra hợp lệ đó.
