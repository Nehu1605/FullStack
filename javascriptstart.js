// let a=5;
// console.log(a,typeof a);
// a="Hello";
// console.log(a,typeof a);
// a=true;
// console.log(a,typeof a);
// a=null;
// console.log(a,typeof a);
// a=undefined;
// console.log(a,typeof a);
// var myobj={
//     name: "Ayush",
//     show: showname
// };
// myobj.show();
// function showname(){
//     console.log(myobj.name);
// }
// const arr=[];
// arr.push("Hello");
// console.log(arr);
// arr[2]="neha";
// console.log(arr);
// let brr=[1,"GLA",2.5,null,undefined,true]
// console.log(brr);
// brr.shift();
// console.log(brr);
// brr.unshift(45);
// console.log(brr);
// brr.splice(1,3);
// console.log(brr);
//wap  to check if the number is armstong or not
function checkarm(n){
    let num =n;
    let org= num;
    let fake=num;
    let sum=0;
    let order=0;
    while(fake>0){
        order+=1;
        fake=parseInt(fake/10);
    }
    while(num>0){
        let r=num%10;
        let multi=1;
        for(let i=0;i<order;i++){
            multi=multi*r;
        }
        sum+=multi;
        num=parseInt(num/10);
    }
    console.log(sum);
    console.log(sum==org);
}
function checkandshow(){
    let num=document.getElementById("val").value;
    let para=document.createElement("p");
    if(checkarm(num)){
        para.textContent="it is an armstrong number";
    } else{
        para.textContent="it is not an armstrong number";
    }
    document.getElementsByTagName("body")[0].append(para);

}




