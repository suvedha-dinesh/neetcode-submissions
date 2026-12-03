class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let start =0;
        let end = heights.length -1;
        let max = 0;
        let area;
        while(start < end){
             area = (end-start) * Math.min(heights[start], heights[end]);
            
            if(heights[start] < heights[end]){
                start++;
            } else {
                end--;
            }
            max = Math.max(max, area)

        }
        return max;
    }
}
