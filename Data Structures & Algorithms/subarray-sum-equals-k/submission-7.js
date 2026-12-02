class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     * // s1 - s2 = required;
     */ //s2 = s1 - required
    subarraySum(nums, k) {
        let map = new Map();
        let sum =0;
        let ans =0;
        for(let num of nums){
            sum += num;
            
            if(sum === k) ans +=1;
            if(map.has(sum - k)) {
                ans += map.get(sum -k);
            }
            map.set(sum, (map.get(sum) || 0 ) + 1)
        }
        return ans;
    }
}
