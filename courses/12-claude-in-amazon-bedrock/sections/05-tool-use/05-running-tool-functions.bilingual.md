# 5.5 — Running tool functions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276762
- **Bản tiếng Anh nguyên gốc:** [`05-running-tool-functions.en.md`](./05-running-tool-functions.en.md)
- **Video bài giảng:** Video Player - 08 - 005 - Running Tool Functions.mp4
- **File phụ đề (.srt):** [`05-05-running-tool-functions.en.srt`](../../transcripts/05-05-running-tool-functions.en.srt)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When Claude responds with a tool use request, your server needs to actually run the requested tool and send the results back. This step involves extracting tool use parts from Claude's response, executing the appropriate functions, and formatting the results properly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Handling Multiple Tool Requests
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude can send multiple tool use parts in a single response. Your code needs to handle this possibility defensively. An assistant message might contain a text part followed by one, two, or even more tool use parts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The flow works like this: Claude sends a request with JSON schema, receives a tool use part, then your server runs the tool and sends back a tool result part for Claude to provide a final response.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Extracting Tool Use Parts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> First, create a function to process all the parts returned from a chat request:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def run_tools(parts):
tool_requests = [part for part in parts if "toolUse" in part]
tool_result_parts = []

for tool_request in tool_requests:
tool_use_id = tool_request["toolUse"]["toolUseId"]
tool_name = tool_request["toolUse"]["name"]
tool_input = tool_request["toolUse"]["input"]
```

> **EN:**
> This comprehension filters the parts list to only include dictionaries that contain a "toolUse" key, ignoring text parts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Running the Actual Tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Create a helper function to execute the requested tool:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def run_tool(tool_name, tool_input):
if tool_name == "get_current_datetime":
return get_current_datetime(**tool_input)
else:
raise Exception(f"Unknown tool name: {tool_name}")
```

> **EN:**
> The key detail here is using `**tool_input` to splat the dictionary of arguments into your tool function. Claude always returns arguments as a dictionary object, so you need to unpack it properly.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Creating Tool Result Parts
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> After running a tool, you need to format the response as a tool result part:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tool result parts require three key properties:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - toolUseId - Must match the original tool use part's ID

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - content - The output from your tool, serialized as a string

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - status - Either "success" or "error"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding Tool Use IDs
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool use ID system becomes important when Claude requests multiple tools in parallel. For example, if Claude wants to run a calculator tool twice:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each tool use gets a unique ID (like "ab3" and "po9"), and your tool results must include the matching IDs so Claude knows which result corresponds to which request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Error Handling
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Wrap your tool execution in try-catch blocks. Claude is intelligent about tool errors and might adjust its approach if you return proper error information:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
try:
tool_output = run_tool(tool_name, tool_input)
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": json.dumps(tool_output)}],
"status": "success"
}
}
except Exception as e:
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": f"Error: {e}"}],
"status": "error"
}
}
```

## Complete Implementation
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's the full function that processes tool requests and returns formatted results:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def run_tools(parts):
tool_requests = [part for part in parts if "toolUse" in part]
tool_result_parts = []

for tool_request in tool_requests:
tool_use_id = tool_request["toolUse"]["toolUseId"]
tool_name = tool_request["toolUse"]["name"]
tool_input = tool_request["toolUse"]["input"]

try:
tool_output = run_tool(tool_name, tool_input)
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": json.dumps(tool_output)}],
"status": "success"
}
}
except Exception as e:
tool_result_part = {
"toolResult": {
"toolUseId": tool_use_id,
"content": [{"text": f"Error: {e}"}],
"status": "error"
}
}

tool_result_parts.append(tool_result_part)

return tool_result_parts
```

> **EN:**
> Once you have the tool result parts, you can send them back to Claude in your next chat request, completing the tool use cycle.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** On to the next step where we are going to actually run a tool using a tool use part that was sent back to us. So in other words, when we get that initial response back that contains a list of parts, we're going to find all the different tool use parts based upon this criteria right here. We're going to run one of our different tool functions. Now there is just one little gotcha here that I want you to be aware of. You see, whenever Claude decides to respond back to us and send back a tool use part, there is a potential that Claude might decide to use multiple tools in parallel. So we need to write our code to be a little bit defensive here and assume that when Claude sends us back this tool use part, there might be more than one.

**VI [00:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [00:41]:** So when we get that assistant message back, we might have a leading text part and then there might be maybe one or two or potentially even more tool use parts in there as well. So again, we just want to make sure we write code to handle this case as well. All right, let's go back over to our Jupyter notebook. We're going to write out some code that's going to extract all these different tool use parts and then run the appropriate tool for each one. Okay, so back over here, I'm going to make a new cell and I'll write out a new function called run tools and that's going to receive all the different parts that we get back from a chat request. So remember whenever we call chat now, we're going to get back text and parts.

**VI [00:41]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:21]:** All we have to do is take parts right there and feed it into this function. Then inside this function, we're going to iterate over that parts list and find all the different tool use requests inside there. So in other words, we want to extract this part and this part and not extract the text part. To do so, I will say tool request is going to be a comprehension with part for part in parts if tool use in part. So in other words, if the part object of that dictionary has the key tool use inside of it, that is a part that we care about.

**VI [01:21]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [01:59]:** So we are grabbing all the objects that have that key right there specifically. Then after that, I'm going to make a list that we're going to build up over time. Of all the different results, we'll use that in a little bit. And then I will start to iterate over all these different tool requests for tool request in tool request. I'm going to extract out the tool use ID, the name and the input to send into the tool. So I will get tool use ID from tool request tool use ID. And to save a little time, I'm going to paste that down twice.

**VI [01:59]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [02:38]:** The next one, I'm going to extract out the tool name. Then update the key on the right hand side. It's not tool name. That's not the key that we need to extract. So it's actually name. That's what the key is right there that we need to get out. So I will make sure I get name. And then finally, the last one we care about is the input. So the tool input and the key is simply input. Now, just to make sure that we are going down the right path, I'm going to add in a little print statement here really quickly. So I'm going to print out. I need to run this given tool name with these given arguments. Then I'm going to test this by calling down here run tools with parts . .

**VI [02:38]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [03:17]:** I'll make sure I rerun the cell above to get a list of parts and then test this out. And I get, all right, I need to run the tool get current day time. And here are the arguments I want to pass into it. Well, that definitely looks good. Next up, I'm going to make a helper function, which is going to be responsible for actually running the tool. So right above run tools, I'm going to make a separate function called run tool. This will take in the name, the tool to run and the arguments to it as well. And then inside of here, I'll put in a very simple series of if statements, many different ways we can do this, but we'll keep it simple. I'll say if tool name is equal to our get current date time function.

**VI [03:17]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:00]:** So if that is the function that Claude wants to run, then I will return get current date time. And I will pass in tool input with star star tool input. So little gotcha here, just something to be aware of, you're always going to get back an object containing all the different arguments that Claude wants to shove into your function. So you're going to take that dictionary and you're going to splat it in with star star into your tool function as I'm showing right here. I'm going to also handle the case where Claude might mistakenly try to ask for a tool that doesn't exist. Now Claude is probably not going to make a mistake here. It's actually much more likely that you are going to make a typo somewhere.

**VI [04:00]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [04:40]:** For example, I might leave off the word time on here and put in just get current date. And this name needs to match up with our actual tool schema. So entirely possible that we're going to make a typo ourselves. And to handle that case, I'm just going to put in an else here. So if I fall into the else case and I don't find the tool to run, I will raise an exception with unknown tool name and then print out the tool name and make sure that I make that a f string. Okay, so now down here inside of our run tools function, I will replace the print statement and I'll say tool output is run tool with tool name and the input to it.

**VI [04:40]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [05:24]:** And now once again, let's try to run the cell. We need to do a print first. Let's make sure we actually see the output. There we go. So now run that. And all right, that looks good. So we got the current time right now in real life. For me, it is 1224 roughly in fact. So at this point, we have achieved this step right here. We have written out some code to call a tool function. So now we need to take the result of that function, whatever the output was in our case, the current time. And we need to send it back to Claude inside of something called a tool result part. So let me show you how we create these tool result parts. Okay, the tool result part looks a little bit like the tool use parts we looked at previously.

**VI [05:24]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:06]:** So these are dictionaries. They're going to have a tool result key and inside a couple of different properties. The first is the tool use ID. And I'm going to tell you about that in just a moment. The second is content that's going to be simply the output that we got from running our tool and we're going to serialize it as a string just in case our tool function end up returning something like a list or a dictionary. So we're going to make sure we turn that into a string and put it right there. Then we're going to also provide a status flag of either success or air. Now it really is important to do air handling here because Claude is rather intelligent when it comes to calling tools. If Claude tries to call the tool and we end up returning an air to it , Claude might try to figure out what's going wrong and maybe it'll adjust the argument that it is providing and eventually figure out how to correctly use your tool.

**VI [06:06]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [06:53]:** So we do want to make sure that we put in some reasonable air handling here and add in that status of either success or air. So now let me very briefly describe what this tool use ID is all about because we saw this previously when we are looking at the tool use parts. So remember, these are kind of like our inputs, they had a tool use ID and now the outputs, the tool results have an ID as well. So here's what they are all about. Remember what I told you at the start of this video. Claude can potentially give us multiple tool use requests inside of a single message. So let's imagine a scenario in which we define a tool called calculator.

**VI [06:53]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [07:30]:** Claude might decide that it needs to run that calculator twice in parallel to execute two different operations. Maybe one is evaluating 10 plus 10 and the second is 30 plus 30. So when we receive these two tool use requests, we're going to eventually have to send back to tool results. And on this scenario, it would be kind of hard for Claude to figure out which of these two results match up with the two original requests. And that's where the ID comes in. So we need to make sure that the result of this operation of 10 plus 10, which might have an ID of 83, has that same ID in the output as well with the appropriate output of , in this case, 20.

**VI [07:30]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [08:09]:** And then the result of 30 plus 30 with an ID of P09 might be right here, P09 with an output of 60. So in short, the entire goal of this tool use ID key inside of here is just to help Claude identify which result is which. All right, let's go back over to our notebook and for every tool use part we got, we are going to generate one of these different tool request parts that will eventually be sent back over to Claude. Back inside of my notebook, I'm going to remove the print statement and make a tool result part that will be a dictionary that has a tool result key.

**VI [08:09]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [08:46]:** And inside of here, we will add in tool use ID content. That will be a list with a dictionary in there with a text of JSON dump string with the tool output. And I need to make sure I import JSON really quickly, which I will do at the top of this cell. And then finally, we need our status flag of success. Now, this is assuming that everything always goes perfectly, but it's entirely possible that one of our tool functions might fail in some way.

**VI [08:46]:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN [09:25]:** So to really handle things

**VI [09:25]:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
