# Snippet

*A local AI assistant for the Windows desktop.*

![Demo of snippet running](/images/projects/snippet-demo.gif)

I use AI extensively throughout my day. Interacting with frontier models has become second nature for me. Whether I'm coding, researching, responding to emails, or managing my student org. Language models have become a fundamental part of how I work.

But as I've incorporated AI more deeply into my workflow, I've become more aware of the limitations of how we access it. Many of my interactions with AI are brief. I come across a technical term I don't understand, a passage in a research paper that's too verbose for me to process, or maybe a piece of code I need explained.

These interactions don't require a frontier model. They also don't need their own permanent chat that clutters my workspace.

That's why I built **Snippet**, a desktop application that lets me ask a local language model about whatever I'm working on across any application.

## The problem with how I use AI

Now that usage-metered ChatGPT conversations draw from the same allowance as Codex, I've become a lot more conscious of how I spend my usage. Tokens are a modern-day gemstone, and unlike mega coorperations, I don't have the budget to spend millions on inference. I'd rather save it for long coding sessions or research than spend it on a conversation that lasts two turns.

This comes up quite often when I'm working with Codex. I'll be halfway through an engineering discussion and come across a technical term I'm unfamiliar with. I could ask Codex what it means, but I don't particularly want that exchange sitting in the context of a thread dedicated to solving a different problem.

I could also open a new ChatGPT conversation, copy the text over, and ask there. That works, but it still requires switching applications and, depending on the model, spending some of my shared usage.

What I wanted was a throwaway chat. I could ask my question, get an answer, and go right back to Codex without touching its context or my cloud inference allowance.

## Why are we renting intelligence?

Beyond the practical inconvenience, there's a broader aspect of modern AI that has always bothered me: the idea that we have to continuously rent access to intelligence. The moment the Anthropic or OpenAI servers go down, millions of developers instantly lose their productivity. This has never sat right with me.

I own a computer with a fairly capable GPU, yet most of my AI interactions involve sending a request to someone else's computer and paying for the privilege. There are good reasons to use cloud inference. I still want access to the best available models for difficult programming and research tasks. But for a question I could answer with a small model running on my own machine, why am I paying someone else to run it?

I believe local inference is the future of personal AI. As open-weight models get better and consumer hardware improves, I expect more of the work we currently send to remote servers to happen on our own devices.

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

One of the most interesting engineering challenges in building Snippet started with a deceptively simple question:

*How do you retrieve the text a user has highlighted?*

Different applications expose their text differently. A browser, a PDF reader, and a native Windows application might all provide different levels of access through the operating system's accessibility APIs. Even an application that supports those APIs may not expose its current selection.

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

Snippet first attempts to retrieve the selection through Windows UI Automation (UIA). If that fails, it can fall back to the legacy IAccessible interface or clipboard-based capture. Some applications, including VS Code, require special handling because of how they expose selected text.

I wanted to avoid asking users to install a plugin for every application they use. The accessibility APIs and fallback mechanisms get me closer to that goal, although I can't guarantee that every Windows application will expose its selected text.

## Running language models locally

Given that snippet is meant for a single user on consumer hardware, I felt Ollama was the best inference engine to use. Ollama handles the actual inference, including model loading and hardware utilization. I use Tokio in the Rust backend to manage asynchronous requests and pass streamed response chunks to the React frontend as Ollama generates them.

Generated tokens are streamed from the inference runtime through the backend and into the frontend, allowing users to begin reading responses before generation is complete. Users can also interrupt ongoing generation and continue conversations with previously established context.

Separating the application from the underlying inference runtime allows users to experiment with different models based on their available hardware and desired capabilities.

However, supporting different models introduced some interesting challenges of its own.

## Giving AI eyes

One of the most challenging aspects of building Snippet was figuring out how to give smaller language models useful visual context.

Not everything displayed on a desktop is accessible through text selection. Sometimes, the information I want to ask about exists in an image, a scanned document, or an application that doesn't expose its content through accessibility interfaces.

The obvious solution was to capture a screenshot and pass it directly into a multimodal language model.

In practice, it wasn't that simple.

## When multimodal isn't enough

One of the first models I experimented with was `gemma4:e4b`. I liked the idea of having a small multimodal model that could run on consumer hardware, but in my testing, its image processing was terrible. It could rarely make out text in screenshots, and would often report seeing solid colors or blurry images.

That made its vision capabilities nearly useless for many of the questions I wanted to ask. Most of my screenshots contained text, and the model couldn't reason about information it couldn't read in the first place.

## Building an OCR pipeline

To address the issue of image processing, I decided to handle text recognition separately using optical character recognition (OCR). A screenshot could first be processed by an OCR system, and the extracted text could be passed to the language model as part of its prompt.

This worked around the limitations I had encountered with smaller multimodal models. It even made it possible to use text-only models to answer questions about screenshots, provided the relevant information could be captured as text.

## When OCR becomes unnecessary

As I experimented with larger vision-language models, I ran into the opposite problem. They were often perfectly capable of reading the screenshots on their own. Feeding them OCR output meant I was doing work they didn't need me to do.

With a model-based OCR pipeline, I also had to load two models: the OCR model and the model answering the question. Keeping both loaded takes up memory, while swapping them in and out adds latency. On a consumer GPU, that can make quite a difference.

Native Windows OCR offers another option because it doesn't require loading a separate language or vision model through Ollama.

Snippet now supports both OCR and direct image input. If I'm using a model that struggles with text recognition, I can use OCR. If I'm using a capable vision model, I can skip that step and preserve visual information such as layout and diagrams that text extraction might lose.

I had written an entire pipeline to compensate for a model's shortcomings, only to find that the same pipeline was a waste of resources with a different model. It made me pay much more attention to the cost of each stage of inference, not just the quality of the final answer.

## Making the most of smaller models

One of the realities of building local AI applications is that you can't assume access to unlimited computational resources. Consumer hardware has finite memory, limited compute capacity, and varying inference performance. A model that runs comfortably on a dedicated desktop GPU may struggle on a laptop.

For Snippet, the user has often already identified the relevant context simply by highlighting it. The model may need to explain a single function or a paragraph rather than reason across an entire codebase or document. In those cases, a small model with the right context can be enough.

My experience with OCR reinforced this idea. A model's limitations can sometimes be addressed by improving the information it receives rather than replacing the model itself. But those improvements need to be evaluated against their own computational costs.

The OCR experiment also showed me how much the representation of that context affects the result. Sometimes a preprocessing step makes a small model useful, while sometimes it's more efficient to let a larger model handle the work directly.

Working on snippet has shown me that local AI is as much a systems engineering problem as it is a machine learning problem.

I believe there's significant room for innovation in the infrastructure surrounding language models, not just in the models themselves.

## What's next for Snippet?

As the harness contained by snippet grows, I see more of an opportunity to give snippet agentic capabilities. Rather than simply answering a user question, I think it would be cool if snippet was given acess to tools and the ability to perform actions on your desktop.

For example, sometimes I find myself navigating a new website, and I can't find the page or tab I'm looking for. I imagine that I could invoke snippet, tell it "take me to the settings page", and snippet would navigate to the page for you.

The main limitation here is again the fact that snippet is a local application. Computer use in frontier models consumes a tremendous amount of tokens and is often slow since the model needs to interact with the computer, process a screenshot of the screen, compute the next steps, and repeat. 

Regardless, there's plenty of potential for snippet to grow, and I since I use snippet fairly often, I'm constantly thinking of ways it could improve.