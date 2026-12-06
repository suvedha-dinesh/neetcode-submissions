/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if(lists.length === 0) return null;
        
        while(lists.length > 1){
            let results = [];
        for(let i=0; i<lists.length; i+=2){
            results.push(mergeLists(lists[i], lists[i+1]))
        }
        lists = results;
        }
        function mergeLists(l1, l2) {
            let dummy = new ListNode();
            let current = dummy;

            while(l1 && l2){
                if(l1.val < l2.val){
                    current.next = l1;
                    l1 = l1.next;
                } else {
                    current.next = l2;
                    l2= l2.next;
                }
                current = current.next;
            }

            if(l1){
                current.next = l1;
            }
            if(l2){
                current.next = l2;
            }
            return dummy.next;
        }

        return lists[0];
    }
}
