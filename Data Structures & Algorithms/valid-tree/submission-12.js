class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {
        let adj = new Map();
        for(let i=0; i<n; i++){
            adj.set(i, [])
        }
        for(let [u,v] of edges){
            adj.get(u).push(v); 
            adj.get(v).push(u);
        }
        
        let visited = new Set();
        function dfs(i, prev){
            if(visited.has(i)) return false;
            visited.add(i);
            for(let j of adj.get(i)){
                if(prev === j) continue;
                if(!dfs(j, i)) return false;
            }
            return true;
        }

       
        return dfs(0, -1) && visited.size === n ? true : false;
    
    }
}
