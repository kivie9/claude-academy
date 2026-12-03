# 9.8 — How Computer Use works
**Tiêu đề (VI):** Cách hoạt động của Computer Use
- **Khóa học:** Claude with Amazon Bedrock · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276805
- **Bản tiếng Anh nguyên gốc:** [`08-how-computer-use-works.en.md`](./08-how-computer-use-works.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Computer use in Claude works exactly like regular tool use - it's built on the same foundation you're already familiar with. The key difference is that instead of calling a weather API or database function, Claude is making requests to control a computer interface.

**VI:** Computer use trong Claude hoạt động hoàn toàn giống với tool use thông thường — nó được xây dựng trên cùng nền tảng mà bạn đã quen thuộc. Điểm khác biệt cốt lõi là thay vì gọi một API thời tiết hay hàm truy vấn cơ sở dữ liệu, Claude sẽ gửi các yêu cầu để điều khiển giao diện máy tính.

## Tool Use Refresher
## Ôn lại về Tool Use

> **EN:**
> Before diving into computer use, let's quickly review how standard tool use works. When you want Claude to use a tool, you send a request that includes both a user message and a tool schema. The tool schema describes the additional functionality you want to expose to Claude.

**VI:** Trước khi đi sâu vào computer use, hãy cùng ôn nhanh cách hoạt động của tool use tiêu chuẩn. Khi bạn muốn Claude sử dụng một tool, bạn gửi một yêu cầu bao gồm cả tin nhắn của người dùng lẫn một tool schema. Tool schema này mô tả chức năng bổ sung mà bạn muốn cung cấp cho Claude.

> **EN:**
> Here's the typical flow:

**VI:** Dưới đây là luồng xử lý điển hình:

> **EN:**
> - You send Claude a question along with available tool schemas

**VI:** - Bạn gửi cho Claude một câu hỏi kèm theo các tool schema hiện có

> **EN:**
> - Claude analyzes the request and decides it needs to use a tool

**VI:** - Claude phân tích yêu cầu và quyết định rằng nó cần sử dụng một tool

> **EN:**
> - Claude responds with a tool use request containing the tool name and required inputs

**VI:** - Claude phản hồi bằng một yêu cầu tool use chứa tên tool và các đầu vào cần thiết

> **EN:**
> - Your server executes the tool function and returns the result

**VI:** - Server của bạn thực thi hàm của tool đó và trả về kết quả

> **EN:**
> - You send the tool result back to Claude

**VI:** - Bạn gửi lại kết quả của tool cho Claude

> **EN:**
> For example, if you ask about weather in San Francisco, Claude might call a `get_weather` function with the location parameter, your server fetches the weather data, and you return the result to Claude.

**VI:** Ví dụ: nếu bạn hỏi về thời tiết ở San Francisco, Claude có thể gọi hàm `get_weather` với tham số vị trí, server của bạn lấy dữ liệu thời tiết, rồi bạn trả kết quả đó về cho Claude.

## Computer Use: Same Flow, Different Tool
## Computer Use: Cùng một luồng, khác biệt ở Tool

> **EN:**
> Computer use follows this exact same pattern. The difference is in what the "tool" actually does - instead of fetching weather data, it simulates computer interactions like mouse clicks and keyboard input.

**VI:** Computer use tuân theo đúng khuôn mẫu này. Điểm khác biệt nằm ở việc "tool" thực sự làm gì — thay vì lấy dữ liệu thời tiết, nó mô phỏng các thao tác trên máy tính như nhấp chuột và nhập từ bàn phím.

> **EN:**
> When you enable computer use, you send Claude a special tool schema that gets automatically expanded behind the scenes. What starts as a simple schema on your end becomes a comprehensive interface that tells Claude it can perform actions like:

**VI:** Khi bạn bật computer use, bạn gửi cho Claude một tool schema đặc biệt và schema này sẽ tự động được mở rộng ở phía sau. Thứ bắt đầu chỉ là một schema đơn giản ở phía bạn sẽ trở thành một giao diện toàn diện cho Claude biết nó có thể thực hiện các hành động như:

> **EN:**
> - Mouse movements and clicks

**VI:** - Di chuyển và nhấp chuột

> **EN:**
> - Keyboard input and key combinations

**VI:** - Nhập liệu bàn phím và các tổ hợp phím

> **EN:**
> - Taking screenshots

**VI:** - Chụp ảnh màn hình

> **EN:**
> - Scrolling and other interface interactions

**VI:** - Cuộn trang và các tương tác giao diện khác

> **EN:**
> The tool schema you send is minimal, but it automatically converts into a detailed specification that includes all the computer interaction capabilities Claude needs.

**VI:** Tool schema bạn gửi đi rất tối giản, nhưng nó tự động chuyển đổi thành một đặc tả chi tiết bao gồm đầy đủ các khả năng tương tác máy tính mà Claude cần.

## The Technical Implementation
## Triển khai kỹ thuật

> **EN:**
> To make computer use work, you need a computing environment that can programmatically execute the actions Claude requests. The reference implementation uses a Docker container running Firefox, along with code that can simulate keypresses and mouse movements.

**VI:** Để computer use hoạt động, bạn cần một môi trường máy tính có thể thực thi theo chương trình các hành động mà Claude yêu cầu. Bản triển khai tham chiếu (reference implementation) sử dụng một Docker container chạy Firefox, cùng với mã nguồn có khả năng mô phỏng thao tác nhấn phím và di chuyển chuột.

> **EN:**
> When Claude decides to interact with the computer, it sends a tool use request just like any other tool. Your server receives this request and executes the corresponding action in the containerized environment - whether that's clicking a button, typing text, or taking a screenshot.

**VI:** Khi Claude quyết định tương tác với máy tính, nó sẽ gửi một yêu cầu tool use giống hệt như bất kỳ tool nào khác. Server của bạn nhận yêu cầu này và thực thi hành động tương ứng trong môi trường container — dù đó là nhấp vào một nút, gõ văn bản hay chụp ảnh màn hình.

> **EN:**
> The important thing to understand is that Claude isn't directly controlling a computer. It's making tool requests, and your infrastructure translates those requests into actual computer interactions.

**VI:** Điều quan trọng cần hiểu là Claude không trực tiếp điều khiển máy tính. Nó chỉ gửi các yêu cầu tool, còn hạ tầng của bạn sẽ chuyển những yêu cầu đó thành các tương tác máy tính thực tế.

## Getting Started
## Bắt đầu sử dụng

> **EN:**
> You don't need to build this infrastructure from scratch. Anthropic provides a reference implementation that handles all the complex parts for you.

**VI:** Bạn không cần phải tự xây dựng hạ tầng này từ đầu. Anthropic đã cung cấp sẵn một bản triển khai tham chiếu xử lý toàn bộ các phần phức tạp giúp bạn.

> **EN:**
> To set up computer use, you need:

**VI:** Để thiết lập computer use, bạn cần:

> **EN:**
> - A Docker runtime installed on your system

**VI:** - Một Docker runtime đã được cài đặt trên hệ thống

> **EN:**
> - An AWS profile configured locally (usually "default")

**VI:** - Một AWS profile được cấu hình cục bộ (thường là "default")

> **EN:**
> - The reference implementation from the Anthropic quickstarts repository

**VI:** - Bản triển khai tham chiếu từ repository quickstarts của Anthropic

> **EN:**
> Once you have these prerequisites, you can start the Docker container with a single command. This gives you access to the same interface shown in the demonstrations - a chat interface on the left where you can talk to Claude, and a browser environment on the right where Claude can interact with web pages and applications.

**VI:** Khi đã có đủ các điều kiện tiên quyết này, bạn có thể khởi chạy Docker container chỉ với một câu lệnh. Việc này cấp cho bạn quyền truy cập vào cùng giao diện đã thấy trong phần minh họa — một giao diện chat ở bên trái để trò chuyện với Claude, và một môi trường trình duyệt ở bên phải nơi Claude có thể tương tác với các trang web và ứng dụng.

> **EN:**
> The setup process is straightforward, and the full setup guide is available in the Anthropic quickstarts repository on GitHub. This reference implementation provides everything you need to start experimenting with Claude's computer use capabilities in a safe, contained environment.

**VI:** Quá trình thiết lập rất đơn giản, và hướng dẫn cài đặt đầy đủ có sẵn trong repository quickstarts của Anthropic trên GitHub. Bản triển khai tham chiếu này cung cấp mọi thứ bạn cần để bắt đầu thử nghiệm các khả năng computer use của Claude trong một môi trường an toàn, được cô lập.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we have seen a demonstration of computer use, let's get a better understanding of how computer use actually works behind the scenes. To help you understand computer use, we're going to first get a quick reminder on how tool use works with Claude. So whenever we want to use a tool, we will make a request off to Claude including a user message and some tool schema. This tool schema describes some additional functionality that we want to expose to Cl aude. So in this example, I might send across a tool schema of something like get weather that would presumably allow Claude to affect some weather in a particular location like maybe San Francisco. Claude is going to take a look at the user's message and realize that it can't really answer the question by itself, so it's going to decide to use that get weather tool. To use the tool , Claude will respond with a tool use part. So this will have a tool use ID, a name, and some input that it wants to feed into the tool. In this case, it would probably be a location of San Francisco. Then our server is going to have some amount of code written by you and me that will receive that location and then return the current weather at that spot. We're then going to take that result and send it back

**VI [00:00]:** Sau khi đã xem phần minh họa về computer use, giờ hãy cùng tìm hiểu sâu hơn cách computer use thực sự hoạt động ở phía sau. Để giúp bạn hiểu rõ computer use, trước tiên chúng ta sẽ nhắc lại nhanh cách tool use hoạt động với Claude. Bất cứ khi nào muốn dùng một tool, chúng ta sẽ gửi một yêu cầu tới Claude bao gồm tin nhắn của người dùng và một tool schema nào đó. Tool schema này mô tả một số chức năng bổ sung mà chúng ta muốn cung cấp cho Claude. Vì vậy trong ví dụ này, tôi có thể gửi qua một tool schema kiểu như get weather, cho phép Claude lấy thông tin thời tiết tại một địa điểm cụ thể, chẳng hạn như San Francisco. Claude sẽ xem xét tin nhắn của người dùng và nhận ra nó không thể tự trả lời câu hỏi này, nên nó quyết định sử dụng tool get weather đó. Để dùng tool, Claude sẽ phản hồi bằng một phần tool use. Phần này sẽ có tool use ID, tên tool và một số đầu vào mà nó muốn truyền vào tool. Trong trường hợp này, đầu vào có thể là địa điểm San Francisco. Sau đó, server của chúng ta sẽ có sẵn đoạn code do chính chúng ta viết để nhận địa điểm đó và trả về thời tiết hiện tại ở nơi đó. Tiếp theo, chúng ta lấy kết quả đó và gửi lại

> **EN [01:02]:** to Claude inside of a tool result part. So we can summarize this entire process in a diagram like this. We initially send Claude some kind of question and a list of tools. Claude decides to use a tool. We run some code or do something on Claude's behalf and then send the result back to Claude. It turns out that computer use follows the exact same flow because computer use itself is actually implemented with this exact same tool system. So here's how computer use actually works. We send a request off to Claude that includes a very special tool schema. The schema we send is very small. It's exactly what you see on the left hand side and it doesn't match the typical structure of a tool schema. Behind the scenes, this schema will be expanded into a much, much larger structure like the one you see on the right. And this larger structure is what actually gets fed into Claude. This large schema tells Claude that it can call an action function. And that the action function takes arguments like mouse move, left click, screenshot, and more. Claude might then decide to make use of that tool in some way. So it will send a tool use part back to us. Remember what we

**VI [01:02]:** cho Claude bên trong một phần tool result. Vậy nên chúng ta có thể tóm tắt toàn bộ quy trình này qua một sơ đồ như thế này. Ban đầu chúng ta gửi cho Claude một câu hỏi cùng danh sách các tool. Claude quyết định sử dụng một tool. Chúng ta chạy một đoạn code hoặc thực hiện một tác vụ thay mặt cho Claude rồi gửi kết quả lại cho Claude. Hóa ra computer use cũng tuân theo chính xác luồng xử lý đó vì bản thân computer use thực chất được xây dựng trên cùng hệ thống tool này. Vậy cách computer use thực sự hoạt động là như sau. Chúng ta gửi một yêu cầu tới Claude kèm theo một tool schema rất đặc biệt. Schema chúng ta gửi đi rất nhỏ. Nó chính xác là những gì bạn thấy ở phía bên trái và không giống cấu trúc thông thường của một tool schema. Ở phía sau, schema này sẽ được mở rộng thành một cấu trúc lớn hơn rất nhiều như những gì bạn thấy ở bên phải. Và cấu trúc lớn hơn này mới là thứ thực sự được đưa vào Claude. Schema lớn này cho Claude biết nó có thể gọi một hàm action. Và hàm action đó nhận các đối số như di chuyển chuột, nhấp chuột trái, chụp ảnh màn hình, v.v. Sau đó Claude có thể quyết định sử dụng tool đó theo một cách nào đó. Vì vậy nó sẽ gửi lại cho chúng ta một phần tool use. Hãy nhớ lại những gì chúng ta

> **EN [02:05]:** saw a moment ago with the get weather function. Whenever Claude decides to use a tool, it is up to us, the developers, to actually fulfill Claude's tool use request in some way. So to simulate a computing environment for Claude, we can set up a Docker container running some program that can programmatically execute key presses and mouse movements. Once we execute the requested key press or mouse movement, we then send a response back to Claude. So to summarize, this is exactly what's going on behind the scenes with computer use. Claude isn't actually directly manipulating a computer. Instead, computer use is implemented using the tool system, and it is up to us to provide the actual computing environment. The last thing I'd like to do is tell you how you can get started with computer use on your own. Luckily, you do not have to create that Docker container from scratch on your own. Anthropic has already implemented a reference implementation. This is a Docker container that already contains code to receive tool request from Cl aude and execute programmatic mouse movements and key presses inside of the container. I've provided a link to the reference implementation on the left hand side. Setting up this implementation

**VI [02:05]:** đã thấy lúc nãy với hàm get weather. Bất cứ khi nào Claude quyết định dùng một tool, trách nhiệm của chúng ta — những lập trình viên — là thực hiện yêu cầu tool use đó của Claude theo một cách nào đó. Vì vậy, để mô phỏng một môi trường máy tính cho Claude, chúng ta có thể thiết lập một Docker container chạy một chương trình có khả năng thực thi theo lập trình các thao tác nhấn phím và di chuyển chuột. Sau khi thực thi thao tác nhấn phím hoặc di chuyển chuột được yêu cầu, chúng ta gửi phản hồi lại cho Claude. Tóm lại, đây chính xác là những gì đang diễn ra ở phía sau với computer use. Claude không thực sự trực tiếp điều khiển một máy tính. Thay vào đó, computer use được triển khai thông qua hệ thống tool, và việc cung cấp môi trường máy tính thực tế là phần việc của chúng ta. Điều cuối cùng tôi muốn chia sẻ là cách bạn có thể tự bắt đầu với computer use. May mắn là bạn không phải tự tay tạo Docker container đó từ đầu. Anthropic đã xây dựng sẵn một bản triển khai tham chiếu. Đây là một Docker container đã chứa sẵn mã nguồn để nhận yêu cầu tool từ Claude và thực thi các thao tác di chuyển chuột cũng như nhấn phím theo lập trình bên trong container. Tôi đã cung cấp liên kết đến bản triển khai tham chiếu ở phía bên trái. Việc thiết lập bản triển khai này

> **EN [03:09]:** is really easy. All you need to do is get a Docker implementation. You might already have one installed. You then also need a local AWS profile. And once you have both of those, you'll execute a simple Docker command. And that's going to give you access to the same interface I showed you just a moment ago. You can then chat directly with Claude on the left hand side of the screen and test out Claude's computer use functionality.

**VI [03:09]:** thực sự rất dễ dàng. Tất cả những gì bạn cần là cài đặt Docker trên máy. Có thể bạn đã cài sẵn rồi. Sau đó bạn cũng cần một AWS profile cục bộ. Và khi đã có cả hai thứ đó, bạn chỉ cần chạy một câu lệnh Docker đơn giản. Thao tác đó sẽ cho phép bạn truy cập vào đúng giao diện tôi vừa cho bạn xem lúc nãy. Sau đó bạn có thể chat trực tiếp với Claude ở phía bên trái màn hình và thử nghiệm chức năng computer use của Claude.
