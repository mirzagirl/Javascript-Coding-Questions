# Array.prototype.filter() learning polyfill

`array.myFilter(callback, thisArg)` returns a new array of original values for which the callback returns a truthy result, in input order.

[Runnable implementation and examples](filter-polyfill.js).

From the repository root, run:

```sh
node Array/filter-polyfill.js
```

```js
console.log([10, 20, 30].myFilter((value) => value % 3 === 0));
// [30]

console.log([10, , 30].myFilter((value) => value * 2));
// [10, 30]
```

In the second example, `20` and `60` are truthy callback results, so filter keeps the original values `10` and `30`. It does not store the callback results.

## How it works

- Attach a regular function to `Array.prototype`; `this` is the calling array.
- Validate the receiver and callback, then capture the initial length before looping.
- Start with `result = []`. Using `new Array(length)` would create empty slots before the values appended with `push()`.
- `i in source` skips empty slots. Filter does not preserve their positions. An explicit `undefined` value is still visited.
- Save `source[i]` before invoking the callback, so the selected value remains correct if the callback changes that element.
- Call the callback with `value`, `index`, and `source`, using the optional `thisArg` as its `this` value.
- If the callback returns a truthy result, append the saved original value with `result.push(value)`.
- Return the new array. The implementation itself does not change the source, though the callback can.

## Map versus filter

| Behavior | map | filter |
| --- | --- | --- |
| Result contains | Callback return values | Original values passing the predicate |
| Result length | Same as input length | Number of matching existing indexes |
| Empty slots | Skipped and preserved as holes | Skipped without preserving positions |
| Result construction | Assign at the original index | Append matching values |

Arrow callbacks keep their surrounding `this` and ignore `thisArg`.

## Scope

This is a learning implementation for ordinary arrays. It does not reproduce every native behavior, including array-like length conversion, array subclass handling, or the non-enumerable property descriptor used by built-in methods.

See also: [map polyfill](map.md) and [borrowing array methods and interview notes](method-borrowing.md).
