console.log('ok javascript');

// Normal Function :--
 function sum3(num3,num4) {
  return num3+num4;
}
console.log(sum3(5,15));

// Arrow Functon : --
const sum=(num1,num2)=> num1+num2 ;
 const sum2=sum(10,20);
 console.log(sum2);
  
// Arrow Square :--
 const square = x => x*x;
 console.log(square(5))

//  Normal Function :--
document.getElementById('number').addEventListener('click', function(){
  console.log('click');
})

//  Arrow Function :--
document.getElementById('number2').addEventListener('click', ()=>  {
  console.log('Click Arrow');
})