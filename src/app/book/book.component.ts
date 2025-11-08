import { Component } from '@angular/core';
import { Book } from '../models/book.model';
import {OnInit} from '@angular/core';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})

export class BookComponent implements OnInit{

  // properties
  id: number = 0;
  title: string ='';
  author: string ='';

  bookArray: Book[] = [];

  // load on initialization
  ngOnInit(): void {
    
      let savedLocalStorage = localStorage.getItem("books");
      if(savedLocalStorage){
        this.bookArray = JSON.parse(savedLocalStorage);
      }else{
        this.bookArray = [];
      }
  }

  // add books
  addBook(){
    if(this.title.trim().length && this.author.trim().length){

      let newBook: Book = {
          id: Date.now(),
          title: this.title,
          author: this.author
      }

      this.bookArray.push(newBook);

      this.title = "";
      this.author = "";

      localStorage.setItem("books", JSON.stringify(this.bookArray));

      alert("book added")

    }else{
      alert("All fields must be filled out.");
    }
  }// end addBook

  // delete books
  deleteBook(index: number){
    this.bookArray.splice(index, 1);

    // update local cache
    localStorage.setItem("books", JSON.stringify(this.bookArray));

    // alert
    alert("Book deleted");
  }// end deleteBook

}
