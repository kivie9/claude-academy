# 8.2 — MCP clients

- **Course:** Claude with Amazon Bedrock
- **Section 8:** Model Context Protocol
- **Lesson URL:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276793
- **Video:** Video Player - 11 - 002 - MCP Clients.mp4
- **Subtitle File (.srt):** [`08-02-mcp-clients.en.srt`](../../transcripts/08-02-mcp-clients.en.srt)

---

The MCP client serves as the communication bridge between your server and MCP servers. Think of it as your access point to all the tools that an MCP server provides. When you need to use external functionality, the client handles all the message passing and protocol details for you.

## Transport Agnostic Communication

One of MCP's key strengths is being transport agnostic - a fancy way of saying the client and server can talk to each other using different communication methods. The most common setup runs both the MCP client and server on the same machine, where they communicate through standard input/output.

But you're not limited to that approach. MCP clients and servers can also connect over:

- HTTP

- WebSockets

- Various other network protocols

## Message Types

Once connected, the client and server exchange specific message types defined in the MCP specification. The main ones you'll work with are:

ListToolsRequest/ListToolsResult: The client asks the server "what tools do you provide?" and gets back a complete list of available functionality.

CallToolRequest/CallToolResult: The client tells the server "run this specific tool with these arguments" and receives the execution results.

## Complete Flow Example

Here's how all the pieces work together in a real scenario. Let's say a user asks "What repositories do I have?" - here's the complete communication flow:

The process starts when a user submits their question to your server. But before your server can ask Claude for help, it needs to know what tools are available.

Your server asks the MCP client for a list of tools. The client sends a `ListToolsRequest` to the MCP server and gets back a `ListToolsResult` with all available tools.

Now your server has everything needed to make the initial request to Claude: the user's question plus the list of available tools.

Claude analyzes the tools and decides it needs to call one to answer the question. It responds with a tool use request.

Your server recognizes that Claude wants to run a tool, but your server doesn't execute tools directly anymore - that's the MCP server's job. So it asks the MCP client to run the tool with Claude's specified arguments.

The MCP client sends a `CallToolRequest` to the MCP server, which then makes the actual request to GitHub to fetch the user's repositories.

GitHub responds with the repository data, which the MCP server wraps in a `CallToolResult` and sends back to the MCP client.

The MCP client passes the tool result back to your server, which then sends it to Claude as part of a follow-up message.

Finally, Claude has all the information it needs and formulates a response like "Your repositories are..." which gets sent back through your server to the user.

Yes, this flow involves many steps, but each component has a clear responsibility. The MCP client abstracts away the complexity of server communication, letting you focus on building your application logic while still having access to powerful external tools and services.

---

## Video Transcript (English)

**[00:00]** The next portion of model context protocol that we're going to investigate is the client. The purpose of the client is to provide a means of communication between your server and a MCP server. This client is going to be your access point to all the tools implemented by that server. Now MCP is transport agnostic. This is a fancy term that just says that the client and the server can communicate over a variety of different protocols. A very common way to run a MCP server right now is on the same physical machine as the MCP client and if these two things are running on the same machine then they can communicate over standard input output and that's what we are going to be setting up later on inside this section. There are however other ways we can connect the MCP client with the MCP server so they can also connect over HTTP or WebSockets or any of a number of other varieties or techniques. Once a connection has been formed between the client and the server they communicate by exchanging messages. The exact messages that are allowed are all defined inside of the MCP spec. Some of the message types that you and I are going to be focusing are the

**[01:04]** list tools request and the list tools result. As you guessed list tools request is sent from the client to the server and it asks the server to list out all the different tools that it provides. The server will then respond with a list tools result message which contains a list of all the different tools that it can provide. Two other common message types that you and I are going to see are the call tool request and call tool result. The first will ask the server to run a tool with some particular arguments and the second will contain the result of the tool run. Now at this point in time we've got this idea of a server and a client but I suspect it's probably not really clear how all this stuff really works together. So here's what we're going to do in the remainder of this video. We are going to walk through an example call between a lot of different things.

**[01:51]** So this will be kind of an involved process but we're going to imagine the communication that goes on between a user, our server that we're putting together, a MCP client, the MCP server, GitHub as some provider that we're trying to access some data from, and Claude. So let's get to it again step by step. First thing we would expect to happen is a user to submit some kind of query or question to our server, like what repositories do I have? At this point it would be up to our server to make a request off to Claude, but in that request we want to list out all the different tools that Claude has access to. So before our server can make the request off to Claude, it's first going to go through a little side detour through the MCP client and the server. So here's what happens.

**[02:30]** The server is going to realize that it needs to see a list of tools to send off to Claude, along with the user's query. So it's going to ask the MCP client to get a list of tools. The MCP client in turn is going to send a list tools request off to the server, and the server will respond with a list tools result. Now that our M CP client has a list of the tools, it will give that list of tools back to the server. And now our server has everything it needs to make an initial request off to Claude. It has both the original message from the user and a list of tools to include. So our server can make request off to Claude with that query and the set of tools. Claude is going to take a look at the tools and realize, you know what, in order to answer the user's original question right here, I really want to call a tool.

**[03:15]** So Claude would respond with some tool use message part. At this point, our server is going to realize that Claude wants to run a tool, but our server is no longer really in charge of executing any tools. Instead, our tools are going to be executed by the MCP server. So in order to run the tool that Claude is asking for, our server is going to ask the M CP client to run a tool with some particular arguments that were provided by Claude. The MCP client, however, doesn't actually run the tool is going to send a call tool request off to the MCP server. The MCP server will receive that request and make a follow request off to GitHub. So this is where we would actually be getting a list of repositories that belong to this particular user. GitHub would respond with that list of repositories. Then the MCP server would wrap up that data inside of a call tool result and send that back to the MCP client. Then the MCP client, in turn, would hand the result off to our server. Now our server has the list of repositories, and it can make a follow up request to Claude

**[04:21]** with the tool result part inside of a user message. So this tool result would include the list of repositories that Claude was asking for. And now Claude has all the information it needs to formulate a final response. So it'll write out some text of something like your repositories are, and then send that back to our server. And our server would send it on back to our user. All right, so this flow, yes, it is rather complicated. The reason I want to show you this is that we are going to see all these different pieces as you and I start to implement our own custom MCP client and MCP server a little bit later on.
