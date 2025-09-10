function addEvenIndexElements(arr) {
    let evenIndexElements = [];
    for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0) {
            evenIndexElements.push(arr[i]);
        }
    }
    return arr.concat(evenIndexElements);
}

console.log(addEvenIndexElements([1, 2, 3, 4])); 
console.log(addEvenIndexElements([5, 6, 7]));  
