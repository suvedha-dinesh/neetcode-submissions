class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if(!this.keyStore.has(key)){
            this.keyStore.set(key, [])
        }
        this.keyStore.get(key).push([value, timestamp])
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        let values = this.keyStore.get(key);
        if(!values) return '';
        let result = '';
        let start =0;
        let end = values.length -1;
        
        while(start <= end){
            let mid = Math.floor((start + end) / 2);

            if(values[mid][1] <= timestamp){
                result = values[mid][0];
                start = mid + 1;
            } else end = mid - 1;
        }
        return result;
    }
}
