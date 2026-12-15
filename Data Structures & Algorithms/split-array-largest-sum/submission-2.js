class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    splitArray(nums, k) {
        let dp = Array.from({length: nums.length}, () =>Array(k+1).fill(-1));
        function dfs(i, k){
            if(i === nums.length){
                return k === 0 ? 0 : Infinity;
            }
            if(k===0){
                return Infinity;
            }
            if(dp[i][k] !== -1) return dp[i][k];
            let currSum =0;
            let min = Infinity;
            for(let j=i; j< nums.length; j++){
                currSum += nums[j];
                min = Math.min(min, Math.max(currSum, dfs(j+1, k-1)) )
            }
            dp[i][k] = min;
            return min;
        }
        return dfs(0, k);
    }
}
