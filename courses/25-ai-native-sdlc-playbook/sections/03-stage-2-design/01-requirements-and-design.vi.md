# 3.1 — Yêu cầu và thiết kế

- **Khóa học:** Cẩm nang SDLC AI-native · **Chương 3:** Giai đoạn 2: Thiết kế
- **Link bài học gốc:** https://academy.claude.com/courses/ai-native-sdlc-playbook/requirements-and-design
- **Bản tiếng Anh gốc:** [`01-requirements-and-design.en.md`](./01-requirements-and-design.en.md)

---

Sau khi product owner (chủ sở hữu sản phẩm) phê duyệt tệp `intent.md`, Claude sẽ tiếp nhận và tạo ra một bản đặc tả yêu cầu và thiết kế (requirements and design spec). Quá trình này được định hướng bởi các [skills](https://claude.com/blog/complete-guide-to-building-skills-for-claude) của tổ chức về thương hiệu, bảo mật, tuân thủ (compliance) và UX.

Product owner chỉ rà soát (review) bản đặc tả đó chứ không trực tiếp viết. Mục tiêu của quy trình này là tạo ra một bản đặc tả làm cơ sở để đội ngũ kỹ thuật lập kế hoạch triển khai, đồng thời gắn cờ các điểm đáng lo ngại cần lưu ý.

Phát triển front-end là ví dụ rõ ràng nhất. Khi `intent.md` được chấp thuận, product owner sẽ phác thảo bản thiết kế mẫu (mock) ngay trong [Claude Design](https://claude.com/product/design) từ tệp `intent.md`, tinh chỉnh qua các vòng lặp trên bản mẫu đó, rồi xuất sang Claude Code để tiến hành xây dựng.

## Những điểm thay đổi

| Truyền thống | AI-native |
| --- | --- |
| Yêu cầu và thiết kế là hai giai đoạn tách biệt do các nhóm riêng thực hiện. Chuyên viên phân tích (analyst) chuẩn hóa ý tưởng thành tài liệu yêu cầu, sau đó nhà thiết kế (designer) đọc lại để chuyển thành bản thiết kế. Sự tách biệt này nhằm đảm bảo trách nhiệm giải trình, nhưng lại chậm chạp và dễ thất thoát thông tin. | Cả hai giai đoạn diễn ra trong cùng một phiên làm việc qua prompt. Claude tiếp nhận `intent.md` và tạo ra bản đặc tả yêu cầu và thiết kế, tuân theo các ràng buộc từ skill của tổ chức, đồng thời gắn cờ các điểm đáng lo ngại. |

## Bắt đầu

- Điều kiện tiên quyết: Đã có tệp `intent.md`, cùng các chính sách về thương hiệu, bảo mật, tuân thủ và UX được viết dưới dạng skill.

- Hạ tầng: Một product owner có quyền truy cập Claude. Không yêu cầu kỹ năng kỹ thuật (engineering).

## Cách thực hiện

- Product owner mở một phiên làm việc có sẵn các skill của tổ chức và đính kèm tệp `intent.md`.

- Prompt của product owner trỏ đến bản intent, nêu rõ các ràng buộc và yêu cầu gắn cờ những điểm đáng lo ngại. Ban đầu hãy chạy thủ công, sau đó chuẩn hóa thành một slash command cấp tổ chức. Từ đó, thiết lập việc chấp thuận `intent.md` trong thư mục chứa intent (intent home) làm điều kiện kích hoạt (trigger): một tác vụ chạy ngầm không tương tác (non-interactive job) sẽ khởi chạy khi merge, thực thi lượt xử lý với các skill của tổ chức đã được nạp, và commit `spec.md` dưới dạng một pull request (phương án CI/CD ở Giai đoạn 5: Deploy sẽ lo phần kết nối hạ tầng này). Kể từ đó, điểm tham gia đầu tiên của product owner chính là bước rà soát.

- Chính product owner đó sẽ đối chiếu bản đặc tả với ý tưởng ban đầu. Bản đặc tả có giải quyết được vấn đề đã nêu không, và các câu hỏi mở từ `intent.md` đã được trả lời hay tiếp tục ghi nhận để xử lý chưa?

- Xử lý các điểm đáng lo ngại đã được gắn cờ trước tiên, vì đây chính là những vấn đề mà một chuyên viên phân tích trước đây sẽ phải báo cáo lên cấp trên. Product owner giải quyết từng điểm cùng với người phụ trách chính sách tương ứng trước khi đội ngũ kỹ thuật tiếp cận bản đặc tả.

- Commit tệp `spec.md` cùng với `intent.md`. Cặp tệp này lưu lại những gì đã được yêu cầu và những gì đã được quyết định.

- Product owner quyết định liệu bản đặc tả và intent có đi tiếp sang giai đoạn xây dựng hay không, đồng thời tham vấn trưởng nhóm kỹ thuật (technical lead) đối với bất kỳ hạng mục nào tổ chức phân loại là rủi ro cao. Quyết định này luôn do con người đưa ra, và việc chấp thuận bản đặc tả chính là bước khởi động phương án Plan mode trong Giai đoạn 3: Build.

## Minh họa thực tế

Prompt mẫu:

Hãy đọc tệp intent.md đính kèm và tạo bản đặc tả yêu cầu và thiết kế để tích hợp vào codebase hiện có của chúng ta. Áp dụng các skill sẵn có để kế hoạch tuân thủ hướng dẫn thương hiệu, chính sách bảo mật và tiêu chuẩn UX. Ghi chép đầy đủ bản đặc tả thành tệp spec.md, sẵn sàng bàn giao cho đội ngũ kỹ thuật. Mô tả rõ mọi điểm đáng lo ngại, đặc biệt là những chỗ bạn không thể đáp ứng đồng thời các chính sách mâu thuẫn nhau.

Sao chép prompt

Tệp `intent.md` trong ví dụ này đến từ một công ty bảo hiểm muốn khách hàng xem được trạng thái hồ sơ bồi thường trên cổng thông tin của mình. Trong đó, `claims-api` là backend của cổng thông tin, còn `claims-core` là hệ thống nội bộ cũ đang lưu trữ các hồ sơ bồi thường. Prompt trên chuyển hóa tệp đó thành `spec.md` sau đây:

markdown

```
# Spec: claims status self-service
From: intent.md (J. Ortiz, claims operations). Status: ready for product owner review.
Skills applied: secure-api-review, brand-voice, portal-ux.

## Requirements
- R1. A signed-in customer sees status, next step and expected date for each open claim.
- R2. Status is one of four statein review, approved, paid.
- R3. The response carries those three fields and nothing else.
- R4. What the customer sees is at most 60 seconds old.

## Design
- New endpoint GET /claims/{id}/status in claims-api, behind the gateway JWT.
- claims-api reads the claim from claims-core. The portal never calls claims-core.
- New StatusPanel on the portal claims page. It caches each answer for 60 seconds.

## How each constraint in the intent is met
| Constraint | Met by |
| :---- | :---- |
| No new PII in the portal session | R3. None of the three fields is tagged pii in the schema. |
| Existing authentication only | The gateway JWT. No new login, token or role. |

## Open questions from the intent
- Do third-party loss adjusters need access too? Not answered. Carried forward as concern 1.

## Areas of concern
1. Loss adjusters have no portal account. Giving them access breaks "existing
   authentication only", so they are left out of this spec. Owner: security.
2. The portal-ux skill says every status shows a date. The brand-voice skill says
   never to state a payment date as a commitment. I cannot satisfy both as written.
   Proposed label: "Estimated date". Owner: compliance.
3. claims-core allows 50 requests a second. The 60-second cache should keep the
   portal under that, but nobody has load tested it. Owner: claims-core team.
```

Các yêu cầu được đánh số để bản kế hoạch và quá trình rà soát có thể trích dẫn chính xác. Điểm đáng lo ngại số 2 (Concern 2) đặt hai skill vào thế đối nghịch nhau — đúng kiểu xung đột mà prompt đã yêu cầu Claude gắn cờ.

## Lưu ý về quản trị

Thay vì để xung đột chính sách bị phát hiện trong một buổi rà soát nhiều tuần sau đó, chính sách hiện hành được đọc và áp dụng ngay trong lúc viết bản đặc tả. Các skill của tổ chức đóng vai trò là những ràng buộc lên bản đặc tả. Bản thân tài liệu đặc tả, prompt tạo ra nó, cùng phiên bản các skill đang có hiệu lực đều được lưu vết trong hệ thống quản lý phiên bản (version control). Product owner ký duyệt bản đặc tả và chuyển các điểm đáng lo ngại đã gắn cờ tới đúng người phụ trách chính sách được chỉ định.

## Cách đo lường hiệu quả

- Chỉ số dẫn dắt (Leading indicator): Khoảng thời gian trôi qua giữa commit `intent.md` và commit `spec.md` cho cùng một thay đổi (dựa trên hai mốc thời gian Git), so sánh với chu kỳ yêu cầu cộng thiết kế trước đây.

- Chỉ số trễ (Lagging indicator): Tỷ lệ phải làm lại phần yêu cầu sau khi đã bắt đầu xây dựng. Đếm số lượng commit `spec.md` có thời điểm sau commit `plan.md` đầu tiên cho cùng một thay đổi. Bạn có thể lấy trực tiếp số liệu này từ Git log.
