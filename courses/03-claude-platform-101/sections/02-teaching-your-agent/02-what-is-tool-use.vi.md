# 2.2 — Tool use là gì?

- **Khóa học:** Claude Platform 101 · **Chương 2:** Dạy Agent của bạn
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486255
- **Bản tiếng Anh gốc:** [`02-what-is-tool-use.en.md`](./02-what-is-tool-use.en.md)

---

### Tool use là gì?

Các quy trình làm việc hiện tại của bạn phụ thuộc vào rất nhiều công nghệ khác nhau — phần mềm quản lý dự án, cơ sở dữ liệu, tệp tin. Claude không thể tự mình kiểm tra trực tiếp những thứ này. Thay vào đó, nó dựa vào các **tool** (công cụ), giúp Claude truy cập dữ liệu và thực hiện hành động bên ngoài.

## Tool là gì

Nói một cách đơn giản, tool là một **hàm do bạn định nghĩa và cung cấp cho Claude**. Bạn mô tả chức năng của hàm cùng các tham số đầu vào mà nó nhận, còn Claude sẽ quyết định khi nào cần gọi hàm đó.

Đây là điểm cốt lõi bạn cần nắm vững: **Claude không thực thi tool — mã nguồn của bạn mới là bên thực thi**. Luồng xử lý diễn ra như sau:

- **Claude yêu cầu** một tool call.

- **Mã nguồn của bạn thực thi** hàm đó.

- **Kết quả được trả lại cho Claude**, và quá trình tiếp tục.

## Cách định nghĩa tool

Các tool là những **JSON schema** gồm ba phần: **name** (tên), **description** (mô tả), và **input schema** (lược đồ đầu vào). Bạn truyền chúng cho Claude trong phần thân request dưới dạng một mảng `tools`.

Phần **mô tả** chính là thứ Claude đọc để quyết định có gọi tool hay không. Nếu bạn viết mô tả mơ hồ, chất lượng tool use sẽ kém. Đây là nguyên nhân hàng đầu khiến các agent xử lý sai lệch hoặc bỏ sót những tool sẵn có. Hãy viết thật cụ thể.

Dưới đây là cấu trúc của một định nghĩa tool:

```
{
  "name": "lookup_building_code",
  "description": "Look up a specific building code section by its identifier. Returns the full text of that code section.",
  "input_schema": {
    "type": "object",
    "properties": {
      "section": {
        "type": "string",
        "description": "The building code section to look up"
      }
    },
    "required": ["section"]
  }
}
```

Vậy điều gì sẽ xảy ra khi chúng ta sử dụng định nghĩa này? Giả sử ta gửi cho agent một báo cáo tuân thủ. Ở lượt đầu tiên, Claude trả về **`stop_reason: "tool_use"`** — đó chính là tín hiệu để ta xử lý. Phản hồi này trông như sau:

![An API response with stop_reason set to tool_use, containing a tool_use content block that names the tool and the input Claude wants to call it with](https://academy.claude.com/assets/media/37e6ac925fbe21b0be0d4052be6e53bfce08c719cb9cedd1eefff5c050998cc5.png)

Vòng lặp của chúng ta sẽ gọi `lookup_building_code` với tham số mà Claude yêu cầu, sau đó gửi ngược kết quả về dưới dạng một **tool result** — tức một user message chứa block `tool_result` gắn với id của tool call đó:

![A user message containing a tool_result block with the tool_use_id and the looked-up building code text as its content](https://academy.claude.com/assets/media/dab8a25e6e7add6d2508c64528216563a66b6064c2c74d0334639e7bb6b85e1e.png)

Và Claude tiếp tục xử lý. Từ đó, chúng ta có thể tiếp tục gọi tool và trả kết quả về cho Claude cho đến khi nó thu thập đủ thông tin cần thiết.

## Nhiều tool: để Claude tự lựa chọn

Một tool đã rất hữu ích, nhưng điều thú vị hơn là cung cấp cho Claude **nhiều tool** và xem nó chọn dùng tool nào, theo thứ tự ra sao.

Hãy hình dung kịch bản sau: bạn đang chuẩn bị hành lý cho chuyến đi ba ngày tới Denver và muốn biết cả thời tiết hôm nay lẫn dự báo cho vài ngày tới. Vì vậy, chúng ta khai báo hai tool thay vì một:

```
const tools = [
  {
    name: "get_weather",
    description: "Get today's current weather for a city.",
    input_schema: {
      type: "object",
      properties: {
        city: { type: "string", description: "The city to check" }
      },
      required: ["city"]
    }
  },
  {
    name: "get_forecast",
    description: "Get the weather forecast for the next few days for a city.",
    input_schema: {
      type: "object",
      properties: {
        city: { type: "string", description: "The city to check" }
      },
      required: ["city"]
    }
  }
];
```

Vòng lặp vẫn giống hệt các agent loop chúng ta đã thấy trước đó. Điểm mới duy nhất là hàm `runTool` thực hiện **điều phối theo tên tool** bằng câu lệnh switch — đây chính là đoạn mã nơi logic thực tế của bạn được chạy:

```
function runTool(name, input) {
  switch (name) {
    case "get_weather":
      return getWeather(input.city);
    case "get_forecast":
      return getForecast(input.city);
  }
}

while (true) {
  const response = await client.messages.create({
    model: "claude-sonnet-5",
    max_tokens: 1024,
    messages,
    tools,
  });

  if (response.stop_reason !== "tool_use") {
    // Claude is done — this is the final answer
    break;
  }

  messages.push({ role: "assistant", content: response.content });

  const toolResults = response.content
    .filter((block) => block.type === "tool_use")
    .map((block) => ({
      type: "tool_result",
      tool_use_id: block.id,
      content: runTool(block.name, block.input),
    }));

  messages.push({ role: "user", content: toolResults });
}
```

Toàn bộ mô hình chỉ có vậy. Muốn thêm tool thứ ba? Chỉ cần thêm nó vào mảng, bổ sung một nhánh case vào switch là xong.

Khi chạy đoạn mã này, bạn sẽ thấy Claude gọi `get_weather` rồi sau đó gọi `get_forecast` — đôi khi trong cùng một lượt, đôi khi lần lượt từng cái. Sau đó nó trả lời: hãy mang theo áo nhiều lớp, hôm nay có tuyết rơi nhẹ và trời sẽ ấm dần trong tuần.

Giờ hãy để ý *cách* Claude lựa chọn. Nó đọc phần mô tả, đối chiếu prompt của bạn với "thời tiết hôm nay" và "vài ngày tới", rồi chọn đúng tool cho từng nhu cầu. Đó là lý do phần mô tả tool thực sự quan trọng.

## Tool runner: lược bỏ mã lặp (boilerplate)

Có lẽ bạn đã nhận ra hai vấn đề bất cập ở đoạn mã chúng ta vừa viết:

- Quá **nhiều mã nguồn** chỉ cho hai thao tác tra cứu đơn giản.

- Trong một codebase thực tế, bạn sẽ không muốn **viết tay JSON schema** cho từng hàm mình có. Việc đó chẳng khác nào viết lại code hai lần.

Đó là lúc **tool runner** phát huy tác dụng. Tính năng này được phát hành ở bản beta trong các Claude SDK: TypeScript, Python, Ruby, C#, Go, Java và PHP. Bạn chỉ cần định nghĩa mỗi tool một lần, và runner sẽ tự động xử lý toàn bộ vòng lặp tool use / tool result ở bên trong.

Trong TypeScript, hàm hỗ trợ được khuyến nghị của runner là `betaZodTool()`, cho phép mô tả mỗi tool bằng một schema ngắn gọn viết bằng Zod — thư viện TypeScript dùng để khai báo và kiểm tra cấu trúc dữ liệu. Hàm này yêu cầu Zod phiên bản 3.25.0 trở lên (bản cài đặt mới sẽ tự động đáp ứng):

```
npm install zod
```

Mã nguồn của bạn thu gọn lại chỉ còn: mô tả tool, gửi prompt, chờ kết quả. Dưới đây là cùng ví dụ tra cứu thời tiết hai tool nhưng được triển khai qua tool runner:

```
import { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";

// Wrap the same two lookups we ran by hand, each with a short Zod schema
const weatherTool = betaZodTool({
  name: "get_weather",
  description: "Get today's current weather for a city.",
  inputSchema: z.object({
    city: z.string().describe("The city to check"),
  }),
  run: async ({ city }) => getWeather(city),
});

const forecastTool = betaZodTool({
  name: "get_forecast",
  description: "Get the weather forecast for the next few days for a city.",
  inputSchema: z.object({
    city: z.string().describe("The city to check"),
  }),
  run: async ({ city }) => getForecast(city),
});

const runner = client.beta.messages.toolRunner({
  model: "claude-sonnet-5",
  max_tokens: 1024,
  messages: [
    {
      role: "user",
      content:
        "I'm packing for a three-day trip to Denver. What's the weather today and over the next few days?",
    },
  ],
  tools: [weatherTool, forecastTool],
});

// Await the runner to get the final message after all the tool ping-pong has settled
const finalMessage = await runner;
```

Cùng một kịch bản, nhưng lượng mã chỉ còn một phần nhỏ:

- **Không cần vòng lặp while**, không cần câu lệnh switch kiểm tra stop reason, không cần tự tay đẩy tool result ngược lại vào danh sách message — runner lo liệu toàn bộ phần đó.

- **Không cần viết tay JSON schema**, chỉ cần một Zod schema ngắn cho mỗi tool, đồng thời giúp kiểm tra luôn dữ liệu đầu vào do Claude gửi lên.

- Mỗi hàm `run` bọc lại chính thao tác tra cứu mà lúc nãy chúng ta đã viết thủ công.

- Việc await runner sẽ trả về assistant message cuối cùng sau khi mọi bước đã hoàn tất.

Chạy thử và bạn sẽ nhận được câu trả lời tương tự.

## Tool thực tế bọc quanh mã nguồn sẵn có của bạn

Trong thực tế, các tool của bạn sẽ không trả về dữ liệu thời tiết gán cứng. Thay vào đó, chúng sẽ bọc quanh **những hàm thực sự đang có sẵn trong ứng dụng của bạn**.

Hãy lấy ví dụ một agent rà soát tuân thủ: các tool của nó là những lớp bọc mỏng quanh hai hàm `lookup_building_code` và `search_building_code` vốn đã tồn tại trong codebase. Với tool runner, bạn bọc từng hàm đó trong một định nghĩa tool ngắn kèm Zod schema riêng, và agent sẽ trích dẫn cụ thể từng điều khoản quy chuẩn trong mọi phát hiện mà nó viết ra:

![A compliance review app showing a structural report alongside agent findings, each flagged item citing the specific building code section it checked](https://academy.claude.com/assets/media/4f12647940dbd1f6b762f36afcbfe0a134aece88896ff9f2e97f2c35b8008e94.png)

## Tóm tắt

- **Tool giúp Claude kết nối với hệ thống của bạn.** Một tool là một hàm bạn định nghĩa và cung cấp; Claude quyết định khi nào gọi nó, còn mã nguồn của bạn thực thi nó.

- Tool là các JSON schema gồm **name** (tên), **description** (mô tả) và **input schema** (lược đồ đầu vào), được truyền trong request dưới dạng mảng `tools`.

- **Viết mô tả thật cụ thể.** Mô tả mơ hồ là nguyên nhân số một khiến agent xử lý sai.

- `stop_reason: "tool_use"` là tín hiệu để bạn chạy tool và gửi kết quả ngược về dưới dạng một tool result.

- Khi có nhiều tool, hãy điều phối theo tên tool. Thêm một tool mới đồng nghĩa với việc thêm phần tử vào mảng và thêm một nhánh case.

- **Tool runner** của SDK (hiện có bản beta trên các Claude SDK) xử lý toàn bộ vòng lặp, và trong TypeScript mỗi tool chỉ là một định nghĩa ngắn đi kèm Zod schema. Hoặc bạn cũng có thể tự mình chạy vòng lặp.

- Bạn có thể tự thực thi hoặc ủy quyền vòng lặp. Ở đầu bên kia của phổ lựa chọn đó, **managed agents** (các agent được quản lý) ủy quyền toàn bộ việc vận hành agent cho Anthropic.
