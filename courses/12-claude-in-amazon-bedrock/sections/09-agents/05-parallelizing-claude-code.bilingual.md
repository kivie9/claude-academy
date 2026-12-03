# 9.5 — Parallelizing Claude Code
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 9:** Agents
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276810
- **Bản tiếng Anh nguyên gốc:** [`05-parallelizing-claude-code.en.md`](./05-parallelizing-claude-code.en.md)
- **Video bài giảng:** Video Player - 12 - 005 - Parallelizing Claude Code.mp4
- **File phụ đề (.srt):** [`09-05-parallelizing-claude-code.en.srt`](../../transcripts/09-05-parallelizing-claude-code.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Running multiple instances of Claude Code in parallel is one of the biggest productivity gains you can achieve. Since Claude is lightweight, you can easily spin up several copies, assign each a different task, and have them work simultaneously. This effectively gives you a team of virtual software engineers working on your project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Challenge: File Conflicts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The main problem with parallel instances is that they might try to modify the same files at the same time. This can lead to conflicting or invalid code since each instance isn't aware of what the others are doing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The solution is to give each Claude instance its own separate workspace. Each instance works with its own copy of your project, makes changes in isolation, and then merges those changes back into your main project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Git Worktrees
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Git worktrees are perfect for this workflow. If your project is already managed by Git, you can use worktrees immediately. They're like an extension of Git's branching functionality that lets you create complete copies of your project in separate directories on your machine.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each worktree corresponds to a separate branch. You can have one folder for feature A and another for feature B, each containing a complete copy of your codebase. Then you run separate Claude Code instances in each worktree, working in total isolation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Once each Claude instance finishes its feature, you commit the work and merge it back into your main branch, just like merging any normal Git branch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Automating Worktree Creation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This might sound complicated to manage, but you can delegate the entire workflow to Claude Code itself. You can write a prompt that asks Claude to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Create a new git worktree in a specific folder

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Symlink dependencies that aren't tracked by Git

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Launch a new VS Code instance in that directory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Custom Commands
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Rather than copying and pasting long prompts every time, you can create custom slash commands in Claude Code. Add a `.md` file to `.claude/commands` to create a custom command.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The custom command can reference `$ARGUMENTS`, which gets replaced with whatever arguments you pass to your command. For example:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `/project:create_worktree feature_a` creates a worktree named "feature_a"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - `/project:create_worktree develop` creates a worktree named "develop"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Parallel Development in Action
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's how the complete workflow looks in practice. You can create multiple worktrees for different features:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each Claude instance works on its assigned task:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Update document tests

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add logging

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add note-taking tools

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Add a subtract tool

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Merging Changes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When the features are complete, you can automate the merge process too. Create another custom command that tells Claude to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Change into the worktree directory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Examine the latest commit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Change back to the root directory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Merge the worktree branch

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Handle any merge conflicts automatically

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude can even resolve merge conflicts automatically based on its understanding of the changes made in each branch.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Results
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> This approach scales to as many parallel instances as you can manage. Instead of working on features sequentially, you can have multiple Claude instances developing different parts of your project simultaneously. It's like having your own team of developers, each working in their own isolated environment before bringing their work together.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The productivity gains are substantial - you're essentially multiplying your development capacity by the number of parallel instances you run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we are going to explore one of the greatest productivity gains around Claude Code. Because Claude is a lightweight process, you can easily run multiple copies of it. Each instance can then be given a task, and the separate instances will then work in parallel. This technique allows a single developer to command their own team of virtual software engineers. So in the remainder of this video, I'd like to show you some of the specifics of implementing this workflow on a real project. The first big challenge to address is the fact that two instances of Claude might want to work with the same file around the same time. They might end up writing conflicting code or even invalid code, because they're not aware that some other process is modifying that same file.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:40]:** To solve this, we can make sure that each instance gets its own separate workspace. Each instance can then work with its own copy of your project, make changes, and then eventually merge those changes back into your primary project workspace. A common way of implementing this is by using a Git work tree. Git work trees are a feature of Git. So if your project is already managed by Git, you can use work trees immediately. Work trees are like an extension of Git's built-in branching functionality. A work tree allows you to create a total copy of your project inside of a new directory on your development machine. Each work tree corresponds to a separate branch.

**VI [00:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:19]:** So if we have feature A on the left and feature branch B on the right, we can easily create two separate folders, each of which contain a complete copy of our code base. Then we can run separate instances of Claude code for each work tree. They will each work in their own separate environment in total complete isolation. Once each copy of Claude code has then finished some feature, we can then commit the work for each work tree, and then merge them back into our main branch, just like we would merge a normal branch. Now, this might sound like a really complicated workflow that would be very tough to manage, but remember, you can delegate an amazing amount of work to Claude code, including tasks around Git, so we can actually get Claude code itself to manage this entire workflow.

**VI [01:19]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:06]:** Let me show you how. First, we could write out a prompt that will ask Claude to create the work tree for us. We might ask it to also open up our code editor inside of the newly created work tree folder, and that's what I'm asking for inside this prompt. I'm asking Claude to make a new work tree inside of a directory at trees slash feature A. I'm then going to ask it to SimLink in some dependencies because those are not tracked by Git, and so they will not be automatically copied into the work tree directory. And then I'll ask Claude to also open up my code editor inside of that new subdirectory. Now, let me show you how this would actually all work. So I'm gonna take this exact prompt right here.

**VI [02:06]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:44]:** I'm going to run it inside of Claude code. Claude will then create the work tree, create the SimLink of the virtual environment, and then open up a new code editor instance inside of this new subproject folder. Inside of my original editor window, I'll see that there is a new trees directory, and inside there is a feature A folder. Inside that feature, a folder is a total copy of my project, and that copy has been opened up automatically inside of this new editor window. So inside this new editor window, I can launch Claude code and ask it to fulfill some task. Maybe add in some new feature or write tasks or do whatever else I need.

**VI [02:44]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:21]:** And now this instance of Claude code is running in total isolation. Before I ask Claude code to do anything inside of here, however, I want to point out that this is a really long prompt to remember, and it's really tedious to have to copy paste all over the place anytime that we would want to create a new work tree. So we're gonna do a quick side topic here really quickly, a little side feature of Claude code that makes it really easy to create and merge in these separate work trees. So we could automate this entire prompt by making use of another feature of Claude code, support for custom commands. You can add in custom slash commands to Claude code by creating a markdown file inside of a special directory inside of your project.

**VI [03:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:02]:** The special directory is dot Claude slash commands. Inside of a file inside that directory, we'll write out our entire prompt, and then we can easily run this custom prompt anytime we want to. Let me show you how we can use this feature to easily create a new work tree. So inside of my original editor window, I'm going to make a new folder called dot Claude. Inside there, I'll make another folder called commands. And then inside that, I'm gonna make a file called how about create work tree dot MD. And then inside of that, I'm gonna paste the prompt that we saw just a moment ago. Now this prompt has a hard coded feature name or a hard code branch of feature underscore A.

**VI [04:02]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:46]:** And I don't always want to have exactly that string. So I'm gonna replace it with a special string of dollar sign arguments, all capitals. This allows us to inject some additional argument when we actually run this custom command. So now if I save this file and restart Claude code very quickly, I can run slash project colon, create work tree. It's called specifically create work tree 'cause that is the name of the file I create inside that commands directory. I'll then put in a space and then the name of this new work tree.

**VI [04:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:23]:** I'm gonna call it feature underscore B this time around. So now feature B is gonna be taken and substituted in for wherever I had placed dollar sign capital arguments. So now if I run this, I should very quickly see a new work tree created. And before long, I've got my new code editor instance. So now this one is open inside of work tree feature underscore B. And I can see that the additional work tree has been created inside that tree's directory. Now that we've seen how we can create multiple different work trees, I want to give you a full demo here. I'm going to create four separate work trees. Each one is going to be designed to complete some different tasks.

**VI [05:23]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:01]:** So I'm gonna have four instances of Claude code running. The first one is going to add in some tests around documents. The second one is gonna add in some logging. The third one is gonna add in two new tools and then the fourth one is gonna add in a subtract tool. I'm going to run all these tasks in parallel and then I'm going to merge the changes from all them back into my main branch. So for step number one, I'm going to create four separate work trees. I now have four separate editor instances, one for each feature that I want to implement. I will start up Claude code in each and give each of them some directions on some feature to add in. When a work tree is complete, I will ask Claude to commit that code.

**VI [06:01]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:39]:** Then when they are all complete, it is time to merge all these changes from these different branches back into my main branch. We do not have to do this by hand. Instead, we can ask Claude to do it for us. So I put together another prompt here, which I'm going to wire up as an additional custom command inside my project. This prompt is asking Claude to go into one of our different feature work trees, take a look at the most recent commit just to understand what was done and then attempt to merge those changes back into the main branch. I'm going to add this prompt in as another custom prompt inside my project. So inside of Claude commands, I'll make a new file. I'll call this one merge work tree, paste that in. I'll then restart Claude code.

**VI [06:39]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:18]:** I'll then run the merge work tree command and I'm going to first ask it to merge and how about the document tests branch that was just created. I can then repeat this process for all the other work trees as well. When I merge in the subtract feature, there will be a merge conflict, but Claude is going to automatically resolve the conflict for me. When everything is merged in, I can then ask Claude to clean up all these different work trees that have been created. And that's it.

**VI [07:18]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:57]:** So I've now implemented four separate features entirely in parallel through the use of Git work trees. This is clearly a really big productivity increase

**VI [07:57]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
