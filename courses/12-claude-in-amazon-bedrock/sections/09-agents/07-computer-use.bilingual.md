# 9.7 — Computer Use
**Tiêu đề (VI):** Computer Use
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276807
- **Bản tiếng Anh nguyên gốc:** [`07-computer-use.en.md`](./07-computer-use.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Computer use is a powerful feature that lets Claude interact directly with desktop environments, essentially giving it the ability to control a computer like a human would. This opens up entirely new possibilities for automation, testing, and complex workflows that go beyond simple text generation.

**VI:** Computer use là một tính năng mạnh mẽ cho phép Claude tương tác trực tiếp với môi trường desktop, về cơ bản mang lại cho Claude khả năng điều khiển máy tính như con người. Điều này mở ra những khả năng hoàn toàn mới cho việc tự động hóa, kiểm thử và các quy trình làm việc phức tạp vượt xa việc tạo văn bản đơn thuần.

## What Computer Use Can Do
## Computer Use có thể làm gì

> **EN:**
> Instead of just describing what to do or generating code, Claude can actually perform tasks by:

**VI:** Thay vì chỉ mô tả các bước cần làm hoặc tạo mã nguồn, Claude có thể trực tiếp thực hiện tác vụ bằng cách:

> **EN:**
> - Taking screenshots to see what's on screen

**VI:** - Chụp ảnh màn hình để quan sát những gì đang hiển thị

> **EN:**
> - Clicking buttons and links

**VI:** - Nhấp vào các nút và liên kết

> **EN:**
> - Typing text into forms and applications

**VI:** - Nhập văn bản vào biểu mẫu và ứng dụng

> **EN:**
> - Navigating between different applications and browser tabs

**VI:** - Điều hướng giữa các ứng dụng và tab trình duyệt khác nhau

> **EN:**
> - Following multi-step processes that require visual feedback

**VI:** - Thực hiện các quy trình nhiều bước đòi hỏi phản hồi trực quan

> **EN:**
> This makes it particularly valuable for tasks like quality assurance testing, where you need to interact with a user interface and verify that everything works as expected.

**VI:** Điều này khiến tính năng trở nên đặc biệt hữu ích cho các tác vụ như kiểm thử đảm bảo chất lượng (QA), nơi bạn cần tương tác với giao diện người dùng và xác minh mọi thứ hoạt động đúng như mong đợi.

## Real-World Example: Automated QA Testing
## Ví dụ thực tế: Kiểm thử QA tự động

> **EN:**
> Here's a practical scenario that shows the power of computer use. Imagine you've built a React component with an autocomplete feature - users can type `@` to mention files or resources. The component seems to work fine at first glance, but you want to thoroughly test it for edge cases.

**VI:** Dưới đây là một kịch bản thực tế cho thấy sức mạnh của computer use. Hãy hình dung bạn vừa xây dựng một React component có tính năng autocomplete (tự động gợi ý) - người dùng có thể gõ `@` để nhắc đến (mention) các tệp hoặc tài nguyên. Thoạt nhìn component này có vẻ hoạt động ổn, nhưng bạn muốn kiểm thử kỹ lưỡng cho các trường hợp biên (edge cases).

> **EN:**
> Rather than manually testing every scenario yourself, you can set up Claude with computer use to handle the QA process. You provide Claude with specific test cases to run:

**VI:** Thay vì tự mình kiểm thử thủ công từng kịch bản, bạn có thể thiết lập Claude với computer use để xử lý quy trình QA. Bạn cung cấp cho Claude các test case cụ thể để chạy:

> **EN:**
> - Verify that typing "Did you read @" displays autocomplete options

**VI:** - Xác minh rằng khi gõ "Did you read @", các tùy chọn autocomplete sẽ hiển thị

> **EN:**
> - Test that pressing Enter properly adds a mention to the text area

**VI:** - Kiểm thử rằng khi nhấn Enter, một mention sẽ được thêm đúng cách vào vùng văn bản (text area)

> **EN:**
> - Check that pressing backspace after adding mentions shows the autocomplete list in the correct position

**VI:** - Kiểm tra rằng khi nhấn phím backspace sau khi đã thêm các mention, danh sách autocomplete vẫn hiển thị đúng vị trí

> **EN:**
> Claude will systematically work through each test case, taking screenshots, interacting with the interface, and documenting what happens. In this example, Claude discovered that while the first two tests passed, the third one failed - the autocomplete dropdown was appearing in the wrong location when users pressed backspace.

**VI:** Claude sẽ lần lượt xử lý từng test case một cách có hệ thống: chụp ảnh màn hình, tương tác với giao diện và ghi lại những gì xảy ra. Trong ví dụ này, Claude phát hiện ra rằng dù hai bài kiểm thử đầu tiên đều đạt, bài kiểm thử thứ ba lại thất bại - danh sách thả xuống autocomplete xuất hiện sai vị trí khi người dùng nhấn phím backspace.

## How the Testing Process Works
## Quy trình kiểm thử diễn ra như thế nào

> **EN:**
> When you give Claude a testing task, it follows a structured approach:

**VI:** Khi bạn giao cho Claude một tác vụ kiểm thử, Claude sẽ tuân theo một quy trình có cấu trúc:

> **EN:**
> - Opens a browser and navigates to your application

**VI:** - Mở trình duyệt và điều hướng đến ứng dụng của bạn

> **EN:**
> - Executes each test case step by step

**VI:** - Thực thi từng test case theo từng bước

> **EN:**
> - Takes screenshots to verify visual behavior

**VI:** - Chụp ảnh màn hình để xác minh hành vi hiển thị

> **EN:**
> - Refreshes the page between tests to ensure clean state

**VI:** - Làm mới trang giữa các lần kiểm thử để đảm bảo trạng thái sạch

> **EN:**
> - Documents results with specific details about what passed or failed

**VI:** - Ghi lại kết quả kèm chi tiết cụ thể về những gì đạt hoặc thất bại

> **EN:**
> - Provides a summary report with actionable findings

**VI:** - Cung cấp báo cáo tóm tắt cùng các phát hiện có thể hành động ngay

> **EN:**
> The key advantage is that Claude can catch issues you might miss during manual testing, and it can run the same tests consistently every time you make changes to your code.

**VI:** Ưu điểm nổi bật là Claude có thể phát hiện những lỗi mà bạn dễ bỏ sót khi kiểm thử thủ công, đồng thời chạy lại cùng bộ kiểm thử một cách nhất quán mỗi khi bạn thay đổi mã nguồn.

## Setting Up Computer Use
## Thiết lập Computer Use

> **EN:**
> Computer use runs in an isolated environment for security. The typical setup involves:

**VI:** Computer use chạy trong một môi trường cô lập để đảm bảo bảo mật. Thiết lập điển hình bao gồm:

> **EN:**
> - A Docker container running a desktop environment

**VI:** - Một Docker container chạy môi trường desktop

> **EN:**
> - A browser instance that Claude can control

**VI:** - Một phiên bản trình duyệt mà Claude có thể điều khiển

> **EN:**
> - A chat interface where you give Claude instructions

**VI:** - Một giao diện trò chuyện nơi bạn đưa ra hướng dẫn cho Claude

> **EN:**
> - Complete isolation from your main system

**VI:** - Sự cô lập hoàn toàn khỏi hệ thống chính của bạn

> **EN:**
> This isolation is crucial because it means Claude can interact with applications and websites without any risk to your personal data or system security.

**VI:** Sự cô lập này đóng vai trò then chốt vì nó đồng nghĩa với việc Claude có thể tương tác với các ứng dụng và trang web mà không gây bất kỳ rủi ro nào cho dữ liệu cá nhân hay bảo mật hệ thống của bạn.

## Best Practices for Computer Use
## Các thực hành tốt nhất cho Computer Use

> **EN:**
> When working with computer use, keep these guidelines in mind:

**VI:** Khi làm việc với computer use, hãy ghi nhớ những nguyên tắc sau:

> **EN:**
> - Be specific about what you want Claude to test or accomplish

**VI:** - Nêu rõ ràng và cụ thể những gì bạn muốn Claude kiểm thử hoặc hoàn thành

> **EN:**
> - Provide clear success criteria for each task

**VI:** - Cung cấp tiêu chí thành công rõ ràng cho từng tác vụ

> **EN:**
> - Break complex workflows into smaller, manageable steps

**VI:** - Chia nhỏ các quy trình phức tạp thành những bước nhỏ, dễ quản lý

> **EN:**
> - Always run computer use in isolated environments

**VI:** - Luôn chạy computer use trong các môi trường cô lập

> **EN:**
> - Review Claude's findings and verify important results manually

**VI:** - Xem xét lại các phát hiện của Claude và tự kiểm chứng các kết quả quan trọng

> **EN:**
> Computer use represents a significant step forward in AI capabilities, moving from generating text about tasks to actually performing them. Whether you're doing QA testing, automating repetitive workflows, or exploring complex applications, it can save substantial time while providing consistent, documented results.

**VI:** Computer use đánh dấu một bước tiến lớn về năng lực của AI, chuyển từ việc tạo văn bản mô tả tác vụ sang trực tiếp thực hiện chúng. Dù bạn đang kiểm thử QA, tự động hóa các quy trình lặp đi lặp lại hay khám phá các ứng dụng phức tạp, tính năng này đều có thể giúp tiết kiệm đáng kể thời gian mà vẫn mang lại kết quả nhất quán và được ghi chép đầy đủ.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's take a look at the computer use feature inside of Claude. We're going to cover this in three different parts. I'm going to first give you a quick demonstration of computer use and help you understand why it's useful. We'll then take a look at some behind the scenes stuff and understand how computer use works. And then I'll show you how to set up the reference implementation, so you can test out computer use on your own. So let's get to it. Let's first go over a quick demonstration of computer use. For this demonstration, I've put together a very small web application. All it does is show a text area that supports the ability to mention a file or some kind of resource using the at symbol. So if I enter test and then at, I can scroll through a bunch of different options and eventually hit enter to select that particular option.

**VI [00:00]:** Hãy cùng tìm hiểu tính năng computer use bên trong Claude. Chúng ta sẽ đi qua nội dung này theo ba phần. Đầu tiên, tôi sẽ trình diễn nhanh về computer use và giúp bạn hiểu lý do vì sao tính năng này hữu ích. Tiếp theo, chúng ta sẽ xem xét cơ chế phía sau để hiểu cách computer use hoạt động. Sau đó, tôi sẽ hướng dẫn bạn cách thiết lập bản triển khai tham chiếu (reference implementation) để bạn có thể tự mình trải nghiệm computer use. Bắt đầu thôi nào. Trước hết, hãy cùng xem phần trình diễn nhanh về computer use. Cho phần demo này, tôi đã dựng sẵn một ứng dụng web rất nhỏ. Tất cả những gì nó làm là hiển thị một vùng văn bản hỗ trợ khả năng nhắc đến (mention) một tệp hoặc một tài nguyên nào đó bằng ký hiệu @. Vì vậy, nếu tôi nhập test rồi gõ @, tôi có thể cuộn qua nhiều tùy chọn khác nhau và nhấn Enter để chọn tùy chọn mong muốn.

> **EN [00:41]:** Now, first glance, this thing appears to be working just fine. I can add in as many different mentions as I want. But if we use it a little bit more, we'll start to see a lot of janky behavior. For example, if I add in two mentions and then press the backspace key, I'll see that I suddenly get a pop up on the top left hand side of the screen. So it's clear that this thing doesn't quite work as expected. Now I could spend my time as a software engineer to sit here and figure out all the different cases in which this component fails. Or alternatively, I can delegate this task off to Claude's computer use. Let me show you how we do that. Now I have already set up a computer use environment in this window.

**VI [00:41]:** Thoạt nhìn, mọi thứ có vẻ hoạt động bình thường. Tôi có thể thêm bao nhiêu mention tùy thích. Nhưng nếu dùng thêm một chút, chúng ta sẽ bắt đầu thấy rất nhiều hành vi lỗi vặt (janky). Ví dụ, nếu tôi thêm hai mention rồi nhấn phím backspace, tôi sẽ thấy một cửa sổ bật lên đột ngột xuất hiện ở góc trên bên trái màn hình. Rõ ràng là thành phần này không hoạt động đúng như mong đợi. Lúc này, với tư cách là một kỹ sư phần mềm, tôi có thể tự ngồi lần mò mọi trường hợp khiến component này gặp lỗi. Hoặc cách khác, tôi có thể giao tác vụ này cho computer use của Claude. Để tôi chỉ cho bạn cách chúng ta làm điều đó. Hiện tại tôi đã thiết lập sẵn một môi trường computer use ngay trong cửa sổ này.

> **EN [01:21]:** So this is a demo that you and I are going to eventually set up on your computer a little bit later on inside this section. On the right hand side is a browser that is running inside of a Docker container. So this browser is completely isolated from the rest of my system. And then on the left hand side, I have a chat interface where I can give direct instructions to Claude and get Claude to interact with this browser in some particular way. Inside of that chat interface, I'm going to enter in a rather large prompt to Claude. I'm going to tell Claude that it's going to do some QA testing on a React component hosted at some particular address. I then outline some testing process for Claude and then some different test cases to go through.

**VI [01:21]:** Đây là bản demo mà lát nữa bạn và tôi sẽ cùng thiết lập trên máy tính của bạn trong phần này. Ở phía bên phải là một trình duyệt đang chạy bên trong một Docker container. Nhờ vậy, trình duyệt này hoàn toàn cô lập với phần còn lại của hệ thống. Còn ở phía bên trái, tôi có một giao diện trò chuyện nơi tôi có thể gửi hướng dẫn trực tiếp cho Claude và yêu cầu Claude tương tác với trình duyệt này theo một cách cụ thể. Trong giao diện trò chuyện đó, tôi sẽ nhập một prompt khá dài cho Claude. Tôi sẽ thông báo với Claude rằng nó sẽ thực hiện kiểm thử QA trên một React component được host tại một địa chỉ cụ thể. Sau đó tôi phác thảo quy trình kiểm thử cho Claude cùng một số test case khác nhau cần đi qua.

> **EN [01:59]:** And at the very end, I'm asking Claude to write out a concise report that summarizes the output of all these different tests. So again, I'm using Claude computer use here to automate some QA testing, just to save myself some time. I'm going to take this big prompt, enter it into this chat interface. And then Claude is immediately going to spring into action. Claude is going to follow us in the instructions I listed inside there. So it's going to try to navigate to that site where I hosted this application and then go through each of those different test cases. The first test case will just verify that the autocomplete options appear. The second test case will verify that pressing enter will insert a mention.

**VI [01:59]:** Và ở phần cuối cùng, tôi yêu cầu Claude viết ra một báo cáo ngắn gọn tóm tắt kết quả của tất cả các bài kiểm thử này. Một lần nữa, ở đây tôi đang dùng tính năng computer use của Claude để tự động hóa công việc kiểm thử QA, nhằm tiết kiệm thời gian cho bản thân. Tôi sẽ lấy prompt dài này, nhập vào giao diện trò chuyện. Ngay lập tức, Claude sẽ bắt tay vào hành động. Claude sẽ làm theo các hướng dẫn tôi đã liệt kê bên trong đó. Nó sẽ truy cập vào trang web nơi tôi host ứng dụng này rồi lần lượt đi qua từng test case. Test case đầu tiên chỉ đơn giản là xác minh các tùy chọn autocomplete có xuất hiện hay không. Test case thứ hai sẽ xác minh việc nhấn Enter có chèn đúng một mention hay không.

> **EN [02:38]:** And the third will make sure that pressing that backspace key shows the autocomplete options underneath the mention itself and not on the top left hand side. After all the test cases run, we'll see some output in the chat window. So it tells me that the first test and the second test passed, but the third one failed. So again, this is a sign to me that I probably need to go and investigate this test case myself and figure out how to fix this. Either way, Claude's computer use functionality saved me, the developer, a lot of time in this QA process.

**VI [02:38]:** Và test case thứ ba sẽ đảm bảo rằng việc nhấn phím backspace hiển thị các tùy chọn autocomplete ngay bên dưới chính mention đó, chứ không phải ở góc trên bên trái. Sau khi tất cả test case chạy xong, chúng ta sẽ thấy kết quả hiển thị trong cửa sổ trò chuyện. Nó báo cho tôi biết bài kiểm thử thứ nhất và thứ hai đã đạt, nhưng bài thứ ba thất bại. Đây là dấu hiệu cho thấy có lẽ tôi cần tự mình kiểm tra lại test case này và tìm cách sửa lỗi. Dù thế nào đi nữa, tính năng computer use của Claude đã giúp một lập trình viên như tôi tiết kiệm rất nhiều thời gian trong quy trình QA này.
