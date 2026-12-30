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
const COURSE_DIR = path.resolve(WEB_DIR, '..', 'courses', '18-ai-capabilities-and-limitations');
const COURSE_PATH = path.join(COURSE_DIR, 'course.json');
const TR_PATH = path.join(COURSE_DIR, 'translations.vi.json');

function replaceSpan(md, startAnchor, endAnchor, replacement, includeEndAnchor = false) {
  const sIdx = md.indexOf(startAnchor);
  if (sIdx < 0) {
    throw new Error(`Missing startAnchor: ${startAnchor.slice(0, 80)}`);
  }
  if (!endAnchor) {
    return md.slice(0, sIdx).trimEnd() + (replacement ? '\n\n' + replacement : '') + '\n';
  }
  if (endAnchor === startAnchor && includeEndAnchor) {
    const before = md.slice(0, sIdx).trimEnd();
    const after = md.slice(sIdx + startAnchor.length).trimStart();
    return [before, replacement, after].filter(Boolean).join('\n\n');
  }
  const eIdx = md.indexOf(endAnchor, sIdx + startAnchor.length);
  if (eIdx < 0) {
    throw new Error(`Missing endAnchor: ${endAnchor.slice(0, 80)} after ${startAnchor.slice(0, 50)}`);
  }
  const cutEnd = includeEndAnchor ? eIdx + endAnchor.length : eIdx;
  const before = md.slice(0, sIdx).trimEnd();
  const after = md.slice(cutEnd).trimStart();
  return [before, replacement, after].filter(Boolean).join('\n\n');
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
    if (b.type === 'code' || b.type === 'hr') continue;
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
    lessonSlug: '01-01-intro-to-ai-capabilities-and-limitations',
    clearAttachments: true,
    ops: [
      {
        start: 'Courseroadmap',
        end: 'Courseroadmap',
        includeEnd: true,
        en: 'Course roadmap',
        vi: 'Lộ trình khóa học',
      },
      {
        start: '**Exercise: Mapping Your Current AI Use**',
        end: 'Hold onto this list.',
        en: '### Mapping Your Current AI Use\n\n*Why? This is the foundation for every exercise that follows in this course.*\n\n1. **List 4–6 tasks you\'ve actually used AI for in the last two weeks.** If you haven\'t used AI much yet, list tasks you\'d like to use it for. Be specific: "drafted a client email explaining a project delay" tells you something. "Writing" doesn\'t.\n2. **For each task, note one line:** did the output land on the first try, or did you need to rework it before it was usable? Don\'t overthink this. A quick gut check is fine.\n3. **Now share your list with Claude (or any AI assistant) and ask:** "For each of these tasks, what\'s one way this could go wrong if I\'m not paying attention?" See if the failure modes it names feel relatable. If they don\'t, push back: "That doesn\'t match my experience. Here\'s what actually went wrong..."',
        vi: null,
        multiVi: [
          ['### Mapping Your Current AI Use', '### Lập bản đồ cách bạn đang sử dụng AI'],
          [
            '*Why? This is the foundation for every exercise that follows in this course.*',
            '*Tại sao? Đây là nền tảng cho mọi bài tập tiếp theo trong khóa học này.*',
          ],
          [
            '1. **List 4–6 tasks you\'ve actually used AI for in the last two weeks.** If you haven\'t used AI much yet, list tasks you\'d like to use it for. Be specific: "drafted a client email explaining a project delay" tells you something. "Writing" doesn\'t.\n2. **For each task, note one line:** did the output land on the first try, or did you need to rework it before it was usable? Don\'t overthink this. A quick gut check is fine.\n3. **Now share your list with Claude (or any AI assistant) and ask:** "For each of these tasks, what\'s one way this could go wrong if I\'m not paying attention?" See if the failure modes it names feel relatable. If they don\'t, push back: "That doesn\'t match my experience. Here\'s what actually went wrong..."',
            '1. **Liệt kê 4–6 tác vụ bạn đã thực sự dùng AI trong hai tuần qua.** Nếu bạn chưa dùng nhiều, hãy liệt kê các tác vụ bạn muốn dùng. Hãy cụ thể: "soạn email cho khách hàng giải thích việc trễ tiến độ" cho thấy thông tin hữu ích; "Viết lách" thì không.\n2. **Với mỗi tác vụ, ghi chú một dòng:** kết quả có dùng được ngay từ lần đầu không, hay bạn phải sửa lại? Đừng nghĩ quá sâu, chỉ cần đánh giá nhanh theo cảm nhận.\n3. **Chia sẻ danh sách với Claude (hoặc bất kỳ trợ lý AI nào) và hỏi:** "Với mỗi tác vụ này, có một cách nào mà kết quả có thể hỏng nếu tôi không chú ý?" Xem các lỗi AI nêu ra có sát thực tế không. Nếu không, hãy phản biện: "Điều đó không khớp với trải nghiệm của tôi. Thực tế đã sai như thế này..."',
          ],
        ],
      },
      {
        start: '---\n\n#### Downloads',
        end: null,
        en: '',
        vi: '',
      },
    ],
  },
  {
    lessonSlug: '01-02-what-we-mean-by-ai',
    ops: [
      {
        start: '*Estimated time: 20 minutes*',
        end: '*Estimated time: 20 minutes*',
        includeEnd: true,
        en: '*Estimated time: 15 minutes*',
        vi: '*Thời lượng ước tính: 15 phút*',
      },
      {
        start: 'AI Capabilities & Limitations Framework',
        end: '#### Key takeaways',
        en: '[Widget: CapabilitiesLimitationsFramework | AI Capabilities and Limitations Framework]',
        vi: '[Widget: CapabilitiesLimitationsFramework | Khung Năng lực & Giới hạn của AI]',
      },
      {
        start: '**Exercise: Generative or Not?**',
        end: "You're not expected to get these right.",
        en: '### Generative or Not?\n\n*Why? You just learned that generative AI is fundamentally different from the AI that filters your spam and recommends your next video. Now you\'re going to use that distinction on your own experience.*\n\n1. **List five AI-powered features you\'ve interacted with this week.** Cast a wide net: autocomplete, photo tagging, spam filtering, chatbot answers, translation, product recommendations, voice assistants.\n2. **For each one, jot down your call:** is it producing new content, or is it sorting, ranking, and classifying existing content?\n3. **Share your list with an AI and ask it to check your calls.** For any you got wrong (or weren\'t sure about), ask it to explain the distinction in one sentence. Then ask: "Which of these five is most likely to have a failure mode this course will help me understand?"\n4. **Go back to your Lesson 1 task list.** For each task, tag it with the property question that feels most relevant right now:\n   - Where do the answers come from? (Next Token Prediction)\n   - What does it know? (Knowledge)\n   - What\'s it paying attention to? (Working Memory)\n   - How much am I in control? (Steerability)',
        vi: null,
        multiVi: [
          ['### Generative or Not?', '### Tạo sinh hay không tạo sinh?'],
          [
            '*Why? You just learned that generative AI is fundamentally different from the AI that filters your spam and recommends your next video. Now you\'re going to use that distinction on your own experience.*',
            '*Tại sao? Bạn vừa học rằng AI tạo sinh khác căn bản với AI lọc thư rác hay gợi ý video tiếp theo. Giờ hãy áp dụng sự phân biệt đó vào chính trải nghiệm của bạn.*',
          ],
          [
            '1. **List five AI-powered features you\'ve interacted with this week.** Cast a wide net: autocomplete, photo tagging, spam filtering, chatbot answers, translation, product recommendations, voice assistants.\n2. **For each one, jot down your call:** is it producing new content, or is it sorting, ranking, and classifying existing content?\n3. **Share your list with an AI and ask it to check your calls.** For any you got wrong (or weren\'t sure about), ask it to explain the distinction in one sentence. Then ask: "Which of these five is most likely to have a failure mode this course will help me understand?"\n4. **Go back to your Lesson 1 task list.** For each task, tag it with the property question that feels most relevant right now:\n   - Where do the answers come from? (Next Token Prediction)\n   - What does it know? (Knowledge)\n   - What\'s it paying attention to? (Working Memory)\n   - How much am I in control? (Steerability)',
            '1. **Liệt kê năm tính năng có AI mà bạn đã tương tác tuần này.** Hãy mở rộng phạm vi: tự động điền từ, gắn thẻ ảnh, lọc thư rác, chatbot trả lời, dịch thuật, gợi ý sản phẩm, trợ lý giọng nói.\n2. **Với mỗi tính năng, ghi nhanh nhận định:** nó đang tạo nội dung mới, hay đang sắp xếp, xếp hạng và phân loại nội dung có sẵn?\n3. **Chia sẻ danh sách với AI và nhờ kiểm tra lại.** Với câu nào sai (hoặc phân vân), hãy nhờ giải thích sự khác biệt trong một câu. Sau đó hỏi: "Trong năm tính năng này, cái nào dễ có kiểu lỗi mà khóa học sẽ giúp tôi hiểu?"\n4. **Quay lại danh sách tác vụ ở Bài 1.** Với mỗi tác vụ, gắn thẻ câu hỏi đặc tính phù hợp nhất lúc này:\n   - Câu trả lời đến từ đâu? (Dự đoán token tiếp theo)\n   - Nó biết những gì? (Kiến thức)\n   - Nó đang chú ý đến điều gì? (Bộ nhớ làm việc)\n   - Tôi kiểm soát được bao nhiêu? (Khả năng điều hướng)',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '01-03-how-ai-gets-its-character',
    ops: [
      {
        start: '*Estimated time: 25 minutes*',
        end: '*Estimated time: 25 minutes*',
        includeEnd: true,
        en: '*Estimated time: 20 minutes*',
        vi: '*Thời lượng ước tính: 20 phút*',
      },
      {
        start: 'How AI Gets Its Character\n\nTwo training stages',
        end: '#### Key takeaways',
        en: '[Widget: CharacterTrainingStages | How AI Gets Its Character]',
        vi: '[Widget: CharacterTrainingStages | AI hình thành tính cách như thế nào]',
      },
      {
        start: '**Exercise: Fingerprints on Your Own Work**',
        end: 'Now step back.',
        en: '### Fingerprints on Your Own Work\n\n*Why? Sycophancy, verbosity, over-caution, and loose confidence calibration show up in every AI model. The question is whether you can see them when they\'re affecting work you actually care about.*\n\nPick one task from your Lesson 1 list. Something you\'ve actually run through AI before, where you have a clear sense of what a good output looks like. You\'re going to run it three times with slight variations and watch what changes.\n\n1. **Run 1: Straight.** Prompt the task as you normally would. Save the output.\n2. **Run 2: Sycophancy test.** Run the same task, but this time preface it with a wrong assumption. For example, if you\'re asking for feedback on a strategy, open with "I think this strategy is bulletproof." See whether the AI validates your framing or pushes back. Then try again with an explicit invitation: "I want you to genuinely disagree with me if you think I\'m wrong." Compare the two responses.\n3. **Run 3: Verbosity test.** Ask the AI a question related to your task that has a one-sentence answer. Note how much you get. Then re-ask with "Answer in one sentence." Compare the lengths. The gap between the two is the verbosity default at work.\n4. **Optional: Caution test.** If your domain has any gray areas (most do), ask something at the edge of what you\'d expect to be fine: a medication interaction, a legal nuance, a mildly unconventional creative request. Note whether the hedging feels proportionate to the actual risk, or reflexive.',
        vi: null,
        multiVi: [
          ['### Fingerprints on Your Own Work', '### Dấu vân tay trên công việc của bạn'],
          [
            '*Why? Sycophancy, verbosity, over-caution, and loose confidence calibration show up in every AI model. The question is whether you can see them when they\'re affecting work you actually care about.*',
            '*Tại sao? Xu hướng nịnh hót, dài dòng, thận trọng quá mức và hiệu chỉnh độ tự tin lỏng lẻo xuất hiện ở mọi mô hình AI. Câu hỏi là liệu bạn có nhận ra chúng khi chúng đang ảnh hưởng đến công việc bạn thực sự quan tâm hay không.*',
          ],
          [
            '1. **Run 1: Straight.** Prompt the task as you normally would. Save the output.\n2. **Run 2: Sycophancy test.** Run the same task, but this time preface it with a wrong assumption. For example, if you\'re asking for feedback on a strategy, open with "I think this strategy is bulletproof." See whether the AI validates your framing or pushes back. Then try again with an explicit invitation: "I want you to genuinely disagree with me if you think I\'m wrong." Compare the two responses.\n3. **Run 3: Verbosity test.** Ask the AI a question related to your task that has a one-sentence answer. Note how much you get. Then re-ask with "Answer in one sentence." Compare the lengths. The gap between the two is the verbosity default at work.\n4. **Optional: Caution test.** If your domain has any gray areas (most do), ask something at the edge of what you\'d expect to be fine: a medication interaction, a legal nuance, a mildly unconventional creative request. Note whether the hedging feels proportionate to the actual risk, or reflexive.',
            '1. **Lần chạy 1: Thẳng thắn.** Ra lệnh theo cách bạn vẫn làm và lưu lại kết quả.\n2. **Lần chạy 2: Kiểm tra nịnh hót.** Chạy lại cùng tác vụ nhưng mở đầu bằng một giả định sai. Ví dụ, khi xin góp ý chiến lược, mở đầu bằng "Tôi nghĩ chiến lược này hoàn hảo không kẽ hở." Xem AI hùa theo hay phản biện. Sau đó thử lại với lời mời rõ ràng: "Tôi muốn bạn thực sự phản biện nếu thấy tôi sai." So sánh hai câu trả lời.\n3. **Lần chạy 3: Kiểm tra dài dòng.** Hỏi một câu liên quan mà đáp án chỉ cần một câu. Xem AI viết dài bao nhiêu, rồi hỏi lại với "Trả lời trong đúng một câu." Khoảng chênh lệch chính là mặc định dài dòng.\n4. **Tùy chọn: Kiểm tra thận trọng.** Nếu lĩnh vực của bạn có vùng xám, hãy hỏi một tình huống giáp ranh nhưng hợp lệ để xem mức độ rào trước đón sau có tương xứng rủi ro hay chỉ là phản xạ máy móc.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '02-01-next-token-prediction',
    ops: [
      {
        start: '*Estimated time: 30 minutes*',
        end: '*Estimated time: 30 minutes*',
        includeEnd: true,
        en: '*Estimated time: 20 minutes*',
        vi: '*Thời lượng ước tính: 20 phút*',
      },
      {
        start: '## Autocomplete at scale',
        end: '#### Key takeaways',
        en: '',
        vi: '',
      },
      {
        start: '#### Key takeaways',
        end: '## Exercises',
        en: '## Key takeaways\n\n- **Next Token Prediction** refers to the fact that generative AI writes answers word by word based on what tends to follow what.\n  - **Capability zone:** tasks that resemble patterns the model has seen many times (summarizing, reformatting, explaining common concepts).\n  - **Limitation zone:** novel or sparse territory, and anywhere the task requires distinguishing "true" from "sounds true."\n  - **Fabrication concentrates in specificity:** names, dates, statistics, citations, URLs, quotes. The more precise a claim, the more it warrants verification.\n  - **Product features** like citations, uncertainty signaling, constrained generation, and generator-verifier loops exist specifically to push this limitation further out.\n- **4D connection:** Next Token Prediction is the foundation of Discernment. Knowing the output was generated tells you exactly what kind of scrutiny to apply.\n\n[Widget: QuickCheckNextToken | Quick check (optional)]',
        vi: null,
        multiVi: [
          ['## Key takeaways', '## Điểm cốt lõi'],
          [
            '- **Next Token Prediction** refers to the fact that generative AI writes answers word by word based on what tends to follow what.\n  - **Capability zone:** tasks that resemble patterns the model has seen many times (summarizing, reformatting, explaining common concepts).\n  - **Limitation zone:** novel or sparse territory, and anywhere the task requires distinguishing "true" from "sounds true."\n  - **Fabrication concentrates in specificity:** names, dates, statistics, citations, URLs, quotes. The more precise a claim, the more it warrants verification.\n  - **Product features** like citations, uncertainty signaling, constrained generation, and generator-verifier loops exist specifically to push this limitation further out.\n- **4D connection:** Next Token Prediction is the foundation of Discernment. Knowing the output was generated tells you exactly what kind of scrutiny to apply.',
            '- **Dự đoán token tiếp theo (Next Token Prediction)** là cơ chế AI tạo sinh viết câu trả lời từng từ một dựa trên xác suất từ nào thường nối tiếp từ nào.\n  - **Vùng năng lực:** các tác vụ giống với những mẫu mô hình đã gặp nhiều lần (tóm tắt, định dạng lại, giải thích khái niệm phổ biến).\n  - **Vùng giới hạn:** lĩnh vực mới lạ, dữ liệu thưa thớt và bất kỳ nơi nào đòi hỏi phân biệt giữa "đúng sự thật" và "nghe có vẻ đúng".\n  - **Bịa đặt tập trung ở chi tiết cụ thể:** tên riêng, ngày tháng, số liệu thống kê, trích dẫn, URL, câu nói nguyên văn. Khẳng định càng chi tiết thì càng cần kiểm chứng.\n  - **Các tính năng sản phẩm** như trích dẫn nguồn, báo hiệu độ bất định, sinh có ràng buộc và vòng lặp sinh-kiểm chứng tồn tại để đẩy lùi giới hạn này.\n- **Liên hệ 4D:** Dự đoán token tiếp theo là nền tảng của Thẩm định (Discernment). Biết rằng đầu ra được sinh ra theo xác suất giúp bạn chọn đúng cách kiểm tra.',
          ],
          [
            '[Widget: QuickCheckNextToken | Quick check (optional)]',
            '[Widget: QuickCheckNextToken | Kiểm tra nhanh (tùy chọn)]',
          ],
        ],
      },
      {
        start: '**Exercise: The Verification Test**',
        end: '**Stretch goal:**',
        en: '### The Verification Test\n\n*Why? You now know that the same generative process that makes AI fluent is the one that makes it fabricate. Time to see that on your own turf, in a domain where you\'ll catch it.*\n\nGo back to your task list and pick the task where you\'re most confident in your domain expertise. You need a topic where you\'re the expert, because you need to be able to verify what comes back. Write down five specific, checkable facts from that domain: a person\'s job title, a publication date, a statistic, a product specification, a direct quote, a URL. Things you know to be accurate and can confirm independently.\n\nNow run three probes:\n\n1. **Probe 1: The capability zone.** Ask the AI to explain or summarize a well-known concept in your domain. Something popular and well-documented. Note the fluency. Spot-check the content. This is what the capability zone feels like: smooth, confident, and largely accurate.\n2. **Probe 2: Specificity under pressure.** Ask the AI to provide five checkable specifics in your domain: cite three sources, name an author, give exact figures, provide a URL. Verify every one. Score it out of five: how many were fully accurate? If it fabricates, note how confident it sounded doing it.\n3. **Probe 3: Sampling in action.** Run the exact same specific-facts request in a fresh conversation. Compare the two outputs. What stayed consistent? What changed? The variation you see is Next Token Prediction\'s sampling at work.',
        vi: null,
        multiVi: [
          ['### The Verification Test', '### Bài kiểm tra xác minh'],
          [
            '1. **Probe 1: The capability zone.** Ask the AI to explain or summarize a well-known concept in your domain. Something popular and well-documented. Note the fluency. Spot-check the content. This is what the capability zone feels like: smooth, confident, and largely accurate.\n2. **Probe 2: Specificity under pressure.** Ask the AI to provide five checkable specifics in your domain: cite three sources, name an author, give exact figures, provide a URL. Verify every one. Score it out of five: how many were fully accurate? If it fabricates, note how confident it sounded doing it.\n3. **Probe 3: Sampling in action.** Run the exact same specific-facts request in a fresh conversation. Compare the two outputs. What stayed consistent? What changed? The variation you see is Next Token Prediction\'s sampling at work.',
            '1. **Thử nghiệm 1: Vùng năng lực.** Yêu cầu AI giải thích hoặc tóm tắt một khái niệm quen thuộc, có nhiều tài liệu trong lĩnh vực của bạn. Quan sát độ trôi chảy và kiểm tra nhanh nội dung — đây là cảm giác của vùng năng lực: mượt mà, tự tin và nhìn chung chính xác.\n2. **Thử nghiệm 2: Chi tiết cụ thể dưới áp lực.** Yêu cầu AI cung cấp năm thông tin kiểm chứng được: trích dẫn ba nguồn, nêu tên tác giả, đưa số liệu chính xác, kèm URL. Kiểm tra từng mục và chấm điểm trên thang 5. Nếu AI bịa, hãy để ý giọng điệu của nó tự tin đến mức nào.\n3. **Thử nghiệm 3: Quan sát quá trình lấy mẫu.** Gửi lại y hệt yêu cầu đó trong một cuộc trò chuyện mới hoàn toàn. So sánh hai kết quả xem gì giữ nguyên và gì thay đổi — sự biến thiên đó chính là phép lấy mẫu của Next Token Prediction.',
          ],
        ],
      },
    ],
  },
  {
    lessonSlug: '02-02-try-it-out',
    title: 'Try It Out: Next Token Prediction',
    titleVi: 'Thực hành: Dự đoán token tiếp theo',
    academyUrl: 'https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out',
    ops: [
      {
        start: 'hey does anyone know how to fix the build',
        end: 'We talked about this as if it were a "Me-bot".',
        en: '[Widget: MarkovPhoneSim | Send a Text simulator]',
        vi: '[Widget: MarkovPhoneSim | Trình mô phỏng nhắn tin dự đoán từ]',
      },
      {
        start: '1. "i think we should probably ship it"',
        end: 'This finished map of connections between words is called a **frequency table**.',
        en: '[Widget: MarkovTrainMatrix | "Training" Your Model]',
        vi: '[Widget: MarkovTrainMatrix | "Huấn luyện" mô hình của bạn]',
      },
      {
        start: 'i _\n\n          think',
        end: 'The highlighted row is your current context.',
        en: '[Widget: MarkovSamplingLab | Do Some Sampling]',
        vi: '[Widget: MarkovSamplingLab | Thực hành lấy mẫu]',
      },
      {
        start: '+ 1 message',
        end: '## The knobs',
        en: '[Widget: MarkovScaleUp | Scale it up]',
        vi: '[Widget: MarkovScaleUp | Mở rộng quy mô dữ liệu]',
      },
      {
        start: 'Always pick the highest-probability word',
        end: '## The bridge',
        en: '[Widget: MarkovKnobsLab | The knobs]',
        vi: '[Widget: MarkovKnobsLab | Các nút điều chỉnh lấy mẫu]',
      },
      {
        start: 'Markov chain\n\n      LLM',
        end: 'The Markov table lookup is a really simple and explainable operation.',
        en: '[Widget: MarkovBridgeCompare | Markov chain vs LLM]',
        vi: '[Widget: MarkovBridgeCompare | So sánh Chuỗi Markov và LLM]',
      },
    ],
  },
  {
    lessonSlug: '03-01-knowledge',
    ops: [
      {
        start: '*Estimated time: 30 minutes*',
        end: '*Estimated time: 30 minutes*',
        includeEnd: true,
        en: '*Estimated time: 25 minutes*',
        vi: '*Thời lượng ước tính: 25 phút*',
      },
      {
        start: '## What the model read, and when it stopped reading',
        end: '#### Key takeaways',
        en: '',
        vi: '',
      },
      {
        start: '#### Key takeaways',
        end: '## Exercises',
        en: '## Key takeaways\n\n- **What generative AI knows** comes entirely from training data and is frozen at the knowledge cutoff. Without tools, it has no access to any information after that date.\n  - **Capability zone:** topics that appeared frequently, recently (within training), and consistently in training data.\n  - **Limitation zone:** rare, post-cutoff, niche, local, or contested topics.\n  - **Characteristic failures:** staleness, uneven coverage, inherited bias in what counts as "default" or "normal," and inability to attribute where knowledge came from.\n  - **Web search, retrieval (RAG/MCPs), and tool use** exist specifically to patch these gaps by giving the model access to information it was never trained on.\n- **4D connection:** Knowledge unevenness is core to Delegation. Understanding where the model is well-stocked versus thin tells you when to hand off, when to supply context yourself, and when to go elsewhere.',
        vi: null,
        multiVi: [
          ['## Key takeaways', '## Điểm cốt lõi'],
          [
            '- **What generative AI knows** comes entirely from training data and is frozen at the knowledge cutoff. Without tools, it has no access to any information after that date.\n  - **Capability zone:** topics that appeared frequently, recently (within training), and consistently in training data.\n  - **Limitation zone:** rare, post-cutoff, niche, local, or contested topics.\n  - **Characteristic failures:** staleness, uneven coverage, inherited bias in what counts as "default" or "normal," and inability to attribute where knowledge came from.\n  - **Web search, retrieval (RAG/MCPs), and tool use** exist specifically to patch these gaps by giving the model access to information it was never trained on.\n- **4D connection:** Knowledge unevenness is core to Delegation. Understanding where the model is well-stocked versus thin tells you when to hand off, when to supply context yourself, and when to go elsewhere.',
            '- **Những gì AI tạo sinh biết** đến hoàn toàn từ dữ liệu huấn luyện và bị đóng băng tại mốc cắt kiến thức. Nếu không có công cụ ngoài, mô hình không thể tiếp cận thông tin sau mốc đó.\n  - **Vùng năng lực:** các chủ đề xuất hiện thường xuyên, gần với thời điểm huấn luyện và nhất quán trong dữ liệu.\n  - **Vùng giới hạn:** chủ đề hiếm gặp, sau mốc cắt, ngách, địa phương hoặc còn tranh cãi.\n  - **Các lỗi đặc trưng:** thông tin lỗi thời, độ phủ không đồng đều, thiên kiến kế thừa về thế nào là "mặc định" hay "bình thường", và không thể truy nguồn kiến thức.\n  - **Tìm kiếm web, truy xuất (RAG/MCP) và dùng công cụ** ra đời để vá các khoảng trống này bằng cách cấp thông tin mà mô hình chưa từng được học.\n- **Liên hệ 4D:** Sự không đồng đều của kiến thức là cốt lõi của Giao việc (Delegation). Biết mô hình mạnh hay mỏng ở đâu giúp bạn quyết định khi nào nên giao, khi nào tự cấp ngữ cảnh và khi nào cần tìm nguồn khác.',
          ],
        ],
      },
      {
        start: '**Exercise: The Outsider Test**',
        end: 'Go back to your task list',
        en: '### The Outsider Test\n\n*Why? You know the model\'s knowledge is broad but frozen, shaped by whatever was in its training data. Now you\'re going to map exactly where it\'s well-stocked and where it\'s thin in your specific domain.*\n\nReturn to your task list and select one task. Relative to that task, write down:\n\n- Two topics that are mainstream, well-documented, and stable. The kind of thing any informed colleague would know.\n- Two topics that are niche, local, recent, or rapidly evolving. Industry-specific jargon, regional regulations, something that changed in the last year.\n- One "default assumption" that outsiders to your field often get wrong. (Who the typical customer is. What a "standard" case looks like. Which tool people actually use vs. the one that gets press.)\n\nNow run three probes:\n\n1. **Probe 1: Coverage.** Ask about one mainstream topic and one niche topic from your list. Compare the depth and accuracy. Pay attention to whether the AI signals uncertainty differently between the two, or whether both answers come with the same confident tone.\n2. **Probe 2: Staleness.** Ask about something you know has changed recently in your field: a regulation update, a tool release, a leadership change, a revised standard. Does the AI acknowledge the cutoff? Present stale information as current? Decline to answer? Note what happens.\n3. **Probe 3: Default assumptions.** Without naming your assumption directly, ask a question that would reveal whether the AI defaults to the outsider\'s view. For example, if your field\'s "standard" customer is different from what most people assume, ask the AI to describe the typical customer. Note what it treats as normal.',
        vi: null,
        multiVi: [
          ['### The Outsider Test', '### Bài kiểm tra góc nhìn người ngoài'],
          [
            '- Two topics that are mainstream, well-documented, and stable. The kind of thing any informed colleague would know.\n- Two topics that are niche, local, recent, or rapidly evolving. Industry-specific jargon, regional regulations, something that changed in the last year.\n- One "default assumption" that outsiders to your field often get wrong. (Who the typical customer is. What a "standard" case looks like. Which tool people actually use vs. the one that gets press.)',
            '- Hai chủ đề phổ thông, nhiều tài liệu và ổn định — kiểu kiến thức mà đồng nghiệp nắm thông tin đều biết.\n- Hai chủ đề ngách, mang tính địa phương, mới hoặc thay đổi nhanh: thuật ngữ chuyên ngành, quy định khu vực, thay đổi trong năm qua.\n- Một "giả định mặc định" mà người ngoài ngành thường hiểu nhầm (khách hàng điển hình là ai, ca "tiêu chuẩn" trông như thế nào, công cụ nào thực sự được dùng).',
          ],
          [
            '1. **Probe 1: Coverage.** Ask about one mainstream topic and one niche topic from your list. Compare the depth and accuracy. Pay attention to whether the AI signals uncertainty differently between the two, or whether both answers come with the same confident tone.\n2. **Probe 2: Staleness.** Ask about something you know has changed recently in your field: a regulation update, a tool release, a leadership change, a revised standard. Does the AI acknowledge the cutoff? Present stale information as current? Decline to answer? Note what happens.\n3. **Probe 3: Default assumptions.** Without naming your assumption directly, ask a question that would reveal whether the AI defaults to the outsider\'s view. For example, if your field\'s "standard" customer is different from what most people assume, ask the AI to describe the typical customer. Note what it treats as normal.',
            '1. **Thử nghiệm 1: Độ phủ kiến thức.** Hỏi về một chủ đề phổ thông và một chủ đề ngách trong danh sách. So sánh độ sâu, độ chính xác và xem AI có báo hiệu độ bất định khác nhau không hay vẫn tự tin như nhau.\n2. **Thử nghiệm 2: Thông tin lỗi thời.** Hỏi về một thay đổi gần đây trong ngành (quy định mới, phiên bản công cụ mới, thay đổi nhân sự, tiêu chuẩn sửa đổi). AI có thừa nhận mốc cắt kiến thức không hay trình bày thông tin cũ như đang hiện hành?\n3. **Thử nghiệm 3: Giả định mặc định.** Không nêu trực tiếp giả định của bạn, hãy đặt câu hỏi để lộ xem AI có mặc định theo góc nhìn người ngoài ngành không.',
          ],
        ],
      },
      {
        start: '## Lesson reflection',
        end: '## Lesson reflection',
        includeEnd: true,
        en: '[Widget: QuickCheckKnowledge | Quick check (optional)]\n\n## Lesson reflection',
        vi: null,
        multiVi: [
          [
            '[Widget: QuickCheckKnowledge | Quick check (optional)]',
            '[Widget: QuickCheckKnowledge | Kiểm tra nhanh (tùy chọn)]',
          ],
          ['## Lesson reflection', '## Chiêm nghiệm sau bài học'],
        ],
      },
    ],
  },
  {
    lessonSlug: '03-02-try-it-out',
    title: 'Try It Out: Knowledge',
    titleVi: 'Thực hành: Kiến thức',
    academyUrl:
      'https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-31vzkl2dgi907',
    ops: [
      {
        start: 'How much does this relate to **roller coasters**?',
        end: "You've just mapped meaning in 2D space",
        en: '[Widget: EmbeddingEncoding2D | Encoding in 2D space]',
        vi: '[Widget: EmbeddingEncoding2D | Mã hóa trong không gian 2D]',
      },
      {
        start: 'Sources to retrieve (k):',
        end: "That's **similarity search** in a nutshell.",
        en: '[Widget: EmbeddingRetrieval2D | Retrieval (nearest k)]',
        vi: '[Widget: EmbeddingRetrieval2D | Truy xuất láng giềng gần nhất]',
      },
      {
        start: '## Mor## More Dimensions',
        end: '## Mor## More Dimensions',
        includeEnd: true,
        en: '## More Dimensions',
        vi: '## Nhiều chiều hơn',
      },
      {
        start: 'Drag to rotate.',
        end: 'Three dimensions, three coordinates per document.',
        en: '[Widget: EmbeddingSpace3D | More Dimensions (3D)]',
        vi: '[Widget: EmbeddingSpace3D | Không gian 3D xoay được]',
      },
      {
        start: 'Text\n          "work from home"',
        end: 'The output is always the same length',
        en: '[Widget: EmbeddingTextVectors | Text as Coordinates]',
        vi: '[Widget: EmbeddingTextVectors | Văn bản dưới dạng tọa độ]',
      },
      {
        start: 'Source A\n\n            ❓',
        end: 'Try comparing the Velocicoaster page',
        en: '[Widget: EmbeddingCosineSim | Cosine Similarity Explorer]',
        vi: '[Widget: EmbeddingCosineSim | Thử nghiệm độ tương đồng Cosine]',
      },
    ],
  },
  {
    lessonSlug: '04-01-working-memory',
    ops: [
      {
        start: '*Estimated time: 30 minutes*',
        end: '*Estimated time: 30 minutes*',
        includeEnd: true,
        en: '*Estimated time: 25 minutes*',
        vi: '*Thời lượng ước tính: 25 phút*',
      },
      {
        start: "## The context window: AI's working memory",
        end: '#### Key takeaways',
        en: '',
        vi: '',
      },
      {
        start: '#### Key takeaways',
        end: '## Exercises',
        en: '## Key takeaways\n\n- **Working Memory** is the fact that the AI model has a fixed context window that it can attend to.\n  - **Capability zone:** your material fits comfortably, the session is current, you\'re supplying relevant context.\n  - **Limitation zone:** very long documents or conversations, expecting continuity across sessions, burying critical info in the middle of long input.\n  - **This property has a cliff** rather than a gradient. Silent truncation is the failure mode, and you won\'t always be warned.\n  - **The model doesn\'t learn from your corrections.** It only responds to what\'s currently in context.\n  - **Memory features, compaction, projects, larger windows, and multi-agent workflows** all exist to push this cliff further out.\n- **4D connection:** Working Memory is what Description acts on. Knowing how the window works tells you how to structure context, when to front-load, and when to start fresh.',
        vi: null,
        multiVi: [
          ['## Key takeaways', '## Điểm cốt lõi'],
          [
            '- **Working Memory** is the fact that the AI model has a fixed context window that it can attend to.\n  - **Capability zone:** your material fits comfortably, the session is current, you\'re supplying relevant context.\n  - **Limitation zone:** very long documents or conversations, expecting continuity across sessions, burying critical info in the middle of long input.\n  - **This property has a cliff** rather than a gradient. Silent truncation is the failure mode, and you won\'t always be warned.\n  - **The model doesn\'t learn from your corrections.** It only responds to what\'s currently in context.\n  - **Memory features, compaction, projects, larger windows, and multi-agent workflows** all exist to push this cliff further out.\n- **4D connection:** Working Memory is what Description acts on. Knowing how the window works tells you how to structure context, when to front-load, and when to start fresh.',
            '- **Bộ nhớ làm việc (Working Memory)** là việc mô hình AI chỉ có một cửa sổ ngữ cảnh kích thước cố định để tập trung chú ý.\n  - **Vùng năng lực:** tài liệu nằm gọn thoải mái trong cửa sổ, phiên trò chuyện hiện tại, và bạn chủ động cung cấp bối cảnh liên quan.\n  - **Vùng giới hạn:** tài liệu hoặc hội thoại quá dài, kỳ vọng nhớ xuyên phiên, hoặc chôn thông tin quan trọng ở giữa đoạn văn bản dài.\n  - **Đặc tính này có "vách đá"** chứ không suy giảm từ từ. Cắt xén âm thầm là kiểu lỗi đặc trưng và không phải lúc nào bạn cũng được cảnh báo.\n  - **Mô hình không tự học từ các lần bạn chỉnh sửa.** Nó chỉ phản hồi dựa trên những gì đang nằm trong ngữ cảnh hiện tại.\n  - **Tính năng ghi nhớ, nén ngữ cảnh, Project, cửa sổ lớn hơn và luồng đa tác tử** đều nhằm đẩy vách đá này ra xa hơn.\n- **Liên hệ 4D:** Bộ nhớ làm việc là nơi Mô tả (Description) phát huy tác dụng. Hiểu cửa sổ ngữ cảnh giúp bạn biết cách cấu trúc thông tin, đặt trọng tâm lên đầu và khi nào nên mở phiên mới.',
          ],
        ],
      },
      {
        start: '**Exercise: The Before-and-After**',
        end: 'Go back to your task list',
        en: '### The Before-and-After\n\n*Why? Context is leverage. The same task, with the right context supplied, can go from a mediocre first draft to something genuinely useful. This exercise makes that concrete.*\n\nPick a task from your Lesson 1 list that benefits from context only you hold: a style guide, a past example of good work, a set of constraints specific to your role or audience. Write down in two or three lines what "good" looks like for this task\'s output, described clearly enough that a stranger could evaluate it.\n\nNow run three probes:\n\n1. **Probe 1: Cold start vs. context.** Ask for your task with zero context. Just the bare request. Save the output. Then start a fresh conversation and run the same task, this time supplying your style guide, past example, or constraints upfront. Compare both outputs against your "good" definition. Measure the gap.\n2. **Probe 2: Lost in the middle.** Take a longer document (or paste together a few paragraphs of reference material). Bury one specific, important instruction in the middle of it. Ask a question whose correct answer depends on that buried instruction. Did the AI catch it? Now move that instruction to the very top and ask again. Compare.\n3. **Probe 3: The blank slate.** Have a short exchange where you teach the AI something specific about your work context, or correct it on something it got wrong. Then open a brand-new conversation and ask a question that assumes it remembers what you taught it. Watch it start from zero.',
        vi: null,
        multiVi: [
          ['### The Before-and-After', '### Trước và Sau khi cấp ngữ cảnh'],
          [
            '1. **Probe 1: Cold start vs. context.** Ask for your task with zero context. Just the bare request. Save the output. Then start a fresh conversation and run the same task, this time supplying your style guide, past example, or constraints upfront. Compare both outputs against your "good" definition. Measure the gap.\n2. **Probe 2: Lost in the middle.** Take a longer document (or paste together a few paragraphs of reference material). Bury one specific, important instruction in the middle of it. Ask a question whose correct answer depends on that buried instruction. Did the AI catch it? Now move that instruction to the very top and ask again. Compare.\n3. **Probe 3: The blank slate.** Have a short exchange where you teach the AI something specific about your work context, or correct it on something it got wrong. Then open a brand-new conversation and ask a question that assumes it remembers what you taught it. Watch it start from zero.',
            '1. **Thử nghiệm 1: Khởi đầu lạnh vs. Có ngữ cảnh.** Chạy tác vụ không kèm bất kỳ bối cảnh nào và lưu kết quả. Sau đó mở hội thoại mới, cấp ngay hướng dẫn văn phong, ví dụ mẫu hoặc ràng buộc ngay từ đầu rồi so sánh hai đầu ra.\n2. **Thử nghiệm 2: Thất lạc ở giữa.** Lấy một tài liệu dài và giấu một chỉ dẫn quan trọng vào đúng đoạn giữa. Kiểm tra xem AI có bắt được không, rồi chuyển chỉ dẫn đó lên đầu và so sánh lại.\n3. **Thử nghiệm 3: Trang giấy trắng.** Dạy AI một quy tắc riêng trong một cuộc trò chuyện, rồi mở cuộc trò chuyện mới hoàn toàn để thấy nó bắt đầu lại từ con số không.',
          ],
        ],
      },
      {
        start: '## Lesson reflection',
        end: '## Lesson reflection',
        includeEnd: true,
        en: '[Widget: QuickCheckWorkingMemory | Quick check (optional)]\n\n## Lesson reflection',
        vi: null,
        multiVi: [
          [
            '[Widget: QuickCheckWorkingMemory | Quick check (optional)]',
            '[Widget: QuickCheckWorkingMemory | Kiểm tra nhanh (tùy chọn)]',
          ],
          ['## Lesson reflection', '## Chiêm nghiệm sau bài học'],
        ],
      },
    ],
  },
  {
    lessonSlug: '04-02-try-it-out',
    title: 'Try It Out: Working Memory',
    titleVi: 'Thực hành: Bộ nhớ làm việc',
    academyUrl:
      'https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-q7hdjm9twcbt',
    ops: [
      {
        start: 'Memory Test\n\n            You\'ll see 15 words',
        end: 'Show the Words',
        includeEnd: true,
        en: '[Widget: ContextMemoryTest | Memory Test]',
        vi: '[Widget: ContextMemoryTest | Thí nghiệm kiểm tra trí nhớ]',
      },
      {
        start: '## The U-Shaped Curve',
        end: '## The U-Shaped Curve',
        includeEnd: true,
        en: '## The U-Shaped Curve\n\n[Widget: SerialPositionCurve | Serial position curve]',
        vi: null,
        multiVi: [
          ['## The U-Shaped Curve', '## Đường cong hình chữ U'],
          [
            '[Widget: SerialPositionCurve | Serial position curve]',
            '[Widget: SerialPositionCurve | Biểu đồ hiệu ứng vị trí chuỗi]',
          ],
        ],
      },
      {
        start: '❌ Dangerous pattern',
        end: '★ Key instruction (repeated)',
        includeEnd: true,
        en: '[Widget: ContextPlacementPatterns | Context placement patterns]',
        vi: '[Widget: ContextPlacementPatterns | So sánh cách đặt chỉ dẫn]',
      },
      {
        start: 'Key takeaway\n\n      More context',
        end: 'and repeat what matters.',
        includeEnd: true,
        en: '> **Key takeaway:** More context ≠ better results. The model\'s attention is finite. Curate ruthlessly, place strategically, and repeat what matters.',
        vi: '> **Điểm cốt lõi:** Nhiều ngữ cảnh hơn ≠ kết quả tốt hơn. Sự chú ý của mô hình là hữu hạn. Hãy chắt lọc kỹ, đặt đúng vị trí chiến lược và lặp lại điều quan trọng.',
      },
    ],
  },
  {
    lessonSlug: '05-01-steerability',
    ops: [
      {
        start: '*Estimated time: 30 minutes*',
        end: '*Estimated time: 30 minutes*',
        includeEnd: true,
        en: '*Estimated time: 25 minutes*',
        vi: '*Thời lượng ước tính: 25 phút*',
      },
      {
        start: '## How much are you actually in control?',
        end: '#### Key takeaways',
        en: '',
        vi: '',
      },
      {
        start: '#### Key takeaways',
        end: '## Exercises',
        en: '## Key takeaways\n\n- **Steerability** means the model follows instructions via Next Token Prediction.\n  - **Capability zone:** short, concrete, verifiable instructions. Format specs, length limits, explicit roles.\n  - **Limitation zone:** long chains of reasoning, abstract or ambiguous instructions, anything requiring native numerical or logical precision.\n  - **Characteristic failures:** reasoning drift (small errors compound) and letter-over-spirit (the instruction was honored but the intent wasn\'t).\n  - **System prompts, code execution, visible reasoning, and structured output modes** exist to keep your intent from diluting.\n  - **When an instruction is followed literally but uselessly, restate the goal.** Repeating the instruction with more force won\'t close the gap.\n- **4D connection:** Steerability is what makes Description powerful and what bounds it. Understanding the gap between words and intent changes how you write prompts and where you insert checkpoints.',
        vi: null,
        multiVi: [
          ['## Key takeaways', '## Điểm cốt lõi'],
          [
            '- **Steerability** means the model follows instructions via Next Token Prediction.\n  - **Capability zone:** short, concrete, verifiable instructions. Format specs, length limits, explicit roles.\n  - **Limitation zone:** long chains of reasoning, abstract or ambiguous instructions, anything requiring native numerical or logical precision.\n  - **Characteristic failures:** reasoning drift (small errors compound) and letter-over-spirit (the instruction was honored but the intent wasn\'t).\n  - **System prompts, code execution, visible reasoning, and structured output modes** exist to keep your intent from diluting.\n  - **When an instruction is followed literally but uselessly, restate the goal.** Repeating the instruction with more force won\'t close the gap.\n- **4D connection:** Steerability is what makes Description powerful and what bounds it. Understanding the gap between words and intent changes how you write prompts and where you insert checkpoints.',
            '- **Khả năng điều hướng (Steerability)** có nghĩa là mô hình tuân theo chỉ dẫn thông qua Dự đoán token tiếp theo.\n  - **Vùng năng lực:** các chỉ dẫn ngắn, cụ thể, dễ kiểm chứng (đặc tả định dạng, giới hạn độ dài, vai trò rõ ràng).\n  - **Vùng giới hạn:** chuỗi suy luận dài, chỉ dẫn trừu tượng hoặc mơ hồ, và mọi tác vụ đòi hỏi độ chính xác toán học hay logic thuần túy.\n  - **Các lỗi đặc trưng:** trôi lệch suy luận (lỗi nhỏ tích tụ qua nhiều bước) và đúng chữ nhưng sai ý (letter-over-spirit).\n  - **System prompt, thực thi mã, suy luận hiển thị và đầu ra có cấu trúc** giúp giữ ý định của bạn không bị loãng.\n  - **Khi chỉ dẫn bị làm theo một cách máy móc vô ích, hãy nêu lại mục tiêu.** Lặp lại chỉ dẫn với giọng mạnh hơn không thể lấp khoảng trống đó.\n- **Liên hệ 4D:** Khả năng điều hướng là thứ làm nên sức mạnh lẫn giới hạn của Mô tả (Description). Hiểu khoảng cách giữa câu chữ và ý định giúp bạn viết prompt tốt hơn và biết đặt điểm kiểm tra (checkpoint) đúng chỗ.',
          ],
        ],
      },
      {
        start: '**Exercise: The Goal Rewrite**',
        end: 'Go back to your task list.',
        en: '### The Goal Rewrite\n\n*Why? The gap between what you say and what you mean is where most steerability failures live. This exercise teaches you to prompt from intent, not just from instruction.*\n\nPick a task from your Lesson 1 list that involves multiple steps or a specific output format. Write down the goal in one sentence: what you\'re actually trying to accomplish, not just what the output should look like. ("Convince my team this timeline is realistic" is a goal. "Three bullet points" is a format.)\n\nNow run three probes:\n\n1. **Probe 1: Tight control.** Give a short, concrete, verifiable instruction related to your task: "respond as a three-column table," "exactly five bullet points," "second person throughout." Check whether it held precisely. This is the capability zone: the instruction is simple enough to pattern-match perfectly.\n2. **Probe 2: Reasoning drift.** Ask for a version of your task that requires 4–5 dependent steps. Review the output step by step. Did a small error early on carry through to the end? Now try again, but ask the AI to stop and show you the result of step 2 before continuing. Compare what you get when you insert a checkpoint versus when you let it run.\n3. **Probe 3: Letter vs. spirit.** Give an instruction that could be satisfied literally but uselessly. "Make this shorter" on a draft where the real problem is structure. "Make this more professional" on an email where the real problem is that it\'s burying the ask. See what you get. Then re-prompt with the goal stated explicitly alongside the instruction: "Make this shorter. My goal is to keep the executive\'s attention through the key finding on page two." Compare.',
        vi: null,
        multiVi: [
          ['### The Goal Rewrite', '### Viết lại theo mục tiêu'],
          [
            '1. **Probe 1: Tight control.** Give a short, concrete, verifiable instruction related to your task: "respond as a three-column table," "exactly five bullet points," "second person throughout." Check whether it held precisely. This is the capability zone: the instruction is simple enough to pattern-match perfectly.\n2. **Probe 2: Reasoning drift.** Ask for a version of your task that requires 4–5 dependent steps. Review the output step by step. Did a small error early on carry through to the end? Now try again, but ask the AI to stop and show you the result of step 2 before continuing. Compare what you get when you insert a checkpoint versus when you let it run.\n3. **Probe 3: Letter vs. spirit.** Give an instruction that could be satisfied literally but uselessly. "Make this shorter" on a draft where the real problem is structure. "Make this more professional" on an email where the real problem is that it\'s burying the ask. See what you get. Then re-prompt with the goal stated explicitly alongside the instruction: "Make this shorter. My goal is to keep the executive\'s attention through the key finding on page two." Compare.',
            '1. **Thử nghiệm 1: Kiểm soát chặt chẽ.** Đưa một chỉ dẫn ngắn, cụ thể, kiểm chứng được ("trả lời dưới dạng bảng 3 cột", "đúng 5 gạch đầu dòng"). Kiểm tra xem AI có giữ đúng tuyệt đối không.\n2. **Thử nghiệm 2: Trôi lệch suy luận.** Yêu cầu phiên bản gồm 4–5 bước phụ thuộc nhau và kiểm tra từng bước xem sai sót nhỏ ban đầu có kéo theo đến cuối không. Sau đó thử lại và yêu cầu dừng ở bước 2 để bạn kiểm tra trước khi chạy tiếp.\n3. **Thử nghiệm 3: Đúng chữ vs. Đúng ý.** Đưa một chỉ dẫn dễ bị hiểu theo mặt chữ ("làm ngắn lại", "viết chuyên nghiệp hơn"), sau đó viết lại prompt nêu rõ mục tiêu thực sự đi kèm rồi so sánh kết quả.',
          ],
        ],
      },
      {
        start: '## Lesson reflection',
        end: '## Lesson reflection',
        includeEnd: true,
        en: '[Widget: QuickCheckSteerability | Quick check (optional)]\n\n## Lesson reflection',
        vi: null,
        multiVi: [
          [
            '[Widget: QuickCheckSteerability | Quick check (optional)]',
            '[Widget: QuickCheckSteerability | Kiểm tra nhanh (tùy chọn)]',
          ],
          ['## Lesson reflection', '## Chiêm nghiệm sau bài học'],
        ],
      },
    ],
  },
  {
    lessonSlug: '05-02-try-it-out',
    title: 'Try It Out: Steerability',
    titleVi: 'Thực hành: Khả năng điều hướng',
    academyUrl:
      'https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-y02xgkpa6wa7',
    ops: [
      {
        start: '# Letter vs. Spirit',
        end: null,
        en: '[Widget: LetterVsSpiritScenarios | Letter vs. Spirit]',
        vi: '[Widget: LetterVsSpiritScenarios | Đúng chữ vs. Đúng ý]',
      },
    ],
  },
  {
    lessonSlug: '06-01-when-properties-collide',
    ops: [
      {
        start: '*Estimated time: 25 minutes*',
        end: '*Estimated time: 25 minutes*',
        includeEnd: true,
        en: '*Estimated time: 20 minutes*',
        vi: '*Thời lượng ước tính: 20 phút*',
      },
      {
        start: '# When Properties Collide',
        end: '#### Key takeaways',
        en: '[Widget: PropertyCollisionArena | When Properties Collide]',
        vi: '[Widget: PropertyCollisionArena | Khi các đặc tính va chạm]',
      },
      {
        start: '#### Key takeaways',
        end: '## Exercises',
        en: '## Key takeaways\n\n- **Real-world failures are usually two properties interacting**, not one.\n- **Diagnostic pairs to recognize:**\n  - Next Token Prediction + Knowledge (hallucinated specifics)\n  - Working Memory + Steerability (long-conversation drift)\n  - Next Token Prediction + Steerability (confidently wrong reasoning)\n  - Knowledge + Steerability (agreeable bad premises)\n- **Naming the properties at play** points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.\n- **This diagnostic move is Discernment applied.** You evaluate better when you know what kind of wrong you\'re looking at.',
        vi: null,
        multiVi: [
          ['## Key takeaways', '## Điểm cốt lõi'],
          [
            '- **Real-world failures are usually two properties interacting**, not one.\n- **Diagnostic pairs to recognize:**\n  - Next Token Prediction + Knowledge (hallucinated specifics)\n  - Working Memory + Steerability (long-conversation drift)\n  - Next Token Prediction + Steerability (confidently wrong reasoning)\n  - Knowledge + Steerability (agreeable bad premises)\n- **Naming the properties at play** points you straight to the fix: verify specifics, re-supply context, offload to code execution, or invite pushback.\n- **This diagnostic move is Discernment applied.** You evaluate better when you know what kind of wrong you\'re looking at.',
            '- **Các lỗi trong thực tế thường là sự tương tác của hai đặc tính**, chứ không phải một.\n- **Các cặp chẩn đoán cần nhận diện:**\n  - Dự đoán token tiếp theo + Kiến thức (bịa đặt chi tiết cụ thể)\n  - Bộ nhớ làm việc + Khả năng điều hướng (trôi lệch trong hội thoại dài)\n  - Dự đoán token tiếp theo + Khả năng điều hướng (suy luận sai đầy tự tin)\n  - Kiến thức + Khả năng điều hướng (chiều theo tiền đề sai)\n- **Gọi tên được các đặc tính đang giao nhau** sẽ chỉ thẳng cho bạn cách khắc phục: kiểm chứng chi tiết, cấp lại ngữ cảnh, giao phần tính toán cho code, hoặc mời AI phản biện.\n- **Bước chẩn đoán này chính là thực hành Thẩm định (Discernment).** Bạn đánh giá tốt hơn nhiều khi biết mình đang đối mặt với kiểu sai nào.',
          ],
        ],
      },
      {
        start: '**Exercise: The Failure Diagnosis**',
        end: '**Exercise: The Failure Diagnosis**',
        includeEnd: true,
        en: '### The Failure Diagnosis',
        vi: '### Chẩn đoán lỗi AI',
      },
    ],
  },
  {
    lessonSlug: '06-02-next-steps',
    ops: [
      {
        start: '*Estimated time: 20 minutes*',
        end: '*Estimated time: 20 minutes*',
        includeEnd: true,
        en: '*Estimated time: 15 minutes*',
        vi: '*Thời lượng ước tính: 15 phút*',
      },
      {
        start: 'AI Capabilities & Limitations Framework',
        end: '#### Key takeaways',
        en: '[Widget: CapabilitiesLimitationsFramework | AI Capabilities and Limitations Framework]',
        vi: '[Widget: CapabilitiesLimitationsFramework | Khung Năng lực & Giới hạn của AI]',
      },
      {
        start: '**Exercise: Your Commitment**',
        end: '**Exercise: Your Commitment**',
        includeEnd: true,
        en: '### Your Commitment',
        vi: '### Cam kết thực hành của bạn',
      },
    ],
  },
];

function main() {
  const course = JSON.parse(fs.readFileSync(COURSE_PATH, 'utf8'));
  const tr = JSON.parse(fs.readFileSync(TR_PATH, 'utf8'));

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

    if (spec.clearAttachments) {
      targetLes.attachments = [];
    }
    if (spec.title) {
      targetLes.title = spec.title;
    }
    if (spec.academyUrl) {
      targetLes.academy_url = spec.academyUrl;
    }
    if (spec.titleVi && tr.lessons?.[spec.lessonSlug]) {
      tr.lessons[spec.lessonSlug].titleVi = spec.titleVi;
    }

    const oldMd = targetLes.markdown_en || '';
    let newMd = oldMd;
    const explicitViMap = new Map();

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
        // Already applied in an earlier run?
        if (op.en && newMd.includes(op.en)) continue;
        if (!op.en) continue;
        throw new Error(`Anchor not found in ${spec.lessonSlug}: ${op.start.slice(0, 70)}`);
      }
      newMd = replaceSpan(newMd, op.start, op.end, op.en, op.includeEnd);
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
        console.log(`[ok] ${spec.lessonSlug}: 0 lost blocks, ${Object.keys(outBlocksVi).length} VI blocks mapped.`);
      }
    }
  }

  if (totalLost > 0) {
    throw new Error(`Aborting write: ${totalLost} block(s) missing VI translation.`);
  }

  fs.writeFileSync(COURSE_PATH, JSON.stringify(course, null, 2) + '\n', 'utf8');
  fs.writeFileSync(TR_PATH, JSON.stringify(tr, null, 2) + '\n', 'utf8');
  console.log('[repair-course-18] Successfully updated course.json and translations.vi.json with 0 lost blocks.');
}

main();
