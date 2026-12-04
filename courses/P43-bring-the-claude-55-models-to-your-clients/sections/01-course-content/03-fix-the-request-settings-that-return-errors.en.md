# 1.3 — Fix the request settings that return errors

- **Source:** https://anthropic-partners.skilljar.com/bring-the-claude-55-models-to-your-clients/488604

---

14 min

In this lesson

- Find the settings a 5.5 model rejects with an error, and fix each one before the eval runs.

Tallyweir's developer is moving the everyday questions from Claude Sonnet 4.5 to Claude Sonnet 5.5, and the hard files from Claude Opus 5 to Claude Opus 5.5. Larkstone has built an eval from Tallyweir's own questions, each with a pass or fail check. Before it runs, the developer plans to change the two model IDs and run the build's old test script. That script sends a sample of questions and checks only that each request comes back without an error. It never reads the replies or their [stop reasons](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons). Tallyweir and Larkstone are fictional.
