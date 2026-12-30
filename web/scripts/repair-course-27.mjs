import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  cleanMarkdownForReader,
  extractYoutubeId,
  splitMarkdownBlocks,
} from './lib/markdown-utils.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSE_DIR = path.resolve(WEB_DIR, '..', 'courses', '27-tool-use-with-the-messages-api');
const COURSE_PATH = path.join(COURSE_DIR, 'course.json');
const TR_PATH = path.join(COURSE_DIR, 'translations.vi.json');

function replaceSpan(md, startAnchor, endAnchor, replacement, includeEndAnchor = false) {
  const sIdx = md.indexOf(startAnchor);
  if (sIdx < 0) {
    throw new Error(`Missing startAnchor: ${startAnchor.slice(0, 90)}`);
  }
  if (!endAnchor) {
    return md.slice(0, sIdx).trimEnd() + (replacement ? '\n\n' + replacement : '') + '\n';
  }
  const eIdx = md.indexOf(endAnchor, sIdx + startAnchor.length);
  if (eIdx < 0) {
    throw new Error(`Missing endAnchor: ${endAnchor.slice(0, 90)} after ${startAnchor.slice(0, 50)}`);
  }
  const cutEnd = includeEndAnchor ? eIdx + endAnchor.length : eIdx;
  const before = md.slice(0, sIdx).trimEnd();
  const after = md.slice(cutEnd).trimStart();
  return [before, replacement, after].filter(Boolean).join('\n\n');
}

function extractInlineTranscript(les, trLes, fullSlug) {
  const md = les.markdown_en || '';
  const sumIdx = md.indexOf('SummaryTranscript');
  if (sumIdx < 0) return false;

  const ytMatch = md.match(/\[Watch on YouTube\]\((https:\/\/www\.youtube\.com\/watch\?v=([A-Za-z0-9_-]+))\)/);
  if (!ytMatch) {
    throw new Error(`Expected [Watch on YouTube] in ${fullSlug}`);
  }
  const ytUrl = ytMatch[1];
  const ytEndIdx = md.indexOf(ytMatch[0]) + ytMatch[0].length;

  // Preserve video_url before removing [Watch on YouTube] from markdown
  if (!les.video_url) {
    les.video_url = ytUrl;
  }

  const transcriptRaw = md.slice(sumIdx + 'SummaryTranscript'.length, md.indexOf(ytMatch[0])).trim();
  const transcriptParas = transcriptRaw
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  // Build old block lookup for VI translation extraction
  const oldCleaned = cleanMarkdownForReader(md, Boolean(extractYoutubeId(les.video_url, md)));
  const oldBlocks = splitMarkdownBlocks(oldCleaned);
  const oldViByEn = new Map();
  for (const b of oldBlocks) {
    const v = trLes?.blocks?.[b.id];
    if (typeof v === 'string' && v.trim()) {
      oldViByEn.set(b.en.trim(), v.trim());
    }
  }

  // Only populate transcript_en if it's currently empty (e.g. 01-02 already has transcript_en)
  if ((!Array.isArray(les.transcript_en) || les.transcript_en.length === 0) && transcriptParas.length > 0) {
    les.transcript_en = transcriptParas;
    if (trLes) {
      trLes.transcript = trLes.transcript || {};
      transcriptParas.forEach((p, idx) => {
        const vi = oldViByEn.get(p.trim());
        if (vi) {
          trLes.transcript[`t-${idx}`] = vi;
        }
      });
    }
  }

  les.markdown_en = md.slice(ytEndIdx).trimStart();
  return true;
}

function remapTranslations(oldMd, newMd, oldBlocksVi, explicitViMap, hasYoutube) {
  const oldCleaned = cleanMarkdownForReader(oldMd || '', hasYoutube);
  const newCleaned = cleanMarkdownForReader(newMd || '', hasYoutube);
  const oldBlocks = splitMarkdownBlocks(oldCleaned);
  const newBlocks = splitMarkdownBlocks(newCleaned);

  const viQueues = new Map();
  for (const b of oldBlocks) {
    const existingVi = oldBlocksVi?.[b.id];
    if (typeof existingVi === 'string' && existingVi.trim()) {
      const key = b.en.trim();
      if (!viQueues.has(key)) viQueues.set(key, []);
      viQueues.get(key).push(existingVi.trim());
    }
  }

  const outBlocksVi = {};
  const lost = [];

  for (const b of newBlocks) {
    if (b.type === 'code' || b.type === 'hr' || /^!\[[^\]]*\]\([^\)]+\)$/.test(b.en.trim())) continue;
    const key = b.en.trim();
    if (explicitViMap.has(key)) {
      outBlocksVi[b.id] = explicitViMap.get(key);
      continue;
    }
    const q = viQueues.get(key);
    if (q && q.length > 0) {
      outBlocksVi[b.id] = q.shift();
      continue;
    }
    lost.push({ id: b.id, en: key });
  }

  return { outBlocksVi, lost };
}

const LESSON_OPS = {
  '01-01-creating-tools-that-claude-picks': {
    videoUrl: 'https://www.youtube.com/watch?v=GqHhQGou3sE',
    ops: [
      {
        start: 'Pass the fields parame\n\nsts the tool\'s parameters',
        end: 'Here is Meridian\'s full description:\n\n```text',
        includeEnd: true,
        en: 'Pass the fields parameter to\nfetch just the fields the question needs instead of the whole\nrecord. This tool does not return permit or invoicing information.\nUse get_permit_status or get_billing_summary for those.\n```',
        vi: '',
      },
    ],
  },
  '01-02-strict-tool-use-stop-rejecting-your-own-calls': {
    ops: [
      {
        start: 'Claude usually follows a tool\'s `input_schema`',
        end: null,
        en: "Claude usually follows a tool's `input_schema`, but nothing enforces it by default. Setting `strict: true` on a tool definition constrains sampling to your schema's grammar so Claude cannot emit invalid input types or missing required fields.\n\n## Key principles\n\n- **Require `additionalProperties: false`** on object schemas and generate them from the same source of truth as your backend validator (such as Pydantic in Python or Zod in TypeScript).\n\n- **Keep the schema simple** and place soft constraints or numeric bounds (`minimum`, `maximum`) in field descriptions, since compiled grammars stay cached separately and numeric bounds aren't enforced by the grammar.\n\n- **Watch cross-tool grammar limits:** compiled grammar limits apply across all strict tools in a request (e.g., 4 tools with 6 optional parameters each hits the 24-parameter ceiling).\n\n- **Document citations & JSON outputs** don't combine (`400` error), and web search with JSON output drops citations.\n\n[Embedded: Send 100 requests (strict off vs. strict: true) — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use)",
        multiVi: [
          [
            "Claude usually follows a tool's `input_schema`, but nothing enforces it by default. Setting `strict: true` on a tool definition constrains sampling to your schema's grammar so Claude cannot emit invalid input types or missing required fields.",
            'Claude thường tuân theo `input_schema` của công cụ, nhưng mặc định không có cơ chế nào cưỡng chế điều đó. Đặt `strict: true` trong định nghĩa công cụ sẽ ràng buộc quá trình lấy mẫu theo ngữ pháp của schema để Claude không thể sinh ra sai kiểu dữ liệu hoặc thiếu trường bắt buộc.',
          ],
          ['## Key principles', '## Nguyên tắc cốt lõi'],
          [
            "- **Require `additionalProperties: false`** on object schemas and generate them from the same source of truth as your backend validator (such as Pydantic in Python or Zod in TypeScript).",
            '- **Bắt buộc `additionalProperties: false`** trên các schema dạng object và sinh schema từ cùng nguồn chân lý với bộ kiểm tra backend của bạn (như Pydantic trong Python hoặc Zod trong TypeScript).',
          ],
          [
            "- **Keep the schema simple** and place soft constraints or numeric bounds (`minimum`, `maximum`) in field descriptions, since compiled grammars stay cached separately and numeric bounds aren't enforced by the grammar.",
            '- **Giữ schema đơn giản** và đặt các ràng buộc mềm hoặc giới hạn số (`minimum`, `maximum`) vào phần mô tả trường, vì ngữ pháp biên dịch được cache riêng và các giới hạn số không được ngữ pháp tự kiểm tra.',
          ],
          [
            '- **Watch cross-tool grammar limits:** compiled grammar limits apply across all strict tools in a request (e.g., 4 tools with 6 optional parameters each hits the 24-parameter ceiling).',
            '- **Lưu ý giới hạn ngữ pháp cộng dồn giữa các công cụ:** giới hạn ngữ pháp áp dụng chung cho mọi công cụ strict trong một request (ví dụ: 4 công cụ, mỗi công cụ 6 tham số tùy chọn sẽ chạm trần 24 tham số).',
          ],
          [
            "- **Document citations & JSON outputs** don't combine (`400` error), and web search with JSON output drops citations.",
            '- **Trích dẫn tài liệu & đầu ra JSON** không kết hợp được với nhau (trả lỗi `400`), còn tìm kiếm web kèm đầu ra JSON sẽ bị mất trích dẫn.',
          ],
          [
            '[Embedded: Send 100 requests (strict off vs. strict: true) — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use)',
            '[Nhúng: Mô phỏng gửi 100 yêu cầu (tắt vs. bật strict: true) — bài tập tương tác](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use)',
          ],
        ],
      },
    ],
  },
  '02-01-parallel-tool-calling-cut-the-latency': {
    ops: [
      {
        start: 'Select the line of the program that does this job.',
        end: 'Next jobStart over',
        includeEnd: true,
        en: '```python\nfrom concurrent.futures import ThreadPoolExecutor\n\ndef run_tool(call):\n    result = {"type": "tool_result", "tool_use_id": call.id}\n    try:\n        result["content"] = HANDLERS[call.name](**call.input)\n    except Exception as exc:\n        result["content"] = f"{call.name} failed: {exc}"\n        result["is_error"] = True\n    return result\n\nmessages = [{"role": "user", "content": prompt}]\nwhile True:\n    resp = client.messages.create(\n        model="claude-sonnet-5", max_tokens=1024,\n        tools=tools, messages=messages,\n    )\n    if resp.stop_reason != "tool_use":\n        break\n    calls = [b for b in resp.content if b.type == "tool_use"]\n    with ThreadPoolExecutor() as pool:\n        results = list(pool.map(run_tool, calls))\n    messages.append({"role": "assistant", "content": resp.content})\n    messages.append({"role": "user", "content": results})\n```\n\n[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling)',
        multiVi: [
          [
            '[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling)',
            '[Nhúng: Bài tập chọn dòng code tương tác — bài tập tương tác](https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling)',
          ],
        ],
      },
    ],
  },
  '02-02-streaming-tool-calls-no-more-frozen-spinners': {
    ops: [
      {
        start: 'Select the line of the program that does this job.',
        end: 'Next jobStart over',
        includeEnd: true,
        en: '```python\nSTATUS = {\n    "lookup_project_status": "Looking up project...",\n    "get_site_weather": "Checking site weather...",\n}\n\nwith client.messages.stream(\n    model="claude-sonnet-5", max_tokens=1024,\n    tools=tools, messages=messages,\n) as stream:\n    for event in stream:\n        if event.type == "content_block_start":\n            if event.content_block.type == "tool_use":\n                on_status(STATUS[event.content_block.name])\n    resp = stream.get_final_message()\n```\n\n[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls)',
        multiVi: [
          [
            '[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls)',
            '[Nhúng: Bài tập chọn dòng code tương tác — bài tập tương tác](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls)',
          ],
        ],
      },
    ],
  },
  '03-01-code-execution-claude-runs-the-code-it-writes': {
    ops: [
      {
        start: 'Select the line of the program that does this job.',
        end: 'Next jobStart over',
        includeEnd: true,
        en: '```python\nTOOLS = [{"type": "code_execution_20260120", "name": "code_execution"}]\n\ncontent = []\nfor path in paths:\n    uploaded = client.files.upload(file=path)\n    content.append({"type": "container_upload", "file_id": uploaded.id})\ncontent.append({"type": "text", "text": QUESTION})\nmessages = [{"role": "user", "content": content}]\n\nresp = client.messages.create(\n    model="claude-sonnet-5", max_tokens=8000,\n    tools=TOOLS, messages=messages,\n)\nprint("".join(b.text for b in resp.content if b.type == "text"))\n```\n\n[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/code-execution)',
        multiVi: [
          [
            '[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/code-execution)',
            '[Nhúng: Bài tập chọn dòng code tương tác — bài tập tương tác](https://academy.claude.com/courses/tool-use-with-the-messages-api/code-execution)',
          ],
        ],
      },
    ],
  },
  '03-02-web-search-answers-from-the-sites-you-trust': {
    ops: [
      {
        start: 'Select the line of the program that does this job.',
        end: 'Next jobStart over',
        includeEnd: true,
        en: '```python\nTOOLS = [{\n    "type": "web_search_20260209",\n    "name": "web_search",\n    "allowed_domains": ["csagroup.org", "cwbgroup.org",\n                        "ontario.ca", "canada.ca"],\n}]\n\ndef answer(resp):\n    return "".join(b.text for b in resp.content if b.type == "text")\n\nmessages = [{"role": "user", "content": QUESTION + excerpt}]\nresp = client.messages.create(\n    model="claude-sonnet-5", max_tokens=4096,\n    tools=TOOLS, messages=messages,\n)\nprint(answer(resp))\n\nfor block in resp.content:\n    if block.type == "web_search_tool_result":\n        if isinstance(block.content, list):\n            for result in block.content:\n                print(result.title, result.url)\n```\n\n[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/web-search)',
        multiVi: [
          [
            '[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/web-search)',
            '[Nhúng: Bài tập chọn dòng code tương tác — bài tập tương tác](https://academy.claude.com/courses/tool-use-with-the-messages-api/web-search)',
          ],
        ],
      },
    ],
  },
  '03-03-computer-use-automate-desktop-software-with-no-api': {
    ops: [
      {
        start: 'Select the line of the program that does this job.',
        end: 'Next jobStart over',
        includeEnd: true,
        en: '```python\nfrom anthropic import Anthropic\nfrom anthropic.tools.computer import (\n    BetaAbstractComputerToolset20260801,\n    BetaScreenshotResult,\n)\n\nclass PlotDeskToolset(BetaAbstractComputerToolset20260801):\n    def __init__(self, backend, **options):\n        super().__init__(**options)\n        self.backend = backend\n\n    def screenshot(self, context, input):\n        return BetaScreenshotResult(data=self.backend.png_base64())\n\n    def left_click(self, context, input):\n        self.backend.click(input.coordinate)\n\n    def type(self, context, input):\n        self.backend.type(input.text)\n\ndef confirm(context):\n    if context.member == "screenshot":\n        return True\n    return ask_operator(context.member, context.input.to_dict())\n\nwith PlotDeskToolset(backend, confirm=confirm) as toolset:\n    runner = Anthropic().beta.messages.tool_runner(\n        model="claude-opus-5-5", max_tokens=1024,\n        tools=[toolset],\n        messages=[{"role": "user", "content": TASK}],\n    )\n    final = runner.until_done()\nprint("".join(b.text for b in final.content if b.type == "text"))\n```\n\n[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/computer-use)',
        multiVi: [
          [
            '[Embedded: Interactive code walkthrough — interactive exercise](https://academy.claude.com/courses/tool-use-with-the-messages-api/computer-use)',
            '[Nhúng: Bài tập chọn dòng code tương tác — bài tập tương tác](https://academy.claude.com/courses/tool-use-with-the-messages-api/computer-use)',
          ],
        ],
      },
    ],
  },
};

function main() {
  const course = JSON.parse(fs.readFileSync(COURSE_PATH, 'utf8'));
  const tr = JSON.parse(fs.readFileSync(TR_PATH, 'utf8'));

  let totalLost = 0;

  for (const sec of course.sections || []) {
    const sPad = String(sec.index).padStart(2, '0');
    for (const les of sec.lessons || []) {
      const lPad = String(les.index).padStart(2, '0');
      const fullSlug = `${sPad}-${lPad}-${les.slug}`;
      const trLes = tr.lessons?.[fullSlug];
      const spec = LESSON_OPS[fullSlug];

      const oldMd = les.markdown_en || '';
      if (!oldMd.trim() && !spec) continue;

      if (spec?.videoUrl && !les.video_url) {
        les.video_url = spec.videoUrl;
      }

      // 1. Extract inline SummaryTranscript dump if present
      extractInlineTranscript(les, trLes, fullSlug);

      // 2. Apply lesson-specific markdown ops
      let newMd = les.markdown_en || '';
      const explicitViMap = new Map();

      if (spec?.ops) {
        for (const op of spec.ops) {
          if (op.vi && op.en) {
            explicitViMap.set(op.en.trim(), op.vi.trim());
          }
          if (op.multiVi) {
            for (const [k, v] of op.multiVi) {
              explicitViMap.set(k.trim(), v.trim());
            }
          }
          if (!newMd.includes(op.start)) {
            if (op.en && newMd.includes(op.en)) continue;
            if (!op.en) continue;
            throw new Error(`Anchor not found in ${fullSlug}: ${op.start.slice(0, 80)}`);
          }
          newMd = replaceSpan(newMd, op.start, op.end, op.en, op.includeEnd);
        }
      }

      les.markdown_en = newMd;

      // 3. Remap VI block translations
      if (trLes) {
        const hasYt = Boolean(extractYoutubeId(les.video_url, newMd));
        const { outBlocksVi, lost } = remapTranslations(
          oldMd,
          newMd,
          trLes.blocks || {},
          explicitViMap,
          hasYt
        );
        trLes.blocks = outBlocksVi;
        totalLost += lost.length;
        if (lost.length > 0) {
          console.error(`[ERROR] ${fullSlug} lost ${lost.length} block(s):`, lost);
        } else {
          console.log(
            `[ok] ${fullSlug}: 0 lost blocks, ${Object.keys(outBlocksVi).length} VI blocks, transcript=${(les.transcript_en || []).length}.`
          );
        }
      }
    }
  }

  if (totalLost > 0) {
    throw new Error(`Aborting write: ${totalLost} block(s) missing VI translation.`);
  }

  fs.writeFileSync(COURSE_PATH, JSON.stringify(course, null, 2) + '\n', 'utf8');
  fs.writeFileSync(TR_PATH, JSON.stringify(tr, null, 2) + '\n', 'utf8');
  console.log('[repair-course-27] Successfully updated course.json and translations.vi.json with 0 lost blocks.');
}

main();
