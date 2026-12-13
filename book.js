let library= JSON.parse(localStorage.getItem('details'))||[]
 addbook=()=>{
    let booktitle=document.getElementById('booktitle').value
    let author=document.getElementById('author').value
    let genre=document.getElementById('genre').value
    let year=document.getElementById('year').value
    let status=document.getElementById('status').value
    // let display=document.getElementById('display')
    if(booktitle.trim()===''||author.trim()===''||genre.trim()===''||year.trim()===''||status.trim()===''){
        errormsg.style.display='block'
        setTimeout(() => {
        errormsg.style.display='none'
        }, 4000);
    }else{
    let bookdetails={
        booktitle,
        author,
        genre,
        year,
        status
    }
    const found=library.find(person=>person.booktitle===booktitle&&person.author===author)
    if(found){
        error.style.display='block'
        setTimeout(() => {
            error.style.display='none'
        }, 4000);
    }
    else{
        library.push(bookdetails)
        localStorage.setItem('details',JSON.stringify(library))
        displaybook()
         document.getElementById('booktitle').value=''
    document.getElementById('author').value=''
    document.getElementById('genre').value=''
    document.getElementById('year').value=''
    document.getElementById('status').value=''
    }
}
}

function displaybook() {
    document.getElementById('display').innerHTML=''
    for (let index = 0; index < library.length; index++) {
        const element = library[index];
        document.getElementById('display').innerHTML+=`<div class="card  mt-4 w-50 bg-dark mx-auto border-sm">
    <img class="card-img-top" src="holder.js/100x180/" alt="Title" />
    <div class="card-body">
        <h4 class="card-title text-white text-center my-2">book/novel</h4>
        <p class="card-text text-white text-center my-2">${index+1}</p>
        <p class="card-text text-white text-center my-2">${element.booktitle}</p>
        <p class="card-text text-white text-center my-2">${element.author}</p>
        <p class="card-text text-white text-center my-2">${element.genre}</p>
        <p class="card-text text-white text-center my-2">${element.year}</p>
        <p class="card-text text-white text-center my-2">${element.status}</p>
        <button type="button"class="btn btn-danger mx-auto d-block" onclick="remove(${index})">delete</button>
    </div>
</div>`
        
}
}

const remove =(i) =>{
    let check=confirm('Are you sure you wanna delete')
    if(check){
       library.splice(i,1)
        localStorage.setItem('details',JSON.stringify(library)) 
       displaybook()
    }else{
        displaybook()
    }
} 
    displaybook()
    
