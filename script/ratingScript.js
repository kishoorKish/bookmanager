class RatingManager extends BaseManager {
    // ratingList; // separate property declared here

    ratingList = [];
    ratingListElement;

     // CALLBACK PLACEHOLDERS
    onRatingAdded = null;
  onRatingRemoved = null;



    constructor() {
        super();
        this.ratingListElement = document.getElementById("ratingList");   //to store the variable so that we don't have to getdocument all the time.
    }

    setupEvents() {
        document.getElementById("addRatingButton")
            ?.addEventListener("click", () => this.handleAddRating());
    }


    handleAddRating() {
        let value = this.getInputValue('ratingInput');

        if (!this.validateInput(value, "rating")) return;

        //   this.newItem = value;

        this.ratingList.push(value);


        this.showAddedList('ratingList', value, (val) => this.handleRemoveRating(val));

         if (this.onRatingAdded) {    
            this.onRatingAdded(value);
        }

        this.resetInputField('ratingInput');
    }

         handleRemoveRating(value) {

          this.ratingList = this.ratingList.filter(item => item !== value);  // this- Refers to the current RatingManager object
  console.log("Updated ratingList after removal:", this.ratingList);    //“Go through all ratings, remove the one that matches value, and save the remaining ratings back into ratingList.”

  if (this.onRatingRemoved) {
    this.onRatingRemoved(value);
  }

    }


}