function rotateArray(arr, k) {
  k = k % arr.length;

  let lastPart = arr.slice(-k);   
  let firstPart = arr.slice(0, arr.length - k); 

  return lastPart.concat(firstPart);
}

console.log(rotateArray([1,2,3,4,5,6,7], 3));

