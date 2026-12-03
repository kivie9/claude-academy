# 2.2 — What is tool use?
**Tiêu đề (VI):** Tool use là gì?
- **Khóa học:** Claude Platform 101 · **Chương 2:** Teaching your Agent
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-platform-101/486255
- **Bản tiếng Anh nguyên gốc:** [`02-what-is-tool-use.en.md`](./02-what-is-tool-use.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

### What is tool use?
### Tool use là gì?

> **EN:**
> Your existing workflows rely on a lot of different technologies — project
> management software, databases, files. Claude can't just check these things
> itself. Instead, it relies on **tools**, which give Claude access to
> external data and actions.

**VI:** Các quy trình làm việc hiện tại của bạn phụ thuộc vào rất nhiều công nghệ khác nhau — phần mềm quản lý dự án, cơ sở dữ liệu, tệp tin. Claude không thể tự mình kiểm tra trực tiếp những thứ này. Thay vào đó, nó dựa vào các **tool** (công cụ), giúp Claude truy cập dữ liệu và thực hiện hành động bên ngoài.

## What a tool is
## Tool là gì

> **EN:**
> Simply put, a tool is a **function you define and expose to Claude**. You describe what it does and what inputs it takes, and Claude decides when to call it.

**VI:** Nói một cách đơn giản, tool là một **hàm do bạn định nghĩa và cung cấp cho Claude**. Bạn mô tả chức năng của hàm cùng các tham số đầu vào mà nó nhận, còn Claude sẽ quyết định khi nào cần gọi hàm đó.

> **EN:**
> Here's the key thing to internalize: **Claude doesn't execute the tool — your code does**. The flow looks like this:

**VI:** Đây là điểm cốt lõi bạn cần nắm vững: **Claude không thực thi tool — mã nguồn của bạn mới là bên thực thi**. Luồng xử lý diễn ra như sau:

> **EN:**
> - **Claude requests** a tool call.

**VI:** - **Claude yêu cầu** một tool call.

> **EN:**
> - **Your code executes** the function.

**VI:** - **Mã nguồn của bạn thực thi** hàm đó.

> **EN:**
> - **The result goes back to Claude**, and it keeps going.

**VI:** - **Kết quả được trả lại cho Claude**, và quá trình tiếp tục.

## How tools are defined
## Cách định nghĩa tool

> **EN:**
> Tools are **JSON schemas** with three parts: a **name**, a **description**, and an **input schema**. You pass them to Claude in the request body as a `tools` array.

**VI:** Các tool là những **JSON schema** gồm ba phần: **name** (tên), **description** (mô tả), và **input schema** (lược đồ đầu vào). Bạn truyền chúng cho Claude trong phần thân request dưới dạng một mảng `tools`.

> **EN:**
> The **description** is what Claude reads to decide whether to call the tool. If you write a vague description, you get bad tool use. This is the number one reason agents misfire or don't grab the tools that are available to them. Be specific.

**VI:** Phần **mô tả** chính là thứ Claude đọc để quyết định có gọi tool hay không. Nếu bạn viết mô tả mơ hồ, chất lượng tool use sẽ kém. Đây là nguyên nhân hàng đầu khiến các agent xử lý sai lệch hoặc bỏ sót những tool sẵn có. Hãy viết thật cụ thể.

> **EN:**
> Here's what a tool definition looks like:

**VI:** Dưới đây là cấu trúc của một định nghĩa tool:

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

> **EN:**
> So what happens when we use this? Say we send an agent a compliance report. On the first turn, Claude comes back with **`stop_reason: "tool_use"`** — that's our signal. Here's what that response looks like:

**VI:** Vậy điều gì sẽ xảy ra khi chúng ta sử dụng định nghĩa này? Giả sử ta gửi cho agent một báo cáo tuân thủ. Ở lượt đầu tiên, Claude trả về **`stop_reason: "tool_use"`** — đó chính là tín hiệu để ta xử lý. Phản hồi này trông như sau:

![An API response with stop_reason set to tool_use, containing a tool_use content block that names the tool and the input Claude wants to call it with](https://academy.claude.com/assets/media/37e6ac925fbe21b0be0d4052be6e53bfce08c719cb9cedd1eefff5c050998cc5.png)

> **EN:**
> Our loop calls `lookup_building_code` with the parameter Claude requested, then feeds the result back as a **tool result** — a user message containing a `tool_result` block tied to the tool call's id:

**VI:** Vòng lặp của chúng ta sẽ gọi `lookup_building_code` với tham số mà Claude yêu cầu, sau đó gửi ngược kết quả về dưới dạng một **tool result** — tức một user message chứa block `tool_result` gắn với id của tool call đó:

![A user message containing a tool_result block with the tool_use_id and the looked-up building code text as its content](https://academy.claude.com/assets/media/dab8a25e6e7add6d2508c64528216563a66b6064c2c74d0334639e7bb6b85e1e.png)

> **EN:**
> And Claude keeps going. At that point, we can keep calling tools and returning results to Claude until it has what it needs.

**VI:** Và Claude tiếp tục xử lý. Từ đó, chúng ta có thể tiếp tục gọi tool và trả kết quả về cho Claude cho đến khi nó thu thập đủ thông tin cần thiết.

## Multiple tools: letting Claude pick
## Nhiều tool: để Claude tự lựa chọn

> **EN:**
> One tool is useful, but the interesting part is giving Claude **multiple tools** and watching it pick which one to use, in what order.

**VI:** Một tool đã rất hữu ích, nhưng điều thú vị hơn là cung cấp cho Claude **nhiều tool** và xem nó chọn dùng tool nào, theo thứ tự ra sao.

> **EN:**
> Picture this scenario: you're packing for a three-day trip to Denver, and you want both today's weather and the forecast for the next few days. So we declare two tools instead of one:

**VI:** Hãy hình dung kịch bản sau: bạn đang chuẩn bị hành lý cho chuyến đi ba ngày tới Denver và muốn biết cả thời tiết hôm nay lẫn dự báo cho vài ngày tới. Vì vậy, chúng ta khai báo hai tool thay vì một:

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

> **EN:**
> The loop is identical to the agent loops we've already seen. The only new piece is a `runTool` function that **dispatches on the tool name** with a switch statement — this block of code is just where your code actually runs:

**VI:** Vòng lặp vẫn giống hệt các agent loop chúng ta đã thấy trước đó. Điểm mới duy nhất là hàm `runTool` thực hiện **điều phối theo tên tool** bằng câu lệnh switch — đây chính là đoạn mã nơi logic thực tế của bạn được chạy:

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

> **EN:**
> And that's the whole pattern. Want a third tool? Add it to the array, add a case to the switch, and you're done.

**VI:** Toàn bộ mô hình chỉ có vậy. Muốn thêm tool thứ ba? Chỉ cần thêm nó vào mảng, bổ sung một nhánh case vào switch là xong.

> **EN:**
> Run this, and you'll see Claude call `get_weather` and then `get_forecast` — sometimes in the same turn, sometimes one after the other. Then it answers: pack layers, expect snow flurries today, warming through the week.

**VI:** Khi chạy đoạn mã này, bạn sẽ thấy Claude gọi `get_weather` rồi sau đó gọi `get_forecast` — đôi khi trong cùng một lượt, đôi khi lần lượt từng cái. Sau đó nó trả lời: hãy mang theo áo nhiều lớp, hôm nay có tuyết rơi nhẹ và trời sẽ ấm dần trong tuần.

> **EN:**
> Now notice *how* Claude chose. It read the descriptions, mapped your prompt to "today's weather" and "the next few days," and picked the right tool for each. That's why your tool descriptions really matter.

**VI:** Giờ hãy để ý *cách* Claude lựa chọn. Nó đọc phần mô tả, đối chiếu prompt của bạn với "thời tiết hôm nay" và "vài ngày tới", rồi chọn đúng tool cho từng nhu cầu. Đó là lý do phần mô tả tool thực sự quan trọng.

## The tool runner: skip the boilerplate
## Tool runner: lược bỏ mã lặp (boilerplate)

> **EN:**
> You've probably already spotted two red flags with what we just wrote:

**VI:** Có lẽ bạn đã nhận ra hai vấn đề bất cập ở đoạn mã chúng ta vừa viết:

> **EN:**
> - That's a **lot of code** for two simple lookups.

**VI:** - Quá **nhiều mã nguồn** chỉ cho hai thao tác tra cứu đơn giản.

> **EN:**
> - In a real codebase, you don't want to **handwrite JSON schemas** for every function you have. It's like writing your code twice.

**VI:** - Trong một codebase thực tế, bạn sẽ không muốn **viết tay JSON schema** cho từng hàm mình có. Việc đó chẳng khác nào viết lại code hai lần.

> **EN:**
> That's where the **tool runner** comes in. It ships in beta in the Claude SDKs: TypeScript, Python, Ruby, C#, Go, Java, and PHP. You define each tool once, and the runner handles the entire tool use / tool result loop internally.

**VI:** Đó là lúc **tool runner** phát huy tác dụng. Tính năng này được phát hành ở bản beta trong các Claude SDK: TypeScript, Python, Ruby, C#, Go, Java và PHP. Bạn chỉ cần định nghĩa mỗi tool một lần, và runner sẽ tự động xử lý toàn bộ vòng lặp tool use / tool result ở bên trong.

> **EN:**
> In TypeScript, the runner's recommended helper, `betaZodTool()`, describes each tool with a short schema written in Zod, a TypeScript library for declaring and validating the shape of data. The helper needs Zod 3.25.0 or later, which a fresh install gets you:

**VI:** Trong TypeScript, hàm hỗ trợ được khuyến nghị của runner là `betaZodTool()`, cho phép mô tả mỗi tool bằng một schema ngắn gọn viết bằng Zod — thư viện TypeScript dùng để khai báo và kiểm tra cấu trúc dữ liệu. Hàm này yêu cầu Zod phiên bản 3.25.0 trở lên (bản cài đặt mới sẽ tự động đáp ứng):

```
npm install zod
```

> **EN:**
> Your code shrinks down to: describe the tool, send the prompt, wait for the result. Here's the same two-tool weather demo wired through the tool runner:

**VI:** Mã nguồn của bạn thu gọn lại chỉ còn: mô tả tool, gửi prompt, chờ kết quả. Dưới đây là cùng ví dụ tra cứu thời tiết hai tool nhưng được triển khai qua tool runner:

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

> **EN:**
> Same scenario, a fraction of the code:

**VI:** Cùng một kịch bản, nhưng lượng mã chỉ còn một phần nhỏ:

> **EN:**
> - **No while loop**, no stop reason switch, no manually pushing tool results back into messages — the runner handles all of that.

**VI:** - **Không cần vòng lặp while**, không cần câu lệnh switch kiểm tra stop reason, không cần tự tay đẩy tool result ngược lại vào danh sách message — runner lo liệu toàn bộ phần đó.

> **EN:**
> - **No handwritten JSON schemas**, just a short Zod schema per tool, which also validates the input Claude sends.

**VI:** - **Không cần viết tay JSON schema**, chỉ cần một Zod schema ngắn cho mỗi tool, đồng thời giúp kiểm tra luôn dữ liệu đầu vào do Claude gửi lên.

> **EN:**
> - Each `run` function wraps the same lookup we ran by hand a minute ago.

**VI:** - Mỗi hàm `run` bọc lại chính thao tác tra cứu mà lúc nãy chúng ta đã viết thủ công.

> **EN:**
> - Awaiting the runner returns the final assistant message once everything has settled.

**VI:** - Việc await runner sẽ trả về assistant message cuối cùng sau khi mọi bước đã hoàn tất.

> **EN:**
> Run it, and you get the same answer.

**VI:** Chạy thử và bạn sẽ nhận được câu trả lời tương tự.

## Real tools wrap your existing code
## Tool thực tế bọc quanh mã nguồn sẵn có của bạn

> **EN:**
> In real life, your tools wouldn't be hardcoded weather data. They'd wrap **actual functions you already have in your application**.

**VI:** Trong thực tế, các tool của bạn sẽ không trả về dữ liệu thời tiết gán cứng. Thay vào đó, chúng sẽ bọc quanh **những hàm thực sự đang có sẵn trong ứng dụng của bạn**.

> **EN:**
> Take a compliance review agent: its tools are thin wrappers around `lookup_building_code` and `search_building_code` functions that already exist in the codebase. With the tool runner, you wrap each of those functions in a short tool definition with its own Zod schema, and the agent cites specific code sections in every finding it writes:

**VI:** Hãy lấy ví dụ một agent rà soát tuân thủ: các tool của nó là những lớp bọc mỏng quanh hai hàm `lookup_building_code` và `search_building_code` vốn đã tồn tại trong codebase. Với tool runner, bạn bọc từng hàm đó trong một định nghĩa tool ngắn kèm Zod schema riêng, và agent sẽ trích dẫn cụ thể từng điều khoản quy chuẩn trong mọi phát hiện mà nó viết ra:

![A compliance review app showing a structural report alongside agent findings, each flagged item citing the specific building code section it checked](https://academy.claude.com/assets/media/4f12647940dbd1f6b762f36afcbfe0a134aece88896ff9f2e97f2c35b8008e94.png)

## Recap
## Tóm tắt

> **EN:**
> - **Tools give Claude access to your systems.** A tool is a function you define and expose; Claude decides when to call it, and your code executes it.

**VI:** - **Tool giúp Claude kết nối với hệ thống của bạn.** Một tool là một hàm bạn định nghĩa và cung cấp; Claude quyết định khi nào gọi nó, còn mã nguồn của bạn thực thi nó.

> **EN:**
> - Tools are JSON schemas with a **name**, a **description**, and an **input schema**, passed in the request as a `tools` array.

**VI:** - Tool là các JSON schema gồm **name** (tên), **description** (mô tả) và **input schema** (lược đồ đầu vào), được truyền trong request dưới dạng mảng `tools`.

> **EN:**
> - **Write specific descriptions.** Vague descriptions are the number one reason agents misfire.

**VI:** - **Viết mô tả thật cụ thể.** Mô tả mơ hồ là nguyên nhân số một khiến agent xử lý sai.

> **EN:**
> - `stop_reason: "tool_use"` is your signal to run the tool and feed the result back as a tool result.

**VI:** - `stop_reason: "tool_use"` là tín hiệu để bạn chạy tool và gửi kết quả ngược về dưới dạng một tool result.

> **EN:**
> - For multiple tools, dispatch on the tool name. Adding a tool means adding to the array and adding a case.

**VI:** - Khi có nhiều tool, hãy điều phối theo tên tool. Thêm một tool mới đồng nghĩa với việc thêm phần tử vào mảng và thêm một nhánh case.

> **EN:**
> - The SDK's **tool runner** (available in beta across the Claude SDKs) handles the whole loop, and in TypeScript each tool is a short definition with a Zod schema. Or you can run the loop yourself.

**VI:** - **Tool runner** của SDK (hiện có bản beta trên các Claude SDK) xử lý toàn bộ vòng lặp, và trong TypeScript mỗi tool chỉ là một định nghĩa ngắn đi kèm Zod schema. Hoặc bạn cũng có thể tự mình chạy vòng lặp.

> **EN:**
> - You execute, or you delegate the loop. At the far end of that spectrum, **managed agents** delegate the whole agent to Anthropic.

**VI:** - Bạn có thể tự thực thi hoặc ủy quyền vòng lặp. Ở đầu bên kia của phổ lựa chọn đó, **managed agents** (các agent được quản lý) ủy quyền toàn bộ việc vận hành agent cho Anthropic.
