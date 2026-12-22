class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let count = new Array(3).fill(0);

        for(let i=0; i< nums.length; i++){
            count[nums[i]]++; // [1 0 2]
        }
        let k=0;
        for(let i=0; i<count.length; i++){
            for(let j=0; j<count[i]; j++){
                nums[k] = i;
                k++;
            }
        }

    }
}
