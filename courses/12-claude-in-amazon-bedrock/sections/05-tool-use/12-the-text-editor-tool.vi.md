# 5.12 — Công cụ Text Editor

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool
- **Bản tiếng Anh gốc:** [`12-the-text-editor-tool.en.md`](./12-the-text-editor-tool.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã thiết lập/model đã được cập nhật trên Claude Academy:
> ```python
> # For Claude 4 and later models
> text_editor = "text_editor_20250728"
>
> # For earlier Claude models
> text_editor = "text_editor_20250124"
>
> def run_tool(tool_name, tool_input):
>     if tool_name == "str_replace_based_edit_tool":
>         command = tool_input.get("command", "")
>         if command == "view":
>             path = tool_input.get("path", "")
>             return text_editor_tool.view(path)
>         elif command == "str_replace":
>             path = tool_input.get("path", "")
>             old_str = tool_input.get("old_str", "")
>             new_str = tool_input.get("new_str", "")
>             return text_editor_tool.str_replace(path, old_str, new_str)
>         # ... handle other commands
> ```

Lưu ý quan trọng: Bạn có thể xem các tool ID mới nhất cho công cụ Text Editor trong tài liệu của AWS tại đây: [https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-tool-use.html#model-parameters-anthropic-anthropic-defined-tools](https://docs.aws.amazon.com/bedrock/latest/userguide/model-parameters-anthropic-claude-messages-tool-use.html#model-parameters-anthropic-anthropic-defined-tools)

Text Editor Tool là tính năng tích hợp sẵn của Claude, cho phép Claude truy cập hệ thống tệp (file system) và chỉnh sửa văn bản. Khác với các tool thông thường mà bạn phải tự viết cả schema lẫn phần triển khai (implementation), Claude đã biết sẵn cách gửi yêu cầu thao tác soạn thảo văn bản — bạn chỉ cần xử lý các yêu cầu đó.

## Công cụ Text Editor làm được gì

Công cụ này cho phép Claude làm việc với các tệp và thư mục giống như một kỹ sư phần mềm:

- Xem nội dung tệp hoặc thư mục

- Xem các khoảng dòng cụ thể trong tệp

- Thay thế văn bản trong tệp

- Tạo tệp mới

- Chèn văn bản tại các số dòng cụ thể

- Hoàn tác (undo) các chỉnh sửa gần đây

## Cách hoạt động

Text Editor Tool khác với các custom tool ở chỗ chỉ có phần JSON schema được tích hợp sẵn trong Claude. Bạn vẫn phải tự cung cấp phần triển khai thực tế.

Khi tạo custom tool, bạn phải viết cả hai phía: schema để mô tả công cụ cho Claude, và hàm thực thi công việc đó. Với Text Editor Tool, Claude đã có sẵn schema, nhưng bạn vẫn phải viết các hàm để xử lý những yêu cầu xem, chỉnh sửa hoặc tạo tệp từ Claude.

## Thiết lập công cụ

Để sử dụng Text Editor Tool, bạn cần cung cấp tên tool cụ thể tùy theo phiên bản Claude:

```
# For Claude 3.7
text_editor = "text_editor_20250124"

# For Claude 3.5
text_editor = "text_editor_20241022"
```

Bạn cũng sẽ cần chỉnh sửa hàm chat của mình để nhận tham số text editor và đưa nó vào cấu hình model.

## Các lệnh của công cụ

Khi muốn sử dụng trình soạn thảo văn bản, Claude sẽ gửi lại các yêu cầu tool use kèm theo những lệnh cụ thể:

Phần triển khai của bạn cần xử lý cả năm lệnh này. Dưới đây là cấu trúc cơ bản để xử lý các yêu cầu đó:

```
def run_tool(tool_name, tool_input):
if tool_name == "str_replace_editor":
command = tool_input.get("command", "")
if command == "view":
path = tool_input.get("path", "")
return text_editor_tool.view(path)
elif command == "str_replace":
path = tool_input.get("path", "")
old_str = tool_input.get("old_str", "")
new_str = tool_input.get("new_str", "")
return text_editor_tool.str_replace(path, old_str, new_str)
# ... handle other commands
```

## Ví dụ: Phân tích tệp

Dưới đây là cách công cụ này hoạt động trong thực tế. Khi bạn yêu cầu Claude "Viết một câu mô tả đoạn mã trong tệp ./main.py", quá trình sau sẽ diễn ra:

Claude gửi một yêu cầu tool use với `{"command": "view", "path": "./main.py"}`. Máy chủ của bạn sử dụng class TextEditorTool để đọc tệp và trả về nội dung. Sau đó, Claude đưa ra phần phân tích dựa trên mã nguồn vừa đọc được.

## Ứng dụng thực tế

Về cơ bản, Text Editor Tool biến Claude thành một trợ lý lập trình có khả năng:

- Đọc mã nguồn hiện có và đưa ra phân tích

- Tạo tệp và hàm mới

- Chỉnh sửa mã nguồn hiện có

- Thiết lập các tệp kiểm thử (test)

- Tái cấu trúc (refactor) mã nguồn trên nhiều tệp

Ví dụ, bạn có thể yêu cầu Claude "viết một hàm tính số pi đến chữ số thứ 5 trong main.py, sau đó tạo tệp test.py để kiểm thử hàm đó." Claude sẽ đọc tệp hiện có, thêm hàm mới, tạo tệp kiểm thử và viết các test toàn diện — tất cả đều tự động thông qua các lệnh của text editor.

Điều này cho phép bạn xây dựng các công cụ phát triển phần mềm ứng dụng AI tương tự như những trình soạn thảo mã hiện đại tích hợp AI, nơi bạn có thể yêu cầu thay đổi mã nguồn và để chúng được áp dụng trực tiếp vào hệ thống tệp của mình.

#### Tải xuống

- [005_text_editor_tool.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276767) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video

**[00:00]** Như chúng ta đã thấy ở phần trước của học phần này, thông thường bạn và tôi — với vai trò lập trình viên — phải tự viết tất cả các tool khác nhau mà mình muốn truyền cho Claude. Nhưng có một tool mà Claude có sẵn quyền truy cập theo mặc định. Nó được gọi là text editor tool và được tích hợp trực tiếp vào Claude. Công cụ này mang lại cho Claude rất nhiều khả năng, bao quát hầu hết mọi thao tác bạn có thể làm trong một trình soạn thảo văn bản tiêu chuẩn. Chẳng hạn, công cụ này cho phép Claude mở tệp hoặc thư mục và đọc nội dung. Nó có thể xem các đoạn văn bản cụ thể trong tệp, thêm hoặc thay thế văn bản, tạo tệp mới, và thậm chí hoàn tác (undo).

**[00:37]** Về cơ bản là mọi thao tác bạn thường thực hiện trong một trình soạn thảo văn bản thông thường. Điều này mở rộng đáng kể năng lực của Claude và gần như ngay lập tức giúp Claude có thể hoạt động như một kỹ sư phần mềm. Tuy nhiên, việc hiểu rõ text editor tool có thể hơi gây nhầm lẫn một chút. Vì vậy, tôi muốn cùng bạn đi qua một vài sơ đồ để làm rõ công cụ này làm gì cho bạn, và bạn với tôi cần phải làm gì để thực sự sử dụng được nó trong một dự án. Điều đầu tiên cần hiểu ở đây là chỉ có phần JSON schema thực sự được tích hợp sẵn vào Claude. Để tôi giải thích rõ hơn ý này. Hãy nhớ rằng khi muốn sử dụng tool, chúng ta thực chất phải tự viết hai phần riêng biệt.

**[01:16]** Đầu tiên, ở phía bên trái, chúng ta phải viết đặc tả JSON schema. Phần này được cung cấp cho Claude để cho Claude biết về một tool có thể sử dụng và tất cả các tham số mà tool đó yêu cầu. Sau đó, ở phía bên phải, chúng ta phải viết phần triển khai hàm (function implementation) tương ứng với JSON schema đó. Đây là những hàm thực tế được cài đặt trong codebase của chúng ta, sẽ được gọi khi Claude muốn sử dụng tool. Như vậy, chúng ta thực sự phải viết cả hai phía: vừa viết JSON schema, vừa viết hàm thực thi tool. Còn khi sử dụng text editor tool, thứ duy nhất được cung cấp sẵn hay tích hợp sẵn vào Claude là phần JSON schema — tức là tập hợp các chỉ dẫn cho Claude biết cách sử dụng công cụ này.

**[02:01]** Bạn và tôi vẫn phải cung cấp phần triển khai thực tế để xử lý mọi yêu cầu sử dụng text editor tool từ Claude. Phần đó không có sẵn mà là thứ chúng ta phải tự viết trong codebase của mình. Nói cách khác, bất cứ khi nào Claude quyết định thực hiện một việc như tạo tệp mới và gửi lại cho chúng ta một phần tử tool use nói rằng "Tôi muốn tạo một tệp mới", chúng ta phải cung cấp một hàm thực tế để tạo tệp mới đó ở đâu đó trên ổ cứng. Vì vậy, nói một cách dễ hiểu thì dùng text editor tool không hoàn toàn "miễn phí". Nó đòi hỏi một chút công sức từ phía chúng ta vì phải tự viết một vài hàm khác nhau. Bây giờ, hãy chuyển sang Jupyter notebook để chạy thử công cụ này và xem cách chúng ta viết một số hàm đó như thế nào.

**[02:44]** Được rồi, quay lại trình soạn thảo của mình, tôi đã mở một notebook mới có tên là 005 text editor tool. Trong cell đầu tiên, tôi có sẵn một số đoạn mã thiết lập quen thuộc. Để sử dụng text editor tool, có một bước thiết lập hơi lắt léo một chút. Hãy nhớ rằng cuối cùng chúng ta cần cung cấp tên của các tool khác nhau mà mình muốn cho phép Claude sử dụng. Để dùng text editor tool, chúng ta phải truyền các chuỗi ID rất cụ thể khi gửi request tới AWS Bedrock. Sẽ có các tên tool khác nhau cho text editor tùy thuộc vào phiên bản model chính xác mà bạn đang sử dụng. Nếu bạn dùng Claude 3 Sonnet, bạn cần đặt biến text editor thành đúng chuỗi ở ngay đây. Còn nếu bạn dùng Claude 3 Haiku, bạn sẽ comment dòng đó lại và bỏ comment dòng còn lại.

**[03:32]** Nếu bạn đang sử dụng một phiên bản Claude mới hơn hai phiên bản tôi đang hiển thị ở đây thì hoàn toàn ổn. Hy vọng tôi sẽ có thể cập nhật notebook này cho bạn. Nếu không, bạn có thể tìm kiếm nhanh trong tài liệu của AWS Bedrock để lấy chuỗi mới cần dùng tại đây. Hiện tại, tôi đang dùng Claude 3 Sonnet nên tôi sẽ comment dòng kia lại và bỏ comment dòng này như thế này, rồi chạy cell. Ở cell tiếp theo bên dưới là một số hàm trợ giúp (helper function) quen thuộc mà chúng ta đã dùng xuyên suốt khóa học này, như add user message hay add assistant message. Tôi đã chỉnh sửa hàm chat một chút để chấp nhận thêm một từ khóa text editor mới — chính là tên hay ID của text editor mà chúng ta vừa xem lúc nãy. Nếu giá trị này được cung cấp, một số cấu hình bổ sung sẽ được đưa vào trường additional model request fields trong params mà chúng ta gửi tới phương thức converse.

**[04:23]** Ở cell tiếp theo bên dưới, có một class tên là text editor tool. Class này bao gồm tất cả các phương thức cần thiết để sử dụng công cụ text editor. Nói cách khác, class này chính là mảnh ghép còn thiếu ở đây. Hãy nhớ rằng như tôi vừa nói với bạn, thông thường chúng ta phải viết code để xử lý toàn bộ các yêu cầu từ Claude khi nó thực sự muốn dùng công cụ text editor. Tôi đã viết sẵn phần code đó cho bạn ngay bên trong notebook này. Nếu cuộn xuống một chút, bạn sẽ thấy bên trong class này có các phương thức để thực hiện những việc như xem nội dung của một file hoặc một thư mục. Ngoài ra còn có các phương thức để thay thế chuỗi trong file, tạo file mới, v.v. Mọi thứ đều đã được tổng hợp sẵn cho bạn trong cell này. Giờ thì không chần chừ nữa, tôi muốn minh họa cho bạn cách công cụ này hoạt động. Tôi sẽ mở trình duyệt thư mục ở phía bên trái, tìm thư mục chứa notebook hiện tại. Sau đó, ngay trong cùng thư mục đó, tôi sẽ tạo một file mới tên là main.py. Và bên trong file đó, tôi sẽ

**[05:24]** viết một hàm rất đơn giản. Tôi sẽ viết def hello, và bên trong đó in ra "hi there". Sau đó tôi lưu file đó lại, quay trở lại notebook. Và ở cell cuối cùng bên dưới này, tôi sẽ thêm một user message mở đầu. Bên trong đó, tôi đưa vào prompt yêu cầu viết một câu mô tả đoạn code trong file ./main.py. Giờ tôi sẽ chạy cell này và xem chúng ta nhận được phản hồi như thế nào từ Claude. Trong phản hồi này, rất rõ ràng là nó đã mở được nội dung của file đó và đọc đoạn code bên trong, vì nó nói rất rành mạch rằng tôi đã mở file đó lên.

**[06:06]** Và có vẻ như trong đó có một hàm tên là hello, in ra lời chào "hi there". Giờ thì để thực sự hiểu những gì đang diễn ra ở hậu trường, tôi khuyến khích bạn đọc phần message log ở bên dưới này — tức là quá trình trao đổi qua lại giữa Claude và notebook của chúng ta. Hãy cùng xem một sơ đồ để hiểu rõ hơn những gì thực sự được trao đổi ở đây. Đầu tiên, chúng ta gửi đi prompt ban đầu cho Claude, yêu cầu nó viết một câu mô tả đoạn code bên trong file đó. Claude sẽ lập tức nhận ra rằng nó cần đọc nội dung của file. Sau đó, Claude sẽ phản hồi bằng một assistant message có chứa phần tool use với cấu trúc như thế này bên trong. Cụ thể, đó sẽ là một dictionary có command là view và path là ./main.py. Đoạn code đang chạy trong notebook của chúng ta sẽ tự động tiếp nhận cấu trúc nhỏ gọn đó và hiểu rằng Claude muốn xem nội dung của file main.py. Vì vậy, code trong notebook sẽ sử dụng class mà tôi vừa giới thiệu với bạn — class text editor tool — và một phương thức cụ thể bên trong gọi là phương thức view để mở file đó ra và đọc nội dung. Sau khi đọc xong nội dung, chúng ta sẽ

**[07:08]** gửi lại một user message bao gồm phần tool result có dạng như thế này. Nó sẽ chứa đoạn văn bản chính xác lấy từ file đó để gửi cho Claude. Và lúc này, Claude đã có mọi thông tin cần thiết để trả lời prompt ban đầu của chúng ta, đó là viết một câu mô tả đoạn code bên trong file đó. Vì vậy, Claude sẽ gửi lại một assistant message tiếp theo như thế này với một phần text duy nhất bên trong. Chúng ta có thể dễ dàng kiểm chứng đúng là quy trình này đã diễn ra bằng cách nhìn vào message log. Ngay tại đây, bạn sẽ thấy assistant message phản hồi ngay lập tức kèm theo tool use yêu cầu command là view và path là ./main.py. Sau đó, chúng ta phản hồi lại bằng phần tool result chứa nội dung của file đó. Và đây là assistant message cuối cùng với nội dung đại ý là dựa trên file này, đây là chức năng của đoạn code bên trong.

**[08:01]** Giờ điều tôi thực sự muốn tập trung ở đây chính là cấu trúc command này. Vậy command chính xác là gì? Để triển khai hàm này nhằm đáp ứng đầy đủ mọi yêu cầu của công cụ text editor, có một loạt các command khác nhau mà chúng ta cần có khả năng phản hồi. Tổng cộng có năm command khác nhau mà công cụ text editor có thể gửi về cho ứng dụng của chúng ta. Vì vậy, một lần nữa, chúng ta cần viết code để xử lý từng trường hợp riêng biệt này. Và bạn có thể rất dễ dàng tìm thấy đoạn code tôi đã viết cho việc đó ở một cell trước đó ngay tại đây.
