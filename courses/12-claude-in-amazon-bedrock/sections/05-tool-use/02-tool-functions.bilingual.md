# 5.2 — Tool functions
**Tiêu đề (VI):** Hàm công cụ (Tool functions)
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757
- **Bản tiếng Anh nguyên gốc:** [`02-tool-functions.en.md`](./02-tool-functions.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building tools for Claude requires solving several challenges that aren't immediately obvious. When you want Claude to set reminders for future dates, you quickly discover that while Claude knows the current date, it doesn't always know the exact time, struggles with complex date arithmetic, and has no built-in way to actually set reminders.

**VI:** Việc xây dựng các tool cho Claude đòi hỏi phải giải quyết một số thách thức không dễ nhận ra ngay từ đầu. Khi muốn Claude đặt lời nhắc cho các ngày trong tương lai, bạn sẽ nhanh chóng nhận ra rằng dù Claude biết ngày hiện tại, nhưng nó không phải lúc nào cũng biết chính xác giờ giấc, gặp khó khăn với các phép tính ngày tháng phức tạp và không có cơ chế tích hợp sẵn nào để thực sự tạo lời nhắc.

> **EN:**
> The solution is to create custom tools that handle these specific tasks. For a reminder system, you'll need three separate tools: one to get the current date and time, another to add durations to dates, and a third to actually set the reminder.

**VI:** Giải pháp là tạo các tool tùy chỉnh để xử lý từng tác vụ cụ thể này. Đối với một hệ thống nhắc nhở, bạn sẽ cần ba tool riêng biệt: một tool để lấy ngày giờ hiện tại, một tool để cộng thêm khoảng thời gian vào ngày, và tool thứ ba để thực sự đặt lời nhắc.

## Why This Is Challenging
## Tại sao bài toán này lại thách thức

> **EN:**
> Claude has some limitations when it comes to time-based tasks:

**VI:** Claude có một số hạn chế khi xử lý các tác vụ liên quan đến thời gian:

> **EN:**
> - Claude might know the current date, but not the exact time

**VI:** - Claude có thể biết ngày hiện tại, nhưng không biết chính xác thời gian

> **EN:**
> - Claude doesn't always handle time-based addition well, especially when looking many days into the future

**VI:** - Claude không phải lúc nào cũng thực hiện tốt phép cộng thời gian, đặc biệt là khi tính xa nhiều ngày trong tương lai

> **EN:**
> - Claude doesn't know how to set a reminder

**VI:** - Claude không biết cách đặt lời nhắc

## The Tools You Need
## Các Tool Bạn Cần

> **EN:**
> To solve these problems, you'll create three dedicated tools:

**VI:** Để giải quyết những vấn đề này, bạn sẽ tạo ba tool chuyên biệt:

> **EN:**
> - Get the current date time - Claude needs to know the current date and time

**VI:** - Lấy ngày giờ hiện tại — Claude cần biết chính xác ngày và giờ hiện tại

> **EN:**
> - Add duration to date time - Claude isn't perfect with date time addition

**VI:** - Cộng thêm khoảng thời gian vào ngày giờ - Claude chưa xử lý hoàn hảo các phép cộng ngày giờ

> **EN:**
> - Set a reminder - Need a way to set a reminder

**VI:** - Đặt lời nhắc - Cần có cách để thiết lập lời nhắc

## How Tool Functions Work
## Cách Tool Function Hoạt Động

> **EN:**
> The tool system follows a specific flow between your server and Claude. You write functions that Claude can call when it needs additional information, and Claude receives the results to help formulate its response.

**VI:** Hệ thống tool tuân theo một luồng xử lý cụ thể giữa server của bạn và Claude. Bạn viết các hàm để Claude có thể gọi khi cần thêm thông tin, sau đó Claude sẽ nhận kết quả để xây dựng câu trả lời.

> **EN:**
> The process involves several steps: writing the tool function, creating a JSON schema specification, calling Claude with that schema, running the tool when Claude requests it, and providing the results back to Claude.

**VI:** Quy trình này gồm nhiều bước: viết tool function, tạo đặc tả JSON schema, gọi Claude kèm theo schema đó, chạy tool khi Claude yêu cầu và trả kết quả lại cho Claude.

## Writing Tool Functions
## Viết Tool Function

> **EN:**
> Tool functions are plain Python functions that get executed when Claude decides it needs additional information to help the user. Here's how to write them effectively:

**VI:** Tool function là các hàm Python thông thường được thực thi khi Claude quyết định rằng nó cần thêm thông tin để hỗ trợ người dùng. Dưới đây là cách viết các hàm này một cách hiệu quả:

### Best Practices
### Các Thực Hành Tốt Nhất

> **EN:**
> - Use well-named, descriptive arguments (this becomes important later)

**VI:** - Đặt tên tham số rõ ràng, có tính mô tả (điều này sẽ rất quan trọng ở các bước sau)

> **EN:**
> - Validate the inputs, raising an error if they fail validation

**VI:** - Kiểm tra tính hợp lệ của dữ liệu đầu vào và ném ra lỗi nếu không đạt

> **EN:**
> - Return meaningful errors - Claude will try to call your function a second time if it gets an error

**VI:** - Trả về thông báo lỗi có ý nghĩa — Claude sẽ thử gọi lại hàm của bạn lần thứ hai nếu gặp lỗi

## Creating Your First Tool
## Tạo Tool Đầu Tiên Của Bạn

> **EN:**
> Let's start with the simplest tool - getting the current date and time. This function takes a date format parameter and returns the current timestamp:

**VI:** Hãy bắt đầu với tool đơn giản nhất — lấy ngày và giờ hiện tại. Hàm này nhận vào một tham số định dạng ngày và trả về dấu thời gian (timestamp) hiện tại:

```
from datetime import datetime, timedelta

def get_current_datetime(date_format="%Y-%m-%d %H:%M:%S"):
return datetime.now().strftime(date_format)
```

> **EN:**
> This function is straightforward but follows the key principles: it has a descriptive name, takes a well-named parameter with a sensible default, and returns exactly what it promises.

**VI:** Hàm này khá đơn giản nhưng tuân thủ đầy đủ các nguyên tắc cốt lõi: có tên gọi mang tính mô tả, nhận một tham số được đặt tên rõ ràng kèm giá trị mặc định hợp lý, và trả về đúng kết quả như cam kết.

## JSON Schema Specification
## Đặc Tả JSON Schema

> **EN:**
> Once you have your function, you need to write a JSON Schema that describes it to Claude. This schema tells Claude what arguments the function requires and helps it understand when and how to use the tool.

**VI:** Khi đã có hàm, bạn cần viết một JSON Schema để mô tả hàm đó cho Claude. Schema này cho Claude biết hàm yêu cầu những tham số nào, đồng thời giúp mô hình hiểu khi nào và làm thế nào để sử dụng tool.

> **EN:**
> The JSON Schema serves two purposes: it helps Claude understand what arguments your function requires, and it's not just an LLM concept - JSON Schema is commonly used for data validation across many programming contexts. There are plenty of online tools to help you generate schemas.

**VI:** JSON Schema phục vụ hai mục đích: giúp Claude hiểu các tham số mà hàm của bạn yêu cầu, và đây không chỉ là một khái niệm dành riêng cho LLM — JSON Schema được sử dụng rộng rãi để kiểm tra tính hợp lệ của dữ liệu trong nhiều ngữ cảnh lập trình khác nhau. Có rất nhiều công cụ trực tuyến hỗ trợ bạn tạo các schema này.

### Schema Best Practices
### Các Thực Hành Tốt Nhất Cho Schema

> **EN:**
> - Explain what the tool does, when to use it, and what it returns

**VI:** - Giải thích rõ tool làm gì, khi nào nên dùng và trả về kết quả gì

> **EN:**
> - Aim for 3 to 4 sentences in your descriptions

**VI:** - Viết phần mô tả dài khoảng 3 đến 4 câu

> **EN:**
> - Provide detailed descriptions for parameters

**VI:** - Cung cấp mô tả chi tiết cho từng tham số

> **EN:**
> With your tool function written and schema defined, you're ready to integrate it with Claude and start building more sophisticated AI interactions that can handle real-world tasks like setting reminders.

**VI:** Sau khi đã viết xong tool function và định nghĩa schema, bạn đã sẵn sàng tích hợp nó với Claude để bắt đầu xây dựng những tương tác AI tinh vi hơn, có khả năng xử lý các tác vụ thực tế như đặt lời nhắc.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_tools.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

**VI:** - [001_tools.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

> **EN:**
> - [002_tools_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

**VI:** - [002_tools_complete.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276757) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To learn more about tools, we are going to set ourselves a little goal. This is going to be a small project that we implement inside of a Jup yter Notebook. We are going to try to teach Claude how to set reminders that occur at some point in time in the future. This is going to require us to implement several different tools. And for right now, we're just going to focus on one tool at a time, but just know that we're going to eventually have to deal with multiple tools. So I want to eventually be able to send a message to Claude of something like "set a reminder for my doctor's appointment, it's a week from Thursday." And I want Claude to respond to something like, "Okay, I will remind you at that point in time." When you first look at this task, you might think it seems really easy, but it turns out that there are actually several different challenges that we're going to need to tackle, and we're going to solve all of them through the use of tools.

**VI [00:00]:** Để tìm hiểu sâu hơn về tool, chúng ta sẽ đặt ra một mục tiêu nhỏ. Đây sẽ là một dự án nhỏ mà ta triển khai bên trong Jupyter Notebook. Chúng ta sẽ thử dạy Claude cách đặt lời nhắc cho một thời điểm nào đó trong tương lai. Điều này đòi hỏi ta phải triển khai một vài tool khác nhau. Hiện tại, chúng ta sẽ chỉ tập trung vào từng tool một, nhưng bạn cần lưu ý rằng cuối cùng ta sẽ phải làm việc với nhiều tool cùng lúc. Cụ thể, mình muốn có thể gửi cho Claude một tin nhắn đại loại như: "đặt lời nhắc cho lịch hẹn bác sĩ của tôi, vào thứ Năm tuần sau." Và mình muốn Claude phản hồi lại kiểu như: "Được rồi, tôi sẽ nhắc bạn vào thời điểm đó." Mới nhìn qua tác vụ này, bạn có thể nghĩ nó rất dễ, nhưng thực tế lại có nhiều thách thức khác nhau mà chúng ta cần giải quyết, và ta sẽ xử lý tất cả chúng thông qua việc sử dụng tool.

> **EN [00:47]:** So in particular, Claude does know the current date. In other words, if you open up a prompt right now, you could ask it what the current date is, and it will give you an exactly correct answer. However, Claude doesn't always know the exact time of day. So if we were to ask Claude to do something like, "set a reminder for 24 hours from now, expecting it to be exactly 24 hours," Claude doesn't really know what 24 hours from now actually is because it doesn't know the current time. Secondly, Claude does not always perfectly handle time-based addition . So if I were to ask it, what is 379 days from January 13th, 1973, Claude will very often give you the correct answer, but sometimes it will get that addition incorrect.

**VI [00:47]:** Cụ thể là, Claude có biết ngày hiện tại. Nói cách khác, nếu bạn mở một prompt ngay lúc này và hỏi hôm nay là ngày nào, nó sẽ cho bạn câu trả lời chính xác tuyệt đối. Tuy nhiên, Claude không phải lúc nào cũng biết chính xác thời gian trong ngày. Vì vậy, nếu ta yêu cầu Claude làm một việc như "đặt lời nhắc sau 24 giờ nữa, và kỳ vọng nó đúng từng giờ sau 24 tiếng", Claude sẽ không thực sự biết 24 giờ nữa là lúc nào vì nó không biết giờ hiện tại. Thứ hai, Claude không phải lúc nào cũng xử lý hoàn hảo phép cộng theo thời gian. Chẳng hạn nếu mình hỏi 379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào, Claude thường sẽ trả lời đúng, nhưng đôi khi nó vẫn tính sai phép cộng đó.

> **EN [01:32]:** And finally, Claude just doesn't know what it means to set a reminder . It has no concept of it. It does know conceptually what setting a reminder is, but there's no mechanism inside of Claude whatsoever for setting reminders in the future. To solve each of these issues, we are going to make a dedicated tool. So we have three issues right here. We are going to make three separate tools, one at a time. Here's what each tool is going to do. We're going to have a very simple tool that we're going to get started with. Its only job is to get the current date time. So that means the current date plus the time. The second tool we will make will add a duration to a date time. So this will allow us to say something like, take the current date and add 20 days to it and what would the resulting day be.

**VI [01:32]:** Và cuối cùng, Claude hoàn toàn không biết đặt lời nhắc nghĩa là làm gì. Nó không có cơ chế cho việc đó. Về mặt khái niệm thì nó hiểu đặt lời nhắc là gì, nhưng bên trong Claude hoàn toàn không có cơ chế nào để thiết lập lời nhắc trong tương lai cả. Để giải quyết từng vấn đề này, chúng ta sẽ tạo một tool chuyên biệt cho mỗi vấn đề. Ở đây ta có ba vấn đề, nên ta sẽ tạo ba tool riêng biệt, làm từng cái một. Dưới đây là nhiệm vụ của từng tool. Đầu tiên, chúng ta sẽ bắt đầu với một tool rất đơn giản, công việc duy nhất của nó là lấy ngày giờ hiện tại, tức là bao gồm cả ngày và giờ hiện tại. Tool thứ hai mà chúng ta sẽ tạo có nhiệm vụ cộng thêm một khoảng thời gian vào ngày giờ. Điều này cho phép ta thực hiện những yêu cầu như lấy ngày hiện tại cộng thêm 20 ngày để xem kết quả là ngày nào.

> **EN [02:18]:** And then finally, we will make a reminder setting tool as well. And then finally, we will make a reminder setting tool as well. The first tool that we are going to create and test is the get current date time tool. There are several different steps that go into making one of these tools and I've listed them all out at the very top of this diagram. So one step one right now, writing out a tool function. If we go back over to this diagram we had looked at previously. We are currently in this step over here where we are going to write out a function that will eventually be called on our server at some point in time. So for these tool functions, we're going to write out a plain Python function and it will be called automatically at some point in time.

**VI [02:18]:** Và cuối cùng, chúng ta cũng sẽ tạo một tool đặt lời nhắc nữa. Tool đầu tiên mà chúng ta sẽ tạo và kiểm thử là tool lấy ngày giờ hiện tại. Có nhiều bước khác nhau để tạo nên một tool như vậy và mình đã liệt kê tất cả ở ngay đầu sơ đồ này. Bước một ngay lúc này là viết ra một tool function. Nếu quay lại sơ đồ mà chúng ta đã xem trước đó, hiện tại ta đang ở bước viết một hàm sẽ được gọi trên server của chúng ta vào một thời điểm nào đó. Đối với các tool function này, chúng ta sẽ viết một hàm Python thông thường và nó sẽ được gọi tự động khi cần.

> **EN [02:57]:** There are several best practices around these functions that we will go into very shortly. But for right now, let's go over to our Jupyter notebook and get started on this get current date time function. And again, it's going to be really easy for us to put together. All right, so back over here. I am inside of a new notebook and I've called it 001 tools. It has a lot of very familiar code. I would really recommend you download this copy or that kind of the starter version of this notebook regardless because I have added in a rather long function down here just to save us a whole lot of time. It's called add duration to date.

**VI [02:57]:** Có một số thực hành tốt nhất xoay quanh các hàm này mà chúng ta sẽ đi sâu ngay sau đây. Nhưng ngay bây giờ, hãy chuyển sang Jupyter Notebook để bắt đầu viết hàm `get current date time` này. Và nhắc lại là việc xây dựng hàm này sẽ rất dễ dàng thôi. Được rồi, quay lại đây nào. Mình đang ở trong một notebook mới đặt tên là `001 tools`. Trong này có rất nhiều đoạn code quen thuộc. Mình thực sự khuyên bạn nên tải bản sao hoặc phiên bản khởi đầu (starter) của notebook này về, vì mình đã thêm sẵn một hàm khá dài ở bên dưới để giúp chúng ta tiết kiệm rất nhiều thời gian. Hàm đó có tên là `add duration to date`.

> **EN [03:33]:** This is going to be one of our critical functions later on. But as you can see, it has a lot of code for it. So I did not want you to have to write it all out yourself. So make sure you download this kind of starter version of the notebook. I'm going to add in a new cell and we are going to immediately start to implement our tool function. So this is a function that will be called automatically at some point in time. I'm going to call it get current date time. I'm going to take in an argument of date format and I will give this a default value of percent capital Y percent lowercase M percent D.

**VI [03:33]:** Đây sẽ là một trong những hàm quan trọng của chúng ta ở phần sau. Nhưng như bạn thấy đấy, nó chứa rất nhiều code nên mình không muốn bạn phải tự tay viết lại toàn bộ. Vì vậy hãy nhớ tải phiên bản khởi đầu của notebook này về nhé. Bây giờ mình sẽ thêm một cell mới và lập tức bắt đầu triển khai tool function của chúng ta. Đây là hàm sẽ được gọi tự động vào một thời điểm nào đó. Mình sẽ đặt tên hàm là `get current date time`. Hàm sẽ nhận vào một tham số là `date format` và mình sẽ gán cho nó giá trị mặc định là phần trăm Y hoa, phần trăm m thường, phần trăm D.

> **EN [04:14]:** And then just a little bit more percent capital H percent capital M percent capital S. Then inside of here, I'm going to return date time dot now SDRF time. And I will put in that date format string. I'm then going to test this out very quickly by calling it current date time. And sure enough, there we go. There is my date time. Whenever we write out these tool functions, there are a couple of best practices. I really recommend you follow first off and by far the most important . I really recommend you use well named and descriptive arguments. You're going to see later on that this step is really important.

**VI [04:14]:** Và thêm một chút nữa: phần trăm H hoa, phần trăm M hoa, phần trăm S hoa. Sau đó ở bên trong hàm, mình sẽ trả về kết quả từ `datetime.now().strftime` và truyền vào chuỗi `date format` đó. Tiếp theo, mình sẽ kiểm thử nhanh bằng cách gọi hàm `current date time`. Và đúng như mong đợi, kết quả ngày giờ đã hiện ra. Bất cứ khi nào viết các tool function như thế này, có một vài thực hành tốt nhất mà mình rất khuyên bạn nên áp dụng; đầu tiên và quan trọng nhất là hãy đặt tên tham số thật rõ ràng và có tính mô tả. Sau này bạn sẽ thấy bước này quan trọng đến mức nào.

> **EN [04:55]:** Secondly, if possible, validate the inputs that are passed into the function and raise an error if they fail validation. So in the case of this get weather example on the right hand side, if we get a empty location, so just an empty string, well, that's probably a mistake. We can't really get weather for a unknown location. So we might want to immediately raise an error and just say, sorry, but the location can't be empty in our particular case with the get current date time function. We could just validate the date format input to make sure that it is a string. But beyond that, technically we could put in any string here and everything is going to work out OK. And there are scenarios where you would want to allow strings like this.

**VI [04:55]:** Thứ hai, nếu có thể, hãy kiểm tra tính hợp lệ (validate) của các đầu vào truyền vào hàm và phát sinh lỗi nếu chúng không hợp lệ. Chẳng hạn với ví dụ get weather ở phía bên phải, nếu nhận được một vị trí trống — tức chỉ là một chuỗi rỗng — thì đó có lẽ là một nhầm lẫn. Chúng ta không thể thực sự lấy thông tin thời tiết cho một vị trí không xác định được. Vì vậy, chúng ta nên phát sinh lỗi ngay lập tức và thông báo rằng xin lỗi, vị trí không được để trống. Trong trường hợp cụ thể với hàm get current date time, chúng ta có thể chỉ cần kiểm tra đầu vào định dạng ngày để đảm bảo nó là một chuỗi (string). Nhưng ngoài ra, về mặt kỹ thuật, bạn có thể truyền vào bất kỳ chuỗi nào ở đây và mọi thứ vẫn sẽ hoạt động ổn thỏa. Và có những kịch bản mà bạn sẽ muốn cho phép các chuỗi như thế.

> **EN [05:34]:** So I would be a little bit hesitant to try to strictly validate the input string in this particular case. Well, we've got our first tool function put together. Let's come back in just a moment and understand how to write out a JSON schema spec to describe this tool function.

**VI [05:34]:** Vì vậy, tôi sẽ hơi e ngại việc cố gắng kiểm tra quá chặt chẽ chuỗi đầu vào trong trường hợp cụ thể này. Vậy là chúng ta đã hoàn thành hàm tool đầu tiên của mình. Hãy quay lại ngay sau ít phút để tìm hiểu cách viết một đặc tả JSON schema nhằm mô tả hàm tool này.
