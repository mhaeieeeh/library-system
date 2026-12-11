
let userinfo= JSON.parse(localStorage.getItem('detail'))||[]
const signin=()=>{
    let email=document.getElementById('email').value
    let password=document.getElementById('password').value
    if(email.trim()===''||password.trim()===''){
        errormsg.style.display='block'
        setTimeout(() => {
            errormsg.style.display='none'
        }, 3000);
    }else{
        let users={
            email,password
        }
        let found=userinfo.find(person=>person.email===email&&person.password===password)
        if(found){
            error.style.display='block'
            setTimeout(() => {
                error.style.display='none'
            }, 3000);
        }else{
            userinfo.push(users)
            localStorage.getItem('detail',JSON.stringify('userinfo'))
            migrate.innerHTML=`<button class="btn-subtle bg-dark border-0 btn-dark w-100 text-white" type="button" disabled>
            <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <span role="status">Loading...</span>
            </button>`
            window.location.href=`book.html`
        }
    }
}