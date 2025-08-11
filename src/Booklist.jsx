import Books from "./Books";

function Booklist(){
    return(
    <div>
        {Books.map(book=>{
            return <p key={book.id}>Author:{book.author}Title:{book.title}</p>
        })}
    </div>
)};

export default Booklist;