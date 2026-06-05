//Модальне вікно

let openModal = document.querySelector(".open-modal");
let closeModal = document.querySelector(".close-modal");
let modalWrapper = document.querySelector(".modal-wrapper");
//console.log(openModal);
//console.log(closeModal);
//console.log(modalWrapper);

openModal.addEventListener("click", function () {
  modalWrapper.style.display = "flex";
});

closeModal.addEventListener("click", function () {
  modalWrapper.style.display = "none";
});

modalWrapper.addEventListener("click", function (event) {
  if (event.target === modalWrapper) {
    modalWrapper.style.display = "none";
  }
});

// ТАБИ
let tabs = document.querySelectorAll(".tab");

let cards = document.querySelectorAll(".card");

for (let card of cards) {
  let cardid = card.getAttribute("data-id");

  if (cardid === "centre") {
    card.style.display = "block";
  } else {
    card.style.display = "none";
  }
}
for (let tab of tabs) {
  tab.addEventListener("click", onClickTab);
}
function onClickTab(event) {
  for (let tab of tabs) {
    tab.classList.remove("tabs-active");
  }

  let activeTab = event.target;

  activeTab.classList.add("tabs-active");

  let filter = activeTab.getAttribute("data-target");

  for (let card of cards) {
    let cardid = card.getAttribute("data-id");

    if (cardid === filter) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}

//Слайдер
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let next = document.querySelector(".nextBtn");
let back = document.querySelector(".backBtn");

let number = 0;

dam();
function dam() {
  for (let slide of slides) {
    slide.style.display = "none";
  }
  for (let dot of dots) {
    dot.classList.remove("active");
  }

  slides[number].style.display = "flex";
  dots[number].classList.add("active");
}

next.addEventListener("click", function () {
  number = number + 1;
  if (number === 4) {
    number = 0;
  }

  dam();
});

back.addEventListener("click", function () {
  number = number - 1;
  if (number === -1) {
    number = 3;
  }
  dam();
});

for (let i = 0; i < 4; i = i + 1) {
  dots[i].addEventListener("click", function () {
    number = i;
    dam();
  });
}
