# Questions:

# Given an array of integers, arr, where the length, n, is even, return whether the following condition holds for every k in the range 1 ≤ k <= n/2: "the sum of the first k elements is smaller than the sum of the first 2k elements." If this condition is false for any k in the range, return false.

# Example 1: arr = [1, 2, 2, -1]
# Output: True. The prefix [1] has a smaller sum than the prefix [1, 2], and the
# prefix [1, 2] has a smaller sum than the prefix [1, 2, 2, -1]. The other
# prefixes have length > n/2.
                    0
# Example 2: arr = [1, 2, -2, 1, 3, 5]
 #                    i  j
 # i = 0
 # j = 0,1
 # i = 0,1
 # j = 0,1,2,3
 # i = 0,1,2
 # j = 0,1,2,3,4,5
 # i = 0,1,2,3
 # j = 0,1,2,3,4,5,6,7
# Output: False. The prefix [1, 2] has a larger sum than the prefix [1, 2, -2,
# 1].

# Constraints:

# len(arr) is even
# 0 ≤ len(arr) ≤ 10^6
# -10^9 ≤ arr[i] ≤ 10^9

def check_prefixes(ar)
	n = ar.length
	j = 0
	sum_j = 0
	sum_i = 0

	(0..(n/2 - 1)).each do |i|
		sum_i += ar[i]

		sum_j += ar[j]
		j += 1
		sum_j += ar[j]
		j += 1
		return false if sum_i >= sum_j
	end
	return true
end

puts check_prefixes([1, 2, 2, -1])
puts check_prefixes([1, 2, -2, 1, 3, 5])