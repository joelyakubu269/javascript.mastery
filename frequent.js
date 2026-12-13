let arr= ["a","b","c","c","b","a","a"]
const getFrequency=(array)=>{
    let res=[]
for (let i=0;i<array.length;i++){
    let count = 1
    for (let j=1; j<array.length;j++){
        if (arr[i]==arr[j]){
            count++
        }
        res.push(count)
    }
}
return res
}
const getIndex=(array)=>{   
    const valArray= getFrequency(array)
    let max= valArray[0]
    let index= 0
    for (let i=0;i<valArray.length;i++){
        if (max<valArray[i]){
            max=valArray[i]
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