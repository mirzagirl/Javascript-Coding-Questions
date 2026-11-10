# Borrowing array methods

Many array methods are generic: they read the receiver's `length` and indexed properties rather than requiring an actual array.

## call() versus apply()

Both choose the method's `this`. `call` takes arguments individually; `apply` takes an array-like collection of arguments.

```js
const text = "abc";

console.log(Array.prototype.filter.call(text, value => value === "a"));
// ["a"]

console.log(Array.prototype.filter.apply(text, [value => value === "a"]));
// ["a"]
```

For `apply`, wrap the callback in an array. Passing a function directly does not supply that function as the callback argument: `apply` interprets its second parameter as the argument collection.

Borrowed `filter` returns an array, even when the receiver is a string.

## What can borrow array methods?

### Plain array-like objects

```js
const data = { 0: "apple", 1: "banana", length: 2 };

console.log(Array.prototype.map.call(data, value => value.toUpperCase()));
// ["APPLE", "BANANA"]

console.log(Array.isArray(data));
// false
```

The method does not add array methods to `data` or turn it into an array.

### The arguments object

```js
function example() {
    return Array.prototype.filter.call(arguments, value => value > 10);
}

console.log(example(5, 20, 30));
// [20, 30]
```

Rest parameters are a modern alternative: `function example(...values)` receives an actual array.

### DOM collections (browser only)

```js
const elements = document.getElementsByTagName("div"); // HTMLCollection
const ids = Array.prototype.map.call(elements, element => element.id);

const nodes = document.querySelectorAll("div"); // NodeList
const text = Array.prototype.map.call(nodes, node => node.textContent);
```

These collections have a length and indexed elements. Some DOM collections already expose selected methods, such as `NodeList.prototype.forEach`, without providing every array method.

### Typed arrays

```js
const values = new Uint8Array([10, 20]);

console.log(Array.prototype.map.call(values, value => value * 2));
// [20, 40] — an ordinary Array

console.log(values.map(value => value * 2));
// Uint8Array [20, 40] — uses the typed array's own map
```

Borrowing works in this direction, but typed-array prototype methods generally require an actual typed-array receiver.

## Array-like versus iterable

| Concept | What it provides | Examples |
| --- | --- | --- |
| Array-like | A length and indexed access; some indexes may be missing | Plain indexed objects, HTMLCollection |
| Iterable | A `Symbol.iterator` method that produces an iterator | Set, Map, strings |
| Array | Array behavior, indexed storage, length, and inherited array methods | `[1, 2, 3]` |

These categories overlap: arrays and strings are both array-like and iterable.

```js
const values = new Set([10, 20]);

console.log(Array.prototype.map.call(values, value => value * 2));
// [] — Set has size, not length; borrowed map does not use its iterator.

console.log(Array.from(values).map(value => value * 2));
// [20, 40]
```

- `Array.from(value)` accepts iterables and array-like objects.
- `[...value]` requires an iterable.
- Borrowed `map`, `filter`, and `reduce` use length and indexes, not the iterator protocol.

## Why Object(this) appears in polyfills

```js
const numbers = [10, 20];
console.log(Object(numbers) === numbers);
// true — no copy is made

const wrapped = Object("abc");
console.log(typeof wrapped, wrapped.length, wrapped[0]);
// "object", 3, "a"
```

For an array, `Object(this)` returns the same array. For a primitive such as a string, it creates a wrapper object supporting indexed property access.

Check for a `null` or `undefined` receiver before converting it. The learning polyfills also use strict mode so those receivers are not replaced by the global object.

## Interview details

- A missing length is treated as zero by these native methods. Numeric keys alone do not tell `map` how many indexes to examine.
- Native methods normalize length; ordinary objects do not automatically update their length when indexed properties change.
- `map`, `filter`, and `reduce` skip missing indexes, but visit explicit `undefined` values. They can also visit inherited indexed properties; the index need not be an own property.
- `map` preserves holes; `filter` compacts selected values; `reduce` returns one accumulated result.
- Their iteration length is captured initially. Later changes to existing values can be observed, but elements appended beyond the initial length are not visited.
- `map` and `filter` accept a callback `thisArg`. `reduce` takes an initial accumulator instead.
- Mutating methods require the relevant properties to be writable. Strings have immutable indexed characters and a read-only length, so borrowing `push` for a string throws a `TypeError`.
- Borrowing a method does not change the receiver's prototype.

```js
const target = { 0: "a", length: 1 };
Array.prototype.push.call(target, "b");
console.log(target);
// { 0: "a", 1: "b", length: 2 }
```

Interview takeaway: many array methods can operate on array-like receivers; being iterable alone does not supply the length and indexed access they use.

See also: [map polyfill](map.md), [filter polyfill](filter.md), and [Array.from()](from.md).

References: [MDN Array documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array), [MDN call()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call), and [MDN apply()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply).
