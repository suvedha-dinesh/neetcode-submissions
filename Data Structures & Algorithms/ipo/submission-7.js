class Solution {
    /**
     * @param {number} k
     * @param {number} w
     * @param {number[]} profits
     * @param {number[]} capital
     * @return {number}
     */
    findMaximizedCapital(k, w, profits, capital) {
        for (let j = 0; j < k; j++) {
            let maxProfit = 0;
            let selected = -1;

            for (let i = 0; i < profits.length; i++) {
                if (capital[i] <= w && profits[i] !== -1) {
                    if (profits[i] > maxProfit) {
                        maxProfit = profits[i];
                        selected = i;
                    }
                }
            }

            w += maxProfit;
            profits[selected] = -1;
        }

        return w;
    }
}
