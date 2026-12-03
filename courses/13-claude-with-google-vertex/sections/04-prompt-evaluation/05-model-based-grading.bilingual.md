# 4.5 — Model based grading
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 4:** Prompt evaluation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289168
- **Bản tiếng Anh nguyên gốc:** [`05-model-based-grading.en.md`](./05-model-based-grading.en.md)
- **Video bài giảng:** Video Player - 04 - 005 - Model Based Grading.mp4
- **File phụ đề (.srt):** [`04-05-model-based-grading.en.srt`](../../transcripts/04-05-model-based-grading.en.srt)
- **Tệp đính kèm trên trang bài học:** [001_prompt_evals_grader.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289168)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building prompt evaluation workflows, grading systems provide objective signals about output quality. A grader takes model output and returns some kind of measurable feedback - typically a number between 1 and 10, where 10 represents high quality and 1 represents poor quality.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Types of Graders
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> There are three main approaches to grading model outputs:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Code graders - Programmatically evaluate outputs using custom code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Model graders - Use another AI model to assess the quality

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Human graders - Have people manually review and score outputs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Code Graders
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Code graders let you implement any programmatic check you can imagine. Common uses include:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Checking output length

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Verifying output does or doesn't contain certain words

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Syntax validation for JSON, Python, or regex

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Readability scores to ensure appropriate reading levels

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Model Graders
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Model graders offer tremendous flexibility by using an additional API call to evaluate outputs. They're useful for assessing:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Response quality

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Quality of instruction following

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Completeness

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Helpfulness

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Safety

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Human Graders
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Human graders provide the most flexibility but come with significant downsides. While humans can evaluate responses for any criteria imaginable, the process is time-consuming and tedious.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Defining Evaluation Criteria
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before implementing any grader, you need clear evaluation criteria. For a code generation prompt, you might focus on:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Format - Should return only Python, JSON, or Regex without explanation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Valid Syntax - Produced code should have valid syntax

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Task Following - Response should directly address the user's task with accurate code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The first two criteria work well with code graders, while task following is better suited for model graders due to their flexibility.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementing a Model Grader
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Model graders are often the easiest to implement. Here's a basic structure:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def grade_by_model(test_case, output):
    messages = []
    add_user_message(messages, eval_prompt)
    add_assistant_message(messages, "```json")
    eval_text = chat(messages, stop_sequences=["```"])
    return json.loads(eval_text)
```

> **EN:**
> The grading prompt should be comprehensive and include:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Clear role definition for the grader

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The original task

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The AI-generated solution to evaluate

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Specific output format requirements

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask for more than just a score. Request strengths, weaknesses, and reasoning alongside the numerical score. This prevents the model from defaulting to middling scores like 6 and forces more thoughtful evaluation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Integrating Graders into Your Workflow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once you have a grader function, integrate it into your test case runner:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def run_test_case(test_case):
    output = run_prompt(test_case)

    # Call the model grader
    model_grade = grade_by_model(test_case, output)
    score = model_grade["score"]
    reasoning = model_grade["reasoning"]

    return {
        "output": output,
        "test_case": test_case,
        "score": score,
        "reasoning": reasoning
    }
```

> **EN:**
> After running all test cases, calculate an average score to get an objective metric for your prompt's performance:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
from statistics import mean

def run_eval(dataset):
    results = []
    for test_case in dataset:
        result = run_test_case(test_case)
        results.append(result)

    average_score = mean([result["score"] for result in results])
    print(f"Average score: {average_score}")

    return results
```

> **EN:**
> This gives you a concrete number to focus on improving. While model graders can be somewhat capricious and might benefit from better guidance, they provide a starting point for objective evaluation that you can iterate on and improve.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Downloads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [001_prompt_evals_grader.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289168) *(tải từ trang bài học)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next thing we're going to implement inside of our prompt evaluation workflow is a grading system. As a reminder, a grader is going to take in some output coming from our model. And then our hope is that the grader is going to give us some kind of objective signal. It might be a number or a true or false value. It could be really anything, but very commonly, very frequently, you're going to see a number output between 1 and 10. where 10 means that we got a very high quality output, and one means we got a very low quality output. Again, that's not a requirement. We don't have to get numbers out of these graders, but it's a very common practice that you're going to see very often. There's three different kinds of graders that we're going to discuss in this video. Code, model, and human. Let's first figure out what code-based graders are all about.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:43]:** With a code-based grader, we're going to take the output from our model and feed it into a snippet of code that you and I author. Inside this code, we can do just about any kind of programmatic check you can imagine. So we might verify to make sure that the output from the model was not too long or too short. We might make sure that the output does have or doesn't have certain words. If we are returning JSON or code, we can do syntax validation programmatically, and we can even do more complex checks like implement a readability score, where we make sure that the generated text is at an appropriate reading level for our particular use case. The only requirement here is that when we run this code, we return some kind of actual signal we can use. And again, usually that's going to be a number between 1 and 10, but that is not a hard requirement.

**VI [00:43]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:28]:** The next kind of grader that you're going to see very often is a model-based grader. This is where we take the output from our original model call, so the one that we already made, and we feed it into an additional model. So this is another API request. When we use a model grader, we get a tremendous amount of flexibility. We can ask a model to evaluate a response based upon its general quality, maybe how well it followed prompt instructions, maybe the completeness of the response, really just about anything you can imagine. Once again, the only real requirement here is that the model gives us back some kind of hard objective signal, usually as a number between one and 10. And then finally, human-based grading. With human-based grading, we're going to take all the outputs from our model and then put them in front of an actual person. This person is then going to be in charge of evaluating these responses in some particular way. As you can imagine, humans are very flexible, so we can ask them to evaluate responses in just about any fashion or for any metric you can possibly imagine.

**VI [01:28]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:23]:** The one big downside to human-based grading is that it generally does take a lot of time, and it's certainly very tedious work. Now, no matter what style of grading you are using, you need to decide upfront what your evaluation criteria is going to be. So in other words, exactly what aspects of these responses are you going to be focusing on? For our particular use case, I've centered on three different evaluation criteria. I think first off, we should evaluate the responses to make sure that we're only getting back Python, JSON, or regular expression without any additional explanation being provided by Claude. Secondly, whenever we get that Python JSON or regex, we should make sure that it has some valid syntax so that there should be no typos in there or anything like that. And then finally, we should probably do some general task following and make sure that the model clearly addressed the user's task and answered it with some generally accurate code that doesn't contain any major errors or logic mistakes. So for these three different evaluation criteria, I think we can evaluate the first two with a code grader. So

**VI [02:23]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:26]:** we can evaluate the format and make sure we got actual Python JSON or regex with code. And we can also validate the syntax of that code using well, additional code. And then finally, the general response and making sure that the user's question was clearly addressed, that would be more appropriate to address through a model grader given its flexibility. All right, let's start to implement first the model grader because that's believe it or not can be the easiest one to put together. I'm going to first begin by going back over to my notebook. I'm going to find that to-do. We had put together right here inside of our run test case function. And then right above that cell, I'm going to add a new cell with a function that I'm going to call grade_by_ model. And I'm going to assume that I'm going to pass in my test_case dictionary.

**VI [03:26]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:17]:** Remember, the test_case dictionary is essentially these objects right here. Each of these dataset values, these are our test cases. I'm also going to pass in the output from our original model call. And then inside of here, we're going to essentially make a call off to a model and ask it to grade the output. So for this, we usually end up writing a fairly long prompt. And again, just to save us a little bit of time, I'm going to copy paste a prompt in. So here we go. I'm going to paste this in. And yes, it is a little bit long, but this is kind of the bare minimum of what we want. So this prompt is going to set a role. It's then going to ask very clearly for the model to evaluate a AI generated solution. We're then going to print out the task. We're then going to list out the solution that was generated by the model. And then we're going to provide some directions on exactly how to respond. In this particular case, I'm asking the model to give me a list of strengths and weaknesses of the AI generated

**VI [04:17]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:19]:** solution, along with some reasoning behind that and an actual score. Now we could just ask for a score by itself, but if you do so, you're gonna see very often you tend to get scores of just six. So if you don't ask for any additional strengths or weaknesses or reasoning, you're gonna very often just get very middling scores because the model kind of assumes, well, could be better, could be worse, we'll give it a six. By asking the model to provide some reasoning, strengths and weaknesses, you really make it hone in and decide upon a more concrete score. So now that we have that prompt in here, I'm going to call our additional grading model. So right underneath it, I'll again make a messages list.

**VI [05:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:01]:** I'll add in a user message. And then because we are getting back some JSON here, we need to once again, make sure we extract that cleanly by using a pre-filled assistant message and a stop sequence. So we'll add an assistant message. with `json` JSON, and then I'll get back some eval_text, and we'll call chat_with_messages and a stop sequence or stop_sequences of, once again, closing `json`. Now this eval_text should be a JSON object with this kind of structure right here. So I'm going to parse that and just return it. So return a json.loads with eval_text.

**VI [06:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:53]:** Okay, so that is our model grader. That's really all it takes to at least get started. So now we need to make sure we actually call this grader to call the grader. I'll go down to our to-do right here. I'm going to replace score with model_grade. And that's going to be coming from our grade_by_ model function. And remember, we have to pass in the test_case, along with the output from actually running the prompt. And then from this, we're going to get a score from model_grade. And I'm also going to extract from that dictionary that gets returned the reasoning behind the score. Inside of this model_grade dictionary that we are returning, there is also going to be the strengths and weaknesses list. You could definitely extract those as well as you want, but I'm just going to keep our example a little bit more concise. I'm going to take the score and reasoning and put them into this final output dictionary. So I will add in some additional keys here of score. Oh, I already have score right there. My mistake.

**VI [06:53]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:58]:** I don't need that, but I do need reasoning. And that will be reasoning. Okay, so that looks good. I'm not going to make sure I run these cells. I'm going to run that one, update run_test_case. And then I'm going to rerun my actual evaluation. That is going to take a while to complete. For me, it takes about 22 seconds this time around. And now if I print out those results, let's see what we get. So I've now got the generated output here. And if I scroll down a little bit, I can take a look at the score that was generated by the model and some reasoning behind that score. So in this case, I got an eight. That's not bad. And that's why I got the eight. And if I keep going down, the next one got a seven. And then finally, I got a six. So the last thing we would probably want to do here is take all these scores, add them together, get an average, and print that out.

**VI [07:58]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [08:54]:** So we get a final, very objective score to tell us how well our prompt is currently functioning. So to average all these scores out and print the results, I'm going to find the run_eval function right here. And I will calculate the average score with a comprehension of result['score'] for result in results. And I'm going to wrap that with a mean function call. And then I will import the mean function from the statistics package. One last step. Let's make sure we actually print out that average score. We'll do a print("Average score: " + str(average_score)) like so. All right, now I'm going to run this code just one more time to make sure everything is working as expected. And after it runs, I see that I do get, in fact, an average score of 7.33. And once again, this gives us finally an actual objective metric. Yeah, it's being graded by a model that might be a little bit capricious sometimes.

**VI [08:54]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [09:54]:** And maybe we could give a better guidance on how to grade things, but at least we have a score that we can start to focus on and try to increase.

**VI [09:54]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
