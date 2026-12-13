# odin-linked-list# Project 15 · Linked Lists

A linked list holds items in order. Each item sits in an object called a node, and each node has a value and a link to the next node. Once you reach the right spot, you can insert or remove a node by changing links. The remaining nodes can stay where they are. JavaScript arrays already resize for you, so this project gives you practice connecting objects before building trees and graphs. [Odin’s project](https://www.theodinproject.com/lessons/javascript-linked-lists)

## Run locally

Open the cloned `odin-linked-list` folder in Ubuntu WSL. Node.js starts with `main.js`. The `import` in that file loads the classes from `./linked-list.js`. The `./` means both files sit in the same folder.

```bash
# Check the Node version in this terminal. Expect v22.7.0 or newer for this setup.
node --version

# Print the six-pet chain and run the checks. Expect both lines below.
node main.js
```

```text
( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null
All linked list checks passed.
```

Node 22.7.0 turned on automatic detection for `import` and `export` in `.js` files whose package settings leave the format open. If Node rejects `import`, check the version in the same WSL terminal and use a current Long-Term Support release. [Node 22.7.0 release notes](https://nodejs.org/en/blog/release/v22.7.0)

## Follow one link

```mermaid
flowchart LR
  Dog["Spot 0 · dog"] -->|Follow one link| Cat["Spot 1 · cat"]
  Cat --> Turtle["Spot 2 · turtle"]
  Cat -.-> Answer["at returns cat"]
```

**How to read it.** Start at dog and follow one arrow to cat. That is what `at(1)` does. It returns `"cat"` and leaves the links as they were. A call to `pop()` on the same list returns `"dog"` and moves the head to cat.

This implementation uses classes. `new Node("dog")` makes one node, and `new LinkedList()` makes the list that holds the starting link. Odin also allows factory functions, which can create and return the same kinds of objects.

## Project files

| File | What it does |
| --- | --- |
| `linked-list.js` | Defines nodes and the list methods for reading, finding, adding, and removing items. |
| `main.js` | Prints Odin’s pet chain and checks empty lists, duplicate values, link changes, and invalid spots. |

## If a check fails

```mermaid
flowchart TD
  Run["Run node main.js"] --> Output{"What did the terminal show?"}
  Output -->|Both lines| Pass["Pet chain matches and all checks passed"]
  Output -->|Nothing| Save["Save main.js with Ctrl+S, then run again"]
  Output -->|Cannot find a file| Files["Check the current folder and the two JS filenames"]
  Output -->|Pet chain, then an error| Test["Read the first failed check · expected vs actual"]
```

**How to read it.** Follow the arrow that matches what the terminal showed. The pet line checks the order of all six pets. The final pass line shows that the later checks finished too. If a check fails, compare the expected answer with the actual answer. The line number in `main.js` points to the failed check.

[Full project walkthrough and diagrams](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-linked-lists.md)