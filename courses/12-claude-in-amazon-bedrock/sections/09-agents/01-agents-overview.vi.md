# 9.1 — Tổng quan về Agents

- **Khóa học:** Claude với Amazon Bedrock · **Chương 9:** Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276804
- **Bản tiếng Anh gốc:** [`01-agents-overview.en.md`](./01-agents-overview.en.md)

---

---

## Phụ đề / Lời giảng Video

**[00:00]** Đây sẽ là một học phần rất thú vị. Chúng ta sẽ tìm hiểu về cách xây dựng agent — một trong những ứng dụng hấp dẫn nhất của các mô hình ngôn ngữ. Tuy nhiên, dù agent thú vị là vậy, chúng ta thực sự có nhiều việc phải làm. Bạn thấy đấy, lĩnh vực agent vẫn đang trong quá trình khám phá. Hiện vẫn có rất nhiều câu hỏi mở xoay quanh những khía cạnh nền tảng nhất của agent. Ví dụ, thậm chí còn chưa có một định nghĩa thống nhất duy nhất nào về agent là gì. Hiểu rõ thách thức này, tôi sẽ cho bạn thấy cách chúng ta tiếp cận chủ đề agent trong học phần này. Kế hoạch của chúng ta như sau: chúng ta sẽ bắt đầu phần này bằng việc tìm hiểu hai agent do Anthropic xây dựng và phát hành.

**[00:38]** Đó là Claude Code và Computer Use. Nếu nắm được cách các agent này được thiết kế và vận hành, chúng ta có thể rút ra những hiểu biết quan trọng về bản chất thực sự của agent cũng như điều gì tạo nên một agent hiệu quả. Chúng ta sẽ bắt đầu với Claude Code. Tôi sẽ hướng dẫn bạn từng bước quy trình thiết lập. Chúng ta sẽ tìm hiểu các trường hợp sử dụng của nó và thực hành trải nghiệm trực tiếp. Sau đó, chúng ta sẽ lặp lại quy trình đó với Computer Use, rồi quay trở lại phân tích điều gì giúp các agent này thành công đến vậy.
