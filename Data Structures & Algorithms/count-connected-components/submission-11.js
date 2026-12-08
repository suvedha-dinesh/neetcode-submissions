class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     * 0 [1]
     * 1 [0, 2]
     * 2 [1]
     * 3 [4]
     * 4 [3]
     */
    countComponents(n, edges) {
        let adj = new Map();
        for(let i=0; i<n; i++){
            adj.set(i, [])
        }
        for(let [u,v] of edges){
            adj.get(u).push(v); 
            adj.get(v).push(u);
        }
        let count=0;
        let visited = new Set();
        function dfs(i){
            if(visited.has(i)) return;
            visited.add(i);
            for(let j of adj.get(i)){
                dfs(j)
            }
        }

        for(let i=0; i<n; i++){
            if(!visited.has(i)){
                count++;
                dfs(i);
            }
        }
        return count;
    }
}
