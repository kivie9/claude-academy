# 3.2 — A typical eval workflow
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 3:** Prompt evaluations
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276732
- **Bản tiếng Anh nguyên gốc:** [`02-a-typical-eval-workflow.en.md`](./02-a-typical-eval-workflow.en.md)
- **Video bài giảng:** Video Player - 06 - 002 - A Typical Eval Workflow.mp4
- **File phụ đề (.srt):** [`03-02-a-typical-eval-workflow.en.srt`](../../transcripts/03-02-a-typical-eval-workflow.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> A typical prompt evaluation workflow follows a systematic approach to objectively measure and improve your prompts. While there are many different ways to assemble these workflows and various open source and paid tools available, understanding the core process helps you start small and scale up as needed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 1: Draft Your Initial Prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Start by writing out a basic prompt that you want to improve. For this example, we'll use a simple prompt structure:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
prompt = f"""
Please answer the user's question:

{question}
"""
```

> **EN:**
> This gives us a baseline to work from. We won't know if it's effective until we evaluate it with some objective methodology.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 2: Create an Evaluation Dataset
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Your evaluation dataset contains sample inputs that you'll feed into your prompt. Since our prompt only has one input (the user's question), we need a collection of different questions to test with.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The dataset contains questions that we will merge with our prompt. You can assemble these datasets by hand or generate them using Claude. In real-world evaluations, you might have tens, hundreds, or even thousands of different records, but we'll start with just three questions for this example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - What's 2+2?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - How do I make oatmeal?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - How far away is the Moon?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 3: Feed Through Claude
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Take each question from your dataset and merge it with your prompt template to create complete prompts. Then send each one to Claude and collect the responses.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For example, the first question becomes a complete prompt that Claude can respond to. You'll repeat this process for all records in your dataset, getting back responses like "2 + 2 = 4", detailed oatmeal instructions, and information about the Moon's distance.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 4: Feed Through a Grader
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Now comes the crucial step: objectively scoring Claude's responses. Take each question-answer pair and feed them into a grader that will evaluate the quality of Claude's response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The grader assigns scores (typically 1-10) based on response quality:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 10 = Perfect answer, no room for improvement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 4 = Definitely room for improvement

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - 1 = Poor or incorrect response

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In our example, the responses might score 10, 4, and 9 respectively. Average these scores together to get an overall performance metric: 7.66.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Step 5: Change Prompt and Repeat
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> With your baseline score established, you can now iterate on your prompt. Try adding more specific instructions to guide Claude's responses:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
prompt = f"""
Please answer the user's question:

{question}

Answer the question with ample detail
"""
```

> **EN:**
> Run this improved prompt through the entire evaluation pipeline again. Compare the scores to see which version performs better.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Prompt Scoring and Iteration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The power of this workflow lies in getting objective measurements for each prompt version. You can compare scores across different iterations and use the version with the best performance, or continue iterating to find even better approaches.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In our example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Prompt v1 scored 7.66

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Prompt v2 scored 8.7

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The higher score for v2 suggests that adding "Answer the question with ample detail" improved the prompt's performance across our test cases.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This systematic approach gives you an objective way to measure prompt improvements rather than relying on subjective judgment. You can start with a simple implementation and gradually add more sophisticated evaluation criteria as your needs grow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to walk through all these steps implemented by a typical prompt evaluation workflow before you go through any of these steps. However, I just want you to understand two important things. First is there are many different ways you can assemble a workflow. There's no one set methodology set in stone that is standard across the industry. The second thing to understand is that there are many different open source packages and even paid options online that will help you implement your own workflows. Now, in this video and this module, we're going to start to implement our own custom workflow from scratch inside of a Jupyter notebook. The reason we're doing this is to, of course, just help you understand how these workflows behave, but also to help you understand that you don't have to get a really heavyweight solution to do prompt evals.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:43]:** You can start small, just to get started and get a sense of how everything works and then scale up from there. All right, so let's get to it. Step one of a typical prompt eval. Step one, we're going to write out a initial prompt draft so you and I will sit down and just write out some kind of prompt that we want to improve in some way. For this example, we're going to have a very simple prompt that just says, please answer the user's question and then we're going to interpolate in some user input. So some question provided by user. In step two, we're going to create an evaluation data set. This data set is going to contain some number of possible inputs that we might want to put into our prompt.

**VI [00:43]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:23]:** So for us, our prompt only has one input, a question provided by user. So for our eval data set, we'll have a list of different possible questions that we might want to put into our prompt. My data set is only going to have three different questions inside of it, but in real world evals, you might have tens, hundreds, even thousands of different records in your data set. Now you can assemble these data sets by hand, or you can, of course, also use Claude to generate them for you. Once we have our eval data set, we're then going to feed each of these different questions into our prompt. So we get a fully fleshed out prompt that we can then feed into Claude.

**VI [01:23]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:03]:** So we might have prompt one right here, where we have please answer the user's question and then a sample question out of our data set, like what's two plus two and then we will repeat for all the other records inside of our data set. So here is two and three. We'll then feed each of these into Claude and get an actual response out of Claude. So for the first one, we might get back a response of something like two plus two is four and then something about how to make oatmeal and then something about the distance to the moon. Once we have these actual answers coming out of Claude, we're then going to grade them in some way. During this grading step, we're going to take each of the questions out of our data set and the answers we got out of Claude.

**VI [02:03]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:43]:** We'll pair them all off together and we'll feed them into a grader one by one. There are many different ways we can implement this grader. We'll take a look at some of the different methodologies a little bit later. The grader will then give us a score, maybe from one up to 10 based upon the quality of the answer that was produced by Claude. So a 10 would mean we got a perfect answer and there's really no possible way we could improve it. It may be something like a four indicates that there's definitely room for improvement there. Now, as you can guess, there's kind of a lot of hidden complexity here with a grader because you're probably curious or wondering, well, how do we actually get these scores at all. Again, don't worry, we're going to cover these grader things in much greater detail in a little bit.

**VI [02:43]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:21]:** After we get these scores, we're then going to average them all together. So in this case, I would add the scores together, divide by three and get an average score of 7.66. So I now have some kind of objective way of describing how well our original prompt performed. Now that we have this score, we can then change our prompt in some way and iterate or repeat this entire process. So if I want to improve my score, I might try adding in a little bit more detail to the prompt to hopefully guide Claude a little bit more and help understand what kind of output we want. So maybe I would add on to the end of the prompt, something like answer the question with ample detail.

**VI [03:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:00]:** Once I have the second version of my prompt, I would then run it through this entire pipeline again. I would then have a score for prompt version 1 in prompt version 2. I could then compare these two scores in whichever score is greater or higher. It's kind of a objective sign better than nothing that tells me that prompt V2 in this case is perhaps the better version of our prompt. So now that we have a high level overview of this entire process, as I mentioned, we're going to start to implement our own custom eval framework inside of a Jupyter notebook. So let's get started on an implementation in the next video.

**VI [04:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
