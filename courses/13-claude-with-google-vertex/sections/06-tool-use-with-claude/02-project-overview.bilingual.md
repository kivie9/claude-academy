# 6.2 — Project overview
**Tiêu đề (VI):** Tổng quan dự án
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289175
- **Bản tiếng Anh nguyên gốc:** [`02-project-overview.en.md`](./02-project-overview.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build a practical project that teaches Claude how to set reminders for future dates. This might sound simple at first, but it reveals several interesting challenges that we'll solve using custom tools.

**VI:** Chúng ta sẽ xây dựng một dự án thực tế hướng dẫn Claude cách đặt lời nhắc cho các mốc thời gian trong tương lai. Thoạt nghe có vẻ đơn giản, nhưng bài toán này lại mở ra một số thách thức thú vị mà bạn sẽ giải quyết bằng các tool tùy chỉnh.

> **EN:**
> The goal is to have a conversation like this: you tell Claude "Set a reminder for my doctor's appointment. It's a week from Thursday," and Claude responds "OK, I will remind you." To make this work, we need to understand why this is actually harder than it looks.

**VI:** Mục tiêu là có một cuộc hội thoại như thế này: bạn nói với Claude "Đặt lời nhắc cho lịch hẹn bác sĩ của tôi. Thời gian là một tuần kể từ thứ Năm," và Claude đáp lại "Được rồi, tôi sẽ nhắc bạn." Để làm được điều này, chúng ta cần hiểu tại sao việc này thực chất lại khó hơn vẻ bề ngoài.

## Why This Is Challenging
## Tại sao bài toán này lại thách thức

> **EN:**
> Claude has some built-in knowledge about dates and times, but it also has some significant limitations:

**VI:** Claude có sẵn một số kiến thức tích hợp về ngày và giờ, nhưng cũng có những hạn chế đáng kể:

> **EN:**
> - Claude might know the current date, but not the exact time

**VI:** - Claude có thể biết ngày hiện tại, nhưng không biết chính xác thời gian

> **EN:**
> - Claude doesn't always handle time-based addition well, especially if looking many days into the future

**VI:** - Claude không phải lúc nào cũng xử lý tốt phép cộng thời gian, đặc biệt là khi tính toán cho nhiều ngày trong tương lai

> **EN:**
> - Claude doesn't know how to set a reminder!

**VI:** - Claude không biết cách đặt lời nhắc!

> **EN:**
> These limitations mean that even a simple request like "set a reminder for 24 hours from now" becomes problematic. Claude doesn't know what "24 hours from now" actually means without knowing the current time. And even if it could calculate the right date, it has no mechanism to actually create a reminder.

**VI:** Những hạn chế này đồng nghĩa với việc ngay cả một yêu cầu đơn giản như "đặt lời nhắc sau 24 giờ nữa" cũng trở thành vấn đề. Claude không biết "sau 24 giờ nữa" thực sự là lúc nào nếu không biết thời gian hiện tại. Và ngay cả khi có thể tính đúng ngày, Claude cũng không có cơ chế nào để thực sự tạo ra một lời nhắc.

## Tools We Need
## Các tool cần thiết

> **EN:**
> To solve these problems, we'll create three custom tools that work together:

**VI:** Để giải quyết các vấn đề này, chúng ta sẽ tạo ba tool tùy chỉnh phối hợp hoạt động cùng nhau:

## Get the Current Date Time
## Lấy ngày giờ hiện tại

> **EN:**
> This is our starting tool - it gives Claude access to both the current date and the exact time. This solves the problem of Claude not knowing when "now" actually is.

**VI:** Đây là tool khởi đầu của chúng ta — nó giúp Claude truy cập được cả ngày hiện tại lẫn thời gian chính xác. Điều này giải quyết vấn đề Claude không biết "hiện tại" thực sự là lúc nào.

## Add Duration to Date Time
## Cộng khoảng thời gian vào ngày giờ

> **EN:**
> This tool handles the math of adding time periods to dates. Instead of relying on Claude to correctly calculate "what date is 379 days from January 13th, 1973," we give it a reliable tool that can handle these calculations accurately.

**VI:** Tool này xử lý phép toán cộng các khoảng thời gian vào ngày tháng. Thay vì trông cậy vào việc Claude tự tính đúng "379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào", chúng ta cung cấp cho Claude một tool đáng tin cậy có thể thực hiện các phép tính này một cách chính xác.

## Set a Reminder
## Đặt lời nhắc

> **EN:**
> Finally, we need a way for Claude to actually create reminders. This tool will provide the mechanism that Claude lacks for setting up future notifications.

**VI:** Cuối cùng, chúng ta cần một cách để Claude thực sự tạo được lời nhắc. Tool này sẽ cung cấp cơ chế mà Claude còn thiếu để thiết lập các thông báo trong tương lai.

> **EN:**
> We'll implement these tools one at a time, starting with the datetime tool to understand how tool calling works, then building up to the more complex functionality. By the end, Claude will be able to handle natural language requests about setting reminders and convert them into actual scheduled notifications.

**VI:** Chúng ta sẽ triển khai từng tool một, bắt đầu với tool ngày giờ để hiểu cách hoạt động của tool calling, sau đó xây dựng dần lên các chức năng phức tạp hơn. Cuối cùng, Claude sẽ có thể xử lý các yêu cầu đặt lời nhắc bằng ngôn ngữ tự nhiên và chuyển đổi chúng thành các thông báo được lên lịch thực tế.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To learn more about tools, we are going to set ourselves a little goal. This is going to be a small project that we implement inside of a Jupyter notebook. We are going to try to teach Claude how to set reminders that occur at some point in time in the future. This is going to require us to implement several different tools. And right now, we're just going to focus on one tool at a time, but just know that we're going to eventually have to deal with multiple tools. So I want to eventually be able to send a message to Claude of something like, set a reminder for my doctor's appointment, it's a week from Thursday. And I want Claude to respond to something like, okay, I will remind you at that point in time. When you first look at this task, you might think it seems really easy, but it turns out that there are actually several different challenges that we're going to need to tackle, and we're going to solve all of them through the use of tools. So in particular, Claude does know the current date. In other words, if you open up a prompt right now, you could ask it what the current date is and it will give you an exactly correct answer.

**VI [00:00]:** Để tìm hiểu sâu hơn về tool, chúng ta sẽ đặt ra một mục tiêu nhỏ. Đây là một dự án nhỏ mà bạn sẽ triển khai bên trong Jupyter notebook. Chúng ta sẽ hướng dẫn Claude cách đặt lời nhắc cho một thời điểm nào đó trong tương lai. Việc này đòi hỏi bạn phải triển khai nhiều tool khác nhau. Hiện tại, chúng ta sẽ tập trung vào từng tool một, nhưng bạn cần lưu ý rằng cuối cùng chúng ta vẫn sẽ phải làm việc với nhiều tool cùng lúc. Mục tiêu là tôi có thể gửi cho Claude một tin nhắn đại loại như: hãy đặt lời nhắc cho lịch hẹn khám bác sĩ, vào thứ Năm tuần sau. Và tôi muốn Claude phản hồi lại kiểu như: được rồi, tôi sẽ nhắc bạn vào thời điểm đó. Khi mới nhìn vào tác vụ này, bạn có thể thấy nó có vẻ rất dễ, nhưng thực tế lại có khá nhiều thách thức cần giải quyết, và chúng ta sẽ xử lý tất cả bằng cách sử dụng tool. Cụ thể hơn, Claude có biết ngày hiện tại. Nói cách khác, nếu bạn mở một prompt ngay bây giờ và hỏi hôm nay là ngày nào, Claude sẽ trả lời chính xác tuyệt đối.

> **EN [00:57]:** However, Claude doesn't always know the exact time of day. So if we were to ask Claude to do something like set a reminder for 24 hours from now and expecting it to be exactly 24 hours, Claude doesn't really know what 24 hours from now actually is because it doesn't know the current time. Secondly, Claude does not always perfectly handle time-based addition. So if I were to ask it, what is 379 days from January 13, 1973? Claude will very often give you the correct answer, but sometimes it will get that addition incorrect. And finally, Claude just doesn't know what it means to set a reminder, as no concept of it. It does know conceptually what setting a reminder is, but there's no mechanism inside of Claude whatsoever for setting reminders in the future. To solve each of these issues, we are going to make a dedicated tool.

**VI [00:57]:** Tuy nhiên, Claude không phải lúc nào cũng biết chính xác giờ trong ngày. Vì vậy, nếu chúng ta yêu cầu Claude đặt lời nhắc sau 24 giờ nữa và kỳ vọng mốc thời gian phải đúng từng giờ, Claude sẽ không thực sự biết sau 24 giờ nữa là lúc nào vì nó không biết giờ hiện tại. Thứ hai, Claude không phải lúc nào cũng xử lý hoàn hảo phép cộng thời gian. Chẳng hạn, nếu tôi hỏi: 379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào? Claude thường sẽ trả lời đúng, nhưng đôi khi vẫn tính sai phép cộng đó. Và cuối cùng, Claude hoàn toàn không biết đặt lời nhắc nghĩa là gì vì không có khái niệm thực thi việc đó. Về mặt khái niệm, Claude hiểu đặt lời nhắc là gì, nhưng bên trong mô hình không hề có cơ chế nào để thiết lập lời nhắc cho tương lai. Để giải quyết từng vấn đề này, chúng ta sẽ tạo một tool chuyên biệt.

> **EN [01:49]:** So we have three issues right here. We are going to make three separate tools, one at a time. Here's what each tool is going to do. We're going to have a very simple tool that we're going to get started with. It's going to help us understand what tool calling is all about. Its only job is to get the current date time. So that means the current date plus the time. The second tool we will make will add a duration to a date time. So this will allow us to say something like take the current date and add 20 days to it and what would the resulting day be. And then finally, we will make a reminder setting tool as well.

**VI [01:49]:** Như vậy, chúng ta có ba vấn đề ở đây. Chúng ta sẽ tạo ba tool riêng biệt, từng cái một. Dưới đây là nhiệm vụ của từng tool. Đầu tiên sẽ là một tool rất đơn giản để chúng ta bắt đầu làm quen, giúp bạn hiểu bản chất của tool calling là gì. Nhiệm vụ duy nhất của nó là lấy ngày giờ hiện tại, tức là bao gồm cả ngày lẫn giờ. Tool thứ hai sẽ cộng thêm một khoảng thời gian vào một mốc ngày giờ. Nhờ đó, chúng ta có thể yêu cầu những việc như lấy ngày hiện tại cộng thêm 20 ngày và xem kết quả là ngày nào. Và cuối cùng, chúng ta cũng sẽ tạo một tool dùng để đặt lời nhắc.
