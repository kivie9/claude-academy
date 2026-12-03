# 4.7 — Exercise on prompt evals
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289164
- **Bản tiếng Anh nguyên gốc:** [`07-exercise-on-prompt-evals.en.md`](./07-exercise-on-prompt-evals.en.md)
- **Video bài giảng:** Video Player - 06 - 007 - Exercise on Prompt Evals.mp4
- **File phụ đề (.srt):** [`04-07-exercise-on-prompt-evals.en.srt`](../../transcripts/04-07-exercise-on-prompt-evals.en.srt)
- **Tệp đính kèm trên trang bài học:** [001_prompt_evals_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289164)

---

## Nội dung bài học (Song ngữ EN / VI)

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [001_prompt_evals_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289164) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's try out an exercise to improve our prompt evaluation workflow. So here's the task I'm going to give you. I want to improve our model greater a little bit by providing it with more context on what a good solution should actually look like. Now, at first glance, that might sound a little bit challenging, but it turns out you only really have to go through two steps to add in this additional context. So in step one, I would encourage you to go back to the prompt where we generate our data set. And inside that prompt, try asking it for some solution criteria to be included in every test case. So ideally, our test cases that could output should now have some additional solution criteria key, which might look like what you see right here. So it might say something about what a good solution would look like. Maybe you say, well, a good solution would include this characteristic and this characteristic and this characteristic. Once we have this additional solution criteria, we can then insert that into our grade by model prompt. So you might find the existing area of that prompt where we put in our solution to evaluate, and then right after it, you might add in that newly generated

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:04]:** solution criteria. And that's all it would really take to give our model greater a little bit better idea of what a good solution would actually look like. As usual, I would encourage you to pause the video right now and give this exercise a shot. Otherwise, we're going to go through a solution right now. So the solution really is just going to be these two separate steps. Should be pretty straightforward. To get started, back inside my notebook, I'm going to find our generate dataset function. And inside there, I'll find the really big prompt we put in. And then when we ask for each of these different test cases, I'm going to say in addition to a task in the output format, I also want to get some solution criteria.

**VI [01:04]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:45]:** And then I'll put in a string right here just to give our model an indication of what this key should actually be. So I'm going to ask for some key criteria for evaluating the solution. And that's pretty much it. So I'm going to rerun the cell. I'm going to go to the cell underneath it and regenerate the data set. Okay, just a couple of seconds, it should be done. There we go. So now we should have an updated data set.json file. I'm gonna open that file up. And I should now see some updated tasks in here, still with the format, but now I've also got some solution criteria. So the solution criteria, we can read over, of course yours is gonna look different than mine, but it's gonna get going to give some idea on, again, what a good solution will actually look like. Next up is step number two. We're going to find our grade by model function and specifically the prompt inside there.

**VI [01:45]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:42]:** And we're going to include this newly generated solution criteria. Again, just to tell the model grader what a good solution looks like. So for that, I will go back to the notebook. I will scroll down and find that grade by model function. Here it is right here. So I'm going to find the prompt. We are already putting in the original task, the output that was generated. And then right after that, I'm going to put in some note to the model and just say, here's some criteria that you should use to evaluate the solution. So criteria you should use to evaluate the solution. I'm going to put in some tags. And I'll tell you why we are adding in these tags very shortly as we start to discuss prompt engineering.

**VI [02:42]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:27]:** And then I'm going to interpolate in from the test case, our solution criteria. And that key right there, remember our test case is really these objects, each of these objects one by one. So we know because we see it right here inside this file, there is a key inside that dictionary of solution criteria. So we're taking that sentence right there and putting it right here. All right, so now time to run the cell. And we're going to rerun our pipeline and see how everything is working. So I'll go down to the run eval function. And then right after that is where we actually execute everything. So I'm going to run that.

**VI [03:27]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:08]:** And then we get our updated score back. Now, I want to print out the results really quickly, just so we can see how this is going to affect the actual output. So we'll do another print of JSON, dumps, results with an indent of two. So now we can see the output from our model, so that's the actual produced output. Here's our test case, so we can take a look at the task in the solution criteria. Here's the score, in this case it was 9, and now hopefully our reasoning section, which is produced by the model grater, is going to be a little bit more fleshed out than it was before because we are including that solution criteria.

**VI [04:08]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
