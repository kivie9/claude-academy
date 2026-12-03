# 6.12 — The text edit tool
**Tiêu đề (VI):** Công cụ chỉnh sửa văn bản
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289180
- **Bản tiếng Anh nguyên gốc:** [`12-the-text-edit-tool.en.md`](./12-the-text-edit-tool.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Important Note: Tool version strings can for all model versions can be found here: [https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool)

**VI:** Lưu ý quan trọng: Bạn có thể xem chuỗi phiên bản (version string) của công cụ cho tất cả các phiên bản model tại đây: [https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/text-editor-tool)

> **EN:**
> Claude comes with one built-in tool that you don't need to create from scratch: the text editor tool. This tool gives Claude the ability to work with files and directories just like you would in a standard text editor.

**VI:** Claude đi kèm với một công cụ tích hợp sẵn mà bạn không cần tự tạo từ đầu: công cụ text editor (trình chỉnh sửa văn bản). Công cụ này cho phép Claude làm việc với tệp và thư mục giống như cách bạn thao tác trong một trình chỉnh sửa văn bản thông thường.

## What the Text Editor Tool Can Do
## Công cụ Text Editor có thể làm gì

> **EN:**
> The text editor tool provides Claude with a comprehensive set of file manipulation capabilities:

**VI:** Công cụ text editor cung cấp cho Claude một bộ tính năng thao tác tệp toàn diện:

> **EN:**
> - View file or directory contents

**VI:** - Xem nội dung tệp hoặc thư mục

> **EN:**
> - View specific ranges of lines in a file

**VI:** - Xem các khoảng dòng cụ thể trong tệp

> **EN:**
> - Replace text in a file

**VI:** - Thay thế văn bản trong tệp

> **EN:**
> - Create new files

**VI:** - Tạo tệp mới

> **EN:**
> - Insert text at specific lines in a file

**VI:** - Chèn văn bản tại các dòng cụ thể trong tệp

> **EN:**
> - Undo recent edits to files

**VI:** - Hoàn tác (undo) các chỉnh sửa gần đây trên tệp

> **EN:**
> This dramatically expands Claude's abilities and essentially gives it the power to act as a software engineer right out of the gate.

**VI:** Điều này mở rộng đáng kể năng lực của Claude và về cơ bản giúp Claude có thể hoạt động như một kỹ sư phần mềm ngay từ đầu.

## Understanding the Implementation Requirements
## Hiểu về yêu cầu triển khai

> **EN:**
> Here's where things get a bit confusing: while the tool schema is built into Claude, you still need to provide the actual implementation. Think of it this way - Claude knows how to ask for file operations, but you need to write the code that actually performs those operations.

**VI:** Đây là điểm dễ gây nhầm lẫn: mặc dù tool schema đã được tích hợp sẵn trong Claude, bạn vẫn cần tự viết phần triển khai (implementation) thực tế. Hãy hình dung theo cách này — Claude biết cách yêu cầu thực hiện các thao tác trên tệp, nhưng bạn cần viết mã nguồn để trực tiếp thực thi những thao tác đó.

> **EN:**
> When you use custom tools, you typically write both the JSON schema and the function implementation. With the text editor tool, Claude provides the schema knowledge, but you must write functions to handle Claude's requests to create files, read directories, replace text, and so on.

**VI:** Khi sử dụng các custom tool (công cụ tùy chỉnh), bạn thường phải tự viết cả JSON schema lẫn phần cài đặt hàm thực thi. Với công cụ text editor, Claude đã nắm sẵn cấu trúc schema, nhưng bạn vẫn cần viết các hàm để xử lý những yêu cầu từ Claude như tạo file, đọc thư mục, thay thế văn bản, v.v.

## Schema Versions
## Các phiên bản Schema

> **EN:**
> You do need to include a small schema stub when using the text editor tool, and the exact schema depends on which Claude model you're using:

**VI:** Bạn vẫn cần đính kèm một đoạn schema ngắn gọn (schema stub) khi dùng công cụ text editor, và cấu trúc schema chính xác sẽ phụ thuộc vào model Claude bạn đang sử dụng:

```
def get_text_edit_schema(model):
    if model.startswith("claude-3-7-sonnet"):
        return {
            "type": "text_editor_20250124",
            "name": "str_replace_editor",
        }
    elif model.startswith("claude-3-5-sonnet"):
        return {
            "type": "text_editor_20241022",
            "name": "str_replace_editor",
        }
```

> **EN:**
> Claude automatically expands this small schema into a much larger, detailed specification that includes all the parameters and operations available.

**VI:** Claude sẽ tự động mở rộng đoạn schema nhỏ này thành một bản đặc tả lớn và chi tiết hơn nhiều, bao gồm đầy đủ tất cả các tham số và thao tác khả dụng.

## Practical Example
## Ví dụ thực tế

> **EN:**
> Let's see the text editor tool in action. When you ask Claude to work with files, it will use the tool to read, modify, and create files as needed.

**VI:** Hãy cùng xem công cụ text editor hoạt động trong thực tế. Khi bạn yêu cầu Claude làm việc với tệp, Claude sẽ dùng công cụ này để đọc, chỉnh sửa và tạo tệp khi cần.

> **EN:**
> For example, if you ask Claude to "Open the ./main.py file and summarize its contents", Claude will:

**VI:** Chẳng hạn, nếu bạn yêu cầu Claude "Mở tệp ./main.py và tóm tắt nội dung của nó", Claude sẽ:

> **EN:**
> - Use the text editor tool to view the file

**VI:** - Dùng công cụ text editor để xem tệp

> **EN:**
> - Read the contents

**VI:** - Đọc nội dung tệp

> **EN:**
> - Provide you with a summary

**VI:** - Cung cấp cho bạn bản tóm tắt

> **EN:**
> You can take this further and ask Claude to modify files. For instance: "Open the ./main.py file and write out a function to calculate pi to the 5th digit. Then create a ./test.py file to test your implementation."

**VI:** Bạn có thể tiến xa hơn nữa và yêu cầu Claude chỉnh sửa trực tiếp các file. Ví dụ: "Hãy mở file ./main.py và viết một hàm tính số pi đến chữ số thứ 5. Sau đó tạo file ./test.py để kiểm thử phần cài đặt của bạn."

> **EN:**
> Claude will:

**VI:** Claude sẽ:

> **EN:**
> - View the existing main.py file

**VI:** - Xem tệp main.py hiện có

> **EN:**
> - Replace its contents with a new implementation including the pi calculation function

**VI:** - Thay thế nội dung tệp bằng mã nguồn mới có chứa hàm tính số pi

> **EN:**
> - Create a new test.py file with appropriate unit tests

**VI:** - Tạo tệp test.py mới với các unit test phù hợp

## Why Use the Text Editor Tool?
## Tại sao nên dùng công cụ Text Editor?

> **EN:**
> You might wonder why this tool exists when modern code editors already have AI assistants built in. The text editor tool becomes valuable in scenarios where:

**VI:** Có thể bạn sẽ thắc mắc tại sao công cụ này lại tồn tại khi các trình soạn thảo mã hiện đại đều đã tích hợp sẵn trợ lý AI. Công cụ text editor phát huy giá trị trong những tình huống sau:

> **EN:**
> - You're building applications that need to programmatically edit files

**VI:** - Bạn đang xây dựng các ứng dụng cần chỉnh sửa tệp một cách tự động bằng mã nguồn

> **EN:**
> - You're working in environments without access to full-featured code editors

**VI:** - Bạn đang làm việc trong môi trường không có trình soạn thảo mã đầy đủ tính năng

> **EN:**
> - You want to integrate file editing capabilities directly into your Claude-powered applications

**VI:** - Bạn muốn tích hợp trực tiếp khả năng chỉnh sửa tệp vào các ứng dụng sử dụng Claude của mình

> **EN:**
> Essentially, the text editor tool lets you replicate much of the functionality of a fancy AI-powered code editor within your own applications, giving Claude the ability to be a true coding assistant that can read, write, and modify files on your file system.

**VI:** Về bản chất, công cụ text editor cho phép bạn tái hiện phần lớn tính năng của một trình soạn thảo mã nguồn tích hợp AI hiện đại ngay trong ứng dụng của mình, giúp Claude trở thành một trợ lý lập trình thực thụ có khả năng đọc, ghi và chỉnh sửa các file trên hệ thống tệp của bạn.

#### Downloads
#### Tải xuống

> **EN:**
> - [005_text_editor_tool.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289180) *(tải từ trang bài học)*

**VI:** - [005_text_editor_tool.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289180) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** As we saw earlier on inside this module, usually you as developers author all the different tools that we want to pass off to Claude. But there is one tool that Claude has access to by default. This is called the Text Editor tool, and it is built directly into Claude. This tool gives Claude a wide variety of abilities related to just about everything you can do inside of a standard text editor. So for example, this tool gives Claude the ability to open up files or directories and read the contents. It can take a look at specific ranges of text inside of a file. It can add or replace text inside of a file. It can make new files. It can do undo. Essentially, everything you would do inside of a normal text editor.

**VI [00:00]:** Như chúng ta đã thấy ở phần trước của học phần này, thông thường với tư cách là lập trình viên, bạn sẽ tự định nghĩa tất cả các công cụ khác nhau để truyền cho Claude. Tuy nhiên, có một công cụ mà Claude được cấp quyền truy cập mặc định. Công cụ đó gọi là Text Editor tool và được tích hợp trực tiếp vào Claude. Công cụ này cung cấp cho Claude rất nhiều khả năng, bao phủ hầu hết mọi thao tác bạn có thể làm trong một trình chỉnh sửa văn bản thông thường. Chẳng hạn, công cụ này cho phép Claude mở tệp hoặc thư mục và đọc nội dung, xem những đoạn văn bản cụ thể trong tệp, thêm hoặc thay thế văn bản trong tệp, tạo tệp mới, hay thực hiện hoàn tác (undo). Về cơ bản là mọi thứ bạn thường làm trong một trình chỉnh sửa văn bản bình thường.

> **EN [00:41]:** So this dramatically expands Claude's abilities and almost right out of the gate kind of gives Claude the ability to act as a software engineer. Now, understanding the text editor tool is just a little bit confusing, so I want to walk you through a couple of different diagrams and clarify what this tool does for you and what you and I have to do to actually make use of it inside of a project. So the first thing to understand here is that only the JSON schema part is actually built into Claude. And let me clarify what I mean by that. Remember that when we want to make use of tools, we really have to author two separate things. First, on the left hand side, we have to write out that JSON schema spec. This gets provided off to Claude and tells Claude about some tool that it can make use of and all the different arguments that the tool requires. And then on the right-hand side, you and I had to write out a tool function implementation to pair up with that JSON schema. These were actual functions implemented inside of our code base that would be called at some point in time when Claude wanted to use our tool. So we really had to write both sides here. We had to do both the JSON

**VI [00:41]:** Điều này mở rộng đáng kể năng lực của Claude và gần như ngay lập tức giúp Claude có khả năng hoạt động như một kỹ sư phần mềm. Tuy nhiên, việc hiểu rõ công cụ text editor ban đầu hơi dễ gây bối rối một chút, nên tôi muốn cùng bạn đi qua một vài sơ đồ để làm rõ công cụ này làm sẵn những gì cho bạn và chúng ta cần phải tự làm những gì để thực sự sử dụng được nó trong một dự án. Điều đầu tiên cần nắm là chỉ có phần JSON schema mới thực sự được tích hợp sẵn vào Claude. Để tôi giải thích rõ hơn ý này. Hãy nhớ rằng khi muốn sử dụng các công cụ, chúng ta thực chất phải tạo ra hai phần tách biệt. Thứ nhất, ở phía bên trái, chúng ta phải viết phần đặc tả JSON schema. Phần này được gửi cho Claude để cho Claude biết về một công cụ mà nó có thể dùng cùng tất cả các tham số mà công cụ đó yêu cầu. Và ở phía bên phải, bạn và tôi phải viết phần triển khai hàm (tool function implementation) tương ứng với JSON schema đó. Đây là những hàm thực tế được cài đặt trong codebase của chúng ta, sẽ được gọi vào thời điểm Claude muốn sử dụng công cụ. Như vậy, chúng ta thực sự phải tự viết cả hai phía: vừa phải làm phần JSON

> **EN [01:44]:** schema and the tool function implementation. So when we make use of the text editor tool, the only thing that is actually kind of provided for us or built into Claude is the JSON schema. That's set of instructions that tells Claude how to make use of this tool. You have to provide an actual implementation to handle all of Claude's requests to use the text editor tool. That does not exist. It is something that you have to write out inside of our codebase. So in other words, whenever Claude decides to say, maybe create a new file, and it sends back a tool use part to us that says, I want to create a new file, we have to provide an actual function that will actually make a new file somewhere on our hard drive. So using the text editor tool is not free, so to speak. It requires a little bit of effort on our side because we have to write out a couple of different functions. Now, let's go over to a Jupyter notebook, and we're going to demo the use of this tool and take a look at how we would write out some of these different functions. Back over here, I'm inside of a new notebook

**VI [01:44]:** schema, vừa phải làm phần triển khai hàm của công cụ. Vì vậy, khi sử dụng công cụ text editor, thứ duy nhất thực sự được cung cấp sẵn hay tích hợp sẵn trong Claude chỉ là phần JSON schema — tức bộ hướng dẫn cho Claude biết cách sử dụng công cụ này. Bạn vẫn phải tự cung cấp phần triển khai thực tế để xử lý toàn bộ các yêu cầu sử dụng công cụ text editor từ Claude. Phần đó không có sẵn, mà là thứ bạn phải tự viết trong codebase của mình. Nói cách khác, bất cứ khi nào Claude quyết định thực hiện một thao tác, chẳng hạn như tạo tệp mới, và gửi lại cho chúng ta một phần tử tool use với nội dung rằng nó muốn tạo tệp mới, thì chúng ta phải cung cấp một hàm thực tế để thực sự tạo tệp đó ở đâu đó trên ổ cứng. Vì thế, có thể nói việc dùng công cụ text editor không hoàn toàn "miễn phí"; nó đòi hỏi một chút công sức từ phía chúng ta vì ta phải viết một vài hàm khác nhau. Bây giờ, hãy chuyển sang Jupyter notebook để chạy minh họa cách sử dụng công cụ này và xem cách viết một số hàm đó như thế nào. Quay lại đây, tôi đang ở trong một notebook mới

> **EN [02:46]:** called 005 Text Editor Tool. As usual, you can find this notebook attached to this lecture. Inside this notebook, there's a lot of the exact same helper code that we've been working with so far. But if you take a look at the third cell down, which has a comment at the top of, implementation of the text editor tool, you're going to see that there is a tremendous amount of code inside of here. So this is a class that I put together ahead of time. It contains all the different functions that are required to use the text editor tool. So in other words, this class provides this piece of the puzzle over here. Remember, I just told you a moment ago that we have to write out some code to handle all of the Claude requests to use the text editor tool. I wrote out that code for you inside of this particular class. Inside of this class, you'll notice that there are some methods, if you scroll down a little bit, like view, which can be used to view the contents of a file or a directory. There is also a string replace function, which will replace a string inside of a file. There is a function to create a file and so on. So everything has already been provided for you inside of this class. I'm going to collapse this cell. And the next thing I want to point out to you is the cell with the comment of make the text edit

**VI [02:46]:** có tên là 005 Text Editor Tool. Như thường lệ, bạn có thể tìm thấy notebook này được đính kèm cùng bài giảng. Bên trong notebook có rất nhiều đoạn mã hỗ trợ giống hệt những gì chúng ta đã làm việc từ trước đến giờ. Nhưng nếu bạn nhìn xuống cell thứ ba từ trên xuống, có dòng chú thích ở đầu là implementation of the text editor tool, bạn sẽ thấy bên trong có rất nhiều code. Đây là một class mà tôi đã chuẩn bị sẵn từ trước, chứa tất cả các hàm khác nhau cần thiết để sử dụng công cụ text editor. Nói cách khác, class này chính là mảnh ghép nằm ở phần này. Hãy nhớ rằng cách đây một lát tôi vừa nói với bạn là chúng ta phải viết code để xử lý toàn bộ các yêu cầu từ Claude khi dùng công cụ text editor. Tôi đã viết sẵn phần code đó cho bạn bên trong class này. Nếu cuộn xuống một chút bên trong class, bạn sẽ thấy có một số phương thức như view, dùng để xem nội dung của một file hoặc một thư mục. Ngoài ra còn có hàm string replace dùng để thay thế một chuỗi bên trong file, rồi hàm tạo file, v.v. Tức là mọi thứ đều đã được cung cấp sẵn cho bạn trong class này. Tôi sẽ thu gọn cell này lại. Và điều tiếp theo tôi muốn chỉ cho bạn là cell có dòng chú thích make the text edit

> **EN [03:49]:** schema based upon the model version being used. Now, this is where things get just a little bit confusing. So let me very quickly show you a diagram to help you understand what's going on here. Now, I've repeated several times that this text editor tool schema is already built in the Claude, and we do not have to include it. That's kind of mostly true, but also just a little caveat here, just something to make it slightly confusing. When we make our request off to Claude, and we want to make use of this text editor tool, we do need to include a very, very small schema. So we need to send a lot of a schema that's going to look like this right here. The exact type string that we put in here, notice how it has a date, is going to change depending upon the exact version of Claude that we are making use of. So inside this function, I am checking to see if you are making use of Claude 3.7 Sonnet.

**VI [03:49]:** schema dựa trên phiên bản model đang sử dụng. Đây là chỗ mọi thứ hơi rối một chút, nên để tôi cho bạn xem nhanh một sơ đồ để dễ hình dung chuyện gì đang xảy ra ở đây. Tôi đã nhắc lại vài lần rằng schema của text editor tool này đã được tích hợp sẵn trong Claude và chúng ta không cần phải đưa nó vào. Điều đó đúng phần lớn, nhưng có một lưu ý nhỏ ở đây khiến mọi thứ hơi khó hiểu một chút. Khi gửi request tới Claude và muốn sử dụng text editor tool này, chúng ta vẫn cần đính kèm một schema rất, rất nhỏ — cụ thể là gửi một phần schema trông như thế này. Chuỗi `type` chính xác mà chúng ta đặt vào đây — bạn để ý là nó có kèm ngày tháng — sẽ thay đổi tùy theo phiên bản Claude cụ thể đang dùng. Vì vậy, bên trong hàm này, tôi đang kiểm tra xem bạn có đang sử dụng Claude 3.7 Sonnet hay không.

> **EN [04:32]:** And if you are, I'm going to return that schema that has a date of that right there. And if you're making use of Claude 3.5, it's going to have a slightly different date. So you are going to have a slightly different date depending upon the exact model version. When we send this very small schema off to Claude, it is going to be automatically expanded into a much, much larger schema. That looks a little something like this. So Claude is going to see that we are including this very small stub schema that has a name of string replace editor. And it's also going to notice the exact type that we are putting right there. Then behind the scenes, we can imagine that this very small schema gets replaced with this much larger one. That lists out a ton of information to Claude on exactly how to use the text editor tool. Now that we have a slightly better idea of what's going on here, I'd like to give you a quick demonstration of what the text editor tool can do. Inside of the same directory as my notebook, I'm going to make a new file called main.py. And inside there, I'm going to make a very simple function called greeting. that will print out hi there, like so. I'll then make sure that I save that file.

**VI [04:32]:** Nếu đúng vậy, tôi sẽ trả về schema có ngày tháng như ở ngay đây. Còn nếu bạn đang dùng Claude 3.5, nó sẽ có một ngày tháng hơi khác một chút. Như vậy, ngày tháng này sẽ khác nhau đôi chút tùy thuộc vào phiên bản model chính xác. Khi chúng ta gửi schema rất nhỏ này tới Claude, nó sẽ tự động được mở rộng thành một schema lớn hơn rất nhiều, trông đại khái như thế này. Claude sẽ thấy chúng ta đang đính kèm một stub schema rất nhỏ có tên là string replace editor, đồng thời cũng nhận biết chính xác giá trị `type` mà chúng ta đặt ở đó. Sau đó ở phía hậu trường, bạn có thể hình dung rằng schema rất nhỏ này được thay thế bằng schema lớn hơn nhiều này — nơi liệt kê hàng loạt thông tin hướng dẫn Claude chính xác cách sử dụng text editor tool. Bây giờ khi đã hiểu rõ hơn một chút về cơ chế bên dưới, tôi muốn minh họa nhanh cho bạn thấy text editor tool có thể làm được gì. Trong cùng thư mục với notebook của tôi, tôi sẽ tạo một file mới tên là `main.py`. Bên trong đó, tôi sẽ viết một hàm rất đơn giản tên là `greeting` để in ra "hi there" như thế này, rồi nhớ lưu file đó lại.

> **EN [05:34]:** I'm then going to go back over to my notebook and down at the very bottom, I've added in a cell that's going to add in a empty user message and then send the list messages into run conversation. I'm going to ask Claude to open up the main.py file and just tell me what is inside this file. So I'll ask Claude to open the ./ main.py file and summarize its contents. I'll then run that. And then inside the response, we can see that Claude did, in fact, get the contents of that file. And it's going to be a summary of what's going on inside there. If we take a look at the list of messages, we'll see that we get a tool use block right here, where Claude is asking to view the contents of the main.py file. The code inside of that text editor tool class that I showed you a moment ago is going to receive that command. It's going to open up the file automatically, and then send that contents back over to Claude. We can actually see the contents right here. Now, at this point, you might be kind of curious why the text edit tool exists at all. In other words, what does it really do for us? What functionality does it really offer besides the obvious fact that it can somehow work with files on the file

**VI [05:34]:** Sau đó tôi sẽ quay lại notebook của mình, và ở phía dưới cùng, tôi đã thêm một cell để đưa vào một tin nhắn user rỗng rồi gửi danh sách messages vào hàm run conversation. Tôi sẽ yêu cầu Claude mở file main.py và cho tôi biết bên trong file này có gì. Cụ thể, tôi sẽ yêu cầu Claude mở file ./main.py và tóm tắt nội dung của nó. Sau đó tôi chạy cell này. Trong phần phản hồi, chúng ta có thể thấy Claude thực sự đã lấy được nội dung của file đó, và trả về bản tóm tắt những gì diễn ra bên trong. Nếu nhìn vào danh sách messages, ta sẽ thấy một block tool use ngay tại đây, nơi Claude đang yêu cầu xem nội dung của file main.py. Đoạn code bên trong class công cụ text editor mà tôi vừa cho bạn xem cách đây ít phút sẽ tiếp nhận lệnh đó, tự động mở file lên, rồi gửi lại nội dung đó cho Claude. Thực tế chúng ta có thể thấy ngay phần nội dung đó ở đây. Đến lúc này, có lẽ bạn sẽ hơi tò mò tại sao công cụ text edit lại tồn tại ngay từ đầu. Nói cách khác, nó thực sự làm được gì cho chúng ta? Nó mang lại tính năng gì ngoài việc hiển nhiên là có thể thao tác với các file trên hệ thống

> **EN [06:38]:** system? Well, chances are right now you are making use of a code editor that has a really fancy AI assistant built into it. And you can ask that assistant to refactor files or create files or do whatever else. It turns out that we can largely replicate all the functionality of your fancy code editor by just making use of this text edit tool. So for example, I'm going to update the prompt that I'm sending off to Claude. I'm going to ask Claude to open up that file and write out a function to calculate pi to the fifth digit. And then after doing so, I'm going to ask Claude to then create a ./test.py file to test your implementation. I'm going to run this. After the request is complete, I'm going to scroll down to the list of messages that were exchanged.

**VI [06:38]:** tệp? Rất có thể ngay lúc này bạn đang sử dụng một trình soạn thảo code có tích hợp sẵn trợ lý AI rất xịn sò. Và bạn có thể yêu cầu trợ lý đó refactor file, tạo file mới hay làm bất cứ việc gì khác. Hóa ra chúng ta có thể tái hiện phần lớn mọi tính năng của trình soạn thảo code hiện đại đó chỉ bằng cách sử dụng công cụ text edit này. Ví dụ, tôi sẽ cập nhật prompt gửi cho Claude. Tôi sẽ yêu cầu Claude mở file đó lên và viết một hàm tính số pi đến chữ số thứ năm. Sau khi làm xong việc đó, tôi sẽ yêu cầu Claude tạo tiếp một file ./test.py để kiểm thử phần cài đặt của bạn. Tôi sẽ chạy đoạn này. Sau khi yêu cầu hoàn tất, tôi sẽ cuộn xuống xem danh sách các tin nhắn đã trao đổi.

> **EN [07:25]:** So down here, I've got my initial user message, then our assistant message, in which Claude decides to use the text edit tool, and specifically, it wants to try to view a file. We then send back the contents of that file. Claude then says, OK, great. I know it's inside this file. I'm now going to try to replace its contents by writing in some new content. So we can see right here is the actual implementation of calculating pi. Then if we go a little bit further down, we respond and say that we did the update to the file successfully. Claude is then going to attempt to create the test.py file and write some text into it, specifically some test to test out the implementation it just put together. We can verify that this all happened by taking a look at the newly updated main.py file. So we will now see an implementation for calculating pi, and then an accompanying test.py file as well, where we've got some tests. So once again, using this tool, we can very easily approximate a rather fancy code editor. And you might be thinking, OK, why don't I just use my code editor? Well, there are probably going to be some scenarios on some different applications

**VI [07:25]:** Ở phía dưới đây, chúng ta có user message ban đầu, tiếp theo là assistant message, trong đó Claude quyết định sử dụng text edit tool — cụ thể là muốn thử xem một file. Sau đó chúng ta gửi lại nội dung của file đó. Claude liền phản hồi đại ý là: được rồi, tôi đã biết bên trong file này có gì, giờ tôi sẽ thử thay thế nội dung của nó bằng cách ghi vào nội dung mới. Vì vậy, chúng ta có thể thấy ngay tại đây là phần cài đặt thực tế cho việc tính số pi. Kéo xuống thêm một chút nữa, chúng ta phản hồi lại rằng đã cập nhật file thành công. Tiếp đó, Claude sẽ thử tạo file `test.py` và ghi nội dung vào đó, cụ thể là một số bài test để kiểm tra phần cài đặt mà nó vừa viết. Chúng ta có thể xác minh toàn bộ quá trình này bằng cách mở xem lại file `main.py` mới được cập nhật: giờ đây ta sẽ thấy phần cài đặt tính số pi, cùng với file `test.py` đi kèm chứa các bài test. Như vậy một lần nữa, chỉ với tool này, chúng ta có thể dễ dàng mô phỏng lại gần như một trình soạn thảo code xịn sò. Và có thể bạn đang nghĩ: được rồi, sao tôi không dùng luôn trình soạn thảo code của mình? Thực tế sẽ có những tình huống trên một số ứng dụng khác nhau

> **EN [08:28]:** you might work on, where you might want to edit some files inside of some file system, or something similar, where you don't really have access to a native, full-featured code editor. And this would be a scenario where you would want to make use of the text edit tool.

**VI [08:28]:** mà bạn có thể sẽ làm việc cùng, nơi bạn cần chỉnh sửa các file trong một hệ thống tệp hoặc môi trường tương tự mà không thực sự có sẵn một trình soạn thảo code đầy đủ tính năng. Đó chính là lúc bạn sẽ muốn sử dụng text edit tool.
