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
  const loadMoreArticlesBtn = document.getElementById("load-more-articles-btn");
  let isExpanded = false;

  const articlesData = {
    "1": {
      title: "Как собрать чемодан в ручную кладь на 10 дней: список вещей и лайфхаки",
      meta: "12 мая • Время чтения: 5 минут • Лайфхаки",
      img: "img/чемодан.jpg",
      html: "<p>Путешествие без багажа экономит до 30% стоимости билета и избавляет от ожидания у ленты выдачи. Главное правило — собирать капсульный гардероб, где каждая вещь сочетается друг с другом.</p><h3>Базовый список одежды</h3><ul><li>3 футболки или топа из дышащих тканей и 1 рубашка с длинным рукавом.</li><li>2 низа: лёгкие брюки или джинсы и шорты / юбка.</li><li>Тёплый слой: тонкий свитер или флисовая кофта (в ней же удобно лететь в самолёте).</li><li>Удобная разнашиваемая обувь для долгих прогулок и лёгкие сандалии.</li></ul><h3>Три главных лайфхака упаковки</h3><p>Скручивайте одежду в плотные валики вместо складывания стопкой — так поместится на 25% больше вещей и они меньше помнутся. Жидкости перелейте в дорожные флаконы по 50–100 мл и сложите в прозрачный зип-пакет на самый верх рюкзака для быстрого досмотра.</p>"
    },
    "2": {
      title: "Что обязательно попробовать в Стамбуле: 7 блюд, кроме шаурмы",
      meta: "8 мая • Время чтения: 4 минуты • Гастрономия",
      img: "img/еда стамбул.jpg",
      html: "<p>Стамбул — настоящая гастрономическая столица, где уличная еда ничуть не уступает ресторанам с видом на Босфор.</p><ul><li><strong>Балык экмек</strong> — свежевыловленная скумбрия на гриле в хрустящем багете с луком и лимонным соком у Галатского моста.</li><li><strong>Искендер-кебаб</strong> — тонкие ломтики ягнёнка на кусочках питы под томатным соусом и растопленным сливочным маслом с йогуртом.</li><li><strong>Менемен</strong> — ароматная яичница с томатами, зелёным перцем и специями на турецкий завтрак.</li><li><strong>Куру фасулье</strong> — наваристая белая фасоль в томатном соусе, которую подают с рассыпчатым рисом.</li><li><strong>Пахлава с фисташками и каймаком</strong> — лучше всего брать в исторических кондитерских района Каракёй.</li></ul>"
    },
    "3": {
      title: "Шенген в 2026: какие документы нужны и как не получить отказ",
      meta: "5 мая • Время чтения: 7 минут • Виза и документы",
      img: "img/шенген.jpg",
      html: "<p>Оформление шенгенской визы требует внимательности к деталям, но при грамотной подготовке пакет документов собирается за пару дней.</p><h3>Обязательный пакет документов</h3><ul><li>Загранпаспорт, действительный минимум 3 месяца после окончания поездки, с двумя чистыми страницами.</li><li>Выкупленные или подтверждённые авиабилеты туда и обратно, а также бронь отеля на все ночи пребывания.</li><li>Выписка с банковского счёта с движением средств за последние 3 месяца и остатком из расчёта от 80–100 € в день на человека.</li><li>Медицинская страховка с покрытием не менее 30 000 €, действующая во всех странах Шенгена.</li></ul><p>Подавайте документы минимум за 4–6 недель до вылета и строго соблюдайте правило страны основного пребывания — в ней вы должны провести больше всего ночей.</p>"
    },
    "4": {
      title: "Перелёт с ребенком до 3 лет: чек-лист для родителей",
      meta: "1 мая • Время чтения: 6 минут • С детьми",
      img: "img/ребенок.jpg",
      html: "<p>Первый перелёт с малышом волнует многих родителей, но правильная подготовка превращает дорогу в спокойную часть отпуска.</p><h3>Что взять в салон самолёта</h3><ul><li>Воду, смесь или привычные перекусы: ограничения на жидкости в 100 мл не распространяются на детское питание.</li><li>Соску, бутылочку или пауч с пюре — глотательные движения на взлёте и посадке помогают избежать заложенности ушей.</li><li>Два комплекта сменной одежды для ребёнка и запасную футболку для себя.</li><li>2–3 новые маленькие игрушки или многоразовые наклейки, которые займут малыша на 20–30 минут.</li></ul><p>Коляску-трость, которая складывается одной рукой, можно сдать у самого трапа самолёта и получить сразу после приземления.</p>"
    },
    "5": {
      title: "Абхазия на машине: маршрут на 5 дней с водопадами и озерами",
      meta: "7 мая • Время чтения: 8 минут • Направления",
      img: "img/абхазия2.jpg",
      html: "<p>Автопутешествие по Абхазии позволяет увидеть горные ущелья и дикие пляжи без привязки к экскурсионным автобусам.</p><ul><li><strong>День 1. Гагра:</strong> колоннада, замок принца Ольденбургского и закат на смотровой площадке горы Мамзышха.</li><li><strong>День 2. Озеро Рица:</strong> дорога через Юпшарский каньон, Голубое озеро, водопады Девичьи и Мужские слёзы.</li><li><strong>День 3. Новый Афон:</strong> Новоафонская пещера, лебединое озеро, монастырь и заброшенная станция Псырцха.</li><li><strong>День 4–5. Сухум и термальные источники:</strong> набережная Махаджиров, ботанический сад и купание в горячих источниках Кындыг.</li></ul>"
    },
    "6": {
      title: "Как сэкономить на авиабилетах: 5 рабочих стратегий",
      meta: "3 мая • Время чтения: 5 минут • Лайфхаки",
      img: "img/табло.jpg",
      html: "<p>Цены на авиабилеты меняются несколько раз в день, но несколько проверенных привычек помогут стабильно покупать билеты дешевле.</p><ul><li><strong>Гибкие даты:</strong> вылеты во вторник, среду и субботу обычно на 15–25% дешевле пятницы и воскресенья.</li><li><strong>Соседние аэропорты:</strong> проверяйте вылеты не только из своего города, но и из крупных хабов поблизости.</li><li><strong>Подписка на уведомления о цене:</strong> настройте отслеживание за 2–3 месяца до поездки и берите билет при первом заметном снижении.</li><li><strong>Два отдельных билета вместо сложного маршрута:</strong> иногда стыковка разными авиакомпаниями с запасом 4–5 часов обходится вдвое дешевле единого перелёта.</li></ul>"
    },
    "7": {
      title: "Как остаться на связи за границей: eSIM vs роуминг vs местная SIM-карта",
      meta: "11 мая • Время чтения: 4 минуты • Лайфхаки",
      img: "img/чел с ноутом.jpg",
      html: "<p>Стабильный интернет в поездке нужен для карт, вызова такси и онлайн-переводчика. Разбираем три главных способа остаться онлайн.</p><ul><li><strong>Туристическая eSIM:</strong> самый удобный вариант. Покупается онлайн за 3 минуты до вылета, активируется по QR-коду сразу после посадки, а ваша основная SIM-карта остаётся активной для SMS от банков.</li><li><strong>Местная SIM-карта:</strong> выгодна при длительных поездках от 2 недель и больших объёмах трафика, но потребует времени на оформление в салоне связи по паспорту.</li><li><strong>Роуминг домашнего оператора:</strong> подходит для коротких командировок на 1–2 дня, когда не хочется менять настройки телефона.</li></ul>"
    },
    "8": {
      title: "Дубай без переплат: как увидеть город, если у вас всего 12 часов на стыковке",
      meta: "14 мая • Время чтения: 6 минут • Направления",
      img: "img/дубай1.jpg",
      html: "<p>Длинная пересадка в Дубае — отличный повод устроить мини-отпуск. Аэропорт DXB связан с центром прямой красной веткой метро.</p><h3>План маршрута на 8–10 часов в городе</h3><ul><li>Купите серебряную карту Nol в метро — по ней проезд на метро, автобусах и водном трамвае стоит в два раза дешевле.</li><li>Доедьте до станции Burj Khalifa / Dubai Mall, чтобы увидеть самый высокий небоскрёб мира и шоу поющих фонтанов (проходит каждые 30 минут с 18:00).</li><li>Отправьтесь в исторический район Аль-Фахиди и переправьтесь через бухту Крик на традиционной лодке абра всего за 1 дирхам.</li></ul>"
    },
    "9": {
      title: "Гастротур по Тбилиси: где есть настоящие хинкали и хачапури по-аджарски",
      meta: "16 мая • Время чтения: 5 минут • Гастрономия",
      img: "img/тбилиси.jpg",
      html: "<p>В Тбилиси вкусно почти везде, но за лучшими традиционными блюдами местные жители ходят в проверенные духаны и семейные хинкальные.</p><ul><li><strong>Хинкали калакури</strong> — классика с говядиной, свининой и свежей зеленью. Едят их строго руками, держась за хвостик.</li><li><strong>Хачапури по-аджарски</strong> — лодочка с тягучим сулугуни, желтком и кусочком сливочного масла. Отламывайте хрустящий край и макайте в центр.</li><li><strong>Оджахури и пхали</strong> — жареная свинина с картофелем на кеци и закуски из шпината и свёклы с грецким орехом.</li></ul>"
    },
    "10": {
      title: "Безвизовые страны для россиян в 2026 году: куда улететь спонтанно",
      meta: "18 мая • Время чтения: 6 минут • Виза и документы",
      img: "img/пхукет.jpg",
      html: "<p>Если отпуск наступил внезапно, а свободных страниц или времени на визу нет — выбирайте направления со свободным въездом по загранпаспорту.</p><ul><li><strong>Ближнее зарубежье:</strong> Грузия, Армения, Узбекистан и Казахстан (в Армению и Казахстан можно въехать даже по внутреннему паспорту РФ).</li><li><strong>Пляжные направления:</strong> Турция (до 60 дней), Египет (штамп в аэропорту), ОАЭ (до 90 дней), Таиланд (до 60 дней) и Вьетнам (до 45 дней).</li><li><strong>Острова:</strong> Мальдивы и Сейшелы ставят бесплатный штамп по прилёте при наличии обратного билета и брони отеля.</li></ul>"
    },
    "11": {
      title: "Отдых с детьми в Турции: как выбрать отель с пологим входом в море",
      meta: "20 мая • Время чтения: 5 минут • С детьми",
      img: "img/анталия.jpg", html: "Побережье Турции очень разное: от крупной гальки в Кемере до широких золотых песчаных пляжей. Для отдыха с малышами лучше всего подходят три региона.Сиде: эталонный мелкий песок, плавный заход в воду без резких обрывов и спокойное море.Белек: широкие песчаные пляжи, сосновые рощи на территории отелей и развитая детская инфраструктура с аквапарками.Лара (Анталия): всего 15–20 минут трансфера от аэропорта — дети не устанут в дороге после перелёта."
},
"12": {
title: "Первый раз в Италии: идеальный маршрут Рим — Флоренция — Венеция за 7 дней",
meta: "22 мая • Время чтения: 8 минут • Направления",
img: "img/рим.jpg",
html: "Классический треугольник Италии легко проехать на скоростных поездах Frecciarossa или Italo — переезды между городами занимают всего от 1,5 до 2 часов.Дни 1–3. Рим: Колизей, Римский форум, фонтан Треви, Пантеон и прогулка по вечернему району Трастевере.Дни 4–5. Флоренция: собор Санта-Мария-дель-Фьоре, мост Понте-Веккьо, галерея Уффици и закат на площади Микеланджело.Дни 6–7. Венеция: площадь Сан-Марко, мост Риальто, прогулка на вапоретто по Гранд-каналу и разноцветный остров Бурано."
}
};
function updateArticlesView(category) {
articleCards.forEach((card, index) => {
if (category === "all") {
card.hidden = !isExpanded && index >= 8;
} else {
card.hidden = card.dataset.category !== category;
}
});
tagButtons.forEach((btn) => {
btn.classList.toggle("is-active", btn.dataset.tag === category);
});
if (loadMoreArticlesBtn) {
loadMoreArticlesBtn.parentElement.hidden = category !== "all" || isExpanded;
}
}
tagButtons.forEach((btn) => {
btn.addEventListener("click", () => {
updateArticlesView(btn.dataset.tag || "all");
});
});
if (loadMoreArticlesBtn) {
loadMoreArticlesBtn.addEventListener("click", () => {
isExpanded = true;
updateArticlesView("all");
});
}
if (resetTagsBtn) {
resetTagsBtn.addEventListener("click", () => {
isExpanded = false;
updateArticlesView("all");
});
}
const articleModal = document.getElementById("article-modal");
const closeArticleBtn = document.getElementById("close-article-btn");
const modalTitle = document.getElementById("article-modal-title");
const modalMeta = document.getElementById("article-modal-meta");
const modalImg = document.getElementById("article-modal-img");
const modalContent = document.getElementById("article-modal-content");
let lastArticleTrigger = null;
function openArticleModal(articleId, triggerEl) {
const data = articlesData[articleId];
if (!data || !articleModal) return;
lastArticleTrigger = triggerEl || null;
modalTitle.textContent = data.title;
modalMeta.textContent = data.meta;
modalImg.src = data.img;
modalImg.alt = data.title;
modalContent.innerHTML = data.html;
articleModal.hidden = false;
articleModal.querySelector(".modal__dialog").scrollTop = 0;
if (closeArticleBtn) closeArticleBtn.focus();
}
function closeArticleModal() {
if (!articleModal) return;
articleModal.hidden = true;
if (lastArticleTrigger) {
lastArticleTrigger.focus();
lastArticleTrigger = null;
}
}
articleCards.forEach((card) => {
const link = card.querySelector(".article-link");
if (link) {
link.addEventListener("click", (event) => {
event.preventDefault();
openArticleModal(card.dataset.articleId, link);
});
}
});
if (closeArticleBtn) {
closeArticleBtn.addEventListener("click", closeArticleModal);
}
if (articleModal) {
articleModal.addEventListener("click", (event) => {
if (event.target.hasAttribute("data-close-article")) {
closeArticleModal();
}
});
document.addEventListener("keydown", (event) => {
if (event.key === "Escape" && !articleModal.hidden) {
closeArticleModal();
}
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

// Интерактивный тест по подбору тура
const openQuizBtn = document.getElementById("open-quiz-btn");
const quizModal = document.getElementById("quiz-modal");

if (openQuizBtn && quizModal) {
  const closeQuizBtn = document.getElementById("close-quiz-btn");
  const quizBody = document.getElementById("quiz-body");

  const quizQuestions = [
    {
      question: "1. Какой бюджет на человека вы рассматриваете?",
      options: [
        { text: "Бюджетный вариант — до 40 000 ₽", tag: "budget" },
        { text: "Оптимальный — от 40 000 до 80 000 ₽", tag: "medium" },
        { text: "Премиум и дальние страны — от 80 000 ₽", tag: "high" }
      ]
    },
    {
      question: "2. Какой формат отдыха вам ближе?",
      options: [
        { text: "Море, пляж и расслабление", tag: "beach" },
        { text: "Экскурсии, архитектура и гастрономия", tag: "excursion" }
      ]
    },
    {
      question: "3. Готовы ли вы оформлять визу?",
      options: [
        { text: "Нет, хочу поехать без визы", tag: "novisa" },
        { text: "Да, готов(а) оформить шенген или электронную визу", tag: "visa" }
      ]
    },
    {
      question: "4. Сколько времени готовы провести в перелёте?",
      options: [
        { text: "До 4 часов — хочется добраться быстрее", tag: "short" },
        { text: "5 часов и дольше — ради экзотики или Европы", tag: "long" }
      ]
    },
    {
      question: "5. С кем вы планируете поездку?",
      options: [
        { text: "Вдвоём или в одиночку", tag: "couple" },
        { text: "С семьёй или компанией друзей", tag: "family" }
      ]
    }
  ];

  const quizTours = [
    {
      title: "Россия (Сочи)",
      price: "от 22 000 ₽",
      desc: "Быстрый перелёт без виз и загранпаспорта: море, горы и развитая инфраструктура.",
      link: "tour-russia.html",
      tags: ["budget", "beach", "novisa", "short", "family"]
    },
    {
      title: "Грузия (Тбилиси)",
      price: "от 38 000 ₽",
      desc: "Атмосферные улочки, горные пейзажи, знаменитая кухня и гостеприимство без визы.",
      link: "tour-georgia.html",
      tags: ["budget", "excursion", "novisa", "short", "couple"]
    },
    {
      title: "Турция (Анталия)",
      price: "от 45 000 ₽",
      desc: "Идеальный пляжный отдых по системе «всё включено» всего в 3 часах полёта.",
      link: "tour.html",
      tags: ["medium", "beach", "novisa", "short", "family"]
    },
    {
      title: "ОАЭ (Дубай)",
      price: "от 78 000 ₽",
      desc: "Восточная роскошь, тёплый залив, небоскрёбы и шопинг мирового уровня.",
      link: "tour-uae.html",
      tags: ["medium", "beach", "novisa", "long", "couple"]
    },
    {
      title: "Италия (Рим)",
      price: "от 85 000 ₽",
      desc: "Насыщенная экскурсионная программа: Колизей, Ватикан и лучшая итальянская кухня.",
      link: "tour-italy.html",
      tags: ["high", "excursion", "visa", "short", "couple"]
    },
    {
      title: "Таиланд (Пхукет)",
      price: "от 92 000 ₽",
      desc: "Тропические пляжи, острова, экзотические фрукты и отдых без визы до 60 дней.",
      link: "tour-thailand.html",
      tags: ["high", "beach", "novisa", "long", "couple"]
    },
    {
      title: "Мальдивы (Мале)",
      price: "от 180 000 ₽",
      desc: "Уединённые виллы у океана, белоснежный песок и полный релакс вдали от суеты.",
      link: "tour-maldives.html",
      tags: ["high", "beach", "novisa", "long", "couple"]
    }
  ];

  let currentStep = 0;
  let userAnswers = [];

  function renderQuestion() {
    const q = quizQuestions[currentStep];
    quizBody.innerHTML = `
      <p class="quiz-progress">Вопрос ${currentStep + 1} из ${quizQuestions.length}</p>
      <p class="quiz-question">${q.question}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt) =>
              `<button type="button" class="quiz-option-btn" data-tag="${opt.tag}">${opt.text}</button>`
          )
          .join("")}
      </div>
    `;

    quizBody.querySelectorAll(".quiz-option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        userAnswers.push(btn.dataset.tag);
        currentStep += 1;
        if (currentStep < quizQuestions.length) {
          renderQuestion();
        } else {
          renderResult();
        }
      });
    });
  }

  function renderResult() {
    let bestTour = quizTours[0];
    let bestScore = -1;

    quizTours.forEach((tour) => {
      let score = tour.tags.filter((tag) => userAnswers.includes(tag)).length;
      // Приоритет по бюджету и визе, чтобы результат был точнее
      if (userAnswers.includes("budget") && tour.tags.includes("budget")) score += 2;
      if (userAnswers.includes("novisa") && tour.tags.includes("novisa")) score += 2;
      if (score > bestScore) {
        bestScore = score;
        bestTour = tour;
      }
    });

    quizBody.innerHTML = `
      <p class="quiz-progress">Готово! Мы подобрали направление:</p>
      <div class="quiz-result">
        <h3 class="quiz-result__title">${bestTour.title}</h3>
        <p class="quiz-result__price">${bestTour.price}</p>
        <p class="quiz-result__desc">${bestTour.desc}</p>
      </div>
      <div class="modal__actions">
        <a href="${bestTour.link}" class="btn btn--accent">Смотреть тур</a>
        <button type="button" id="restart-quiz-btn" class="btn btn--ghost">Пройти заново</button>
      </div>
    `;

    document.getElementById("restart-quiz-btn").addEventListener("click", startQuiz);
  }

  function startQuiz() {
    currentStep = 0;
    userAnswers = [];
    renderQuestion();
  }

  function openQuizModal() {
    startQuiz();
    quizModal.hidden = false;
    if (closeQuizBtn) closeQuizBtn.focus();
  }

  function closeQuizModal() {
    quizModal.hidden = true;
    openQuizBtn.focus();
  }

  openQuizBtn.addEventListener("click", openQuizModal);
  if (closeQuizBtn) closeQuizBtn.addEventListener("click", closeQuizModal);

  quizModal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-quiz")) {
      closeQuizModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !quizModal.hidden) {
      closeQuizModal();
    }
  });
}
