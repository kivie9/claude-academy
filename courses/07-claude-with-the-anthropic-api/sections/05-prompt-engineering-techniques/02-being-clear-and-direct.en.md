# 5.2 — Being clear and direct

- **Course:** Building with the Claude API
- **Section 5:** Prompt engineering techniques
- **Lesson URL:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287744
- **Video:** Video Player - 05 - 002 - Being Clear and Direct.mp4
- **Subtitle File (.srt):** [`05-02-being-clear-and-direct.en.srt`](../../transcripts/05-02-being-clear-and-direct.en.srt)

---

The first line of your prompt is the most important part of your entire request. This is where you set the stage for everything that follows, and getting it right can dramatically improve your results.

## Being Clear and Direct

When crafting that crucial first line, you want to focus on two key principles: clarity and directness. This means using simple language that leaves no room for ambiguity about what you want Claude to do.

## Clear Communication

Being "clear" means:

- Use simple language that anyone can understand

- State exactly what you want without beating around the bush

- Lead with a straightforward statement of Claude's task

Instead of writing something vague like "I need to know about those things people put on their roofs that use sun - those solar panel things, I think they're called," be direct and write: "Write three paragraphs about how solar panels work."

## Direct Instructions

Being "direct" focuses on how you structure your request:

- Use instructions, not questions

- Start with direct action verbs like "Write," "Create," or "Generate"

Rather than asking "I was reading about renewable energy and geothermal energy sounds neat. What countries use it?" try: "Identify three countries that use geothermal energy. Include generation stats for each."

## Putting It Into Practice

Let's see this technique in action. Starting with a weak prompt that simply asked "What should this person eat?" we can apply our clear and direct approach.

The improved version becomes: `Generate a one-day meal plan for an athlete that meets their dietary restrictions.`

This revision immediately tells Claude:

- What action to take (generate)

- What to create (a meal plan)

- Key constraints (one day, for an athlete, meeting dietary restrictions)

## Results Matter

This simple change can have a significant impact on performance. In our example, the evaluation score jumped from 2.32 to 3.92 - a substantial improvement from just restructuring that opening line.

The key takeaway is that Claude responds best when you treat it like a capable assistant who needs clear direction rather than someone who has to guess what you want. Start strong with a direct action verb, be specific about the task, and you'll see better results right away.

---

## Video Transcript (English)

**[00:00]** With a starting grade of 2.32, we can definitely only go up. So with that in mind, let's take a look at our first prompt engineering technique that we're going to use to improve our prompt. Alright, so we're going to be discussing the idea of being clear and direct. These two rules are really talking about the very first line of your prompt. The first line of your prompt tends to be the most important. In that first line, you want to use simple and direct language, until Claude, with a kind of action verb, exactly what its task is. So for example, we might want to have a first line of a prompt be something like write three paragraphs about how solar panels work. that tells Claude that it's going to have a job and use to write or generate or create something. It also clarifies a little bit of information about the expected output and exactly what that output should contain. So we're really setting an action and providing a task in that very first line. Another great example would be identify three countries that use geothermal energy and for each include generation stats.

**[00:59]** Again, we are telling Claude to do something or give it an immediate task and a little bit of information about the expected output. Let's take this idea of being clear and direct in the very first line of our prompt and see if we can't use it to improve the outcomes of our prompt that we're currently working on. Using that rule that we just learned, I might update this line to say something like, generate a one day meal plan, for an athlete that meets their dietary restrictions. So again, I'm being direct by making use of an action verb at the very start, and then in very simple language, I'm providing a direct task for Claude to fulfill.

**[01:38]** Now let's rerun the cell to get our updated prompt and then rerun the Eval itself. And see if this does anything to improve our score. And I bet as you can guess, yeah, we're probably going to do a little bit better than we did previously. So I think before I had a 2.32, now I'm up to a 3.92. Definitely an improvement, but still not great. So let's move on to the next video and take a look at our next prompt engineering topic in order to improve our prompt a little bit more.
