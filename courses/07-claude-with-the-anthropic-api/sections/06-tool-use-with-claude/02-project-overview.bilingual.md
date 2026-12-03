# 6.2 — Project overview
**Tiêu đề (VI):** Tổng quan dự án
- **Khóa học:** Building with the Claude API · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287751
- **Bản tiếng Anh nguyên gốc:** [`02-project-overview.en.md`](./02-project-overview.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We're going to build a practical project that teaches Claude how to set reminders for future dates. This might sound simple at first, but it reveals several interesting challenges that we'll solve using custom tools.

**VI:** Chúng ta sẽ xây dựng một dự án thực tế hướng dẫn Claude cách đặt lời nhắc cho các mốc thời gian trong tương lai. Thoạt nghe có vẻ đơn giản, nhưng bài toán này lại mở ra một số thách thức thú vị mà bạn sẽ giải quyết bằng các tool tùy chỉnh.

> **EN:**
> The goal is straightforward: we want to be able to tell Claude "Set a reminder for my doctor's appointment. It's a week from Thursday" and have Claude respond with "OK, I will remind you." But to make this work, we need to address some limitations in how Claude handles time and reminders.

**VI:** Mục tiêu rất rõ ràng: chúng ta muốn có thể nói với Claude "Hãy đặt lời nhắc cho lịch hẹn khám bác sĩ vào thứ Năm tuần sau" và Claude sẽ phản hồi "Được rồi, tôi sẽ nhắc bạn." Tuy nhiên, để làm được điều này, bạn cần khắc phục một số hạn chế trong cách Claude xử lý thời gian và lời nhắc.

## Why This Is Challenging
## Tại sao bài toán này lại thách thức

> **EN:**
> While Claude knows the current date, there are three specific problems we need to solve:

**VI:** Dù Claude biết ngày hiện tại, vẫn có ba vấn đề cụ thể mà chúng ta cần giải quyết:

> **EN:**
> - Limited time awareness: Claude might know the current date, but not the exact time

**VI:** - Nhận thức thời gian hạn chế: Claude có thể biết ngày hiện tại, nhưng không biết chính xác giờ giấc

> **EN:**
> - Date calculation issues: Claude doesn't always handle time-based addition well, especially when looking many days into the future

**VI:** - Vấn đề tính toán ngày tháng: Claude không phải lúc nào cũng cộng trừ thời gian chính xác, đặc biệt là khi tính trước nhiều ngày trong tương lai

> **EN:**
> - No reminder capability: Claude doesn't know how to set a reminder - it has no built-in mechanism for this

**VI:** - Không có khả năng đặt lời nhắc: Claude không biết cách tạo lời nhắc — mô hình không có cơ chế tích hợp sẵn cho việc này

> **EN:**
> Each of these limitations represents a gap between what Claude can do naturally and what we need for our reminder system. Tools are how we bridge these gaps.

**VI:** Mỗi hạn chế trên đều thể hiện khoảng cách giữa những gì Claude có thể làm một cách tự nhiên và những gì hệ thống nhắc nhở của bạn cần. Các tool chính là cầu nối giúp lấp đầy những khoảng trống đó.

## Tools We Need
## Các tool cần thiết

> **EN:**
> We'll create three separate tools to handle each challenge:

**VI:** Chúng ta sẽ tạo ba tool riêng biệt để giải quyết từng thách thức:

> **EN:**
> - Get the current date time: Claude needs to know the current date and time precisely

**VI:** - Lấy ngày giờ hiện tại: Claude cần biết chính xác cả ngày lẫn giờ hiện tại

> **EN:**
> - Add duration to date time: Claude isn't perfect with date time addition, so we'll give it a reliable tool for this

**VI:** - Cộng khoảng thời gian vào ngày giờ: Claude chưa hoàn hảo trong việc cộng trừ ngày giờ, nên bạn sẽ cung cấp cho mô hình một tool đáng tin cậy để thực hiện việc này

> **EN:**
> - Set a reminder: We need a way to actually set a reminder in the system

**VI:** - Đặt lời nhắc: Bạn cần một cách để thực sự tạo lời nhắc trong hệ thống

> **EN:**
> We'll implement these tools one at a time, starting with the simplest one. This approach lets us understand how tool calling works before building more complex functionality. By the end, Claude will be able to handle natural language requests like "remind me in a week" by combining these tools to calculate the exact time and set the reminder.

**VI:** Chúng ta sẽ triển khai lần lượt từng tool, bắt đầu từ tool đơn giản nhất. Cách tiếp cận này giúp bạn hiểu rõ cơ chế hoạt động của **tool calling** (gọi công cụ) trước khi xây dựng các chức năng phức tạp hơn. Cuối cùng, Claude sẽ có thể xử lý các yêu cầu bằng ngôn ngữ tự nhiên như "nhắc tôi sau một tuần nữa" bằng cách kết hợp các tool này để tính toán thời gian chính xác và đặt lời nhắc.

> **EN:**
> This project demonstrates a key principle of working with AI: when the model has limitations, we extend its capabilities through tools rather than trying to work around those limitations in our prompts.

**VI:** Dự án này minh họa một nguyên tắc cốt lõi khi làm việc với AI: khi mô hình có hạn chế, bạn hãy mở rộng năng lực của nó thông qua các tool thay vì cố gắng xoay xở để lách những hạn chế đó ngay trong prompt.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** To learn more about tools, we are going to set ourselves a little goal. This is going to be a small project that we implement inside of a Jupyter notebook. We are going to try to teach Claude how to set reminders that occur at some point in time in the future. This is going to require us to implement several different tools. And right now, we're just going to focus on one tool at a time, but just know that we're going to eventually have to deal with multiple tools. So I want to eventually be able to send a message to Claude of something like, set a reminder for my doctor's appointment, it's a week from Thursday. And I want Claude to respond to something like, okay, I will remind you at that point in time. When you first look at this task, you might think it seems really easy, but it turns out that there are actually several different challenges that we're going to need to tackle, and we're going to solve all of them through the use of tools. So in particular, Claude does know the current date. In other words, if you open up a prompt right now, you could ask it what the current date is and it will give you an exactly correct answer.

**VI [00:00]:** Để tìm hiểu sâu hơn về tool, chúng ta sẽ đặt ra một mục tiêu nhỏ. Đây là một dự án nhỏ mà bạn sẽ triển khai bên trong Jupyter notebook. Chúng ta sẽ hướng dẫn Claude cách đặt lời nhắc cho một thời điểm nào đó trong tương lai. Việc này đòi hỏi bạn phải triển khai nhiều tool khác nhau. Hiện tại, chúng ta sẽ tập trung vào từng tool một, nhưng bạn cần lưu ý rằng cuối cùng chúng ta vẫn sẽ phải làm việc với nhiều tool cùng lúc. Mục tiêu là tôi có thể gửi cho Claude một tin nhắn đại loại như: hãy đặt lời nhắc cho lịch hẹn khám bác sĩ, vào thứ Năm tuần sau. Và tôi muốn Claude phản hồi lại kiểu như: được rồi, tôi sẽ nhắc bạn vào thời điểm đó. Khi mới nhìn vào tác vụ này, bạn có thể thấy nó có vẻ rất dễ, nhưng thực tế lại có khá nhiều thách thức cần giải quyết, và chúng ta sẽ xử lý tất cả bằng cách sử dụng tool. Cụ thể hơn, Claude có biết ngày hiện tại. Nói cách khác, nếu bạn mở một prompt ngay bây giờ và hỏi hôm nay là ngày nào, Claude sẽ trả lời chính xác tuyệt đối.

> **EN [00:57]:** However, Claude doesn't always know the exact time of day. So if we were to ask Claude to do something like set a reminder for 24 hours from now and expecting it to be exactly 24 hours, Claude doesn't really know what 24 hours from now actually is because it doesn't know the current time. Secondly, Claude does not always perfectly handle time-based addition. So if I were to ask it, what is 379 days from January 13, 1973? Claude will very often give you the correct answer, but sometimes it will get that addition incorrect. And finally, Claude just doesn't know what it means to set a reminder, as no concept of it. It does know conceptually what setting a reminder is, but there's no mechanism inside of Claude whatsoever for setting reminders in the future. To solve each of these issues, we are going to make a dedicated tool.

**VI [00:57]:** Tuy nhiên, Claude không phải lúc nào cũng biết chính xác giờ trong ngày. Vì vậy, nếu chúng ta yêu cầu Claude đặt lời nhắc sau 24 giờ nữa và kỳ vọng mốc thời gian phải đúng từng giờ, Claude sẽ không thực sự biết sau 24 giờ nữa là lúc nào vì nó không biết giờ hiện tại. Thứ hai, Claude không phải lúc nào cũng xử lý hoàn hảo phép cộng thời gian. Chẳng hạn, nếu tôi hỏi: 379 ngày kể từ ngày 13 tháng 1 năm 1973 là ngày nào? Claude thường sẽ trả lời đúng, nhưng đôi khi vẫn tính sai phép cộng đó. Và cuối cùng, Claude hoàn toàn không biết đặt lời nhắc nghĩa là gì vì không có khái niệm thực thi việc đó. Về mặt khái niệm, Claude hiểu đặt lời nhắc là gì, nhưng bên trong mô hình không hề có cơ chế nào để thiết lập lời nhắc cho tương lai. Để giải quyết từng vấn đề này, chúng ta sẽ tạo một tool chuyên biệt.

> **EN [01:49]:** So we have three issues right here. We are going to make three separate tools, one at a time. Here's what each tool is going to do. We're going to have a very simple tool that we're going to get started with. It's going to help us understand what tool calling is all about. Its only job is to get the current date time. So that means the current date plus the time. The second tool we will make will add a duration to a date time. So this will allow us to say something like take the current date and add 20 days to it and what would the resulting day be. And then finally, we will make a reminder setting tool as well.

**VI [01:49]:** Như vậy, chúng ta có ba vấn đề ở đây. Chúng ta sẽ tạo ba tool riêng biệt, từng cái một. Dưới đây là nhiệm vụ của từng tool. Đầu tiên sẽ là một tool rất đơn giản để chúng ta bắt đầu làm quen, giúp bạn hiểu bản chất của tool calling là gì. Nhiệm vụ duy nhất của nó là lấy ngày giờ hiện tại, tức là bao gồm cả ngày lẫn giờ. Tool thứ hai sẽ cộng thêm một khoảng thời gian vào một mốc ngày giờ. Nhờ đó, chúng ta có thể yêu cầu những việc như lấy ngày hiện tại cộng thêm 20 ngày và xem kết quả là ngày nào. Và cuối cùng, chúng ta cũng sẽ tạo một tool dùng để đặt lời nhắc.
