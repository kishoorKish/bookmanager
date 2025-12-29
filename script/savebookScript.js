class BookManager {
//  constructor() {
  //  console.log("BookManager constructor running...");
   //  this.savedBooks = [];
   // console.log("Created savedBooks array:", this.savedBooks);
 // }
 constructor({ genreManager, authorManager, ratingManager, publisherManager }) {
 // store manager references
    this.genreManager = genreManager;
    this.authorManager = authorManager;
    this.ratingManager = ratingManager;
    this.publisherManager = publisherManager;

    // counters moved here
    this.genreCount = 0;
    this.authorCount = 0;
    this.ratingCount = 0;
    this.publisherCount = 0;

    // existing data
    this.savedBooks = [];

    // link callbacks
    this.linkManagers();
  }


    linkManagers() {

    this.genreManager.onGenreAdded = (value) => { //This assigns a callback function to run when a new genre is added, value receives the name of the genre that was just created. This line links GenreManager → BookManager.
      this.genreCount++;   //Increases the internal genre counter by 1.
       this.updateHomeGenreCount();   //Updates the home page text like “3 genres added”.
   //   this.updateCount("genreCountMessage", this.genreCount, "genre");   //This was a generic helper idea, but not used now.
      this.addToDropdown("genreDropdown", value);   //Adds the new genre as an <option> in the dropdown
    };
    

    this.genreManager.onGenreRemoved = (value) => {
      this.genreCount--;
       this.updateHomeGenreCount();
  //    this.updateCount("genreCountMessage", this.genreCount, "genre");
      this.removeFromDropdown("genreDropdown", value);
    };

    this.authorManager.onAuthorAdded = (value) => {
      this.authorCount++;
      this.updateHomeAuthorCount();
   //   this.updateCount("authorCountMessage", this.authorCount, "author");
      this.addToDropdown("authorDropdown", value);
    };

    this.authorManager.onAuthorRemoved = (value) => {
      this.authorCount--;
      this.updateHomeAuthorCount();
  //    this.updateCount("authorCountMessage", this.authorCount, "author");
      this.removeFromDropdown("authorDropdown", value);
    };

    this.ratingManager.onRatingAdded = (value) => {
      this.ratingCount++;
      this.updateHomeRatingCount();
   //   this.updateCount("ratingCountMessage", this.ratingCount, "rating");
      this.addToDropdown("ratingDropdown", value);
    };

    this.ratingManager.onRatingRemoved = (value) => {
      this.ratingCount--;
      this.updateHomeRatingCount();
  //    this.updateCount("ratingCountMessage", this.ratingCount, "rating");
      this.removeFromDropdown("ratingDropdown", value);
    };

    this.publisherManager.onPublisherAdded = (value) => {
      this.publisherCount++;
      this.updateHomePublisherCount();
   //   this.updateCount("publisherCountMessage", this.publisherCount, "publisher");
      this.addToDropdown("publisherDropdown", value);
    };

    this.publisherManager.onPublisherRemoved = (value) => {
      this.publisherCount--;
      this.updateHomePublisherCount();
   //   this.updateCount("publisherCountMessage", this.publisherCount, "publisher");
      this.removeFromDropdown("publisherDropdown", value);
    };
  }


   updateHomeGenreCount() {   // updated ui
    const el = document.getElementById("genreCountMessage");   // shows the text in home page
   if (!el) return;   // check if element exists
    el.textContent = this.genreCount === 0 ? '' : `${this.genreCount} genre${this.genreCount !== 1 ? 's' : ''} added`;  //plural addition
}

updateHomeAuthorCount() {
    const el = document.getElementById("authorCountMessage");
    if (!el) return;
   el.textContent = this.authorCount === 0 ? '' : `${this.authorCount} author${this.authorCount !== 1 ? 's' : ''} added`;
}

updateHomeRatingCount() {
   const el = document.getElementById("ratingCountMessage");
    if (!el) return;
   el.textContent = this.ratingCount === 0 ? '' : `${this.ratingCount} rating${this.ratingCount !== 1 ? 's' : ''} added`;
}

updateHomePublisherCount() {
   const el = document.getElementById("publisherCountMessage");
    if (!el) return;
   el.textContent = this.publisherCount === 0 ? '' : `${this.publisherCount} publisher${this.publisherCount !== 1 ? 's' : ''} added`;
}


  setupEvents() {
    console.log("Setting up Save Book button event...");
    document.getElementById("saveBookButton")
      ?.addEventListener("click", () => this.saveBook());

  }

  addToDropdown(dropdownId, value) {
    const dropdown = document.getElementById(dropdownId);
    if (!dropdown) return;

    let option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    dropdown.appendChild(option);
 //console.log("Dropdown updated - added:", value);a
  }

  removeFromDropdown(dropdownId, value) {
    const dropdown = document.getElementById(dropdownId);
    if (!dropdown) return;

    for (let i = 0; i < dropdown.options.length; i++) {
      if (dropdown.options[i].value === value) {
        dropdown.remove(i);
     //   console.log("Dropdown updated - removed:", value);

        break;
      }
    }
  }


  saveBook() {
    console.log("saveBook() started...");
    let title = document.getElementById('bookTitle').value.trim();
    console.log("Title entered:", title);
    let author = document.getElementById('authorDropdown').value;
    console.log("Author selected:", author);

    let genre = document.getElementById('genreDropdown').value;
    console.log("Genre selected:", genre);

    let rating = document.getElementById('ratingDropdown').value;
    console.log("Rating selected:", rating);

    let publisher = document.getElementById('publisherDropdown').value;
    console.log("Publisher selected:", publisher);

    let year = document.getElementById('bookYear').value.trim();
    console.log("Year entered:", year);

    let desc = document.getElementById('bookDesc').value.trim();
    console.log("Description entered:", desc);

    console.log("Checking if all fields are filled...");

    if (!title || !author || !genre || !rating || !publisher || !year || !desc) {
      console.log("Validation failed: One or more fields are empty");
      alert("Please fill in all the required fields before saving.");
      return;
    }
    console.log("Validation passed!");


    let book = {
      title: title,
      author: author,
      genre: genre,
      rating: rating,
      publisher: publisher,
      year: year,
      description: desc
    };
    console.log("Book object created:", book);


    this.savedBooks.push(book);
    console.log("Book added into savedBooks array:", this.savedBooks);

    this.displayBooks();  //Updates the table

    console.log("Book saved:", book);

    console.log("Resetting input fields now...");

    document.getElementById("bookTitle").value = "";
    document.getElementById("authorDropdown").selectedIndex = 0;
    document.getElementById("genreDropdown").selectedIndex = 0;
    document.getElementById("ratingDropdown").selectedIndex = 0;
    document.getElementById("publisherDropdown").selectedIndex = 0;
    document.getElementById("bookYear").value = "";
    document.getElementById("bookDesc").value = "";

    console.log("All input fields cleared.");


    alert("Book saved successfully!");
  }
  displayBooks() {

    console.log("displayBooks() called...");
    console.log("Current savedBooks array:", this.savedBooks);

    const tbody = document.getElementById("savedBooksBody");   //Find the <tbody> where book rows must be added
    console.log("Found table body:", tbody);

    tbody.innerHTML = ""; // Clear table
    console.log("Cleared table body for fresh rendering...");


    this.savedBooks.forEach((book, index) => {  //this.savedBooks is array of book objects and runs this function one time for each book.
      console.log(`Rendering book #${index + 1}:`, book);

      let row = document.createElement("tr");  //Makes a new table row.

      row.innerHTML = `
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.genre}</td>
        <td>${book.rating}</td>
        <td>${book.publisher}</td>
        <td>${book.year}</td>
        <td>${book.description}</td>
      `;

      tbody.appendChild(row);    //Display row inside table
      console.log("Row added to table:", row);

    });
    console.log("Table updated successfully.");
  }
}


// (() => {
 // console.log("Creating BookManager instance...");

 // const bookManager = new BookManager();

//})();
