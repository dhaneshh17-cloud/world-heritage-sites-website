var heritageFacts = [
  "India is home to over 40 UNESCO World Heritage Sites, including the Taj Mahal and Khangchendzonga National Park.",
  "The Great Wall of China stretches more than 21,000 kilometers across northern China.",
  "The Great Barrier Reef in Australia is the largest coral reef system on Earth and is visible from space.",
  "Machu Picchu in Peru was built in the 15th century by the Inca Empire without using mortar.",
  "The World Heritage Convention was adopted by UNESCO in 1972 to protect cultural and natural sites."
];
var currentFactIndex = 0;

function showNextHeritageFact() {
  var factElement = document.getElementById("fact-text");
  if (factElement) {
    currentFactIndex = (currentFactIndex + 1) % heritageFacts.length;
    factElement.textContent = heritageFacts[currentFactIndex];
  }
}

function filterLocationsTable() {
  var searchInput = document.getElementById("tableSearch");
  var categorySelect = document.getElementById("tableCategory");
  var table = document.getElementById("locationsTable");

  if (!table) return;

  var query = searchInput ? searchInput.value.toLowerCase() : "";
  var selectedCat = categorySelect ? categorySelect.value.toLowerCase() : "all";
  var rows = table.getElementsByTagName("tbody")[0].getElementsByTagName("tr");

  for (var i = 0; i < rows.length; i++) {
    var rowText = rows[i].textContent.toLowerCase();
    var rowCat = rows[i].getAttribute("data-category").toLowerCase();

    var matchesQuery = rowText.indexOf(query) !== -1;
    var matchesCat = (selectedCat === "all" || rowCat === selectedCat);

    if (matchesQuery && matchesCat) {
      rows[i].style.display = "";
    } else {
      rows[i].style.display = "none";
    }
  }
}

function filterGallery(category, clickedBtn) {
  var cards = document.getElementsByClassName("gallery-card");
  var buttons = document.getElementsByClassName("filter-btn");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active-btn");
  }
  if (clickedBtn) {
    clickedBtn.classList.add("active-btn");
  }

  for (var j = 0; j < cards.length; j++) {
    var cardCategory = cards[j].getAttribute("data-category");
    if (category === "all" || cardCategory === category) {
      cards[j].style.display = "block";
    } else {
      cards[j].style.display = "none";
    }
  }
}

var savedCount = 0;

function toggleBookmark(btn) {
  var counterSpan = document.getElementById("bookmark-count");
  if (btn.classList.contains("saved")) {
    btn.classList.remove("saved");
    btn.textContent = "Save to Favorites";
    savedCount = savedCount - 1;
  } else {
    btn.classList.add("saved");
    btn.textContent = "Saved in Favorites";
    savedCount = savedCount + 1;
  }
  if (counterSpan) {
    counterSpan.textContent = savedCount;
  }
}

function validateVisitorForm(event) {
  event.preventDefault();

  var nameInput = document.getElementById("visitorName").value.trim();
  var emailInput = document.getElementById("visitorEmail").value.trim();
  var siteSelect = document.getElementById("favoriteSite").value;
  var feedbackText = document.getElementById("visitorFeedback").value.trim();
  var messageBox = document.getElementById("form-message");

  if (nameInput === "") {
    messageBox.style.color = "red";
    messageBox.textContent = "Error: Please enter your full name.";
    return false;
  }

  if (emailInput === "" || emailInput.indexOf("@") === -1 || emailInput.indexOf(".") === -1) {
    messageBox.style.color = "red";
    messageBox.textContent = "Error: Please enter a valid email address.";
    return false;
  }

  if (siteSelect === "") {
    messageBox.style.color = "red";
    messageBox.textContent = "Error: Please select a UNESCO Heritage category.";
    return false;
  }

  if (feedbackText.length < 10) {
    messageBox.style.color = "red";
    messageBox.textContent = "Error: Please enter at least 10 characters in your message.";
    return false;
  }

  messageBox.style.color = "green";
  messageBox.textContent = "Success! Thank you, " + nameInput + ". Your inquiry has been submitted.";
  document.getElementById("heritageForm").reset();
  return true;
}

window.onload = function () {
  var form = document.getElementById("heritageForm");
  if (form) {
    form.addEventListener("submit", validateVisitorForm);
  }
};
