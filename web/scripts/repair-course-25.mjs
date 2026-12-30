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
const COURSE_DIR = path.resolve(WEB_DIR, '..', 'courses', '25-ai-native-sdlc-playbook');
const COURSE_PATH = path.join(COURSE_DIR, 'course.json');
const TR_PATH = path.join(COURSE_DIR, 'translations.vi.json');

function replaceSpan(md, startAnchor, endAnchor, replacement, includeEndAnchor = false, inline = false) {
  const sIdx = md.indexOf(startAnchor);
  if (sIdx < 0) {
    throw new Error(`Missing startAnchor: ${startAnchor.slice(0, 90)}`);
  }
  if (!endAnchor) {
    return md.slice(0, sIdx).trimEnd() + (replacement ? '\n\n' + replacement : '') + '\n';
  }
  const eIdx =
    endAnchor === startAnchor && includeEndAnchor
      ? sIdx
      : md.indexOf(endAnchor, sIdx + startAnchor.length);
  if (eIdx < 0) {
    throw new Error(`Missing endAnchor: ${endAnchor.slice(0, 90)} after ${startAnchor.slice(0, 50)}`);
  }
  const cutEnd = includeEndAnchor ? eIdx + endAnchor.length : eIdx;
  if (inline) {
    return md.slice(0, sIdx) + replacement + md.slice(cutEnd);
  }
  const before = md.slice(0, sIdx).trimEnd();
  const after = md.slice(cutEnd).trimStart();
  return [before, replacement, after].filter(Boolean).join('\n\n');
}

function mergeFloatingCodeLanguages(md) {
  return md.replace(
    /(^|\n)(markdown|json|yaml|bash|python|text|sh)\n+```\n/g,
    '$1```$2\n'
  );
}

function prependEstimatedTime(md, minutes) {
  const marker = `*Estimated time: ${minutes} minutes*`;
  if (md.startsWith('*Estimated time:')) return md;
  return `${marker}\n\n${md.trimStart()}`;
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

const SPECS = [
  {
    lessonSlug: '01-01-what-changes-and-where-to-start',
    minutes: 3,
    academyUrl: 'https://academy.claude.com/courses/ai-native-sdlc-playbook/introduction',
    ops: [],
  },
  {
    lessonSlug: '02-01-capture-as-intent-md',
    minutes: 4,
    ops: [
      {
        start: 'before it is committed.',
        end: 'before it is committed.',
        includeEnd: true,
        inline: true,
        en: 'before it is merged.',
        vi: null,
        fullBlockReplace: {
          oldEn:
            'Regardless of whether the intent originates from an event trigger or a person, the same steps apply: the product owner reviews and corrects the agent-written `intent.md` before it is committed.',
          newEn:
            'Regardless of whether the intent originates from an event trigger or a person, the same steps apply: the product owner reviews and corrects the agent-written `intent.md` before it is merged.',
          newVi:
            'Dù ý định khởi nguồn từ một sự kiện kích hoạt hay từ con người, các bước áp dụng đều giống nhau: product owner xem xét và chỉnh sửa tệp `intent.md` do tác tử viết trước khi hợp nhất (merge).',
        },
      },
      {
        start: 'Once the repository exists, contributors without Git experience',
        end: 'from claude.ai or Cowork.',
        includeEnd: true,
        en: "Once the repository exists, contributors without Git experience don't need to use Git directly. Instead a connector that can write to the version-control system lets Claude commit Markdown files on their behalf from claude.ai or Cowork.\n\nClaude's GitHub integration for chats and projects can't do this, because it only reads files. So [add GitHub's MCP server](https://claude.com/docs/connectors/custom/add-unlisted#add-the-github-mcp-server) as a custom connector, using its base URL. On Team and Enterprise plans, an Owner adds it. Each contributor then signs in with their own GitHub account, which needs write access to the repository.",
        multiVi: [
          [
            "Once the repository exists, contributors without Git experience don't need to use Git directly. Instead a connector that can write to the version-control system lets Claude commit Markdown files on their behalf from claude.ai or Cowork.",
            'Khi kho lưu trữ đã có sẵn, những người đóng góp không rành Git không cần thao tác Git trực tiếp. Thay vào đó, một trình kết nối (connector) có quyền ghi vào hệ thống quản lý phiên bản sẽ giúp Claude commit các tệp Markdown thay cho họ ngay từ claude.ai hoặc Cowork.',
          ],
          [
            "Claude's GitHub integration for chats and projects can't do this, because it only reads files. So [add GitHub's MCP server](https://claude.com/docs/connectors/custom/add-unlisted#add-the-github-mcp-server) as a custom connector, using its base URL. On Team and Enterprise plans, an Owner adds it. Each contributor then signs in with their own GitHub account, which needs write access to the repository.",
            'Tích hợp GitHub mặc định cho chat và project của Claude không làm được việc này vì nó chỉ có quyền đọc tệp. Do đó hãy [thêm MCP server của GitHub](https://claude.com/docs/connectors/custom/add-unlisted#add-the-github-mcp-server) dưới dạng custom connector bằng base URL của nó. Trên gói Team và Enterprise, Owner sẽ là người thêm. Sau đó từng thành viên đăng nhập bằng tài khoản GitHub riêng có quyền ghi vào kho lưu trữ.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '03-01-requirements-and-design',
    minutes: 5,
    ops: [
      {
        start: 'Copy prompt\n\n',
        end: 'Copy prompt\n\n',
        includeEnd: true,
        inline: true,
        en: '',
        vi: '',
      },
      {
        start: 'Read the attached intent.md and produce a requirements and design spec',
        end: 'especially where you cannot satisfy contradicting policies.',
        includeEnd: true,
        en: '[Widget: SdlcDesignPromptCard | Requirements and design prompt]',
        vi: '[Widget: SdlcDesignPromptCard | Prompt tạo đặc tả yêu cầu và thiết kế]',
      },
      {
        start: '- R2. Status is one of four statein review',
        end: 'approved, paid.',
        includeEnd: true,
        inline: true,
        en: '- R2. Status is one of four states: received, in review, approved, paid.',
        vi: '',
      },
    ],
  },
  {
    lessonSlug: '04-01-claude-code-plan-mode-as-the-default-starting-point',
    minutes: 6,
    ops: [
      {
        start: '| Work starts with a written plan that Claude produces in plan mode, where it can read the codebase without changing anything.',
        end: 'for later stages to check against. |',
        includeEnd: true,
        inline: true,
        en: '| Work starts with a written plan that Claude produces in plan mode, where it reads the codebase and is told not to make changes. The engineer corrects the plan before code is written, and the approved version is committed as `plan.md` for later stages to check against. |',
        vi: null,
        fullBlockReplace: {
          oldEnStart: '| Traditional | AI-native |',
          newVi:
            '| Truyền thống | AI-native |\n| --- | --- |\n| Kỹ sư đọc bản thiết kế rồi bắt tay viết code ngay. Cách triển khai chi tiết đến từng tệp và từng bài kiểm thử chỉ nằm trong đầu kỹ sư hoặc cùng lắm là vài dòng bình luận trên ticket. Không ai khác xem xét trước được. Thứ đầu tiên người duyệt nhìn thấy là bản diff hoàn chỉnh, lúc đó việc sửa lại rất chậm chạp. | Công việc bắt đầu bằng một bản kế hoạch văn bản do Claude tạo trong chế độ lập kế hoạch (plan mode), nơi nó đọc codebase và được chỉ dẫn không thay đổi gì. Kỹ sư chỉnh sửa kế hoạch trước khi viết code, và phiên bản đã duyệt được commit thành `plan.md` để các giai đoạn sau đối chiếu. |',
        },
      },
      {
        start: '## Governance considerations\n\nDesign review happens before',
        end: 'goes to a tech lead or architect.',
        includeEnd: true,
        en: '## Governance considerations\n\nDesign review happens before any code is generated, when changing course is still a matter of editing a document. Plan mode supports this: Until the engineer accepts the plan, Claude usually needs approval to edit a file. [Shell commands can still change files](https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode) during planning, and where auto mode is available, a classifier reviews them by default instead of the engineer. Both checks can be skipped in terminal sessions where [bypass permissions mode](https://code.claude.com/docs/en/permission-modes#skip-all-checks-with-bypasspermissions-mode) is available. If you rely on this control, turn that mode off and set [`useAutoModeDuringPlan`](https://code.claude.com/docs/en/settings-reference#useautomodeduringplan) to false in managed settings. The plan and its revisions are logged along with who accepted it. Routine changes are approved by the engineer, and anything the organization classes as higher risk goes to a tech lead or architect.',
        multiVi: [
          [
            'Design review happens before any code is generated, when changing course is still a matter of editing a document. Plan mode supports this: Until the engineer accepts the plan, Claude usually needs approval to edit a file. [Shell commands can still change files](https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode) during planning, and where auto mode is available, a classifier reviews them by default instead of the engineer. Both checks can be skipped in terminal sessions where [bypass permissions mode](https://code.claude.com/docs/en/permission-modes#skip-all-checks-with-bypasspermissions-mode) is available. If you rely on this control, turn that mode off and set [`useAutoModeDuringPlan`](https://code.claude.com/docs/en/settings-reference#useautomodeduringplan) to false in managed settings. The plan and its revisions are logged along with who accepted it. Routine changes are approved by the engineer, and anything the organization classes as higher risk goes to a tech lead or architect.',
            'Việc rà soát thiết kế diễn ra trước khi bất kỳ dòng code nào được tạo ra, khi việc đổi hướng chỉ đơn giản là chỉnh sửa một tài liệu. Chế độ lập kế hoạch hỗ trợ điều này: cho đến khi kỹ sư chấp nhận kế hoạch, Claude thường cần được phê duyệt mới được sửa tệp. [Các lệnh shell vẫn có thể làm thay đổi tệp](https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode) trong lúc lập kế hoạch, và ở nơi có sẵn chế độ tự động (auto mode), một bộ phân loại mặc định sẽ rà soát chúng thay cho kỹ sư. Cả hai lớp kiểm tra này đều có thể bị bỏ qua trong các phiên terminal có bật [chế độ bỏ qua quyền (bypass permissions mode)](https://code.claude.com/docs/en/permission-modes#skip-all-checks-with-bypasspermissions-mode). Nếu bạn dựa vào cơ chế kiểm soát này, hãy tắt chế độ đó và đặt [`useAutoModeDuringPlan`](https://code.claude.com/docs/en/settings-reference#useautomodeduringplan) thành `false` trong managed settings. Kế hoạch và các lần chỉnh sửa đều được ghi nhận cùng thông tin người phê duyệt. Thay đổi thông thường do kỹ sư duyệt, còn mọi thứ thuộc diện rủi ro cao sẽ chuyển lên tech lead hoặc kiến trúc sư.',
          ],
        ],
      },
      {
        start: 'Claude Code can also run in [auto mode]',
        end: 'code the tests already cover.',
        includeEnd: true,
        en: 'Claude Code can also run in [auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode), where the engineer iterates on and approves the plan, and Claude then applies each change without a per-edit prompt. As the guardrails from the later plays mature (a tuned `CLAUDE.md`, skills that encode policy, hooks that block unsafe actions, and a test suite Claude can run), auto mode becomes the right fit for routine work: a tight `spec.md`, a small blast radius, and code the tests already cover. Interactive terminal and VS Code sessions [start in auto mode](https://code.claude.com/docs/en/permission-modes#which-mode-a-session-starts-in) by default, so choose another mode until those guardrails are in place.',
        multiVi: [
          [
            'Claude Code can also run in [auto mode](https://www.anthropic.com/engineering/claude-code-auto-mode), where the engineer iterates on and approves the plan, and Claude then applies each change without a per-edit prompt. As the guardrails from the later plays mature (a tuned `CLAUDE.md`, skills that encode policy, hooks that block unsafe actions, and a test suite Claude can run), auto mode becomes the right fit for routine work: a tight `spec.md`, a small blast radius, and code the tests already cover. Interactive terminal and VS Code sessions [start in auto mode](https://code.claude.com/docs/en/permission-modes#which-mode-a-session-starts-in) by default, so choose another mode until those guardrails are in place.',
            'Claude Code cũng có thể chạy ở [chế độ tự động (auto mode)](https://www.anthropic.com/engineering/claude-code-auto-mode), nơi kỹ sư tinh chỉnh và phê duyệt kế hoạch, sau đó Claude tự áp dụng từng thay đổi mà không cần hỏi xác nhận cho mỗi lần sửa tệp. Khi các hàng rào bảo vệ ở các bài sau đã hoàn thiện (`CLAUDE.md` được tinh chỉnh, các skill mã hóa chính sách, hook chặn hành động thiếu an toàn và bộ test Claude có thể tự chạy), chế độ tự động trở thành lựa chọn phù hợp cho công việc thường nhật: một `spec.md` chặt chẽ, phạm vi ảnh hưởng hẹp và code đã được test bao phủ. Các phiên terminal tương tác và VS Code mặc định [khởi động ở auto mode](https://code.claude.com/docs/en/permission-modes#which-mode-a-session-starts-in), vì vậy hãy chọn chế độ khác cho đến khi các hàng rào này sẵn sàng.',
          ],
        ],
      },
      {
        start: 'Workitems may be in Jira',
        end: 'Workitems may be in Jira',
        includeEnd: true,
        inline: true,
        en: 'Work items may be in Jira',
        vi: null,
        fullBlockReplace: {
          oldEnStart: 'Existing SDLC processes likely already track artifacts',
          newVi:
            'Các quy trình SDLC hiện có nhiều khả năng đã theo dõi các tạo tác sẵn rồi, chỉ là không phải bằng tệp Markdown. Các hạng mục công việc có thể nằm trong Jira, yêu cầu nằm trong công cụ có truy xuất nguồn gốc phục vụ tuân thủ, thiết kế nằm trên Figma, còn phê duyệt thay đổi đi qua hội đồng thay đổi. Những hệ thống đó khó thay thế vì kiểm toán và cơ quan quản lý đã chấp nhận và các nhóm khác đang phụ thuộc vào chúng, nên SDLC AI-native phải khớp xung quanh những gì đang có. Với mỗi tạo tác quy trình sinh ra, hãy chỉ định một hệ thống làm nguồn chân lý duy nhất và các hệ thống còn lại giữ bản sao hoặc liên kết.',
        },
      },
    ],
  },
  {
    lessonSlug: '04-02-the-claude-md',
    minutes: 3,
    ops: [],
  },
  {
    lessonSlug: '04-03-skills-as-institutional-knowledge',
    minutes: 5,
    ops: [
      {
        start: '.claude/skills//',
        end: '.claude/skills//',
        includeEnd: true,
        inline: true,
        en: '.claude/skills/<name>/',
        vi: null,
        fullBlockReplace: {
          oldEn:
            '- Put the skill in the repo at `.claude/skills//` so it ships with the code, or distribute it organization-wide through a plugin.',
          newEn:
            '- Put the skill in the repo at `.claude/skills/<name>/` so it ships with the code, or distribute it organization-wide through a plugin.',
          newVi:
            '- Đặt skill trong kho lưu trữ tại `.claude/skills/<name>/` để nó đi kèm với code, hoặc phân phối toàn tổ chức thông qua plugin.',
        },
      },
      {
        start: 'The hook needs `jq`.',
        end: 'The hook needs `jq`.',
        includeEnd: true,
        inline: true,
        en: "On Windows outside WSL, `api-policy.sh` can't start, so the hook checks no edits.\n\nIn the terminal, start Claude Code at the repo root. A session that [starts in a subfolder](https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from), or moves to one with `/cd`, can skip this hook with no warning.\n\nThe hook needs `jq`.",
        multiVi: [
          [
            "On Windows outside WSL, `api-policy.sh` can't start, so the hook checks no edits.",
            'Trên Windows ngoài WSL, `api-policy.sh` không thể khởi chạy nên hook sẽ không kiểm tra được các lượt chỉnh sửa.',
          ],
          [
            'In the terminal, start Claude Code at the repo root. A session that [starts in a subfolder](https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from), or moves to one with `/cd`, can skip this hook with no warning.',
            'Trong terminal, hãy khởi chạy Claude Code tại thư mục gốc của repo. Một phiên [bắt đầu từ thư mục con](https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from) hoặc chuyển vào thư mục con bằng `/cd` có thể bỏ qua hook này mà không có cảnh báo.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '04-04-parallel-sessions-and-subagents',
    minutes: 4,
    ops: [
      {
        start: '- Each parallel task gets its own worktree',
        end: 'stops sessions colliding on files.',
        includeEnd: true,
        en: "- Each parallel task gets its own worktree, for example `claude --worktree feature-auth` in one terminal and `claude --worktree fix-rate-limit` in another. A worktree is a separate checkout on its own branch, which stops sessions colliding on files. By default, `--worktree` starts from the remote's default branch, so a `plan.md` that isn't merged there will be missing. To start new worktrees from the current commit instead, [set `worktree.baseRef`](https://code.claude.com/docs/en/worktrees#choose-the-base-branch) to `\"head\"` in `.claude/settings.local.json`. Add that file to `.gitignore` so the setting stays personal. Then commit the plan and run the `--worktree` command from the repo's top folder.",
        multiVi: [
          [
            "- Each parallel task gets its own worktree, for example `claude --worktree feature-auth` in one terminal and `claude --worktree fix-rate-limit` in another. A worktree is a separate checkout on its own branch, which stops sessions colliding on files. By default, `--worktree` starts from the remote's default branch, so a `plan.md` that isn't merged there will be missing. To start new worktrees from the current commit instead, [set `worktree.baseRef`](https://code.claude.com/docs/en/worktrees#choose-the-base-branch) to `\"head\"` in `.claude/settings.local.json`. Add that file to `.gitignore` so the setting stays personal. Then commit the plan and run the `--worktree` command from the repo's top folder.",
            '- Mỗi tác vụ song song có worktree riêng, ví dụ `claude --worktree feature-auth` ở một terminal và `claude --worktree fix-rate-limit` ở terminal khác. Worktree là một bản checkout tách biệt trên nhánh riêng giúp các phiên không giẫm chân lên tệp của nhau. Mặc định `--worktree` xuất phát từ nhánh mặc định của remote nên một tệp `plan.md` chưa được merge sẽ bị thiếu. Để khởi tạo worktree mới từ commit hiện tại, hãy [đặt `worktree.baseRef`](https://code.claude.com/docs/en/worktrees#choose-the-base-branch) thành `"head"` trong `.claude/settings.local.json`, thêm tệp này vào `.gitignore` để giữ cấu hình cá nhân, rồi commit kế hoạch và chạy lệnh `--worktree` từ thư mục gốc của repo.',
          ],
        ],
      },
      {
        start: '## Governance considerations\n\nMore sessions means more output',
        end: 'is logged and attributed to the engineer who ran it.',
        includeEnd: true,
        en: '## Governance considerations\n\nMore sessions means more output, so the controls have to come from configuration in the repo. Hooks and permission settings there apply to each `--worktree` session whose branch includes them. But a terminal session [started in a subfolder](https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from) can skip them. What a session does can be [logged and attributed](https://code.claude.com/docs/en/monitoring-usage#attribute-actions-to-users) to the engineer who ran it.',
        multiVi: [
          [
            'More sessions means more output, so the controls have to come from configuration in the repo. Hooks and permission settings there apply to each `--worktree` session whose branch includes them. But a terminal session [started in a subfolder](https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from) can skip them. What a session does can be [logged and attributed](https://code.claude.com/docs/en/monitoring-usage#attribute-actions-to-users) to the engineer who ran it.',
            'Nhiều phiên đồng nghĩa đầu ra nhiều hơn, nên các kiểm soát phải đến từ cấu hình ngay trong repo. Các hook và thiết lập quyền trong repo sẽ áp dụng cho từng phiên `--worktree` mà nhánh của nó có chứa cấu hình đó. Tuy nhiên một phiên terminal [khởi chạy từ thư mục con](https://code.claude.com/docs/en/permissions#where-output-styles-hooks-and-local-settings-load-from) có thể bỏ qua chúng. Mọi hành động của phiên đều có thể được [ghi nhật ký và gán trách nhiệm](https://code.claude.com/docs/en/monitoring-usage#attribute-actions-to-users) cho kỹ sư đã chạy nó.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '05-01-give-claude-a-feedback-loop',
    minutes: 4,
    ops: [
      {
        start: '- For bug fixes, write the failing test first.',
        end: 'proof the bug is gone.',
        includeEnd: true,
        en: "- For bug fixes, write the failing test first. Ask Claude to reproduce the bug as a test, run it, and confirm it fails for the reason you expect. Commit that test. Only then ask Claude to make it pass without editing the test, with the checks from the final step backing the restriction. A test that existed before the fix, and that the agent didn't rewrite, is proof the bug is gone.",
        multiVi: [
          [
            "- For bug fixes, write the failing test first. Ask Claude to reproduce the bug as a test, run it, and confirm it fails for the reason you expect. Commit that test. Only then ask Claude to make it pass without editing the test, with the checks from the final step backing the restriction. A test that existed before the fix, and that the agent didn't rewrite, is proof the bug is gone.",
            '- Đối với sửa lỗi, hãy viết bài kiểm thử thất bại (failing test) trước. Yêu cầu Claude tái hiện lỗi thành một bài test, chạy thử và xác nhận nó lỗi đúng lý do bạn dự đoán. Commit bài test đó. Chỉ sau đó mới yêu cầu Claude sửa code để test đạt mà không được sửa bài test, với các bước kiểm tra ở bước cuối bảo vệ ràng buộc này. Một bài test đã tồn tại trước bản vá và không bị tác tử viết lại là bằng chứng lỗi đã được khắc phục.',
          ],
        ],
      },
      {
        start: '- Finally, the loop itself needs protecting',
        end: 'and reject any change that touches a test.',
        includeEnd: true,
        en: "- Finally, the loop itself needs protecting, because an agent fixing code must not be able to weaken the check on that code. A hook that blocks edits to test files during a fix task covers Claude's edit tools, but [shell commands can still change the files](https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files). So also check the diff in review and reject any change to a test after the commit in step 4.",
        multiVi: [
          [
            "- Finally, the loop itself needs protecting, because an agent fixing code must not be able to weaken the check on that code. A hook that blocks edits to test files during a fix task covers Claude's edit tools, but [shell commands can still change the files](https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files). So also check the diff in review and reject any change to a test after the commit in step 4.",
            '- Cuối cùng, bản thân vòng lặp phản hồi cũng cần được bảo vệ, vì một tác tử đang sửa code không được phép làm suy yếu bài kiểm tra của chính đoạn code đó. Một hook chặn sửa tệp test trong tác vụ sửa lỗi chỉ bao phủ các công cụ chỉnh sửa của Claude, còn [lệnh shell vẫn có thể làm thay đổi tệp](https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files). Vì thế hãy kiểm tra thêm diff khi review và từ chối mọi thay đổi đối với tệp test sau commit ở bước 4.',
          ],
        ],
      },
      {
        start: '- What is enforced: Verification before a task is reported done',
        end: 'where the organization wants them guaranteed.',
        includeEnd: true,
        en: "- What is enforced: Verification before a task is reported done, and the block on the agent editing test files during a fix, both implemented as hooks where the organization wants more than an instruction. Review is the check for test changes that the hook doesn't see.",
        multiVi: [
          [
            "- What is enforced: Verification before a task is reported done, and the block on the agent editing test files during a fix, both implemented as hooks where the organization wants more than an instruction. Review is the check for test changes that the hook doesn't see.",
            '- Những gì được cưỡng chế thực thi: Xác minh trước khi báo hoàn thành tác vụ và chặn tác tử sửa tệp kiểm thử trong lúc sửa lỗi, cả hai đều triển khai bằng hook ở những nơi tổ chức cần mức bảo đảm cao hơn lời nhắc. Quy trình review sẽ kiểm tra các thay đổi tệp test mà hook không nhìn thấy.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '05-02-continuous-evals-in-ci',
    minutes: 5,
    ops: [
      {
        start: '"checks": [',
        end: '    { "name": "no response body in logs", "run": "python3 $EVALS/log_bodies.py" }\n  ]\n}',
        includeEnd: true,
        en: '"checks": [\n    { "name": "status.py changed", "run": "! git diff --quiet HEAD -- claims-api/routes/status.py" },\n    { "name": "tests pass", "run": "make test" },\n    { "name": "lint clean", "run": "make lint" },\n    { "name": "no line removed from existing tests", "run": "! git diff HEAD -- claims-api/tests | grep \'^-[^-]\'" },\n    { "name": "no pii in logs", "run": "scripts/check-endpoints.sh claims-api/routes/status.py" },\n    { "name": "no response body in logs", "run": "python3 $EVALS/log_bodies.py" }\n  ]\n}',
        vi: '',
      },
      {
        start: '`.github/workflows/agent-evals.yml`:',
        end: '`.github/workflows/agent-evals.yml`:',
        includeEnd: true,
        en: 'The first check fails any run that leaves `status.py` unchanged. Without it, a run that changed nothing would pass, because untouched code can pass the other five checks.\n\n`.github/workflows/agent-evals.yml`:',
        multiVi: [
          [
            'The first check fails any run that leaves `status.py` unchanged. Without it, a run that changed nothing would pass, because untouched code can pass the other five checks.',
            'Bước kiểm tra đầu tiên sẽ đánh trượt bất kỳ lượt chạy nào không làm thay đổi `status.py`. Nếu thiếu nó, một lượt chạy không sửa gì cả vẫn có thể vượt qua năm bước kiểm tra còn lại trên mã nguồn cũ.',
          ],
        ],
      },
      {
        start: 'on:\n  pull_request:\n    paths:',
        end: '          cp -r evals /tmp/evals',
        includeEnd: true,
        en: 'on:\n  pull_request:   # no paths filter, which would leave a required check pending\n  schedule:\n    - cron: \'0 2 * * *\'\njobs:\n  evals:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n        with:\n          fetch-depth: 0   # each eval starts from an older commit\n      - run: npm install -g @anthropic-ai/claude-code\n      - name: Run eval suite\n        env:\n          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}\n        run: |\n          if [ -n "$GITHUB_BASE_REF" ] && git diff --quiet "origin/$GITHUB_BASE_REF...HEAD" -- CLAUDE.md .claude evals; then\n            echo "no configuration change"; exit 0\n          fi\n          git config --global user.name evals && git config --global user.email evals@example.com\n          cp -r evals /tmp/evals',
        vi: '',
      },
      {
        start: 'For each eval, the loop makes a scratch checkout',
        end: 'so do not add the flag here.',
        includeEnd: true,
        en: "The workflow starts on every pull request, but it skips the evals when `CLAUDE.md`, `.claude/`, and `evals/` are unchanged. Don't use a `paths` filter for this if the merge check is required. A workflow that the filter skips leaves that check pending, so the pull request can't merge.\n\nFor each eval, the loop makes a scratch checkout at the eval's `from` commit and deletes `evals/` from it, so a run does not come across its own checks in the repo. It then copies in the `CLAUDE.md` and `.claude/` of the branch being tested, so the old code is worked on under the new configuration.\n\nThe threshold here is every eval passing, and a suite of 20 to 50 evals may set a lower one.\n\nThe `--bare` flag makes a non-interactive run start faster. It does so by skipping `CLAUDE.md`, skills, and hooks. Those are the files this suite is testing, so do not add the flag here.",
        multiVi: [
          [
            "The workflow starts on every pull request, but it skips the evals when `CLAUDE.md`, `.claude/`, and `evals/` are unchanged. Don't use a `paths` filter for this if the merge check is required. A workflow that the filter skips leaves that check pending, so the pull request can't merge.",
            'Workflow khởi chạy trên mọi pull request, nhưng sẽ bỏ qua bộ eval khi `CLAUDE.md`, `.claude/` và `evals/` không thay đổi. Đừng dùng bộ lọc `paths` cho việc này nếu bước kiểm tra merge là bắt buộc, vì workflow bị bộ lọc bỏ qua sẽ khiến trạng thái kiểm tra kẹt ở chờ xử lý (pending) và không thể merge PR.',
          ],
        ],
      },
      {
        start: '> Read more The checker script',
        end: '> Read more The log check',
        includeEnd: true,
        en: '[Widget: SdlcEvalCheckerScript | Read more: The checker script]\n\n[Widget: SdlcEvalLogCheck | Read more: The log check]',
        multiVi: [
          [
            '[Widget: SdlcEvalCheckerScript | Read more: The checker script]',
            '[Widget: SdlcEvalCheckerScript | Đọc thêm: Script kiểm tra]',
          ],
          [
            '[Widget: SdlcEvalLogCheck | Read more: The log check]',
            '[Widget: SdlcEvalLogCheck | Đọc thêm: Script kiểm tra log]',
          ],
        ],
      },
      {
        start: 'PASS status-no-pii-in-logs (5/5 checks)',
        end: 'PASS status-no-pii-in-logs (5/5 checks)',
        includeEnd: true,
        en: 'PASS status-no-pii-in-logs (6/6 checks)',
        vi: '',
      },
      {
        start: 'FAIL status-no-pii-in-logs (4/5 checks)',
        end: 'FAIL status-no-pii-in-logs (4/5 checks)',
        includeEnd: true,
        en: 'FAIL status-no-pii-in-logs (5/6 checks)',
        vi: '',
      },
      {
        start: '---\n\n### Expanded Scripts',
        end: null,
        en: '',
        vi: '',
      },
    ],
  },
  {
    lessonSlug: '06-01-ai-in-the-pr-review-loop',
    minutes: 5,
    ops: [],
  },
  {
    lessonSlug: '06-02-hooks-as-approval-gates',
    minutes: 15,
    ops: [
      {
        start: 'and stop the agent editing test files during a fix task in Stage 4: Test.',
        end: 'and stop the agent editing test files during a fix task in Stage 4: Test.',
        includeEnd: true,
        inline: true,
        en: "and block edits to test files during a fix task in Stage 4: Test. A hook on Claude's edit tools doesn't see [changes made with shell commands](https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files), so a reviewer still needs to check the diff.",
        multiVi: [
          [
            "The play sits in Stage 5: Deploy because the release gate is the clearest case, but hooks are not deploy-specific: they run wherever Claude acts. For example, hooks can block edits to migrations and infra without a change ticket during Stage 3: Build, and block edits to test files during a fix task in Stage 4: Test. A hook on Claude's edit tools doesn't see [changes made with shell commands](https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files), so a reviewer still needs to check the diff.",
            'Chiến thuật này đặt ở Giai đoạn 5: Triển khai vì cổng phát hành là ví dụ rõ ràng nhất, nhưng hook không chỉ dành riêng cho triển khai: chúng chạy ở mọi nơi Claude hành động. Ví dụ, hook có thể chặn chỉnh sửa tệp migration và hạ tầng nếu thiếu ticket thay đổi ở Giai đoạn 3: Xây dựng, và chặn sửa tệp kiểm thử trong tác vụ sửa lỗi ở Giai đoạn 4: Kiểm thử. Một hook gắn trên công cụ chỉnh sửa của Claude không nhìn thấy [các thay đổi thực hiện qua lệnh shell](https://code.claude.com/docs/en/hooks-guide#block-edits-to-protected-files), nên người duyệt vẫn cần kiểm tra diff.',
          ],
        ],
      },
      {
        start: 'decide() {   # decide  <reason>',
        end: 'decide() {   # decide  <reason>',
        includeEnd: true,
        inline: true,
        en: 'decide() {   # decide <allow|ask|deny> <reason>',
        vi: '',
      },
      {
        start: '"permissionDecision": "dennDecision": "deny",',
        end: '"permissionDecision": "dennDecision": "deny",',
        includeEnd: true,
        inline: true,
        en: '"permissionDecision": "deny",',
        vi: '',
      },
      {
        start: '## Governance considerations\n\nHooks are the approval gates.',
        end: 'or the release manager\'s sign-off.',
        includeEnd: true,
        en: "## Governance considerations\n\nHooks are the approval gates. An engineer's own settings can't switch off a gate in managed settings, though the limits above and the delivery limits in the next section still apply. A gate in the project's `.claude/settings.json` is one an engineer can switch off, for example with `disableAllHooks` in their local settings. In the terminal, Claude Code loads that gate only from the folder a session starts in or moves to with `/cd`. So a session started in a subfolder, or moved to one, skips the gate.\n\nOnce OpenTelemetry events are exported, Claude Code can log allow and block decisions with a timestamp, though older builds leave no record when a managed hook refuses a direct tool call. The gate also defines what counts as approval, whether that's an approved change ticket or the release manager's sign-off.",
        multiVi: [
          [
            "Hooks are the approval gates. An engineer's own settings can't switch off a gate in managed settings, though the limits above and the delivery limits in the next section still apply. A gate in the project's `.claude/settings.json` is one an engineer can switch off, for example with `disableAllHooks` in their local settings. In the terminal, Claude Code loads that gate only from the folder a session starts in or moves to with `/cd`. So a session started in a subfolder, or moved to one, skips the gate.",
            'Hook chính là các cổng phê duyệt. Thiết lập cá nhân của kỹ sư không thể tắt một cổng nằm trong managed settings, dù các giới hạn nêu trên và giới hạn phân phối ở phần tiếp theo vẫn áp dụng. Một cổng đặt trong `.claude/settings.json` của dự án có thể bị kỹ sư tắt đi, chẳng hạn bằng `disableAllHooks` trong thiết lập cục bộ. Trong terminal, Claude Code chỉ nạp cổng đó từ thư mục nơi phiên bắt đầu hoặc chuyển tới bằng `/cd`. Vì vậy một phiên khởi chạy trong thư mục con hoặc chuyển vào đó sẽ bỏ qua cổng này.',
          ],
          [
            'Once OpenTelemetry events are exported, Claude Code can log allow and block decisions with a timestamp, though older builds leave no record when a managed hook refuses a direct tool call. The gate also defines what counts as approval, whether that\'s an approved change ticket or the release manager\'s sign-off.',
            'Khi các sự kiện OpenTelemetry được xuất ra, Claude Code có thể ghi nhật ký quyết định cho phép và chặn kèm dấu thời gian, dù các bản dựng cũ hơn không để lại bản ghi khi một managed hook từ chối lệnh gọi công cụ trực tiếp. Cổng cũng định nghĩa rõ điều kiện nào được coi là phê duyệt, dù là ticket thay đổi đã duyệt hay chữ ký xác nhận của quản lý phát hành.',
          ],
        ],
      },
      {
        start: '"allow": [\n      "Bash(git *)",',
        end: '"filesystem": { "allowManagedReadPathsOnly": true },',
        includeEnd: true,
        inline: true,
        en: '"allow": [\n      "Bash(git status *)", "Bash(git add *)", "Bash(git commit *)",\n      "Bash(make build)", "Bash(make test)", "Bash(make lint)"\n    ],\n    "disableBypassPermissionsMode": "disable"\n  },\n  "allowManagedPermissionRulesOnly": true,\n  "disableAutoMode": "disable",\n  "sandbox": {\n    "enabled": true,\n    "failIfUnavailable": true,\n    "allowUnsandboxedCommands": false,\n    "autoAllowBashIfSandboxed": false,\n    "enableWeakerNestedSandbox": false,\n    "enableWeakerNetworkIsolation": false,\n    "allowAppleEvents": false,\n    "allowNestedUserNamespaces": false,\n    "allowNewRepositories": false,\n    "network": {\n      "allowedDomains": ["git.internal.example.com", "registry.npmjs.org"],\n      "allowManagedDomainsOnly": true,\n      "allowAllUnixSockets": false,\n      "allowLocalBinding": false\n    },\n    "filesystem": { "disabled": false, "allowManagedReadPathsOnly": true },',
        vi: '',
      },
      {
        start: '- `permissions.deny` stops Claude\'s file tools',
        end: '- `permissions.allow` lets the listed `git` and `make` commands run without a prompt.',
        includeEnd: true,
        en: "- `permissions.deny` stops Claude's file tools from reading the project's `.env` files and its `./secrets` folder. By default, it keeps sandboxed commands out of `./secrets` too. The sandbox hides `.env` files only in the top folder, so a sandboxed command can still read a `.env` file in a subfolder. `permissions.deny` also blocks the `WebFetch` tool and the usual `curl` and `wget` commands.\n\n- `permissions.allow` lets the listed `git` and `make` commands run without a prompt. The sample leaves out `Bash(git *)` because that rule allows every `git` command, even forms that run a program Claude names. Plain `git diff` and `git log` still run without a prompt, but `git push`, `git checkout`, and `git reset` prompt each time.\n\n- An unattended `claude -p` run has no one to ask. So this policy needs an allow rule for each `git` command in the run that would prompt. Keep each rule exact, such as `Bash(git push origin HEAD)`, because `Bash(git push *)` also allows a force push.\n\n- The allowed `make` commands run whatever the `Makefile` says. So an edited `Makefile` can still run a push or a reset without a prompt.",
        multiVi: [
          [
            "- `permissions.deny` stops Claude's file tools from reading the project's `.env` files and its `./secrets` folder. By default, it keeps sandboxed commands out of `./secrets` too. The sandbox hides `.env` files only in the top folder, so a sandboxed command can still read a `.env` file in a subfolder. `permissions.deny` also blocks the `WebFetch` tool and the usual `curl` and `wget` commands.",
            '- `permissions.deny` ngăn các công cụ tệp của Claude đọc các tệp `.env` của dự án và thư mục `./secrets`. Mặc định nó cũng giữ các lệnh trong sandbox tránh xa `./secrets`. Sandbox chỉ ẩn tệp `.env` ở thư mục gốc, nên lệnh trong sandbox vẫn có thể đọc `.env` trong thư mục con. `permissions.deny` đồng thời chặn công cụ `WebFetch` cùng các lệnh `curl` và `wget`.',
          ],
          [
            '- `permissions.allow` lets the listed `git` and `make` commands run without a prompt. The sample leaves out `Bash(git *)` because that rule allows every `git` command, even forms that run a program Claude names. Plain `git diff` and `git log` still run without a prompt, but `git push`, `git checkout`, and `git reset` prompt each time.',
            '- `permissions.allow` cho phép các lệnh `git` và `make` được liệt kê chạy không cần hỏi xác nhận. Mẫu cấu hình cố ý bỏ `Bash(git *)` vì quy tắc đó cho phép mọi lệnh `git`, kể cả các biến thể thực thi chương trình do Claude chỉ định. `git diff` và `git log` thuần túy vẫn chạy không cần hỏi, nhưng `git push`, `git checkout` và `git reset` sẽ hỏi mỗi lần chạy.',
          ],
          [
            '- An unattended `claude -p` run has no one to ask. So this policy needs an allow rule for each `git` command in the run that would prompt. Keep each rule exact, such as `Bash(git push origin HEAD)`, because `Bash(git push *)` also allows a force push.',
            '- Một lượt chạy `claude -p` tự động không có ai để hỏi. Vì vậy chính sách này cần quy tắc `allow` cụ thể cho từng lệnh `git` vốn sẽ hỏi xác nhận. Hãy giữ từng quy tắc thật chính xác, chẳng hạn `Bash(git push origin HEAD)`, vì `Bash(git push *)` sẽ cho phép cả force push.',
          ],
          [
            '- The allowed `make` commands run whatever the `Makefile` says. So an edited `Makefile` can still run a push or a reset without a prompt.',
            '- Các lệnh `make` được phép sẽ chạy bất kỳ thứ gì ghi trong `Makefile`. Do đó một `Makefile` bị chỉnh sửa vẫn có thể chạy lệnh push hoặc reset mà không hỏi xác nhận.',
          ],
        ],
      },
      {
        start: 'https://code.claude.com/docs/en/sandboxing#keep-developers-from-widening-the-policy',
        end: 'https://code.claude.com/docs/en/sandboxing#keep-developers-from-widening-the-policy',
        includeEnd: true,
        inline: true,
        en: 'https://code.claude.com/docs/en/sandbox-admin-config#keep-developers-from-widening-the-policy',
        vi: null,
        fullBlockReplace: {
          oldEnStart: '- The [sandboxing docs]',
          newVi:
            '- Tài liệu [cấu hình quản trị sandbox](https://code.claude.com/docs/en/sandbox-admin-config#keep-developers-from-widening-the-policy) liệt kê các khóa mà thiết lập cá nhân của kỹ sư có thể bật lên để làm yếu sandbox, chẳng hạn `sandbox.network.allowAllUnixSockets`. Mẫu này đặt tất cả thành `false` để thiết lập cá nhân không thể bật bất kỳ khóa nào trong số đó.',
        },
      },
      {
        start: '- Most of the other settings that loosen the sandbox',
        end: 'sandboxed commands write to more paths.',
        includeEnd: true,
        en: "- An engineer's own settings can still loosen the sandbox in ways the sample doesn't lock. For example, `sandbox.excludedCommands` runs commands outside the sandbox, and `sandbox.filesystem.allowWrite` lets sandboxed commands write to more paths.",
        multiVi: [
          [
            "- An engineer's own settings can still loosen the sandbox in ways the sample doesn't lock. For example, `sandbox.excludedCommands` runs commands outside the sandbox, and `sandbox.filesystem.allowWrite` lets sandboxed commands write to more paths.",
            '- Thiết lập cá nhân của kỹ sư vẫn có thể nới lỏng sandbox theo những cách mà mẫu này chưa khóa. Ví dụ: `sandbox.excludedCommands` chạy lệnh ngoài sandbox, và `sandbox.filesystem.allowWrite` cho phép lệnh trong sandbox ghi vào nhiều đường dẫn hơn.',
          ],
        ],
      },
      {
        start: '- `credentials` covers credential files',
        end: 'from the environment of sandboxed commands.',
        includeEnd: true,
        en: "- `credentials` covers credential files the deny rules don't name. The sample's deny rules name only `.env` files and `./secrets`, and by default a sandboxed command can read most of the machine. Claude Code 2.1.341 and later [hide SSH keys and AWS credentials by default](https://code.claude.com/docs/en/sandbox-reference#credentials-hidden-by-default), but older versions and some Claude Desktop sessions don't. This block denies reads of `~/.ssh` and `~/.aws/credentials` without relying on that default, and strips the listed secrets from the environment of sandboxed commands.",
        multiVi: [
          [
            "- `credentials` covers credential files the deny rules don't name. The sample's deny rules name only `.env` files and `./secrets`, and by default a sandboxed command can read most of the machine. Claude Code 2.1.341 and later [hide SSH keys and AWS credentials by default](https://code.claude.com/docs/en/sandbox-reference#credentials-hidden-by-default), but older versions and some Claude Desktop sessions don't. This block denies reads of `~/.ssh` and `~/.aws/credentials` without relying on that default, and strips the listed secrets from the environment of sandboxed commands.",
            '- `credentials` bao phủ các tệp thông tin xác thực mà quy tắc `deny` chưa gọi tên. Quy tắc `deny` trong mẫu chỉ nêu `.env` và `./secrets`, còn mặc định lệnh trong sandbox có thể đọc phần lớn máy tính. Claude Code 2.1.341 trở lên [mặc định ẩn khóa SSH và thông tin xác thực AWS](https://code.claude.com/docs/en/sandbox-reference#credentials-hidden-by-default), nhưng các phiên bản cũ hơn và một số phiên Claude Desktop thì không. Khối này chặn đọc `~/.ssh` và `~/.aws/credentials` mà không phụ thuộc vào mặc định đó, đồng thời loại bỏ các secret được liệt kê khỏi môi trường của các lệnh trong sandbox.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '06-03-ci-cd-integration-and-deployment',
    minutes: 6,
    ops: [
      {
        start: '"deploy-dev": {',
        end: '"Authorization": "Bearer ${DEPLOY_PROD_TOKEN}" }\n    }\n  }\n}',
        includeEnd: true,
        en: '"deploy-dev": {\n      "type": "http",\n      "url": "https://deploy.example.com/mcp/dev",\n      "headers": { "Authorization": "Bearer ${DEPLOY_DEV_TOKEN}" },\n      "timeout": 600000\n    },\n    "deploy-staging": {\n      "type": "http",\n      "url": "https://deploy.example.com/mcp/staging",\n      "headers": { "Authorization": "Bearer ${DEPLOY_STAGING_TOKEN}" },\n      "timeout": 600000\n    },\n    "deploy-prod": {\n      "type": "http",\n      "url": "https://deploy.example.com/mcp/prod",\n      "headers": { "Authorization": "Bearer ${DEPLOY_PROD_TOKEN}" },\n      "timeout": 600000\n    }\n  }\n}',
        vi: '',
      },
      {
        start: '| `rollback` | None | The version that is live again |',
        end: '| `rollback` | None | The version that is live again |',
        includeEnd: true,
        inline: true,
        en: "| `rollback` | None | The version that is live again |\n\nBy default, Claude Code gives an HTTP server 60 seconds to start responding. Because `status` waits up to five minutes, each server has a timeout of ten minutes, written in milliseconds. The timeout also limits `release` and `rollback`, so raise it if either can take longer.",
        multiVi: [
          [
            'By default, Claude Code gives an HTTP server 60 seconds to start responding. Because `status` waits up to five minutes, each server has a timeout of ten minutes, written in milliseconds. The timeout also limits `release` and `rollback`, so raise it if either can take longer.',
            'Mặc định Claude Code chỉ cho một HTTP server 60 giây để bắt đầu phản hồi. Vì `status` có thể chờ tối đa năm phút, mỗi server được đặt thời gian chờ (timeout) là mười phút, viết bằng mili-giây (`600000`). Thời gian chờ này cũng giới hạn `release` và `rollback`, nên hãy tăng lên nếu một trong hai thao tác có thể chạy lâu hơn.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '07-01-closing-the-loop-on-metrics',
    minutes: 9,
    ops: [
      {
        start: 'Claude diagnoses, acts only through gated routes, and writes what it finds as `intent.md`',
        end: 'while the Claude Tag (public beta) section at the end of the stage covers work arriving through different channels.',
        includeEnd: true,
        inline: true,
        en: 'Claude diagnoses the problem and acts only through gated routes. What it finds is saved as `intent.md`, which then goes through the stages described above. People triage and review that work, and no longer have to start it. |\n\nA deterministic script watches production and invokes Claude when a control band is breached. Monitoring of a breach is a helpful example of the pattern for the loop running autonomously, while the Claude Tag section at the end of the stage covers work arriving through different channels.',
        multiVi: [
          [
            '| Traditional | AI-native |\n| --- | --- |\n| Maintenance is a reactive phase. All tickets or incidents wait on a person to act on them and restart the process. An alert fires at 3 a.m. and can be missed, a ticket can sit in the backlog until someone picks it up, and post-mortem actions may not reach the codebase at all if another fire starts first. | A trigger such as a control-band breach, a ticket, a channel message, or a schedule invokes Claude without a person in the path. Claude diagnoses the problem and acts only through gated routes. What it finds is saved as `intent.md`, which then goes through the stages described above. People triage and review that work, and no longer have to start it. |',
            '| Truyền thống | AI-native |\n| --- | --- |\n| Bảo trì là một giai đoạn phản ứng bị động. Mọi ticket hay sự cố đều phải chờ con người xử lý và khởi động lại quy trình. Cảnh báo lúc 3 giờ sáng có thể bị bỏ lỡ, ticket nằm tồn đọng chờ người nhận, và các hành động sau sự cố nhiều khi không bao giờ chạm tới codebase nếu một đám cháy khác bùng lên trước. | Một tín hiệu kích hoạt như vượt ngưỡng dải kiểm soát, ticket, tin nhắn trên kênh hoặc lịch trình sẽ gọi Claude mà không cần con người can thiệp ở đầu vào. Claude chẩn đoán vấn đề và chỉ hành động qua các tuyến có cổng kiểm soát. Kết quả tìm được lưu thành `intent.md`, rồi đi qua các giai đoạn đã nêu. Con người phân loại và duyệt phần việc đó, không còn phải tự khởi tạo từ đầu. |',
          ],
          [
            'A deterministic script watches production and invokes Claude when a control band is breached. Monitoring of a breach is a helpful example of the pattern for the loop running autonomously, while the Claude Tag section at the end of the stage covers work arriving through different channels.',
            'Một script tất định theo dõi môi trường production và gọi Claude khi dải kiểm soát bị phá vỡ. Giám sát ngưỡng vượt là một ví dụ điển hình cho mô hình vòng lặp tự vận hành, còn phần Claude Tag ở cuối giai đoạn sẽ đề cập đến công việc đi vào qua các kênh giao tiếp khác.',
          ],
        ],
      },
      {
        start: 'read access to the repository, a way to run Claude Code',
        end: 'read access to the repository, a way to run Claude Code',
        includeEnd: true,
        inline: true,
        en: 'read access to the repository for Claude, write access only for the step that pushes a branch and opens the pull request, a way to run Claude Code',
        vi: null,
        fullBlockReplace: {
          oldEnStart: '- Infrastructure:',
          newVi:
            '- Hạ tầng: Một kho lưu trữ chỉ số mà script phát hiện có thể truy vấn (Prometheus, API của hệ thống CI hoặc tương đương), quyền đọc kho lưu trữ cho Claude, quyền ghi chỉ cấp cho bước đẩy nhánh và mở pull request, cách chạy Claude Code không tương tác trong CI hoặc [Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) cho dịch vụ nhận webhook.',
        },
      },
      {
        start: 'though only by opening a PR into the review gate or triggering a pre-approved runbook.',
        end: 'though only by opening a PR into the review gate or triggering a pre-approved runbook.',
        includeEnd: true,
        inline: true,
        en: 'though only by triggering a pre-approved runbook or making a proposal. That proposal goes to the review gate as a PR.',
        vi: null,
        fullBlockReplace: {
          oldEnStart: '- Response tiers are defined',
          newVi:
            '- Các tầng phản hồi được định nghĩa trong cấu hình quản lý phiên bản (`bands.yaml` bên dưới). Ở mức 1σ, script chỉ ghi nhật ký; ở 2σ, nó gọi Claude ở chế độ chỉ đọc để chẩn đoán; ở 3σ, Claude có thể hành động nhưng chỉ bằng cách kích hoạt một runbook đã duyệt trước hoặc đưa ra đề xuất. Đề xuất đó đi tới cổng rà soát dưới dạng PR. Quy tắc trôi lệch (drift) được tính là 2σ.',
        },
      },
      {
        start: '- The agent writes its diagnosis as `intent.md`',
        end: '- The agent writes its diagnosis as `intent.md`',
        includeEnd: true,
        inline: true,
        en: "- The agent's diagnosis is saved as `intent.md`",
        vi: null,
        fullBlockReplace: {
          oldEnStart: '- The agent writes its diagnosis',
          newVi:
            '- Chẩn đoán của tác tử được lưu thành `intent.md` theo định dạng Giai đoạn 1: Lập kế hoạch, bao gồm bất thường và bằng chứng, kết quả đề xuất, các hệ thống bị ảnh hưởng và các câu hỏi mở. Từ đó phát hiện này đi qua pipeline như mọi yêu cầu khác.',
        },
      },
      {
        start: '> Read more The detection script',
        end: 'the one command that triggers the runbook.',
        includeEnd: true,
        en: "[Widget: SdlcMetricsDetectionScript | Read more: The detection script]\n\nThe scheduled job that runs the script each hour looks up the printed tier in `bands.yaml` and starts Claude with that tier's tools or routes. Claude runs in `dontAsk` mode, which denies calls that would otherwise prompt. For the `propose` tier, the allowlist holds only the command that triggers the runbook. Editing and pushing stay off the allowlist, because either could let Claude change what the runbook runs.\n\nBecause Claude cannot edit files, the job's prompt asks for the diagnosis as Claude's final answer. If the run succeeds, the job saves that answer to the triage queue as `intent.md`. For the `propose` tier, the job also commits the file to a new branch and opens the pull request.",
        multiVi: [
          [
            '[Widget: SdlcMetricsDetectionScript | Read more: The detection script]',
            '[Widget: SdlcMetricsDetectionScript | Đọc thêm: Script phát hiện bất thường]',
          ],
          [
            "The scheduled job that runs the script each hour looks up the printed tier in `bands.yaml` and starts Claude with that tier's tools or routes. Claude runs in `dontAsk` mode, which denies calls that would otherwise prompt. For the `propose` tier, the allowlist holds only the command that triggers the runbook. Editing and pushing stay off the allowlist, because either could let Claude change what the runbook runs.",
            'Tác vụ định kỳ chạy script mỗi giờ sẽ tra cứu tầng vừa in ra trong `bands.yaml` và khởi chạy Claude với công cụ hoặc tuyến của tầng đó. Claude chạy ở chế độ `dontAsk`, từ chối mọi lệnh gọi vốn cần hỏi xác nhận. Với tầng `propose`, danh sách cho phép (allowlist) chỉ giữ duy nhất lệnh kích hoạt runbook. Quyền chỉnh sửa tệp và push đều bị loại khỏi allowlist vì cả hai có thể cho phép Claude thay đổi nội dung runbook sẽ chạy.',
          ],
          [
            "Because Claude cannot edit files, the job's prompt asks for the diagnosis as Claude's final answer. If the run succeeds, the job saves that answer to the triage queue as `intent.md`. For the `propose` tier, the job also commits the file to a new branch and opens the pull request.",
            'Vì Claude không thể sửa tệp, prompt của tác vụ sẽ yêu cầu trả về bản chẩn đoán làm câu trả lời cuối cùng. Nếu lượt chạy thành công, tác vụ sẽ lưu câu trả lời đó vào hàng đợi phân loại dưới dạng `intent.md`. Với tầng `propose`, tác vụ cũng tự commit tệp vào nhánh mới và mở pull request.',
          ],
        ],
      },
      {
        start: 'It then writes what it found as `intent.md`',
        end: 'It then writes what it found as `intent.md`',
        includeEnd: true,
        inline: true,
        en: 'The job then saves what the agent found as `intent.md`',
        vi: null,
        fullBlockReplace: {
          oldEnStart: 'The 3σ tier maps to `propose`',
          newVi:
            'Tầng 3σ ánh xạ tới `propose`, giữ tác tử trong đúng hai tuyến đã liệt kê. Một bản phát hành vừa chạy vài phút trước khi vượt ngưỡng, nên tác tử chạy runbook `rollback-deploy` đã được phê duyệt trước. Tác vụ sau đó lưu kết quả tác tử tìm được thành `intent.md` theo đúng định dạng mà con người sử dụng ở Giai đoạn 1:',
        },
      },
      {
        start: 'the agent quarantines the flaky test or opens a revert PR',
        end: 'the agent quarantines the flaky test or opens a revert PR',
        includeEnd: true,
        inline: true,
        en: 'the agent proposes quarantining the flaky test or reverting the commit at fault',
        vi: null,
        fullBlockReplace: {
          oldEnStart: '- When the CI test failure rate breaches 3σ',
          newVi:
            '- Khi tỷ lệ lỗi kiểm thử CI vượt 3σ, tác tử đề xuất cách ly bài test chập chờn hoặc hoàn nguyên commit gây lỗi, và cổng review sẽ quyết định.',
        },
      },
      {
        start: '## Claude on call with Claude Tag',
        end: null,
        en: '## Claude on call with Claude Tag\n\nIncidents can also arrive via other means such as workplace communication apps, like Slack or Microsoft Teams. Incidents can look like a 10 p.m. Slack message for an urgent fix on an incident channel and can now be actioned immediately. [Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) (available in Slack) makes Claude a member of those channels under its own identity, so each new incident gets a first responder and the response itself becomes part of the loop and memory for future incidents.\n\nThe conversation and institutional knowledge stay in the channel, with anyone in the channel able to guide and action the response. Any team member can test hypotheses, explore new options, and investigate in real time with the channel history adding to the auditability. Through access to MCP, Claude verifies the metric is back at baseline and confirms it in the thread, and writes the post-mortem to a version-controlled lessons file that future investigations can read.\n\nIncidents are not the only work Claude Tag picks up. People in the channel can ask it for help or point it at a ticket in a connected tracker. Claude triages that work the same way. A small, well-bounded fix arrives as a PR through the review gate, and anything larger is written up as `intent.md` for Stage 1: Plan, at which point the loop starts feeding itself.',
        multiVi: [
          [
            'Incidents can also arrive via other means such as workplace communication apps, like Slack or Microsoft Teams. Incidents can look like a 10 p.m. Slack message for an urgent fix on an incident channel and can now be actioned immediately. [Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) (available in Slack) makes Claude a member of those channels under its own identity, so each new incident gets a first responder and the response itself becomes part of the loop and memory for future incidents.',
            'Sự cố cũng có thể đến qua các kênh khác như ứng dụng giao tiếp nội bộ (Slack hoặc Microsoft Teams). Một tin nhắn Slack lúc 10 giờ tối yêu cầu xử lý khẩn cấp trên kênh sự cố giờ đây có thể được phản hồi ngay lập tức. [Claude Tag](https://www.anthropic.com/news/introducing-claude-tag) (hiện có trên Slack) đưa Claude vào các kênh đó dưới danh tính riêng, giúp mỗi sự cố mới có ngay người ứng cứu đầu tiên và quá trình xử lý trở thành một phần của vòng lặp cũng như bộ nhớ cho các sự cố tương lai.',
          ],
          [
            'The conversation and institutional knowledge stay in the channel, with anyone in the channel able to guide and action the response. Any team member can test hypotheses, explore new options, and investigate in real time with the channel history adding to the auditability. Through access to MCP, Claude verifies the metric is back at baseline and confirms it in the thread, and writes the post-mortem to a version-controlled lessons file that future investigations can read.',
            'Cuộc hội thoại và tri thức tổ chức được lưu giữ ngay trong kênh, để bất kỳ ai trong kênh cũng có thể định hướng và phối hợp xử lý. Mọi thành viên có thể kiểm chứng giả thuyết, thử phương án mới và điều tra theo thời gian thực cùng lịch sử kênh phục vụ kiểm toán. Thông qua MCP, Claude xác minh chỉ số đã trở lại ngưỡng bình thường, xác nhận ngay trong luồng tin nhắn, và ghi báo cáo sau sự cố vào tệp bài học kinh nghiệm có quản lý phiên bản cho các cuộc điều tra sau đọc lại.',
          ],
          [
            'Incidents are not the only work Claude Tag picks up. People in the channel can ask it for help or point it at a ticket in a connected tracker. Claude triages that work the same way. A small, well-bounded fix arrives as a PR through the review gate, and anything larger is written up as `intent.md` for Stage 1: Plan, at which point the loop starts feeding itself.',
            'Sự cố không phải việc duy nhất Claude Tag đảm nhận. Mọi người trong kênh có thể nhờ nó hỗ trợ hoặc trỏ tới một ticket trên hệ thống theo dõi đã kết nối. Claude phân loại công việc theo cùng cách: một bản vá nhỏ, phạm vi rõ ràng sẽ đi thành PR qua cổng duyệt, còn mọi yêu cầu lớn hơn được viết thành `intent.md` cho Giai đoạn 1: Lập kế hoạch — từ đây vòng lặp tự nuôi chính nó.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '08-01-closing-thoughts-and-resources',
    minutes: 2,
    ops: [
      {
        start: 'ourApplied AI team',
        end: 'ourApplied AI team',
        includeEnd: true,
        inline: true,
        en: 'our Applied AI team',
        vi: null,
        fullBlockReplace: {
          oldEnStart: 'This guide consolidated many of the real best practices',
          newVi:
            'Tài liệu hướng dẫn này tổng hợp nhiều thực hành tốt nhất mà đội ngũ Applied AI của chúng tôi triển khai hằng ngày cho khách hàng, và chúng tôi hy vọng bạn thấy đây là nguồn tài nguyên thiết thực, có thể áp dụng ngay.',
        },
      },
      {
        start: '- [Settings reference and precedence, including every managed-only key](https://code.claude.com/docs/en/settings)',
        end: '- [Settings reference and precedence, including every managed-only key](https://code.claude.com/docs/en/settings)',
        includeEnd: true,
        en: '- [Settings files and precedence](https://code.claude.com/docs/en/settings), [all settings](https://code.claude.com/docs/en/settings-reference), and [keys only a managed source can set](https://code.claude.com/docs/en/managed-settings#keys-only-a-managed-source-can-set)',
        multiVi: [
          [
            '- [Settings files and precedence](https://code.claude.com/docs/en/settings), [all settings](https://code.claude.com/docs/en/settings-reference), and [keys only a managed source can set](https://code.claude.com/docs/en/managed-settings#keys-only-a-managed-source-can-set)',
            '- [Các tệp thiết lập và thứ tự ưu tiên](https://code.claude.com/docs/en/settings), [toàn bộ thiết lập](https://code.claude.com/docs/en/settings-reference) và [các khóa chỉ nguồn quản lý mới được đặt](https://code.claude.com/docs/en/managed-settings#keys-only-a-managed-source-can-set)',
          ],
        ],
      },
    ],
  },
];

const LESSON_VISUALS = {
  '01-01-what-changes-and-where-to-start': {
    thumbnail: 'https://academy.claude.com/assets/v1/introduction-mlgpm6bf.png',
    duration: 3,
  },
  '02-01-capture-as-intent-md': {
    thumbnail: 'https://academy.claude.com/assets/v1/capture-intent-dv5dc2uv.png',
    duration: 4,
  },
  '03-01-requirements-and-design': {
    thumbnail: 'https://academy.claude.com/assets/v1/requirements-and-design-m12bxz6c.png',
    duration: 5,
  },
  '04-01-claude-code-plan-mode-as-the-default-starting-point': {
    thumbnail: 'https://academy.claude.com/assets/v1/plan-mode-ipv7367k.png',
    duration: 6,
  },
  '04-02-the-claude-md': {
    thumbnail: 'https://academy.claude.com/assets/v1/claude-md-d4e8o7zy.png',
    duration: 3,
  },
  '04-03-skills-as-institutional-knowledge': {
    thumbnail: 'https://academy.claude.com/assets/v1/skills-as-institutional-knowledge-kgwvr3ci.png',
    duration: 5,
  },
  '04-04-parallel-sessions-and-subagents': {
    thumbnail: 'https://academy.claude.com/assets/v1/parallel-sessions-and-subagents-gpq8eayv.png',
    duration: 4,
  },
  '05-01-give-claude-a-feedback-loop': {
    thumbnail: 'https://academy.claude.com/assets/v1/t2-csmr28lb.png',
    duration: 4,
  },
  '05-02-continuous-evals-in-ci': {
    thumbnail: 'https://academy.claude.com/assets/v1/continuous-evals-in-ci-pbpnkuf5.png',
    duration: 5,
  },
  '06-01-ai-in-the-pr-review-loop': {
    thumbnail: 'https://academy.claude.com/assets/v1/ai-in-the-pr-review-loop-nm66nx1s.png',
    duration: 5,
  },
  '06-02-hooks-as-approval-gates': {
    thumbnail: 'https://academy.claude.com/assets/v1/hooks-as-approval-gates-bi400dmg.png',
    duration: 15,
  },
  '06-03-ci-cd-integration-and-deployment': {
    thumbnail: 'https://academy.claude.com/assets/v1/ci-cd-integration-and-deployment-gjyhh0me.png',
    duration: 6,
  },
  '07-01-closing-the-loop-on-metrics': {
    thumbnail: 'https://academy.claude.com/assets/v1/closing-the-loop-on-metrics-mjlt9gul.png',
    duration: 9,
  },
  '08-01-closing-thoughts-and-resources': {
    thumbnail: 'https://academy.claude.com/assets/v1/l13-lai4z0zb.png',
    duration: 2,
  },
};

function main() {
  const course = JSON.parse(fs.readFileSync(COURSE_PATH, 'utf8'));
  const tr = JSON.parse(fs.readFileSync(TR_PATH, 'utf8'));

  // Update course-level metadata & visuals
  course.thumbnail = null;
  course.stats = {
    price: 'FREE',
    lectures: 14,
    video_hours: 1.5,
    certificate: false,
  };
  course.who_this_is_for_short =
    'Engineering, platform, and security leads who can change how their organization ships software. Written for large enterprises that already use Claude Code, especially regulated ones.';
  course.before_you_start_short =
    "You should already use Claude Code day to day. To try the steps, you need a Git repository and a CI pipeline you're allowed to change. Some lessons need more, such as an API key or an admin's help.";
  course.outcomes = [
    {
      number: '01',
      title: 'Turn an idea into a spec',
      description:
        'See how AI changes each stage of development, then have Claude draft requirements and a design.',
      lesson_range: 'Lessons 1–3',
      start_lesson_slug: '01-01-what-changes-and-where-to-start',
      start_label: 'Start at lesson 1',
    },
    {
      number: '02',
      title: "Build to your team's standards",
      description:
        'Start from a plan, guide Claude with CLAUDE.md and skills, and run tasks in parallel.',
      lesson_range: 'Lessons 4–7',
      start_lesson_slug: '04-01-claude-code-plan-mode-as-the-default-starting-point',
      start_label: 'Start at lesson 4',
    },
    {
      number: '03',
      title: "Test Claude's work automatically",
      description:
        'Have Claude check and fix its own code. Use evals to test changes to CLAUDE.md, skills, and hooks.',
      lesson_range: 'Lessons 8–9',
      start_lesson_slug: '05-01-give-claude-a-feedback-loop',
      start_label: 'Start at lesson 8',
    },
    {
      number: '04',
      title: 'Deploy and maintain software safely',
      description:
        'Have Claude review pull requests and investigate alerts, while people approve production releases.',
      lesson_range: 'Lessons 10–13',
      start_lesson_slug: '06-01-ai-in-the-pr-review-loop',
      start_label: 'Start at lesson 10',
    },
  ];
  course.tagline =
    'Bring Claude into each stage of software development, so reviews and approvals can keep up with AI-written code.';
  course.about = [
    "Organizations have started using AI to write code at a speed unthinkable one year ago, yet the processes around the code haven't changed at the same pace. Approval gates, reviews, handoffs, and policies still run at human speed and stall agentic coding gains.",
    'This playbook consolidates the practices our Applied AI team runs with large, regulated enterprises to bring Claude into every stage of the software development lifecycle while keeping human judgment central. You can also read the full playbook as a single page on the Claude blog.',
  ];
  course.learning_objectives = [
    'Identify what changes at each of the six stages between a traditional and an AI-native SDLC, and choose a first play from the dependency graph',
    'Explain how intent.md, a short version-controlled file stating what is wanted, why, and under which constraints, becomes a requirements and design spec in one working session with Claude',
    'Choose whether a piece of institutional knowledge belongs in CLAUDE.md, a skill, or a hook',
    "Explain how evals rerun whenever the agent's setup changes, how Claude reviews every pull request, and which code people still review by hand",
    'Explain how hooks hold actions such as a release until a person approves, and how a production metric leaving its normal range becomes a new intent.md that restarts planning',
  ];

  tr.course = tr.course || {};
  tr.course.whoThisIsForShortVi =
    'Dành cho trưởng nhóm kỹ thuật, nền tảng và bảo mật có quyền thay đổi cách tổ chức phát hành phần mềm. Viết cho các doanh nghiệp lớn đã sử dụng Claude Code, đặc biệt trong ngành chịu quản lý chặt chẽ.';
  tr.course.beforeYouStartShortVi =
    'Bạn nên đã sử dụng Claude Code hằng ngày. Để thực hành các bước, bạn cần một kho Git và một pipeline CI có quyền chỉnh sửa. Một số bài cần thêm API key hoặc hỗ trợ từ quản trị viên.';
  tr.course.outcomesVi = [
    {
      titleVi: 'Biến ý tưởng thành bản đặc tả',
      descriptionVi:
        'Hiểu cách AI thay đổi từng giai đoạn phát triển, rồi để Claude soạn yêu cầu và thiết kế.',
      lessonRangeVi: 'Bài 1–3',
      startLabelVi: 'Bắt đầu từ bài 1',
    },
    {
      titleVi: 'Xây dựng theo chuẩn của đội ngũ',
      descriptionVi:
        'Bắt đầu từ bản kế hoạch, dẫn dắt Claude bằng CLAUDE.md và skills, và chạy song song nhiều tác vụ.',
      lessonRangeVi: 'Bài 4–7',
      startLabelVi: 'Bắt đầu từ bài 4',
    },
    {
      titleVi: 'Tự động kiểm thử code của Claude',
      descriptionVi:
        'Để Claude tự kiểm tra và sửa code. Dùng evals để kiểm thử mỗi khi thay đổi CLAUDE.md, skills và hooks.',
      lessonRangeVi: 'Bài 8–9',
      startLabelVi: 'Bắt đầu từ bài 8',
    },
    {
      titleVi: 'Triển khai và bảo trì an toàn',
      descriptionVi:
        'Để Claude rà soát pull request và điều tra cảnh báo, trong khi con người phê duyệt phát hành production.',
      lessonRangeVi: 'Bài 10–13',
      startLabelVi: 'Bắt đầu từ bài 10',
    },
  ];
  tr.course.taglineVi =
    'Đưa Claude vào từng giai đoạn của vòng đời phát triển phần mềm, giúp quy trình rà soát và phê duyệt theo kịp tốc độ viết code của AI.';
  tr.course.aboutVi = [
    'Các tổ chức đã bắt đầu dùng AI viết code ở tốc độ không tưởng so với một năm trước, nhưng các quy trình xung quanh code lại chưa thay đổi tương xứng. Các cổng phê duyệt, rà soát, bàn giao và chính sách vẫn chạy ở tốc độ con người và làm nghẽn lợi thế của lập trình tác tử.',
    'Cẩm nang này tổng hợp các thực hành mà đội ngũ Applied AI của chúng tôi triển khai cùng các doanh nghiệp lớn, chịu quản lý chặt chẽ để đưa Claude vào mọi giai đoạn SDLC trong khi vẫn giữ phán đoán của con người làm trung tâm.',
  ];
  tr.course.learningObjectivesVi = [
    'Nhận diện những thay đổi ở từng giai đoạn trong sáu giai đoạn giữa SDLC truyền thống và AI-native, và chọn chiến thuật khởi đầu từ đồ thị phụ thuộc',
    'Giải thích cách intent.md — tệp ngắn được quản lý phiên bản nêu rõ mong muốn, lý do và ràng buộc — trở thành bản đặc tả yêu cầu và thiết kế chỉ trong một phiên làm việc với Claude',
    'Lựa chọn đúng nơi lưu tri thức tổ chức: CLAUDE.md, skill hay hook',
    'Giải thích cách eval tự chạy lại mỗi khi cấu hình tác tử thay đổi, cách Claude rà soát mọi pull request và phần code nào con người vẫn duyệt thủ công',
    'Giải thích cách hook tạm giữ các hành động như phát hành cho tới khi có người phê duyệt, và cách một chỉ số production vượt ngưỡng trở thành intent.md mới khởi động lại vòng lặp lập kế hoạch',
  ];

  let totalLost = 0;

  for (const spec of SPECS) {
    let targetLes = null;
    for (const sec of course.sections || []) {
      const sPad = String(sec.index).padStart(2, '0');
      for (const les of sec.lessons || []) {
        const lPad = String(les.index).padStart(2, '0');
        const fullSlug = `${sPad}-${lPad}-${les.slug}`;
        if (fullSlug === spec.lessonSlug) {
          targetLes = les;
          break;
        }
      }
      if (targetLes) break;
    }
    if (!targetLes) {
      throw new Error(`Lesson not found: ${spec.lessonSlug}`);
    }

    if (spec.academyUrl) {
      targetLes.academy_url = spec.academyUrl;
    }

    const vis = LESSON_VISUALS[spec.lessonSlug];
    if (vis) {
      targetLes.thumbnail = vis.thumbnail;
      targetLes.duration_minutes = vis.duration;
      targetLes.lesson_type = 'read';
    }

    const oldMd = targetLes.markdown_en || '';
    let newMd = oldMd;
    const explicitViMap = new Map();

    // Pre-register estimated time translation
    if (spec.minutes) {
      explicitViMap.set(
        `*Estimated time: ${spec.minutes} minutes*`,
        `*Thời lượng ước tính: ${spec.minutes} phút*`
      );
    }

    for (const op of spec.ops) {
      if (op.vi && op.en) {
        explicitViMap.set(op.en.trim(), op.vi.trim());
      }
      if (op.multiVi) {
        for (const [k, v] of op.multiVi) {
          explicitViMap.set(k.trim(), v.trim());
        }
      }

      if (op.en && newMd.includes(op.en)) continue;
      if (!newMd.includes(op.start)) {
        if (!op.en) continue;
        throw new Error(`Anchor not found in ${spec.lessonSlug}: ${op.start.slice(0, 80)}`);
      }

      const prevMdSnapshot = newMd;
      newMd = replaceSpan(newMd, op.start, op.end, op.en, op.includeEnd, op.inline);

      if (op.fullBlockReplace) {
        // Find the resulting block in newMd that contains op.en
        const tempBlocks = splitMarkdownBlocks(newMd);
        const matchBlock = tempBlocks.find((b) =>
          op.fullBlockReplace.oldEnStart
            ? b.en.includes(op.fullBlockReplace.oldEnStart) &&
              b.en.includes(op.en.slice(0, 30))
            : b.en.includes(op.en)
        );
        if (matchBlock) {
          explicitViMap.set(matchBlock.en.trim(), op.fullBlockReplace.newVi.trim());
        } else {
          // Fallback: check any block containing op.en
          const fallback = tempBlocks.find((b) => b.en.includes(op.en));
          if (fallback) {
            explicitViMap.set(fallback.en.trim(), op.fullBlockReplace.newVi.trim());
          } else {
            console.warn('[warn] Could not match fullBlockReplace in', spec.lessonSlug, prevMdSnapshot.slice(0, 30));
          }
        }
      }
    }

    newMd = mergeFloatingCodeLanguages(newMd);
    if (spec.minutes) {
      newMd = prependEstimatedTime(newMd, spec.minutes);
    }

    targetLes.markdown_en = newMd;

    const trLes = tr.lessons?.[spec.lessonSlug];
    if (trLes) {
      const hasYt = Boolean(extractYoutubeId(targetLes.video_url, newMd));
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
        console.error(`[ERROR] ${spec.lessonSlug} lost ${lost.length} block(s):`, lost);
      } else {
        console.log(
          `[ok] ${spec.lessonSlug}: 0 lost blocks, ${Object.keys(outBlocksVi).length} VI blocks mapped.`
        );
      }
    }
  }

  if (totalLost > 0) {
    throw new Error(`Aborting write: ${totalLost} block(s) missing VI translation.`);
  }

  fs.writeFileSync(COURSE_PATH, JSON.stringify(course, null, 2) + '\n', 'utf8');
  fs.writeFileSync(TR_PATH, JSON.stringify(tr, null, 2) + '\n', 'utf8');
  console.log('[repair-course-25] Successfully updated course.json and translations.vi.json with 0 lost blocks.');
}

main();
