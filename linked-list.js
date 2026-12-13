// A node holds one value and a link to the node after it.
export class Node {
    constructor(value = null, nextNode = null) {
        // The = null defaults apply when an argument is left out.
        // this is the new node. Save both inputs as properties on it.
        this.value = value;
        this.nextNode = nextNode;
    }
}

export class LinkedList {
    // null means there is no first node yet. The # keeps the link private.
    #first = null;

    append(value) {
        const node = new Node(value);
        if (this.#first === null) {
            // An empty list has no tail to find. The new node becomes the head.
            this.#first = node;
            return; // Stop this method here because the job is done.
        }

        // Walk until we find a node whose next link is empty. That's the tail.
        let last = this.#first;
        while (last.nextNode !== null) last = last.nextNode;
        last.nextNode = node;
    }

    prepend(value) {
        // The old first node becomes the second node.
        this.#first = new Node(value, this.#first);
    }

    size() {
        // Start at the head, add one per node, then stop at the null link.
        let count = 0;
        for (let node = this.#first; node !== null; node = node.nextNode) {
            count++;
        }
        return count;
    }

    head() {
        // ?. reads value only when a node exists. An empty list gives undefined.
        return this.#first?.value;
    }

    tail() {
        // A node with no next link is last. On an empty list, last stays null.
        let last = this.#first;
        while (last && last.nextNode !== null) last = last.nextNode;
        return last?.value;
    }

    #nodeAt(index) {
        // This private helper returns a whole node so other methods can change links.
        // An index must be a whole number at or above zero.
        if (!Number.isInteger(index) || index < 0) return null;
        let node = this.#first;

        // Start at position 0 and follow one arrow for each step.
        for (let step = 0; step < index && node !== null; step++) {
            node = node.nextNode;
        }
        return node;
    }

    at(index) {
        // Give callers the node's value. If the helper found null, ?. gives undefined.
        return this.#nodeAt(index)?.value;
    }

    pop() {
        const oldHead = this.#first;
        if (oldHead === null) return undefined;

        // Odin's pop removes the HEAD. Move the list's start past that node.
        this.#first = oldHead.nextNode;
        return oldHead.value;
    }

    contains(value) {
        // findIndex uses -1 for missing. Any other result means the value was found.
        return this.findIndex(value) !== -1;
    }

    findIndex(value) {
        let index = 0;
        for (let node = this.#first; node !== null; node = node.nextNode) {
            // === compares values without changing their types. Stop at the first match.
            if (node.value === value) return index;
            index++;
        }
        return -1;
    }

    toString() {
        if (this.#first === null) return "";

        // Build one piece of text per node so join can put arrows between them.
        const parts = [];
        for (let node = this.#first; node !== null; node = node.nextNode) {
            parts.push(`( ${String(node.value)} )`);
        }
        return [...parts, "null"].join(" -> ");
    }

    insertAt(index, ...values) {
        // ...values collects every argument after index into an array.
        // The node just before the insertion spot must exist unless index is 0.
        if (!Number.isInteger(index) || index < 0) throw new RangeError("Invalid index");
        const previous = index === 0 ? null : this.#nodeAt(index - 1);
        if (index > 0 && previous === null) throw new RangeError("Invalid index");

        // Save the old ending. Work backward so (10, 11) ends up in that order.
        let next = previous === null ? this.#first : previous.nextNode;
        for (let i = values.length - 1; i >= 0; i--) {
            next = new Node(values[i], next);
        }

        // At the front, the list itself points to the new chain. Else its neighbor does.
        if (previous === null) this.#first = next;
        else previous.nextNode = next;
    }

    removeAt(index) {
        if (!Number.isInteger(index) || index < 0) throw new RangeError("Invalid index");

        if (index === 0 && this.#first !== null) {
            // Removing the first node is the job pop already knows how to do.
            this.pop();
            return;
        }

        const previous = this.#nodeAt(index - 1);
        if (previous === null || previous.nextNode === null) {
            throw new RangeError("Invalid index");
        }

        // Point past the node being removed to the node after it.
        previous.nextNode = previous.nextNode.nextNode;
    }
}