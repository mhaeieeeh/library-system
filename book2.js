
let library = JSON.parse(localStorage.getItem('books')) || []
if (!Array.isArray(library)) {
    library = []
}
// let currentuser=JSON.parse(localStorage.getItem('currentusers')||null)
let saveduser = localStorage.getItem('currentusers')

let currentuser = saveduser && saveduser !== 'undefined'
    ? JSON.parse(saveduser)
    : null
console.log(JSON.parse(localStorage.getItem('currentusers')));

if(currentusers){
    document.getElementById('welcome').innerHTML=`welcome,${currentuser.firstname}`
}else{
    window.location.href=`signin.html`
}
const addbook = () => {
    let booktitle = document.getElementById('booktitle').value
    let author = document.getElementById('author').value
    let genre = document.getElementById('genre').value
    let year = Number(document.getElementById('year').value)
    let status = document.getElementById('status').value
    let bookimage = document.getElementById('bookimage').files[0]
    if (booktitle.trim() === '' ||author.trim() === '' || genre.trim() === '' || document.getElementById('year').value.trim() === '' || status.trim() === '' ||!bookimage) {
        errormsg.style.display = 'block'
        setTimeout(() => {
            errormsg.style.display = 'none'
        }, 4000)} else {
        const found = library.find(person =>person.booktitle === booktitle && person.author === author )
        if (found) {
            error.style.display = 'block'
            setTimeout(() => {
                error.style.display = 'none'
            }, 4000)
        } else {
            let reader = new FileReader()
            reader.onload = function () {
                let bookdetails = {
                    booktitle: booktitle,
                    author: author,
                    genre: genre,
                    year: year,
                    status: status,
                    bookimage: reader.result
                }
                library.push(bookdetails)
                localStorage.setItem('books', JSON.stringify(library))
                displaybook()
                document.getElementById('booktitle').value = ''
                document.getElementById('author').value = ''
                document.getElementById('genre').value = ''
                document.getElementById('year').value = ''
                document.getElementById('status').value = ''
                document.getElementById('bookimage').value = ''
            }

            reader.readAsDataURL(bookimage)
        }
    }
}


function displaybook() {

    document.getElementById('display').innerHTML = ''

    for (let index = 0; index < library.length; index++) {

        const element = library[index]

        document.getElementById('display').innerHTML += `
        <div class="card mt-4 w-50 bg-dark mx-auto border-sm">

            <div class="card-body">

                <h4 class="card-title text-white text-center my-2">
                    Book/Novel
                </h4>

                <p class="card-text text-white text-center my-2">
                    ${index + 1}
                </p>

                <p class="card-text text-white text-center my-2">
                    ${element.booktitle || ''}
                </p>

                <img src="${element.bookimage || ''}"
                class="img-fluid rounded-top" alt="Book cover"/>

                <p class="card-text text-white text-center my-2">
                    ${element.author || ''}
                </p>

                <p class="card-text text-white text-center my-2">
                    ${element.genre || ''}
                </p>

                <p class="card-text text-white text-center my-2">
                    ${element.year || ''}
                </p>

                <p class="card-text text-white text-center my-2">
                    ${element.status || ''}
                </p>

                <button type="button"
                class="btn btn-danger mx-auto d-block"
                onclick="remove(${index})">
                    Delete
                </button>

            </div>
        </div>
        `
    }
}


const remove = (i) => {

    let check = confirm('Are you sure you want to delete?')

    if (check) {

        library.splice(i, 1)

        localStorage.setItem('books', JSON.stringify(library))

        displaybook()
    }
}


window.onload = function () {
    displaybook()
}
