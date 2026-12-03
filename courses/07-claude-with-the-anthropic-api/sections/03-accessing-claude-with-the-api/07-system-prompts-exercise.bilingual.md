# 3.7 — System prompts exercise
**Tiêu đề (VI):** Bài tập về system prompt
- **Khóa học:** Building with the Claude API · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287724
- **Bản tiếng Anh nguyên gốc:** [`07-system-prompts-exercise.en.md`](./07-system-prompts-exercise.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> id="lesson-main-content" style="top: 57px;">

**VI:** id="lesson-main-content" style="top: 57px;">

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's go through a quick exercise on system prompts. I've updated my notebook and I'm now asking Claude to write out a Python function that is going to check a string for duplicate characters. If I run this and print out the answer, I'm going to see a tremendous amount of code gets generated here. So some of it is going to be a little bit of code, but there's also going to be a lot of explanation and a lot of comments as well. So I would like to go through an exercise here where we try to reduce the amount of code that's being generated. I want to get down to as concise and implementation of this function as possible. To do so, I would like you to write out a system prompt and pass it into the chat function call. Your system prompt should assign a role to Claude and encourage it to respond as concisely as possible. So again, go ahead and pause the video here, go ahead and give it a shot, and we'll go over solution right about now.

**VI [00:00]:** Hãy cùng làm một bài tập nhanh về system prompt. Tôi đã cập nhật notebook của mình và hiện đang yêu cầu Claude viết một hàm Python để kiểm tra xem một chuỗi có ký tự trùng lặp hay không. Nếu chạy đoạn này và in ra kết quả, tôi sẽ thấy lượng nội dung được tạo ra cực kỳ nhiều. Trong đó có một phần code, nhưng cũng đi kèm rất nhiều giải thích và comment. Vì vậy, tôi muốn thực hiện một bài tập ở đây để thử giảm bớt lượng nội dung được tạo ra. Tôi muốn rút gọn phần cài đặt của hàm này xuống mức súc tích nhất có thể. Để làm được điều đó, tôi muốn bạn viết một system prompt và truyền vào lời gọi hàm chat. System prompt của bạn cần gán một vai trò cho Claude và khuyến khích mô hình phản hồi ngắn gọn nhất có thể. Một lần nữa, bạn hãy tạm dừng video tại đây, thử tự làm trước, rồi chúng ta sẽ cùng xem lời giải ngay bây giờ.

> **EN [00:47]:** To solve this, I'm going to pass in a system prompt to the chat function call. And inside that, I'm going to assign a role to Claude that will encourage it to write very concise code. I'll say you are a Python engineer who writes very concise code. So let's now run the cell and see what kind of response we get back now. All right, that is definitely much more in line with what I was looking for. You'll see that the actual code we had to write to implement this uniqueness check is very, very short, much shorter than the code we saw a moment ago. Hopefully you had some success with this exercise. And if you didn't, that is totally fine. There are going to be many other exercises throughout the course where you can test out your skills.

**VI [00:47]:** Để giải quyết bài này, tôi sẽ truyền một system prompt vào lời gọi hàm chat. Bên trong đó, tôi sẽ gán cho Claude một vai trò khuyến khích mô hình viết code thật ngắn gọn. Tôi sẽ viết: bạn là một kỹ sư Python viết code cực kỳ súc tích. Bây giờ hãy chạy cell này và xem phản hồi trả về như thế nào. Tuyệt vời, kết quả này đúng với những gì tôi mong đợi hơn hẳn. Bạn sẽ thấy phần code thực tế dùng để kiểm tra tính duy nhất này rất, rất ngắn, ngắn hơn nhiều so với đoạn code chúng ta vừa thấy lúc nãy. Hy vọng bạn đã làm tốt bài tập này. Còn nếu chưa được thì cũng hoàn toàn bình thường thôi, vì xuyên suốt khóa học sẽ còn nhiều bài tập khác để bạn thử sức.
