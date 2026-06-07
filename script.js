let inputslider = document.getElementById("inputslider");
let slidervalue = document.getElementById("slidervalue")
let Passbox = document.getElementById("Passbox")
let LowerCase = document.getElementById("LowerCase")
let UpperCase = document.getElementById("UpperCase")
let Numbers = document.getElementById("Numbers")
let Symbols = document.getElementById("Symbols")
let genbutton = document.getElementById("genbutton")
let copyicon = document.getElementById("copyicon")

slidervalue.textContent = inputslider.value;
inputslider.addEventListener('input' , ()=>{
    slidervalue.textContent = inputslider.value;
})

genbutton.addEventListener('click' , ()=>{
    Passbox.value = generatePassword()
})

let lowerCharse = "abcdefghijklmnopqrstuvwxyz"
let upperCharse = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let allnumbers  = "0123456789"
let allsymbols = "!@#$%^&*~"
//writing function to generate password
function generatePassword(){
    let genPassword = "";
let allcharse = "";


if (LowerCase.checked) {
allcharse += lowerCharse
}else{
    allcharse += "";
}


if (UpperCase.checked) {
allcharse += upperCharse
}else{
    allcharse += "";
}


if (Numbers.checked) {
allcharse += allnumbers
}else{
    allcharse += "";
}


if (Symbols.checked) {
allcharse += allsymbols
}else{
    allcharse += "";
}


if(  allcharse == "" || allcharse.length == 0){
    return genPassword
}

let i  = 1;
while (i<=inputslider.value){
genPassword += allcharse.charAt(Math.floor(Math.random() *allcharse.length));
    i++;
}
  return genPassword;   
}

copyicon.addEventListener('click' , ()=>{
    if (Passbox.value != "" || Passbox.value >=1){
        navigator.clipboard.writeText(Passbox.value)
        copyicon.innerText = "check"
        copyicon.title = "Copied Successfully!"
        copyicon.classList.add("green-check")
        setTimeout(() => {
            copyicon.classList.remove("green-check")
        }, 300);
        setTimeout(() => {
            copyicon.innerHTML = "content_copy"
            copyicon.title = ""
        }, 2000);
    }
})