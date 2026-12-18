class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
let memo = new Map();
    function dfs(i){
        if(i<=1) return 1;
        if(memo.has(i)) return memo.get(i);

        let res = dfs(i-1) + dfs(i-2);
        memo.set(i, res);
        return res;
    }
    return dfs(n);
    }
}
