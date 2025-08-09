let containet=document.querySelector('.container');
let login=document.querySelector('.login');
let register=document.querySelector('.register');
login.addEventListener('click',function(){
    containet.classList.add('active');
});
register.addEventListener('click',function(){
    containet.classList.remove('active');
});