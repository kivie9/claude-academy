# 1.3 — Cấu hình và skill đa tệp

- **Khóa học:** Giới thiệu về agent skills · **Chương 1:** Giới thiệu về agent skills
- **Link bài học gốc:** https://academy.claude.com/courses/introduction-to-agent-skills/configuration-and-multi-file-skills
- **Bản tiếng Anh gốc:** [`03-configuration-and-multi-file-skills.en.md`](./03-configuration-and-multi-file-skills.en.md)

---

## Bạn sẽ học được gì

*Thời gian ước tính: 11 phút*

Sau bài học này, bạn sẽ có thể:

- Cấu hình các trường metadata nâng cao của skill, bao gồm allowed-tools và model

- Viết mô tả skill hiệu quả để kích hoạt chính xác cho đúng yêu cầu

- Sử dụng allowed-tools để phê duyệt trước các tool mà skill cần mà không giới hạn Claude chỉ trong các tool đó

- Tổ chức các skill phức tạp bằng kỹ thuật progressive disclosure (hiển thị tăng dần) và cấu trúc đa tệp

## Cấu hình và skill đa tệp

Video này trình bày các kỹ thuật nâng cao giúp skill mạnh mẽ hơn:
các trường metadata quan trọng, cách viết mô tả để kích hoạt ổn định,
phê duyệt trước các tool mà skill cần và tổ chức các skill lớn hơn
trên nhiều tệp bằng progressive disclosure (hiển thị tăng dần).
Bạn sẽ học cách giữ cho skill hoạt động hiệu quả mà vẫn đáp ứng được
các tình huống sử dụng phức tạp.

## Điểm chính cần nhớ

- **Mọi trường frontmatter đều là tùy chọn trong Claude Code** và chỉ có `description` được khuyến nghị. `allowed-tools` và `model` là hai phần bổ sung hữu ích nhất

- Một mô tả tốt sẽ **trả lời hai câu hỏi**: Skill này làm gì? Khi nào Claude nên dùng nó?

- **`allowed-tools`** phê duyệt trước các tool được liệt kê khi skill đang hoạt động, nhờ đó Claude có thể dùng chúng mà không cần hỏi xin phép, và không giới hạn Claude chỉ ở các tool đó

- **Progressive disclosure (hiển thị tăng dần)**: giữ SKILL.md dưới 500 dòng và liên kết đến các tệp hỗ trợ (references, scripts, assets) để Claude chỉ đọc khi cần

- **Script thực thi mà không nạp nội dung vào ngữ cảnh** — chỉ phần đầu ra mới tiêu tốn token, giúp tối ưu hóa ngữ cảnh

Một skill cơ bản chỉ cần name và description là đã hoạt động, nhưng có một số kỹ thuật nâng cao giúp skill của bạn hiệu quả hơn nhiều trong Claude Code. Hãy cùng tìm hiểu các trường quan trọng, phương pháp hay nhất khi viết mô tả, quyền sử dụng tool và cách cấu trúc các skill lớn hơn.

## Các trường Metadata của Skill

Chuẩn mở agent skills định nghĩa các trường cốt lõi trong phần frontmatter của SKILL.md, và Claude Code bổ sung thêm nhiều trường riêng như `model`. Trong Claude Code, mọi trường đều là tùy chọn và chỉ có `description` được khuyến nghị. Bốn trường dưới đây là điểm khởi đầu phù hợp ([tài liệu tham chiếu frontmatter](https://code.claude.com/docs/en/skills#frontmatter-reference) liệt kê phần còn lại):

- **name** (tùy chọn) — Định danh cho skill của bạn. Mặc định lấy theo tên thư mục. Nếu bạn tải skill lên Claude.ai hoặc Claude API, trường này là bắt buộc và giới hạn trong các chữ cái viết thường, chữ số và dấu gạch nối, tối đa 64 ký tự.

- **description** (khuyến nghị) — Cho Claude biết khi nào cần sử dụng skill. Nếu bạn tải skill lên Claude.ai hoặc Claude API, trường này là bắt buộc và giới hạn tối đa 1.024 ký tự. Đây là trường quan trọng nhất vì Claude dựa vào nó để đối khớp.

- **allowed-tools** (tùy chọn) — Phê duyệt trước các tool được liệt kê, giúp Claude có thể sử dụng chúng mà không cần hỏi xin phép trong khi skill đang hoạt động.

- **model** (tùy chọn) — Chỉ định model Claude nào sẽ được dùng cho skill.

## Viết mô tả hiệu quả

Hãy đưa ra chỉ dẫn thật rõ ràng. Nếu ai đó nói với bạn "công việc của bạn là hỗ trợ tài liệu", bạn sẽ không biết phải làm gì — và Claude cũng suy nghĩ theo cách tương tự.

Một mô tả tốt sẽ trả lời hai câu hỏi:

- Skill này làm gì?

- Khi nào Claude nên dùng nó?

Nếu skill của bạn không kích hoạt đúng lúc bạn mong đợi, hãy thử thêm các từ khóa khớp với cách bạn thực sự diễn đạt yêu cầu. Claude sử dụng phần mô tả để quyết định xem một skill có phù hợp hay không, vì vậy cách dùng từ rất quan trọng.

## Phê duyệt trước tool bằng allowed-tools

Đôi khi một skill luôn dựa vào cùng một nhóm nhỏ các tool mỗi lần chạy và bạn không muốn phải phê duyệt thủ công từng lệnh gọi. Trường `allowed-tools` sẽ phê duyệt trước các tool bạn liệt kê, giúp Claude sử dụng chúng mà không hiện hộp thoại xin phép trong phần còn lại của lượt gọi skill đó. Quyền cấp trước này sẽ được xóa khi bạn gửi tin nhắn tiếp theo.

![](https://academy.claude.com/assets/media/621465b21ab002652a474badb3067969c4a1d8d41ba549845efb08df03a59c41.png)

Trong ví dụ này, trường `allowed-tools` được đặt thành `Read, Grep, Glob, Bash`. Khi skill này hoạt động, Claude có thể dùng bốn tool đó mà không cần hỏi xin phép. Nó không mất quyền truy cập vào bất kỳ tool nào khác: nếu chỉ dẫn của skill dẫn đến việc Claude cần chỉnh sửa hoặc ghi tệp, thao tác đó vẫn đi qua thiết lập cấp quyền thông thường của bạn như mọi tool call khác. Một lưu ý nhỏ: việc liệt kê riêng `Bash` sẽ phê duyệt trước mọi lệnh shell nói chung, vì vậy chỉ nên dùng cách này cho những skill bạn tin tưởng, hoặc thu hẹp lại theo một mẫu cụ thể như `Bash(git status *)`.

```yaml
---
name: codebase-onboarding
description: Helps new developers understand the system works.
allowed-tools: Read, Grep, Glob, Bash
model: sonnet
---

```

Nếu bạn bỏ qua hoàn toàn `allowed-tools`, sẽ không có tool nào được phê duyệt trước và Claude sẽ dùng mô hình cấp quyền thông thường cho mọi tool. Ở chiều ngược lại, để thu hồi quyền dùng tool khi một skill đang hoạt động, hãy dùng một trường frontmatter riêng của Claude Code là `disallowed-tools` — trường này sẽ loại bỏ các tool bạn liệt kê khỏi tập hợp các tool Claude có thể sử dụng.

## Progressive Disclosure (Hiển thị tăng dần)

Các skill dùng chung context window (cửa sổ ngữ cảnh) của Claude với cuộc trò chuyện của bạn. Khi Claude kích hoạt một skill, nó sẽ nạp nội dung của tệp SKILL.md đó vào ngữ cảnh. Tuy nhiên, đôi khi bạn cần thêm tài liệu tham khảo, ví dụ hoặc các script tiện ích mà skill phụ thuộc vào.

Nhồi nhét mọi thứ vào một tệp dài 2.000 dòng gây ra hai vấn đề: tốn rất nhiều dung lượng context window và rất khó bảo trì.

Progressive disclosure giải quyết vấn đề này. Hãy giữ các chỉ dẫn cốt lõi trong SKILL.md và đặt tài liệu tham khảo chi tiết vào các tệp riêng biệt mà Claude chỉ đọc khi cần.

Chuẩn mở gợi ý tổ chức thư mục skill của bạn gồm:

- **scripts/** — Mã có thể thực thi

- **references/** — Tài liệu bổ sung

- **assets/** — Hình ảnh, mẫu (template) hoặc các tệp dữ liệu khác

Sau đó trong SKILL.md, hãy liên kết đến các tệp hỗ trợ kèm theo chỉ dẫn rõ ràng về thời điểm cần nạp chúng:

![](https://academy.claude.com/assets/media/eb7c2e2da1af718a5bd29c2cbaec5cf809dfd5a0e21769d49861997d98199328.png)

Trong ví dụ này, Claude chỉ đọc `architecture-guide.md` khi có người hỏi về thiết kế hệ thống. Nếu họ hỏi cần thêm một component vào đâu, Claude sẽ không bao giờ nạp tệp đó. Cách này giống như việc chỉ đặt mục lục trong context window thay vì toàn bộ tài liệu.

Một nguyên tắc hữu ích: **hãy giữ SKILL.md dưới 500 dòng**. Nếu vượt quá con số đó, bạn nên cân nhắc tách nội dung sang các tệp tham khảo riêng.

## Sử dụng Script hiệu quả

Các script trong thư mục skill có thể chạy mà không cần nạp nội dung của chúng vào ngữ cảnh. Script sẽ được thực thi và chỉ phần đầu ra mới tiêu tốn token. Chỉ dẫn quan trọng cần đưa vào SKILL.md là bảo Claude *chạy* (run) script đó, chứ không phải *đọc* (read) nó.

Cách này đặc biệt hữu ích cho:

- Kiểm tra hợp lệ môi trường

- Các phép biến đổi dữ liệu đòi hỏi tính nhất quán

- Các thao tác có độ tin cậy cao hơn khi dùng mã đã được kiểm thử thay vì mã được sinh ra

## Chiêm nghiệm sau bài học

- Hãy nghĩ về một skill bạn muốn xây dựng có liên quan đến nhiều tệp. Bạn sẽ cấu trúc tệp SKILL.md và các tệp tham khảo hỗ trợ như thế nào?

- Với một skill mà nhóm của bạn dùng chung, bạn sẽ phê duyệt trước những tool nào bằng `allowed-tools`, và những tool nào bạn muốn Claude vẫn tiếp tục hỏi xin phép?

## Bước tiếp theo

Trong bài học tiếp theo, chúng ta sẽ so sánh skill với những cách khác để tùy chỉnh Claude Code — CLAUDE.md, subagent, hook và MCP server — để bạn có thể chọn đúng công cụ cho từng tình huống.

---

## Phụ đề / Lời giảng Video

Đính chính: Video nói rằng allowed-tools giới hạn các tool mà Claude có thể sử dụng. Thực tế không phải vậy. Các đoạn chữ trong ngoặc vuông ở 0:40, 1:20 và 3:35 là phần đính chính lại nội dung trong video.

Một skill cơ bản chỉ cần name và description là đã hoạt động, nhưng sau đây là một số mẹo nâng cao khác giúp skill của bạn thực sự hiệu quả trong Claude Code. Chuẩn mở agentskills.io có rất nhiều trường khả dụng. Chúng ta đã tìm hiểu về name, dùng để định danh skill, chỉ sử dụng chữ cái viết thường, chữ số và dấu gạch nối, tối đa 64 ký tự và nên trùng với tên thư mục; cùng với description, cũng là trường bắt buộc, cho Claude biết khi nào nên dùng skill. Trường này có tối đa 1.024 ký tự và là trường quan trọng nhất. Claude dùng nó để đối khớp, nhưng chúng ta cũng có thể thêm các trường tùy chọn khác. Một trong số đó là trường allowed-tools, [giúp phê duyệt trước các tool để Claude có thể sử dụng chúng mà không cần hỏi xin phép trong lượt gọi skill đó]. Và trường model, dùng để chỉ định model Claude nào sẽ sử dụng cho skill.

Hãy cố gắng đưa ra chỉ dẫn thật rõ ràng. Chẳng hạn, nếu ai đó nói công việc của tôi là hỗ trợ tài liệu, tôi sẽ không biết phải làm gì. Vì vậy, chúng ta phải giả định rằng Claude cũng sẽ nghĩ như vậy. Một mô tả tốt cần trả lời hai câu hỏi. Skill này làm gì? Và khi nào Claude nên dùng nó? Nếu tôi được giao bản mô tả công việc rõ ràng như thế này, tôi sẽ tự tin hơn một chút rằng mình có thể hoàn thành tốt công việc. Nếu skill của bạn không được kích hoạt, hãy thêm nhiều từ khóa khớp với cách bạn diễn đạt các yêu cầu.

[Một số skill sử dụng cùng một vài tool ở mỗi lần chạy và bạn không muốn phải phê duyệt từng lệnh gọi. Trường allowed-tools sẽ phê duyệt trước chúng. Claude vẫn có thể sử dụng các tool khác và những tool đó tuân theo thiết lập cấp quyền thông thường của bạn. Để thu hồi một tool, hãy dùng một trường khác là disallowed-tools. Nếu bạn bỏ qua allowed-tools,] Claude sẽ sử dụng mô hình cấp quyền thông thường của nó.

Các skill dùng chung context window (cửa sổ ngữ cảnh) của Claude với cuộc trò chuyện của bạn. Khi muốn sử dụng một skill, Claude sẽ quyết định nạp nội dung của skill đó vào ngữ cảnh. Tuy nhiên, đôi khi bạn sẽ cần thêm tài liệu tham khảo, ví dụ minh họa hoặc một số script tiện ích phục vụ cho skill. Việc nhồi nhét tất cả vào một tệp văn bản dài 2.000 dòng đồng nghĩa với việc bạn tiêu tốn rất nhiều không gian trong context window. Và nói thẳng ra là việc bảo trì một tệp như vậy chẳng dễ chịu chút nào. Đây chính là lúc progressive disclosure (nạp thông tin theo từng lớp) phát huy tác dụng. Hãy đặt những hướng dẫn cốt lõi trong SKILL.md và tách các tài liệu tham khảo chi tiết ra những tệp riêng để Claude chỉ đọc khi cần thiết.

Chuẩn mở này cũng gợi ý tổ chức thư mục scripts cho mã thực thi, references cho tài liệu bổ sung, và assets cho hình ảnh, mẫu biểu hoặc các tệp dữ liệu khác liên quan đến skill đó. Sau đó, trong SKILL.md, bạn hãy liên kết đến các tệp hỗ trợ này. Chẳng hạn, Claude sẽ chỉ đọc architecture.md khi có người hỏi về thiết kế hệ thống. Nếu họ chỉ hỏi nên thêm một component vào đâu, tệp đó sẽ không bao giờ được nạp vào. Cách này giống như việc đặt một mục lục trong context window thay vì nhét toàn bộ tài liệu vào đó. Hãy giữ SKILL.md dưới 500 dòng. Nếu vượt quá mức này, có lẽ bạn nên cân nhắc xem liệu có nên tách nội dung thành các phần riêng biệt hay không.

Các script trong thư mục skill của bạn có thể chạy mà không cần nạp nội dung của chúng vào ngữ cảnh. Script sẽ được thực thi và chỉ phần đầu ra mới tiêu tốn token. Hãy yêu cầu Claude chạy script chứ không phải đọc nó. Cách làm này rất hữu ích cho việc kiểm tra tính hợp lệ của môi trường, chuyển đổi dữ liệu đòi hỏi tính nhất quán, hay những tác vụ vốn đáng tin cậy hơn khi chạy bằng mã đã được kiểm thử thay vì mã mới sinh ra.

Các skill hỗ trợ các trường metadata. Name và description là hai trường bắt buộc. [Allowed tools phê duyệt trước các công cụ.] Và model chỉ định model Claude nào sẽ được sử dụng. Phần description cần có các hành động cụ thể và cụm từ kích hoạt để đảm bảo độ tin cậy khi khớp ngữ cảnh. Với các skill lớn hơn, hãy sử dụng progressive disclosure. Giữ tệp SKILL.md của bạn dưới 500 dòng và liên kết đến các tệp hỗ trợ để chúng chỉ được nạp khi cần. Các script có thể thực thi mà không cần nạp nội dung vào ngữ cảnh, giúp tối ưu hóa việc sử dụng ngữ cảnh.
