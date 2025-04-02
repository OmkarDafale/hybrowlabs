
const occurance = (str)=>{
    const data = {}
    str = str.toUpperCase()
    for(let i = 0;i<str.length;i++){
    if(data[str[i]]){
            data[str[i]] += 1
        }
        else{
            data[str[i]] = 1
        }
    }
    return data
}

console.log(occurance("Omkar"))