# Array.prototype.map() learning polyfill

`array.myMap(callback, thisArg)` returns a new array containing the callback's result for each existing index, preserving empty slots and input positions.

[Runnable implementation and examples](map-polyfill.js).

From the repository root, run:

```sh
node Array/map-polyfill.js
```

```js
const result = [10, 20, 30].myMap((value, index) => value + index);
// [10, 21, 32]
```

## How it works

- A regular function attached to `Array.prototype` receives the calling array as `this`.
- `Object(this)` provides the source object after checking for `null` or `undefined`.
- Capture the initial length before looping; appending elements inside the callback does not extend the iteration.
- `new Array(length)` creates the result with the original length, including any empty slots.
- `i in source` checks whether an index exists. An empty slot is skipped; an explicit `undefined` value is visited.
- `callback.call(thisArg, source[i], i, source)` passes the value, index, and source array. The optional `thisArg` supplies `this` to a regular callback function.
- Assign to `result[i]` instead of using `push()` to preserve positions.
- Return the new array. The implementation does not change the original array, though the callback can do so.

## Changes from the first attempt

Using `callback.call(this, ...)` forces the callback's `this` to be the source array. Native `map` uses the optional `thisArg` instead. Arrow callbacks keep their surrounding `this` and ignore `thisArg`.

Using `push()` and visiting every index fills empty slots. Check index existence and assign by index to preserve them.

Validate that the callback is a function and reject a `null` or `undefined` receiver with a `TypeError`.

## Scope

This is a learning implementation for ordinary arrays. It does not reproduce every native behavior, including array-like length conversion, array subclass handling, or the non-enumerable property descriptor used by built-in methods.

See also: [Borrowing array methods and interview notes](method-borrowing.md).
