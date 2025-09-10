function removeKDigits(num, k) {
    let stack = [];

    for (let digit of num) {
        while (k > 0 && stack.length > 0 && stack[stack.length - 1] > digit) {
            stack.pop();
            k--;
        }
        stack.push(digit);
    }

    while (k > 0) {
        stack.pop();
        k--;
    }

    let result = stack.join('').replace(/^0+/, '');

    return result === '' ? '0' : result;
}

console.log(removeKDigits("1432219", 3)); 
console.log(removeKDigits("10200", 1));   
console.log(removeKDigits("10", 2));      
