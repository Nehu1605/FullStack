function outer(){
    let a=5;
    function increment(){
        a++;
        console.log(a);
    }
    function decrement(){
        a--;
        console.log(a);
    }
    return {increment,decrement};
}
let counter=outer()
counter.increment();
counter.decrement