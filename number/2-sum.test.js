import { test } from 'node:test'
import assert from 'node:assert'
import { twoSum1, twoSum2 } from "./2-sum.js";

const sort = (ar) => { ar.sort((a, b) => a - b); return ar; }
const arrayAssert = (a, b) => {
  assert.deepEqual(sort(a), sort(b));
}

test('twoSum1', () => {
	arrayAssert(twoSum1([2, 7, 11, 15], 9), [0, 1])
	arrayAssert(twoSum1([3, 2, 4], 6), [1, 2])
	arrayAssert(twoSum1([3, 3], 6), [0, 1])
	arrayAssert(twoSum1([1, 5, 3, 4], 8), [1, 2])
	arrayAssert(twoSum1([0, 4, 3, 0], 0), [0, 3])
	arrayAssert(twoSum1([2, 5, -5, 11], 0), [1, 2])
})

test('twoSum2', () => {
	arrayAssert(twoSum2([2, 7, 11, 15], 9), [0, 1])
	arrayAssert(twoSum2([3, 2, 4], 6), [1, 2])
	arrayAssert(twoSum2([3, 3], 6), [0, 1])
	arrayAssert(twoSum2([1, 5, 3, 4], 8), [1, 2])
	arrayAssert(twoSum2([0, 4, 3, 0], 0), [0, 3])
	arrayAssert(twoSum2([2, 5, -5, 11], 0), [1, 2])
})