class Solution {
    /**
     * @param {number} n
     * @param {number[][]} trust
     * @return {number}
     *  n = 4, trust = [[1,3],[4,3],[2,3]]

     * 1 -> 3
     * 2 -> 3
     * 4 -> 3
     * 3 - [1,2,4]
     */
    findJudge(n, trust) {
        let incoming = new Array(n+1).fill(0);
        let outgoing = new Array(n+1).fill(0);
        for(let [person, trustedPerson] of trust){
            outgoing[person]++;
            incoming[trustedPerson]++;
        }
        for(let i=1; i<=n ;i++){
        if(outgoing[i] === 0 && incoming[i] === n-1) return i;
        }
        return -1;
    }
}
