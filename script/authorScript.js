class AuthorManager extends BaseManager {
    authorList = [];
    authorListElement;

     // CALLBACK PLACEHOLDERS
    onAuthorAdded = null;
  onAuthorRemoved = null;


    constructor() {
        super();
        this.authorListElement = document.getElementById("authorList");   //to store the variable so that we don't have to getdocument all the time.
    }
    setupEvents() {
        document.getElementById("addAuthorButton")
            ?.addEventListener("click", () => this.handleAddAuthor());
    }

    handleAddAuthor() {
        let value = this.getInputValue('authorInput');

        if (!this.validateInput(value, "author")) return;

        //    this.newItem = value;

        this.authorList.push(value);

        this.showAddedList('authorList', value, (val) => this.handleRemoveAuthor(val));

         if (this.onAuthorAdded) {    
            this.onAuthorAdded(value);
        }


        this.resetInputField('authorInput');

    }

     handleRemoveAuthor(value) {
      this.authorList = this.authorList.filter(item => item !== value);  // this- Refers to the current AuthorManager object
  console.log("Updated authorList after removal:", this.authorList);    //“Go through all authors, remove the one that matches value, and save the remaining authors back into authorList.”

  if (this.onAuthorRemoved) {
    this.onAuthorRemoved(value);
  }
}

}