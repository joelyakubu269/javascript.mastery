let arr= ["a","b","c","c","b","a","a"]
const frequent=(array)=>{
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
}