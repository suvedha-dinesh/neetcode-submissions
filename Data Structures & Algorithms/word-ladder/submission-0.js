class Solution {
    /**
     * @param {string} beginWord
     * @param {string} endWord
     * @param {string[]} wordList
     * @return {number}
     */
    ladderLength(beginWord, endWord, wordList) {
        let set = new Set(wordList);
        let queue =[[beginWord, 1]];
        let head = 0;
        if(!set.has(endWord)) return 0;
        set.delete(beginWord);
        while(head < queue.length){
            let [word, steps] = queue[head++];
            if(word === endWord) return steps;
            for(let i=0; i<word.length; i++){
                for(let j=0; j<26; j++){
                    let char = String.fromCharCode(j+ 97)
                    let newWord = word.slice(0, i) + char + word.slice(i+1);
                   if(set.has(newWord)){
                    queue.push([newWord, steps+1]);
                    set.delete(newWord);
                   } 
                }
            }
        }
        return 0;
    }
}
