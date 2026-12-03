# 6.11 — Tools for structured data
**Tiêu đề (VI):** Dùng tool cho dữ liệu có cấu trúc
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data
- **Bản tiếng Anh nguyên gốc:** [`11-tools-for-structured-data.en.md`](./11-tools-for-structured-data.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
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

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã cài đặt/model đã được cập nhật trên Claude Academy:
```python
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

response = chat(
    messages,
    tools=[article_summary_schema],
    tool_choice={"type": "tool", "name": "article_summary"}
)
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you need structured data from Claude, you have two main approaches: prompt-based techniques using message prefills and stop sequences, or a more robust method using tools. While the prompt-based approach is simpler to set up, tools provide more reliable output at the cost of additional complexity.

**VI:** Khi bạn cần lấy dữ liệu có cấu trúc từ Claude, có hai hướng tiếp cận chính: kỹ thuật dựa trên prompt sử dụng message prefill (điền trước tin nhắn) và stop sequence (chuỗi dừng), hoặc một phương pháp ổn định hơn bằng cách sử dụng tool. Dù cách tiếp cận dựa trên prompt đơn giản hơn khi thiết lập, việc dùng tool mang lại kết quả đáng tin cậy hơn dù độ phức tạp tăng thêm.

## Tools for Structured Data
## Dùng tool cho dữ liệu có cấu trúc

> **EN:**
> The tool-based approach works by creating a JSON schema that defines the exact structure of data you want to extract. Instead of hoping Claude formats its response correctly, you're essentially giving Claude a function to call with specific parameters that match your desired output structure.

**VI:** Cách tiếp cận dựa trên tool hoạt động bằng cách tạo một JSON schema định nghĩa chính xác cấu trúc dữ liệu bạn muốn trích xuất. Thay vì hy vọng Claude định dạng câu trả lời đúng ý, về bản chất bạn đang cung cấp cho Claude một hàm để gọi với các tham số cụ thể khớp với cấu trúc đầu ra mong muốn.

> **EN:**
> Here's how the process works:

**VI:** Quy trình hoạt động như sau:

> **EN:**
> - Write a schema that describes the structure of data you're looking for

**VI:** - Viết một schema mô tả cấu trúc dữ liệu bạn cần lấy

> **EN:**
> - Force Claude to use a tool with the `tool_choice` parameter

**VI:** - Bắt buộc Claude sử dụng một tool thông qua tham số `tool_choice`

> **EN:**
> - Extract the structured data from the tool use response

**VI:** - Trích xuất dữ liệu có cấu trúc từ phản hồi tool use

> **EN:**
> - No need to provide a follow-up response - you're done once you get the data

**VI:** - Không cần gửi phản hồi tiếp theo — bạn đã hoàn tất ngay khi nhận được dữ liệu

> **EN:**
> For example, if you want to extract a financial balance and key insights from a statement, your schema would define those as an integer and array of strings respectively.

**VI:** Ví dụ, nếu bạn muốn trích xuất số dư tài chính và các điểm chính từ một báo cáo, schema của bạn sẽ định nghĩa chúng lần lượt là một số nguyên (integer) và một mảng chuỗi (array of strings).

## Controlling Tool Use
## Kiểm soát Tool Use

> **EN:**
> A critical part of this technique is ensuring Claude actually calls your tool. You can control this behavior using the `tool_choice` parameter:

**VI:** Một phần quan trọng của kỹ thuật này là đảm bảo Claude thực sự gọi tool của bạn. Bạn có thể kiểm soát hành vi này bằng tham số `tool_choice`:

> **EN:**
> - `{"type": "auto"}` - Model decides if it needs to use a tool (default)

**VI:** - `{"type": "auto"}` - Model tự quyết định có cần dùng tool hay không (mặc định)

> **EN:**
> - `{"type": "any"}` - Model must use a tool, but can choose which one

**VI:** - `{"type": "any"}` - Model bắt buộc phải dùng một tool, nhưng có thể tự chọn tool nào

> **EN:**
> - `{"type": "tool", "name": "TOOL_NAME"}` - Model must use the specified tool

**VI:** - `{"type": "tool", "name": "TOOL_NAME"}` - Model bắt buộc phải dùng đúng tool được chỉ định

> **EN:**
> For structured data extraction, you'll typically want the third option to guarantee Claude calls your specific schema tool.

**VI:** Để trích xuất dữ liệu có cấu trúc, bạn thường sẽ muốn chọn tùy chọn thứ ba nhằm đảm bảo Claude gọi đúng tool chứa schema cụ thể của bạn.

## Implementation Example
## Ví dụ triển khai

> **EN:**
> Let's say you want to extract a title, author, and key insights from an article. First, you'd create a tool schema:

**VI:** Giả sử bạn muốn trích xuất tiêu đề, tác giả và các điểm chính từ một bài viết. Đầu tiên, bạn cần tạo một tool schema:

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

> **EN:**
> Then you'd call Claude with the tool and force its use:

**VI:** Sau đó, bạn gọi Claude kèm theo tool đó và bắt buộc model sử dụng nó:

```
response = chat(
    messages,
    tools=[article_summary_schema],
    tool_choice={"type": "tool", "name": "article_summary"}
)
```

> **EN:**
> The response will contain a tool use block with your structured data in the `input` field. You can access it directly:

**VI:** Phản hồi sẽ chứa một block tool use với dữ liệu có cấu trúc nằm trong trường `input`. Bạn có thể truy cập trực tiếp dữ liệu này:

```
structured_data = response.content[0].input
```

## When to Use Each Approach
## Khi nào nên dùng từng hướng tiếp cận

> **EN:**
> Choose prompt-based structured output when you need something quick and simple. Use tools when you need guaranteed reliability and can handle the extra setup complexity. Both techniques are valuable depending on your specific use case and requirements.

**VI:** Hãy chọn cách xuất dữ liệu có cấu trúc dựa trên prompt khi bạn cần sự nhanh gọn và đơn giản. Dùng tool khi bạn cần độ tin cậy được đảm bảo và có thể xử lý phần thiết lập phức tạp hơn. Cả hai kỹ thuật đều hữu ích tùy thuộc vào bài toán và yêu cầu cụ thể của bạn.

#### Downloads
#### Tải xuống

> **EN:**
> - [002_structured_data_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

**VI:** - [002_structured_data_completed.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

> **EN:**
> - [002_structured_data.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

**VI:** - [002_structured_data.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289181) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Earlier on inside this course, we spoke about how to get structured output from Claude by using some clever techniques. In particular, we discussed using a message pre-fill and stop sequences, along with a carefully structured prompt in order to get some JSON out of Claude. Now, this definitely worked well, and it was very easy to set up, but we can get some more reliable output by a very clever use of tools. So we're going to take a look at how we can implement structured output using tools alone without having to worry about any message prefilling or stop sequences. Now, I anticipate one of your very first questions is going to be, why did we learn about this style of structured output when we could have just used tools all along?

**VI [00:00]:** Ở phần trước của khóa học, chúng ta đã nói về cách lấy đầu ra có cấu trúc (structured output) từ Claude bằng một số kỹ thuật khéo léo. Cụ thể, chúng ta đã thảo luận việc dùng message prefill và stop sequence, kết hợp với một prompt có cấu trúc chặt chẽ để thu về dữ liệu JSON từ Claude. Cách này chắc chắn hoạt động tốt và rất dễ thiết lập, nhưng chúng ta có thể đạt được đầu ra đáng tin cậy hơn nữa bằng cách tận dụng tool một cách khéo léo. Vì vậy, chúng ta sẽ tìm hiểu cách triển khai đầu ra có cấu trúc chỉ bằng tool mà không cần bận tâm đến việc điền trước tin nhắn hay chuỗi dừng. Tôi đoán một trong những câu hỏi đầu tiên của bạn sẽ là: tại sao chúng ta phải học kiểu lấy đầu ra có cấu trúc trước đó khi mà ngay từ đầu ta có thể dùng tool luôn?

> **EN [00:39]:** Well, the answer is very simple. Using tools for structured output is a lot more set up. There's a lot more complexity. So having both these abilities of getting structured data at your disposal is really valuable because in some scenarios, you might want to just make use of this prompt based structured output. In other scenarios, you might want to make use of tools. All right, so let's take a look at how we can make use of tools to generate structured data. Now, as I just mentioned, this is an alternate method of extracting structured data, primarily JSON, out of some data source. This is more reliable than past techniques we took a look at, but again, much more complex to set up. The general idea here is that we are going to write out a JSON schema spec for a tool whose inputs are going to be the structure of data that we are looking for. So back over here a moment ago, when we looked at this prompt, we can imagine that we were asking Claude to take a look at a financial statement and extract a balance that was an integer and a list of key insights that was going to be a list of strings.

**VI [00:39]:** Câu trả lời rất đơn giản. Việc sử dụng tool để tạo đầu ra có cấu trúc đòi hỏi nhiều bước thiết lập hơn và độ phức tạp cũng cao hơn nhiều. Do đó, việc nắm cả hai phương pháp lấy dữ liệu có cấu trúc là rất hữu ích, vì trong một số tình huống bạn chỉ cần dùng cách dựa trên prompt, còn ở những tình huống khác bạn sẽ muốn dùng tool. Nào, hãy cùng xem cách chúng ta tận dụng tool để tạo dữ liệu có cấu trúc. Như tôi vừa đề cập, đây là một phương pháp thay thế để trích xuất dữ liệu có cấu trúc — chủ yếu là JSON — từ một nguồn dữ liệu nào đó. Cách này đáng tin cậy hơn các kỹ thuật trước đây chúng ta đã xem, nhưng đổi lại việc thiết lập phức tạp hơn nhiều. Ý tưởng chung là chúng ta sẽ viết một đặc tả JSON schema cho một tool, trong đó phần đầu vào chính là cấu trúc dữ liệu mà ta đang tìm kiếm. Quay lại ví dụ vừa rồi khi xem xét prompt này, bạn có thể hình dung chúng ta đang yêu cầu Claude xem qua một báo cáo tài chính và trích xuất ra số dư dưới dạng số nguyên cùng một danh sách các điểm chính dưới dạng danh sách chuỗi.

> **EN [01:36]:** So if we wanted to approach this using tool-based structured outputs, we would write out a JSON schema spec where the inputs would be a balance that's going to be an integer and key insights that's going to be a list of strings. Then we're going to feed this JSON schema spec into Claude along with the financial data that we might want to get some information out of. Now, at this point, let me show you a diagram of the flow because it's a lot easier to understand in diagram format. Okay, so just as before, we are going to write out a reasonable prompt for Claude. So we might say, analyze a filing financial statement and then call some provided tool. Along with this prompt, with all the statement data inside of it, we'll also provide that schema. So that's going to go off to Claude. Claude is going to take a look at the prompt.

**VI [01:36]:** Vì vậy, nếu muốn giải quyết bài toán này bằng đầu ra có cấu trúc dựa trên tool, chúng ta sẽ viết một đặc tả JSON schema với phần đầu vào gồm số dư là một số nguyên và các điểm chính là một danh sách chuỗi. Sau đó, chúng ta đưa đặc tả JSON schema này cho Claude cùng với dữ liệu tài chính cần trích xuất thông tin. Lúc này, hãy để tôi cho bạn xem sơ đồ luồng xử lý vì nhìn ở dạng sơ đồ sẽ dễ hiểu hơn nhiều. Được rồi, cũng giống như trước, chúng ta sẽ viết một prompt hợp lý cho Claude — chẳng hạn yêu cầu phân tích báo cáo tài chính được nộp và gọi một tool đã cung cấp. Đi kèm với prompt chứa toàn bộ dữ liệu báo cáo này, chúng ta cũng truyền vào schema đó. Tất cả sẽ được gửi tới Claude, và Claude sẽ đọc prompt này.

> **EN [02:21]:** It's going to see the tool that is available to it and it's going to say, ah, fantastic. I will call this financial analysis tool and I'll make sure that I provide arguments that match this structure right here. So Claude is then going to respond back to us with a tool use block. Inside that block, it's going to ask to call the financial analysis tool. And the input to it is going to be the exact input that we specified inside of this financial analysis schema. So we will get back a balance that's an integer and key insights that's a list of strengths. Once we've got that data, we are all done. So unlike usual tool calls where we would usually respond with a tool-result block, we don't have to do that here because our only goal was to get the extracted JSON right here. That's it. So once we get the assisted message in response, we kind of just say to Claude, thanks to the JSON, we're done and we're not going to make any more follow-up requests. The last thing I want to mention is that a critical part of this technique is to make sure that Claude calls the tool that we have provided to it. To force Claude to call a specific tool, we can provide a tool choice parameter when we call the clientmessages.create function. Specifically,

**VI [02:21]:** Nó sẽ thấy tool đang có sẵn và kiểu như: "Tuyệt vời, mình sẽ gọi tool phân tích tài chính này và đảm bảo truyền các tham số khớp đúng với cấu trúc này." Sau đó, Claude sẽ phản hồi lại chúng ta bằng một block tool use. Bên trong block đó, nó yêu cầu gọi tool phân tích tài chính, và phần input đi kèm sẽ khớp chính xác với những gì chúng ta đã định nghĩa trong schema phân tích tài chính này. Nhờ vậy, chúng ta sẽ nhận lại một số dư dạng số nguyên và các điểm chính là một danh sách chuỗi. Một khi đã có dữ liệu đó thì coi như xong. Khác với các lần gọi tool thông thường — nơi ta thường phải gửi lại một block tool-result — ở đây ta không cần làm vậy vì mục tiêu duy nhất chỉ là lấy đoạn JSON đã trích xuất. Thế thôi. Ngay khi nhận được tin nhắn phản hồi từ assistant, ta chỉ việc kết thúc luồng sau khi có JSON mà không cần gửi thêm yêu cầu nào nữa. Điều cuối cùng tôi muốn lưu ý là phần cốt lõi của kỹ thuật này là đảm bảo Claude thực sự gọi tool mà ta đã cung cấp. Để bắt buộc Claude gọi một tool cụ thể, ta có thể truyền tham số tool choice khi gọi hàm clientmessages.create. Cụ thể,

> **EN [03:26]:** we can provide a tool choice that is a dictionary with a type of tool and the name of the tool that we want to force Claude to call. So in this case, if we provide a schema that has a name of analyze financial statement, we would put in analyze financial statement right there like so. Now that we've got an idea of how all this works, let's go back over to our notebook and get some hands-on experience. Back over here, I'm inside of a new notebook called 002 Structured Data, and it should be attached to this lecture. It has all the same code as the previous notebook we were working on. The only difference is I added in this additional cell down here at the bottom. This cell is going to ask Claude to write a one paragraph scholarly article about computer science and to include a title and author name.

**VI [03:26]:** chúng ta có thể truyền một tool choice là một dictionary có type là tool cùng với name của tool mà chúng ta muốn bắt buộc Claude phải gọi. Trong trường hợp này, nếu chúng ta cung cấp một schema có tên là analyze financial statement, chúng ta sẽ điền analyze financial statement vào ngay đó như thế này. Giờ thì khi đã nắm được cách mọi thứ vận hành, hãy quay lại notebook của chúng ta để thực hành trực tiếp. Ở đây, tôi đang mở một notebook mới tên là 002 Structured Data — notebook này có được đính kèm trong bài học. Nó có toàn bộ code giống như notebook trước đó chúng ta đã làm việc. Điểm khác biệt duy nhất là tôi đã thêm một cell mới ở phía dưới cùng này. Cell này sẽ yêu cầu Claude viết một đoạn bài báo học thuật về khoa học máy tính, có kèm theo tiêu đề và tên tác giả.

> **EN [04:08]:** I'm going to run this really quick and just take a look at the generated article. This article has a title and author name, and then some text to go along with it. So I want to try to extract some JSON data out of this text. In particular, I want to extract the title as a string, the author as a string, and then I want to extract a list of strings that contain some key insights out of the article. To do so, we are going to write out a schema definition for a new tool. Our schema is going to make it clear to Claude that in order to call that tool, it must provide arguments of a title that's a string, an author that's a string, and then a list of key insights. There are going to be a list of strings as well. And remember, the easiest way to put together a new tool definition is to make use of Claude itself. So I once again have opened up my browser. I've got the documentation open on tool use right here. I'm going to again just copy the page.

**VI [04:08]:** Tôi sẽ chạy nhanh cell này để xem bài viết được tạo ra. Bài viết này có tiêu đề, tên tác giả và một đoạn nội dung đi kèm. Giờ tôi muốn thử trích xuất một số dữ liệu JSON từ đoạn văn bản này. Cụ thể, tôi muốn lấy ra tiêu đề dạng chuỗi, tác giả dạng chuỗi, và một danh sách chuỗi chứa các điểm chính từ bài viết. Để làm được điều đó, chúng ta sẽ viết định nghĩa schema cho một tool mới. Schema của chúng ta sẽ quy định rõ cho Claude rằng để gọi tool này, nó phải truyền vào các tham số gồm tiêu đề dạng chuỗi, tác giả dạng chuỗi và một danh sách các điểm chính cũng ở dạng danh sách chuỗi. Và hãy nhớ, cách dễ nhất để tạo một định nghĩa tool mới là nhờ chính Claude hỗ trợ. Vì vậy, tôi lại mở trình duyệt lên, mở sẵn trang tài liệu về tool use ngay đây, và tôi sẽ lại sao chép nội dung trang này.

> **EN [05:00]:** I'm going to ask Claude to write out a tool schema for a function named Article Summary. And this function should be called with a title, this is string, an author that is a string, and a list of key insights. I'm going to paste in the documentation and run this. In response, I'll get back my article summary tool definition. So I'm now going to copy this, take it back over to my notebook. I'm going to go up to the cell that has all of our other tools and schemas. I'm going to paste it in here and I'm going to call it article summary schema. There we go. I'll make sure I run that cell as well. The next thing I would like to do is update our chat function implementation.

**VI [05:00]:** Tôi sẽ yêu cầu Claude viết một tool schema cho hàm có tên Article Summary. Hàm này sẽ được gọi với một `title` (kiểu string), một `author` (kiểu string) và một danh sách các `key insights` (điểm chính). Tôi sẽ dán tài liệu hướng dẫn vào và chạy lệnh này. Phản hồi trả về sẽ là định nghĩa tool cho article summary. Bây giờ tôi sẽ sao chép đoạn này và đưa trở lại notebook của mình. Tôi cuộn lên cell chứa tất cả các tool và schema khác, dán nó vào đây và đặt tên là article summary schema. Xong rồi. Tôi cũng sẽ chạy cell đó luôn nhé. Việc tiếp theo tôi muốn làm là cập nhật phần triển khai hàm `chat` của chúng ta.

> **EN [05:38]:** So in the cell right above, helper functions, I'll find the chat function. Remember that a key aspect of this JSON extraction operation is ensuring that Claude always calls your specific tool that you have made. So we want to make sure that our chat function can take in a tool choice argument, and that the tool choice will be passed on through to our actual client messages create function call. So back over here, I'm going to add in yet another argument of tool choice. And again, I'll default it to be none. We're then going to set it up in the same way that we set up tools right here. So if a tool choice is provided, then params.tool_choice is going to be tool_choice. I'll make sure I run this cell as well. And I think we have everything we need to do a little test here. At the very bottom of my notebook, I'm going to add in a new cell. So down here, I'll add in messages. I'll add a user message.

**VI [05:38]:** Ở cell ngay phía trên phần helper functions, tôi sẽ tìm đến hàm `chat`. Hãy nhớ rằng một yếu tố then chốt của thao tác trích xuất JSON này là đảm bảo Claude luôn gọi đúng tool cụ thể mà bạn đã tạo. Vì vậy, chúng ta cần đảm bảo hàm `chat` có thể nhận thêm tham số `tool_choice`, và giá trị `tool_choice` này sẽ được truyền tiếp vào lời gọi hàm `client.messages.create` thực tế. Quay lại đây, tôi sẽ thêm một tham số nữa là `tool_choice`, và đặt giá trị mặc định cho nó là `None`. Sau đó, chúng ta sẽ thiết lập nó tương tự như cách thiết lập `tools` ngay tại đây: nếu `tool_choice` được truyền vào, thì `params.tool_choice` sẽ bằng `tool_choice`. Tôi cũng sẽ chạy cell này luôn. Và tôi nghĩ chúng ta đã có đủ mọi thứ cần thiết để chạy thử một chút ở đây. Ở cuối notebook, tôi sẽ thêm một cell mới, tạo biến `messages` và thêm vào một user message.

> **EN [06:33]:** And I want to add in the text that we just got back from the previous cell's response right here. So I'm going to add in some text from message, response. So that's going to take all the text out of this response and add in as a plain user message. I'm going to call chat with a list of messages. Then we need to provide our list of tools, which is going to be just the article summary. schema. And then finally, we want to force Claude to call that particular tool. So we'll put in a tool choice, which will be a dictionary with a type of tool and a name of article _summary. And then I'm going to save this file just to reformat the code. There we go. That looks a little bit better. All right, let's now run this and see what we get back. Inside of the response message, we have a tool use block that has a inputs as usual. And the inputs here is going to be a dictionary with all the data that we asked for.

**VI [06:33]:** Và tôi muốn đưa đoạn văn bản chúng ta vừa nhận được từ phản hồi của cell trước vào ngay đây. Vì vậy, tôi sẽ thêm phần văn bản lấy từ message của `response`. Thao tác đó sẽ trích xuất toàn bộ văn bản từ phản hồi này và thêm vào dưới dạng một user message thuần văn bản. Tôi sẽ gọi hàm `chat` với danh sách `messages`. Tiếp theo, chúng ta cần cung cấp danh sách các tool, ở đây chỉ gồm article summary schema. Cuối cùng, chúng ta muốn ép Claude phải gọi đúng tool cụ thể đó. Vì vậy, chúng ta sẽ truyền vào một `tool_choice`, là một dictionary với `type` là `tool` và `name` là `article_summary`. Sau đó tôi sẽ lưu file này lại để định dạng lại code. Xong rồi, trông gọn hơn hẳn. Được rồi, bây giờ hãy chạy thử và xem chúng ta nhận lại được gì nhé. Bên trong message phản hồi, chúng ta có một tool use block chứa phần `input` như thường lệ. Và `input` ở đây là một dictionary chứa toàn bộ dữ liệu mà chúng ta đã yêu cầu.

> **EN [07:32]:** So there is a title, there is an author, and then key insights, which is going to be a list of different strings. So if we wanted to just access that data alone, we could assign the results of calling chat to response and then print out response. content[0].input like so. So let me run this again and now we've got our structured data.

**VI [07:32]:** Ở đây có `title`, `author`, và `key insights` là một danh sách gồm nhiều chuỗi khác nhau. Vì vậy, nếu chỉ muốn truy cập riêng phần dữ liệu đó, chúng ta có thể gán kết quả của lời gọi `chat` vào `response` rồi in ra `response.content[0].input` như thế này. Giờ hãy để tôi chạy lại đoạn này, và thế là chúng ta đã có được dữ liệu có cấu trúc của mình.
