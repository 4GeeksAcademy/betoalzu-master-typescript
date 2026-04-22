function computeAverageOfNumbers(nums: unknown[], arg2: number, arg3: unknown): number {
 if (nums.length == 0) return 0;

    let total = 0;
    for (let i = 0; i < nums.length; i++) {
      total += nums[i];
    }
    let avg = total / nums.length;
    return avg;
}

export {};
