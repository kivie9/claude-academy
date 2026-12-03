# AI Capabilities and Limitations

- **Course URL:** https://anthropic.skilljar.com/ai-capabilities-and-limitations
- **Category:** AI Fluency Series
- **Extracted Content:** 6 sections · 14 lessons

> An introductory course about how AI works

## About this course

Most people's first experience with a generative AI system is a mix of delight and confusion. It produces a polished summary of a dense report in seconds, then confidently invents a citation that doesn't exist. It follows a detailed instruction perfectly, then ignores a simple one in the very next message. Without a mental model of what's happening underneath, these moments feel random — and it's hard to know whether to trust the next output, or how to fix the last one.

This course gives learners that mental model. It's the companion to AI Fluency: Framework & Foundations: where that course teaches the human competencies (Delegation, Description, Discernment, Diligence), this one teaches the machine properties those competencies are responding to. The two are designed to be taken in either order, and together they form a complete picture of effective human-AI collaboration.

We organize the course around four properties that shape what an AI system can and can't do for you: Next Token Prediction (where AI answers come from), Knowledge (what the model actually knows, and why it can be confidently wrong), Working Memory (what it's paying attention to right now, and what falls off the edge), and Steerability (how much control your instructions really give you). Each property sits on a spectrum from capability to limitation, and each section pairs a short explanation with a hands-on exercise so you can feel where the edges are rather than just read about them.

The final section looks at what happens when these properties collide — because in real use, they always do. A long document pushes against working memory while also straying into knowledge the model doesn't have; a vague instruction tests steerability at the same moment next-token prediction is reaching for whatever sounds most plausible. We close with a practical diagnostic: how to look at an unexpected output, recognize which kind of unexpected it is, locate roughly where on the capability-to-limitation continuum your task landed, and respond with a targeted fix instead of a generic retry.

## Prerequisites

None. This course assumes no technical background and no prior experience with AI tools. If you've already completed AI Fluency: Framework & Foundations, you'll recognize where each property connects to the 4Ds — but it's not required.

## Who this course is for

Anyone who uses, or is about to start using, generative AI in their work or studies and wants to understand why it behaves the way it does. Educators, students, knowledge workers, and team leads will all find the same core model useful, because the properties it describes don't change across use cases.

## Complete Curriculum

### 1. Getting started (3 lessons)

The word 'AI' covers a lot of ground. This section narrows it to the kind of system you'll actually be working with — large language models — and explains how two training stages, pretraining and fine-tuning, turn a raw text predictor into the helpful assistant you interact with. Along the way you'll meet the four-property framework that organizes the rest of the course.

- [1.1 Intro to AI Capabilities and Limitations](./sections/01-getting-started/01-intro-to-ai-capabilities-and-limitations.en.md)
- [1.2 What We Mean by AI](./sections/01-getting-started/02-what-we-mean-by-ai.en.md)
- [1.3 How AI Gets Its Character](./sections/01-getting-started/03-how-ai-gets-its-character.en.md)

### 2. Next Token Prediction (2 lessons)

Every answer an AI gives is built one token at a time, by predicting what should come next. This section shows what that means in practice: why the model is excellent at well-worn paths like summarizing or reformatting, why it can produce things that sound true but aren't, and how to recognize when a task is pushing into territory where prediction alone isn't enough.

- [2.1 Next Token Prediction](./sections/02-next-token-prediction/01-next-token-prediction.en.md)
- [2.2 Try it out](./sections/02-next-token-prediction/02-try-it-out.en.md)

### 3. Knowledge (2 lessons)

A model knows what was in its training data — frequently, recently, and consistently. This section unpacks what that implies: it's strong on mainstream topics and popular languages, weaker on anything rare, recent, niche, or contested. You'll practice judging where a question sits on that spectrum, so you know when to trust the answer and when to bring your own sources.

- [3.1 Knowledge](./sections/03-knowledge/01-knowledge.en.md)
- [3.2 Try it out](./sections/03-knowledge/02-try-it-out.en.md)

### 4. Working Memory (2 lessons)

The context window is the model's working memory: everything it can pay attention to right now, and nothing else. This section covers what fits, what quietly falls off the edge, why attention isn't uniform across a long document, and why a fresh session doesn't remember the last one. You'll learn to size up a task against the window before you start, instead of discovering the limit mid-conversation.

- [4.1 Working Memory](./sections/04-working-memory/01-working-memory.en.md)
- [4.2 Try it out](./sections/04-working-memory/02-try-it-out.en.md)

### 5. Steerability (2 lessons)

Your instructions are how you steer — but not all instructions land equally. Short, concrete, verifiable asks ('respond as a table', 'under 100 words') work reliably; long reasoning chains, abstract requests, and demands for native precision are where steering starts to slip. This section helps you tell the difference and rewrite a wobbly instruction into one the model can actually follow.

- [5.1 Steerability](./sections/05-steerability/01-steerability.en.md)
- [5.2 Try it out](./sections/05-steerability/02-try-it-out.en.md)

### 6. Putting it all together and next steps (3 lessons)

Real tasks rarely test one property at a time. A long contract review strains working memory while reaching past the model's knowledge; a vague creative brief tests steerability right where next-token prediction wants to fill in something plausible. This section shows you how the four properties collide, and gives you a diagnostic for any unexpected output: name which property is in play, place the task on its spectrum, and apply a targeted fix instead of just trying again.

- [6.1 When Properties Collide](./sections/06-putting-it-all-together-and-next-steps/01-when-properties-collide.en.md)
- [6.2 Next Steps](./sections/06-putting-it-all-together-and-next-steps/02-next-steps.en.md)
- [6.3 Course Quiz](./sections/06-putting-it-all-together-and-next-steps/03-course-quiz.en.md)
