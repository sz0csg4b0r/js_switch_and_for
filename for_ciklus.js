let values = [19,23,42,8,15,4,16,9,27,11];
let sum = 0;

// for in  ciklus
;
for (i in values){
    sum += values[i];
    console.log(sum, i);
}

sum = 0
// for of ciklus - 
for (value of values){
    sum += value;
    console.log(sum, value);  
}

