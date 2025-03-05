const hena = {
  name: 'hena',
  age: 10,
  friends:["hero alom","bapparaj"],
  status:"not---- found"
}
const henStatus = hena.friends;
console.log(henStatus);

// ---------

const {name, status}=hena;
console.log(status);

// ----------

const person = ["hero alom",{name:"sabit"},"hena","bapparaj"];

const [a,o,sk,fj,jorina]=person;
console.log(sk);

