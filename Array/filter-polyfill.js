// Run from the repository root: node Array/filter-polyfill.js
// Learning implementation for ordinary arrays; see filter.md for explanations.
// Does not reproduce all native array-like length or subclass behavior.

Array.prototype.myFilter = function (callback, thisArg) {
    "use strict";

    if (this == null) {
        throw new TypeError("Cannot call myFilter on null or undefined");
    }

    if (typeof callback !== "function") {
        throw new TypeError("Callback must be a function");
    }

    const source = Object(this);
    const length = source.length;
    // Unlike map, filter starts empty and appends only matching values.
    const result = [];

    for (let i = 0; i < length; i++) {
        // Skip empty slots; their positions are not preserved in the result.
        if (i in source) {
            // Capture the value before the callback can modify the source.
            const value = source[i];
            if (callback.call(thisArg, value, i, source)) {
                result.push(value);
            }
        }
    }

    return result;
};

console.log("1. Keep values divisible by 3:");
console.log([10, 20, 30].myFilter((value) => value % 3 === 0));
// [30]

console.log("\n2. Truthy callback results keep the original values:");
console.log([10, , 30].myFilter((value) => value * 2));
// [10, 30], not [20, 60]. The empty slot is skipped.

console.log("\n3. Optional thisArg:");
console.log([10, 20, 30].myFilter(function (value) {
    return value >= this.minimum;
}, { minimum: 20 }));
// [20, 30]

console.log("\n4. No matches and empty input:");
console.log([1, 2].myFilter((value) => value > 10));
console.log([].myFilter(() => true));
// []
// []

console.log("\n5. Filter itself does not change the original array:");
const original = [10, 20, 30];
console.log("Result:", original.myFilter((value) => value >= 20));
console.log("Original:", original);
// Result: [20, 30]
// Original: [10, 20, 30]
