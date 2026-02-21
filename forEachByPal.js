const arr = [1,2,3,4,5]

Array.prototype.forEachByPal = function(ekFunctionLega){

    for(let i=0; i< this.length; i++){
        const curr = this[i]
        const final_Value_of_ThatNum = ekFunctionLega(curr)
    }

}

arr.forEachByPal((num) => console.log(num * 2))
/*
🔥 Interview Level Improvement

Real forEach me:

Break nahi kar sakte

Return ka koi matlab nahi

Always undefined return karta hai

Tumhara function bhi same behavior follow karta hai 👍

*/