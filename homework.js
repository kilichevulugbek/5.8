let arr = ['non', 'asal', 'banan', 'olma', 'aziza', 'Gul', 'mashina',]
let yangi = []
let yangi2 = []
for(let el of arr){
  if(el.toLowerCase().includes('n')){
    yangi.push(el)
  } else{
    yangi2.push(el)
  }
}
console.log(yangi);
console.log(yangi2);