function findCommonElements(arr1, arr2) {
    let common = []; 
    
    for (let item of arr1) {
        if (arr2.includes(item) && !common.includes(item)) {
            common.push(item);
        }
    }
    
    return common;
}
console.log(findCommonElements([1, 2, 3], [2, 3, 4])); 
