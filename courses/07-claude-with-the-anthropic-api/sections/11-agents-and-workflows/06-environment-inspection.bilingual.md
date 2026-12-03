# 11.6 — Environment inspection
**Tiêu đề (VI):** Kiểm tra môi trường
- **Khóa học:** Building with the Claude API · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287798
- **Bản tiếng Anh nguyên gốc:** [`06-environment-inspection.en.md`](./06-environment-inspection.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building AI agents, one crucial concept often gets overlooked: environment inspection. Claude operates blindly - it needs to be able to observe and understand the results of its actions to work effectively.

**VI:** Khi xây dựng AI agent, có một khái niệm cực kỳ quan trọng thường bị bỏ qua: **environment inspection** (kiểm tra môi trường). Claude vốn hoạt động một cách "mù mờ" — nó cần có khả năng quan sát và hiểu được kết quả từ các hành động của mình để làm việc hiệu quả.

## Why Environment Inspection Matters
## Tại sao kiểm tra môi trường lại quan trọng

> **EN:**
> Think about how Claude works with computer use. Every time Claude performs an action like typing text or clicking a button, it immediately receives a screenshot to understand what happened. This isn't just a nice-to-have feature - it's essential.

**VI:** Hãy nghĩ về cách Claude hoạt động với tính năng computer use. Mỗi lần Claude thực hiện một hành động như nhập văn bản hoặc nhấp vào một nút, nó sẽ lập tức nhận lại ảnh chụp màn hình để hiểu chuyện gì đã xảy ra. Đây không chỉ là một tính năng phụ trợ — mà là yếu tố thiết yếu.

> **EN:**
> From Claude's perspective, clicking a button could navigate to a new page, open a menu, or trigger any number of changes. Without being able to see the results, Claude has no way to understand whether its action succeeded or what the new state of the environment looks like.

**VI:** Từ góc nhìn của Claude, việc nhấp vào một nút có thể dẫn đến một trang mới, mở ra một menu, hoặc kích hoạt vô số thay đổi khác. Nếu không thể nhìn thấy kết quả, Claude sẽ không có cách nào biết hành động của mình đã thành công hay chưa, hoặc trạng thái mới của môi trường đang như thế nào.

## Reading Before Writing
## Đọc trước khi ghi

> **EN:**
> This same principle applies to file operations. Before Claude can modify any file, it needs to understand the current contents. This might seem obvious, but it's a pattern you should always follow when building agents.

**VI:** Nguyên tắc tương tự cũng áp dụng cho các thao tác với tệp tin. Trước khi có thể chỉnh sửa bất kỳ tệp nào, Claude cần hiểu nội dung hiện tại của tệp đó. Điều này nghe có vẻ hiển nhiên, nhưng đây là một nguyên mẫu bạn luôn nên tuân thủ khi xây dựng agent.

> **EN:**
> In the example above, when asked to add a new route to a Python file, Claude first reads the existing code to understand the current structure. Only then can it safely make the requested changes without breaking existing functionality.

**VI:** Trong ví dụ trên, khi được yêu cầu thêm một route mới vào tệp Python, Claude sẽ đọc đoạn code hiện có trước để nắm được cấu trúc hiện tại. Chỉ sau đó nó mới có thể thực hiện các thay đổi được yêu cầu một cách an toàn mà không làm hỏng các chức năng sẵn có.

## System Prompts for Environment Inspection
## System prompt cho việc kiểm tra môi trường

> **EN:**
> You can guide Claude to inspect its environment through system prompts. For complex tasks like video generation, this becomes especially important.

**VI:** Bạn có thể hướng dẫn Claude kiểm tra môi trường của nó thông qua system prompt. Với các tác vụ phức tạp như tạo video, điều này lại càng trở nên đặc biệt quan trọng.

> **EN:**
> Consider a video creation agent that needs to:

**VI:** Hãy xét một agent tạo video cần thực hiện các việc sau:

> **EN:**
> - Generate video content using tools like FFmpeg

**VI:** - Tạo nội dung video bằng các công cụ như FFmpeg

> **EN:**
> - Verify that audio dialogue is placed correctly

**VI:** - Xác minh rằng phần thoại âm thanh được đặt đúng vị trí

> **EN:**
> - Check that visual elements appear as expected

**VI:** - Kiểm tra xem các yếu tố hình ảnh có hiển thị đúng như mong đợi không

> **EN:**
> You might include system prompt instructions like:

**VI:** Bạn có thể đưa vào system prompt các chỉ dẫn như:

> **EN:**
> - Use the bash tool to run whisper.cpp and generate caption files with timestamps to verify dialogue placement

**VI:** - Sử dụng công cụ bash để chạy whisper.cpp và tạo tệp phụ đề có dấu thời gian nhằm xác minh vị trí lời thoại

> **EN:**
> - Use FFmpeg to extract screenshots from the video at regular intervals to visually inspect the output

**VI:** - Sử dụng FFmpeg để trích xuất ảnh chụp màn hình từ video theo các khoảng thời gian đều đặn nhằm kiểm tra trực quan đầu ra

> **EN:**
> - Compare the generated content against the original requirements

**VI:** - Đối chiếu nội dung được tạo ra với các yêu cầu ban đầu

## Benefits of Environment Inspection
## Lợi ích của việc kiểm tra môi trường

> **EN:**
> When Claude can inspect its environment, several things improve:

**VI:** Khi Claude có thể kiểm tra môi trường của mình, nhiều khía cạnh sẽ được cải thiện:

> **EN:**
> - Better progress tracking - Claude can gauge how close it is to completing a task

**VI:** - Theo dõi tiến độ tốt hơn — Claude có thể ước lượng được mình đã đi đến đâu trên lộ trình hoàn thành tác vụ

> **EN:**
> - Error handling - Unexpected results can be detected and corrected

**VI:** - Xử lý lỗi — Các kết quả ngoài ý muốn có thể được phát hiện và khắc phục

> **EN:**
> - Quality assurance - Output can be verified before considering a task complete

**VI:** - Đảm bảo chất lượng — Đầu ra có thể được kiểm chứng trước khi coi tác vụ là hoàn tất

> **EN:**
> - Adaptive behavior - Claude can adjust its approach based on what it observes

**VI:** - Hành vi thích ứng — Claude có thể điều chỉnh cách tiếp cận dựa trên những gì nó quan sát được

## Practical Implementation
## Triển khai thực tế

> **EN:**
> When designing your own agents, always ask: "How will Claude know if this action worked?" Whether you're working with files, APIs, or user interfaces, provide tools and instructions that let Claude observe the results of its actions.

**VI:** Khi thiết kế agent cho riêng mình, bạn hãy luôn tự hỏi: "Làm thế nào Claude biết được hành động này có thành công hay không?". Dù bạn đang làm việc với tệp tin, API hay giao diện người dùng, hãy cung cấp các công cụ và chỉ dẫn cho phép Claude quan sát kết quả hành động của nó.

> **EN:**
> This might mean:

**VI:** Điều này có thể bao gồm:

> **EN:**
> - Reading file contents before modifications

**VI:** - Đọc nội dung tệp trước khi chỉnh sửa

> **EN:**
> - Taking screenshots after UI interactions

**VI:** - Chụp ảnh màn hình sau các tương tác UI

> **EN:**
> - Checking API responses for expected data

**VI:** - Kiểm tra phản hồi API để tìm dữ liệu kỳ vọng

> **EN:**
> - Validating generated content against requirements

**VI:** - Xác thực nội dung được tạo ra dựa trên các yêu cầu

> **EN:**
> Environment inspection transforms Claude from a blind executor of commands into an agent that can truly understand and adapt to its working environment.

**VI:** Kiểm tra môi trường giúp biến Claude từ một cỗ máy thực thi lệnh một cách mù quáng thành một agent thực sự có khả năng thấu hiểu và thích ứng với môi trường làm việc của mình.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next idea around agents that we are going to discuss is environment inspection. When we were taking a look at computer use previously, you might recall something interesting. After every single action that we saw logged out on the left hand side, like typing or moving the mouse, we always seem to see a screenshot immediately after, and that's what I'm showing you in this diagram right here. Claude, attempted to type out some text, and we see that logged in the first panel up here, and then right after it, we saw a screenshot appear immediately. I'd like you to look at computer use from Claude's perspective. Claude attempts to type or click somewhere and presumably the page is going to change, but Claude doesn't really understand how. Clicking on a button might navigate to a new page or it might open up a menu. In order to understand the result of any action it took, Claude needed a screenshot to understand the new state or the environment that it was in. This same idea holds for any agent that we assemble. After taking inaction, and sometimes before taking inaction, Claude really needs a way of evaluating the result of the action, often beyond whatever just a tool returns.

**VI [00:00]:** Ý tưởng tiếp theo xoay quanh agent mà chúng ta sẽ thảo luận là environment inspection (kiểm tra môi trường). Khi xem xét tính năng computer use trước đây, có thể bạn còn nhớ một điều thú vị. Sau mỗi một hành động được ghi nhận ở phía bên trái, chẳng hạn như gõ phím hay di chuyển chuột, chúng ta luôn thấy một ảnh chụp màn hình xuất hiện ngay sau đó — và đó chính là điều tôi đang minh họa cho bạn trong sơ đồ ngay tại đây. Claude đã thử nhập một đoạn văn bản, chúng ta thấy thao tác đó được ghi lại ở khung đầu tiên phía trên, và ngay sau đó là một ảnh chụp màn hình hiện ra tức thì. Tôi muốn bạn nhìn nhận computer use từ góc độ của Claude. Claude thử gõ hoặc nhấp chuột vào đâu đó và nhiều khả năng trang web sẽ thay đổi, nhưng Claude không thực sự biết nó thay đổi thế nào. Việc nhấp vào một nút có thể điều hướng sang trang mới hoặc mở ra một menu. Để hiểu kết quả của bất kỳ hành động nào vừa thực hiện, Claude cần một ảnh chụp màn hình để nắm bắt trạng thái mới hoặc môi trường hiện tại mà nó đang tương tác. Tư duy tương tự cũng đúng với mọi agent mà chúng ta xây dựng. Sau khi thực hiện một hành động — và đôi khi là cả trước khi hành động — Claude thực sự cần một cách để đánh giá kết quả của hành động đó, thường là vượt ra ngoài những gì mà riêng một công cụ trả về.

> **EN [01:01]:** By helping Claude understand its environment, it can better gauge its progress towards completing a task, and also better deal with unexpected results or errors. We can see a very similar idea when we make use of Claude code. So in this screenshot, at the very top, I've asked Claude to update the main.py file. Now, the task I've given Claude here of adding in an additional route is really simple. But before we can ever modify that file in any way, this is going to seem really obvious. Well, Claude needs to understand what the current code is inside the file first. So Claude needs some way of reading the contents of a file. Now again, I know it seems really obvious, but I would encourage you to think about this idea around reading a file before writing to it anytime you're building an agent of your own. This idea is even applicable to our social media video agent. So whenever we make a request off to Claude, we might give it a task like create a video on Python and post it to my social media account, along with our list of tools. Then we might provide some special instructions inside of a system prompt, helping Claude understand how can inspect its environment after generating a video. Personally, if I

**VI [01:01]:** Bằng cách giúp Claude hiểu được môi trường của mình, nó có thể ước lượng tốt hơn tiến độ hướng tới việc hoàn thành tác vụ, cũng như xử lý tốt hơn các kết quả ngoài ý muốn hoặc lỗi phát sinh. Chúng ta cũng thấy một ý tưởng rất giống vậy khi sử dụng Claude Code. Trong ảnh chụp màn hình này, ở ngay phía trên cùng, tôi đã yêu cầu Claude cập nhật tệp main.py. Nhiệm vụ tôi giao cho Claude ở đây — thêm một route mới — thực ra rất đơn giản. Nhưng trước khi có thể chỉnh sửa tệp đó theo bất kỳ cách nào, điều này nghe sẽ rất hiển nhiên: Claude cần hiểu đoạn code hiện tại bên trong tệp trước đã. Vì vậy Claude cần một cách nào đó để đọc nội dung của tệp. Một lần nữa, tôi biết điều này nghe có vẻ quá rõ ràng, nhưng tôi khuyến khích bạn hãy luôn nghĩ đến nguyên tắc đọc tệp trước khi ghi vào tệp bất cứ khi nào bạn tự xây dựng agent cho riêng mình. Ý tưởng này thậm chí còn áp dụng được cho agent làm video mạng xã hội của chúng ta. Mỗi khi gửi yêu cầu cho Claude, chúng ta có thể giao cho nó một tác vụ như tạo một video về Python và đăng lên tài khoản mạng xã hội của tôi, kèm theo danh sách công cụ. Sau đó, chúng ta có thể cung cấp một số chỉ dẫn đặc biệt bên trong system prompt, giúp Claude hiểu cách kiểm tra môi trường của nó sau khi tạo xong video. Cá nhân tôi, nếu

> **EN [02:04]:** was relying upon Claude to use FFimPig to generate a video, I would kind of expect it to maybe sometimes make mistakes around the placement of dialogue. So specifically, when audio clips would play, that it generated using some text-to-speech functionality. To help Claude better understand its progress around completing a task when making one of these videos, I might give it some instructions to make use of the BASH tool specifically to run a program called, specifically Whisper CPP. This is a program we can use to generate caption files automatically out of a video. And those caption files have timestamps inside them, so Claude could use this program to make sure the dialog was placed correctly. We might also advise Claude to use the bash tool to run ffimpeg, which has the ability to extract screenshots out of a video.

**VI [02:04]:** trông cậy vào Claude sử dụng FFmpeg để tạo video, tôi cũng sẽ lường trước rằng đôi khi nó có thể mắc sai sót trong việc sắp xếp vị trí lời thoại — cụ thể là thời điểm các đoạn âm thanh được phát ra từ tính năng chuyển văn bản thành giọng nói. Để giúp Claude nắm bắt tốt hơn tiến độ hoàn thành tác vụ khi làm những video kiểu này, tôi có thể đưa cho nó một số chỉ dẫn sử dụng công cụ bash để chạy một chương trình cụ thể là whisper.cpp. Đây là chương trình chúng ta có thể dùng để tự động tạo tệp phụ đề từ một video. Và các tệp phụ đề đó có chứa dấu thời gian bên trong, nhờ vậy Claude có thể dùng chương trình này để đảm bảo lời thoại được đặt đúng chỗ. Chúng ta cũng có thể hướng dẫn Claude dùng công cụ bash để chạy FFmpeg, vốn có khả năng trích xuất ảnh chụp màn hình từ video.

> **EN [02:48]:** We might tell Claude to extract a screenshot from every second or every 10 seconds, and take a look at the screenshots just to make sure that the video looks as it kind of expects it to look. This allows Claude to inspect the results of its actions, the actual video I created, and make sure that it's completing the task as it should.

**VI [02:48]:** Chúng ta có thể bảo Claude trích xuất một ảnh chụp màn hình ở mỗi giây hoặc mỗi 10 giây, rồi xem lại các ảnh chụp đó để chắc chắn rằng video trông đúng như những gì nó kỳ vọng. Điều này cho phép Claude kiểm tra kết quả hành động của mình — chính là video thực tế vừa được tạo ra — và đảm bảo nó đang hoàn thành tác vụ đúng như yêu cầu.
