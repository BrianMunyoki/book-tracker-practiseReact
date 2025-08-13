
import { useState } from "react"
import Books from "./Books"

function AddBook() {
    const[author,setAuthor] =useState("")
    const[title,setTitle] =useState("")
    
    function handleSubmit(e){
        e.preventDefault()
        setAuthor("")
        setTitle("")
        const newBook={author,title}
        const newBooks=[...Books,newBook]
        console.log(newBooks)
    }
    function handleAuthorChange(e){
        setAuthor(e.target.value)
    }
    function handleTitleChange(e){
        setTitle(e.target.value)
    }
   
    
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" onChange={handleAuthorChange}value={author} placeholder="Add Author"/>
      <input onChange={handleTitleChange} type="text" value={title} placeholder="Add title"/>
      <button className="buttonTwo">add Book</button>
    </form>
  );
}


export default AddBook;

//our app would have a button to add a book, add author.


// we need two separate inputs to add title and author.


// button on each book to remove a book from list.



