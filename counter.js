let display = document.querySelector('.js-dis')
let cal = 0;

let save = localStorage.getItem('name')
if(save){
    cal = JSON.parse(save)
    display.innerHTML = cal
}
function increment(){
    cal = cal +1
    display.innerHTML = cal
    console.log(display)
    localStorage.setItem('name' , JSON.stringify(cal))

}

function decrement(){
    cal = cal -1
    display.innerHTML = cal
    console.log(display)
    localStorage.setItem('name' , JSON.stringify(cal))

}

function reset(){
    cal = 0; 
    display.innerHTML = cal
    localStorage.removeItem('name')
}

