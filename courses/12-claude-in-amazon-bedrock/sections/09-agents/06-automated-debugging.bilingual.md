# 9.6 — Automated debugging
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276812
- **Bản tiếng Anh nguyên gốc:** [`06-automated-debugging.en.md`](./06-automated-debugging.en.md)
- **Video bài giảng:** Video Player - 12 - 006 - Automated Debugging.mp4
- **File phụ đề (.srt):** [`09-06-automated-debugging.en.srt`](../../transcripts/09-06-automated-debugging.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Claude isn't just for writing code in your editor. It can also monitor your production applications and automatically fix errors as they occur. This creates a powerful automated debugging workflow that can catch and resolve issues before they impact your users.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Problem: Production-Only Errors
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> One of the most frustrating debugging scenarios is when your application works perfectly in development but fails in production. You might test everything locally, deploy with confidence, only to discover that certain features aren't working in the live environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Consider a simple chatbot application that works flawlessly during local testing. You can ask questions, generate spreadsheets with fake data, and everything responds as expected. But when you deploy the same code to AWS Amplify and run identical tests, the spreadsheet generation fails silently - the request goes through, but no data appears.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Traditional Debugging Approach
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Typically, you'd need to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Hunt through CloudWatch logs to find error messages

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Parse complex error details and stack traces

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Manually debug why the code behaves differently in production

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Fix the issue and redeploy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This process can be time-consuming, especially when dealing with cryptic error messages like "The provided model identifier is invalid" buried in extensive log output.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Automated Error Detection and Fixing
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Instead of manual debugging, you can create a GitHub Action that runs automatically every day to monitor your production environment. This workflow delegates the entire debugging process to Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's how the automated workflow operates:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Setup : The GitHub Action checks out your repository, installs dependencies, and sets up Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Log Analysis : Uses AWS CLI to fetch CloudWatch logs from the last 24 hours

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Error Processing : Claude analyzes the logs, removes duplicates, and identifies unique errors

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Fix Implementation : Claude attempts to fix each error by modifying the appropriate code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Pull Request Creation : Commits the fixes and automatically opens a pull request for review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Real-World Example
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> In the chatbot example, Claude discovered that the production environment was using an invalid model identifier. The error occurred because of a typo in the model ID that was only referenced in production configuration.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude identified the issue, found the correct model ID format, and updated the configuration file. The fix was then committed with a clear explanation of what went wrong and how it was resolved.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Benefits of Automated Debugging
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Proactive Monitoring : Catches errors before you're even aware they exist

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Time Savings : Eliminates manual log hunting and debugging sessions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Clear Documentation : Each fix comes with detailed explanations

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Review Process : Pull requests allow you to verify fixes before merging

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Continuous Improvement : Runs automatically to catch new issues as they arise

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Implementation Considerations
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When setting up automated debugging workflows:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Configure appropriate AWS permissions for CloudWatch access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Set reasonable limits on the number of errors processed to stay within context windows

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Include logic to deduplicate similar errors

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Ensure the workflow has proper repository write permissions for creating pull requests

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Consider running the workflow during off-peak hours

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> This automated approach transforms debugging from a reactive, manual process into a proactive, automated system that keeps your applications running smoothly with minimal intervention.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Claude Code is not just about helping you author some code inside of your editor. It can also help you after you have deployed your application in monitoring for errors and helping you fix those errors as they arise. So in this video, I'm going to walk you through a sample workflow where we are going to take a look at a production application that is throwing some errors but only in a production environment. We're going to see how we can make use of Claude Code to automatically find and fix those errors. So first, let me show you a little sample application I put together. This is a very simple chatbot, and I'm currently running it locally on my own computer. You can see the evidence for that. I'm currently at localhost 3000. If I ask any question here, let's say maybe what's one plus one, no problem, I'll get back an answer rather quickly.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:43]:** This chat application also has the ability to make simple artifacts. So for example, it can show a built-in spreadsheet. I'm going to ask for a spreadsheet with some fake data. And it appears that everything is working 100% as expected. Now, remember, this application is currently running in my local development environment. But because everything is working just fine, as I'm testing it right now, I might decide to go ahead and deploy it into production. So I've already done that ahead of time. I've already taken this exact app and deployed it off to AWS Amplify. So this is a production version of the exact same app. It is hosted at Amplify right now. I'm then going to execute the exact same test that I showed you a moment to go.

**VI [00:43]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:21]:** I'm going to first ask, what is one plus one? Then I will follow up with the exact same request that I made a moment to go in the local application. So make a spreadsheet with some fake data. And we're going to see that the request goes through. But unfortunately, the spreadsheet itself is completely empty. There's actually no data that has been generated. So it is now clear that something in this production environment is not really working as expected. Everything in development worked just fine. The exact same series of operations, completely fine in development, but specifically in a production environment, I am running into this error. To figure out what the issue is, I could take a look at my CloudWatch logs.

**VI [01:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:59]:** I already opened those up and I've already hunted through those logs and found this source of this error. So I've got an error message here. It states the provided model identifier is invalid. And then I've got a lot of debug information included in here as well. So I, as an engineer, could take this error message, which I had to hunt down inside of my logs and do a little bit of local debugging to try to figure out why this is failing in production, but not locally. Alternatively, I could delegate this entire task off to Claude. Let me show you how inside of my GitHub repository for this project, I created a GitHub action, which is going to run automatically every day very early in the morning.

**VI [01:59]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:36]:** On the screen right now, I have the results of a sample run from earlier today. I'll show you some of these logs from the GitHub action in just a moment. But first, let me show you a diagram that's going to help you understand what is going on inside this. OK, so whenever this GitHub action runs, it's going to check out my repository, install some dependencies, and then install and set up Claude code. I then also install an AWS CLI, which allows me to reach out and get some logs from CloudWatch. I then pass off some directions to Claude code. I ask it to reach out to CloudWatch and find all the errors that have occurred in the last 24 hours. I also include some logic in there to remove duplicate errors and reduce the total number of errors down just to be manageable for Claude's context window.

**VI [02:36]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:18]:** Once Claude has a list of errors, it then iterates over them and attempts to fix each one. And then once Claude hopefully has successfully fixed these errors, it will commit those changes and automatically open a pull request where I can view its work. So in this case, as we just saw, I'm getting an error in our production environment. And I saw that error inside the logs. If I now go over to my list of pull requests right here, I'll say that Claude automatically ran. It automatically found the issue, applied a fix, and then created a pull request. So now I could very easily review this pull request right here. The entire issue is explained to me in plain detail. And in this case, it was just a typo on my behalf.

**VI [03:18]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:56]:** I accidentally put in a invalid model ID that was only used in a production environment. So Claude noticed that it found the correct model ID and put the correct one in committed the changes. So now I can very easily review the changes and merge the pull request. This is just one sample workflow that you might use to automatically monitor and fix your apps in a production environment. Remember, Claude code is very flexible and you can create your own custom workflows just like this one to aid your own debugging efforts.

**VI [03:56]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
