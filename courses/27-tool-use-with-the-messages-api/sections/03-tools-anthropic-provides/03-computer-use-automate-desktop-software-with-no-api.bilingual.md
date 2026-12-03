# 3.3 — Computer use: Automate desktop software with no API
**Tiêu đề (VI):** Computer use: Tự động hóa phần mềm desktop không có API
- **Khóa học:** Tool use with the Messages API · **Chương 3:** Tools Anthropic provides
- **Link bài học gốc:** https://academy.claude.com/courses/tool-use-with-the-messages-api/computer-use
- **Bản tiếng Anh nguyên gốc:** [`03-computer-use-automate-desktop-software-with-no-api.en.md`](./03-computer-use-automate-desktop-software-with-no-api.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Most companies have at least one app with no API at all. The tools from the earlier lessons can't reach it, because there's nothing for them to call.

**VI:** Hầu hết các công ty đều có ít nhất một ứng dụng hoàn toàn không có API. Những tool ở các bài học trước không thể tương tác với ứng dụng đó, vì không có gì để chúng gọi cả.

> **EN:**
> Meridian, a fictional engineering consultancy, has one of these apps. It's an old drawing manager called PlotDesk, also fictional. Every Friday, one person spends the day clicking through the same screens to export PDF plot sets. PlotDesk has no API and no command line. It has only windows and buttons.

**VI:** Meridian, một công ty tư vấn kỹ thuật giả định, có một ứng dụng như vậy. Đó là một trình quản lý bản vẽ cũ tên là PlotDesk, cũng là tên giả định. Vào mỗi thứ Sáu, một nhân viên phải dành cả ngày chỉ để nhấp chuột qua những màn hình lặp đi lặp lại để xuất các bộ bản vẽ PDF. PlotDesk không có API lẫn giao diện dòng lệnh. Nó chỉ có các cửa sổ và nút bấm.

> **EN:**
> **Computer use lets Claude operate PlotDesk through those windows and buttons, just as a person would, by looking at screenshots and deciding what to click and which text to type.**

**VI:** **Computer use cho phép Claude vận hành PlotDesk thông qua chính các cửa sổ và nút bấm đó, giống như một người dùng thật, bằng cách xem ảnh chụp màn hình rồi quyết định cần nhấp vào đâu và nhập nội dung gì.**

> **EN:**
> Meridian wants Claude to export today's PDF plot set for project MEG-2026-0142.

**VI:** Meridian muốn Claude xuất bộ bản vẽ PDF hôm nay cho dự án MEG-2026-0142.

## See who carries out each action
## Xem ai thực hiện từng hành động

> **EN:**
> Through the API, Claude never connects to the desktop. All Claude produces is a response with tool calls in it. Your program is the Python program that calls the Messages API. It carries out each action on the desktop and sends back the result.

**VI:** Thông qua API, Claude không bao giờ kết nối trực tiếp với desktop. Tất cả những gì Claude tạo ra chỉ là một phản hồi chứa các tool call. Chương trình của bạn là chương trình Python gọi Messages API. Nó sẽ thực thi từng hành động trên desktop và gửi trả kết quả lại.

> **EN:**
> Here's the loop. Claude asks for a screenshot. Your program takes one and sends it back as an image. Claude looks at it and sends the next action, such as a click at given coordinates or some text to type. Your program carries out the action, and the loop repeats until the task is done. **It's the tool loop you already have, except that some of the results are screenshots.**

**VI:** Vòng lặp hoạt động như sau. Claude yêu cầu ảnh chụp màn hình. Chương trình của bạn chụp màn hình và gửi lại dưới dạng hình ảnh. Claude xem ảnh đó rồi gửi hành động tiếp theo, chẳng hạn như nhấp chuột tại tọa độ nhất định hoặc nhập một đoạn văn bản. Chương trình của bạn thực thi hành động đó, và vòng lặp tiếp tục cho đến khi tác vụ hoàn tất. **Đây chính là vòng lặp tool (tool loop) bạn đã có sẵn, chỉ khác là một số kết quả trả về là ảnh chụp màn hình.**

> **EN:**
> Meridian's whole export took seven actions.

**VI:** Toàn bộ quá trình xuất file của Meridian chỉ mất bảy hành động.

> **EN:**
> | Claude's action | What happened |
> | --- | --- |
> | `screenshot` | Claude finds the PlotDesk window |
> | `left_click` | On the Project number field |
> | `type` | MEG-2026-0142 |
> | `left_click` | On Open |
> | `screenshot` | PlotDesk shows the project: Pump Station Replacement, 22 sheets |
> | `left_click` | On Export PDF |
> | `screenshot` | The status bar reads "Exported MEG-2026-0142_plots.pdf" |

**VI:** | Hành động của Claude | Diễn biến |
| --- | --- |
| `screenshot` | Claude tìm thấy cửa sổ PlotDesk |
| `left_click` | Nhấp vào trường Project number |
| `type` | MEG-2026-0142 |
| `left_click` | Nhấp vào Open |
| `screenshot` | PlotDesk hiển thị dự án: Pump Station Replacement, 22 tờ |
| `left_click` | Nhấp vào Export PDF |
| `screenshot` | Thanh trạng thái hiển thị "Exported MEG-2026-0142_plots.pdf" |

## Run the desktop in a dedicated container
## Chạy desktop trong một container riêng biệt

> **EN:**
> Claude acts on whatever is on the screen. Text in a web page or an image can override your instructions or lead Claude into mistakes. **To limit how much harm one wrong action can do, give the desktop a dedicated container or virtual machine that holds only what the task needs.** Set it up this way:

**VI:** Claude hành động dựa trên bất cứ thứ gì xuất hiện trên màn hình. Văn bản trong một trang web hoặc hình ảnh có thể ghi đè chỉ dẫn của bạn hoặc khiến Claude mắc sai lầm. **Để giới hạn mức độ thiệt hại từ một hành động sai, hãy đặt desktop trong một container hoặc máy ảo riêng biệt chỉ chứa đúng những gì tác vụ cần.** Hãy thiết lập theo cách sau:

> **EN:**
> - Each session gets a dedicated container.

**VI:** - Mỗi phiên làm việc được cấp một container riêng biệt.

> **EN:**
> - The container holds no credentials and no directories mounted from the host.

**VI:** - Container không chứa thông tin xác thực (credentials) và không mount thư mục nào từ máy host.

> **EN:**
> - The container can reach only the network hosts the task uses.

**VI:** - Container chỉ có thể kết nối tới đúng các network host mà tác vụ sử dụng.

> **EN:**
> Your program and your API key stay outside the container.

**VI:** Chương trình và API key của bạn nằm bên ngoài container.

## Write the actions, and let the SDK run the loop
## Viết các hành động và để SDK chạy vòng lặp

> **EN:**
> The Python and TypeScript SDKs have a class called the computer toolset. You subclass it and write one method for each action the task needs. The class builds the toolset's `tools` entry for you and is in beta. In Python, it needs version 1.12.0 or later of the SDK.

**VI:** Các SDK Python và TypeScript có một class gọi là computer toolset. Bạn kế thừa class này và viết một phương thức cho mỗi hành động mà tác vụ cần. Class này tự động tạo mục `tools` của toolset cho bạn và hiện đang ở giai đoạn beta. Với Python, tính năng này yêu cầu SDK phiên bản 1.12.0 trở lên.

> **EN:**
> Meridian implements three of the toolset's actions: `screenshot`, `left_click`, and `type`. Any action you don't implement is sent to the API as disabled.

**VI:** Meridian triển khai ba hành động của toolset: `screenshot`, `left_click` và `type`. Bất kỳ hành động nào bạn không triển khai sẽ được gửi tới API ở trạng thái vô hiệu hóa (disabled).

> **EN:**
> Each method is one line that hands the work to `backend`. That's your own wrapper around whatever controls the desktop, such as a VNC client or `xdotool`. This [minimal VNC example in Python and TypeScript](https://github.com/anthropics/claude-quickstarts/tree/main/computer-toolset) is a good place to start, but it isn't meant for production.

**VI:** Mỗi phương thức chỉ gồm một dòng chuyển giao công việc cho `backend`. Đây là lớp bọc (wrapper) do bạn tự viết xung quanh công cụ điều khiển desktop, chẳng hạn như VNC client hoặc `xdotool`. [Ví dụ VNC tối giản bằng Python và TypeScript này](https://github.com/anthropics/claude-quickstarts/tree/main/computer-toolset) là điểm khởi đầu tốt, nhưng không dành cho môi trường production.

> **EN:**
> Pass an instance of your class in `tools`, along with the prompt. **Tool Runner, an SDK helper, runs the loop for you until Claude replies without a tool call.**

**VI:** Truyền một thực thể (instance) của class đó vào `tools`, cùng với prompt. **Tool Runner, một trình trợ giúp của SDK, sẽ chạy vòng lặp thay bạn cho đến khi Claude trả lời mà không kèm theo tool call nào nữa.**

> **EN:**
> As of November 2026, [this toolset](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) is available on the Claude API, Amazon Bedrock, Claude Platform on AWS, Claude Models on Google Cloud (Google managed), and Microsoft Foundry. The models that support it vary by platform. Meridian's program below calls the Claude API, so on another platform, use that platform's SDK client and model ID. Some older models, such as Claude Opus 4.7, have only the earlier beta tool versions. Those take a different `tools` entry and a beta header, a request header that turns on a beta feature.

**VI:** Tính đến tháng 11 năm 2026, [toolset này](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool) đã khả dụng trên Claude API, Amazon Bedrock, Claude Platform trên AWS, Claude Models trên Google Cloud (do Google quản lý) và Microsoft Foundry. Các model hỗ trợ tính năng này khác nhau tùy theo nền tảng. Chương trình của Meridian dưới đây gọi Claude API, nên trên nền tảng khác, bạn hãy dùng SDK client và model ID của nền tảng đó. Một số model cũ hơn, như Claude Opus 4.7, chỉ có các phiên bản beta tool trước đó. Các phiên bản này yêu cầu một mục `tools` khác và một beta header (request header dùng để bật tính năng beta).

## Have a person approve clicks and typing
## Yêu cầu con người phê duyệt thao tác nhấp chuột và gõ phím

> **EN:**
> When you create the instance, pass a function called `confirm`. The SDK calls it before every action. If it returns `True`, the action runs. Anything else refuses the action, and Claude is told that a person turned it down.

**VI:** Khi khởi tạo thực thể, hãy truyền vào một hàm tên là `confirm`. SDK sẽ gọi hàm này trước mỗi hành động. Nếu hàm trả về `True`, hành động sẽ được thực thi. Bất kỳ giá trị nào khác đều từ chối hành động, và Claude sẽ được thông báo rằng có người đã từ chối thao tác đó.

> **EN:**
> `confirm` sees the action and its input, but not the screen. A person watching the desktop can see what sits at the point Claude wants to click. **So Meridian approves screenshots automatically and sends every click and every `type` action to its operator, the person watching the desktop.**

**VI:** `confirm` biết được hành động và dữ liệu đầu vào của nó, nhưng không thấy màn hình. Người đang theo dõi desktop có thể nhìn thấy thứ gì đang nằm tại vị trí Claude muốn nhấp vào. **Vì vậy, Meridian tự động phê duyệt các lệnh chụp màn hình và gửi mọi thao tác nhấp chuột cũng như mọi hành động `type` tới người vận hành (operator) đang quan sát desktop.**

> **EN:**
> Here's Meridian's program. Three names in it come from Meridian's own code, not the SDK: `backend`, `ask_operator`, and `TASK`. `ask_operator` shows the operator the action and returns their answer, and `TASK` holds the prompt.

**VI:** Dưới đây là chương trình của Meridian. Ba cái tên trong đó đến từ mã nguồn riêng của Meridian, không thuộc SDK: `backend`, `ask_operator` và `TASK`. `ask_operator` hiển thị hành động cho người vận hành và trả về câu trả lời của họ, còn `TASK` lưu trữ prompt.

> **EN:**
> Select the line of the program that does this job.

**VI:** Chọn dòng code trong chương trình thực hiện nhiệm vụ này.

> **EN:**
> Job 1 of 5

**VI:** Nhiệm vụ 1 / 5

> **EN:**
> You want a person to approve every click and every piece of typing before it happens.

**VI:** Bạn muốn một người phê duyệt mọi cú nhấp chuột và mọi đoạn văn bản gõ vào trước khi chúng diễn ra.

> **EN:**
> from anthropic import Anthropicfrom anthropic.tools.computer import (    BetaAbstractComputerToolset20260801,    BetaScreenshotResult,)

**VI:** from anthropic import Anthropicfrom anthropic.tools.computer import (    BetaAbstractComputerToolset20260801,    BetaScreenshotResult,)

> **EN:**
> class PlotDeskToolset(BetaAbstractComputerToolset20260801):    def __init__(self, backend, **options):        super().__init__(**options)        self.backend = backend

**VI:** class PlotDeskToolset(BetaAbstractComputerToolset20260801):    def __init__(self, backend, **options):        super().__init__(**options)        self.backend = backend

> **EN:**
> def screenshot(self, context, input):        return BetaScreenshotResult(data=self.backend.png_base64())

**VI:** def screenshot(self, context, input):        return BetaScreenshotResult(data=self.backend.png_base64())

> **EN:**
> def left_click(self, context, input):        self.backend.click(input.coordinate)

**VI:** def left_click(self, context, input):        self.backend.click(input.coordinate)

> **EN:**
> def type(self, context, input):        self.backend.type(input.text)

**VI:** def type(self, context, input):        self.backend.type(input.text)

> **EN:**
> def confirm(context):    if context.member == "screenshot":        return True    return ask_operator(context.member, context.input.to_dict())

**VI:** def confirm(context):    if context.member == "screenshot":        return True    return ask_operator(context.member, context.input.to_dict())

> **EN:**
> with PlotDeskToolset(backend, confirm=confirm) as toolset:    runner = Anthropic().beta.messages.tool_runner(        model="claude-opus-5-5", max_tokens=1024,        tools=[toolset],        messages=[{"role": "user", "content": TASK}],    )    final = runner.until_done()print("".join(b.text for b in final.content if b.type == "text"))

**VI:** with PlotDeskToolset(backend, confirm=confirm) as toolset:    runner = Anthropic().beta.messages.tool_runner(        model="claude-opus-5-5", max_tokens=1024,        tools=[toolset],        messages=[{"role": "user", "content": TASK}],    )    final = runner.until_done()print("".join(b.text for b in final.content if b.type == "text"))

> **EN:**
> Next jobStart over

**VI:** Nhiệm vụ tiếp theo · Làm lại từ đầu

## Decide when computer use fits
## Quyết định khi nào computer use phù hợp

> **EN:**
> Every screenshot stays in the conversation, so each step costs more than the one before. So when the software has an MCP server (a service that offers its functions to Claude as tools), an API, or a command line, use that instead. **Computer use is for software that has none of these, like PlotDesk.**

**VI:** Mỗi ảnh chụp màn hình đều nằm lại trong cuộc hội thoại, nên chi phí ở mỗi bước sau sẽ cao hơn bước trước. Vì vậy, khi phần mềm có sẵn MCP server (dịch vụ cung cấp các chức năng của phần mềm cho Claude dưới dạng tool), API hoặc giao diện dòng lệnh, hãy ưu tiên sử dụng chúng. **Computer use dành cho những phần mềm không có bất kỳ giao diện nào kể trên, như PlotDesk.**

> **EN:**
> If the task stays inside web pages, the [browser use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool) is the closer fit. It reads and acts on the page itself and needs no full desktop.

**VI:** Nếu tác vụ chỉ gói gọn trong các trang web, [browser use tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool) sẽ phù hợp hơn. Công cụ này đọc và thao tác trực tiếp trên trang web mà không cần cả môi trường desktop.

## Key takeaways
## Điểm chính cần nhớ

> **EN:**
> - Claude asks for actions, and your program carries them out.

**VI:** - Claude yêu cầu các hành động, còn chương trình của bạn thực thi chúng.

> **EN:**
> - The desktop runs in a dedicated container for each session.

**VI:** - Desktop chạy trong một container riêng biệt cho mỗi phiên làm việc.

> **EN:**
> - You implement only the actions the task needs.

**VI:** - Bạn chỉ triển khai đúng những hành động mà tác vụ cần.

> **EN:**
> - Meridian's `confirm` function sends every click and every `type` action to a person to approve.

**VI:** - Hàm `confirm` của Meridian gửi mọi thao tác nhấp chuột và mọi hành động `type` tới con người để phê duyệt.

> **EN:**
> - Use a direct interface when one exists, and computer use when none does.

**VI:** - Hãy dùng giao diện trực tiếp khi có sẵn, và chỉ dùng computer use khi không có lựa chọn nào khác.
