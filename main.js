// assert is Node's built-in tool for checking the values we expect.
import assert from "node:assert/strict";

// ./ tells Node to open the file beside main.js.
import { LinkedList, Node } from "./linked-list.js";

// Build Odin's example and print the chain from head to tail.
const pets = new LinkedList();
for (const pet of ["dog", "cat", "parrot", "hamster", "snake", "turtle"]) {
    pets.append(pet);
}

// Check the full line, including every arrow and the ending null.
const petChain = "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null";
assert.equal(pets.toString(), petChain);
console.log(pets.toString());

// Check the defaults and what a caller gets from an empty list.
const blank = new Node();
assert.equal(blank.value, null);
assert.equal(blank.nextNode, null);

const list = new LinkedList();
assert.equal(list.size(), 0);
assert.equal(list.head(), undefined);
assert.equal(list.tail(), undefined);
assert.equal(list.at(0), undefined);
assert.equal(list.pop(), undefined);
assert.equal(list.toString(), "");

// Make [1, 2, 2]. Searching for 2 should find its first appearance.
list.append(2);
list.append(2);
list.prepend(1);
assert.equal(list.size(), 3);
assert.equal(list.head(), 1);
assert.equal(list.tail(), 2);
assert.equal(list.at(1), 2);
assert.equal(list.at(-1), undefined);
assert.equal(list.at(3), undefined);
assert.equal(list.contains(2), true);
assert.equal(list.contains(9), false);
assert.equal(list.findIndex(2), 1);
assert.equal(list.findIndex(9), -1);
assert.equal(list.pop(), 1); // The first node goes away.
assert.equal(list.head(), 2);

// Put 10 and 11 between 1 and 2, then skip over 10.
const numbers = new LinkedList();
numbers.insertAt(0, 1, 2, 3);
numbers.insertAt(1, 10, 11);
assert.equal(numbers.toString(), "( 1 ) -> ( 10 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null");

numbers.removeAt(1);
assert.equal(numbers.toString(), "( 1 ) -> ( 11 ) -> ( 2 ) -> ( 3 ) -> null");

// Inserting at size() is allowed because you can add after the last item.
// To remove the last item, use size() - 1, its existing position.
numbers.insertAt(numbers.size(), 4);
assert.equal(numbers.tail(), 4);
numbers.removeAt(numbers.size() - 1);
assert.equal(numbers.tail(), 3);

numbers.removeAt(0);
assert.equal(numbers.head(), 11);

// Give assert.throws a small function to run. It should throw a RangeError.
assert.throws(() => numbers.insertAt(-1, 0), RangeError);
assert.throws(() => numbers.insertAt(numbers.size() + 1, 0), RangeError);
assert.throws(() => numbers.removeAt(numbers.size()), RangeError);
assert.throws(() => new LinkedList().removeAt(0), RangeError);

// This line prints only if every check above passed.
console.log("All linked list checks passed.");