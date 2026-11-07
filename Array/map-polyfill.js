// Run from the repository root: node Array/map-polyfill.js
// Learning implementation for ordinary arrays; see map.md for explanations.
// Does not reproduce all native array-like length or subclass behavior.

Array.prototype.myMap = function (callback, thisArg) {
    "use strict";

    if (this == null) {
        throw new TypeError("Cannot call myMap on null or undefined");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const source = Object(this);
    // Capture the initial length: appended elements are not visited.
    const length = source.length;
    const result = new Array(length);

    for (let i = 0; i < length; i++) {
        // Skip empty slots while preserving their positions in the result.
        if (i in source) {
            result[i] = callback.call(thisArg, source[i], i, source);
        }
    }

    return result;
};

console.log("1. Callback receives the value and index:");
console.log([10, 20, 30].myMap((value, index) => value + index));
// [10, 21, 32]

console.log("\n2. Empty slots are preserved:");
const sparseResult = [10, , 30].myMap((value) => value * 2);
console.log(sparseResult);
// [20, <1 empty item>, 60]
console.log("Index 1 exists:", 1 in sparseResult);
// false

console.log("\n3. Optional thisArg:");
console.log([1, 2, 3].myMap(function (value) {
    return value * this.multiplier;
}, { multiplier: 5 }));
// [5, 10, 15]

console.log("\n4. The original array is unchanged by myMap:");
const original = [1, 2, 3];
console.log("Result:", original.myMap((value) => value * 2));
console.log("Original:", original);
// Result: [2, 4, 6]
// Original: [1, 2, 3]
