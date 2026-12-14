class Solution {
    /**
     * @param {string} s
     * @param {string[]} dictionary
     * @return {number}
     */
    minExtraChar(s, dictionary) {
            let memo = new Map();
  function dfs(i){
    if( i=== s.length) return 0;
    if(memo.has(i)) return memo.get(i);
     // 2 choices 
    // 1 treat s[i] as an extra character
    // Choice 2: Match a dictionary word starting at i
    let min =  1+ dfs(i+1); 
    for(let word of dictionary){
        if(s.startsWith(word, i)){
             min = Math.min(min, dfs(i+word.length));
        }
    }
    memo.set(i, min)
    return min;
  }

  return dfs(0);
    }
}
