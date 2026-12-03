# 5.6 — Sending tool results
**Tiêu đề (VI):** Gửi kết quả tool
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276760
- **Bản tiếng Anh nguyên gốc:** [`06-sending-tool-results.en.md`](./06-sending-tool-results.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now we're at the final step of the tool use workflow. After running our tools and getting the results, we need to send everything back to Claude so it can provide a complete response to the user.

**VI:** Giờ đây chúng ta đã đến bước cuối cùng trong quy trình tool use. Sau khi chạy các tool và nhận được kết quả, bạn cần gửi toàn bộ thông tin đó lại cho Claude để mô hình có thể đưa ra phản hồi hoàn chỉnh cho người dùng.

> **EN:**
> The process is straightforward: take all the tool result parts we generated, package them into a user message, and send the entire conversation history back to Claude along with the original tool schemas.

**VI:** Quy trình này rất đơn giản: lấy toàn bộ các phần tool result đã tạo, đóng gói chúng vào một user message, rồi gửi lại toàn bộ lịch sử hội thoại cho Claude cùng với các tool schema ban đầu.

## Adding the Assistant Message
## Thêm Assistant Message

> **EN:**
> First, we need to make sure our conversation history is complete. After Claude's initial response with the tool use request, we need to add that response to our message history using `add_assistant_message()`.

**VI:** Trước tiên, bạn cần đảm bảo lịch sử hội thoại đã đầy đủ. Sau phản hồi ban đầu của Claude kèm yêu cầu tool use, hãy thêm phản hồi đó vào lịch sử tin nhắn bằng `add_assistant_message()`.

> **EN:**
> This ensures we have the complete conversation flow: user question → assistant tool request → tool results → final assistant response.

**VI:** Việc này đảm bảo luồng hội thoại được đầy đủ: câu hỏi của người dùng → yêu cầu tool từ assistant → kết quả tool → phản hồi cuối cùng của assistant.

## Running Tools and Creating Tool Results
## Chạy Tool và Tạo Tool Result

> **EN:**
> The `run_tools()` function processes all the tool use requests from Claude's response and creates properly formatted tool result parts. Each tool result includes:

**VI:** Hàm `run_tools()` sẽ xử lý tất cả các yêu cầu tool use từ phản hồi của Claude và tạo ra các phần tool result đúng định dạng. Mỗi tool result bao gồm:

> **EN:**
> - The tool use ID (matching the original request)

**VI:** - Tool use ID (khớp với yêu cầu ban đầu)

> **EN:**
> - The actual output from running the tool

**VI:** - Kết quả đầu ra thực tế sau khi chạy tool

> **EN:**
> - A status indicating success or error

**VI:** - Trạng thái cho biết thành công hay lỗi

> **EN:**
> The function handles both successful tool executions and errors gracefully, wrapping everything in the correct JSON structure that Claude expects.

**VI:** Hàm này xử lý trơn tru cả trường hợp chạy tool thành công lẫn khi xảy ra lỗi, đóng gói mọi thứ theo đúng cấu trúc JSON mà Claude mong đợi.

## Adding Tool Results to the Conversation
## Thêm Tool Result vào Cuộc hội thoại

> **EN:**
> Once we have our tool results, we add them to the conversation using `add_user_message()`:

**VI:** Khi đã có các tool result, bạn thêm chúng vào cuộc hội thoại bằng `add_user_message()`:

```
add_user_message(messages, run_tools(parts))
```

> **EN:**
> This creates a user message containing all the tool result parts. The conversation now has the complete back-and-forth needed for Claude to provide a final response.

**VI:** Thao tác này tạo ra một user message chứa toàn bộ các phần tool result. Lúc này, cuộc hội thoại đã có đầy đủ các lượt trao đổi cần thiết để Claude đưa ra phản hồi cuối cùng.

## Final Call to Claude
## Lần gọi cuối tới Claude

> **EN:**
> The last step is sending everything back to Claude. This requires two important elements:

**VI:** Bước cuối cùng là gửi toàn bộ dữ liệu lại cho Claude. Bước này đòi hỏi hai thành phần quan trọng:

> **EN:**
> - The complete message history (user → assistant → user)

**VI:** - Toàn bộ lịch sử tin nhắn (user → assistant → user)

> **EN:**
> - The original tool schemas

**VI:** - Các tool schema ban đầu

```
text, parts = chat(messages, tools=[get_current_datetime_schema])
```

> **EN:**
> Including the tool schemas is crucial. Without them, Claude would be confused about the tool references in the conversation history and wouldn't understand what `get_current_datetime` actually does.

**VI:** Việc truyền kèm các tool schema là cực kỳ quan trọng. Nếu thiếu chúng, Claude sẽ bị bối rối trước các tham chiếu tool trong lịch sử hội thoại và không hiểu `get_current_datetime` thực sự làm gì.

## Success
## Thành công

> **EN:**
> When everything works correctly, Claude receives the tool results and can provide a complete, informed response. In our example, Claude successfully retrieved the current time and formatted it in a natural response: "The current date and time is 2025-04-03, 12:54:00."

**VI:** Khi mọi thứ hoạt động chính xác, Claude sẽ nhận được các tool result và có thể đưa ra phản hồi đầy đủ, có căn cứ. Trong ví dụ này, Claude đã lấy được thời gian hiện tại và trình bày lại thành một câu trả lời tự nhiên: "The current date and time is 2025-04-03, 12:54:00."

> **EN:**
> This demonstrates that our tool integration is working properly. While Claude knows the current date, it doesn't have access to real-time information like the exact current time - which is exactly what our tool provided.

**VI:** Điều này chứng tỏ việc tích hợp tool đã hoạt động đúng cách. Dù Claude biết ngày hiện tại, mô hình không có quyền truy cập thông tin thời gian thực như giờ chính xác ngay lúc đó — và đó chính xác là dữ liệu mà tool của bạn đã cung cấp.

> **EN:**
> The complete tool use cycle is now working: Claude requests a tool, we execute it, return the results, and Claude incorporates that information into its final response to the user.

**VI:** Chu trình tool use hoàn chỉnh giờ đã vận hành trơn tru: Claude yêu cầu một tool, bạn thực thi nó, trả về kết quả, và Claude kết hợp thông tin đó vào phản hồi cuối cùng gửi cho người dùng.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** On to the very last step. We are going to take that list of tool result parts that we just generated, add them all into a user message, and then take the entire conversation history and send it all off to Claude. So let's go back over to our notebooks and test this out really quickly. First, I'm going to scroll up to the cell right above. Now right up here, we called chat, and we got our list of parts, but we never actually added them into our message history. So in other words, right now, we do not have this part of the conversation inside of our list of messages. So I'm going to fix that really quickly. I will add in a add assistant message and put in the big list of parts.

**VI [00:00]:** Chúng ta cùng chuyển sang bước cuối cùng nhé. Mình sẽ lấy danh sách các phần tool result vừa tạo, đưa tất cả vào một user message, rồi gửi toàn bộ lịch sử hội thoại đó cho Claude. Giờ hãy quay lại notebook và kiểm tra nhanh phần này. Trước hết, mình sẽ cuộn lên ô code ngay phía trên. Ở đây, chúng ta đã gọi hàm chat và nhận về danh sách các part, nhưng thực tế lại chưa hề thêm chúng vào lịch sử tin nhắn. Nói cách khác, hiện tại phần hội thoại này chưa nằm trong danh sách messages của chúng ta. Mình sẽ sửa nhanh chỗ này bằng cách thêm một lệnh add assistant message và truyền vào danh sách các part đó.

> **EN [00:41]:** I'm then going to rerun that cell. Okay, next up, I'm going to go down. In the cell that we were just working in a moment ago, we had a call to run tools. Now it's totally fine to leave that in there, but I only have it in there for debug purposes. So I'm going to remove that call just to clean up my code in here. And then underneath, I'm going to take a look at messages and just to verify that I do in fact, have the original user message along with the follow-up assistant that has the tool use request. And there it is right there. So that definitely looks good. Next up, I'm going to add in a new code cell and call add user message.

**VI [00:41]:** Sau đó mình sẽ chạy lại ô code đó. Rồi, tiếp theo mình kéo xuống dưới. Trong ô code mà chúng ta vừa thao tác lúc nãy, có một lời gọi tới run tools. Thật ra để nguyên cũng không sao, nhưng mình chỉ thêm nó vào để debug thôi. Vì vậy mình sẽ xóa lời gọi đó đi cho code gọn gàng hơn. Tiếp theo ở bên dưới, mình sẽ kiểm tra lại messages để xác nhận rằng đúng là đã có user message ban đầu cùng với phản hồi tiếp theo của assistant chứa yêu cầu tool use. Nó nằm ngay đây rồi. Như vậy là ổn rồi đấy. Bước tiếp theo, mình sẽ thêm một ô code mới và gọi add user message.

> **EN [01:21]:** And to my list of messages, I'm going to pass in run tools with all the parts we got out of our initial response. So this is where we are going to run all those individual tools. And it's going to generate our list of tool result parts. And we're going to add those all into our conversation history inside of a user message. So once again, I'm going to run the cell and print out messages. So now I should see I've got my user, the assistant and user. And inside the assistant, I have my tool use requests. And inside the user message, I have my tool result responses. So now the very last thing we have to do is just take this list of messages and send it all off to Claude.

**VI [01:21]:** Và vào danh sách messages, mình sẽ truyền kết quả của run tools với toàn bộ các part nhận được từ phản hồi ban đầu. Đây chính là bước thực thi tất cả các tool riêng lẻ đó. Nó sẽ tạo ra danh sách các phần tool result, và chúng ta sẽ đưa hết vào lịch sử hội thoại bên trong một user message. Một lần nữa, mình sẽ chạy ô code này và in ra messages. Giờ thì bạn có thể thấy chúng ta đã có đầy đủ user, assistant và user. Bên trong assistant là các yêu cầu tool use, còn bên trong user message là các phản hồi tool result. Vậy việc cuối cùng chúng ta cần làm chỉ là lấy danh sách messages này và gửi toàn bộ cho Claude.

> **EN [02:01]:** So I'm going to add one more cell down here. And I'll get text and parts from calling chat with messages. And when we do this follow-up, we do have to include all the original tool schemas as well. If we don't include those tool schemas, Claude will end up being really confused and say, hey, wait a minute, I tried to call some tool named getCurrentDateTime, but where's the actual definition for that? So we need to make sure that we include that same list of schemas. So in other words, this right here. I'm going to copy that and just make sure that I added in. And then finally, I will print out text and run this and we'll see what we get.

**VI [02:01]:** Mình sẽ thêm một ô code nữa ở dưới đây. Mình sẽ lấy text và parts bằng cách gọi chat với messages. Và khi thực hiện lượt gọi tiếp theo này, chúng ta bắt buộc phải truyền kèm toàn bộ các tool schema ban đầu nữa. Nếu không có các tool schema đó, Claude sẽ bị bối rối và kiểu như: khoan đã, tôi vừa thử gọi một tool tên là getCurrentDateTime, nhưng định nghĩa thực sự của nó đâu rồi? Vì vậy, chúng ta cần đảm bảo truyền lại đúng danh sách schema đó — chính là đoạn này đây. Mình sẽ sao chép nó và đảm bảo đã thêm vào đầy đủ. Cuối cùng, mình sẽ in text ra, chạy ô code này và xem kết quả nhận được là gì.

> **EN [02:44]:** And hey, it worked. So I was able to print out the current date and time. Now, as we said at the very start of the series of videos, well, Claude already knows the current date, but it doesn't know the time. And so this is evidence that our tool is working absolutely correctly. We are 100% getting our time in there.

**VI [02:44]:** Và tuyệt vời, nó đã hoạt động rồi! Mình đã in ra được ngày và giờ hiện tại. Như chúng ta đã nói ngay từ đầu chuỗi video này, Claude vốn đã biết ngày hiện tại rồi, nhưng không biết giờ hiện tại. Và đây chính là bằng chứng cho thấy tool của chúng ta đang hoạt động hoàn toàn chính xác. Chúng ta chắc chắn 100% đã lấy được thông tin giờ đưa vào câu trả lời.
