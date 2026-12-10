console.log("book list");

let booknames = document.getElementById("booknames");
let booklist = document.getElementById("booklist");

window.addEventListener("load", () => {
  let savedbook = JSON.parse(localStorage.getItem("books") || "[]");
  savedbook.forEach((Element) => addbook(Element));
});
booknames.addEventListener("submit", (event) => {
  event.preventDefault();
  let tittle = document.getElementById("tittle");
  let author = document.getElementById("author");
  let isbn = document.getElementById("isbn");

  let book = {
    tittle: tittle.value,
    author: author.value,
    isbn: isbn.value,
  };
  addbook(book);
  savetolocal(book);
  clearinput();
});

function addbook(book) {
  let tablerow = document.createElement("tr");
  tablerow.innerHTML = `
  <td>${book.tittle}</td>
  <td>${book.author}</td>
  <td>${book.isbn}</td>
  <td>bookmark!</td>
  <td><button class = "delete">delete</button></td>
  `;
  booklist.appendChild(tablerow);
  let bookmark = tablerow.children[3];
  bookmark.onclick = () => {
    if(bookmark.textContent === "bookmark!"){
      bookmark.textContent =  "bookmarked"
    }else{
      bookmark.textContent = "bookmark!"
    }
  }
  let deletebtn = tablerow.children[4];
  deletebtn.onclick = () => {
    tablerow.remove();
    let savedbook = JSON.parse(localStorage.getItem("books") || "[]");
    let res = savedbook.filter((Element) => Element.tittle !== book.tittle);
    localStorage.setItem("books", JSON.stringify(res));
  };
}

function clearinput() {
  document.getElementById("tittle").value = "";
  document.getElementById("author").value = "";
  document.getElementById("isbn").value = "";
}

function savetolocal(books) {
  let savedbook = JSON.parse(localStorage.getItem("books") || "[]");
  savedbook.push(books);
  localStorage.setItem("books", JSON.stringify(savedbook));
}


const savedTheme = localStorage.getItem("booklist-theme") || "light";

document.documentElement.dataset.theme = savedTheme;

function toggleTheme() {
  const current =
    document.documentElement.dataset.theme;

  const next = current === "light" ? "dark" : "light";

  document.documentElement.dataset.theme = next;
  localStorage.setItem("booklist-theme", next);
}

