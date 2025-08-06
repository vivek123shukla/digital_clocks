let hour=document.getElementById('hour');
let mint=document.getElementById('mint');
let sec=document.getElementById('sec');
let pmam=document.getElementById('mili');
function updatetime(){
let today=new Date();
let h=today.getHours();
h=h%12;
hour.innerHTML=pad(h)+':';
mint.innerHTML=pad(today.getMinutes())+':';
sec.innerHTML=pad(today.getSeconds())+':';
let ampm=hour>=12?'AM':'PM'
pmam.innerHTML=ampm;
function pad(n){
    return n<10?'0'+n:n;
}
}
setInterval(updatetime,500);


