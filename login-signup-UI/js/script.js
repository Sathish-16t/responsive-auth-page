let getBtn=document.getElementById('getbtn')
let signinBtn=document.getElementById('signin')
let signUp=document.getElementById('signup-page')
let login=document.getElementById('login-page')
let landing=document.getElementById('landing-page')
let signupBtn=document.querySelectorAll('.signupbtn')
signupBtn.forEach(btn=>{
    btn.onclick=()=>{
        location.hash='#signup'
    }
})

getBtn.addEventListener('click',()=>{
    location.hash='#login'
    console.log('clicked')
})
signinBtn.addEventListener('click',()=>{
    location.hash='#login'
    console.log('clicked')
})

function handlechange(){
    const route=location.hash
    if(route==='#login'){
     landing.classList.add('hide-landing')
     login.classList.add('show-login')
     signUp.classList.remove('show-signup')  

    }
    else if(route==='#signup'){
     landing.classList.add('hide-landing')
     login.classList.remove('show-login')
     signUp.classList.add('show-signup')  
    }
    else{
        landing.classList.remove('hide-landing')
         login.classList.remove('show-login')
     signUp.classList.remove('show-signup')  
        
    }
}

window.addEventListener('hashchange',handlechange)
window.addEventListener('load',handlechange)


let sName=document.getElementById('sname')
let sPass=document.getElementById('spass')
let sConpass=document.getElementById('sconpass')
let createBtn=document.getElementById('createbtn')
let sForm=document.getElementById('signup-form')
let userData=JSON.parse(localStorage.getItem('userdata')) || []
console.log(userData)
function checkUsername(name){
let regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%&*?_]{6,30}$/;
  return regex.test(name)
}
sName.addEventListener('keyup',()=>{
    if(checkUsername(sName.value)){
        sName.style.border='1px solid green'
        console.log(checkUsername(sName.value))
        
    }
    else{
        sName.style.border='1px solid red';
    }
})

let pass;
sPass.addEventListener('keyup',()=>{
    if(checkUsername(sPass.value)){
        sPass.style.border='1px solid green'
        pass=sPass.value
        console.log(checkUsername(sPass.value))

    }
    else{
        sPass.style.border='1px solid red'

    }
})

sConpass.addEventListener('keyup',()=>{
    if(sConpass.value===pass){
        sConpass.style.border='1px solid green'
        console.log(checkUsername(sConpass.value))


    }
    else{
        sConpass.style.border='1px solid red'

    }
})

createBtn.addEventListener('click',()=>{
 if(sName.value==''||sPass.value==''||sConpass.value==''){
     alert('please fill the details below')
 }
   else if(checkUsername(sName.value)&&checkUsername(sPass.value)&&pass===sConpass.value)
     {
        let data={
    username:`${sName.value}`,
    password:`${sConpass.value}`
   }
    userData.push(data)
   location.hash='#login'
   console.log(userData)
localStorage.setItem('userdata',JSON.stringify(userData))
   alert('account created successfully')
   sPass.value=''
   sName.value=''
   sConpass.value=''
}
else{
    alert('username and password must be greater than 6 letters includes upper lower numbers and special charecter')
}
})


let lName=document.getElementById('lname')
let lPass=document.getElementById('lpass')
let logBtn=document.getElementById('logbtn')

lName.addEventListener('keyup',()=>{
    if(userData.length===0){
            lName.style.border='1px solid red'
    
    }
    else{
    userData.some(u=>{
        if(u.username===lName.value){
            lName.style.border='1px solid green'
        }
        else {
            lName.style.border='1px solid red'
        }
        
    })
}
})
lPass.addEventListener('keyup',()=>{
    if(userData.length===0){
            lPass.style.border='1px solid red'
    }
    else{
    userData.some(u=>{
        if(u.password===lPass.value){
            lPass.style.border='1px solid green'
        }
        else{
            lPass.style.border='1px solid red'
        }
    })
}
})





logBtn.addEventListener('click',()=>{
    
   let isValid= userData.some(s=>
    s.username===lName.value&&s.password===lPass.value 
    );
    if(userData.length===0){
       alert('no users , please sigup')
    }
    else if(isValid){
    alert('login success')
    lName.value=''
    lPass.value=''
}
else{
    alert('login faild incorrect username or password')
}
})

