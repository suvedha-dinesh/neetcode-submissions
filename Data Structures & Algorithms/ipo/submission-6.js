class Solution {
    /**
     * @param {number} k
     * @param {number} w
     * @param {number[]} profits
     * @param {number[]} capital
     * @return {number}
     */
    findMaximizedCapital(k, w, profits, capital) {
        let minHeap = new MinPriorityQueue((x) => x[1]);
        let maxHeap = new MaxPriorityQueue();

        for(let i=0; i<profits.length; i++){
            minHeap.enqueue([profits[i], capital[i]]);
        }

        for(let i=0; i<k; i++){
            while(!minHeap.isEmpty() && minHeap.front()[1] <= w){
               maxHeap.enqueue(minHeap.dequeue()[0])
             
            }
              w += maxHeap.dequeue();
        }
        return w;
    }
}
