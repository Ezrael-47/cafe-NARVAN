"use strict";

const categories = [
  {
    name: "اسپرسو و قهوه گرم",
    items: [
      "اسپرسو کلاسیک", "اسپرسو دبل", "ریسترتو", "لانگو", "آمریکانو",
      "آمریکانو دوبل", "ماکیاتو", "ماکیاتو دوبل", "کورتادو", "فلت‌وایت",
      "کاپوچینو", "کاپوچینو دارچینی", "لاته کلاسیک", "لاته وانیلی",
      "لاته کاراملی", "موکا تلخ", "موکا فندقی", "آفوگاتو", "قهوه ترک"
    ]
  },
  {
    name: "قهوه دمی",
    items: [
      "V60 اتیوپی", "V60 کلمبیا", "V60 کنیا", "V60 برزیل", "V60 گواتمالا",
      "کمکس اتیوپی", "کمکس کلمبیا", "کمکس برزیل", "فرنچ‌پرس کلاسیک",
      "فرنچ‌پرس دارچینی", "قهوه دمی روز", "قهوه دمی ملایم",
      "قهوه دمی میوه‌ای", "قهوه دمی شکلاتی", "قهوه دمی گلی",
      "قهوه دمی آجیلی", "قهوه دمی تک‌خاستگاه", "قهوه دمی سرد",
      "قهوه دمی با شیر"
    ]
  },
  {
    name: "چای و دمنوش",
    items: [
      "چای سیاه ایرانی", "چای ارل‌گری", "چای صبحانه", "چای سبز ساده",
      "چای سبز یاس", "چای سفید", "چای ماسالا", "چای دارچین",
      "چای زنجبیل", "چای لیمو", "دمنوش بابونه", "دمنوش به‌لیمو",
      "دمنوش نعناع", "دمنوش گل‌گاوزبان", "دمنوش بهارنارنج",
      "دمنوش گل‌محمدی", "دمنوش آویشن", "چای ترش", "چای زعفران"
    ]
  },
  {
    name: "قهوه‌های خنک",
    items: [
      "آیس آمریکانو", "آیس لاته", "آیس لاته وانیلی", "آیس لاته کاراملی",
      "آیس موکا", "آیس موکا فندقی", "کولد برو کلاسیک", "کولد برو پرتقالی",
      "کولد برو وانیلی", "اسپرسو تونیک", "اسپرسو تونیک لیمو",
      "فراپه قهوه", "فراپه کارامل", "فراپه موکا", "آیس کاپوچینو",
      "آیس ماکیاتو", "قهوه سرد شکلاتی", "قهوه سرد دارچینی",
      "لاته سرد نارگیل"
    ]
  },
  {
    name: "نوشیدنی‌های خنک",
    items: [
      "لیموناد کلاسیک", "لیموناد نعناع", "موهیتو لیمویی", "موهیتو توت‌فرنگی",
      "آیس‌تی لیمو", "آیس‌تی هلو", "آیس‌تی انار", "شربت به‌لیمو",
      "شربت زعفران", "شربت سکنجبین", "آب پرتقال تازه", "آب سیب تازه",
      "آب هویج تازه", "آب انار", "اسموتی توت‌فرنگی", "اسموتی انبه",
      "اسموتی موز و توت", "اسموتی سبز", "شیک شکلات"
    ]
  },
  {
    name: "کیک و شیرینی",
    items: [
      "کیک شکلاتی", "کیک هویج", "کیک ردولوت", "چیزکیک کلاسیک",
      "چیزکیک شکلاتی", "چیزکیک لیمو", "براونی شکلاتی", "کوکی شکلاتی",
      "کوکی جو دوسر", "کوکی کره‌ای", "مافین بلوبری", "مافین شکلاتی",
      "نان موزی", "کیک لیمویی", "کیک وانیلی", "کیک گردویی",
      "تارت سیب", "تارت میوه‌ای", "کروسان کره‌ای"
    ]
  },
  {
    name: "صبحانه",
    items: [
      "املت گوجه", "املت قارچ", "نیمرو ساده", "نیمرو با پنیر",
      "تخم‌مرغ آب‌پز و نان", "پنکیک ساده", "پنکیک موز", "پنکیک شکلاتی",
      "وافل کلاسیک", "وافل میوه‌ای", "گرانولا و ماست", "اوتمیل دارچینی",
      "اوتمیل میوه‌ای", "نان و پنیر و گردو", "تست آووکادو",
      "تست پنیر و سبزی", "صبحانه انگلیسی نمونه", "فرنچ‌تست",
      "کروسان و مربا"
    ]
  },
  {
    name: "ساندویچ و خوراک سبک",
    items: [
      "ساندویچ پنیر و سبزی", "ساندویچ مرغ گریل", "ساندویچ مرغ و پنیر",
      "ساندویچ بوقلمون", "ساندویچ تخم‌مرغ", "ساندویچ تن ماهی",
      "تست قارچ و پنیر", "تست گوجه و پنیر", "تست ژامبون", "پنینی مرغ",
      "پنینی سبزیجات", "پنینی پنیر", "سالاد سزار نمونه",
      "سالاد فصل نمونه", "سالاد یونانی نمونه", "سوپ روز نمونه",
      "سیب‌زمینی تنوری", "نان سیر و پنیر", "رپ سبزیجات"
    ]
  },
  {
    name: "دسر",
    items: [
      "تیرامیسو", "پاناکوتا وانیلی", "پاناکوتا توت‌فرنگی", "کرم کارامل",
      "پودینگ شکلات", "پودینگ چیا", "دسر لیمویی", "دسر خرما و گردو",
      "موس شکلات", "موس قهوه", "کاپ دسر وانیلی", "کاپ دسر میوه‌ای",
      "شیر برنج دارچینی", "فرنی زعفرانی", "کاپ چیزکیک",
      "دسر بیسکویتی", "ترافل شکلاتی", "توپک خرما", "بستنی وانیلی"
    ]
  },
  {
    name: "نوشیدنی‌های ویژه",
    items: [
      "شیر عسل دارچین", "شیر زعفران", "شیر وانیل گرم", "شیر شکلات گرم",
      "هات‌چاکلت کلاسیک", "هات‌چاکلت فندقی", "هات‌چاکلت دارچینی",
      "وایت‌چاکلت گرم", "وایت‌چاکلت سرد", "ماچا لاته گرم",
      "ماچا لاته سرد", "چای لاته", "شیر بادام گرم", "شیر نارگیل گرم",
      "نوشیدنی خرنوب", "نوشیدنی عسل و لیمو", "نوشیدنی زنجبیل و عسل",
      "شیک وانیل", "شیک توت‌فرنگی"
    ]
  }
];

const menuItems = categories.flatMap((category, categoryIndex) =>
  category.items.map((name, itemIndex) => ({
    name,
    category: category.name,
    number: categoryIndex * 19 + itemIndex + 1,
    price: 145000 + categoryIndex * 12000 + itemIndex * 3500
  }))
);

const categoryFilters = document.querySelector("#category-filters");
const menuGrid = document.querySelector("#menu-grid");
const searchInput = document.querySelector("#search-input");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

let selectedCategory = "همه";

const formatPrice = (price) =>
  `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;

function createCategoryButtons() {
  const allButton = createCategoryButton("همه", menuItems.length);
  categoryFilters.append(allButton);

  categories.forEach((category) => {
    const count = category.items.length;
    categoryFilters.append(createCategoryButton(category.name, count));
  });
}

function createCategoryButton(name, count) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "category-button";
  button.textContent = `${name} (${new Intl.NumberFormat("fa-IR").format(count)})`;
  button.setAttribute("aria-pressed", name === selectedCategory ? "true" : "false");

  button.addEventListener("click", () => {
    selectedCategory = name;
    categoryFilters.querySelectorAll(".category-button").forEach((categoryButton) => {
      categoryButton.setAttribute(
        "aria-pressed",
        categoryButton === button ? "true" : "false"
      );
    });
    renderMenu();
  });

  return button;
}

function createMenuCard(item) {
  const card = document.createElement("article");
  card.className = "menu-card";

  const topLine = document.createElement("div");
  topLine.className = "card-topline";

  const title = document.createElement("h3");
  title.textContent = item.name;

  const number = document.createElement("span");
  number.className = "card-number";
  number.textContent = String(item.number).padStart(3, "0");

  topLine.append(title, number);

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";

  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = item.category;

  const price = document.createElement("span");
  price.className = "card-price";
  price.textContent = formatPrice(item.price);

  bottom.append(category, price);
  card.append(topLine, bottom);

  return card;
}

function renderMenu() {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase("fa");
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      selectedCategory === "همه" || item.category === selectedCategory;
    const searchableText = `${item.name} ${item.category}`.toLocaleLowerCase("fa");
    return matchesCategory && searchableText.includes(searchTerm);
  });

  menuGrid.replaceChildren(...filteredItems.map(createMenuCard));
  resultCount.textContent =
    `${new Intl.NumberFormat("fa-IR").format(filteredItems.length)} آیتم نمایش داده می‌شود.`;
  emptyState.hidden = filteredItems.length !== 0;
}

createCategoryButtons();
renderMenu();
