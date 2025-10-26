
let body = document.body ;  
let input1 = document.getElementById('colorLeft') ; 
let input2 = document.getElementById('colorRight') ;  
let p = document.querySelector('p') ;


let value = input1.value ; 
 let value2 = input2.value ;


function inp1(){
    value = input1.value ;
    body.style.cssText = `background: linear-gradient(to right , ${value} 60% , ${value2}  );` ;  
    localStorage.setItem('color1' ,value); 
    localStorage.setItem('color2' , value2 ) ;
    p.innerText = `linear-gradient(to right , rgb(${HexToRgb(value) }) , rgb(${HexToRgb(value2 )}) )` ; 
}

function inp2(){
    value2 = input2.value ;
    document.body.style.cssText = `background: linear-gradient(to left , ${value2} 50% , ${value}  );` ;   
    localStorage.setItem('color1' , value); 
    localStorage.setItem('color2' , value2) ;
    p.innerText = `linear-gradient(to right , rgb(${HexToRgb(value)}) , rgb(${HexToRgb(value2)}) )` ; 
}


function HexToRgb(hex){
    hex = hex.replace('#', '') ; 

    let r = parseInt(hex.substring(0,2) , 16) ; 
    let g = parseInt(hex.substring(2,4) , 16) ; 
    let b = parseInt(hex.substring(4,6) , 16) ;  

    return `${r},${g},${b}` ;
} 

window.onload = function (){
     if (localStorage.length !== 0) {   
        input1.value = localStorage.getItem('color1') ; 
        input2.value = localStorage.getItem('color2') ;
        body.style.cssText =
         `background: linear-gradient(to right , ${input1.value} 60% , ${input2.value}  );` ;   

        p.innerText = `linear-gradient(to right , rgb(${HexToRgb(input1.value) }) , rgb(${HexToRgb(input2.value) }) )` ; 
         
     }
  }



input1.addEventListener('input' , inp1)  

input2.addEventListener('input' , inp2) 
