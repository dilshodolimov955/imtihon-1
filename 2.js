function sortByFrequency(arr) {
    let freq = {};
    for (let num of arr) {
        freq[num] = (freq[num] || 0) + 1;
    }
    return arr.sort((a, b) => {
        if (freq[b] === freq[a]) {
            return 0; 
        }
        return freq[b] - freq[a]; 
    });
}
console.log(sortByFrequency([4,1,2,1,2,3,3,3])); 

