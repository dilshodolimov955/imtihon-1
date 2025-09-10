
function emailChecker(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}
console.log(emailChecker("hello@loremipsum"));      
console.log(emailChecker("hello@lorem.ipsum"));   
console.log(emailChecker("he.llo@loremipsum."));    
console.log(emailChecker("@hello.loremipsum"));    
console.log(emailChecker("@helloloremipsum"));      
console.log(emailChecker("hello.lor@emipsum"));     
console.log(emailChecker("hello@world.com"));   