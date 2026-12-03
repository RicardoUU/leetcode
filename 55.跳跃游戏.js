/*
 * @lc app=leetcode.cn id=55 lang=javascript
 *
 * [55] 跳跃游戏
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function(nums) {
  /**
   * 思路: 贪心
   * 1. farthest 记录当前能到达的最远下标
   * 2. 遍历到 i 时, 若 i 已经超过 farthest, 说明到不了这里, 返回 false
   * 3. 用 i + nums[i] 更新 farthest
   * 4. 能遍历到最后, 说明可以到达终点
   * 时间复杂度: O(n)
   */
  let farthest = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > farthest) return false;
    farthest = Math.max(farthest, i + nums[i]);
  }
  return true;
};
// @lc code=end

