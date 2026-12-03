# 4.2 — Discernment for user experience

- **Course:** AI Fluency for Builders
- **Section 4:** Discernment for builders
- **Lesson URL:** https://anthropic.skilljar.com/ai-fluency-for-builders/486162

---

## What you'll learn

*Estimated time: 45 minutes*

By the end of this lesson you'll be able to:

- *Apply hierarchy, user flows, accessibility, and feedback patterns when specifying what AI should build*

- *Critique AI-generated designs using feedback specific enough to act on*

- *Make intentional tradeoff decisions between speed, polish, and user needs*

## Discernment for user experience

*(2 minutes)*

As AI speeds up implementation, design becomes the differentiator. This lesson covers the UX principles that matter most when working with AI, why “make it look good” produces nothing useful, and how to close the gap between a critique you’d give a colleague and a description AI can execute.

[Embedded: iframe](https://www.youtube.com/embed/jgcF2d0kW7U)

UX Lab: Apply the four principles

Each tab shows a food delivery screen with common UX problems AI generates by default. Hover over any element to discover what’s wrong — then click Show Fix to see how it should be built.

Clarity
Hierarchy
Accessibility
Feedback

Principle 1 of 4

Clarity

Every element should instantly communicate its purpose. Users shouldn’t have to guess what a button does or what a field means.

Show Fix

←
App
⋮

Burger12.00

Fries4.50

Total16.50

Submit

#### Key takeaways

- **When implementation is fast, experience is the differentiator.** Design literacy is a core builder skill.

- **“Make it look good” is a wish, not a spec.** Describe experience with the same precision as a function.

- **AI does not get accessibility right by default.** Specify it, then audit what you get back.

- A good **critique** and an actionable **AI description** are different artifacts. Learn to translate between them.

## Exercise

### The Clinic Wait Time Project, Part 3

Write a design spec for your clinic app — user flows, information hierarchy, interaction patterns — then rebuild it with AI against that spec. Critique the result: where did AI nail it, and where is it technically correct but experientially flat? Run a quick accessibility audit and document what AI missed.

- **Clarity & Mental Model** — Does the output use language and patterns a clinic admin would recognize?

- **Information Hierarchy** — Is the most important information the first thing users see?

- **Accessibility** — Does it pass color contrast, screen reader, and keyboard navigation checks?

- **Feedback & Error Handling** — Does the interface acknowledge user actions and explain what to do when something goes wrong?

## Lesson reflection

- How much of your design spec describes what the interface does versus how it should feel to use?

- After running the accessibility check, did you build with accessibility in mind from the start, or add it at the end?

## What's next

You’ve looked at your Clinic Wait Time Checker through both a code lens and a UX lens. In the next lesson, you’ll tackle the hardest question: what does it mean to actually stand behind what you build?

#### Feedback

As you progress through the course, we'd love to hear from you about how you are using concepts from the course in your work, plus any feedback you may have. Share your feedback [here](https://docs.google.com/forms/d/e/1FAIpQLScUKtBMYFxnHE30yCMAuJ55ntOmfWckEFpHLYuLVBwgtBnmcw/viewform?usp=header).

#### Acknowledgments and license

*Copyright 2026 Anthropic. This course was developed in partnership with CodePath, building on the AI Fluency Framework developed by Prof. Rick Dakan (Ringling College of Art and Design) and Prof. Joseph Feller (University College Cork). Released under the CC BY-NC-SA 4.0 license.*

---

## Video Transcript (English — from Claude Academy)

As implementation gets faster, design and user experience become even more important. You don't need to become a designer, but you do need to recognize good experience, spec for it, and iterate towards it. A few principles here to guide you.

One is clarity. If users can't tell what your product does, or how to get started, they're gone. Clarity means unifying form and function while respecting people's mental models. Users arrive with expectations, shaped by other software and by the world. Keep it simple and map your interface to concepts they recognize. A patient checking wait times expects it to work like every other status checker.

Two is hierarchy and progressive disclosure. Make it easy for people to scan and find the information that is needed. Don't overwhelm them. Use text size and weight to create good headers. Minify the amount of unneeded elements, and allow people to find the information they need as they need it instead of cramming it all into one space.

Three, accessibility is a baseline, not a nice to have. Screen reader compatibility, color contrast, keyboard navigation, you should ask the AI for these explicitly every single time and build test cases to validate.

Four, feedback and responsiveness. When the user does something, the interface should acknowledge it, not lead the user to question if something might be broken. Loading states, confirmations, and error messages that explain what to do next, all in simple human language, help build trust.

The gap between making it look good and a good experience is enormous. Make it look good is a wish. Put the wait time in the largest text on the page, use a single color to indicate status, and make the refresh time visible so the patient knows how stale the number is, is an actionable, strong Description.

This is Description and Discernment working together. You describe the experience precisely, AI builds it. You evaluate what comes back against what you intended. You describe the gap, repeat.

One thing you'll notice in the exercises, the critique that you'd give a colleague and the description AI needs are not the same document. This feels cluttered is a fair critique, but it's useless instruction for AI. Part of design literacy is learning how to translate your own taste into something that is executable. Let's put it to work.

---

## Video Transcript (English — from Claude Academy)

As implementation gets faster, design and user experience become even more important. You don't need to become a designer, but you do need to recognize good experience, spec for it, and iterate towards it. A few principles here to guide you.

One is clarity. If users can't tell what your product does, or how to get started, they're gone. Clarity means unifying form and function while respecting people's mental models. Users arrive with expectations, shaped by other software and by the world. Keep it simple and map your interface to concepts they recognize. A patient checking wait times expects it to work like every other status checker.

Two is hierarchy and progressive disclosure. Make it easy for people to scan and find the information that is needed. Don't overwhelm them. Use text size and weight to create good headers. Minify the amount of unneeded elements, and allow people to find the information they need as they need it instead of cramming it all into one space.

Three, accessibility is a baseline, not a nice to have. Screen reader compatibility, color contrast, keyboard navigation, you should ask the AI for these explicitly every single time and build test cases to validate.

Four, feedback and responsiveness. When the user does something, the interface should acknowledge it, not lead the user to question if something might be broken. Loading states, confirmations, and error messages that explain what to do next, all in simple human language, help build trust.

The gap between making it look good and a good experience is enormous. Make it look good is a wish. Put the wait time in the largest text on the page, use a single color to indicate status, and make the refresh time visible so the patient knows how stale the number is, is an actionable, strong Description.

This is Description and Discernment working together. You describe the experience precisely, AI builds it. You evaluate what comes back against what you intended. You describe the gap, repeat.

One thing you'll notice in the exercises, the critique that you'd give a colleague and the description AI needs are not the same document. This feels cluttered is a fair critique, but it's useless instruction for AI. Part of design literacy is learning how to translate your own taste into something that is executable. Let's put it to work.
