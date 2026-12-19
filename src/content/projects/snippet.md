# Snippet

*A local AI assistant for the Windows desktop.*

![Demo of snippet running](/images/projects/snippet-demo.gif)

I use AI extensively throughout the day, especially when I'm programming. But a surprising number of my interactions with AI are just quick questions. I'll come across a word I don't recognize, a sentence I don't quite understand, or a piece of code I want explained.

Most of these questions don't need a frontier model. They also don't need their own permanent chat.

That's why I built **Snippet**, a desktop application that lets me ask a local language model about whatever I'm working on.

## The problem with how I use AI

Now that usage-metered ChatGPT conversations draw from the same allowance as Codex, I've become a lot more conscious of how I spend my usage. Tokens are a modern-day gemstone, and unlike mega coorperations, I don't have the budget to spend millions on inference. I'd rather save it for long coding sessions or research than spend it on a conversation that lasts two turns.

This comes up quite often when I'm working in Codex. I'll be halfway through an engineering discussion and come across a technical term I'm unfamiliar with. I could ask Codex what it means, but I don't particularly want that exchange sitting in the context of a thread dedicated to solving a different problem.

I could also open a new ChatGPT conversation, copy the text over, and ask there. That works, but it still requires switching applications and, depending on the model, spending some of my shared usage.

What I wanted was a throwaway chat. I could ask my question, get an answer, and go right back to Codex without touching its context or my cloud inference allowance.

## Why are we renting intelligence?

Beyond the practical inconvenience, there's a broader aspect of modern AI that has always bothered me: the idea that we have to continuously rent access to intelligence. I own a computer with a fairly capable GPU, yet most of my AI interactions involve sending a request to someone else's computer and paying for the privilege.

There are good reasons to use cloud inference. I still want access to the best available models for difficult programming and research tasks. But for a question I could answer with a small model running on my own machine, why am I paying someone else to run it?

Local inference isn't free either. Hardware and electricity cost money, and the models I can run at home have limitations. Still, once I have the hardware and a model, I can use it without worrying about hitting a usage cap. I can also choose which model to run and keep the content I submit for local inference on my own machine.

I'm convinced local inference is the future of personal AI. As open-weight models get better and consumer hardware improves, I expect more of the work we currently send to remote servers to happen on our own devices.

## Bringing AI into the desktop

I wanted Snippet to behave more like a desktop utility than a conventional chat application. The interface appears when I need it and stays out of the way when I don't.

The most important design decision was making the application independent of the software I'm using. A VS Code extension would have solved my immediate problem with coding sessions, but it wouldn't have helped if I was reading a PDF or browsing the web. I wanted one way of interacting with text across Windows, regardless of where it came from.

The interaction revolves around a text selection. Snippet retrieves the selected text and opens a small popup with actions for explaining, summarizing, or refining it. I can use a predefined action for a quick answer or ask my own question and follow up if necessary. If I can't select the content at all, I can provide a screenshot instead.

The hard part was getting the selected content into that popup.

## Designing the architecture

I built Snippet with Rust and Tauri on the backend and React with TypeScript on the frontend. Tauri gives me access to native Windows APIs through Rust while using the operating system's webview for the interface. For a utility I want to keep running throughout the day, I preferred that approach to bundling a browser engine.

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

The Rust backend captures and processes desktop content, then coordinates inference requests to Ollama. React handles the popup and conversation state. Tauri provides the IPC commands and events that connect them. Snippet can also access web research when I explicitly need information beyond what the local model knows, although this requires an external service.

I kept inference separate from the application so I could experiment with different models without changing the way the desktop integration or interface works.

## Capturing selected text

How do you programmatically retrieve the text someone has highlighted in another Windows application?

Different applications expose their text differently. A browser, a PDF reader, and a native Windows application might all provide different levels of access through the operating system's accessibility APIs. Even an application that supports those APIs may not expose its current selection.

I use several capture mechanisms to account for that.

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

Snippet first attempts to retrieve the selection through Windows UI Automation (UIA). If that fails, it can fall back to the legacy IAccessible interface or clipboard-based capture. Some applications, including VS Code, require special handling because of how they expose selected text.

I wanted to avoid asking users to install a plugin for every application they use. The accessibility APIs and fallback mechanisms get me closer to that goal, although I can't guarantee that every Windows application will expose its selected text.

## Running language models locally

Ollama handles the actual inference, including model loading and hardware utilization. I use Tokio in the Rust backend to manage asynchronous requests and pass streamed response chunks to the React frontend as Ollama generates them.

Streaming matters on a local machine, where the speed of generation can vary considerably depending on the model and hardware. I also wanted users to be able to stop a response midway through generation, particularly if a model has misunderstood a question. They can then follow up in the same conversation or start over.

Working with different models became particularly interesting once I started supporting screenshots.

## Giving AI eyes

One of the first models I experimented with was `gemma4:e4b`. I liked the idea of having a small multimodal model that could run on consumer hardware, but in my testing, its image processing was terrible. It could rarely make out text in screenshots, even when I could read the text perfectly well myself.

That made its vision capabilities nearly useless for many of the questions I wanted to ask. Most of my screenshots contained text, and the model couldn't reason about information it couldn't read in the first place.

### Building an OCR pipeline

I decided to handle text recognition separately using optical character recognition (OCR). A screenshot could first be processed by an OCR system, and the extracted text could be passed to a language model as part of its prompt.

This worked around the limitations I had encountered with smaller multimodal models. It even made it possible to use text-only models to answer questions about screenshots, provided the relevant information could be captured as text.

### When OCR becomes unnecessary

As I experimented with larger vision-language models, I ran into the opposite problem. They were often perfectly capable of reading the screenshots on their own. Feeding them OCR output meant I was doing work they didn't need me to do.

With a model-based OCR pipeline, I also had to load two models: the OCR model and the model answering the question. Keeping both loaded takes up memory, while swapping them in and out adds latency. On a consumer GPU, that can make quite a difference.

| Approach | Advantages | Limitations |
|---|---|---|
| Small multimodal model | Lower memory requirements and direct image input | Can struggle with text recognition |
| OCR + language model | Improves access to text in screenshots and supports text-only models | Additional processing and potential model-loading overhead |
| Larger multimodal model | Direct visual understanding without a separate OCR stage | Higher memory and computational requirements |

Native Windows OCR offers another option because it doesn't require loading a separate language or vision model through Ollama.

Snippet now supports both OCR and direct image input. If I'm using a model that struggles with text recognition, I can use OCR. If I'm using a capable vision model, I can skip that step and preserve visual information such as layout and diagrams that text extraction might lose.

I had written an entire pipeline to compensate for a model's shortcomings, only to find that the same pipeline was a waste of resources with a different model. It made me pay much more attention to the cost of each stage of inference, not just the quality of the final answer.

## Making the most of smaller models

I think there's a tendency to solve problems with AI by reaching for a bigger model. Working with local models has made me question that approach.

For Snippet, the user has often already identified the relevant context simply by highlighting it. The model may need to explain a single function or a paragraph rather than reason across an entire codebase or document. In those cases, a small model with the right context can be enough.

The OCR experiment also showed me how much the representation of that context affects the result. Sometimes a preprocessing step makes a small model useful. Sometimes it's more efficient to let a larger model handle the work directly. I expect this kind of decision to matter even more as I give Snippet more capabilities.

## What's next for Snippet?

I'd eventually like Snippet to become a desktop assistant that can do more than answer questions about selected content.

For example, if I highlight a sentence in a research paper and ask what it means, the sentence alone may not contain enough information to answer the question. I'd like Snippet to be able to locate the PDF and retrieve relevant passages on its own. I also want to experiment with having it navigate an application, find a file, or open a program for me.

What's interesting to me is whether I can make these features work well with locally hosted models. Rather than expecting a small model to figure out every detail of interacting with Windows, I want to give it a set of tools with well-defined inputs and outputs. The model can decide which tool to call; the Rust backend can handle the execution and enforce permissions. These are capabilities I want to explore in future versions.

I still expect to use Codex for serious engineering work. But I'd love for most of my everyday interactions with AI to happen on the computer I already own, and I think Snippet is a good starting point.
