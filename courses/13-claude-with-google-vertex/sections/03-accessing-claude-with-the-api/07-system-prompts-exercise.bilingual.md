# 3.7 — System prompts exercise
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289157
- **Bản tiếng Anh nguyên gốc:** [`07-system-prompts-exercise.en.md`](./07-system-prompts-exercise.en.md)
- **Video bài giảng:** Video Player - 03 - 007 - System Prompts Exercise.mp4
- **File phụ đề (.srt):** [`03-07-system-prompts-exercise.en.srt`](../../transcripts/03-07-system-prompts-exercise.en.srt)

---

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's go through a quick exercise on system prompts. I've updated my notebook and I'm now asking Claude to write out a Python function that is going to check a string for duplicate characters. If I run this and print out the answer, I'm going to see a tremendous amount of code gets generated here. So some of it is going to be a little bit of code, but there's also going to be a lot of explanation and a lot of comments as well. So I would like to go through an exercise here where we try to reduce the amount of code that's being generated. I want to get down to as concise an implementation of this function as possible. To do so, I would like you to write out a system prompt and pass it into the chat function call. Your system prompt should assign a role to Claude and encourage it to respond as concisely as possible. So again, go ahead and pause the video here, go ahead and give it a shot, and we'll go over solution right about now.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:47]:** To solve this, I'm going to pass in a system prompt to the chat function call. And inside that, I'm going to assign a role to Claude that will encourage it to write very concise code. I'll say you are a Python engineer who writes very concise code. So let's now run the cell and see what kind of response we get back now. All right, that is definitely much more in line with what I was looking for. You'll see that the actual code we had to write to implement this uniqueness check is very, very short, much shorter than the code we saw a moment ago. Hopefully you had some success with this exercise. And if you didn't, that is totally fine. There are going to be many other exercises throughout the course where you can test out your skills.

**VI [00:47]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
