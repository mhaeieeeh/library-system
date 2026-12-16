let userinfo = JSON.parse(localStorage.getItem('users'))|| []
// alert('I AM HERE')
const signup = () => {
    let firstname = document.getElementById('firstname').value
    let secondname = document.getElementById('secondname').value
    let email = document.getElementById('email').value.trim().toLowerCase()
    let password = document.getElementById('password').value

    // let confirm=check('Are you sure you wanna del')
    if (firstname.trim() === "" || secondname.trim() === "" || email.trim() === "" || password.trim() === "") {
        // alert('input should not be empty')
        errormsg.style.display = 'block'
        setTimeout(() => {
            errormsg.style.display = 'none'
        }, 5000);
    } else {
        let users = {
             id:crypto.randomUUID(),
            firstname:firstname,
            secondname:secondname,
            email:email,
            password:password
        }
        const found = userinfo.find(person => person.email === email)
        if (found) {
            emailerr.style.display = 'block'
            setTimeout(() => {
                emailerr.style.display = 'none'
            }, 3000);
        } else {
            userinfo.push(users)
            localStorage.setItem('users',JSON.stringify(userinfo)) 
            // localStorage.setItem('currentusers',JSON.stringify(users))
            migrate.innerHTML=`<button class="btn-subtle bg-dark border-0 btn-dark w-100 text-white" type="button" disabled>
            <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
            <span role="status">Loading...</span>
            </button>
            `
            setTimeout(() => {
                window.location.href=`signin.html`
            }, 5000);
            
            
            
            
            
        }
    }
}