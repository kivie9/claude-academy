# 9.1 — Agents overview
**Tiêu đề (VI):** Tổng quan về Agents
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276804
- **Bản tiếng Anh nguyên gốc:** [`01-agents-overview.en.md`](./01-agents-overview.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** This is going to be an exciting module. We are going to learn about building agents, which are one of the most interesting use cases of language models. However, as exciting as agents are, we really have our work cut out for us. You see, the field of agents is still being explored. There are a variety of different open questions about absolutely foundational aspects of agents. For example, there isn't even a single agreed upon definition of what an agent is. So with this difficulty in mind, let me show you how we are going to cover agents inside this module. Here's our plan. We are going to kick off this section by examining two agents that have been authored and released by Anthropic.

**VI [00:00]:** Đây sẽ là một học phần rất thú vị. Chúng ta sẽ tìm hiểu về cách xây dựng agent — một trong những ứng dụng hấp dẫn nhất của các mô hình ngôn ngữ. Tuy nhiên, dù agent thú vị là vậy, chúng ta thực sự có nhiều việc phải làm. Bạn thấy đấy, lĩnh vực agent vẫn đang trong quá trình khám phá. Hiện vẫn có rất nhiều câu hỏi mở xoay quanh những khía cạnh nền tảng nhất của agent. Ví dụ, thậm chí còn chưa có một định nghĩa thống nhất duy nhất nào về agent là gì. Hiểu rõ thách thức này, tôi sẽ cho bạn thấy cách chúng ta tiếp cận chủ đề agent trong học phần này. Kế hoạch của chúng ta như sau: chúng ta sẽ bắt đầu phần này bằng việc tìm hiểu hai agent do Anthropic xây dựng và phát hành.

> **EN [00:38]:** They are Claude Code and Computer Use. If we can understand how these agents were designed and how they work, we can extract some insight into what agents really are and what makes an effective agent. We are going to start with Claude Code. I'll walk you through the setup process. We'll understand its use cases and get some hands-on experience with it. We will then repeat that process with Computer Use and then circle back and analyze what makes these agents so successful.

**VI [00:38]:** Đó là Claude Code và Computer Use. Nếu nắm được cách các agent này được thiết kế và vận hành, chúng ta có thể rút ra những hiểu biết quan trọng về bản chất thực sự của agent cũng như điều gì tạo nên một agent hiệu quả. Chúng ta sẽ bắt đầu với Claude Code. Tôi sẽ hướng dẫn bạn từng bước quy trình thiết lập. Chúng ta sẽ tìm hiểu các trường hợp sử dụng của nó và thực hành trải nghiệm trực tiếp. Sau đó, chúng ta sẽ lặp lại quy trình đó với Computer Use, rồi quay trở lại phân tích điều gì giúp các agent này thành công đến vậy.
