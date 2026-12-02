let res =new promise((resolve,reject)=>{
    setTimeout(()=>{
        return reject("promise rejected");
    },1000);
});
    res.then((result)=>{
        console.log(result);
    }).catch((error)=>{
        console.log(error);
    }).finally(()=>{
        console.log("promise completed");
    });