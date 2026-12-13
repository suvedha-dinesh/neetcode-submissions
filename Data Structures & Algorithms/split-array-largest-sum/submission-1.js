class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    splitArray(nums, m) {
        const n = nums.length;
        const dp = Array.from({length: n}, ()=> new Array(m+1).fill(-1));

        function dfs(i, m){
            // If we reached the end of the array:
//    m === 0 means all required subarrays are created → valid, return 0.
//   - Otherwise, we didn't create enough subarrays → invalid, return Infinity.

            if( i=== n){
                return m === 0 ? 0 : Infinity;
            }
            // If m === 0 but elements are still remaining:
//   - No subarrays left to accommodate them → invalid, return Infinity.
            if(m === 0){
                return Infinity;
            }
            if(dp[i][m] !== -1) return dp[i][m];
            let currSum =0;
            let res = Infinity;
            for(let j=i; j<=n-m; j++){
                currSum += nums[j]
                res = Math.min(res, Math.max(currSum, dfs(j+1, m-1)) )
            }
            dp[i][m] = res;
            return res;
        }

        return dfs(0, m);
    }
}
