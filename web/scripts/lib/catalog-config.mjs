export const ROADMAPS = [
  {
    id: 'daily-work',
    order: 1,
    title: 'Nhánh 1: Claude cho Công việc Hằng ngày & Đội nhóm',
    subtitle: 'Không cần biết lập trình — từ nền tảng sử dụng đến làm việc nhóm trên Slack và điều phối Human-Agent.',
    courseCodes: ['01', '04', '24', '06', '18', '26'],
  },
  {
    id: 'claude-code',
    order: 2,
    title: 'Nhánh 2: Lập trình viên Làm chủ Claude Code & AI-Native SDLC',
    subtitle: 'Agentic Loop, Plan Mode, CLAUDE.md, Agent Skills, Subagents, GitHub Actions và quy trình SDLC hiện đại.',
    courseCodes: ['02', '16', '17', '05', '25'],
  },
  {
    id: 'api-engineering',
    order: 3,
    title: 'Nhánh 3: Kỹ sư AI — Platform, Evals, Messages API, RAG & MCP',
    subtitle: 'Xây dựng ứng dụng AI production: đánh giá Evals, Tool Use nâng cao, RAG Hybrid, MCP và Cloud (Bedrock/Vertex).',
    courseCodes: ['03', '28', '27', '07', '08', '11', '12', '13'],
  },
  {
    id: 'enterprise',
    order: 4,
    title: 'Nhánh 4: Triển khai & Quản trị Cấp Doanh nghiệp',
    subtitle: 'Năm quyết định cốt lõi cho Enterprise Admins & Tech Leads: Structure, Access, Governance, Spend, Visibility.',
    courseCodes: ['23'],
  },
  {
    id: 'domain-fluency',
    order: 5,
    title: 'Nhánh 5: AI Fluency Chuyên biệt theo Lĩnh vực',
    subtitle: 'Ứng dụng khung 4D vào Builders, Sáng tạo nội dung, Doanh nghiệp nhỏ, Phi lợi nhuận và Giáo dục.',
    courseCodes: ['20', '22', '19', '15', '09', '10', '14', '21.01', '21.02'],
  },
];

export const BREAKING_CHANGES = [
  {
    topic: 'Model mặc định trong khóa API',
    legacy: 'claude-sonnet-4-0 (đã ngừng hoạt động)',
    updated: 'claude-haiku-4-5, claude-sonnet-5 hoặc claude-opus-5-5',
  },
  {
    topic: 'Phiên bản Python SDK cho khóa 07',
    legacy: 'pip install anthropic',
    updated: 'pip install "anthropic<1" python-dotenv để chạy nguyên cú pháp bài cũ',
  },
  {
    topic: 'Google Vertex AI',
    legacy: 'Region cố định & SDK mặc định',
    updated: 'anthropic[vertex]<1, region="global", model claude-haiku-4-5@20251001',
  },
  {
    topic: 'AWS Bedrock',
    legacy: 'Model ID thế hệ 3.7 / 4 cũ',
    updated: 'Inference profile us.anthropic.claude-haiku-4-5-20251001-v1:0',
  },
  {
    topic: 'Extended Thinking & Temperature',
    legacy: 'thinking={"type":"enabled","budget_tokens":...} & temperature',
    updated: 'Claude 4.7+ / Claude 5 dùng Adaptive Thinking (budget_tokens & temperature cũ báo lỗi)',
  },
  {
    topic: 'Assistant Prefill',
    legacy: 'Điền sẵn role: "assistant" ở cuối messages',
    updated: 'Claude 4.6+ bỏ prefill; thay bằng Structured Outputs hoặc Strict Tool Use',
  },
  {
    topic: 'Prompt Caching tối thiểu',
    legacy: '1.024 tokens',
    updated: 'Trên claude-haiku-4-5, ngưỡng cache tối thiểu là 4.096 tokens',
  },
  {
    topic: 'MCP Python SDK & Spec 2026-07-28',
    legacy: 'pip install mcp[cli] & sampling / logging / roots',
    updated: 'Khóa 08 & 11 dùng mcp[cli]<2 (FastMCP); bản spec 2026-07-28 lược bỏ sampling, logging, roots & handshake cũ',
  },
  {
    topic: 'Claude Code /agents & Skills',
    legacy: 'Custom slash commands rời rạc',
    updated: 'Custom commands đã gộp vào Skills; wizard /agents từ v2.1.198+ tinh gọn hơn video',
  },
];

export const ACADEMY_SLUG_ALIASES = {
  'building-with-the-claude-api': '07-claude-with-the-anthropic-api',
  'claude-with-amazon-bedrock': '12-claude-in-amazon-bedrock',
  'claude-with-google-cloud-s-vertex-ai': '13-claude-with-google-vertex',
  'ai-fluency-for-k-12-educators': '21-01-ai-fluency-for-pk12-educators',
  'deploying-claude-enterprise-with-confidence-the-five-decisions-that-shape-your-rollout':
    '23-deploying-claude-enterprise-with-confidence',
};
