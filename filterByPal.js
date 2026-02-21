const arr = [1,2,3,4,5]

Array.prototype.filterByPal = function(ekFunctionLega){
    let newArr = []
    for(let i = 0; i < this.length; i++){
        
        if(ekFunctionLega(this[i])){
            newArr.push(this[i])
        }
        
    }

    return newArr
    

}

const result = arr.filterByPal((num) => num%2 === 0)
console.log(result)


/*
Array.prototype.filterByPal = function(callback){
    let newArr = []

    for(let i = 0; i < this.length; i++){
        if(callback(this[i], i, this)){
            newArr.push(this[i])
        }
    }

    return newArr
}
real js filter mera bhi almost same hai 


*/ 