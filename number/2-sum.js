export function twoSum1(nums, target) {
	if (nums.length < 2) {
		return [];
	}
	if (nums.length === 2) {
		return nums[0] + nums[1] === target ? [0, 1] : [];
	}

	for (let i = 0; i < nums.length - 1; i++) {
		for (let j = i + 1; j < nums.length; j++) {
			if (nums[i] + nums[j] === target) {
				return [i, j];
			}
		}
	}

	return [];
}

export function twoSum2(nums, target) {
	if (nums.length < 2) {
		return [];
	}
	if (nums.length === 2) {
		return nums[0] + nums[1] === target ? [0, 1] : [];
	}

	const map = new Map();
	for (let i = 0; i < nums.length; i++) {
		const complement = target - nums[i];
		if (map.has(complement)) {
			return [map.get(complement), i];
		}
		map.set(nums[i], i);
	}

	return [];
}