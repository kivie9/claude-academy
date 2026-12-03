# 9.6 — Automated debugging
**Tiêu đề (VI):** Debug tự động
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276812
- **Bản tiếng Anh nguyên gốc:** [`06-automated-debugging.en.md`](./06-automated-debugging.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude isn't just for writing code in your editor. It can also monitor your production applications and automatically fix errors as they occur. This creates a powerful automated debugging workflow that can catch and resolve issues before they impact your users.

**VI:** Claude không chỉ giúp bạn viết code trong trình soạn thảo. Nó còn có thể giám sát các ứng dụng đang chạy trên môi trường production và tự động sửa lỗi ngay khi phát sinh. Điều này tạo nên một quy trình debug tự động mạnh mẽ, giúp phát hiện và xử lý sự cố trước khi chúng ảnh hưởng đến người dùng của bạn.

## The Problem: Production-Only Errors
## Vấn đề: Lỗi chỉ xuất hiện trên production

> **EN:**
> One of the most frustrating debugging scenarios is when your application works perfectly in development but fails in production. You might test everything locally, deploy with confidence, only to discover that certain features aren't working in the live environment.

**VI:** Một trong những tình huống debug gây ức chế nhất là khi ứng dụng chạy hoàn hảo ở môi trường phát triển nhưng lại gặp lỗi trên production. Bạn có thể đã kiểm thử mọi thứ ở máy cục bộ (local), tự tin triển khai, để rồi phát hiện một số tính năng không hoạt động trên môi trường thực tế.

> **EN:**
> Consider a simple chatbot application that works flawlessly during local testing. You can ask questions, generate spreadsheets with fake data, and everything responds as expected. But when you deploy the same code to AWS Amplify and run identical tests, the spreadsheet generation fails silently - the request goes through, but no data appears.

**VI:** Hãy xem xét một ứng dụng chatbot đơn giản hoạt động trơn tru khi kiểm thử cục bộ. Bạn có thể đặt câu hỏi, tạo bảng tính với dữ liệu giả lập, và mọi thứ đều phản hồi đúng như kỳ vọng. Nhưng khi bạn triển khai chính đoạn code đó lên AWS Amplify và chạy các bài kiểm thử y hệt, tính năng tạo bảng tính lại âm thầm thất bại — request vẫn đi qua, nhưng không có dữ liệu nào xuất hiện.

## Traditional Debugging Approach
## Cách debug truyền thống

> **EN:**
> Typically, you'd need to:

**VI:** Thông thường, bạn sẽ cần:

> **EN:**
> - Hunt through CloudWatch logs to find error messages

**VI:** - Lục tìm trong log của CloudWatch để thấy thông báo lỗi

> **EN:**
> - Parse complex error details and stack traces

**VI:** - Phân tích các chi tiết lỗi và stack trace phức tạp

> **EN:**
> - Manually debug why the code behaves differently in production

**VI:** - Debug thủ công để tìm hiểu vì sao code lại hành xử khác trên production

> **EN:**
> - Fix the issue and redeploy

**VI:** - Sửa lỗi và triển khai lại

> **EN:**
> This process can be time-consuming, especially when dealing with cryptic error messages like "The provided model identifier is invalid" buried in extensive log output.

**VI:** Quá trình này có thể tốn rất nhiều thời gian, đặc biệt là khi phải đối mặt với những thông báo lỗi khó hiểu như "The provided model identifier is invalid" bị chôn vùi trong hàng loạt dữ liệu log khổng lồ.

## Automated Error Detection and Fixing
## Tự động phát hiện và sửa lỗi

> **EN:**
> Instead of manual debugging, you can create a GitHub Action that runs automatically every day to monitor your production environment. This workflow delegates the entire debugging process to Claude.

**VI:** Thay vì debug thủ công, bạn có thể tạo một GitHub Action chạy tự động hằng ngày để giám sát môi trường production của mình. Quy trình này ủy thác toàn bộ quá trình debug cho Claude.

> **EN:**
> Here's how the automated workflow operates:

**VI:** Dưới đây là cách quy trình tự động này vận hành:

> **EN:**
> - Setup : The GitHub Action checks out your repository, installs dependencies, and sets up Claude

**VI:** - Thiết lập: GitHub Action sẽ checkout repository của bạn, cài đặt các dependency và thiết lập Claude

> **EN:**
> - Log Analysis : Uses AWS CLI to fetch CloudWatch logs from the last 24 hours

**VI:** - Phân tích log: Sử dụng AWS CLI để lấy log từ CloudWatch trong 24 giờ qua

> **EN:**
> - Error Processing : Claude analyzes the logs, removes duplicates, and identifies unique errors

**VI:** - Xử lý lỗi: Claude phân tích log, loại bỏ các mục trùng lặp và xác định các lỗi riêng biệt

> **EN:**
> - Fix Implementation : Claude attempts to fix each error by modifying the appropriate code

**VI:** - Triển khai bản sửa lỗi: Claude tìm cách sửa từng lỗi bằng cách chỉnh sửa đoạn code tương ứng

> **EN:**
> - Pull Request Creation : Commits the fixes and automatically opens a pull request for review

**VI:** - Tạo pull request: Commit các thay đổi đã sửa và tự động mở một pull request để bạn review

## Real-World Example
## Ví dụ thực tế

> **EN:**
> In the chatbot example, Claude discovered that the production environment was using an invalid model identifier. The error occurred because of a typo in the model ID that was only referenced in production configuration.

**VI:** Trong ví dụ ứng dụng chatbot, Claude phát hiện ra rằng môi trường production đang sử dụng một mã định danh model không hợp lệ. Lỗi xảy ra do một lỗi gõ nhầm (typo) ở tên model ID vốn chỉ được tham chiếu trong cấu hình của production.

> **EN:**
> Claude identified the issue, found the correct model ID format, and updated the configuration file. The fix was then committed with a clear explanation of what went wrong and how it was resolved.

**VI:** Claude đã xác định được vấn đề, tìm ra định dạng model ID chính xác và cập nhật file cấu hình. Bản sửa lỗi sau đó được commit kèm theo lời giải thích rõ ràng về nguyên nhân gây lỗi và cách vấn đề đã được khắc phục.

## Benefits of Automated Debugging
## Lợi ích của việc debug tự động

> **EN:**
> - Proactive Monitoring : Catches errors before you're even aware they exist

**VI:** - Giám sát chủ động: Phát hiện lỗi trước cả khi bạn nhận ra chúng tồn tại

> **EN:**
> - Time Savings : Eliminates manual log hunting and debugging sessions

**VI:** - Tiết kiệm thời gian: Loại bỏ các công đoạn lục tìm log và debug thủ công

> **EN:**
> - Clear Documentation : Each fix comes with detailed explanations

**VI:** - Tài liệu rõ ràng: Mỗi bản sửa lỗi đều đi kèm phần giải thích chi tiết

> **EN:**
> - Review Process : Pull requests allow you to verify fixes before merging

**VI:** - Quy trình review: Pull request cho phép bạn kiểm tra kỹ bản sửa lỗi trước khi merge

> **EN:**
> - Continuous Improvement : Runs automatically to catch new issues as they arise

**VI:** - Cải thiện liên tục: Chạy tự động để kịp thời phát hiện các sự cố mới ngay khi chúng phát sinh

## Implementation Considerations
## Những điểm cần lưu ý khi triển khai

> **EN:**
> When setting up automated debugging workflows:

**VI:** Khi thiết lập các quy trình debug tự động:

> **EN:**
> - Configure appropriate AWS permissions for CloudWatch access

**VI:** - Cấu hình quyền AWS phù hợp để truy cập CloudWatch

> **EN:**
> - Set reasonable limits on the number of errors processed to stay within context windows

**VI:** - Đặt giới hạn hợp lý cho số lượng lỗi được xử lý nhằm đảm bảo nằm gọn trong context window (cửa sổ ngữ cảnh)

> **EN:**
> - Include logic to deduplicate similar errors

**VI:** - Bổ sung logic để khử trùng lặp các lỗi tương tự nhau

> **EN:**
> - Ensure the workflow has proper repository write permissions for creating pull requests

**VI:** - Đảm bảo quy trình có đủ quyền ghi vào repository để tạo pull request

> **EN:**
> - Consider running the workflow during off-peak hours

**VI:** - Cân nhắc chạy quy trình vào những khung giờ thấp điểm

> **EN:**
> This automated approach transforms debugging from a reactive, manual process into a proactive, automated system that keeps your applications running smoothly with minimal intervention.

**VI:** Cách tiếp cận tự động này biến việc debug từ một quy trình thủ công mang tính bị động thành một hệ thống tự động chủ động, giúp ứng dụng của bạn vận hành trơn tru với mức can thiệp tối thiểu.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Claude Code is not just about helping you author some code inside of your editor. It can also help you after you have deployed your application in monitoring for errors and helping you fix those errors as they arise. So in this video, I'm going to walk you through a sample workflow where we are going to take a look at a production application that is throwing some errors but only in a production environment. We're going to see how we can make use of Claude Code to automatically find and fix those errors. So first, let me show you a little sample application I put together. This is a very simple chatbot, and I'm currently running it locally on my own computer. You can see the evidence for that. I'm currently at localhost 3000. If I ask any question here, let's say maybe what's one plus one, no problem, I'll get back an answer rather quickly.

**VI [00:00]:** Claude Code không chỉ giúp bạn viết code ngay trong trình soạn thảo. Nó còn có thể hỗ trợ bạn sau khi triển khai ứng dụng bằng cách giám sát lỗi và giúp sửa những lỗi đó ngay khi chúng phát sinh. Trong video này, tôi sẽ hướng dẫn bạn qua một quy trình mẫu, nơi chúng ta xem xét một ứng dụng production đang phát sinh lỗi nhưng chỉ xảy ra trên môi trường production. Chúng ta sẽ thấy cách tận dụng Claude Code để tự động tìm và sửa các lỗi đó. Trước tiên, hãy để tôi cho bạn xem một ứng dụng mẫu nhỏ mà tôi vừa dựng. Đây là một chatbot rất đơn giản và hiện tôi đang chạy nó cục bộ trên máy tính của mình. Bạn có thể thấy rõ điều đó: tôi đang ở địa chỉ localhost:3000. Nếu tôi hỏi bất kỳ câu hỏi nào ở đây, chẳng hạn như một cộng một bằng mấy, không vấn đề gì cả, tôi sẽ nhận lại câu trả lời khá nhanh.

> **EN [00:43]:** This chat application also has the ability to make simple artifacts. So for example, it can show a built-in spreadsheet. I'm going to ask for a spreadsheet with some fake data. And it appears that everything is working 100% as expected. Now, remember, this application is currently running in my local development environment. But because everything is working just fine, as I'm testing it right now, I might decide to go ahead and deploy it into production. So I've already done that ahead of time. I've already taken this exact app and deployed it off to AWS Amplify. So this is a production version of the exact same app. It is hosted at Amplify right now. I'm then going to execute the exact same test that I showed you a moment to go.

**VI [00:43]:** Ứng dụng chat này cũng có khả năng tạo các artifact đơn giản. Ví dụ, nó có thể hiển thị một bảng tính tích hợp sẵn. Tôi sẽ yêu cầu tạo một bảng tính với một ít dữ liệu giả lập. Và có vẻ như mọi thứ đều hoạt động 100% đúng như kỳ vọng. Hãy nhớ rằng ứng dụng này hiện đang chạy trong môi trường phát triển cục bộ của tôi. Nhưng vì mọi thứ đang hoạt động hoàn toàn ổn thỏa khi kiểm thử lúc này, tôi có thể quyết định tiến hành triển khai nó lên production. Tôi đã làm sẵn bước đó trước rồi. Tôi đã lấy chính ứng dụng này và triển khai lên AWS Amplify. Vậy đây là phiên bản production của cùng một ứng dụng đó, hiện đang được host trên Amplify. Tiếp theo, tôi sẽ thực hiện đúng bài kiểm thử y hệt như lúc nãy cho bạn xem.

> **EN [01:21]:** I'm going to first ask, what is one plus one? Then I will follow up with the exact same request that I made a moment to go in the local application. So make a spreadsheet with some fake data. And we're going to see that the request goes through. But unfortunately, the spreadsheet itself is completely empty. There's actually no data that has been generated. So it is now clear that something in this production environment is not really working as expected. Everything in development worked just fine. The exact same series of operations, completely fine in development, but specifically in a production environment, I am running into this error. To figure out what the issue is, I could take a look at my CloudWatch logs.

**VI [01:21]:** Đầu tiên, tôi sẽ hỏi một cộng một bằng mấy? Sau đó tôi sẽ tiếp tục gửi đúng yêu cầu mà tôi đã thực hiện lúc nãy trên ứng dụng chạy cục bộ: hãy tạo một bảng tính với một ít dữ liệu giả lập. Và chúng ta sẽ thấy rằng request vẫn đi qua. Nhưng tiếc là bản thân bảng tính lại hoàn toàn trống rỗng. Thực chất không có dữ liệu nào được tạo ra cả. Vậy là đã rõ: có điều gì đó trong môi trường production này đang không hoạt động đúng như kỳ vọng. Mọi thứ ở môi trường phát triển đều chạy tốt. Cùng một chuỗi thao tác y hệt, hoàn toàn bình thường ở môi trường phát triển, nhưng riêng trên môi trường production thì tôi lại gặp phải lỗi này. Để tìm hiểu vấn đề nằm ở đâu, tôi có thể kiểm tra log trong CloudWatch của mình.

> **EN [01:59]:** I already opened those up and I've already hunted through those logs and found this source of this error. So I've got an error message here. It states the provided model identifier is invalid. And then I've got a lot of debug information included in here as well. So I, as an engineer, could take this error message, which I had to hunt down inside of my logs and do a little bit of local debugging to try to figure out why this is failing in production, but not locally. Alternatively, I could delegate this entire task off to Claude. Let me show you how inside of my GitHub repository for this project, I created a GitHub action, which is going to run automatically every day very early in the morning.

**VI [01:59]:** Tôi đã mở chúng lên, rà soát qua các bản log đó và tìm thấy nguồn gốc của lỗi này. Đây là thông báo lỗi tôi nhận được, nó ghi rằng: the provided model identifier is invalid (mã định danh model được cung cấp không hợp lệ). Và kèm theo đó còn có rất nhiều thông tin debug ở đây nữa. Với tư cách là một kỹ sư, tôi có thể lấy thông báo lỗi mà mình vừa phải lần tìm trong log này và tiến hành debug một chút ở máy cục bộ để tìm ra lý do vì sao nó lại lỗi trên production nhưng không lỗi ở local. Hoặc một cách khác, tôi có thể ủy thác toàn bộ công việc này cho Claude. Hãy để tôi cho bạn xem cách tôi thiết lập bên trong GitHub repository của dự án này: tôi đã tạo một GitHub Action, nó sẽ tự động chạy hằng ngày vào sáng sớm.

> **EN [02:36]:** On the screen right now, I have the results of a sample run from earlier today. I'll show you some of these logs from the GitHub action in just a moment. But first, let me show you a diagram that's going to help you understand what is going on inside this. OK, so whenever this GitHub action runs, it's going to check out my repository, install some dependencies, and then install and set up Claude code. I then also install an AWS CLI, which allows me to reach out and get some logs from CloudWatch. I then pass off some directions to Claude code. I ask it to reach out to CloudWatch and find all the errors that have occurred in the last 24 hours. I also include some logic in there to remove duplicate errors and reduce the total number of errors down just to be manageable for Claude's context window.

**VI [02:36]:** Ngay trên màn hình lúc này là kết quả của một lần chạy mẫu từ đầu ngày hôm nay. Tôi sẽ cho bạn xem một số đoạn log từ GitHub Action này ngay sau đây. Nhưng trước hết, hãy xem qua một sơ đồ giúp bạn hiểu rõ điều gì đang diễn ra bên trong quy trình này. Được rồi, mỗi khi GitHub Action này chạy, nó sẽ checkout repository của tôi, cài đặt một số dependency, rồi cài đặt và thiết lập Claude Code. Sau đó tôi cũng cài thêm AWS CLI, giúp kết nối và lấy log từ CloudWatch. Tiếp theo, tôi truyền một số chỉ dẫn cho Claude Code. Tôi yêu cầu nó truy cập CloudWatch và tìm toàn bộ các lỗi đã xảy ra trong 24 giờ qua. Tôi cũng đưa vào đó một số logic để loại bỏ các lỗi trùng lặp và thu gọn tổng số lượng lỗi xuống mức vừa đủ để Claude xử lý gọn trong context window của mình.

> **EN [03:18]:** Once Claude has a list of errors, it then iterates over them and attempts to fix each one. And then once Claude hopefully has successfully fixed these errors, it will commit those changes and automatically open a pull request where I can view its work. So in this case, as we just saw, I'm getting an error in our production environment. And I saw that error inside the logs. If I now go over to my list of pull requests right here, I'll say that Claude automatically ran. It automatically found the issue, applied a fix, and then created a pull request. So now I could very easily review this pull request right here. The entire issue is explained to me in plain detail. And in this case, it was just a typo on my behalf.

**VI [03:18]:** Một khi Claude đã có danh sách các lỗi, nó sẽ duyệt qua từng lỗi một và tìm cách sửa chúng. Và khi Claude đã sửa xong các lỗi này như kỳ vọng, nó sẽ commit những thay đổi đó và tự động mở một pull request để tôi có thể xem lại công việc của nó. Như trong trường hợp này, như chúng ta vừa thấy, tôi đang gặp một lỗi trên môi trường production và đã thấy lỗi đó trong log. Nếu bây giờ tôi chuyển sang danh sách pull request ngay tại đây, bạn sẽ thấy Claude đã tự động chạy. Nó tự động tìm ra vấn đề, áp dụng bản sửa lỗi, rồi tạo một pull request. Nhờ vậy, giờ tôi có thể dễ dàng review pull request này ngay tại đây. Toàn bộ vấn đề được giải thích cho tôi một cách rành mạch, chi tiết. Và trong trường hợp này, hóa ra chỉ là một lỗi gõ nhầm của chính tôi.

> **EN [03:56]:** I accidentally put in a invalid model ID that was only used in a production environment. So Claude noticed that it found the correct model ID and put the correct one in committed the changes. So now I can very easily review the changes and merge the pull request. This is just one sample workflow that you might use to automatically monitor and fix your apps in a production environment. Remember, Claude code is very flexible and you can create your own custom workflows just like this one to aid your own debugging efforts.

**VI [03:56]:** Tôi đã vô tình nhập một model ID không hợp lệ vốn chỉ được dùng trong môi trường production. Claude đã phát hiện ra lỗi đó, tìm được model ID chính xác, cập nhật lại và commit các thay đổi. Vậy nên giờ đây tôi có thể dễ dàng xem lại các thay đổi và merge pull request. Đây chỉ là một quy trình mẫu mà bạn có thể sử dụng để tự động giám sát và sửa lỗi cho ứng dụng của mình trong môi trường production. Hãy nhớ rằng, Claude Code rất linh hoạt và bạn có thể tự tạo các quy trình tùy chỉnh riêng giống như thế này để hỗ trợ quá trình gỡ lỗi của mình.
