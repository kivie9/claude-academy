# 8.10 — Prompts in the client

- **Course:** Claude with Amazon Bedrock
- **Section 8:** Model Context Protocol
- **Lesson URL:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276795
- **Video:** Video Player - 11 - 010 - Prompts in the Client.mp4
- **Subtitle File (.srt):** [`08-10-prompts-in-the-client.en.srt`](../../transcripts/08-10-prompts-in-the-client.en.srt)

---

The final step in building our MCP client is implementing prompt functionality. This allows us to list all available prompts from the server and retrieve specific prompts with variables interpolated into them.

## Implementing List Prompts

The `list_prompts` method is straightforward. We call the session's list prompts method and return the prompts:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

## Getting Individual Prompts

The `get_prompt` method is more interesting because it handles argument interpolation. When we request a specific prompt, we pass arguments that get injected into the prompt function. For example, if our server has a "format" prompt that expects a `doc_id` parameter, that value gets passed through and interpolated into the actual prompt text.

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

The method returns messages that form a conversation ready to be fed directly into Claude.

## Testing Prompts in Action

When you run the client and type a forward slash, you'll see available prompts as commands. Selecting a prompt like "format" will prompt you to choose from available documents. The system then:

- Takes the prompt with the document ID interpolated

- Feeds it directly to Claude as a user message

- Claude receives both the instructions and the document ID

- Claude uses available tools to fetch the document content

- Claude responds with the reformatted result

## How Prompts Work

Prompts define a set of user and assistant messages that can be used by the client. These prompts should be high quality, well-tested, and relevant to the overall purpose of your MCP server.

The workflow is:

- Write and evaluate a prompt relevant to your MCP server's purpose

- Define the prompt inside your MCP server using the `@mcp.prompt` decorator

- Your client can request that prompt at any time

- When requesting the prompt, provide arguments that get passed as keyword arguments to the prompt function

- The function uses those arguments to customize the prompt content

This system creates reusable, parameterized prompts that can be shared across different clients and use cases, making your MCP server more versatile and powerful.

---

## Video Transcript (English)

**[00:00]** Our last major task is to implement some functionality inside of our MCP client and allow us to list out all the different prompts that are defined inside the MCP server and also get a particular prompt with some variables interpolated into it. So let's first implement list prompts. I will delete the comment and replace it with a result is await self session list prompts and then I will return result.props and that's pretty much it. And then get prompt. Now, to be clear, when we get an individual prompt, we're going to be given some number of arguments. These arguments will eventually show up inside of our prompt function. So for example, inside a format document right here, we expect to receive a document ID.

**[00:43]** Inside of this our dictionary, the expectation is that there will be a document ID key and that will be passed in to the appropriate function over here and then we will get that value interpolated into the prompt itself. So inside of the get prompt function, I will get a result from self session, get prompt. I'm going to pass in the prompt name. That's the name of the prompt I want to retrieve and then I'll pass in the arguments and then I will return result.messages. So those are the messages coming back. They form some kind of conversation that we want to feed directly into Claude.

**[01:18]** And that's it. That's all we have to do for our client. So now we can test this out inside of the CLI itself. I'll flip back over, run the project again. And now if I put in a slash right here, I'll see that I can access this format command. Now format is really just the name of the prompt that we're going to invoke. So if I select that and then hit space, I'll then be asked to select one of the different documents. You'll go with plan.MD, I'll hit enter and then we're taking that entire prompt, really just that single user message and feeding it directly into Claude.

**[01:54]** So Claude now has the instructions to go and reformat a document into Markdown syntax. And it has also been given the ID of the document that we want to reformat. So the first thing it needs to do here is go and fetch that document 's contents. And it will do so by using the get document tool. And then finally, Claude is going to respond with the Markdown version of this document. So here is the document with a bunch of Markdown syntax inside of it. All right, since it looked like this worked as fine, let's do a quick recap on prompts and make sure we understand what they are all about. We begin by writing out and evaluating a prompt that has some relevancy to our MCP server's purpose.

**[02:32]** In our case, we were making a document server. So having some functionality or something about rewriting a document in a different style, I think it kind of makes sense. Once we have put our prompt together, we'll define a Sonnet inside the MCP server and then our client can ask for that prompt at any point in time. When we ask for the prompt, we will put in some number of arguments that will be provided to this prompting function right here as keyword arguments. And then our function can make use of those keyword arguments inside the prompt itself.
