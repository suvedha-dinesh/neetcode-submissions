/**
 * // This is the MountainArray's API interface.
 * // You should not implement it, or speculate about its implementation
 * class MountainArray {
 *     @param {number} index
 *     @return {number}
 *     get(index) {
 *         ...
 *     }
 *
 *     @return {number}
 *     length() {
 *         ...
 *     }
 * }
 */

class Solution {
    /**
     * @param {number} target
     * @param {MountainArray} mountainArr
     * @return {number}
     */
    findInMountainArray(target, mountainArr) {
        let l = 1;
        let r = mountainArr.length() - 2;
        let peak = -1;
        while (l <= r) {
            let m = Math.floor((l + r) / 2);
            let left = mountainArr.get(m - 1);
            let right = mountainArr.get(m + 1);
            let mid = mountainArr.get(m);
            if (left < mid && mid < right) {
                l = m + 1;
            } else if (left > mid && mid > right) {
                r = m - 1;
            } else {
                peak = m;
                break;
            }
        }

        let l1 = 0;
        let r1 = peak;
        while (l1 <= r1) {
            let m1 = Math.floor((l1 + r1) / 2);
            let value = mountainArr.get(m1);
            if (target < value) {
                r1 = m1 - 1;
            } else if (target > value) {
                l1 = m1 + 1;
            } else return m1;
        }

        let l2 = peak;
        let r2 = mountainArr.length() - 1;
        while (l2 <= r2) {
            let m2 = Math.floor((l2 + r2) / 2);
            let value = mountainArr.get(m2);
            if (target < value) {
                l2 = m2 + 1;
            } else if (target > value) {
                r2 = m2 - 1;
            } else return m2;
        }

        return -1;
    }
}
