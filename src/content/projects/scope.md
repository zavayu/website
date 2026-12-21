# Scope

*A local inference debugger for GGUF models.*

![Scope’s Lens workspace showing the token “Paris” rise to rank one at layer 21 of Qwen2.5](/images/projects/scope.png)

During my junior year of college, I took a machine learning class that went deep into the math behind transformers. On the first day, my professor mentioned that most people see LLMs as black boxes. Text goes in, text comes out, and we ignore the complicated bits that happen in between. That class focused on those complicated bits.

By the end of the semester, I felt like I had a pretty strong understanding of LLMs and transformers. But I still had trouble picturing what happened during inference.

The theory and math made sense, but I wanted to see an LLM in action. I wanted to open one up and watch it work, beyond the diagrams of transformer blocks and examples of attention I’d seen in class.

I built Scope so I could step through model inference the way I’d step through code in a debugger.

## How it works

Load a GGUF model, give it a prompt, and press `F5` to run it. A C++ worker runs the model locally through llama.cpp. On supported models, Scope hooks into the computation graph so it can pause at the output of a transformer block. From there, `F11` steps through one layer at a time, and `F10` finishes the current token. You can inspect a sample of the layer’s activations or set a breakpoint that fires when an activation norm crosses a threshold.

The part I find most interesting is the logit lens. Normally, the model takes the vector from its final layer and turns it into a score for every token in its vocabulary. The lens applies the same final normalization and output projection to an earlier layer’s vector to estimate what the model would predict at that point.

In the screenshot above, I gave Qwen2.5 the prompt “The capital of France is” and used the lens to track the token “Paris.” In that run, it first reached the top spot at layer 21. By the final layer, its probability was 45.4% before sampling. Seeing the rank change layer by layer made the forward pass feel a lot more concrete to me.

To see how a single token can change the rest of an answer, select a generated token and pick another candidate. Scope replays the prompt and the tokens leading up to that point, inserts your choice, and generates a fresh continuation.

On compatible models, Scope can also capture the weights of a selected attention head and scale the residual activation at a selected layer. In this GPT-2 run, I recorded attention head 1 and set the residual scale to zero for the final prompt token at layer 1. The Inspector shows both the attention weights and the edited activation row.

![Scope’s Trace workspace showing attention head 1 and the zeroed residual activation row for the final prompt token in GPT-2](/images/projects/scope-attention.png)

## System architecture

The React interface runs in a WebView2 window managed by the Rust host. It sends commands over a local HTTP connection and receives live updates through server-sent events. The host supervises a separate C++ worker that loads GGUF models and runs inference through llama.cpp on the CPU or with Vulkan. The host assembles the worker’s events into a session recording and saves snapshots to local SQLite history.

```mermaid
flowchart TD
    accTitle: Scope system architecture
    accDescr: The React interface talks to the Rust host over local HTTP. The Rust host exchanges JSONL messages with the C++ inference worker and stores history in SQLite. The worker loads GGUF model files and runs llama.cpp on CPU or Vulkan.
    UI["React UI in WebView2"]
    Host["Rust host and session controller"]
    Worker["C++ worker · llama.cpp · CPU or Vulkan"]
    History[("SQLite history")]
    Model["GGUF model files"]

    UI <-->|Local HTTP and server-sent events| Host
    Host <-->|JSONL over process pipes| Worker
    Host <--> History
    Model -->|Model weights| Worker
```

If the inference worker crashes, the Rust host keeps the events it already received and can start a fresh worker for the next run. The [Scope architecture notes](https://github.com/zavayu/Scope/blob/main/docs/ARCHITECTURE.md) go into more detail on the worker protocol, model adapters, and trace format.

## How I made it

This project was a way for me to experiment with GPT 6.3 Astra. After 6.2 Astra flopped (hard), I started hearing some promising reviews of 6.3.

To test it, I went back and forth with Astra about what I wanted from the project. I gave it product requirements and left most of the implementation decisions open. I suggested Rust, Tauri, and reusing llama.cpp. Then I let Astra handle the rest of the implementation.

After about 15 minutes at the medium reasoning setting, Astra spit out an MVP. It was pretty dang good. I played around with it, and it checked almost all my boxes. There were a few bugs and quirks I didn’t like, including a strange reliance on PowerShell scripts. I’ve noticed Astra loves writing these scripts, but I despise PowerShell.

After a few iterations, Astra had created a convincing product that worked surprisingly well. The craziest part was that it had only used 15% of my five-hour usage limit.

As frontier models get better at coding, I’ve started to realize how important it is for software engineers to have an eye for the product. Models can now handle much of the work of translating a product manager’s requirements into code. I find Meta’s title “Product Engineer” a lot more descriptive for many modern software engineering roles.

Most of my “coding” nowadays is reading code and reviewing the product. It’s different from what I pictured when I entered college, and the field is changing so fast that it’s hard to tell what my job will look like five years from now.

Scope gave me a way to ask the questions I had in that class. Now, when a model surprises me, I can go back to the run, see where a prediction starts to take shape, and try a different token to see what follows.
