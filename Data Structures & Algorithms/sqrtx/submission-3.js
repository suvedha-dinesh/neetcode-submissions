class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    mySqrt(x) {
        let start = 1;
        let end = x;
        while(start <= end){
            let mid = Math.floor((start+ end)/ 2); //
            if(mid * mid === x){ //4 < 9
                return mid; // mid = 3
            } else if(mid * mid > x){ // 16 > 9
                end = mid - 1; // end = 4 mid = 2
            } else {
                start = mid + 1;
            }
        }
        return end;
    }
}
