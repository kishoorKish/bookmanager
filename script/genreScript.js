
class GenreManager extends BaseManager {   //defines a new class and extends(inherit) from Base Manager)

    genreList = []; //to store the actual genre data
    genreListElement; //HTML element on the page where you want to show the genres

    // CALLBACK PLACEHOLDERS
    onGenreAdded = null;
  onGenreRemoved = null;


    constructor() {   //special method that runs when you create a new GenreManager
        super();     //calls the constructor of BaseManager //“Okay, build the BaseManager part first. Now the GenreManager part can start.”
        console.log("GenreManager created");
        this.genreListElement = document.getElementById("genreList");   //finds the DOM element with id "genreList" and stores it in the instance property genreList & to store the variable so that we don't have to getdocument all the time.
        console.log("Found genreList element:", this.genreListElement);

    }

    setupEvents() {   //method to attach event listeners
        console.log("Setting up event listener for Add Genre button");
        document.getElementById("addGenreButton")  //finds the button with id "addGenreButton".
            ?.addEventListener("click", () =>
                this.handleAddGenre());  //When the button is clicked, it calls this.handleAddGenre(). The arrow function () => ... ensures this still refers to the GenreManager instance
    }

    handleAddGenre() {   //method that runs when the button is clicked

        console.log("handleAddGenre() called");
        let value = this.getInputValue('genreInput');   //gets the text entered in the input field with id "genreInput".
        console.log("User entered:", value);

        if (!this.validateInput(value, "genre")) {
            console.log("Validation failed. Stopping."); //checks if the input is valid. If not, it stops the function immediately
            return;
        }
        console.log("Validation success. Stopping.");

        //   this.newItem = value;  //Stores the new genre value in a property called newItem on the instance
        //    console.log("Stored newItem:", this.newItem);

        this.genreList.push(value); //data storage step
        console.log("Updated genreList array:", this.genreList);

        this.showAddedList('genreList', value, (val) => this.handleRemoveGenre(val));  //Calls a method (probably inherited from BaseManager) to update the list of genres,(-- paramters: 'genreList': the id of the list element to update. value: the new genre to add.'genreDropdown': the dropdown menu to update with the new genre.
        console.log("Updated list");


// If someone has assigned a function to onGenreAdded, call it and pass the new genre (value) to it.
        if (this.onGenreAdded) {    
             console.log("Triggering onGenreAdded callback with value:", value);
            this.onGenreAdded(value);
        }

        this.resetInputField('genreInput');   //Resets the input field with id
        console.log("Input field cleared");
    }

    handleRemoveGenre(value) {
        this.genreList = this.genreList.filter(item => item !== value);  // this- Refers to the current GenreManager object
  console.log("Updated genreList after removal:", this.genreList);    //“Go through all genres, remove the one that matches value, and save the remaining genres back into genreList.”
 
  if (this.onGenreRemoved) {
     console.log("Triggering onGenreRemoved callback with value:", value);
    this.onGenreRemoved(value);
  }

}
}

