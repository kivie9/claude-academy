# 1.2 — Owners and intake
**Tiêu đề (VI):** Người phụ trách và khảo sát đầu vào
- **Khóa học:** Deploying Claude Enterprise with Confidence: The five decisions that shape your rollout · **Chương 1:** The Plan
- **Link bài học gốc:** https://anthropic.skilljar.com/deploying-claude-enterprise-with-confidence/488155
- **Bản tiếng Anh nguyên gốc:** [`02-owners-and-intake.en.md`](./02-owners-and-intake.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

## What you'll learn
## Bạn sẽ học được gì

> **EN:**
> *Estimated time: 6 minutes*

**VI:** *Thời lượng ước tính: 6 phút*

> **EN:**
> By the end of this lesson you'll be able to:

**VI:** Sau bài học này, bạn sẽ có thể:

> **EN:**
> - Name the two decisions that usually escalate beyond the Owner

**VI:** - Nêu tên hai quyết định thường cần chuyển cấp vượt ngoài phạm vi của Owner

> **EN:**
> - Identify the right owner for each decision at your company

**VI:** - Xác định đúng người phụ trách cho từng quyết định tại công ty của bạn

> **EN:**
> - Read your intake results to see which decisions need extra attention at your company

**VI:** - Đọc hiểu kết quả khảo sát đầu vào để biết những quyết định nào cần được chú ý đặc biệt tại công ty của bạn

> **EN:**
> You know the five decisions and the frame. Before you make any of them, you’ll name who owns each decision, then run an intake that flags the ones needing extra attention at your company. A decision with no owner is one of the quickest ways a rollout stalls.

**VI:** Bạn đã nắm được năm quyết định cùng khung định hướng tổng thể. Trước khi đưa ra bất kỳ quyết định nào, bạn sẽ chỉ định người phụ trách cho từng quyết định, sau đó thực hiện một khảo sát đầu vào để gắn cờ những quyết định cần chú ý đặc biệt tại công ty của bạn. Một quyết định không có người phụ trách là một trong những nguyên nhân nhanh nhất khiến quá trình triển khai bị đình trệ.

## Who owns a decision
## Ai là người phụ trách một quyết định

> **EN:**
> Depending on your company’s size and rollout strategy, one person may own several of these decisions, or each may have a different owner. Titles vary too much across companies to be the guide, and some of these roles have never had to exist before: your company may not have had a “Claude spend owner” role before. Instead, look for the characteristics of what the role requires — what the owner is accountable for and can commit.

**VI:** Tùy thuộc vào quy mô và chiến lược triển khai của công ty, một người có thể phụ trách nhiều quyết định trong số này, hoặc mỗi quyết định sẽ có một người phụ trách khác nhau. Chức danh giữa các công ty quá khác biệt nên không thể dùng làm chuẩn, và một số vai trò trong số này trước đây thậm chí chưa từng tồn tại: có thể công ty bạn chưa từng có vai trò “người phụ trách chi tiêu Claude”. Thay vào đó, hãy dựa vào các đặc điểm mà vai trò đó đòi hỏi — những gì người phụ trách phải chịu trách nhiệm giải trình và có quyền cam kết.

> **EN:**
> | | **Decision** | | **Who decides: look for** | | **What they need from you** | |

**VI:** | | **Quyết định** | | **Người quyết định: cần tìm ai** | | **Họ cần gì từ bạn** | |

> **EN:**
> | | **Structure & Identity (organizations and groups)** | | • Owner (you)• Those who run your identity provider (IdP), such as Okta, Microsoft Entra ID, or Google Workspace• Those who know what your directory can express, such as IT operations | | Your proposed group structure and the directory groups it relies on. | |

**VI:** | | **Cấu trúc & Danh tính (tổ chức và nhóm)** | | • Owner (bạn)• Những người vận hành nhà cung cấp danh tính (IdP), chẳng hạn như Okta, Microsoft Entra ID hoặc Google Workspace• Những người hiểu rõ thư mục (directory) của bạn có thể biểu diễn những gì, chẳng hạn như bộ phận vận hành IT | | Cấu trúc nhóm bạn đề xuất và các nhóm thư mục làm nền tảng cho cấu trúc đó. | |

> **EN:**
> | | **Access (surfaces and connectors)** | | • Owner (you)• Those who lead or champion the teams using Claude and can speak to their daily work and tooling• Those who answer for data risk and can sign off on connector access | | Which groups get which surfaces and connectors, the phase order, and the workflow behind each write grant. | |

**VI:** | | **Quyền truy cập (surfaces và Connectors)** | | • Owner (bạn)• Những người dẫn dắt hoặc tiên phong thúc đẩy các nhóm sử dụng Claude và hiểu rõ công việc hằng ngày cũng như công cụ của họ• Những người chịu trách nhiệm về rủi ro dữ liệu và có thẩm quyền phê duyệt quyền truy cập Connector | | Nhóm nào được cấp những surfaces (nền tảng sử dụng) và Connectors nào, thứ tự các giai đoạn triển khai, cùng quy trình làm việc đằng sau mỗi lần cấp quyền ghi. | |

> **EN:**
> | | **Governance (customization)** | | • Owner (you)• Those who own change management and enablement, such as an AI Center of Excellence, plus your security lead if the posture isn’t yours alone to set | | The governance posture options and what each asks of members. | |

**VI:** | | **Quản trị (tùy chỉnh)** | | • Owner (bạn)• Những người phụ trách quản lý thay đổi và đào tạo kích hoạt (enablement), chẳng hạn như AI Center of Excellence, cùng với trưởng bộ phận bảo mật nếu định hướng này không chỉ do một mình bạn quyết định | | Các phương án định hướng quản trị và yêu cầu của từng phương án đối với thành viên. | |

> **EN:**
> | | **Spend (caps and escalation)** | | • Owner (you)• Those who can commit budget for this rollout, such as a finance partner or the executive whose line item this is | | Your proposed caps and the usage story behind them. | |

**VI:** | | **Chi tiêu (hạn mức và chuyển cấp)** | | • Owner (bạn)• Những người có thể cam kết ngân sách cho đợt triển khai này, chẳng hạn như đối tác tài chính hoặc lãnh đạo điều hành phụ trách khoản mục ngân sách đó | | Các mức trần chi tiêu bạn đề xuất và bức tranh nhu cầu sử dụng đằng sau các mức trần đó. | |

> **EN:**
> | | **Visibility (measurement and retention)** | | • Owner (you)• Those who answer for data risk, such as security, legal, or compliance, wherever that lives in your company | | The options, your recommendation, and what each costs to change. | |

**VI:** | | **Khả năng quan sát & lưu trữ (đo lường và thời gian lưu giữ)** | | • Owner (bạn)• Những người chịu trách nhiệm về rủi ro dữ liệu, chẳng hạn như bảo mật, pháp chế hoặc tuân thủ, bất kể chức năng đó nằm ở bộ phận nào trong công ty bạn | | Các tùy chọn hiện có, đề xuất của bạn và chi phí để thay đổi từng tùy chọn. | |

> **EN:**
> The table above is a guide for who should be involved in these decisions, not a rule. If a decision has no obvious owner, take the characteristics column to whoever runs the function nearest to it and ask who should grow into the responsibility. Two of the five usually land with someone other than you: Spend, with whoever commits the budget, and Visibility, with whoever answers for data risk.

**VI:** Bảng trên là hướng dẫn xác định những ai cần tham gia vào các quyết định này, không phải quy tắc cứng nhắc. Nếu một quyết định chưa có người phụ trách rõ ràng, hãy mang cột đặc điểm vai trò đến gặp người điều hành bộ phận gần nhất với mảng đó và trao đổi xem ai nên đảm nhận trách nhiệm này. Trong năm quyết định, thường có hai quyết định thuộc về người khác ngoài bạn: Chi tiêu thuộc về người cam kết ngân sách, và Khả năng quan sát & lưu trữ thuộc về người chịu trách nhiệm về rủi ro dữ liệu.

## Pluto’s owners
## Các người phụ trách tại Pluto

> **EN:**
> | | **Decision** | | **Owner at Pluto** | | **Why they were selected** | |

**VI:** | | **Quyết định** | | **Người phụ trách tại Pluto** | | **Lý do được chọn** | |

> **EN:**
> | | **Structure & Identity** | | IT lead (holds Pluto’s Owner role) | | Runs Pluto’s identity provider and knows what the directory can express | |

**VI:** | | **Cấu trúc & Danh tính** | | Trưởng bộ phận IT (giữ vai trò Owner của Pluto) | | Vận hành nhà cung cấp danh tính của Pluto và nắm rõ thư mục có thể biểu diễn những gì | |

> **EN:**
> | | **Access** | | IT lead, with the risk lead for Payments & Trust signing off on any connector grant that writes | | Same owner as the directory and sign-in; a write-capable connector adds data risk, so the risk lead co-signs those grants | |

**VI:** | | **Quyền truy cập** | | Trưởng bộ phận IT, cùng trưởng bộ phận rủi ro mảng Payments & Trust phê duyệt mọi quyền Connector có khả năng ghi | | Cùng người phụ trách mảng thư mục và đăng nhập; một Connector có quyền ghi sẽ làm tăng rủi ro dữ liệu, nên trưởng bộ phận rủi ro đồng phê duyệt các quyền cấp đó | |

> **EN:**
> | | **Governance** | | AI Center of Excellence (CoE) lead, with the IT lead holding the settings behind it | | The CoE owns change management and enablement — how customizations spread is their function | |

**VI:** | | **Quản trị** | | Trưởng nhóm AI Center of Excellence (CoE), với trưởng bộ phận IT nắm giữ các thiết lập kỹ thuật phía sau | | CoE phụ trách quản lý thay đổi và đào tạo kích hoạt — cách các tùy chỉnh được lan tỏa chính là chức năng của họ | |

> **EN:**
> | | **Spend** | | CFO’s delegate | | Holds the budget line the rollout draws on | |

**VI:** | | **Chi tiêu** | | Người được CFO ủy quyền | | Nắm giữ khoản mục ngân sách dùng cho đợt triển khai | |

> **EN:**
> | | **Visibility** | | Risk lead for Payments & Trust | | Answers for data risk under Pluto’s financial regulation | |

**VI:** | | **Khả năng quan sát & lưu trữ** | | Trưởng bộ phận rủi ro mảng Payments & Trust | | Chịu trách nhiệm về rủi ro dữ liệu theo các quy định tài chính áp dụng cho Pluto | |

## Lesson activity
## Hoạt động bài học

> **EN:**
> The interactive widget below is the intake questionnaire: it asks about your company’s shape, your directory, your regulated work, and your mandate, and flags the decisions that need extra attention at your company, with the reason for each flag. The decisions are already in the order they have to be made, and you can copy the result into your companion.

**VI:** Tiện ích tương tác bên dưới là bảng câu hỏi khảo sát đầu vào: tiện ích này hỏi về cơ cấu công ty, hệ thống thư mục, các công việc chịu sự điều chỉnh quy định và phạm vi ủy quyền của bạn, từ đó gắn cờ những quyết định cần chú ý đặc biệt tại công ty kèm lý do cho từng cờ. Các quyết định đã được sắp xếp sẵn theo đúng thứ tự cần thực hiện, và bạn có thể sao chép kết quả vào tài liệu đồng hành (companion).

> **EN:**
> **Answer about your organization.** Each answer lands on the five decisions below; the ones your answers raise the stakes on get flagged, with the reason.

**VI:** **Trả lời thông tin về tổ chức của bạn.** Mỗi câu trả lời sẽ tác động đến năm quyết định bên dưới; những quyết định mà câu trả lời của bạn cho thấy có mức độ rủi ro hoặc phức tạp cao hơn sẽ được gắn cờ kèm lý do.

> **EN:**
> Which functions are in your first wave?

**VI:** Những bộ phận nào tham gia vào đợt triển khai đầu tiên của bạn?

> **EN:**
> Pick every one that applies. Add any the list is missing.

**VI:** Chọn tất cả các mục phù hợp. Thêm bất kỳ bộ phận nào còn thiếu trong danh sách.

> **EN:**
> EngineeringProductDesignData / AnalyticsIT / SecurityOperationsSalesMarketingCustomer SupportFinanceLegalHR / PeopleExecutive

**VI:** Kỹ thuậtSản phẩmThiết kếDữ liệu / Phân tíchIT / Bảo mậtVận hànhKinh doanhTiếp thịHỗ trợ khách hàngTài chínhPháp chếNhân sựBan điều hành

> **EN:**
> Add

**VI:** Thêm

> **EN:**
> Is there a named person who answers for data risk (security, compliance, or legal)?

**VI:** Đã có cá nhân được chỉ định chịu trách nhiệm về rủi ro dữ liệu (bảo mật, tuân thủ hoặc pháp chế) chưa?

> **EN:**
> YesNoNot sure

**VI:** CóKhôngChưa chắc

> **EN:**
> Who runs your identity provider and provisioning?

**VI:** Ai là người vận hành nhà cung cấp danh tính và cấp phát tài khoản (provisioning) của bạn?

> **EN:**
> Me or my teamAnother teamNobody named yet

**VI:** Tôi hoặc nhóm của tôiMột nhóm khácChưa có ai được chỉ định

> **EN:**
> Does any function handle regulated data or work?

**VI:** Có bộ phận nào xử lý dữ liệu hoặc công việc thuộc diện quản lý theo quy định không?

> **EN:**
> Anything a mandate like HIPAA or SOC 2 covers.

**VI:** Bất kỳ dữ liệu hay công việc nào thuộc phạm vi của các tiêu chuẩn/quy định như HIPAA hoặc SOC 2.

> **EN:**
> YesNo

**VI:** CóKhông

> **EN:**
> Is there a named budget owner who can commit spend for this rollout?

**VI:** Đã có người phụ trách ngân sách được chỉ định có quyền cam kết chi tiêu cho đợt triển khai này chưa?

> **EN:**
> YesNo

**VI:** CóKhông

> **EN:**
> One enterprise contract and one identity provider, or more than one?

**VI:** Một hợp đồng doanh nghiệp và một nhà cung cấp danh tính, hay nhiều hơn một?

> **EN:**
> One of eachMore than one

**VI:** Mỗi loại mộtNhiều hơn một

> **EN:**
> Your five decisionsAnswer to see them resolve

**VI:** Năm quyết định của bạnTrả lời để xem kết quả phân tích

> **EN:**
> Structure & IdentityAnswer above

**VI:** Cấu trúc & Danh tínhTrả lời ở trên

> **EN:**
> Access (surfaces and connectors)Answer above

**VI:** Quyền truy cập (surfaces và Connectors)Trả lời ở trên

> **EN:**
> Governance (customization)Answer above

**VI:** Quản trị (tùy chỉnh)Trả lời ở trên

> **EN:**
> SpendAnswer above

**VI:** Chi tiêuTrả lời ở trên

> **EN:**
> VisibilityAnswer above

**VI:** Khả năng quan sát & lưu trữTrả lời ở trên

> **EN:**
> Copy for your companion

**VI:** Sao chép cho tài liệu đồng hành

> **EN:**
> → Record this in the work-along companion, section Lesson 2.

**VI:** → Ghi lại nội dung này vào tài liệu đồng hành thực hành, mục Lesson 2.

## Downloads
## Tài liệu tải xuống

> **EN:**
> - ### Work-along companion (Word)

**VI:** - ### Tài liệu đồng hành thực hành (Word)

> **EN:**
> The editable Word version of the rollout plan you fill in lesson by lesson. [Download](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

**VI:** Phiên bản Word có thể chỉnh sửa của kế hoạch triển khai để bạn điền theo từng bài học. [Tải xuống](https://academy.claude.com/assets/content/fd001d260f6d1b7b/work-along-companion.docx)

> **EN:**
> - ### Work-along companion (PDF)

**VI:** - ### Tài liệu đồng hành thực hành (PDF)

> **EN:**
> The same rollout plan as a fillable PDF. [Download](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

**VI:** Cùng kế hoạch triển khai đó ở định dạng PDF có thể điền trực tiếp. [Tải xuống](https://academy.claude.com/assets/content/0d2d1869d53330fd/work-along-companion.pdf)

## What’s next
## Tiếp theo là gì

> **EN:**
> In the next lesson, you lay down the last of the groundwork: where you’ll work, the roles that gate your organization settings, the six prerequisites to confirm before the first decision, and domain claiming.

**VI:** Trong bài học tiếp theo, bạn sẽ hoàn tất phần nền tảng cuối cùng: nơi bạn sẽ làm việc, các vai trò kiểm soát quyền truy cập vào thiết lập tổ chức, sáu điều kiện tiên quyết cần xác nhận trước quyết định đầu tiên và việc xác minh chủ quyền tên miền (domain claiming).
