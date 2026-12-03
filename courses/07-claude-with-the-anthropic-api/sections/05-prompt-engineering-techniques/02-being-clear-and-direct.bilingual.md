# 5.2 — Being clear and direct
**Tiêu đề (VI):** Rõ ràng và trực tiếp
- **Khóa học:** Building with the Claude API · **Chương 5:** Prompt engineering techniques
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287744
- **Bản tiếng Anh nguyên gốc:** [`02-being-clear-and-direct.en.md`](./02-being-clear-and-direct.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The first line of your prompt is the most important part of your entire request. This is where you set the stage for everything that follows, and getting it right can dramatically improve your results.

**VI:** Dòng đầu tiên của prompt là phần quan trọng nhất trong toàn bộ yêu cầu của bạn. Đây là nơi bạn đặt nền móng cho mọi thứ theo sau, và việc viết đúng ngay từ dòng này có thể cải thiện đáng kể kết quả nhận được.

## Being Clear and Direct
## Rõ ràng và trực tiếp

> **EN:**
> When crafting that crucial first line, you want to focus on two key principles: clarity and directness. This means using simple language that leaves no room for ambiguity about what you want Claude to do.

**VI:** Khi soạn dòng đầu tiên mang tính quyết định này, bạn cần tập trung vào hai nguyên tắc cốt lõi: rõ ràng và trực tiếp. Điều này có nghĩa là sử dụng ngôn từ đơn giản, không để lại bất kỳ sự mơ hồ nào về điều bạn muốn Claude thực hiện.

## Clear Communication
## Diễn đạt rõ ràng

> **EN:**
> Being "clear" means:

**VI:** "Rõ ràng" nghĩa là:

> **EN:**
> - Use simple language that anyone can understand

**VI:** - Sử dụng ngôn từ đơn giản mà ai cũng có thể hiểu

> **EN:**
> - State exactly what you want without beating around the bush

**VI:** - Nêu chính xác điều bạn muốn, không vòng vo

> **EN:**
> - Lead with a straightforward statement of Claude's task

**VI:** - Mở đầu bằng một câu lệnh thẳng thắn nêu rõ nhiệm vụ của Claude

> **EN:**
> Instead of writing something vague like "I need to know about those things people put on their roofs that use sun - those solar panel things, I think they're called," be direct and write: "Write three paragraphs about how solar panels work."

**VI:** Thay vì viết một câu mơ hồ như "Tôi cần biết về mấy thứ người ta đặt trên mái nhà dùng năng lượng mặt trời - mấy tấm pin mặt trời đó, tôi nghĩ gọi là vậy", hãy đi thẳng vào vấn đề: "Viết ba đoạn văn về cách hoạt động của tấm pin mặt trời."

## Direct Instructions
## Chỉ dẫn trực tiếp

> **EN:**
> Being "direct" focuses on how you structure your request:

**VI:** "Trực tiếp" tập trung vào cách bạn cấu trúc yêu cầu của mình:

> **EN:**
> - Use instructions, not questions

**VI:** - Dùng câu chỉ dẫn, không dùng câu hỏi

> **EN:**
> - Start with direct action verbs like "Write," "Create," or "Generate"

**VI:** - Bắt đầu bằng các động từ hành động trực tiếp như "Viết", "Tạo" hoặc "Sinh"

> **EN:**
> Rather than asking "I was reading about renewable energy and geothermal energy sounds neat. What countries use it?" try: "Identify three countries that use geothermal energy. Include generation stats for each."

**VI:** Thay vì hỏi "Tôi đang đọc về năng lượng tái tạo và năng lượng địa nhiệt nghe có vẻ hay đấy. Những quốc gia nào sử dụng nó?", hãy thử: "Xác định ba quốc gia sử dụng năng lượng địa nhiệt. Bao gồm số liệu sản lượng điện cho từng quốc gia."

## Putting It Into Practice
## Áp dụng vào thực tế

> **EN:**
> Let's see this technique in action. Starting with a weak prompt that simply asked "What should this person eat?" we can apply our clear and direct approach.

**VI:** Hãy xem kỹ thuật này hoạt động ra sao. Bắt đầu từ một prompt yếu chỉ hỏi đơn giản "Người này nên ăn gì?", chúng ta có thể áp dụng cách tiếp cận rõ ràng và trực tiếp.

> **EN:**
> The improved version becomes: `Generate a one-day meal plan for an athlete that meets their dietary restrictions.`

**VI:** Phiên bản cải tiến trở thành: `Tạo thực đơn một ngày cho một vận động viên đáp ứng các hạn chế ăn uống của họ.`

> **EN:**
> This revision immediately tells Claude:

**VI:** Bản chỉnh sửa này cho Claude biết ngay lập tức:

> **EN:**
> - What action to take (generate)

**VI:** - Hành động cần thực hiện (tạo)

> **EN:**
> - What to create (a meal plan)

**VI:** - Nội dung cần tạo (một thực đơn)

> **EN:**
> - Key constraints (one day, for an athlete, meeting dietary restrictions)

**VI:** - Các ràng buộc chính (một ngày, cho một vận động viên, đáp ứng các hạn chế ăn uống)

## Results Matter
## Kết quả rất quan trọng

> **EN:**
> This simple change can have a significant impact on performance. In our example, the evaluation score jumped from 2.32 to 3.92 - a substantial improvement from just restructuring that opening line.

**VI:** Thay đổi đơn giản này có thể tạo ra tác động lớn đến hiệu năng. Trong ví dụ của chúng ta, điểm đánh giá đã tăng vọt từ 2.32 lên 3.92 — một bước cải thiện đáng kể chỉ nhờ cấu trúc lại dòng mở đầu đó.

> **EN:**
> The key takeaway is that Claude responds best when you treat it like a capable assistant who needs clear direction rather than someone who has to guess what you want. Start strong with a direct action verb, be specific about the task, and you'll see better results right away.

**VI:** Điểm mấu chốt là Claude phản hồi tốt nhất khi bạn coi nó như một trợ lý có năng lực cần được chỉ dẫn rõ ràng, thay vì ai đó phải tự đoán xem bạn muốn gì. Hãy mở đầu mạnh mẽ bằng một động từ hành động trực tiếp, nêu cụ thể nhiệm vụ, và bạn sẽ thấy kết quả tốt hơn ngay lập tức.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** With a starting grade of 2.32, we can definitely only go up. So with that in mind, let's take a look at our first prompt engineering technique that we're going to use to improve our prompt. Alright, so we're going to be discussing the idea of being clear and direct. These two rules are really talking about the very first line of your prompt. The first line of your prompt tends to be the most important. In that first line, you want to use simple and direct language, until Claude, with a kind of action verb, exactly what its task is. So for example, we might want to have a first line of a prompt be something like write three paragraphs about how solar panels work. that tells Claude that it's going to have a job and use to write or generate or create something. It also clarifies a little bit of information about the expected output and exactly what that output should contain. So we're really setting an action and providing a task in that very first line. Another great example would be identify three countries that use geothermal energy and for each include generation stats.

**VI [00:00]:** Với điểm số khởi đầu là 2.32, chắc chắn chúng ta chỉ có thể đi lên mà thôi. Vì vậy, hãy cùng xem kỹ thuật prompt engineering đầu tiên mà chúng ta sẽ dùng để cải thiện prompt của mình. Được rồi, chúng ta sẽ bàn về nguyên tắc rõ ràng và trực tiếp. Hai quy tắc này thực chất đang nói đến chính dòng đầu tiên trong prompt của bạn. Dòng đầu tiên của prompt thường là phần quan trọng nhất. Ở dòng đầu tiên đó, bạn muốn dùng ngôn ngữ đơn giản và trực tiếp, để nói cho Claude biết — bằng một dạng động từ hành động — chính xác nhiệm vụ của nó là gì. Chẳng hạn, chúng ta có thể đặt dòng đầu tiên của prompt là một câu như: viết ba đoạn văn về cách hoạt động của tấm pin mặt trời. Câu đó cho Claude biết nó sẽ đảm nhận một công việc và cần viết, tạo hoặc sinh ra một thứ gì đó. Nó cũng làm rõ đôi chút thông tin về đầu ra mong muốn và chính xác những gì đầu ra đó cần chứa. Như vậy, chúng ta thực sự đang thiết lập một hành động và giao một nhiệm vụ ngay ở dòng đầu tiên đó. Một ví dụ hay khác là: xác định ba quốc gia sử dụng năng lượng địa nhiệt và với mỗi quốc gia hãy bao gồm số liệu sản lượng điện.

> **EN [00:59]:** Again, we are telling Claude to do something or give it an immediate task and a little bit of information about the expected output. Let's take this idea of being clear and direct in the very first line of our prompt and see if we can't use it to improve the outcomes of our prompt that we're currently working on. Using that rule that we just learned, I might update this line to say something like, generate a one day meal plan, for an athlete that meets their dietary restrictions. So again, I'm being direct by making use of an action verb at the very start, and then in very simple language, I'm providing a direct task for Claude to fulfill.

**VI [00:59]:** Một lần nữa, chúng ta đang yêu cầu Claude làm một việc cụ thể hoặc giao cho nó một nhiệm vụ ngay lập tức kèm theo một chút thông tin về đầu ra kỳ vọng. Hãy lấy ý tưởng rõ ràng và trực tiếp ngay ở dòng đầu tiên của prompt này và thử xem liệu chúng ta có thể dùng nó để cải thiện kết quả cho prompt hiện tại đang làm hay không. Áp dụng quy tắc vừa học, tôi có thể cập nhật dòng này thành một câu như: tạo thực đơn một ngày cho một vận động viên đáp ứng các hạn chế ăn uống của họ. Một lần nữa, tôi đang đi thẳng vào vấn đề bằng cách sử dụng một động từ hành động ngay ở đầu câu, và sau đó bằng ngôn ngữ rất đơn giản, tôi giao một nhiệm vụ trực tiếp để Claude thực hiện.

> **EN [01:38]:** Now let's rerun the cell to get our updated prompt and then rerun the Eval itself. And see if this does anything to improve our score. And I bet as you can guess, yeah, we're probably going to do a little bit better than we did previously. So I think before I had a 2.32, now I'm up to a 3.92. Definitely an improvement, but still not great. So let's move on to the next video and take a look at our next prompt engineering topic in order to improve our prompt a little bit more.

**VI [01:38]:** Bây giờ hãy chạy lại cell để lấy prompt đã cập nhật, rồi chạy lại chính bước eval đó. Và xem thử điều này có giúp cải thiện điểm số của chúng ta không nhé. Và tôi cá là bạn cũng đoán được rồi đấy, đúng vậy, có lẽ chúng ta sẽ làm tốt hơn trước một chút. Tôi nhớ trước đó tôi đạt 2.32, giờ tôi đã lên tới 3.92. Rõ ràng là có cải thiện, nhưng vẫn chưa thực sự xuất sắc. Vậy nên hãy chuyển sang video tiếp theo và xem chủ đề prompt engineering kế tiếp nhằm cải thiện prompt của chúng ta thêm chút nữa.
