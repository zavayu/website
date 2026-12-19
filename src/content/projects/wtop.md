## Why I built it

I wanted a quick way to see what my Windows machine was doing without leaving the terminal. `wtop` takes the familiar `htop` feel and adapts it to Windows system APIs.

## What it shows

- CPU, memory, and process activity in real time
- A keyboard-driven terminal UI for fast inspection
- Native Windows process information instead of a generic cross-platform snapshot

## How it works

```mermaid
flowchart LR
  A[Windows APIs] --> B[Rust collector]
  B --> C[Terminal UI]
  C --> D[Live process view]
```

## Example

```rust
fn refresh(state: &mut AppState) -> Result<()> {
    state.processes = collect_processes()?;
    state.system = collect_system_metrics()?;
    Ok(())
}
```

## Screenshot

![wtop running in a terminal](/images/projects/wtop.png)

