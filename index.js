const count = document.getElementById('count');
const increase = document.getElementById('increase');
const reset = document.getElementById('reset');
const decrease = document.getElementById('decrease');

decrease.addEventListener('click', () =>{
    count.innerHTML--;
    color()
})


reset.addEventListener('click', () =>{
    count.innerHTML = 0;
    color()

})


increase.addEventListener('click', () =>{
    count.innerHTML ++;
    color()

})




function color(){
    if(count.innerHTML > 0){
        count.style.color = "green"
    }else if(count.innerHTML < 0){
        count.style.color = "red"
    }else{
            count.style.color = "black"
    }
}

// backgroundColor
// innerWidth
// innerHeight



