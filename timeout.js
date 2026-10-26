// var counter=0;
// setInterval(()=>{
//     counter+=1;
//     console.log(counter+"Seconds have passed");
// },1000);
//#WAP to create a timer for 15 minutes using setInterval and setTimeout.Display the passing time
var totalsecondsleft=900;
var counter=0;
setInterval(()=>{
    totalsecondsleft-=1;
    counter+=1;
    console.log(counter+"Seconds have passed");
    if(totalsecondsleft==0){
        clearInterval
    }
},setTimeout(15000,0));

let arr=[1,2,3,4,5];
let newarr=arr.map((n)=>{return n*n;});
console.log(newarr);
newarr=arr.filter(n=>n>3);
console.log(newarr)
let ele=arr.find(n=>n>3)
console.log(ele);
ele=arr.reduce((sum,n)=>sum+=n,0);
console.log(ele);
