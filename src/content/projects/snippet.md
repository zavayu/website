# Snippet

*Rethinking how we interact with language models, why intelligence should run on our own hardware, and what it takes to bring AI directly into the desktop.*

---

I use AI extensively throughout my day. Whether I'm developing software, reading research papers, or learning something new, language models have become a fundamental part of how I work.

But as I've incorporated AI more deeply into my workflow, I've become increasingly aware of the limitations of how we access it.

Sometimes, I just want to know what a word means or a sentence explained explained in context. Sometimes, I want to ask a quick technical question and immediately return to what I was doing.

These interactions rarely require a frontier language model, yet we often approach them the same way we approach complex coding sessions or extensive research tasks.

I wanted to build something different.

That became **Snippet**, a local desktop AI assistant that brings language models directly into the applications we already use.

## The Problem With How We Use AI

One of the motivations behind Snippet came from my experience using ChatGPT and Codex.

With ChatGPT and Codex now sharing a usage allowance for metered interactions, I've become more conscious of how I spend that allowance. I'd much rather dedicate it to complex engineering problems, extended coding sessions, and in-depth research than disposable one- or two-turn conversations.

This becomes particularly noticeable when I'm working in a Codex session.

I'll occasionally encounter an unfamiliar technical term or a sentence that I don't fully understand. I could ask Codex to explain it, but that introduces an unrelated exchange into a conversation whose context I'd prefer to preserve for the actual engineering task.

Alternatively, I could open another conversation, copy the relevant text, ask my question, and return to Codex. But that introduces unnecessary friction and, depending on the model I use, potentially consumes the same usage allowance.

What I really wanted was a way to have a throwaway conversation.

Something that could answer a quick question, disappear when I was finished, and leave both my existing conversation and my usage allowance untouched.

These interactions don't require exceptional reasoning capabilities. They just need to be accessible, fast, and good enough.

## Why Are We Renting Intelligence?

Beyond the practical inconvenience, there's a broader aspect of modern AI that has always bothered me: the idea that we have to continuously rent access to intelligence.

We've become accustomed to owning hardware capable of running increasingly sophisticated software. Yet when it comes to AI, the dominant experience is still one in which we send requests to someone else's computer and depend on their infrastructure, pricing, and usage restrictions.

Cloud inference makes sense for many applications, particularly those requiring the capabilities of frontier models. But I don't think it should be the default for every interaction.

Open-weight models are becoming increasingly capable, consumer hardware continues to improve, and inference runtimes are making these models more accessible.

> I don't think every question should require a request to a data center.

Running models locally doesn't make intelligence entirely free. There are still hardware costs, electricity consumption, and computational limitations. But it changes the relationship between the user and the technology.

Instead of purchasing access to intelligence on a recurring basis, users can run models on hardware they already own, choose which models they use, and decide how their information is processed.

I'm convinced that local inference will play a fundamental role in the future of personal AI.

Snippet is my attempt to build toward that future.

## Bringing AI Into the Desktop

I didn't want to build another application where users manually paste text into a conversation window.

I wanted an application that could retrieve context directly from whatever software the user was interacting with.

A web browser. A code editor. A PDF reader. A terminal. A messaging application.

The source of the information shouldn't matter.

With Snippet, users can highlight text within an application and invoke a lightweight interface that immediately makes that selection available to a language model.

From there, they can explain unfamiliar concepts, summarize passages, refine writing, ask contextual questions, or continue a conversation.

There's no need to switch applications or manually transfer information. When the interaction is finished, the user can dismiss Snippet and return to their original task.

This is particularly useful alongside other AI tools. Snippet isn't intended to replace ChatGPT or Codex. Instead, it handles the smaller, more disposable interactions that don't necessarily warrant using those tools.

The goal is to make accessing AI as natural as copying text or performing a web search.

## Designing the Architecture

I wanted Snippet to be lightweight, extensible, and capable of running on consumer-grade hardware without depending on cloud inference.

I chose Rust for the backend, Tauri as the desktop application framework, and React with TypeScript for the frontend. Ollama provides the underlying local inference runtime.

```mermaid
flowchart TD
    Desktop["Windows Desktop"]

    subgraph Capture["Context Capture"]
        Text["Text Selection"]
        Screen["Screenshot"]
        OCR["Optional OCR"]
        Screen --> OCR
    end

    subgraph App["Snippet"]
        UI["React / TypeScript Interface"]
        Backend["Rust / Tauri Backend"]
        UI <-->|IPC and Events| Backend
    end

    subgraph Local["Local Inference"]
        Ollama["Ollama Runtime"]
        Models["Language and Vision Models"]
        Ollama <--> Models
    end

    Desktop --> Text
    Desktop --> Screen
    Text --> Backend
    OCR --> Backend
    Screen --> Backend
    Backend <-->|Streaming Inference| Ollama
    Backend <-.-> Research["Optional Web Research"]
```

*Figure 1. High-level architecture of Snippet.*

The architecture separates three fundamental responsibilities: acquiring context from the operating system, coordinating inference requests, and presenting responses to the user.

Rust handles native operations and asynchronous communication with the inference runtime, while React manages the interface and conversation experience.

Tauri bridges these layers, allowing Snippet to combine low-level operating system integration with a modern interface while utilizing the operating system's existing webview.

This separation also makes it possible to introduce new context sources, models, and capabilities without fundamentally redesigning the application.

## The Challenge of Capturing Context

One of the most interesting engineering challenges in building Snippet started with a deceptively simple question:

*How do you retrieve the text a user has highlighted?*

I wanted Snippet to work across applications without requiring individual browser extensions, editor plugins, or application-specific integrations.

However, Windows applications don't all expose their content in the same way. A browser, native desktop application, PDF viewer, and code editor may each handle text selection differently.

A single capture mechanism is therefore insufficient for reliable system-wide compatibility.

To address this, I implemented a layered capture mechanism using Windows accessibility interfaces and clipboard-based fallbacks.

```mermaid
flowchart TD
    A["Invoke Snippet"] --> B["Windows UI Automation"]
    B --> C{"Text retrieved?"}
    C -->|Yes| H["Captured Context"]
    C -->|No| D["Legacy Accessibility API"]
    D --> E{"Text retrieved?"}
    E -->|Yes| H
    E -->|No| F["Clipboard-based Capture"]
    F --> G{"Text retrieved?"}
    G -->|Yes| H
    G -->|No| I["No Selected Text"]
```

*Figure 2. Simplified text capture pipeline.*

Windows UI Automation provides the primary mechanism for retrieving selected content. When an application doesn't expose its selection through this interface, Snippet can fall back to legacy accessibility APIs or clipboard-based capture.

Some applications, such as code editors, require additional handling because of how they expose their content to the operating system.

The difficulty wasn't in processing the text itself. It was in reliably obtaining that text across an environment containing applications with fundamentally different implementations.

This was particularly important because application independence is central to what I wanted Snippet to accomplish. Having to think about whether a particular application supports Snippet would undermine the convenience I was trying to create.

## Running Language Models Locally

Snippet integrates with Ollama, which handles model loading, inference, and hardware utilization.

Rather than implementing an inference engine from scratch, I built an asynchronous integration around an existing model runtime using Rust and Tokio.

Generated tokens are streamed from the inference runtime through the backend and into the frontend, allowing users to begin reading responses before generation is complete. Users can also interrupt ongoing generation and continue conversations with previously established context.

Separating the application from the underlying inference runtime allows users to experiment with different models based on their available hardware and desired capabilities.

However, supporting different models introduced some interesting challenges of its own.

## Giving AI Eyes

One of the most challenging aspects of building Snippet was figuring out how to give smaller language models useful visual context.

Not everything displayed on a desktop is accessible through text selection. Sometimes, the information I want to ask about exists in an image, a scanned document, or an application that doesn't expose its content through accessibility interfaces.

The obvious solution was to capture a screenshot and pass it directly into a multimodal language model.

In practice, it wasn't that simple.

### When multimodal isn't enough

During early development, I experimented with `gemma4:e4b`, a relatively lightweight multimodal model that was attractive for running on consumer hardware.

Although the model supported image inputs, I found its ability to interpret screenshots particularly disappointing. It frequently struggled to make out text, even when the text was clearly legible to me.

This was a significant problem for Snippet. Much of the visual information I wanted to process consisted of text embedded within screenshots. If the model couldn't reliably read that text, its ability to answer questions about the screenshot was severely limited.

Rather than immediately moving to a larger model, I decided to approach the problem differently.

What if the language model didn't need to read the image at all?

### Building an OCR pipeline

I introduced an optical character recognition (OCR) pipeline to extract text from screenshots before passing the resulting context to the language model.

Instead of asking a single model to both interpret an image and reason about its contents, I could separate those responsibilities.

A dedicated OCR system would handle text recognition, while the language model would focus on understanding the extracted information and answering the user's question.

This allowed smaller models to work with visual content that they otherwise struggled to interpret. It also meant that models without native multimodal capabilities could still answer questions about text contained within screenshots.

For text-heavy content, this approach was particularly useful. The model didn't necessarily need to see the pixels. It just needed access to the information those pixels represented.

### When the solution becomes the bottleneck

As I experimented with larger multimodal models, however, I discovered another problem.

More capable vision-language models were often able to interpret screenshots directly. They could read the text, understand its surrounding context, and reason about the image without requiring a separate OCR step.

In those cases, the pipeline I had built to improve smaller models became unnecessary overhead.

When using a model-based OCR pipeline, processing a screenshot could require loading two separate models: one for text extraction and another for language inference.

On consumer hardware, this is not a trivial cost. Keeping both models resident can increase memory pressure, while loading and unloading them introduces additional latency. A pipeline designed to improve the experience of running smaller models could actually make the experience worse when using larger, more capable models.

| Approach | Advantages | Limitations |
|---|---|---|
| Small multimodal model | Lower memory requirements and direct image input | Can struggle with text recognition |
| OCR + language model | Improves access to text in screenshots and supports text-only models | Additional processing and potential model-loading overhead |
| Larger multimodal model | Direct visual understanding without a separate OCR stage | Higher memory and computational requirements |

There wasn't a universally optimal approach.

A smaller model could benefit significantly from OCR, while a larger model might perform better by bypassing the pipeline entirely. Even the choice of OCR implementation mattered, since native OCR and model-based OCR have different resource requirements.

This led me to support multiple approaches to visual context rather than forcing every screenshot through the same pipeline.

> The best inference pipeline isn't necessarily the one with the most capabilities. It's the one that uses the available resources most effectively.

Giving AI eyes turned out to be less about adding multimodal support and more about balancing model capabilities, memory consumption, latency, and the quality of the information being provided.

It's one of the clearest examples of how building local AI applications differs from building applications around cloud-hosted models. You can't simply assume that computational resources will be available. Every additional model and processing stage has a cost that the user experiences directly.

## Making the Most of Smaller Models

One of the realities of building local-first AI applications is that you can't assume access to unlimited computational resources.

Consumer hardware has finite memory, limited compute capacity, and varying inference performance. A model that runs comfortably on a dedicated desktop GPU may struggle on a laptop.

But this raises an interesting question: how much intelligence do we actually need for most of our interactions?

Consider the types of questions that originally motivated Snippet:

- What does this technical term mean?
- Can you explain this sentence?
- What does this function do?
- Can you summarize this paragraph?
- How can I phrase this more clearly?

These are relatively constrained problems. They don't necessarily require extensive reasoning, enormous context windows, or the capabilities of a frontier model.

A smaller language model with relevant context can often provide a sufficiently useful answer.

My experience with OCR reinforced this idea. A model's limitations can sometimes be addressed by improving the information it receives rather than replacing the model itself. But those improvements need to be evaluated against their own computational costs.

How much context does the model actually need? Can the input be represented more efficiently? Can traditional software handle part of the problem deterministically? Does adding another processing stage actually improve the overall experience?

> Local-first AI is as much a systems engineering problem as it is a machine learning problem.

I believe there's significant room for innovation in the infrastructure surrounding language models, not just in the models themselves.

## Beyond the Chatbot

While Snippet currently focuses on contextual AI assistance, my long-term vision is considerably broader.

I imagine Snippet becoming something closer to a personal desktop agent that understands the environment in which the user is working.

Consider reading a research paper and asking a question about a highlighted sentence. Rather than receiving only that sentence, Snippet could locate the original PDF, retrieve relevant sections, and construct a more informed response.

Or imagine asking Snippet to navigate to an application's settings, locate a file, or open a desktop application.

These interactions move beyond question answering and toward an AI assistant that can actively participate in a user's workflow.

One of the challenges I'm particularly interested in exploring is how to achieve this using smaller, locally hosted models.

Rather than expecting a language model to independently understand and execute everything, I want to explore an architecture in which the model coordinates a collection of structured, deterministic tools.

The model interprets the user's intent, while the underlying software handles execution, validation, permissions, and interaction with the operating system.

By distributing responsibilities between the model and traditional software, I believe it's possible to create useful agentic experiences without relying exclusively on increasingly large language models.

This is the direction I want to take Snippet next.

## Looking Forward

Snippet started because I wanted to ask simple questions without interrupting my workflow, polluting existing conversations, or consuming resources that could be better spent elsewhere.

But the project has become an exploration of something much larger: what personal AI could look like if it were built around the user's existing hardware and environment rather than a remote service.

I don't expect local models to replace frontier cloud models for every task. I still rely heavily on tools like Codex for complex engineering work, and I expect to continue doing so.

But I also don't think every interaction with AI should require a subscription, a network request, or a dedicated conversation.

I want intelligence to become a capability of the computer itself. Something that is readily available, understands the context in which we're working, and can be used without constantly thinking about how much of it we have left.

**Snippet is my attempt to make that experience a reality.**

---

*Built with Rust, Tauri, React, TypeScript, Tokio, and Ollama.*

*Artificial Intelligence · Systems Engineering · Rust · Local Inference · Human-Computer Interaction*
