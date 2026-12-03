# Triển khai Claude Enterprise một cách tự tin: Năm quyết định định hình quá trình triển khai của bạn
**Tên gốc (EN):** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout

- **Mã khóa:** 23
- **Link khóa học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence
- **Nhóm chủ đề:** Enterprise
- **Nội dung:** **7 chương · 15 bài học**
- **Bản song ngữ:** [`overview.bilingual.md`](./overview.bilingual.md)

---

## Tóm tắt

Đưa ra năm quyết định định hình cách Claude vận hành cho tổ chức của bạn — Cấu trúc & Định danh, Quyền truy cập, Quản trị, Chi phí, Giám sát — và ghi lại chúng vào bản kế hoạch triển khai bạn lưu giữ.

## Giới thiệu khóa học

Nếu bạn đang ở đây, hẳn bạn đang trực tiếp dẫn dắt hoặc hỗ trợ triển khai Claude Enterprise tại công ty của mình. Khóa học này sẽ dẫn dắt bạn qua năm quyết định định hình cách Claude vận hành trong tổ chức, theo đúng thứ tự phụ thuộc lẫn nhau giữa các quyết định đó.

Mỗi bài học về một quyết định đều đi theo cùng ba bước: quyết định của bạn · các lựa chọn bạn có thể đưa ra · điều gì xảy ra nếu bạn thay đổi sau này. Một tài liệu thực hành song hành (work-along companion) được giới thiệu ở Bài 1 và hoàn thiện dần qua từng bài học sẽ ghi lại những gì bạn quyết định cùng người chịu trách nhiệm, để rồi trở thành bản kế hoạch triển khai bạn lưu giữ. Pluto, một công ty giả định, là ví dụ xuyên suốt khóa học nhằm minh họa từng quyết định trên một tổ chức cụ thể trước khi bạn tự áp dụng cho tổ chức của mình.

## Mục tiêu học tập

- Sau khi hoàn thành khóa học này, bạn sẽ có thể:
- Đưa ra và bảo vệ được năm quyết định cấu hình mang tính quyết định việc Claude có trở thành hạ tầng thực thụ tại công ty bạn hay không
- Lựa chọn giữa các phương án cho từng quyết định và cân nhắc cái giá phải trả nếu bạn muốn thay đổi về sau
- Hiểu cách các quyết định liên kết với nhau và dự đoán tác động dây chuyền lên các thiết lập khác khi thay đổi một thiết lập
- Biến tài liệu thực hành song hành thành bản kế hoạch triển khai hoàn chỉnh để trình bày với các bên liên quan tại buổi khởi động (kickoff)

## Yêu cầu kiến thức

- Không yêu cầu kiến thức hay kinh nghiệm tiếp xúc trước đó
- Quyền truy cập Owner đối với tổ chức Claude Enterprise sẽ giúp bạn thực hành song hành dễ dàng hơn — vì năm quyết định này đều là các thiết lập cấp toàn tổ chức đòi hỏi quyền Owner — nhưng điều này không bắt buộc để hoàn thành khóa học

## Đối tượng phù hợp

- Bạn là người thiết lập Claude cho công ty và cũng là người trực tiếp duy trì vận hành — dù đang ở giai đoạn trước khi cấp phát (provisioning), giữa giai đoạn thử nghiệm (pilot), hay tái cấu trúc lại hệ thống. Hằng tuần bạn đều làm việc trên admin console: bật connectors, theo dõi bảng phân tích (analytics dashboard), quyết định nhóm nào sẽ được cấp quyền tiếp theo và rà soát lại các hạn mức chi tiêu.

## Đề cương chi tiết

### Chương 1: Bản kế hoạch (3 bài)

Xác định mục tiêu triển khai, chỉ rõ người chịu trách nhiệm cho từng quyết định và hoàn tất các điều kiện tiên quyết trước khi thiết lập.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 1.1 | Năm quyết định và khung triển khai | Five decisions and the frame | [`Đọc tiếng Việt`](./sections/01-the-plan/01-five-decisions-and-the-frame.vi.md) |
| 1.2 | Người phụ trách và khảo sát đầu vào | Owners and intake | [`Đọc tiếng Việt`](./sections/01-the-plan/02-owners-and-intake.vi.md) |
| 1.3 | Điều kiện tiên quyết | Prerequisites | [`Đọc tiếng Việt`](./sections/01-the-plan/03-prerequisites.vi.md) |

### Chương 2: Cấu trúc & Định danh (2 bài)

Quyết định số lượng tổ chức (organization) cần vận hành và thiết kế các nhóm (group) làm cơ sở gắn kết mọi cơ chế kiểm soát về sau.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 2.1 | Một hay nhiều tổ chức | One organization or many | [`Đọc tiếng Việt`](./sections/02-structure-and-identity/01-one-organization-or-many.vi.md) |
| 2.2 | Các nhóm của bạn | Your groups | [`Đọc tiếng Việt`](./sections/02-structure-and-identity/02-your-groups.vi.md) |

### Chương 3: Quyền truy cập (2 bài)

Lựa chọn các bề mặt sử dụng (surfaces) và connectors dành cho từng nhóm, cũng như lộ trình mở dần theo từng giai đoạn.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 3.1 | Các surface mỗi nhóm được cấp | Surfaces each group gets | [`Đọc tiếng Việt`](./sections/03-access/01-surfaces-each-group-gets.vi.md) |
| 3.2 | Connectors | Connectors | [`Đọc tiếng Việt`](./sections/03-access/02-connectors.vi.md) |

### Chương 4: Quản trị (1 bài)

Thiết lập lập trường quản trị đối với skills, plugins, projects và các chỉ dẫn cấp tổ chức (organization instructions).

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 4.1 | Quản trị các tùy chỉnh | Governing customizations | [`Đọc tiếng Việt`](./sections/04-governance/01-governing-customizations.vi.md) |

### Chương 5: Chi phí (2 bài)

Thiết lập hạn mức chi tiêu, cơ chế ghi đè (overrides) và sử dụng các đòn bẩy điều tiết chi phí mà không cần nâng trần hạn mức.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 5.1 | Hạn mức chi tiêu | Spend caps | [`Đọc tiếng Việt`](./sections/05-spend/01-spend-caps.vi.md) |
| 5.2 | Quản lý chi tiêu | Managing spend | [`Đọc tiếng Việt`](./sections/05-spend/02-managing-spend.vi.md) |

### Chương 6: Giám sát (2 bài)

Bật ghi nhật ký trước khi thành viên tham gia, chọn thời gian lưu trữ (retention) và đọc hiểu các tín hiệu mức độ đón nhận.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 6.1 | Khả năng giám sát: những gì bạn có thể đo lường | Visibility: what you can measure | [`Đọc tiếng Việt`](./sections/06-visibility/01-visibility-what-you-can-measure.vi.md) |
| 6.2 | Tín hiệu mức độ áp dụng | Adoption signals | [`Đọc tiếng Việt`](./sections/06-visibility/02-adoption-signals.vi.md) |

### Chương 7: Lộ trình triển khai của bạn (3 bài)

Nhìn tổng thể cách các quyết định kết nối với nhau, những quyết định nào cần mở lại khi có sản phẩm mới, và hoàn thành bài kiểm tra cuối khóa.

| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |
|---|---|---|---|
| 7.1 | Cách các quyết định liên kết với nhau | How the decisions connect | [`Đọc tiếng Việt`](./sections/07-your-rollout/01-how-the-decisions-connect.vi.md) |
| 7.2 | Khi một sản phẩm mới ra mắt | When a new product arrives | [`Đọc tiếng Việt`](./sections/07-your-rollout/02-when-a-new-product-arrives.vi.md) |
| 7.3 | Bài kiểm tra cuối khóa | Course quiz | [`Đọc tiếng Việt`](./sections/07-your-rollout/03-course-quiz.vi.md) |
