# 1.2 — Choosing the right effort level in Claude Code
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Cost and Latency Optimization at Scale · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/cost-and-latency-optimization-at-scale/489407
- **Bản tiếng Anh nguyên gốc:** [`02-choosing-the-right-effort-level-in-claude-code.en.md`](./02-choosing-the-right-effort-level-in-claude-code.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Developers working with Claude Code will eventually run into a cost or usage constraint. Still, developers want to work on the frontiers of model intelligence and often default to the most capable model available.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No matter which model you are using, another important dial for cost and token usage is the effort level. Match the effort to the complexity of the task; cost is what happens when you do not, in either direction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Effort does not change what the model knows
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Effort tells your model how many resources to spend on the task in your prompt. If you set effort to the lowest level, the model will try to achieve the objectives of the prompt with as few resources as possible: fewer tool calls, fewer tokens, and less work overall. If you set effort to the maximum, you are signaling to the model that it can and should use as many resources as it needs to complete the objectives in the prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Effort sets how hard the model works, not how much it knows. The model you choose determines the level of capability you are working with. Effort is a signal of how hard you want that model to work.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## When to change the effort
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When the effort is too low for the task, the model will likely stop early and come back to you with unfinished work. That is a signal that what you asked is more complex than the effort you allowed for. Then you have to figure out where it left off and prompt again to get it to continue. In the end that can cost more than if you had set the effort level correctly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the effort is too high, you may not notice it on every prompt or every task: the model will use more tokens than necessary, the response times will be longer, and you will notice a pattern of overthinking, or of identifying more tasks than you actually assigned. You are sending the signal "what I am describing to you is really complex and difficult," and the model will match that signal and treat the work as that complex.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The default sits in the middle, and it is not arbitrary: it is tuned for each model to the level where most tasks finish without overspending. That is why it is the right place to start.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You adjust down for tasks that you know are simple and should not require a big spend of resources: time, turns, tool calls, or document reads. If you have already run this type of task at the default level, try running it one level lower and see if you notice any difference in quality. If not, keep going down one level at a time until you do.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You go up from the default when you know you are describing something that should take a long time and require a lot of turns and double-checking. The other time to turn the effort up is when the task is something you cannot quickly check yourself, and you want more self-checking from the model as it works. The same rule applies in this direction: go up one level, rerun, and stop when it starts finishing the things you think it should.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Which dial to turn: effort or model?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Change the model only if more effort did not fix the problem. Did the model not know enough, or did it not try hard enough? If it knew enough but did not try hard enough, change effort. If it knew enough but worked too hard, that is also an effort problem. If changing the effort is not fixing it and you are not on the most capable model, that is a sign the model you picked does not have the knowledge, or is not capable enough, for the task.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### When you change models, start again at the default
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The level names are the same on every model, but the same level does not mean the same amount of work on a different model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whenever you choose a model, start the effort at the default and adjust up and down as you need to. Say you try a difficult task with the least capable model available, to see if it can do the job for less. After you dial the effort up as high as possible, the model is still not completing the task at the quality level you need, so you go up a model. Do not leave the effort on max; try again at the default. The more capable model may still complete the task with less effort.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whenever there is a new model, including a newer version of the one you already use, revisit the tasks you have been doing. See if you can get the same results with the more capable model at a lower effort, which might make those tasks cheaper.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Setting the effort level
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You can change effort through any of the following:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For this session only:**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **`--effort` flag:** pass a level name when launching Claude Code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For this and future sessions:**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **`/effort`:** run `/effort` with no arguments to open an interactive slider, `/effort` followed by a level name to set it directly, or `/effort auto` to reset to the model default
> - **In `/model`:** while selecting a model, use the left/right arrow keys to adjust the effort slider
> - **Settings:** set `effortLevel` to `low`, `medium`, `high`, or `xhigh` in your settings file
> - **Environment variable:** set `CLAUDE_CODE_EFFORT_LEVEL` to a level name or `auto`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **For one skill or subagent:**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - **Skill and subagent frontmatter:** set `effort` in a skill or subagent markdown file to override the effort level while it runs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A level you set with `/effort` persists into your next session, so use the `--effort` flag when you want a level for one run only. Max uses enough resources that Claude Code makes it session-only unless you set it through the environment variable, so you cannot leave it on by accident.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ultracode is not an effort level. It is a session-only Claude Code setting that runs the model at `xhigh` and, for substantive tasks, also has Claude orchestrate [dynamic workflows](https://code.claude.com/docs/en/workflows), fanning work out to multiple agents.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When more than one method sets the effort, the one nearest the top of the order below wins.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Whatever wins above, your organization may cap it. On Enterprise plans an admin can set a [maximum effort level per model](https://code.claude.com/docs/en/model-config#organization-effort-limits). Levels above the cap do not appear in the `/effort` picker, and if you ask for one with `/effort` or `--effort`, Claude Code runs at the cap and tells you so.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Worked example
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The same prompt run three times on one model, at low, the default, and max: play each level and watch how much work goes into the same result. The prompt asks for a small CSV-to-JSON script tested on a sample file, boring on purpose so the effort levels have room to differ.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Try it in your own environment
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Three separate sessions. Do the same four steps in each one. You assemble the comparison yourself, because `/usage` reports only the session you are in. Check it at the end of each run, write down the token count it reports for the session, then exit and start the next run fresh.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### 1. Launch a fresh session in its own empty folder, at that run's level
*(VI: Chưa dịch tiêu đề)*

```bash
# from an empty folder outside any repo
# run 1 · low
mkdir effort-low && cd effort-low && claude --effort low

# run 2 · default
cd .. && mkdir effort-default && cd effort-default && claude
# then run /effort auto

# run 3 · max
cd .. && mkdir effort-max && cd effort-max && claude --effort max
```

> **EN:**
> The flag (or `/effort auto`) makes each run start at its own level, because `low` through `xhigh` persist into your next session once set with `/effort`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### 2. Paste the same prompt
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Write a script that converts a CSV file to JSON. Save it as csv_to_json.py in this folder. Test it on this CSV, saved as sample.csv:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
name,team,start_date
Priya,Payments,2024-03-18
Marcus,Platform,2023-11-02
Lena,Support,2025-01-27
```

> **EN:**
> [Open in Claude Code](claude://code/new?q=Write%20a%20script%20that%20converts%20a%20CSV%20file%20to%20JSON.%20Save%20it%20as%20csv_to_json.py%20in%20this%20folder.%20Test%20it%20on%20this%20CSV%2C%20saved%20as%20sample.csv%3A%0A%0Aname%2Cteam%2Cstart_date%0APriya%2CPayments%2C2024-03-18%0AMarcus%2CPlatform%2C2023-11-02%0ALena%2CSupport%2C2025-01-27)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### 3. When Claude hands the work back, check what this session used
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> `/usage`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Look for the session's token total; the rest of the screen varies by plan.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### 4. Exit, then go back to step 1 for the next level
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> `/exit`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The three token counts should climb from low to max, and all three folders should hold a working converter. Open the three scripts side by side: the difference in how much got built is the difference you paid for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The habit to keep
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Managing effort comes down to one habit: start at the default, watch what comes back, and adjust one level at a time. Keep that loop running and you will know what level a task needs, and be able to explain to a coworker or an admin why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Learn more
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - [Choosing a Claude model and effort level in Claude Code](https://claude.com/blog/claude-model-and-effort-level-in-claude-code): the concepts behind model choice and effort, from the Claude Code team.
> - [Model configuration](https://code.claude.com/docs/en/model-config): the full reference for `/effort`, settings, precedence, and organization limits.
> - [Maximizing value from Claude Code](https://www.anthropic.com/webinars/claude-code-maximizing-value): a recorded webinar on where a session's tokens go, how to pick the right model and effort level, and what CLAUDE.md and MCP servers add to every turn, from the Claude Code team.
> - [Optimizing for cost and intelligence](https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence): measured results for effort, prompt caching, and model choice, compared on cost per task, from the Claude Platform docs.
> - [Cost Optimization on the Claude API](https://platform.claude.com/cookbook/cost-optimization-cost-optimization): cost levers applied one at a time to a working agent, for Platform builders, from the Claude Cookbook.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
