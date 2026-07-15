let textbox=document.getElementById('textbox')
let tofahrenheit=document.getElementById('tofahrenheit')
let tocelsius=document.getElementById('tocelsius')
let display=document.getElementById('display')
let temp;

function convert (){
    if (tofahrenheit.checked) {
        temp=Number(textbox.value)
        temp=temp*9/5+32;
        display.textContent=temp.toFixed(1)+"°F"
    }
    else if (tocelsius.checked){
       temp=Number(textbox.value)
       temp=(temp-32)*(5/9)
       display.textContent=temp.toFixed(1)+"°C"
    }
  
    else{
        display.textContent="Select unit First"
    }
}
