class PublisherManager extends BaseManager {
  //publisherist; // separate property declared here

  publisherList = []; //to store the actual genre data
  publisherListElement; //Declares a property

   // CALLBACK PLACEHOLDERS
    onPublisherAdded = null;
  onPublisherRemoved = null;


  constructor() {
    super();
    this.publisherListElement = document.getElementById("publisherList");   //to store the variable so that we don't have to getdocument all the time.

  }
  setupEvents() {
    document.getElementById("addPublisherButton")
      ?.addEventListener("click", () => this.handleAddPublisher());
  }


  handleAddPublisher() {
    let value = this.getInputValue('publisherInput');

    if (!this.validateInput(value, "publisher")) return;

    //    this.newItem = value;

    this.publisherList.push(value);

    this.showAddedList('publisherList', value, (val) => this.handleRemovePublisher(val));

       if (this.onPublisherAdded) {    
            this.onPublisherAdded(value);
        }

    this.resetInputField('publisherInput');

  }
    handleRemovePublisher(value) {

      this.publisherList = this.publisherList.filter(item => item !== value);  // this- Refers to the current PublisherManager object
  console.log("Updated publisherList after removal:", this.publisherList);    //“Go through all publishers, remove the one that matches value, and save the remaining publishers back into publisherList.”

  if (this.onPublisherRemoved) {
    this.onPublisherRemoved(value);
  }
    }
}
