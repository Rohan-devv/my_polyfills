const array = [1,2,3,4,5]

Array.prototype.mapByPal = function(ekFunctionLega){
  let newArr = []
  for(let i = 0; i< this.length; i++){
    const curr = this[i]
    const final_Value_of_ThatNum = ekFunctionLega(curr)
    newArr.push(final_Value_of_ThatNum)
  }
  return newArr
}

const result = array.mapByPal((num) => num *2)
console.log(result)
