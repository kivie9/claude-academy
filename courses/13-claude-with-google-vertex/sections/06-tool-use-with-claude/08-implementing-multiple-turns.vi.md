# 6.8 — Triển khai hội thoại nhiều lượt

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289182
- **Bản tiếng Anh gốc:** [`08-implementing-multiple-turns.en.md`](./08-implementing-multiple-turns.en.md)

---

Việc xây dựng một hệ thống hội thoại sử dụng tool đòi hỏi bạn phải triển khai một vòng lặp liên tục gọi Claude cho đến khi Claude ngừng yêu cầu dùng tool. Khi Claude không còn yêu cầu tool nữa, đó là tín hiệu cho thấy Claude đã có câu trả lời cuối cùng sẵn sàng gửi đến người dùng.

## Phát hiện yêu cầu gọi tool

Chìa khóa để biết Claude có muốn sử dụng tool hay không nằm ở trường `stop_reason` của tin nhắn phản hồi. Khi Claude quyết định cần gọi một tool, trường này sẽ được đặt thành `"tool_use"`. Điều này giúp bạn kiểm tra một cách gọn gàng xem có cần tiếp tục vòng lặp hội thoại hay không:

```
if response.stop_reason != "tool_use":
    break  # Claude is done, no more tools needed
```

## Vòng lặp hội thoại

Hàm hội thoại chính tuân theo một cấu trúc đơn giản:

```
def run_conversation(messages):
    while True:
        response = chat(messages, tools=[get_current_datetime_schema])
        add_assistant_message(messages, response)
        print(text_from_message(response))

        if response.stop_reason != "tool_use":
            break

        tool_results = run_tools(response)
        add_user_message(messages, tool_results)

    return messages
```

Vòng lặp này tiếp tục chạy cho đến khi Claude đưa ra câu trả lời cuối cùng mà không yêu cầu thêm bất kỳ tool nào.

## Xử lý nhiều tool call

Claude có thể yêu cầu nhiều tool trong cùng một phản hồi. Nội dung tin nhắn chứa một danh sách các block, và bạn cần xử lý riêng từng tool use block:

Hàm `run_tools` xử lý việc này bằng cách lọc ra các tool use block và xử lý từng block một:

```
def run_tools(message):
    tool_requests = [
        block for block in message.content if block.type == "tool_use"
    ]
    tool_result_blocks = []

    for tool_request in tool_requests:
        # Process each tool request...
```

## Các tool result block

Với mỗi tool use block, bạn cần tạo một tool result block tương ứng. Các block này có những trường bắt buộc cụ thể:

Tool result block phải chứa cùng ID với tool use block ban đầu, nhưng nằm trong trường `tool_use_id`:

```
tool_result_block = {
    "type": "tool_result",
    "tool_use_id": tool_request.id,
    "content": json.dumps(tool_output),
    "is_error": False
}
```

## Xử lý lỗi

Để thực thi tool ổn định, bạn cần xử lý các lỗi có thể xảy ra. Khi một tool bị lỗi, bạn vẫn cần trả về một tool result block, nhưng kèm theo thông tin lỗi:

```
try:
    tool_output = run_tool(tool_request.name, tool_request.input)
    tool_result_block = {
        "type": "tool_result",
        "tool_use_id": tool_request.id,
        "content": json.dumps(tool_output),
        "is_error": False
    }
except Exception as e:
    tool_result_block = {
        "type": "tool_result",
        "tool_use_id": tool_request.id,
        "content": f"Error: {e}",
        "is_error": True
    }
```

## Định tuyến tool có khả năng mở rộng

Để hỗ trợ nhiều tool, hãy tạo một hàm điều phối (routing function) riêng thay vì hardcode tên tool:

```
def run_tool(tool_name, tool_input):
    if tool_name == "get_current_datetime":
        return get_current_datetime(**tool_input)
    elif tool_name == "other_tool":
        return other_tool_function(**tool_input)
    # Add more tools as needed
```

Cách tiếp cận này giúp bạn dễ dàng bổ sung tool mới mà không cần sửa đổi logic hội thoại cốt lõi.

## Quy trình hoàn chỉnh

Quy trình hội thoại nhiều lượt hoàn chỉnh hoạt động như sau:

- Gửi tin nhắn của người dùng tới Claude kèm theo các tool khả dụng

- Claude phản hồi bằng văn bản và/hoặc các tool use block

- Thực thi mọi tool được yêu cầu và tạo các tool result block

- Gửi lại kết quả tool cho Claude dưới dạng một user message

- Lặp lại cho đến khi Claude đưa ra phản hồi cuối cùng không kèm yêu cầu gọi tool nào

Cách làm này tạo ra trải nghiệm liền mạch, cho phép Claude thực hiện nhiều tool call qua nhiều lượt hội thoại để thu thập đầy đủ thông tin cần thiết trước khi đưa ra câu trả lời cuối cùng toàn diện cho người dùng.

#### Tải xuống

- [001_tools_008.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289182) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Sau khi đã hoàn tất phần tái cấu trúc đó, chúng ta sẽ bắt đầu triển khai một hàm tương tự như hàm run conversation này. Thực tế, phần triển khai thật của chúng ta sẽ trông gần như giống hệt những gì bạn thấy ở phía bên phải đây. Hãy nhớ rằng mục tiêu cốt lõi của hàm này là liên tục gọi Claude cho đến khi Claude không còn yêu cầu sử dụng tool nữa. Khi Claude không còn yêu cầu dùng tool, đó là dấu hiệu cho thấy Claude đã có câu trả lời cuối cùng sẵn sàng để gửi lại cho người dùng. Và điều đầu tiên bạn cần nắm rõ ở đây là làm thế nào để biết Claude có muốn sử dụng tool hay không. Bạn có thể xem trực tiếp tin nhắn phản hồi và kiểm tra xem bên trong có tool use block nào không, nhưng có một cách tiện hơn một chút. Quay lại trong notebook, tôi sẽ chạy lại ví dụ nhỏ dùng trực tiếp client messages create, thay vì dùng hàm chat của chúng ta. Chạy xong, đây là tin nhắn phản hồi thu được. Ngay bên trong này, bạn sẽ thấy có một trường tên là Stop Reason và nó đang được gán chuỗi tool underscore use.

**[00:55]** Để tôi giải thích thêm một chút về trường này. Trường này cho biết lý do vì sao Claude quyết định dừng tạo thêm văn bản. Giá trị tool use hiện tại là dấu hiệu cho thấy Claude đã quyết định cần phải gọi một tool. Vì vậy, nếu tin nhắn phản hồi — tức là assistant message mà bạn nhận lại từ Claude — có stop reason là tool use, thì đó là dấu hiệu rất rõ ràng và trực tiếp rằng Claude muốn dùng tool. Vẫn có một số giá trị khác cho stop reason mà bạn hoàn toàn có thể kiểm tra, nhưng chắc chắn giá trị bạn sẽ kiểm tra nhiều nhất là tool use. Đó là cách chúng ta sẽ triển khai câu lệnh if nhỏ ngay tại đó. Được rồi, hãy quay lại notebook để bắt đầu triển khai hàm run conversation này. Tôi sẽ xóa cell vừa rồi vì nó chỉ dùng để minh họa. Giờ tôi sẽ định nghĩa hàm run conversation. Hàm này nhận vào một danh sách tin nhắn, sau đó chúng ta sẽ thiết lập vòng lặp. Bên trong vòng lặp, chúng ta sẽ nhận phản hồi bằng cách gọi Claude thông qua hàm chat vừa được nâng cấp để hỗ trợ tool. Tôi sẽ truyền vào danh sách tin nhắn cùng với các tool mà Claude có thể gọi. Trong trường hợp này, hiện tại chúng ta mới chỉ có một

**[02:00]** tool, nên tôi sẽ thêm nó ngay đây — đó là schema get current date time của chúng ta. Tiếp theo, tôi sẽ lấy phản hồi nhận được và thêm vào lịch sử hội thoại bằng hàm add assistant message vừa được nâng cấp. Sau đó tôi sẽ in phản hồi đó ra bằng hàm text from message mà chúng ta vừa viết. Tôi in ra như vậy để chúng ta nắm được Claude đang làm gì. Vậy là tôi sẽ in kết quả text from message với response. Rồi, giờ đến phần chúng ta sử dụng stop reason. Chúng ta cần xem xét tin nhắn vừa nhận lại từ Claude để biết Claude có muốn dùng tool hay không. Nếu không muốn dùng tool, chúng ta sẽ thoát ngay khỏi vòng lặp while này. Vậy nên ta viết: nếu response chấm stop underscore reason khác tool underscore use, thì đó là dấu hiệu cho thấy Claude đã hoàn thành và không cần dùng thêm tool nào nữa, nên ta sẽ break ngay lập tức.

**[02:58]** Nếu đi qua được câu lệnh if đó, ta biết rằng Claude muốn gọi tool. Vì vậy ngay sau đây chúng ta sẽ viết một hàm mới đặt tên là Run Tools, và truyền vào tin nhắn vừa nhận lại từ Claude. Mục tiêu của Run Tools là duyệt qua toàn bộ các tool use block bên trong tin nhắn này và chạy tool phù hợp cho từng block. Tôi sẽ định nghĩa hàm Run Tools trong một cell mới ngay phía trên Run Conversation. Ở đây, tôi sẽ tạo hàm Run Tools nhận vào một tin nhắn duy nhất. Hàm này sẽ hơi lắt léo một chút khi viết vì bạn phải giả định rằng bên trong có thể chứa nhiều tool call. Hãy để tôi cho bạn xem một sơ đồ để đảm bảo thật rõ ràng những gì cần diễn ra bên trong run tools. Nhắc nhanh lại một chút: bất cứ khi nào Claude trả về một assistant message, bên trong có thể chứa nhiều hơn một tool use block, như chúng ta đã thấy trước đó. Chẳng hạn, nếu ban đầu bạn yêu cầu Claude tính 10 cộng 10 và 30 cộng 30, Claude có thể gửi lại hai tool use block riêng biệt: một block yêu cầu chạy tool máy tính để tính 10 cộng 10, và

**[04:01]** tool use block thứ hai có thể yêu cầu bạn tính 30 cộng 30. Vì vậy chúng ta cần thiết kế hàm run tools này với giả định có thể có nhiều hơn một tool use block. Cách hàm này hoạt động sẽ như sau: chúng ta sẽ kiểm tra tin nhắn vừa nhận được, cụ thể là thuộc tính content trên đó. Hãy nhớ rằng thuộc tính content sẽ là một danh sách các block. Bên trong đó có thể có một text block cho biết Claude đang suy nghĩ hay đang làm gì. Chúng ta không cần quan tâm nhiều đến text block đó nên tôi sẽ xóa nó khỏi sơ đồ này. Khi ấy, chúng ta chỉ còn lại hai — hoặc thậm chí nhiều hơn — các tool use block riêng biệt. Vì thế, bên trong hàm RunTools này, chúng ta sẽ duyệt qua tất cả các tool use block nhận được. Và với mỗi block, chúng ta sẽ chạy tool được chỉ định cùng các tham số đầu vào tương ứng. Cụ thể, ta sẽ xem trường name ngay tại đây, tìm hàm tool phù hợp để chạy, rồi thực thi nó với đầu vào đã cho.

**[04:54]** Sau đó, chúng ta sẽ lấy toàn bộ đầu ra từ từng lần chạy tool này và ghép chúng thành các tool result block riêng biệt. Hãy nhớ rằng tool result block là cách chúng ta truyền kết quả chạy tool ngược lại cho Claude. Khi đã tạo xong tất cả các tool result block này, chúng ta sẽ gộp chúng lại thành một danh sách và trả về từ hàm `run_tools`. Được rồi, hãy thử triển khai phần này nhé. Tôi biết phần này hơi rối và có khá nhiều thứ diễn ra cùng lúc, nhưng bản thân đoạn code thực ra không phức tạp như vẻ ngoài ban đầu đâu. Quay lại đây, bên trong hàm `run_tools`, việc đầu tiên tôi sẽ làm là kiểm tra thuộc tính `content` của message này. Đó chính là danh sách các block.

**[05:32]** Và tôi sẽ chỉ trích xuất các tool use block. Vậy nên tôi sẽ viết `tool_requests` bằng `[block for block in message.content if block.type == "tool_use"]`. Một lần nữa, đây chỉ là một thao tác lọc đơn giản. Chúng ta chỉ lấy các tool use block vì đó là những block duy nhất mà chúng ta quan tâm. Và tôi đặt tên biến này là `tool_requests` vì tôi thấy nó dễ hiểu hơn một chút so với `tool_use`. Đây chính là các yêu cầu từ Claude đề nghị chúng ta sử dụng một tool. Tiếp theo, tôi sẽ tạo một danh sách rỗng tên là `tool_result_blocks`. Danh sách này sau cùng sẽ chứa tất cả các kết quả tool mà chúng ta tạo ra. Sau đó, tôi sẽ duyệt qua toàn bộ các `tool_request` này.

**[06:16]** Với vòng lặp duyệt qua các tool request, lúc này bạn đang xử lý từng yêu cầu gọi tool riêng lẻ. Đây là bước bạn cần chạy tool được chỉ định với các input đã cung cấp. Ta biết được cần chạy tool nào dựa vào thuộc tính `name` này. Vì vậy ta sẽ kiểm tra: nếu `toolrequest.name` bằng `get current date time`, thì chạy hàm `get current date time` với `**` các input từ tool request (`tool_request.input`). Hàm này sẽ trả về một phần tool output, và giờ ta sẽ dùng tool output đó để tạo một tool result block hoàn toàn mới.

**[06:59]** Cũng đã khá lâu kể từ lần trước chúng ta sử dụng tool result block, nên hãy cùng ôn lại nhanh xem nó gồm những gì nhé. Ở phía bên trái là một tool use block — đây là thứ chúng ta đang làm việc cùng, tức là yêu cầu sử dụng tool từ Claude. Còn ở phía bên phải là một tool result block — đây là phản hồi mà chúng ta tạo ra để trả lời yêu cầu chạy tool của Claude. Hãy nhớ rằng một tool result block có một vài thuộc tính khác nhau mà ta cần gán giá trị. Đầu tiên, nó cần có `tool_use_id`, giá trị này phải khớp hoàn toàn với `id` từ tool use block đã kích hoạt việc chạy tool đó. Lưu ý rằng ở phía bên trái, trường này tên là `id`, còn trong tool result block thì nó là một thuộc tính hoàn toàn khác tên là `tool_use_id`, nhưng giá trị của chúng phải giống hệt nhau. Tiếp theo, `content` sẽ là kết quả đầu ra từ lần chạy tool — tức là từ hàm tool thực tế. Ta chỉ cần đảm bảo mã hóa nó thành một chuỗi (string) là ổn. Ngoài ra, ta cũng có thể thêm thuộc tính tùy chọn `is_error` nếu có lỗi xảy ra khi chạy tool. Và cuối cùng, ta cần thêm thuộc tính `type` có giá trị là `tool_result`. Rồi, quay lại phần code ở đây,

**[08:03]** bây giờ khi đã có tool output, chúng ta sẽ tạo tool result block với đầy đủ các thuộc tính vừa nhắc ở trên: `type` là `tool_result`, `tool_use_id` là `tool_request.id`, và `content` — mình sẽ lấy bất kỳ kết quả nào nhận được từ tool rồi mã hóa sang JSON bằng `json.dumps`. Mình cần đảm bảo đã `import json`, nên sẽ thêm dòng import đó ở đầu cell này. Xong rồi. Cuối cùng là `is_error`: tạm thời mình sẽ đặt là `False`, và ngay sau đây chúng ta sẽ bổ sung cơ chế xử lý lỗi chặt chẽ hơn. Khi đã tạo xong tool result block, ta sẽ thêm nó vào danh sách các tool result block bằng cách gọi `append` để đưa tool result block vào danh sách đó.

**[09:10]** Và cuối cùng, ở bên ngoài vòng lặp `for`, mình sẽ trả về danh sách các tool result block. Được rồi, đây là bước khởi đầu cho hàm `run tools` của chúng ta. Ít nhất bạn đã hình dung được hàm này làm gì: nó lọc ra tất cả các tool use block, với mỗi block sẽ chạy hàm tool tương ứng rồi đưa kết quả vào một tool result block, gom toàn bộ kết quả lại và trả về danh sách đó. Bây giờ, ta sẽ bổ sung nhanh hai cải tiến cho hàm này. Đầu tiên là cải thiện phần xử lý lỗi. Hiện tại chúng ta luôn mặc định rằng không có lỗi xảy ra, điều đó chắc chắn không chính xác. Có thể sẽ có trường hợp gặp lỗi khi chạy hàm tool. Vì vậy mình sẽ sửa lại một chút ngay tại đây để bắt mọi lỗi có thể phát sinh trong lúc chạy tool, bằng cách bọc đoạn code đó trong khối `try...except`. Mình chỉnh lại phần thụt đầu dòng như thế này. Và khi chương trình rơi vào nhánh `except` bên dưới, ta vẫn muốn tạo một tool result block rồi

**[10:14]** thêm nó vào danh sách này. Nhưng lúc này `is_error` cần có giá trị là `True`. Và ta cũng nên lấy thông báo lỗi đưa vào trường `content` ngay tại đây để Claude hiểu rõ hơn lỗi gì vừa xảy ra. Vì vậy mình sẽ sao chép phần tạo tool result block ở trên và dán xuống bên trong khối `except`, đổi `is_error` thành `True`, còn với `content` thì mình dùng một f-string để truyền thông báo lỗi cùng biến `e`. Nhắc lại, việc này giúp cung cấp thông tin ngược lại cho Claude để nó hiểu lý do xảy ra lỗi. Và hãy nhớ rằng mỗi khi có lỗi, Claude có thể thử gọi lại tool của bạn với các tham số hợp lý hơn hoặc đúng định dạng hơn. Rồi, đó là cải tiến thứ nhất. Giờ là cải tiến thứ hai: hiện tại ta mới chỉ xét một loại tool duy nhất là `get current date time`. Hãy nhớ rằng về sau chúng ta có thể có nhiều tool khác nhau. Ngoài `get current date time`, sau này ta sẽ hỗ trợ thêm tool cộng khoảng thời gian vào ngày giờ (`add duration to date time`) và đặt lời nhắc (`set reminder`), thậm chí sau đó còn thêm một tool nữa. Vì vậy nếu cứ dùng cách viết hiện tại — một câu lệnh `if` chỉ

**[11:17]** kiểm tra riêng `get current date time` — thì sẽ không dễ mở rộng chút nào. Do đó, để xác định cần chạy tool nào và thực thi nó, mình sẽ tạo thêm một hàm trợ giúp (helper function) ngay phía trên `run tools` và đặt tên là `run tool`. Hàm này sẽ nhận vào tên tool (`tool_name`) và input cho tool đó (`tool_input`). Bên trong hàm, ta sẽ viết một loạt câu lệnh `if` hoặc phép kiểm tra để xác định hàm tool nào cần chạy, thực thi nó và trả về kết quả. Chẳng hạn, nếu tên tool là `get current date time`, thì mình sẽ `return` kết quả của hàm `get current date time` với tham số `**tool_input`.

**[11:57]** Với cách tiếp cận này, nếu sau này chúng ta thêm các tool mới, ta chỉ cần bổ sung thêm các nhánh kiểm tra `if` ngay tại đây. Tức là nếu `tool_name` khớp với bất kỳ tool nào khác mà chúng ta có, ta có thể chạy hàm tool tương ứng đó. Chỉ một chút nữa thôi chúng ta sẽ quay lại `run_tool` và bổ sung thêm vài tool nữa. Được rồi, giờ để sử dụng hàm đó, tôi sẽ quay xuống dưới đây. Tôi sẽ chỉnh lại thụt lề cho khối lệnh gồm `try`, `except` và `tool_result` ngay tại đó. Tôi sẽ xóa câu lệnh `if` đi rồi thay `get_current_datetime` ở đây bằng `run_tool`, và truyền vào đó `tool_request.name` cùng `tool_request.input`.

**[12:36]** Xong rồi đấy. Được rồi, đợt refactor này hơi vất vả một chút, nhưng đây chính là hàm `run_tools` của chúng ta. Không cần chỉnh sửa thêm gì nữa, nó sẽ hoạt động rất ổn. Và chúng ta cũng đã hoàn thiện hàm `run_tool`, cũng chạy rất trơn tru. Vậy nên việc cuối cùng chúng ta cần làm bây giờ là quay xuống hàm `run_conversation` và gọi sử dụng `run_tools`. Đây là chỗ gọi `run_tools` ngay tại đây. Giờ `run_tools` sẽ trả về danh sách các tool result block, tức là ta nhận được `tool_results`. Tôi sẽ thêm nó vào lịch sử hội thoại bằng cách gọi `add_user_message` với `messages` và `tool_results`. Sau đó ở bên ngoài vòng lặp `while` — tôi đảm bảo mình đặt nó ngoài `while` — tôi sẽ `return` danh sách `messages`. Vậy là xong. Bây giờ hàm `run_conversation` này đã bao trọn toàn bộ vòng lặp mà chúng ta đã thảo luận: mỗi khi đi vào `run_conversation`, chúng ta sẽ gọi Claude và nhận về một assistant message.

**[13:35]** Nếu assistant message có yêu cầu gọi bất kỳ tool nào, chúng ta sẽ đi tiếp qua câu lệnh `if` đó. Chúng ta sẽ chạy các tool đó, lấy kết quả, và thêm chúng vào danh sách `messages` dưới dạng một user message. Sau đó, chúng ta quay lại đầu vòng lặp `while` và gọi Claude thêm một lần nữa kèm theo danh sách tool result nằm trong các message đó. Chúng ta sẽ lặp đi lặp lại quy trình này cho đến khi Claude không còn yêu cầu tool use nữa. Đến đây là lúc hy vọng mọi thứ sẽ hoạt động trơn tru. Chúng ta sẽ thử kiểm tra nhanh ngay bên dưới. Mình sẽ tạo một danh sách `messages`, thêm vào đó một user message, và yêu cầu Claude làm một việc có khả năng sẽ cần đến hai tool call riêng biệt. Cụ thể, mình sẽ hỏi Claude thời gian hiện tại theo định dạng giờ-giờ-phút, và tương tự với định dạng giây. Về lý thuyết, Claude có thể sẽ tách yêu cầu này thành hai tool call riêng biệt. Tiếp theo, mình sẽ gọi `run conversation` và truyền danh sách `messages` vào. Mình sẽ chạy lại toàn bộ các cell trong notebook này vì chúng ta vừa thay đổi rất nhiều thứ, nên mình sẽ chạy tất cả (Run All) rồi cùng xem phản hồi nhận được.

**[14:40]** Có vẻ đây chính xác là câu trả lời đúng rồi, nhưng mình muốn xem kỹ danh sách `messages` để thực sự hiểu chuyện gì đang diễn ra. Ban đầu, chúng ta có user message. Sau đó, chúng ta nhận được phản hồi đầu tiên từ Claude, bao gồm một text block và một tool use block — một lần nữa lại là một message có nhiều block bên trong. Đây là lý do vì sao việc đảm bảo toàn bộ code của chúng ta xử lý đúng nhiều block khác nhau lại quan trọng đến vậy. Trong message đầu tiên này, có một tool use block mà ở đó Claude đang tìm cách lấy thời gian hiện tại theo định dạng phút. Sau đó, chúng ta phản hồi lại bằng một tool result. Và đây mới là phần thú vị: Claude quyết định thực hiện tiếp một tool call thứ hai gửi về cho chúng ta. Ở lần gọi thứ hai này, không còn phần text nào nữa, điều này một lần nữa nhấn mạnh tầm quan trọng của việc xử lý đúng nhiều phần tool khác nhau trong cùng một message. Bên trong message thứ hai này, chúng ta có một tool use block; lúc này Claude đang thử gọi `get current daytime` theo định dạng giây. Sau đó, chúng ta gửi kết quả trở lại cho Claude, và nhận được phản hồi cuối cùng từ Claude chỉ có một text block nói rằng: đây là câu trả lời cho câu hỏi ban đầu của bạn. Đây thực sự là một kết quả hoàn hảo, thể hiện rõ nét từng

**[15:43]** bước mà chúng ta vừa đi qua: toàn bộ quy trình chạy hội thoại cho đến khi có được một phản hồi không còn yêu cầu tool use nữa. Và trong hàm `run tools`, điều quan trọng là phải kiểm tra tất cả các block nhận về, tách riêng các tool use block ra, chạy tool tương ứng cho từng block đó, đóng gói phản hồi thành một tool result, rồi gửi toàn bộ các tool result khác nhau trở lại cho Claude. Video này khá dài và có lẽ hơi khó hiểu một chút, nhưng giờ đây chúng ta đã có một ví dụ xuất sắc về **multi-turn tool calling** (gọi tool qua nhiều lượt). Việc cuối cùng chúng ta cần làm trong dự án này là đảm bảo có thể hỗ trợ nhiều tool khác nhau. Chúng ta cũng cần thêm phần hỗ trợ cho tool `adoration to daytime` và tool `set reminder` nữa.
