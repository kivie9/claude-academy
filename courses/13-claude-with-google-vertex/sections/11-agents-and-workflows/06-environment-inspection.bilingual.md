# 11.6 — Environment inspection
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 11:** Agents and workflows
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289237
- **Bản tiếng Anh nguyên gốc:** [`06-environment-inspection.en.md`](./06-environment-inspection.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude operates blindly - it needs to be able to observe the environment around it to understand the results of its actions. This concept, called environment inspection, is crucial for building effective AI agents.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Why Environment Inspection Matters
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Think about Claude's perspective when using computer tools. When it clicks a button or types text, the interface changes, but Claude doesn't inherently know how. A button click might navigate to a new page or open a menu. Without being able to "see" what happened, Claude can't determine if its action was successful or plan its next move effectively.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This is why computer use tools automatically return screenshots after each action. Claude uses these visual snapshots to understand the new state of the environment and gauge its progress toward completing tasks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Reading Before Writing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The same principle applies to file operations. Before Claude can modify code, it needs to understand what currently exists in the file. This might seem obvious, but it's a critical step that many developers overlook when building agents.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In this example, Claude first reads the contents of `main.py` to understand the current structure before safely adding new routes. This inspection step prevents errors and ensures the modifications fit properly with existing code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Practical Applications
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Environment inspection becomes especially valuable in complex workflows. Consider an agent that creates videos and posts them to social media. The agent might need to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Generate video content using various tools

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Verify the output quality and timing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Check that audio and visual elements align correctly

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Confirm successful posting to social platforms

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## System Prompts for Inspection
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can guide Claude to inspect its environment through system prompts. For a video creation agent, you might include instructions like:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use the bash tool to run whisper.cpp and generate caption files with timestamps to verify dialog placement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Use FFmpeg to extract screenshots from the video at regular intervals to confirm visual quality

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Check file sizes and formats before attempting uploads

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> These inspection steps help Claude catch errors early and ensure the final output meets expectations. By building environment inspection into your agents, you create more reliable and self-correcting systems that can handle unexpected results gracefully.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Remember: every action an agent takes should be followed by some form of verification or inspection to confirm the desired outcome was achieved.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
