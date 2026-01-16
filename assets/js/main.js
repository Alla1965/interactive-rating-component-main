const inputNumbers=document.querySelectorAll(".input-point");
const inputLabel = document.querySelectorAll(".label-point");
const buttonSubmit = document.querySelector(".btn-submit");
const ratingScreen = document.querySelector(".rating");
const thankScreen = document.querySelector(".thank");
const choice = document.querySelector(".choice");
       let currentGrade = null;


// 1️⃣ Слушаем выбор
 
      inputNumbers.forEach((input) => {
        input.addEventListener("change", () => {
         const label = input.nextElementSibling;
          currentGrade =label.textContent.trim();
          console.log(currentGrade);
      });
        })
//  Обработка кнопки

buttonSubmit.addEventListener("click", () => {
  if (currentGrade !== null) {
    console.log("Отправляем оценку:", currentGrade);

    // Скрываем экран рейтинга
    ratingScreen.classList.add("hidden");

    // Показываем экран Thank
    thankScreen.classList.remove("hidden");
    choice.textContent=currentGrade;

    // здесь можно отправить её на сервер или обработать как нужно
  } else {
    console.log("Оценка не выбрана");
  }
});


