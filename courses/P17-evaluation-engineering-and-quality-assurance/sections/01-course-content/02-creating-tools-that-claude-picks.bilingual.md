# 1.2 — Creating tools that Claude picks
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Evaluation Engineering and Quality Assurance · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/evaluation-engineering-and-quality-assurance/489384
- **Bản tiếng Anh nguyên gốc:** [`02-creating-tools-that-claude-picks.en.md`](./02-creating-tools-that-claude-picks.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Creating tools that Claude picks](https://www.youtube-nocookie.com/embed/GqHhQGou3sE)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When Claude picks the wrong tool, look first at the tool's definition. The video follows Meridian, a fictional engineering consultancy. Meridian rewrites its tool definitions and runs the same 30 questions before and after the rewrite.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Say your tool loop works, and then one of these happens:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Claude calls the wrong tool.
> - It makes three tool calls for one fact.
> - It passes `0142` where your code wants `MEG-2026-0142`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude never receives the function that runs your tool. It sees only the definition you send and the results you return. **So when Claude misuses a tool, look at the definition first.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian has an internal assistant for employees' questions about projects, permits, and billing. Rewriting its tool definitions raised its score from 14 to 26 of 30 test questions, on the same model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What Claude sees of your tool
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **A tool definition is a block of JSON that tells Claude a tool exists.** You send it in the `tools` list of each request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here is the rewritten definition of Meridian's project tool. It has four parts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```json
{
  "name": "lookup_project_status",
  "description": "Returns current facts about a single Meridian …",
  "input_schema": {
    "type": "object",
    "properties": {
      "project_id": {
        "type": "string",
        "description": "Full Meridian job number in the format MEG-YYYY-NNNN, e.g. MEG-2026-0142."
      },
      "fields": {
        "type": "array",
        "items": {
          "type": "string",
          "enum": ["phase", "status", "lead", "hours", "deadline", "site", "client"]
        },
        "description": "Which fields to return. Omit to return everything."
      }
    },
    "required": ["project_id"]
  },
  "input_examples": [
    {"project_id": "MEG-2026-0142", "fields": ["phase", "status"]},
    {"project_id": "MEG-2025-0417", "fields": ["lead", "hours"]},
    {"project_id": "MEG-2024-0233"}
  ]
}
```

> **EN:**
> - `name` is what Claude calls the tool by.
> - `description` is plain text that you write and Claude reads. It's cut short here and shown in full in the next section.
> - `input_schema` lists the tool's parameters in JSON Schema, each with a name, a type, and its own description. `required` says which ones must be given.
> - `input_examples` is optional. It shows Claude what a good input looks like, such as a full job number. Each example must be valid against `input_schema`, or the API returns a 400 error.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude decides whether to make a tool call by reading the user's request and each tool's description.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Write a detailed description
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Of the four parts, the description does the most.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Aim for at least three to four sentences, more if the tool is complex. Cover four things:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. What the tool does
> 2. When to use it, and when not to
> 3. What each parameter means
> 4. What it doesn't return

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here is Meridian's full description:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```text
Returns current facts about a single Meridian project: phase,
schedule status, project lead, hours budgeted and consumed,
deadline, site city, and client. Use this only when the user asks
about a specific project by name or job number; if only a partial
number is given (e.g. 'the 0142 job'), normalize it to the full
MEG-YYYY-NNNN format before calling. Pass the fields parameter to
fetch just the fields the question needs instead of the whole
record. This tool does not return permit or invoicing information.
Use get_permit_status or get_billing_summary for those.
```

> **EN:**
> ![Meridian's tool description, with each stretch tinted by which of the four things it covers.](https://academy.claude.com/assets/media/e0b09ed3565b678a0ab4bdd0209c8799d35dbc966ad9d2e7a752198942b98c4a.png)*Meridian's description covers all four things a good description needs.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Saying when to use the tool, and when not to, helps Claude avoid calling the wrong one. Meridian's description limits the tool to questions about one project. For permits and billing, it names the tools to use.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Combine overlapping tools into one
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A good description can't help much when several tools do nearly the same job.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian's first set had six thin tools, each with a one-line description. Four of them returned one project fact each. Those four overlapped, so Claude had to guess which ones a question needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The fix is to combine the four into one tool, `lookup_project_status`, with a `fields` parameter that says which facts to return.** The other two, for permits and billing, do different jobs, so they stay. Six tools become three.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Measure the change with an eval
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **An eval is a fixed set of test questions with known right answers, run against Claude and scored.** It shows whether the new definitions are better.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian's eval checks whether Claude calls the right tools. It has 30 questions an employee would ask, each labeled with the right tool calls. Meridian ran the 30 questions twice on `claude-sonnet-5`, once with each set of tools.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Set of tools | Number of tools | Score |
> | --- | --- | --- |
> | Thin | 6 | 14/30 (47%) |
> | Consolidated | 3 | 26/30 (87%) |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Fix only the part at fault
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **To fix one failure, find the part of the definition that's at fault, change only that part, and rerun your eval.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | What Claude does wrong | Part to change | What to do |
> | --- | --- | --- |
> | Calls the wrong tool, or more tools than the question needs | The description | Say what each tool does and when to use it. Combine tools that overlap. |
> | Passes a value of the wrong type or format | The schema and the examples | Give the format in the parameter's own description . Add input_examples . |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> [Troubleshooting tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use#claude-calls-the-wrong-tool) lists more symptoms and fixes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Write descriptions of at least three to four sentences, and say when not to use the tool.
> - Combine overlapping tools into one tool with parameters.
> - Measure changes with an eval.
> - To fix one failure, change only the part at fault.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
