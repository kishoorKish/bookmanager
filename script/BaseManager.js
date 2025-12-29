class BaseManager {
  #items = [];
 
  getInputValue(inputId) {
    //     console.log("Getting value from input:", inputId);
    const value = document.getElementById(inputId).value.trim();
    //      console.log("Value found:", value);
    return value;
  }

  validateInput(value, fieldName) {
    //   console.log("Checking value for:", fieldName)
    if (value === "") {
      //     console.log("Value is empty. Asking user to enter:", fieldName);
      alert(`Please enter a ${fieldName}`);
      return false;
    }
    //      console.log("Value is valid for:", fieldName);
    return true;
  }

  addItemToList(value) {
    //  console.log(" Adding item to list:", value);
    this.#items.push(value);
    //   console.log(" List now contains:", this.#items);
  }

  showAddedList(listId, value, removeCallback) {
    //   console.log("Showing item on screen:", value);
    const newDiv = document.createElement('div');
    newDiv.className = "listItem";


    const textSpan = document.createElement('span');
    textSpan.textContent = value;

    const deleteBtn = document.createElement('span');
    deleteBtn.textContent = " X";
    deleteBtn.style.color = "red";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.onclick = () => {
      //    console.log(" Item removed from screen:", value);
      newDiv.remove();

          //  If a remove callback is provided, call it
     if (removeCallback) {
      removeCallback(value);
    }
  };
    // shows both on the screen

    newDiv.appendChild(textSpan);
    newDiv.appendChild(deleteBtn);

    document.getElementById(listId).appendChild(newDiv);
    //         console.log(" Item shown in list:", listId);

    
  }

  resetInputField(inputId) {
    //   console.log("Clearing input box:", inputId);
    document.getElementById(inputId).value = "";
    //  console.log("Input box cleared");

  }

  //  get allItems() {
  //      return this.#items;
  //  }

  //  set newItem(value) {
  //      this.addItemToList(value);
  //  }
}
