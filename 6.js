function findMajorityElement(arr) {
    let countMap = {};

    for (let num of arr) {
        countMap[num] = (countMap[num] || 0) + 1;
        if (countMap[num] > arr.length / 2) {
            return num; 
        }
    }

    return null; 
}
console.log(findMajorityElement([3, 3, 4, 2, 3, 3, 3])); 
