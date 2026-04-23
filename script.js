// Находим нужные элементы формы захвата.
const captureForm = document.getElementById("captureForm");
const contactField = document.getElementById("contact");
const contactLabel = document.getElementById("contactLabel");
const formMessage = document.getElementById("formMessage");

// Находим элементы генератора hooks.
const hooksForm = document.getElementById("hooksForm");
const hooksTopic = document.getElementById("hooksTopic");
const hooksResult = document.getElementById("hooksResult");

/**
 * Переключает тип поля контакта (email / telegram)
 * в зависимости от выбранного способа связи.
 */
function updateContactField() {
  const selected = captureForm.contactType.value;

  if (selected === "telegram") {
    contactLabel.textContent = "Telegram";
    contactField.type = "text";
    contactField.placeholder = "@username";
    contactField.pattern = "^@?[A-Za-z0-9_]{5,}$";
  } else {
    contactLabel.textContent = "Email";
    contactField.type = "email";
    contactField.placeholder = "you@example.com";
    contactField.pattern = "";
  }
}

/**
 * Заглушка отправки данных на сервер.
 * Здесь можно подключить реальный API позже.
 */
function sendLeadData(payload) {
  console.log("Отправка заявки (mock):", payload);

  // Имитируем сетевой запрос для демонстрации UX.
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true }), 700);
  });
}

captureForm.addEventListener("change", (event) => {
  if (event.target.name === "contactType") {
    updateContactField();
  }
});

captureForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.className = "form-message";

  const formData = new FormData(captureForm);
  const payload = {
    name: String(formData.get("name") || "").trim(),
    contactType: String(formData.get("contactType") || "email"),
    contact: String(formData.get("contact") || "").trim()
  };

  if (!payload.name || !payload.contact) {
    formMessage.textContent = "Пожалуйста, заполните имя и контакт.";
    formMessage.classList.add("error");
    return;
  }

  try {
    formMessage.textContent = "Отправляем...";
    const response = await sendLeadData(payload);

    if (response.ok) {
      formMessage.textContent = "Готово! Перенаправляем...";
      formMessage.classList.add("success");
      window.location.href = "thanks.html";
    } else {
      throw new Error("Mock failed");
    }
  } catch (_err) {
    formMessage.textContent = "Не удалось отправить. Попробуйте ещё раз.";
    formMessage.classList.add("error");
  }
});

/**
 * Создаёт 20 hooks на основе темы.
 * Фокус: маркетинг, автоворонки, продажи через Reels.
 */
function generateHooks(topic) {
  const t = topic.trim();
  const templates = [
    "Перестаньте делать это в Reels, если хотите {topic}.",
    "3 причины, почему у вас не получается {topic} через Reels.",
    "Вот что я бы сделал за 7 дней, чтобы {topic}.",
    "Ошибка №1 в автоворонке, из-за которой {topic} не работает.",
    "Если вы эксперт, сохраните это перед тем как {topic}.",
    "Почему просмотры есть, а продаж нет, когда вы пытаетесь {topic}.",
    "Сценарий Reels на 20 секунд для тех, кто хочет {topic}.",
    "5 слов в хуке, которые усиливают {topic}.",
    "Как перевести комментарии в заявки, если ваша цель — {topic}.",
    "Что убрать из контента прямо сегодня, чтобы {topic}.",
    "Моя мини-формула: хук → боль → оффер, чтобы {topic}.",
    "Контент-план на неделю для задачи: {topic}.",
    "Сколько Reels нужно воронке, чтобы стабильно {topic}.",
    "Почему “полезный контент” мешает {topic}, если нет этого шага.",
    "Готовый CTA, который помогает {topic} без давления.",
    "Проверьте это в профиле, если хотите {topic}.",
    "Антипример Reels: так вы тормозите {topic}.",
    "Один вопрос, который удваивает шансы на {topic}.",
    "Как связать лид-магнит и Reels, чтобы {topic}.",
    "С этого Reels начните сегодня, если хотите {topic}."
  ];

  return templates.map((tpl) => tpl.replace("{topic}", t));
}

hooksForm.addEventListener("submit", (event) => {
  event.preventDefault();
  hooksResult.innerHTML = "";

  const topicValue = hooksTopic.value.trim();
  if (!topicValue) return;

  const hooks = generateHooks(topicValue);
  hooks.forEach((hook) => {
    const li = document.createElement("li");
    li.textContent = hook;
    hooksResult.appendChild(li);
  });
});

// Инициализируем поле контакта при первой загрузке.
updateContactField();
