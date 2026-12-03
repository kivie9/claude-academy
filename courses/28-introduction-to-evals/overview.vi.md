# Giới thiệu về eval
**Tên gốc (EN):** Introduction to evals

- **Mã khóa:** 28
- **Link khóa học gốc:** https://academy.claude.com/courses/introduction-to-evals
- **Nhóm chủ đề:** Claude API & Cloud Engineering
- **Nội dung:** **3 chương · 5 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Xây dựng một eval nhỏ trên dữ liệu của chính bạn để chọn model Claude và prompt dựa trên bằng chứng.

## Giới thiệu khóa học

Xây dựng một eval nhỏ trên dữ liệu của chính bạn để chọn model Claude và prompt dựa trên bằng chứng.

## Yêu cầu kiến thức

- Hãy học khóa Claude Platform 101 trước, trừ khi bạn đã biết cách gọi Messages API và đọc kết quả trả về. Mã nguồn sử dụng Python, cùng một workflow GitHub Actions viết bằng YAML trong bài "Evals in production". Bạn chỉ cần đọc hiểu được chúng là đủ. Bài học đó giả định bạn đã quen với pull request và CI check. Để tự xây dựng eval cho riêng mình, bạn cần có tài khoản Claude Console, một API key, cùng dữ liệu đầu vào thực tế kèm câu trả lời kỳ vọng.
- Mã nguồn gọi trực tiếp Claude API. Batch API được dùng trong bài "Evals in production" không khả dụng trên Amazon Bedrock hoặc Claude Models on Google Cloud (Google managed). Trên Google managed, bộ chấm điểm (judge) trong bài "Build a minimum viable eval" chỉ chạy được nếu chính sách của tổ chức bạn cho phép structured outputs.

## Đối tượng phù hợp

- Khóa học này dành cho bạn nếu bạn đã có một prompt hoạt động được nhưng chưa có eval được chấm điểm. Các bài học chỉ tập trung vào những prompt chạy dưới dạng một lần gọi duy nhất tới Messages API, và không đề cập đến việc đánh giá agent hay đo lường độ trễ (latency).

## Đề cương chi tiết

### Chương 1: Trước khi ra mắt (3 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Khi nào nên dùng model nào | When to use what model | [`Đọc tiếng Việt`](./sections/01-before-launch/01-when-to-use-what-model.vi.md) |
| 1.2 | Xây dựng eval khả dụng tối thiểu | Build a minimum viable eval | [`Đọc tiếng Việt`](./sections/01-before-launch/02-build-a-minimum-viable-eval.vi.md) |
| 1.3 | Tinh chỉnh prompt trước khi nâng cấp model | Iterate the prompt before you upgrade the model | [`Đọc tiếng Việt`](./sections/01-before-launch/03-iterate-the-prompt-before-you-upgrade-the-model.vi.md) |

### Chương 2: Sau khi ra mắt (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Eval trong production: CI, batch và drift | Evals in production: CI, batch, and drift | [`Đọc tiếng Việt`](./sections/02-after-launch/01-evals-in-production-ci-batch-and-drift.vi.md) |

### Chương 3: Bài kiểm tra (1 bài)

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Bài kiểm tra cuối khóa | Course quiz | [`Đọc tiếng Việt`](./sections/03-quiz/01-course-quiz.vi.md) |
