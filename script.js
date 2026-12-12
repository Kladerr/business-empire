
let money = 0;
let clickPower = 1;
let income = 0;
let myBusinesses = [];
let playerLevel = 1;
let currentJob = null;

const jobs = [
    { name: "Курьер", level: 1, salary: 80 },
    { name: "Продавец", level: 3, salary: 150 },
    { name: "Официант", level: 5, salary: 250 },
    { name: "Менеджер", level: 8, salary: 500 },
    { name: "Бухгалтер", level: 12, salary: 900 },
    { name: "Директор магазина", level: 16, salary: 1800 },
    { name: "Банкир", level: 22, salary: 4000 },
    { name: "Инвестор", level: 30, salary: 10000 },
    { name: "Генеральный директор", level: 40, salary: 25000 },
    { name: "Миллиардер", level: 50, salary: 100000 }
];

let gameDay = 1;
let dayDuration = 30 * 60;
let dayStartTime = Date.now();

const gameDayElement = document.getElementById("gameDay");
const gameTimerElement = document.getElementById("gameTimer");
function getLevelPrice() {
    if (playerLevel >= 50) return null;
    if (playerLevel <= 5) return 150;
    if (playerLevel <= 13) return 500;
    if (playerLevel <= 20) return 1000;
    if (playerLevel <= 30) return 3500;
    if (playerLevel <= 40) return 8500;
    return 17000;
}

    const moneyElement = document.getElementById("money");
    const incomeElement = document.getElementById("income");
    const clickButton = document.getElementById("clickButton");
    const levelElement = document.getElementById("playerLevel");
    const levelPriceElement = document.getElementById("levelPrice");
    const levelUpButton = document.getElementById("levelUpButton");
        const jobListElement = document.getElementById("jobList");
    const currentJobElement = document.getElementById("currentJob");
   const upgrades = [
    {
        name: "Улучшенный маркетинг",
        description: "+1 доллар за клик",
        price: 1200,
        increasePrice: 250,
        buy: () => clickPower += 1
    },
    {
        name: "Профессиональный маркетинг",
        description: "+5 долларов за клик",
        price: 2500,
        buy: () => clickPower += 5
    }
];

    const businesses = [
        {
            name: "☕ Кофейня",
            description: "Небольшое заведение",
            price: 80000,
            profit: 500
        },
        {
            name: "🍔 Ресторан",
            description: "Популярный ресторан",
            price: 150000,
            profit: 3000
        },
        {
            name: "🏢 Офисная компания",
            description: "Серьёзный бизнес",
            price: 1000000,
            profit: 20000
        },
        {
            name: "🛍️ Торговый центр",
            description: "Крупный торговый комплекс",
            price: 10000000,
            profit: 200000
        },
        {
            name: "🏭 Завод",
            description: "Промышленное производство",
            price: 100000000,
            profit: 2000000
        }
    ];

    function renderJobs() {
        jobListElement.innerHTML = "";

        jobs.forEach((job) => {
            const item = document.createElement("div");
            item.className = "item";

            const locked = playerLevel < job.level;

            item.innerHTML = `
                <div>
                    <strong>${job.name}</strong>
                    <p>Требуемый уровень: ${job.level}</p>
                    <p>Зарплата: $${job.salary.toLocaleString("ru-RU")} / игровой день</p>
                </div>
                <button ${locked || currentJob ? "disabled" : ""}>
                    ${locked ? "Недоступно" : "Устроиться"}
                </button>
            `;

            item.querySelector("button").onclick = () => {
                if (!currentJob && playerLevel >= job.level) {
                    currentJob = job;
                    updateGame();
                }
            };

            jobListElement.appendChild(item);
        });

    if (currentJob) {
        const dismissalPrice =
            Math.ceil(currentJob.salary * 7 * 2 / 3) + 1000;

        currentJobElement.innerHTML = `
            <strong>Твоя работа: ${currentJob.name}</strong>
            <p>Зарплата: $${currentJob.salary.toLocaleString("ru-RU")} / день</p>
            <p>Выплата за увольнение: $${dismissalPrice.toLocaleString("ru-RU")}</p>
            <button id="quitJobButton">Уволиться</button>
        `;

        const quitButton = document.getElementById("quitJobButton");
        quitButton.disabled = money < dismissalPrice;

        quitButton.onclick = () => {
            if (money >= dismissalPrice) {
                money -= dismissalPrice;
                currentJob = null;
                updateGame();
            }
        };
    } else {
        currentJobElement.textContent = "Ты пока нигде не работаешь";
    }
}

if (currentJob) {
    const dismissalPrice = Math.ceil(currentJob.salary * 7 * 2 / 3) + 1000;

    currentJobElement.innerHTML = `
        <strong>Твоя работа: ${currentJob.name}</strong>
        <p>Зарплата: $${currentJob.salary.toLocaleString("ru-RU")} / день</p>
        <p>Выплата за увольнение: $${dismissalPrice.toLocaleString("ru-RU")}</p>
        <button id="quitJobButton">
            Уволиться
        </button>
    `;

    const quitButton = document.getElementById("quitJobButton");

    quitButton.disabled = money < dismissalPrice;

    quitButton.onclick = () => {
        if (money >= dismissalPrice) {
            money -= dismissalPrice;
            currentJob = null;
            updateGame();
        }
    };
} else {
    currentJobElement.textContent = "Ты пока нигде не работаешь";
}
function updateGame() {
        const elapsed = Math.floor((Date.now() - dayStartTime) / 1000);
          if (elapsed >= dayDuration) {
    const daysPassed = Math.floor(elapsed / dayDuration);

    if (currentJob) {
        money += currentJob.salary * daysPassed;
    }

    gameDay += daysPassed;
    dayStartTime += daysPassed * dayDuration * 1000;
}
    const remaining = Math.max(0, dayDuration - elapsed);

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    gameDayElement.textContent = `Игровой день: ${gameDay}`;
    gameTimerElement.textContent =
        `До нового дня: ${minutes}:${String(seconds).padStart(2, "0")}`;
    moneyElement.textContent = Math.floor(money).toLocaleString("ru-RU");
    incomeElement.textContent = `Доход: $${income} / сек`;

    levelElement.textContent = playerLevel;

    const price = getLevelPrice();

    if (price === null) {
        levelPriceElement.textContent = "Максимальный уровень достигнут!";
        levelUpButton.disabled = true;
    } else {
        levelPriceElement.textContent =
            `Следующий уровень: $${price.toLocaleString("ru-RU")}`;
        levelUpButton.disabled = money < price;
    }

    renderUpgrades();
    renderJobs();
    renderBusinesses();

    localStorage.setItem("empireSave", JSON.stringify({
        money,
        clickPower,
        income,
        myBusinesses,
        playerLevel,
        lastSavedTime: Date.now()
    }));
}

function renderUpgrades() {
    const list = document.getElementById("upgradeList");
    list.innerHTML = "";

    upgrades.forEach((upgrade) => {
        const item = document.createElement("div");
        item.className = "item";

        item.innerHTML = `
            <div>
                <strong>${upgrade.name}</strong>
                <p>${upgrade.description}</p>
            </div>
            <button ${money < upgrade.price ? "disabled" : ""}>
                Купить за $${upgrade.price.toLocaleString("ru-RU")}
            </button>
        `;

        item.querySelector("button").onclick = () => {
            if (money >= upgrade.price) {
                money -= upgrade.price;
                upgrade.buy();

                if (upgrade.increasePrice) {
                    upgrade.price += upgrade.increasePrice;
                } else {
                    upgrade.price = Math.floor(upgrade.price * 1.7);
                }

                updateGame();
            }
        };

        list.appendChild(item);
    });
}

function renderBusinesses() {
    const list = document.getElementById("businessList");
    list.innerHTML = "";

    businesses.forEach((business) => {
        const item = document.createElement("div");
        item.className = "item";

        item.innerHTML = `
            <div>
                <strong>${business.name}</strong>
                <p>${business.description}</p>
                <p>Начальный доход: $${business.profit} / сек</p>
            </div>
            <button ${money < business.price ? "disabled" : ""}>
                Купить за $${business.price.toLocaleString("ru-RU")}
            </button>
        `;

        item.querySelector("button").onclick = () => {
            if (money >= business.price) {
                money -= business.price;

                myBusinesses.push({
                    name: business.name,
                    level: 1,
                    profit: business.profit,
                    upgradePrice: Math.floor(business.price * 0.5)
                });

                income += business.profit;
                updateGame();
            }
        };

        list.appendChild(item);
    });

    myBusinesses.forEach((business) => {
        const item = document.createElement("div");
        item.className = "item";

        item.innerHTML = `
            <div>
                <strong>${business.name}</strong>
                <p>Уровень: ${business.level}</p>
                <p>Доход: $${business.profit.toLocaleString("ru-RU")} / сек</p>
            </div>
            <button ${money < business.upgradePrice ? "disabled" : ""}>
                Улучшить за $${business.upgradePrice.toLocaleString("ru-RU")}
            </button>
        `;

        item.querySelector("button").onclick = () => {
            if (money >= business.upgradePrice) {
                money -= business.upgradePrice;

                const oldProfit = business.profit;

                business.level++;
                business.profit = Math.floor(business.profit * 1.5);
                business.upgradePrice = Math.floor(business.upgradePrice * 2);

                income += business.profit - oldProfit;
                updateGame();
            }
        };

        list.appendChild(item);
    });
}

if (clickButton) {
    clickButton.addEventListener("click", () => {
        money += clickPower;
        updateGame();
    });
}

if (levelUpButton) {
    levelUpButton.addEventListener("click", () => {
        const price = getLevelPrice();

        if (price !== null && money >= price) {
            money -= price;
            playerLevel++;
            updateGame();
        }
    });
}

const savedGame = localStorage.getItem("empireSave");

if (savedGame) {
    const save = JSON.parse(savedGame);

    money = save.money ?? 0;
    clickPower = save.clickPower ?? 1;
    income = save.income ?? 0;
    myBusinesses = save.myBusinesses ?? [];
    console.log("МОИ ПРЕДПРИЯТИЯ:", save.myBusinesses);
    playerLevel = save.playerLevel ?? 1;

    const offlineSeconds = Math.floor(
        (Date.now() - (save.lastSavedTime ?? Date.now())) / 1000
    );

    const offlineEarnings = offlineSeconds * income;
    money += offlineEarnings;

    if (offlineEarnings > 0) {
        alert(
            `Пока тебя не было, твоя империя заработала $${Math.floor(offlineEarnings).toLocaleString("ru-RU")}!`
        );
    }
}

setInterval(() => {
    money += income;
    updateGame();
}, 1000);