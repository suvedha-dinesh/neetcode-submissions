class Solution {
    /**
     * @param {string[]} words
     * @returns {string}
     */
    foreignDictionary(words) {
        let adj = new Map();

        for(let word of words){
            for(let ch of word){
                adj.set(ch, [])
            }
        }
        for(let i=0; i< words.length-1; i++){
            let w1 = words[i];
            let w2 = words[i+1];
            if(w1.startsWith(w2) && w1.length > w2.length) return ''; // apple app
            let len = Math.min(w1.length, w2.length);

            for(let j=0; j<len;j++){
                if(w1[j] !== w2[j]){
                    adj.get(w1[j]).push(w2[j]);
                    break;
                }
            }
        }

        let visiting = new Set();
        let visited = new Set();
        let result = [];
        function dfs(ch){
            if(visited.has(ch)) return true;
            if(visiting.has(ch)) return false;
            visiting.add(ch);
            for(let j of adj.get(ch)){
                if(!dfs(j)) return false;
            }
            visiting.delete(ch);
            visited.add(ch);
            result.push(ch);
            return true;
        }

        for(let ch of adj.keys()){
            if(!dfs(ch)) return "";
        }

        return result.reverse().join('');
    }
}
