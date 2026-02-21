
const arr = [1,2,,3,4,5]

Array.prototype.reduceByPal = function (ekFunctionLega, initalValue){

    let acc = initalValue
    let startIndex = 0

    if(acc === undefined){
        acc = this[0]
        startIndex = 1

    }
      for(let i = startIndex; i < this.length; i++){
        if(!(i in this)) continue // skip empty slots Nan bhi aa sakta haio result 
        console.log(i in this);
         acc = ekFunctionLega(acc, this[i])
      }

      return acc
}

const result1 = arr.reduceByPal((acc, num) => acc + num , 0)

console.log(result1)


/*

⚡ Important Difference
Case 1 — Hole
const arr = [1,2,,3]
console.log(2 in arr)  // false

👉 Element exist hi nahi karta.

Case 2 — Undefined Value
const arr = [1,2,undefined,3]
console.log(2 in arr)  // true

👉 Element exist karta hai
Bas uski value undefined hai.

*/
