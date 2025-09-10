function countLetterInArray(arr, letter) {
  let count = 0; 

  for (let str of arr) {          
    for (let ch of str) {          
      if (ch === letter) {         
        count++;                   
      }
    }
  }

  return `${letter} harfi arrayda ${count} marta ishlatilgan`;
}

console.log(
  countLetterInArray(
    ["hello", "string hello", "woreld is beautiful"],
    "e"
  )
);