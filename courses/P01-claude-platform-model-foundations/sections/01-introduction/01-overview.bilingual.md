# 1.1 — Overview
**Tiêu đề (VI):** Tổng quan
- **Khóa học:** Claude Platform & Model Foundations · **Chương 1:** Introduction
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-platform-model-foundations/486586/scorm/150nrjj19ybs6
- **Bản tiếng Anh nguyên gốc:** [`01-overview.en.md`](./01-overview.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Module 1 · Introduction · · · 5 min*

**VI:** *Học phần 1 · Giới thiệu · · · 5 phút*

> **EN:**
> Most professionals who use Claude start by learning one or two things it does well. That approach produces results for simple tasks.

**VI:** Phần lớn người dùng chuyên nghiệp bắt đầu với Claude bằng cách tìm hiểu một vài việc mà công cụ này làm tốt. Cách tiếp cận đó mang lại kết quả ổn với những tác vụ đơn giản.

> **EN:**
> For recurring work, team projects, and deliverables that need to hold up under review, the feature decisions made within Claude *before* writing a single prompt determine the quality ceiling for session outputs.

**VI:** Tuy nhiên, với các công việc lặp lại hằng ngày, dự án nhóm và những sản phẩm đầu ra cần vượt qua khâu thẩm định nghiêm ngặt, các quyết định lựa chọn tính năng trong Claude *trước khi* viết bất kỳ prompt nào mới là yếu tố quyết định giới hạn chất lượng cho kết quả của phiên làm việc.

> **EN:**
> This module builds the framework for the four decisions that sit at the front of every Claude interaction: which entry point to use, which capability features to activate, which model to select, and how to manage context across a session. These four decisions determine whether sessions build on prior work or require constant re-setup.

**VI:** Học phần này xây dựng khung tư duy cho bốn quyết định cốt lõi đứng trước mỗi lần tương tác với Claude: chọn điểm truy cập (entry point) nào, kích hoạt tính năng năng lực nào, chọn model nào và quản lý ngữ cảnh xuyên suốt phiên làm việc ra sao. Bốn quyết định này phân định rõ giữa một phiên làm việc kế thừa mượt mà từ công việc trước đó với một phiên phải thiết lập lại liên tục từ đầu.

## By the end of this module, you will be able to:
## Sau khi hoàn thành học phần này, bạn sẽ có thể:

> **EN:**
> - Select the appropriate Claude entry point and feature set for a given professional task.

**VI:** - Chọn đúng điểm truy cập (entry point) và bộ tính năng của Claude phù hợp cho từng tác vụ chuyên môn.

> **EN:**
> - Differentiate Haiku, Sonnet, and Opus by capability characteristics and task fit.

**VI:** - Phân biệt Haiku, Sonnet và Opus dựa trên đặc điểm năng lực và mức độ phù hợp với tác vụ.

> **EN:**
> - Match model selection to task requirements, including quality, speed, and volume trade-offs.

**VI:** - Đối chiếu việc lựa chọn model với yêu cầu tác vụ, bao gồm sự đánh đổi giữa chất lượng, tốc độ và khối lượng xử lý.

> **EN:**
> - Manage context limitations and use memory features to maintain continuity across sessions.

**VI:** - Kiểm soát giới hạn ngữ cảnh và sử dụng tính năng Memory để duy trì tính liên tục giữa các phiên làm việc.

> **EN:**
> What this module covers

**VI:** Nội dung học phần này bao gồm

> **EN:**
> Four decisions determine the quality ceiling for every Claude session: entry point, capability layer, model, and context management. This module builds the framework for all four. Every subsequent module assumes you can make these decisions without returning here.

**VI:** Bốn quyết định định hình giới hạn chất lượng cho mọi phiên làm việc với Claude: điểm truy cập, lớp năng lực, model và quản lý ngữ cảnh. Học phần này xây dựng khung tư duy cho cả bốn yếu tố. Mọi học phần tiếp theo đều mặc định bạn đã có thể tự đưa ra các quyết định này mà không cần quay lại xem lại.

> **EN:**
> Disclaimer / Notice for Educational Content

**VI:** Tuyên bố miễn trừ trách nhiệm / Lưu ý về Nội dung Đào tạo

> **EN:**
> We built this Associate course Module 1: Claude Platform & Model Foundations to help you get real work done with Claude, treat it as educational content. It doesn't constitute legal, financial, or other professional advice, so adapt what you learn to your own situation. Our products and services evolve quickly, so certain content may contain errors or be outdated; remember to verify on Anthropic's website or docs. Examples and scenarios used in the course are illustrative and often fictitious. If the course material mentions a company or product, it doesn't mean Anthropic endorses them, they endorse Anthropic, or that we're affiliated. Also note your use of Anthropic products and services is covered by our terms, policies and documentation; if anything in this course conflicts with them, they control.

**VI:** Chúng tôi xây dựng khóa học Associate — Học phần 1: Claude Platform & Model Foundations nhằm giúp bạn giải quyết công việc thực tế với Claude; vui lòng xem đây là tài liệu mang tính đào tạo. Nội dung không cấu thành tư vấn pháp lý, tài chính hay tư vấn chuyên môn khác, vì vậy hãy điều chỉnh kiến thức cho phù hợp với hoàn cảnh cụ thể của bạn. Sản phẩm và dịch vụ của chúng tôi phát triển rất nhanh nên một số nội dung có thể sai sót hoặc lỗi thời; hãy nhớ kiểm chứng lại trên trang web hoặc tài liệu chính thức của Anthropic. Các ví dụ và kịch bản trong khóa học chỉ mang tính minh họa và thường là hư cấu. Việc nhắc tới một công ty hay sản phẩm nào đó không đồng nghĩa với việc Anthropic bảo chứng cho họ, họ bảo chứng cho Anthropic, hay hai bên có quan hệ liên kết. Ngoài ra, việc bạn sử dụng sản phẩm và dịch vụ của Anthropic chịu sự điều chỉnh của các điều khoản, chính sách và tài liệu chính thức của chúng tôi; nếu có bất kỳ mâu thuẫn nào với nội dung khóa học, các văn bản đó sẽ được ưu tiên áp dụng.
