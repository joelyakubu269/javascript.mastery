
const getFrequency=(array)=>{
    let res=[]
for (let i=0;i<array.length;i++){
    let count = 1
    for (let j=0; j<array.length;j++){
        if (i!= j && array[i]===array[j]){
            count++
        }
        
    }
    res.push(count)
}
return res
}
const getIndex=(array)=>{   
    
    let max= array[0]
    let index= 0
    for (let i=0;i<array.length;i++){
        if (max<array[i]){
            max=array[i]
            index= i
        }
    }
    return index
}
const getValue=(array)=>{
    const res= getFrequency(array)
    const index= getIndex(res)
    return array[index]
}
console.log(getValue(arr))