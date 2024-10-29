const selectPlanButton = document.querySelector(".select-plan-button");
const planPrices = document.querySelectorAll(".plan-price");
const planCard = document.querySelectorAll(".plan-card");
const monthlyPrices = ["19.99","24.99","39.99"];
const yearlyPrices = ["199.99","249.99","399.99"];
let currentPrices = yearlyPrices;
let currentActiveCard = planCard[1];



// Changing plan event

selectPlanButton.addEventListener("click", () => {
    selectPlanButton.classList.toggle("select-plan-button-monthly");

    if(selectPlanButton.classList.contains("select-plan-button-monthly")) {
        currentPrices = monthlyPrices;
    }else {
        currentPrices = yearlyPrices;
    }

    planPrices.forEach((plan,index) => {
        plan.innerText = currentPrices[index];
    });
});


// changing active plan 

planCard.forEach((card) => {
    card.addEventListener("click", () => {

      if(currentActiveCard === card) return;

      // removing css for the current active card
      currentActiveCard.classList.remove("active");
      currentActiveCard.childNodes[1].classList.remove("plan-heading-active");
      currentActiveCard.childNodes[3].classList.remove("plan-price-active");
      currentActiveCard.childNodes[3].childNodes[1].classList.remove(
        "dollar-active"
      );
      currentActiveCard.childNodes[3].childNodes[3].classList.remove(
        "plan-price-active"
      );
      currentActiveCard.childNodes[7].classList.remove("learn-more-active");
      currentActiveCard.childNodes[5].childNodes[1].classList.remove(
        "storage-border-active"
      );
      currentActiveCard.childNodes[5].childNodes[3].classList.remove(
        "users-allowed-border-active"
      );
      currentActiveCard.childNodes[5].childNodes[5].classList.remove(
        "data-limit-border-active"
      );

      // adding css for the clicked card
      card.classList.add("active");
      card.childNodes[1].classList.add("plan-heading-active");
      card.childNodes[3].classList.add("plan-price-active");
      card.childNodes[3].childNodes[1].classList.add("dollar-active");
      card.childNodes[3].childNodes[3].classList.add("plan-price-active");
      card.childNodes[7].classList.add("learn-more-active");
      card.childNodes[5].childNodes[1].classList.add(
        "storage-border-active"
      );
      card.childNodes[5].childNodes[3].classList.add(
        "users-allowed-border-active"
      );
      card.childNodes[5].childNodes[5].classList.add(
        "data-limit-border-active"
      );


      //updating current card
      currentActiveCard = card;

    });
})






