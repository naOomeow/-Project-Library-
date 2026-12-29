/*
            MY LIBRARY 
            NAOOMEOW / HJP
            THE ODIN PROJECT

*/

let myLibrary = []; //Where the objects will be saved


function Book(name, author, year, pages, comment) {
    this.name = name;
    this.author = author;
    this.year = year;
    this.pages = pages;
    this.comment = comment;
    this.id = crypto.randomUUID(); 
}

function createBook(name, author, year, pages, comment) {
    let newBook = new Book(name, author, year, pages, comment);
    myLibrary.push(newBook);
}


//Display Book on PAGE
const gridContainer = document.querySelector(`.grid-container`);
const addButton = document.querySelector(`#add-book`);
const formBox = document.querySelector(`#form`);
const formInputs = document.querySelector(`#formFill`);
const submitBtn = document.querySelector(`#submit`);
const closeBtn = document.querySelector(`#close`);


function createCard(book) {
    const card = document.createElement(`div`);
    card.classList.add(`grid-item`);
    card.dataset.bookId = book.id;
    let id = book.id;

    const name = document.createElement(`h3`);
    name.textContent = book.name;
    card.appendChild(name);
    const author = document.createElement(`p`);
    author.textContent = book.author;
    card.appendChild(author);
    
    const year = document.createElement(`p`);
    year.textContent = book.year;
    card.appendChild(year);

    const pages = document.createElement(`p`);
    pages.textContent = book.pages;
    card.appendChild(pages);

    const comment = document.createElement(`p`);
    comment.textContent = book.comment;
    comment.classList.add(`commentBox`);
    card.appendChild(comment);


    const delBtn = document.createElement(`button`);
    delBtn.textContent = "Delete";
    delBtn.classList.add(`delBtn`);
    delBtn.addEventListener(`click`, () => {
        myLibrary = myLibrary.filter((book) => book.id !== id);
        console.log(newL);
        DisplayUpdate();
    });
    card.appendChild(delBtn);
    
    gridContainer.appendChild(card);
}

//form
function dialogue_form() {
    formBox.showModal();
}

addButton.addEventListener(`click`, function (event) {
    event.preventDefault();
    dialogue_form();
});


closeBtn.addEventListener(`click`, function (event) {
    event.preventDefault();
    formBox.close()
});


let bookAuthor = document.querySelector(`#author`);
let bookName = document.querySelector(`#name`);
let bookYear = document.querySelector(`#year`);
let bookPages = document.querySelector(`#pages`);
let bookComment = document.querySelector(`#comment`);

function DisplayUpdate() {
    gridContainer.innerHTML = "";
    for (let i = 0; i < myLibrary.length; i++){
        createCard(myLibrary[i]);
    }
};

submitBtn.addEventListener(`click`, function (event) {
    event.preventDefault();
    let author = bookAuthor.value;
    let name = bookName.value;
    let year = bookYear.value;
    let pages = bookPages.value;
    let comment = bookComment.value;
    if ( name === null || name === "") {
        alert("Please enter title!");
        return;
    } else if (author === null || author === "") {
        alert("Please enter author!");
        return;
    }else if (year === null || year === "") {
        alert("Please enter book year!");
        return;
    }
    createBook(name, author, year, pages, comment);
    formInputs.reset();
    DisplayUpdate();
    formBox.close();
    console.log(myLibrary);
});

createBook("Dune", "Unknown", 1983, 345, "This is it");
DisplayUpdate();
console.log(myLibrary);