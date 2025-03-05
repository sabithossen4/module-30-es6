const person={
  name: 'hena',
  age: 10,
  friends:["hero alom","bapparaj"]
}

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));


// Object.seal(person);
//   Object.freeze(person);
// person.age=20;
// person.status = "not found";


// console.log(person["age"]);
// console.log(person.friends);

//  Loop in 
for(let ke in person){
  // console.log(ke)
  console.log(`key: ${ke} value: ${person[ke]}`)
}

// object loop array diye korsi 
for(let [ke,value] of Object.entries(person)){
  console.log(` ${ke} ${value}`)
}



