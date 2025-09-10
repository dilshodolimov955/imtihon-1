
function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  
  let mapST = {};
  let mapTS = {};
  
  for (let i = 0; i < s.length; i++) {
    let chS = s[i];
    let chT = t[i];
    
    if ((mapST[chS] && mapST[chS] !== chT) ||
        (mapTS[chT] && mapTS[chT] !== chS)) {
      return false;
    }
    mapST[chS] = chT;
    mapTS[chT] = chS;
  }
  
  return true;
}
console.log(isIsomorphic("egg", "add"));  
console.log(isIsomorphic("hello", "salom"));
