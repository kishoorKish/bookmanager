
class NavigationManager {
  constructor() {

    document.addEventListener("DOMContentLoaded", () => {
      this.homepageManager = new HomepageManager(); //This line creates exactly ONE HomepageManager and makes NavigationManager its owner and controller.
     // HomepageManager instance: must be stored in this because NavManager needs to control it continuously.

      this.initNavigation();  //This sets up navigation
      this.initManagers();   //This probably initiates other helper classes
      this.setupEvents();    //attaches event listeners
    });
  }
  initNavigation() {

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


(() => {
 new NavigationManager();  //Creates an instance, Does NOT store it anywhere
})();