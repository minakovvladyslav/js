"use strict";
window.addEventListener(`load`, () => {
    document.addEventListener(`click`, (e) => {
        var _a;
        const targetElement = e.target;
        if (targetElement.closest(`#button1`)) {
            const objOfCompany = [
                {
                    CompanyTitle: `FaceBook`,
                    OwnerOfCompany: `Mark Zuckerberg`,
                    Investors: [
                        {
                            LastNameOfInvestor: `Chemis`,
                            NameOfInvestor: `Taras`,
                            SumOfInvestments: 10000,
                        },
                        {
                            LastNameOfInvestor: `Valakh`,
                            NameOfInvestor: `Inna`,
                            SumOfInvestments: 5000,
                        },
                        {
                            LastNameOfInvestor: `Kripak`,
                            NameOfInvestor: `Lida`,
                            SumOfInvestments: 115000,
                        },
                    ],
                    YearOfManufacture: 2006,
                    PriceOfSite: 10000000,
                },
                {
                    CompanyTitle: `Apple`,
                    OwnerOfCompany: `Steve Jobs`,
                    Investors: [
                        {
                            LastNameOfInvestor: `Kulik`,
                            NameOfInvestor: `Igor`,
                            SumOfInvestments: 1000,
                        },
                        {
                            LastNameOfInvestor: `Kostenko`,
                            NameOfInvestor: `Ira`,
                            SumOfInvestments: 4000,
                        },
                        {
                            LastNameOfInvestor: `Reznik`,
                            NameOfInvestor: `Lev`,
                            SumOfInvestments: 5000,
                        },
                    ],
                    YearOfManufacture: 1998,
                    PriceOfSite: 20000,
                },
                {
                    CompanyTitle: `LG`,
                    OwnerOfCompany: `Koo Kwang-mo`,
                    Investors: [
                        {
                            LastNameOfInvestor: `Diskina`,
                            NameOfInvestor: `Yana`,
                            SumOfInvestments: 300000,
                        },
                        {
                            LastNameOfInvestor: `Kosenko`,
                            NameOfInvestor: `Anatolii`,
                            SumOfInvestments: 4300,
                        },
                        {
                            LastNameOfInvestor: `Rusin`,
                            NameOfInvestor: `Kristina`,
                            SumOfInvestments: 10000,
                        },
                    ],
                    YearOfManufacture: 1997,
                    PriceOfSite: 35000,
                },
            ];
            //1) загальну вартість усіх сайтів
            function findSumOfAllSites(arr) {
                const sumOfAllSites = arr.reduce((sumOfCompanies, company) => sumOfCompanies + company.PriceOfSite, 0);
                document.write(`1)загальнa вартість усіх сайтів:${sumOfAllSites}<br>`);
            }
            findSumOfAllSites(objOfCompany);
            //2) кількість сайтів, що було зроблено між 2000 та 2009 рр.
            function findSiteOfThisCentury(arr) {
                //змінна на кількість сайтів
                let citesOfThisCentury = 0;
                //Цикл на перегляд сайтів
                for (let company of arr) {
                    if (company.YearOfManufacture > 2000 &&
                        company.YearOfManufacture < 2009)
                        //Збільшуємо змінну на 1
                        citesOfThisCentury += 1;
                }
                document.write(`2) кількість сайтів, що було зроблено між 2000 та 2009 рр:${citesOfThisCentury}<br>`);
            }
            findSiteOfThisCentury(objOfCompany);
            //3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000
            function findCompaniesWithBigSumOfInvestments(arr, sumOfInvestments) {
                //Змінна на кількість сайтів,де сума спонсорських вкладень була більшою за 100000
                let quantityOfCompaniesWithBigSumOfInvestments = 0;
                //знаходження загальної суми інвестицій за допомогою циклу та reduce
                for (let company of arr) {
                    const investments = company.Investors.reduce((globalSum, investor) => globalSum + investor.SumOfInvestments, 0);
                    //Якщо інвестиції більші за 100000,то змінну на кількість сайтів збільшуємо на 1
                    if (investments > sumOfInvestments)
                        quantityOfCompaniesWithBigSumOfInvestments += 1;
                }
                document.write(`3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000 : ${quantityOfCompaniesWithBigSumOfInvestments}<br>`);
            }
            findCompaniesWithBigSumOfInvestments(objOfCompany, 100000);
            //4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
            document.write(`4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив:<br>`);
            function addToMassiveAllInvestors(arr) {
                const arrOfAllInvestors = [];
                //Цикл на перегляд масиву об'єктів
                for (let business of arr) {
                    //У об'єкті шукаємо інвестора
                    for (let investor of business.Investors) {
                        //Додаємо строку з прізвища та ім'я до масиву інвесторів
                        const nameAndLastNameOfInvestor = `${investor.NameOfInvestor}-${investor.LastNameOfInvestor}`;
                        arrOfAllInvestors.push(nameAndLastNameOfInvestor);
                    }
                }
                document.write(`[${arrOfAllInvestors}]<br>`);
            }
            addToMassiveAllInvestors(objOfCompany);
            //5) знайти рік, коли прибуток був найбільшим
            function findTheMostProfitableYear(arr) {
                //Змінна на знаходження максимального прибутку за рік
                let profitOfYear = 0;
                //рік максимального прибутку
                let theMostProfitableYear = 0;
                //Цикл на перебір компаній
                for (let business of arr) {
                    //Сума всіх інвестицій,всіх інвесторів у одній компанії
                    let sumOfinvestorInvestments = 0;
                    //Цикл на знаходження сум інвестицій у компанії
                    for (let investor of business.Investors) {
                        sumOfinvestorInvestments += investor.SumOfInvestments;
                    }
                    //Також до суми інвесторів додаємо ціну сайту,тому що це також прибуток
                    sumOfinvestorInvestments += business.PriceOfSite;
                    //Якщо прибуток розглядаємого бізнесу є більша ніш у минулого,то призначаємо цей прибуток знінній на прибуток та змінній на найприбутковіший рік,рік цього бізнесу
                    if (profitOfYear < sumOfinvestorInvestments) {
                        profitOfYear = sumOfinvestorInvestments;
                        theMostProfitableYear = business.YearOfManufacture;
                    }
                }
                //Виводимо найприбутковіший рік
                document.write(`5)рік, коли прибуток був найбільшим: ${theMostProfitableYear}<br>`);
            }
            findTheMostProfitableYear(objOfCompany);
            //6) упорядкувати список за спаданням прибутку
            function setFiteredListByProfit(arr) {
                //В цей масив будемо добавляти суми інвесторів
                const investmentMoney = [];
                //Копіюємо масив об'єктів щоб не мутувати батьківський масив
                let newArr = JSON.parse(JSON.stringify(arr));
                //Переглядаємо об'єкти в масиві
                for (let business of arr) {
                    //Сума всіх інвестицій,всіх інвесторів у одній компанії
                    let sumOfinvestorInvestments = 0;
                    //Цикл на знаходження сум інвестицій у компанії
                    for (let investor of business.Investors) {
                        sumOfinvestorInvestments += investor.SumOfInvestments;
                    }
                    //суму інвестицій пушимо до масиву сум інвестицій
                    investmentMoney.push(sumOfinvestorInvestments);
                }
                //Створюємо мортування бульбашкою
                let checkStatus;
                do {
                    checkStatus = false;
                    for (let i = 1; i < newArr.length; i++) {
                        //в перевірку до ціни сайту додаємо також суму інвестицій та порівнюємо
                        if (newArr[i].PriceOfSite + investmentMoney[i] >
                            newArr[i - 1].PriceOfSite + investmentMoney[i - 1]) {
                            //Якщо умова спрацювала,міняємо масиви(сайти)місцями у масиві
                            checkStatus = true;
                            let spot = newArr[i - 1];
                            newArr[i - 1] = newArr[i];
                            newArr[i] = spot;
                            //Якщо умова спрацювала,міняємо суму інвестицій місцями у масиві інвестицій
                            let spotForInvest = investmentMoney[i - 1];
                            investmentMoney[i - 1] = investmentMoney[i];
                            investmentMoney[i] = spotForInvest;
                        }
                    }
                } while (checkStatus === true);
                //Цикл на те щоб просто відобразити відсортованний масив
                document.write(`6) упорядкувати список за спаданням прибутку:<br><hr>`);
                for (let bussines of newArr) {
                    for (let key in bussines) {
                        document.write(`${key}:${bussines[key]}<br>`);
                    }
                    document.write(`<hr>`);
                }
            }
            setFiteredListByProfit(objOfCompany);
            //7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000
            document.write(`7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000:<br><hr>`);
            //Просто функція для показу об'єкту з масиву
            function toShowObj(arr) {
                for (let bussines of arr) {
                    for (let key in bussines) {
                        document.write(`${key}:${bussines[key]}<br>`);
                    }
                    document.write(`<hr>`);
                }
            }
            function getBussinesWithHighProfit(arr, profit) {
                //Масив на дорогі сайти
                const arrWithRichBusiness = [];
                //Масив на дешеві сайти
                const arrOfPoorBusiness = [];
                //Повідомлення для дешевих сайтів
                let messageForPoorSite = `Сайти у яких вартість менша за ${profit}:`;
                //Повідомлення для дорогих сайтів
                let messageForRichSite = `Сайти у яких вартість більша за ${profit}:`;
                //Якщо сайт коштує більше за вказане число то,додаємо до масиву с дорогими сайтами,якщо ні,до додаємо до дешевих
                for (let business of arr) {
                    if (business.PriceOfSite > profit) {
                        arrWithRichBusiness.push(business);
                    }
                    else {
                        arrOfPoorBusiness.push(business);
                    }
                }
                //Перевірка на те,чи є щось у масиві,якщо ні,то вивести про це повідомлення,якщо,щось є,то показуємо цей об'єкт за допомогою функції для показу об'єкту з масиву
                if (arrWithRichBusiness.length < 1) {
                    document.write(`${messageForRichSite}- немає!<br>`);
                }
                else {
                    document.write(`${messageForRichSite}<br>`);
                    toShowObj(arrWithRichBusiness);
                }
                if (arrOfPoorBusiness.length < 1) {
                    document.write(`${messageForPoorSite} - немає!<br>`);
                }
                else {
                    document.write(`${messageForPoorSite}<br>`);
                    toShowObj(arrOfPoorBusiness);
                }
                //Передаємо ци два масива з функції,для подальшого користування
                return { arrWithRichBusiness, arrOfPoorBusiness };
            }
            getBussinesWithHighProfit(objOfCompany, 10000);
        }
        //Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.
        if (targetElement.closest(`#button2`)) {
            const userSetMonths = parseFloat((_a = prompt(`Введіть кількість місяців`)) !== null && _a !== void 0 ? _a : " ");
            //Задаємо об'єкт за типом
            const objOfTime = {
                day: 18,
                month: 12,
                year: 2026,
            };
            //Функція на знахождення дати
            function findYearInMonths(obj, months) {
                if (months < 0 || !isFinite(months)) {
                    alert(`Ввеідть коректне число місяців!`);
                    throw new Error(`User set wrong county of months`);
                }
                //Копіюємо батьуівський об'єкт
                const copyOfObj = Object.assign({}, obj);
                //Знаходимо рік
                const year = Math.floor((months - 1 + obj.month) / 12) + obj.year;
                //Знаходимо місяць
                const month = Math.floor((months - 1 + obj.month) % 12) + 1;
                //Присвоюсємо ою'єкту нові дані
                copyOfObj.year = year;
                copyOfObj.month = month;
                //Виводимо об'єкт для перегляду
                for (let key in copyOfObj) {
                    document.write(`${key}:${copyOfObj[key]}<br>`);
                }
            }
            findYearInMonths(objOfTime, userSetMonths);
        }
        if (targetElement.closest(`#button3`)) {
            let dataList = [
                {
                    id: 344277463,
                    old_price: 1395,
                    old_usd_price: "37.70",
                    price: 1099,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "29.70",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 363766641,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 90,
                    min_month_price: 0,
                    sell_status: "unavailable",
                    status: "active",
                    usd_price: "2.43",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 339273715,
                    old_price: 38,
                    old_usd_price: "1.03",
                    price: 25,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "0.68",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 330746665,
                    old_price: 3087,
                    old_usd_price: "83.43",
                    price: 2548,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "68.86",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 344972806,
                    old_price: 699,
                    old_usd_price: "18.89",
                    price: 549,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "14.84",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 318302299,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 8500,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "229.73",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 361430565,
                    old_price: 3500,
                    old_usd_price: "94.59",
                    price: 1999,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "54.03",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 14429030,
                    old_price: 3339,
                    old_usd_price: "90.24",
                    price: 2999,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "81.05",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 56340912,
                    old_price: 2094,
                    old_usd_price: "56.59",
                    price: 1776,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "48.00",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 315292225,
                    old_price: 1799,
                    old_usd_price: "48.62",
                    price: 1499,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "40.51",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 28437961,
                    old_price: 42999,
                    old_usd_price: "1162.14",
                    price: 33999,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "918.89",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 339896833,
                    old_price: 6399,
                    old_usd_price: "172.95",
                    price: 5899,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "159.43",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 364354149,
                    old_price: 1600,
                    old_usd_price: "43.24",
                    price: 1500,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "40.54",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: {
                        id: 106,
                        discount_price: 1300,
                        title: "ціна по промокоду діє з 22.03 по 28.03",
                        price_show_in_site_id: 5151,
                        show_in_details: 1,
                        show_in_catalog: 1,
                        is_description: 1,
                        description: "test",
                        promo_code: "",
                        url_for_image: "https://rozetka.com.ua/ua/promo/allgalaxies/",
                        images: "",
                        images_mobile: "",
                        hide_price: 0,
                    },
                },
                {
                    id: 363184995,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 4499,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "121.59",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 98077846,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 3113,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "84.14",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 310694668,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 3000,
                    min_month_price: 0,
                    sell_status: "unavailable",
                    status: "active",
                    usd_price: "81.08",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 362812029,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 21700,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "586.49",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 361422708,
                    old_price: 4100,
                    old_usd_price: "110.81",
                    price: 2699,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "72.95",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 318302257,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 8500,
                    min_month_price: 0,
                    sell_status: "unavailable",
                    status: "active",
                    usd_price: "229.73",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 310694498,
                    old_price: 0,
                    old_usd_price: "0.00",
                    price: 2963,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "80.08",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 363651273,
                    old_price: 5199,
                    old_usd_price: "140.51",
                    price: 4890,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "132.16",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 330747022,
                    old_price: 3087,
                    old_usd_price: "83.43",
                    price: 2606,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "70.43",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 362617635,
                    old_price: 4872,
                    old_usd_price: "131.68",
                    price: 2436,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "65.84",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
                {
                    id: 363614439,
                    old_price: 5199,
                    old_usd_price: "140.51",
                    price: 4890,
                    min_month_price: 0,
                    sell_status: "available",
                    status: "active",
                    usd_price: "132.16",
                    pl_charge_pcs: 0,
                    pl_use_instant_bonus: false,
                    pl_premium_bonus_charge_pcs: 0,
                    rests: -1,
                    min_price: 0,
                    max_price: 0,
                    has_shops: false,
                    info: null,
                    show_in_site: null,
                },
            ];
            dataList;
            //1) Загальну вартість (нові ціни - price)
            //Використовуємо функію яка поверну загальну вартість товарів за допомогою reduce
            function findGlobalSumOfActualPrise(arr) {
                const globalSum = arr.reduce((sum, item) => sum + item.price, 0);
                return globalSum;
            }
            document.write(`Завдання 1)Загальна вартість (нові ціни - price) = ${findGlobalSumOfActualPrise(dataList)}<br>`);
            //2)Знайти кількість товарів, у яких ціна зменшилась (price < old_price)
            //Функція на пошук кількості товарів які стали дишевше
            function findCountOfProductGettingExpensive(arr) {
                //Константа на кількість товарів , що подешевшали
                const countOfProductGettingCheaper = arr.reduce((quantity, item) => {
                    //Якшо ціна менша за стару ціну,то збільшуємо quantity на 1  
                    if (item.price < item.old_price)
                        ++quantity;
                    //повертаємо quantity
                    return quantity;
                }, 0);
                return countOfProductGettingCheaper;
            }
            document.write(`2 Завдання)Знайти кількість товарів, у яких ціна зменшилась= ${findCountOfProductGettingExpensive(dataList)}<br>`);
            //3) Товари, які доступні (sell_status:"available")
            //Функція на пошук доступних товарів
            function findAvailableProducts(arr) {
                //масив куди ми будемо додовати об'єти доступних товарів
                const availableProducts = [];
                //Цикл на перегляд товару(об'єктів) у масиві
                for (let products of arr) {
                    //Якщо товар доступний,то пушемо його об'єкт до маисву
                    if (products.sell_status === "available")
                        availableProducts.push(products);
                }
                document.write(`3 завдання) Кількість товарів, які доступні = ${availableProducts.length}. Їх список:<br>`);
                document.write(`<hr>`);
                //Просто цикл для показу маисву
                for (let products of availableProducts) {
                    for (let key in products) {
                        document.write(`${key} - ${products[key]}<br>`);
                    }
                    document.write(`<hr>`);
                }
            }
            findAvailableProducts(dataList);
            //4) сформувати новий список об'єктів тільки доступних  для продажу товарів, які міститимуть тільки ідентифікатор товару (id), нову ціну (price), стару ціну (old_price), та ціну у доларах (usd_price)
            function findAvailableProductsAndGiveInformationOfThem(arr) {
                document.write(`4 завдання)сформoванний новий список об'єктів тільки доступних  для продажу товарів, які міститять тільки ідентифікатор товару (id), нову ціну (price), стару ціну (old_price), та ціну у доларах (usd_price):<br>`);
                //масив куди ми будемо додовати об'єти доступних товарів
                const availableProducts = [];
                //Цикл на перегляд товару(об'єктів) у масиві
                for (let products of arr) {
                    //пустий об'єкт на доступний товар
                    let emptyObg = {};
                    //Перевірка на те,чи цей товар доступний
                    if (products.sell_status === "available") {
                        //Якщо товар доступний,то присвоюємо пустому об'єкту ключі та значення з доступного товару 
                        emptyObg.id = products.id;
                        emptyObg.price = products.price;
                        emptyObg.old_price = products.old_price;
                        emptyObg.usd_price = products.usd_price;
                        //Пушемо готовий об'єкт товару до масиву доступних товарів
                        availableProducts.push(emptyObg);
                    }
                }
                document.write(`<hr>`);
                //Просто цикл для показу маисву
                for (let products of availableProducts) {
                    for (let key in products) {
                        document.write(`${key} - ${products[key]}<br>`);
                    }
                    document.write(`<hr>`);
                }
            }
            findAvailableProductsAndGiveInformationOfThem(dataList);
        }
    });
});
