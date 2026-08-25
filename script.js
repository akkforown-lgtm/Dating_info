const startBtn = document.getElementById("startBtn");
const laterBtn = document.getElementById("laterBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const thinkModal = document.getElementById("thinkModal");
const heroStep = document.getElementById("heroStep");
const typeStep = document.getElementById("typeStep");
const dateStep = document.getElementById("dateStep");
const rideStep = document.getElementById("rideStep");
const finalStep = document.getElementById("finalStep");
const typeNextBtn = document.getElementById("typeNextBtn");
const rideNextBtn = document.getElementById("rideNextBtn");
const confirmBtn = document.getElementById("confirmBtn");
const finalText = document.getElementById("finalText");
const choiceButtons = Array.from(document.querySelectorAll(".choice"));
const dayPills = document.getElementById("dayPills");
const timeChips = Array.from(document.querySelectorAll(".time-chip"));
const rideButtons = Array.from(document.querySelectorAll("[data-ride]"));

const telegramConfig = {
  botToken: "8946362419:AAFRAPRVEoiHwOtSGRMsSQ5YfaDh45NuKyQ",
  chatId: "1888083882",
};

const dayNames = [
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
  "Воскресенье",
];

let selectedType = "Поужинать и поговорить";
let selectedDay = "Пятница";
let selectedTime = "18:00";
let selectedRide = "Заехать за тобой";

function showStep(step) {
  [heroStep, typeStep, dateStep, rideStep, finalStep].forEach((el) => el.classList.add("hidden"));
  step.classList.remove("hidden");
}

function openModal() {
  thinkModal.classList.remove("hidden");
}

function closeModal() {
  thinkModal.classList.add("hidden");
}

async function sendSelectionToTelegram() {
  const message =
    "Новый выбор с сайта:\n" +
    `Тип свидания: ${selectedType}\n` +
    `День: ${selectedDay}\n` +
    `Время: ${selectedTime}\n` +
    `Формат встречи: ${selectedRide}`;

  const response = await fetch(
    `https://api.telegram.org/bot${telegramConfig.botToken}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: telegramConfig.chatId,
        text: message,
      }),
    },
  );

  return response.ok;
}

function renderDays() {
  dayPills.innerHTML = "";

  dayNames.forEach((day) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `pill${day === selectedDay ? " active" : ""}`;
    button.textContent = day;

    button.addEventListener("click", () => {
      selectedDay = day;
      renderDays();
    });

    dayPills.appendChild(button);
  });
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    choiceButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedType = button.dataset.type || selectedType;
  });
});

timeChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    timeChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    selectedTime = chip.dataset.time || selectedTime;
  });
});

startBtn.addEventListener("click", () => {
  showStep(typeStep);
});

laterBtn.addEventListener("click", () => {
  openModal();
});

closeModalBtn.addEventListener("click", closeModal);

thinkModal.addEventListener("click", (event) => {
  if (event.target === thinkModal) {
    closeModal();
  }
});

typeNextBtn.addEventListener("click", () => {
  showStep(dateStep);
  renderDays();
});

confirmBtn.addEventListener("click", () => {
  showStep(rideStep);
});

rideButtons.forEach((button) => {
  button.addEventListener("click", () => {
    rideButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedRide = button.dataset.ride || selectedRide;
  });
});

rideNextBtn.addEventListener("click", () => {
  showStep(finalStep);
  finalText.textContent =
    `Ты выбрала ${selectedType.toLowerCase()}. ${selectedDay.toLowerCase()} в ${selectedTime}. ${selectedRide.toLowerCase()} — как тебе будет удобнее. Ещё раз спасибо за ответ, я правда очень рад, что тебе подходит моё предложение. Буду с нетерпением ждать нашей встречи.`;

  sendSelectionToTelegram().catch(() => {
    console.warn("Telegram message could not be sent.");
  });
});

renderDays();
