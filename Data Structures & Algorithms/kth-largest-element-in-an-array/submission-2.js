class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {
        let minHeap = new MinPriorityQueue();
        for(let num of nums){
            minHeap.enqueue(num); 
            if(minHeap.size() > k){ // 2 > 2
                minHeap.dequeue(); 
            }
        }
        return minHeap.front();
    }
}
