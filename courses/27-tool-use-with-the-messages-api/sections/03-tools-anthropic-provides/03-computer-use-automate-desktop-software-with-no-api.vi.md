# 3.3 — Computer use: Tự động hóa phần mềm desktop không có API

- **Khóa học:** Tool use với Messages API · **Chương 3:** Các tool do Anthropic cung cấp
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/computer-use
- **Bản tiếng Anh gốc:** [`03-computer-use-automate-desktop-software-with-no-api.en.md`](./03-computer-use-automate-desktop-software-with-no-api.en.md)

---

Hầu hết các công ty đều có ít nhất một ứng dụng hoàn toàn không có API. Những tool ở các bài học trước không thể tương tác với ứng dụng đó, vì không có gì để chúng gọi cả.

Meridian, một công ty tư vấn kỹ thuật giả định, có một ứng dụng như vậy. Đó là một trình quản lý bản vẽ cũ tên là PlotDesk, cũng là tên giả định. Vào mỗi thứ Sáu, một nhân viên phải dành cả ngày chỉ để nhấp chuột qua những màn hình lặp đi lặp lại để xuất các bộ bản vẽ PDF. PlotDesk không có API lẫn giao diện dòng lệnh. Nó chỉ có các cửa sổ và nút bấm.

**Computer use cho phép Claude vận hành PlotDesk thông qua chính các cửa sổ và nút bấm đó, giống như một người dùng thật, bằng cách xem ảnh chụp màn hình rồi quyết định cần nhấp vào đâu và nhập nội dung gì.**

Meridian muốn Claude xuất bộ bản vẽ PDF hôm nay cho dự án MEG-2026-0142.

## Xem ai thực hiện từng hành động

Thông qua API, Claude không bao giờ kết nối trực tiếp với desktop. Tất cả những gì Claude tạo ra chỉ là một phản hồi chứa các tool call. Chương trình của bạn là chương trình Python gọi Messages API. Nó sẽ thực thi từng hành động trên desktop và gửi trả kết quả lại.

Vòng lặp hoạt động như sau. Claude yêu cầu ảnh chụp màn hình. Chương trình của bạn chụp màn hình và gửi lại dưới dạng hình ảnh. Claude xem ảnh đó rồi gửi hành động tiếp theo, chẳng hạn như nhấp chuột tại tọa độ nhất định hoặc nhập một đoạn văn bản. Chương trình của bạn thực thi hành động đó, và vòng lặp tiếp tục cho đến khi tác vụ hoàn tất. **Đây chính là vòng lặp tool (tool loop) bạn đã có sẵn, chỉ khác là một số kết quả trả về là ảnh chụp màn hình.**

Toàn bộ quá trình xuất file của Meridian chỉ mất bảy hành động.

| Hành động của Claude | Diễn biến |
| --- | --- |
| `screenshot` | Claude tìm thấy cửa sổ PlotDesk |
| `left_click` | Nhấp vào trường Project number |
| `type` | MEG-2026-0142 |
| `left_click` | Nhấp vào Open |
| `screenshot` | PlotDesk hiển thị dự án: Pump Station Replacement, 22 tờ |
| `left_click` | Nhấp vào Export PDF |
| `screenshot` | Thanh trạng thái hiển thị "Exported MEG-2026-0142_plots.pdf" |

## Chạy desktop trong một container riêng biệt

Claude hành động dựa trên bất cứ thứ gì xuất hiện trên màn hình. Văn bản trong một trang web hoặc hình ảnh có thể ghi đè chỉ dẫn của bạn hoặc khiến Claude mắc sai lầm. **Để giới hạn mức độ thiệt hại từ một hành động sai, hãy đặt desktop trong một container hoặc máy ảo riêng biệt chỉ chứa đúng những gì tác vụ cần.** Hãy thiết lập theo cách sau:

- Mỗi phiên làm việc được cấp một container riêng biệt.

- Container không chứa thông tin xác thực (credentials) và không mount thư mục nào từ máy host.

- Container chỉ có thể kết nối tới đúng các network host mà tác vụ sử dụng.

Chương trình và API key của bạn nằm bên ngoài container.

## Viết các hành động và để SDK chạy vòng lặp

Các SDK Python và TypeScript có một class gọi là computer toolset. Bạn kế thừa class này và viết một phương thức cho mỗi hành động mà tác vụ cần. Class này tự động tạo mục `tools` của toolset cho bạn và hiện đang ở giai đoạn beta. Với Python, tính năng này yêu cầu SDK phiên bản 1.12.0 trở lên.

Meridian triển khai ba hành động của toolset: `screenshot`, `left_click` và `type`. Bất kỳ hành động nào bạn không triển khai sẽ được gửi tới API ở trạng thái vô hiệu hóa (disabled).

Mỗi phương thức chỉ gồm một dòng chuyển giao công việc cho `backend`. Đây là lớp bọc (wrapper) do bạn tự viết xung quanh công cụ điều khiển desktop, chẳng hạn như VNC client hoặc `xdotool`. [Ví dụ VNC tối giản bằng Python và TypeScript này](https://github.com/anthropics/claude-quickstarts/tree/main/computer-toolset) là điểm khởi đầu tốt, nhưng không dành cho môi trường production.

Truyền một thực thể (instance) của class đó vào `tools`, cùng với prompt. **Tool Runner, một trình trợ giúp của SDK, sẽ chạy vòng lặp thay bạn cho đến khi Claude trả lời mà không kèm theo tool call nào nữa.**

Tính đến tháng 11 năm 2026, [toolset này](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) đã khả dụng trên Claude API, Amazon Bedrock, Claude Platform trên AWS, Claude Models trên Google Cloud (do Google quản lý) và Microsoft Foundry. Các model hỗ trợ tính năng này khác nhau tùy theo nền tảng. Chương trình của Meridian dưới đây gọi Claude API, nên trên nền tảng khác, bạn hãy dùng SDK client và model ID của nền tảng đó. Một số model cũ hơn, như Claude Opus 4.7, chỉ có các phiên bản beta tool trước đó. Các phiên bản này yêu cầu một mục `tools` khác và một beta header (request header dùng để bật tính năng beta).

## Yêu cầu con người phê duyệt thao tác nhấp chuột và gõ phím

Khi khởi tạo thực thể, hãy truyền vào một hàm tên là `confirm`. SDK sẽ gọi hàm này trước mỗi hành động. Nếu hàm trả về `True`, hành động sẽ được thực thi. Bất kỳ giá trị nào khác đều từ chối hành động, và Claude sẽ được thông báo rằng có người đã từ chối thao tác đó.

`confirm` biết được hành động và dữ liệu đầu vào của nó, nhưng không thấy màn hình. Người đang theo dõi desktop có thể nhìn thấy thứ gì đang nằm tại vị trí Claude muốn nhấp vào. **Vì vậy, Meridian tự động phê duyệt các lệnh chụp màn hình và gửi mọi thao tác nhấp chuột cũng như mọi hành động `type` tới người vận hành (operator) đang quan sát desktop.**

Dưới đây là chương trình của Meridian. Ba cái tên trong đó đến từ mã nguồn riêng của Meridian, không thuộc SDK: `backend`, `ask_operator` và `TASK`. `ask_operator` hiển thị hành động cho người vận hành và trả về câu trả lời của họ, còn `TASK` lưu trữ prompt.

Chọn dòng code trong chương trình thực hiện nhiệm vụ này.

Nhiệm vụ 1 / 5

Bạn muốn một người phê duyệt mọi cú nhấp chuột và mọi đoạn văn bản gõ vào trước khi chúng diễn ra.

from anthropic import Anthropicfrom anthropic.tools.computer import (    BetaAbstractComputerToolset20260801,    BetaScreenshotResult,)

class PlotDeskToolset(BetaAbstractComputerToolset20260801):    def __init__(self, backend, **options):        super().__init__(**options)        self.backend = backend

def screenshot(self, context, input):        return BetaScreenshotResult(data=self.backend.png_base64())

def left_click(self, context, input):        self.backend.click(input.coordinate)

def type(self, context, input):        self.backend.type(input.text)

def confirm(context):    if context.member == "screenshot":        return True    return ask_operator(context.member, context.input.to_dict())

with PlotDeskToolset(backend, confirm=confirm) as toolset:    runner = Anthropic().beta.messages.tool_runner(        model="claude-opus-5-5", max_tokens=1024,        tools=[toolset],        messages=[{"role": "user", "content": TASK}],    )    final = runner.until_done()print("".join(b.text for b in final.content if b.type == "text"))

Nhiệm vụ tiếp theo · Làm lại từ đầu

## Quyết định khi nào computer use phù hợp

Mỗi ảnh chụp màn hình đều nằm lại trong cuộc hội thoại, nên chi phí ở mỗi bước sau sẽ cao hơn bước trước. Vì vậy, khi phần mềm có sẵn MCP server (dịch vụ cung cấp các chức năng của phần mềm cho Claude dưới dạng tool), API hoặc giao diện dòng lệnh, hãy ưu tiên sử dụng chúng. **Computer use dành cho những phần mềm không có bất kỳ giao diện nào kể trên, như PlotDesk.**

Nếu tác vụ chỉ gói gọn trong các trang web, [browser use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool) sẽ phù hợp hơn. Công cụ này đọc và thao tác trực tiếp trên trang web mà không cần cả môi trường desktop.

## Điểm chính cần nhớ

- Claude yêu cầu các hành động, còn chương trình của bạn thực thi chúng.

- Desktop chạy trong một container riêng biệt cho mỗi phiên làm việc.

- Bạn chỉ triển khai đúng những hành động mà tác vụ cần.

- Hàm `confirm` của Meridian gửi mọi thao tác nhấp chuột và mọi hành động `type` tới con người để phê duyệt.

- Hãy dùng giao diện trực tiếp khi có sẵn, và chỉ dùng computer use khi không có lựa chọn nào khác.
