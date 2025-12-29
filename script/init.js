
class NavigationManager {
  constructor() {
   // this.genreCount = 0;  // THIS is the memory
  //  this.authorCount = 0;
   // this.ratingCount = 0;
  //  this.publisherCount = 0;

    //  console.log("NavigationManager created. Waiting for page to load");

    document.addEventListener("DOMContentLoaded", () => {
      //  console.log(" DOM fully loaded");
      this.homepageManager = new HomepageManager(); //This line creates exactly ONE HomepageManager and makes NavigationManager its owner and controller.
     // HomepageManager instance: must be stored in this because NavManager needs to control it continuously.

      this.initNavigation();  //This sets up navigation
      this.initManagers();   //This probably initiates other helper classes
      this.setupEvents();    //attaches event listeners
    });
  }
  //initNavigation()- This handles switching pages, it attaches event listeners to each nav
  initNavigation() {
    // console.log(" Setting up navigation buttons...");

   // document.getElementById("homeNav")?.addEventListener("click", function () {   this was used earlier before initevents came inside
      //     console.log(" Home nav clicked");
    //  showPage("homePage", this);
   // });

     document.getElementById("homeNav")?.addEventListener("click", () => {       //finds the Home navigation element, listens for a click on it.
      this.homepageManager.showPage("homePage", document.getElementById("homeNav"));  //When clicked, shows the Home page, and passes the clicked Home nav element (usually to highlight/activate it).
    });

    document.getElementById("genreNav")?.addEventListener("click", () => {
      this.homepageManager.showPage("genrePage", document.getElementById("genreNav"));
    });

     document.getElementById("ratingNav")?.addEventListener("click", () => {
      this.homepageManager.showPage("ratingPage", document.getElementById("ratingNav"));
    });

    document.getElementById("authorNav")?.addEventListener("click", () => {
      this.homepageManager.showPage("authorPage", document.getElementById("authorNav"));
    });

    document.getElementById("publisherNav")?.addEventListener("click", () => {
      this.homepageManager.showPage("publisherPage", document.getElementById("publisherNav"));
    });

    document.getElementById("createNav")?.addEventListener("click", () => {
      this.homepageManager.showPage("createPage", document.getElementById("createNav"));
    });

  }
  //This below code is responsible for creating instances or you create exactly one object for each manager:
  initManagers() {
    // console.log("Creating manager instances...");

    this.genreManager = new GenreManager();
    //  console.log("GenreManager created");
    this.ratingManager = new RatingManager();
    //   console.log("RatingManager created");
    this.authorManager = new AuthorManager();
    //   console.log("AuthorManager created");
    this.publisherManager = new PublisherManager();
    //   console.log("PublisherManager created");

    this.bookManager = new BookManager({
       genreManager: this.genreManager,
      ratingManager: this.ratingManager,
      authorManager: this.authorManager,
      publisherManager: this.publisherManager
    });
  }
    //    console.log("BookManager created");

    //    console.log("All managers are created");

//    this.genreManager.onGenreAdded = (newGenre) => {   //newGenre is the parameter — it will receive the genre name that was just added
//  console.log("Genre was added and the callback is running:", newGenre);
//   this.genreCount++;  // count increases 
  // this.updateHomeGenreCount();  
 // this.bookManager.addToDropdown("genreDropdown", newGenre);
 // console.log("Callback ran successfully and updated the dropdown:", newGenre);
//};

//this.genreManager.onGenreRemoved = (removedGenre) => {
 //console.log("Genre was removed and the callback is running:", removedGenre);
 //this.genreCount--;  
 //this.updateHomeGenreCount();  
//  this.bookManager.removeFromDropdown("genreDropdown", removedGenre);  //telling the BookManager to update its dropdown
//  console.log("Callback ran successfully and removed from the dropdown:", removedGenre);

// };

//this.authorManager.onAuthorAdded = (newAuthor) => {    //Sets a callback function that runs whenever a new author is added.
//  this.authorCount++;  // Increases the author counter by 1
 // this.updateHomeAuthorCount();     //Updates the UI message on the homepage to show the new count
 // this.bookManager.addToDropdown("authorDropdown", newAuthor); //Adds the new author to the author dropdown
//};

//this.authorManager.onAuthorRemoved = (removedAuthor) => {
 //  this.authorCount--;  // count increases 
 // this.updateHomeAuthorCount();  
 // this.bookManager.removeFromDropdown("authorDropdown", removedAuthor);  
//};


//this.ratingManager.onRatingAdded = (newRating) => {  
//   this.ratingCount++;  // count increases 
 // this.updateHomeRatingCount();   
 // this.bookManager.addToDropdown("ratingDropdown", newRating);
//};

//this.ratingManager.onRatingRemoved = (removedRating) => {
 //  this.ratingCount--;  // count increases 
 // this.updateHomeRatingCount();  
 // this.bookManager.removeFromDropdown("ratingDropdown", removedRating); 
//};


//this.publisherManager.onPublisherAdded = (newPublisher) => { 
//   this.publisherCount++;  // count increases 
 // this.updateHomePublisherCount();    
 // this.bookManager.addToDropdown("publisherDropdown", newPublisher);
//};

//this.publisherManager.onPublisherRemoved = (removedPublisher) => {
 //  this.publisherCount--;  // count increases 
 // this.updateHomePublisherCount();  
 // this.bookManager.removeFromDropdown("publisherDropdown", removedPublisher);  
//}


  //After the managers are created, this method calls setupEvents
  setupEvents() {
    //   console.log("Setting up events for all managers...");

    this.genreManager.setupEvents();
    //  console.log("GenreManager events set");
    this.authorManager.setupEvents();
    //   console.log("AuthorManager events set");
    this.ratingManager.setupEvents();
    //  console.log("RatingManager events set");
    this.publisherManager.setupEvents();
    //  console.log("PublisherManager events set");
    this.bookManager.setupEvents();
    // console.log("BookManager events set");

    //  console.log("All manager events setup complete");

  }
}


 // updateHomeGenreCount() {   // updated ui
 //   const el = document.getElementById("genreCountMessage");   // shows the text in home page
 //   if (!el) return;   // check if element exists
 //   el.textContent = this.genreCount === 0 ? '' : `${this.genreCount} genre${this.genreCount !== 1 ? 's' : ''} added`;  //plural addition
//}

//updateHomeAuthorCount() {
  //  const el = document.getElementById("authorCountMessage");
    //if (!el) return;
   // el.textContent = this.authorCount === 0 ? '' : `${this.authorCount} author${this.authorCount !== 1 ? 's' : ''} added`;
//}

//updateHomeRatingCount() {
 //   const el = document.getElementById("ratingCountMessage");
   // if (!el) return;
 //   el.textContent = this.ratingCount === 0 ? '' : `${this.ratingCount} rating${this.ratingCount !== 1 ? 's' : ''} added`;
//}

//updateHomePublisherCount() {
  //  const el = document.getElementById("publisherCountMessage");
   // if (!el) return;
  //  el.textContent = this.publisherCount === 0 ? '' : `${this.publisherCount} publisher${this.publisherCount !== 1 ? 's' : ''} added`;
//}

(() => {
  //   console.log("Starting NavigationManager...");
 // const navigationManager = new NavigationManager();  //Creates an instance of NavigationManager, Stores it in a variable called navigationManager, You can use it later
 new NavigationManager();  //Creates an instance, Does NOT store it anywhere
})();

//NavigationManager- Controls the pages and creates all managers, 

// NavManager instance: temporary, just needs to start itself → no variable needed