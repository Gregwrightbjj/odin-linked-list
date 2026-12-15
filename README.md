# Project 15 · Linked Lists

A **linked list** keeps items in order by linking each one to the next. Each item lives in an object called a **node**. Once you reach the right spot, you can add or remove an item by changing links while the other nodes stay where they are. In this project, six pets show how a list can read, search, and rearrange those links. [Odin’s Linked Lists assignment](https://www.theodinproject.com/lessons/javascript-linked-lists)

[Run locally](#run-locally) · [Follow one link](#follow-one-link) · [What the checks cover](#what-the-checks-cover) · [Troubleshooting](#if-a-check-fails) · [Full walkthrough with commented code](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-linked-lists.md)

## Run locally

Open the `odin-linked-list` folder in Ubuntu WSL. If you need a fresh copy, run the first two commands from the folder where you keep your projects. If you’re already inside the clone, start with the version check.

```bash
# Clone the project over SSH. Expect a new odin-linked-list folder.
git clone git@github.com:Gregwrightbjj/odin-linked-list.git

# Enter the project folder so Node can find main.js.
cd odin-linked-list

# Check the Node.js version in this terminal. Expect v22.7.0 or newer for this setup.
node --version

# Print the pet chain and run the checks. Expect both lines below.
node main.js
```

**What these commands do.** Git downloads the repository and its history into `odin-linked-list`. The folder changes put the following project commands inside the clone. The version command prints what this terminal is actually running. Node prints the pet chain and checks that lookups and link changes give the expected results.

```text
( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null
All linked list checks passed.
```

The first line confirms the six pets are linked in order. The second confirms the remaining checks finished. Node.js runs the project directly and provides the built-in checks. Version **22.7.0** enabled automatic detection of `import` and `export` for `.js` files whose package settings leave the module format open. [Node 22.7.0 release notes](https://nodejs.org/en/blog/release/v22.7.0)

## Follow one link

```mermaid
flowchart LR
  subgraph Read["READ · at(1)"]
    direction LR
    A["0 · dog"] -->|Follow one link| B["1 · cat"]
    B --> C["2 · turtle"]
  end
  subgraph Change["CHANGE · pop()"]
    direction LR
    D["Head → dog → cat → turtle"] -->|Move the head| E["Head → cat → turtle"]
  end
```

**How to read it.** In the first panel, start at dog and follow one arrow to cat. `at(1)` returns `"cat"` and keeps the chain intact. In the second panel, `pop()` returns `"dog"` and changes where the chain starts. Cat is now the first node. Here, **head** means the first node, **tail** means the last, and the tail’s `nextNode` is `null` because the chain ends there.

Try one more example with `1 → 2 → 3`. Calling `insertAt(1, 10, 11)` gives `1 → 10 → 11 → 2 → 3`. Calling `removeAt(1)` next changes the link from `1` to point straight to `11`. [See the insertion and removal diagram](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-linked-lists.md#change-the-links-with-insert-and-remove)

## What the checks cover

| Check | Example of a correct result |
| --- | --- |
| Add and read | In `1 → 2 → 2`, `size()` gives `3`, `head()` gives `1`, and `tail()` gives `2`. |
| Search | `contains(9)` gives `false`. `findIndex(2)` gives `1`, the spot of the **first** matching value. |
| Empty list | `head()`, `tail()`, `at(0)`, and `pop()` give `undefined`. `toString()` gives an empty string. |
| Insertion and removal | You can insert at the front, middle, or end. Removing at a position that doesn’t exist throws a `RangeError`. |

## Project files

| File | What it does |
| --- | --- |
| [linked-list.js](linked-list.js) | Defines `Node` and `LinkedList`. A node stores a value and its next link. The list remembers the head and provides methods to read and change the chain. |
| [main.js](main.js) | Builds Odin’s pet example and runs Node’s built-in assertions. An **assertion** compares what the code returned with what the test expected. |

The project uses classes. `new Node("dog")` makes one node, and `new LinkedList()` makes an empty list. Odin also accepts factory functions that make and return the same kinds of objects.

## If a check fails

```mermaid
flowchart TD
  Run["Run node main.js"] --> Output{"What did the terminal show?"}
  Output -->|Both lines| Pass["Pet chain matches and all checks passed"]
  Output -->|Nothing| Save["Save main.js with Ctrl+S, then run again"]
  Output -->|Cannot find a file| Files["Check the current folder and the two JS filenames"]
  Output -->|Pet chain, then an error| Test["Read the first failed check · expected vs actual"]
```

**How to read it.** Follow the branch that matches your terminal. **Expected** is the answer the test asked for. **Actual** is the answer your code gave it. The line number in `main.js` points to the check that disagreed. If Node stops at the `import` line, check the Node version in the same WSL terminal. [Full walkthrough and troubleshooting](https://github.com/Gregwrightbjj/Full_Stack/blob/main/PROJECT_CHEAT_SHEETS/odin-linked-lists.md#5-run-the-project)

## What you just did

You built a list out of cards that tell you which card comes next. Reading `at(1)` follows one link from dog to cat. Inserting and removing cards changes those links, which is why the rest of the chain can stay connected while a card moves in or out.
