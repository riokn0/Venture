document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open", !isExpanded);
    });
  }

  const form = document.getElementById("quick-search-form");
  const destinationInput = document.getElementById("search-destination");
  const budgetInput = document.getElementById("search-budget");
  const feedbackEl = document.getElementById("search-feedback");
  const resetBtn = document.getElementById("reset-search-btn");
  const cards = Array.from(document.querySelectorAll("#destinations-grid .card"));

  if (!form || !destinationInput || !budgetInput || !feedbackEl || cards.length === 0) {
    return;
  }

  function resetFilter() {
    cards.forEach((card) => {
      card.hidden = false;
    });
    feedbackEl.textContent = "";
    feedbackEl.classList.remove("is-error");
    if (resetBtn) {
      resetBtn.hidden = true;
    }
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = destinationInput.value.trim().toLowerCase();
    const budgetRaw = budgetInput.value.trim();
    const budget = budgetRaw === "" ? null : Number(budgetRaw);

    if (budget !== null && (!Number.isFinite(budget) || budget <= 0)) {
      feedbackEl.textContent = "Укажите бюджет положительным числом в рублях или оставьте поле пустым.";
      feedbackEl.classList.add("is-error");
      budgetInput.focus();
      return;
    }

    if (query === "" && budget === null) {
      resetFilter();
      feedbackEl.textContent = "Введите направление или максимальный бюджет за сутки, чтобы отфильтровать варианты.";
      feedbackEl.classList.add("is-error");
      destinationInput.focus();
      return;
    }

    let matchedCount = 0;

    cards.forEach((card) => {
      const country = (card.dataset.country || "").toLowerCase();
      const price = Number(card.dataset.price || 0);

      const matchesCountry = query === "" || country.includes(query);
      const matchesBudget = budget === null || price <= budget;
      const isMatch = matchesCountry && matchesBudget;

      card.hidden = !isMatch;
      if (isMatch) {
        matchedCount += 1;
      }
    });

    if (resetBtn) {
      resetBtn.hidden = false;
    }

    if (matchedCount === 0) {
      feedbackEl.textContent = "По вашему запросу направлений не найдено. Измените страну или увеличьте бюджет.";
      feedbackEl.classList.add("is-error");
    } else {
      feedbackEl.textContent = `Найдено направлений: ${matchedCount} из ${cards.length}.`;
      feedbackEl.classList.remove("is-error");
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      resetFilter();
      destinationInput.focus();
    });
  }
});

// Фильтрация на странице Направлений
// Фильтрация на странице Направлений
const catalogForm = document.getElementById('catalog-filter-form');
if (catalogForm) {
  const searchInput = document.getElementById('search-input');
  const priceSelect = document.getElementById('filter-price');
  const countrySelect = document.getElementById('filter-country');
  const resetBtn = document.getElementById('reset-filters');
  const loadMoreBtn = document.getElementById('load-more-btn');
  const filterStatus = document.getElementById('filter-status');
  const catalogCards = Array.from(document.querySelectorAll('#catalog-grid .card'));
  const extraCards = catalogCards.slice(12);

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      extraCards.forEach((card) => {
        card.hidden = false;
      });
      loadMoreBtn.parentElement.hidden = true;
    });
  }

  function filterCatalog() {
    const query = searchInput.value.trim().toLowerCase();
    const priceVal = priceSelect.value;
    const visaVal = countrySelect.value;

    let visibleCount = 0;

    catalogCards.forEach(card => {
      const country = (card.dataset.country || '').toLowerCase();
      const title = card.querySelector('.card__title').textContent.toLowerCase();
      const price = Number(card.dataset.price || 0);
      const visa = (card.dataset.visa || '').toLowerCase();

      const matchesQuery = !query || country.includes(query) || title.includes(query);

      let matchesPrice = true;
      if (priceVal === 'under-30') matchesPrice = price < 30000;
      else if (priceVal === '30-60') matchesPrice = price >= 30000 && price <= 60000;
      else if (priceVal === 'over-60') matchesPrice = price > 60000;

      let matchesVisa = true;
      if (visaVal !== 'all') matchesVisa = visa === visaVal;

      const isMatch = matchesQuery && matchesPrice && matchesVisa;
      card.hidden = !isMatch;
      if (isMatch) visibleCount++;
    });

    // Скрываем кнопку "Показать ещё" во время активного поиска/фильтрации
    if (loadMoreBtn) {
      loadMoreBtn.parentElement.hidden = true;
    }

    if (visibleCount === 0) {
      filterStatus.textContent = 'По вашему запросу ничего не найдено. Попробуйте сбросить фильтры.';
      filterStatus.style.color = '#d32f2f';
    } else {
      filterStatus.textContent = `Найдено вариантов: ${visibleCount} из ${catalogCards.length}`;
      filterStatus.style.color = 'inherit';
    }
  }

  catalogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    filterCatalog();
  });

  priceSelect.addEventListener('change', filterCatalog);
  countrySelect.addEventListener('change', filterCatalog);
  searchInput.addEventListener('input', filterCatalog);


  resetBtn.addEventListener('click', () => {
    catalogForm.reset();
    catalogCards.forEach((card, index) => {
      card.hidden = index >= 12;
    });
    if (loadMoreBtn && extraCards.length > 0) {
      loadMoreBtn.parentElement.hidden = false;
    }
    filterStatus.textContent = '';
  });
}


const thumbButtons = Array.from(document.querySelectorAll(".thumb-btn"));
const mainTourImg = document.getElementById("tour-main-img");

if (thumbButtons.length > 0 && mainTourImg) {
  thumbButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextSrc = btn.dataset.img;
      const nextAlt = btn.dataset.alt;
      if (!nextSrc) return;

      mainTourImg.src = nextSrc;
      if (nextAlt) {
        mainTourImg.alt = nextAlt;
      }

      thumbButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });
}

const bookBtn = document.getElementById("book-tour-btn");
const bookingStatus = document.getElementById("booking-status");

if (bookBtn && bookingStatus) {
  bookBtn.addEventListener("click", () => {
    bookingStatus.textContent = "Учебная демонстрация: предварительный запрос на тур «IC Hotels Airport 5*» сформирован.";
  });
}

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {
  const BASE_TOUR_PRICE = 75000;
  const nameInput = document.getElementById("tourist-name");
  const birthInput = document.getElementById("tourist-birth");
  const passportInput = document.getElementById("tourist-passport");
  const passportExpInput = document.getElementById("tourist-passport-exp");
  const phoneInput = document.getElementById("tourist-phone");
  const emailInput = document.getElementById("tourist-email");
  const extrasCheckboxes = Array.from(document.querySelectorAll(".extra-service-checkbox"));
  const extrasPriceEl = document.getElementById("extras-price");
  const totalPriceEl = document.getElementById("total-price");
  const formSummaryError = document.getElementById("form-summary-error");

  const addCompanionBtn = document.getElementById("add-companion-btn");
  const companionsContainer = document.getElementById("companions-container");

  const modal = document.getElementById("booking-modal");
  const modalSummaryText = document.getElementById("modal-summary-text");
  const closeModalBtn = document.getElementById("close-modal-btn");

  function formatRub(amount) {
    return `${amount.toLocaleString("ru-RU")} ₽`;
  }

  function updateTotalPrice() {
    const extrasSum = extrasCheckboxes.reduce((sum, box) => {
      return box.checked ? sum + Number(box.value || 0) : sum;
    }, 0);

    if (extrasPriceEl) {
      extrasPriceEl.textContent = formatRub(extrasSum);
    }
    if (totalPriceEl) {
      totalPriceEl.textContent = formatRub(BASE_TOUR_PRICE + extrasSum);
    }
  }

  extrasCheckboxes.forEach((box) => {
    box.addEventListener("change", updateTotalPrice);
  });

  if (addCompanionBtn && companionsContainer) {
    addCompanionBtn.addEventListener("click", () => {
      const index = companionsContainer.children.length + 1;
      const row = document.createElement("div");
      row.className = "companion-row";

      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = `ФИО попутчика ${index}`;
      input.setAttribute("aria-label", `ФИО попутчика ${index}`);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn--ghost";
      removeBtn.textContent = "Удалить";
      removeBtn.addEventListener("click", () => row.remove());

      row.append(input, removeBtn);
      companionsContainer.appendChild(row);
    });
  }

  function setFieldError(input, message) {
    const errorEl = bookingForm.querySelector(`[data-error-for="${input.id}"]`);
    if (message) {
      input.classList.add("is-invalid");
      if (errorEl) errorEl.textContent = message;
      return false;
    }
    input.classList.remove("is-invalid");
    if (errorEl) errorEl.textContent = "";
    return true;
  }

  function validateBookingForm() {
    let firstInvalid = null;
    let isValid = true;

    const nameVal = nameInput.value.trim();
    const nameOk = setFieldError(
      nameInput,
      nameVal.split(/\s+/).filter(Boolean).length < 2
        ? "Укажите фамилию и имя (минимум два слова)."
        : ""
    );
    if (!nameOk && !firstInvalid) firstInvalid = nameInput;
    isValid = isValid && nameOk;

    const birthOk = setFieldError(
      birthInput,
      !birthInput.value ? "Выберите дату рождения туриста." : ""
    );
    if (!birthOk && !firstInvalid) firstInvalid = birthInput;
    isValid = isValid && birthOk;

    const passportVal = passportInput.value.trim();
    const passportOk = setFieldError(
      passportInput,
      passportVal.length < 6 ? "Введите номер загранпаспорта (не менее 6 символов)." : ""
    );
    if (!passportOk && !firstInvalid) firstInvalid = passportInput;
    isValid = isValid && passportOk;

    const expOk = setFieldError(
      passportExpInput,
      !passportExpInput.value ? "Укажите срок действия паспорта." : ""
    );
    if (!expOk && !firstInvalid) firstInvalid = passportExpInput;
    isValid = isValid && expOk;

    const digitsOnlyPhone = phoneInput.value.replace(/\D/g, "");
    const phoneOk = setFieldError(
      phoneInput,
      digitsOnlyPhone.length < 10 ? "Введите корректный номер телефона (минимум 10 цифр)." : ""
    );
    if (!phoneOk && !firstInvalid) firstInvalid = phoneInput;
    isValid = isValid && phoneOk;

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const emailOk = setFieldError(
      emailInput,
      !emailPattern.test(emailVal) ? "Введите корректный адрес электронной почты (например, name@example.com)." : ""
    );
    if (!emailOk && !firstInvalid) firstInvalid = emailInput;
    isValid = isValid && emailOk;

    if (!isValid && firstInvalid) {
      formSummaryError.textContent = "Проверьте выделенные поля: часть данных заполнена некорректно.";
      firstInvalid.focus();
    } else if (formSummaryError) {
      formSummaryError.textContent = "";
    }

    return isValid;
  }

  function openModal() {
    if (!modal) return;
    const selectedPayment = bookingForm.querySelector('input[name="paymentMethod"]:checked');
    const paymentLabel = selectedPayment ? selectedPayment.value : "не выбран";
    const totalText = totalPriceEl ? totalPriceEl.textContent : formatRub(BASE_TOUR_PRICE);

    if (modalSummaryText) {
      modalSummaryText.textContent = `Турист: ${nameInput.value.trim()}. Итоговая сумма: ${totalText}. Способ оплаты: ${paymentLabel}. (Учебная демонстрация без реальной оплаты и отправки на сервер.)`;
    }

    modal.hidden = false;
    if (closeModalBtn) {
      closeModalBtn.focus();
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateBookingForm()) {
      openModal();
    }
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-close-modal")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }
}

const serviceModal = document.getElementById("service-modal");
const serviceTriggers = Array.from(document.querySelectorAll(".service-card__trigger"));

if (serviceModal && serviceTriggers.length > 0) {
  const modalTitleEl = document.getElementById("service-modal-title");
  const modalPriceEl = document.getElementById("service-modal-price");
  const modalDescEl = document.getElementById("service-modal-desc");
  const modalDetailsEl = document.getElementById("service-modal-details");
  const closeServiceModalBtn = document.getElementById("close-service-modal-btn");
  let lastFocusedTrigger = null;

  function openServiceModal(trigger) {
    lastFocusedTrigger = trigger;
    if (modalTitleEl) modalTitleEl.textContent = trigger.dataset.serviceTitle || "Услуга";
    if (modalPriceEl) modalPriceEl.textContent = trigger.dataset.servicePrice || "";
    if (modalDescEl) modalDescEl.textContent = trigger.dataset.serviceDesc || "";
    if (modalDetailsEl) modalDetailsEl.textContent = trigger.dataset.serviceDetails || "";

    serviceModal.hidden = false;
    if (closeServiceModalBtn) {
      closeServiceModalBtn.focus();
    }
  }

  function closeServiceModal() {
    serviceModal.hidden = true;
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  serviceTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openServiceModal(trigger));
  });

  if (closeServiceModalBtn) {
    closeServiceModalBtn.addEventListener("click", closeServiceModal);
  }

  serviceModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-service-modal")) {
      closeServiceModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !serviceModal.hidden) {
      closeServiceModal();
    }
  });
}

const blogTagsContainer = document.getElementById("blog-tags");
const articleCards = Array.from(document.querySelectorAll("#articles-grid .article-card"));

if (blogTagsContainer && articleCards.length > 0) {
  const tagButtons = Array.from(blogTagsContainer.querySelectorAll(".tag-btn"));
  const resetTagsBtn = document.getElementById("reset-blog-tags");

  function filterArticles(category) {
    articleCards.forEach((card) => {
      const match = category === "all" || card.dataset.category === category;
      card.hidden = !match;
    });

    tagButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tag === category);
    });
  }

  tagButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterArticles(btn.dataset.tag || "all");
    });
  });

  if (resetTagsBtn) {
    resetTagsBtn.addEventListener("click", () => {
      filterArticles("all");
    });
  }
}

const subscribeForm = document.getElementById("subscribe-form");
if (subscribeForm) {
  const emailInput = document.getElementById("subscribe-email");
  const feedbackEl = document.getElementById("subscribe-feedback");

  subscribeForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const val = emailInput.value.trim();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!val) {
      feedbackEl.textContent = "Пожалуйста, введите ваш email для подписки.";
      feedbackEl.classList.remove("is-success");
      feedbackEl.classList.add("is-error");
      emailInput.focus();
      return;
    }

    if (!pattern.test(val)) {
      feedbackEl.textContent = "Введите корректный адрес электронной почты (например, name@example.com).";
      feedbackEl.classList.remove("is-success");
      feedbackEl.classList.add("is-error");
      emailInput.focus();
      return;
    }

    feedbackEl.textContent = "Спасибо! Вы успешно подписались на рассылку новых статей (учебная имитация).";
    feedbackEl.classList.remove("is-error");
    feedbackEl.classList.add("is-success");
    subscribeForm.reset();
  });
}

// Валидация формы обратной связи на странице контактов
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const nameInput = document.getElementById("contact-name");
  const channelInput = document.getElementById("contact-channel");
  const topicSelect = document.getElementById("contact-topic");
  const messageInput = document.getElementById("contact-message");
  const feedbackEl = document.getElementById("contact-feedback");

  function setContactError(field, message) {
    const errEl = contactForm.querySelector(`[data-error-for="${field.id}"]`);
    if (message) {
      field.classList.add("is-invalid");
      if (errEl) errEl.textContent = message;
      return false;
    }
    field.classList.remove("is-invalid");
    if (errEl) errEl.textContent = "";
    return true;
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const channelVal = channelInput.value.trim();
    const topicVal = topicSelect.value.trim();
    const messageVal = messageInput.value.trim();

    let firstInvalid = null;
    let ok = true;

    const nameValid = setContactError(
      nameInput,
      nameVal.length < 2 ? "Введите ваше имя (не менее 2 символов)." : ""
    );
    if (!nameValid && !firstInvalid) firstInvalid = nameInput;
    ok = ok && nameValid;

    const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(channelVal);
    const phoneDigits = channelVal.replace(/\D/g, "").length >= 10;
    const channelValid = setContactError(
      channelInput,
      !emailLike && !phoneDigits
        ? "Укажите корректный email (например, name@example.com) или телефон (не менее 10 цифр)."
        : ""
    );
    if (!channelValid && !firstInvalid) firstInvalid = channelInput;
    ok = ok && channelValid;

    const topicValid = setContactError(
      topicSelect,
      !topicVal ? "Выберите тему обращения из списка." : ""
    );
    if (!topicValid && !firstInvalid) firstInvalid = topicSelect;
    ok = ok && topicValid;

    const messageValid = setContactError(
      messageInput,
      messageVal.length < 5 ? "Напишите краткое сообщение (не менее 5 символов)." : ""
    );
    if (!messageValid && !firstInvalid) firstInvalid = messageInput;
    ok = ok && messageValid;

    if (!ok && firstInvalid) {
      feedbackEl.textContent = "Проверьте выделенные поля: некоторые данные заполнены неверно.";
      feedbackEl.classList.remove("is-success");
      feedbackEl.classList.add("is-error");
      firstInvalid.focus();
      return;
    }

    feedbackEl.textContent = `Спасибо, ${nameVal}! Запрос по теме «${topicVal}» проверен (учебная имитация отправки).`;
    feedbackEl.classList.remove("is-error");
    feedbackEl.classList.add("is-success");
    contactForm.reset();
  });
}