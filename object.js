let arr= [3, 2, 2, 2, 2, 3, 3];
const getFrequency=(array)=>{
    const freq = {}
    
for (let i=0;i<array.length;i++){
  const current= array[i]
    let count = 0
   if (freq[current]){
     count++
   }else{
     freq[current]= 1
   }
  
}
return freq
}

const getValue = (array) => {
    const frequency = getFrequency(array);

    let max = 0;
    let result;

    for (const key of Object.keys(frequency)) {
        if (frequency[key] > max) {
            max = frequency[key];
            result = key;
        }
    }

    return result;
};

console.log(getValue(arr));