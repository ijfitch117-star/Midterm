async function getBooks() {
    try {
        const response = await fetch('https://upadhayay.github.io/db.json');
        const data = await response.json();
        //console.log(data);
        const bookDiv = document.getElementById("books");

            for(let book of data.books){

                const newBookDiv = document.createElement("div");
                if (book.published === true) {
                    newBookDiv.textContent = `${book.title} - ${book.year}`;
                console.log(book)

                bookDiv.appendChild(newBookDiv)
                }
                
            }
    } catch (error) {
        console.error('Error:', error);
    }
}
getBooks();
