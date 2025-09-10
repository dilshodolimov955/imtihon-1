function capitalizeEnds(word) {
    if (word.length < 8) {
        return "Xato: 8 tadan kam harf kiritildi";
    }
    let firstTwo = word.slice(0, 2).toUpperCase();

    let middle = word.slice(2, -2);
    let lastTwo = word.slice(-2).toUpperCase();

    return firstTwo + middle + lastTwo;
}

console.log(capitalizeEnds("javascript")); 
console.log(capitalizeEnds("java"));       
conselo.log(removeEventListener("java script"));