window.addEventListener(`load`, () => {
  document.addEventListener(`click`, (e: MouseEvent) => {
    const targetElement = e.target as HTMLElement;
    if (targetElement.closest(`#exercise1`)) {
      //задачі на рекурсію
      // Побудова меню сайту
      // Рекурсивно відображати багаторівневі пункти меню.
      //Описуємо тип
      type MenuItem = {
        title: string;
        link: string;
        children?: MenuItem[];
      };
      //Описуємо меню
      const obj1: MenuItem[] = [
        {
          title: `Menu`,
          link: `https:22323233233`,
        },
        {
          title: `shop`,
          link: `https:22323233233`,
          children: [
            {
              title: `item1`,
              link: `https:22323233233`,
            },
            {
              title: `item2`,
              link: `https:22323233233`,
            },
          ],
        },
      ];

      function showItems(obj: MenuItem[], space: string = ``) {
        //Проходимо по кожному пункту
        for (let item of obj) {
          //Виводимо цей пункт
          document.write(`${space}${item.title}<br>`);
          //Якщо у цього пункту є діти- використувуємо до них рекурсію
          if (item.children) showItems(item.children, space + `---`);
        }
      }

      showItems(obj1, ``);
      document.write(`<hr>`);
      // Вивід структури організації
      // Керівник → підлеглі → їхні підлеглі.
      //описуємо тип для працівника
      type Person = {
        name: string;
        position: string;
        //підлеглих може не бути
        subordinates?: Person[];
      };
      //Описуємо об'єкт компанії
      const organization: Person[] = [
        {
          name: `CEO`,
          position: `director`,
          subordinates: [
            {
              name: `Masha`,
              position: `Senior`,
              subordinates: [
                {
                  name: `Viktor`,
                  position: `Middle`,
                  subordinates: [
                    {
                      name: `Liza`,
                      position: `Junior`,
                    },
                  ],
                },
              ],
            },
            {
              name: `Ira`,
              position: `Senior`,
            },
          ],
        },
      ];
      //Функція на вивід  працівників та  підлеглих
      function showCoworkers(obj: Person[], space: string = ``) {
        //Проходимо по кожному працівнику
        for (let worker of obj) {
          //Виводимо працівника та його позіцію
          document.write(`${space}${worker.name}-${worker.position}<br>`);
          //Якщо у працівника є підлеглі,то викликаємо рекурсію
          if (worker.subordinates)
            showCoworkers(worker.subordinates, space + `---`);
        }
      }
      showCoworkers(organization, ``);
      document.write(`<hr>`);
      // Рекурсивний пошук у графі друзів
      // Знайти друга друга друга…
      //тип на друзів
      type friends = {
        id: number;
        name: string;
        friends: friends[];
      };
      //масив друзів
      const users: friends[] = [
        {
          id: 1,
          name: "Андрій",
          friends: [
            {
              id: 2,
              name: "Іван",
              friends: [
                {
                  id: 3,
                  name: "Марія",
                  friends: [{ id: 4, name: "Олег", friends: [] }],
                },
              ],
            },
            {
              id: 2,
              name: `Yura`,
              friends: [],
            },
          ],
        },
      ];

      function findLastFriend(obj: friends[], space: string) {
        //проходимо по всіх друзях
        for (let friend of obj) {
          //вивід друга
          document.write(`${space}${friend.name}<br>`);
          //перевірка на те,чи є у друга,друзі,якщо так,то рекурсія
          if (friend.friends.length > 0) {
            findLastFriend(friend.friends, space + `--`);
          }
        }
      }
      findLastFriend(users, ``);
      document.write(`<hr>`);
      // Вивід коментарів у блозі
      // Вкладені відповіді на коментарі.
      //тип на коментар
      type comment = {
        id: number;
        author: string;
        text: string;
        replies?: comment[];
      };
      //масив коментарів
      const comments: comment[] = [
        {
          id: 1,
          author: "Андрій",
          text: "Цікава стаття!",
          replies: [
            {
              id: 2,
              author: "Іван",
              text: "Так, мені теж сподобалось.",
              replies: [
                {
                  id: 3,
                  author: "Марія",
                  text: "А мені здається, що можна було б додати приклади.",
                },
              ],
            },
          ],
        },
        {
          id: 4,
          author: "Оксана",
          text: "Дякую за пояснення!",
        },
      ];
      //функція на вивід коментаря
      function showAllComments(
        obj: comment[],
        replyFor: string = ``,
        author: string = ``,
        space: string = ``,
      ) {
        //Проходимось по кожному коментарю
        for (let user of obj) {
          //виводимо коментар
          document.write(
            `${space}${replyFor}${author} user:(${user.author})${user.text}<br>`,
          );
          //Перевірка на те,чи є відповіді на коментар,якщо так то викликаємо рекурсію та передаємо додаткові данні до неї
          if (user.replies) {
            showAllComments(
              user.replies,
              `Відповідь до:`,
              user.author,
              space + `----`,
            );
          }
        }
      }
      showAllComments(comments);
    }
    if (targetElement.closest(`#exercise2`)) {
      //   	Наплічник
      // Клас із полями #weight і #items. Дозвольте додавати предмети, якщо вага не перевищує 10 кг.
      //класс на рюкзак
      class Backpack {
        //Вага
        #weight: number[] = [];
        //Речі
        #items: string[] = [];
        constructor(weigth: number[], items: string[]) {
          //Копіюємо масиви з данними
          this.Weight = [...weigth];
          this.Items = [...items];
        }
        //Сеттер на вагу
        set Weight(addWeight: number[]) {
          //Перевірка масиву ваги,чи там щось є та че того не забагато
          const sumWeightOfaddWeight: number = addWeight.reduce(
            (sumWeight, weight) => (sumWeight += weight),
          );
          if (sumWeightOfaddWeight < 0 || sumWeightOfaddWeight > 10000)
            throw new Error(
              `Вага не може бути менше 0! Або вага не може бути більшою за  10000!`,
            );
          //Якщо все в порядку ту присвоюжмо вагу
          this.#weight = addWeight;
        }
        //Геттер ваги
        get Weight() {
          return this.#weight;
        }
        //Геттер речей
        get Items() {
          return this.#items;
        }
        //сеттер речей
        set Items(names: string[]) {
          //Перевірка на те,чи не передаєтся пустий масив
          if (names.length === 0) throw new Error(`Введіть назву товарів!`);
          this.#items = names;
        }
        //Метод на те,щоб покласти щось до портфеля
        addItem(name: string, weight: number) {
          //перевірка імені,чи є якась назва
          if (name.length < 0 || name === ` `)
            throw new Error(`Введіть назву товару!`);
          //Якщо в порядку,то пушемо до масиву назв
          this.Items.push(name);
          //перевірка ваги,чи все з нею добре
          if (weight < 0 || weight > 10000 || !isFinite(weight))
            throw new Error(`щось не так з вагою!`);
          //знаходимо на скільки вже важкий на портфель
          const sumOfWeight: number = this.Weight.reduce(
            (sumWeight, weight) => (sumWeight += weight),
          );
          //Перевірка на те,чи якщо ми додамо цю річ,до портфелю,чи не буде він тяжким
          if (sumOfWeight + weight > 10000)
            throw new Error(`Немає місця в рюкзаку!`);
          //Якщо все добре,пушемо це до масиву ваги
          this.Weight.push(weight);
        }
        //забрати щось з портфеля
        takeItem(name: string) {
          //Копиюємо масив у Великому регістрі для зручному пошуку у ньому.
          const copyOfNames: string[] = this.Items.reduce(
            (items: string[], item: string) => {
              items.push(item.toUpperCase());
              return items;
            },
            [],
          );
          //Шукаємо індекс цього елемента у масиві імен
          const indexOfLookingItem = copyOfNames.indexOf(name.toUpperCase());
          //Перевірка чи є ця річ у рюкзаку
          if (indexOfLookingItem === -1)
            throw new Error(`Такого немає в рюкзаку !`);
          //Якщо вона є,то видяляємо елемент за таким індексом у масиві імен та ваги
          this.Items.splice(indexOfLookingItem, 1);
          this.Weight.splice(indexOfLookingItem, 1);
        }
        //Функція для виводу у данних
        toString() {
          return `Речі у рюкзаку(${this.Items}) - вага:${this.Weight.reduce((sumWeight, weight) => (sumWeight += weight))}<br>`;
        }
      }
      //пробуємо
      try {
        const oneBackpack = new Backpack([100, 5000], [`Ручка`, `Кавун`]);
        oneBackpack.addItem(`М'яч`, 2000);
        oneBackpack.takeItem(`Ручка`);
        document.write(`${oneBackpack}`);
      } catch (error) {
        document.write(`${error.message}`);
      }
    }
    if (targetElement.closest(`#exercise3`)) {
      //Магазин
      // Клас із полями #stock (масив з товарами (назва, кількість)) і #revenue. Дозвольте продавати товар, якщо є запас.
      //Описуємо тип для товару
      type storeItem = {
        name: string;
        quantity: number;
        price: number;
      };
      //класс магазину
      class Store {
        //Товари
        #stock: storeItem[] = [];
        //Профіт
        #revenue: number = 0;
        constructor(stock: storeItem[], revenue: number = 0) {
          this.Stock = stock;
          this.Revenue = revenue;
        }
        //сеттер для товару
        private set Stock(arr: storeItem[]) {
          //перевірка на те,чи немає від'ємної ціни або кількості
          arr.forEach((item) => {
            if (item.quantity < 0 || item.price < 0)
              throw new Error(
                `Передевіться встановленну вами ціну та кількість!`,
              );
          });
          this.#stock = arr;
        }
        //геттер товару
        get Stock() {
          return this.#stock;
        }
        //сеттер прибутку
        private set Revenue(profit: number) {
          //перевірка на те, чи встановленний профіт користувачем більше 0
          if (profit < 0) throw new Error(`Помилка!Щось не так!`);
          this.#revenue = profit;
        }
        //геттрер профіту
        get Revenue() {
          return this.#revenue;
        }
        //Функія на показ
        toString() {
          //Перебераємо продукти,щоб вивести назву та кількість
          const items = this.Stock.reduce(
            (items: string[], oneItem: storeItem) => {
              items.push(` ${oneItem.name} - кількість: ${oneItem.quantity} `);
              return items;
            },
            [],
          );
          return `${items}<br> - Профіт:${this.Revenue}`;
        }
        //Функція на продаж
        soldItem(name: string, quantity: number) {
          //перевірка на те,чи не хоче користувач купити менше за 0
          if (quantity < 1) throw new Error(`Неможна купити менше за 0`);
          //цикл на те,щоб пройтись по всім товарам
          for (
            let lookingItem = 0;
            lookingItem < this.Stock.length;
            lookingItem++
          ) {
            //шукаємо ім'я товару,в масиві
            if (
              this.Stock[lookingItem].name.toUpperCase() === name.toUpperCase()
            ) {
              //якщо знайли,то перевіряємо,чи лишеться щось, після покупки користувача
              if (this.Stock[lookingItem].quantity - quantity < 1)
                throw new Error(
                  `Нажаль,неможемо вам це продати у такій кількості.Доступно : ${this.Stock[lookingItem].quantity - 1} `,
                );
              //якщо все в порядку,то віднімаємося кількість від кількості товару, та збільшуємо профіт
              this.Stock[lookingItem].quantity -= quantity;
              this.Revenue += quantity * this.Stock[lookingItem].price;
            }
          }
        }
      }
      //константа на магазин
      const items: storeItem[] = [
        {
          name: `Milk`,
          quantity: 10,
          price: 15,
        },
        {
          name: `Onion`,
          quantity: 10,
          price: 5,
        },
      ];
      //перевірка
      try {
        const ourStore = new Store(items);
        ourStore.soldItem(`Milk`, 1);
        ourStore.soldItem(`Milk`, 4);
        ourStore.soldItem(`Milk`, 4);
        ourStore.soldItem(`onion`, 1);
        document.write(`${ourStore}`);
      } catch (error) {
        document.write(`${error.message}`);
      }
    }
    if (targetElement.closest(`#exercise4`)) {
      //   	Піцерія
      // Клас із полями #ingredients і #orders. Замовлення можливі, якщо є інгредієнти.
      //Описуємо тип об'єкту інгредіентів
      interface igridients {
        soil: number;
        totmato: number;
        tough: number;
        salam: number;
      }
      //Описуємо клас на піцерію
      class pizzeria {
        //ігредіенти
        #igridients: igridients = {
          soil: 0,
          totmato: 0,
          tough: 0,
          salam: 0,
        };
        //замовлення
        #orders: number = 0;
        constructor(igridients: igridients, orders: number) {
          this.Orders = orders;
          this.Igridients = igridients;
        }
        //сеттер заказів
        private set Orders(num: number) {
          if (num < 1) throw new Error(`Не можна замовити менше 1!`);
          this.#orders = num;
        }
        //геттер заказів
        get Orders() {
          return this.#orders;
        }
        //геттер інгредіентів
        get Igridients() {
          return this.#igridients;
        }
        //сеттер інгредіентів
        private set Igridients(obj: igridients) {
          //проходимося по кожному інгредіенту
          for (let key in obj) {
            //перевірка на ти,чи вистатчає нам інгредіентів на цю кількість замовлень,та перевірка кількості інгредіентів
            if (
              obj[key as keyof igridients] - this.Orders < 1 ||
              obj[key as keyof igridients] < 1
            )
              throw new Error(`Помилка!Передевітся дані,які передаєте!`);
            //віднімаємо від кількості інгредіентів,кількість замовлень
            obj[key as keyof igridients] -= this.Orders;
          }
          this.#igridients = obj;
        }
        //показ данних
        toString() {
          const toShowArr: string[] = [];
          for (let ingridient in this.Igridients) {
            //пушимо до масиву назву і кількість
            toShowArr.push(
              `${ingridient}: ${this.Igridients[ingridient as keyof igridients]}`,
            );
          }
          //повертаємо строкою
          return `${toShowArr}<br>orders:${this.Orders}<br>`;
        }
        //метод на замовлення
        makeOrder(num: number) {
          //перевірка скільки хочуть замовити
          if (num < 1) throw new Error(`Не можна замовити менше 1!`);

          for (let key in this.Igridients) {
            //перевірка чи вистачає у нас інгредіентів
            if (this.Igridients[key as keyof igridients] - num < 1)
              throw new Error(`Недостатньо інгредіентів!`);
            //якщо вистачило,віднімаємо від інгредіентів кількість замовлень
            this.Igridients[key as keyof igridients] =
              this.Igridients[key as keyof igridients] - num;
          }
          //збільшуємо кількість замовлень
          this.Orders += num;
        }
      }
      const ing: igridients = {
        soil: 4,
        totmato: 4,
        tough: 4,
        salam: 4,
      };
      //перевірка
      try {
        const ElPizza = new pizzeria(ing, 2);
        ElPizza.makeOrder(1);
        document.write(`${ElPizza}`);
      } catch (error) {
        document.write(`${error.message}`);
      }
    }
    if (targetElement.closest(`#exercise5`)) {
      
      ///Задача 1. Створити клас TDate для роботи із датами у форматі “день.місяць.рік”. Дата представляється структурою із трьома полями. Реалізувати методи збільшення/зменшення дати на певну кількість днів, місяців чи років. Введення та виведення дати реалізувати за допомогою методу  toString.
      //описуємо клас на дату
      class TDate {
        //день
        #day: number = 0;
        //місяць
        #month: number = 0;
        //рік
        #year: number = 0;
        constructor(day: number, month: number, year: number) {
          this.Year = year;
          this.Month = month;
          this.Day = day;
        }
        //сеттер на міцяць
        private set Month(num: number) {
          if(num < 1 || 13< num) throw new Error(`Не правильний заданий місяць!`)
          this.#month = num;
        }
        //геттре місяця
        get Month() {
          return this.#month;
        }
        //сеттер на рік
        private set Year(num: number) {
          if (num < 0) throw new Error(`Не правильний заданий рік!`);
          this.#year = num;
        }
        //геттер на рік
        get Year() {
          return this.#year;
        }
        //сеттер на день
        private set Day(num: number) {
          if (num < 0 || num > 31 || !isFinite(num))
            throw new Error(`Не правильний заданий день!`);
          this.#day = num;
        }
        //геттер на день
        get Day() {
          return this.#day;
        }
        //вивід інформації
        toString() {
          return `year:${this.Year}, month:${this.Month}, day:${this.Day}`;
        }
        //метод на встановлення року
        setYear(num: number) {
          //перевірка на те,щоб рік не був менший за 0
          if (num + this.Year < 0)
            throw new Error(`Помилка в встановленні року!`);
          this.Year += num;
        }
        //метод на встановлення місяця
        setMonth(num: number) {
          //перевірк на те,що робить користувач,додає чи віднімає
          if (num >= 0) {
            //якщо користувач додає до наступного року
            if (this.Month + num > 12) {
              //встановлення року
              this.Year += Math.floor((this.Month + num - 1) / 12);
              //встановлення місяця
              this.Month = ((this.Month + num - 1) % 12) + 1;
            } else {
              //втсановлення місяця,якщо користувач лишается в цьому році
              this.Month += num;
            }
          } else {
            //якшо користувач віднімає
            if (num < 0) {
              //перевірка на те,чи каристувач лишается в цьому році,чи йде до минулого
              if (this.Month + num <= 0) {
                //встановлення року
                this.Year += Math.floor((this.Month + num - 1) / 12);
                //встановлення місяця
                this.Month = ((((this.Month + num) % 12) + 11) % 12) + 1;
                //встановлення місяця,якщо крристувач лишився в цьому році
              } else this.Month += num;
            }
          }
          //це встановлення днів для місяця,якщо день є останнім днем місяця,то в випадку додавання та віднімання,день повинени бути також останнім(не більшим)
          const monthNums = this.Month;
          let dayNums;
          if (monthNums === 2) dayNums = 28;
          else if (
            monthNums === 4 ||
            monthNums === 6 ||
            monthNums === 9 ||
            monthNums === 11
          )
            dayNums = 30;
          else dayNums = 31;
          if (this.Day > dayNums) {
            this.Day = dayNums;
          }
        }
        //метод на встановлення дня
        setDay(num: number) {
          //перевірка на те,чи користувач додає,чи віднімає
          if (num >= 0) {
            //якщо додає
            //знаходимо суму днів місяця та днів які додає користувач
            let sumDays = this.Day + num;
            //змінна на місяц
            let monthNum = this.Month;
            // цю змінну будемо додавати до місяців
            let addNum = 0;
            //ця змінна буде містити дні місяця
            let numForShare = 0;
            //ця змінна на статус змін,чи потрібно ще змінювати
            let countingStatus: boolean
            do {
              //задаємо змінній false,для того,щоб потім вийти з циклу
              countingStatus = false;
              //якщо наше число місяця більше за 12,переходимо до 1 місяця
              if (monthNum > 12) monthNum = 1;
              //задаємо кількість днів до змінної,за допомогою якої віднімаємо дні місяця від загадьної кількості днів
              if (monthNum === 2) numForShare = 28;
              else if (
                monthNum === 4 ||
                monthNum === 6 ||
                monthNum === 9 ||
                monthNum === 11
              )
                numForShare = 30;
              else numForShare = 31;
              //перевірка чи загальна кількість більша за день місяця
              if (sumDays > numForShare) {
                //продовжуємо цикл
                countingStatus = true;
                //віднімаємо дні місця від загальної кількості
                sumDays = sumDays - numForShare;
                //переходимо до наступного місяця
                monthNum += 1;
                //збільшуємо змінну для збільшення місяця
                addNum = addNum + 1;
              }
            } while (countingStatus === true);
            //викликаємо метод на місяці
            this.setMonth(addNum);
            //присвоємо до днів змінну 
            this.Day = sumDays;
            //умова якщо віднімаємо дні
          } else {
            let sumDays = this.Day + num;
            let monthNum = this.Month;
            let addNum = 0;
            let numForShare = 0;
            let countingStatus: boolean = true;
            do {
              countingStatus = false;
              //йдемо у зворотньому напрямку,йдемо на місяць назад
              monthNum -= 1;
              //якщо місяць менше за 1,то присвоюємо йому 12
              if (monthNum < 1) monthNum = 12;
              if (monthNum === 2) numForShare = 28;
              else if (
                monthNum === 4 ||
                monthNum === 6 ||
                monthNum === 9 ||
                monthNum === 11
              )
                numForShare = 30;
              else numForShare = 31;
              //Якшо сума місяців менше за 1 - продовжуємо цикл
              if (sumDays < 1) {
                countingStatus = true;
                //тут навпаки,ми до сумми днів,додаємо дні місяця
                sumDays = sumDays + numForShare;
                //від'ємна змінна яку викоичемо у методі на місяці
                addNum = addNum - 1;
              }
            } while (countingStatus === true);
            this.Day = sumDays;
            this.setMonth(addNum);
          }
        }
      }
      try {
        const oneData = new TDate(1, 4, 2025);
        oneData.setDay(30);
        document.write(`${oneData}`);
      }catch(error) {
        document.write(`${error.message}`)
      }

    }
    if (targetElement.closest(`#exercise6`)) {
      //Задача 2. Створити клас Money для роботи з грошовими сумами. Сума повинна зберігатися у вигляді доларового еквіваленту. Реалізувати методи додавання/вилучення грошової маси, вказуючи необхідну суму у гривнях, та визначення курсу долара, при якому сума у гривнях збільшиться на 100. Курс долара зберігати в окремому полі.
      //Клас
      class Money {
        //Загальна сума
        #sumOfUser: number = 0;
        //Курс доллару
        private rateOfDollar: number;
        constructor(sum: number, dollar: number) {
          this.rateOfDollar = dollar;
          this.SumUser = sum / this.rateOfDollar;
        }
        set SumUser(sum: number) {
          if (sum < 0) throw new Error(`Помилка у заданні кількості грошей!`);
          this.#sumOfUser = sum;
        }
        get SumUser() {
          return this.#sumOfUser;
        }
        //Зняття грошей
        getMoney(getMoney: number) {
          //перевід грошей у доллар
          getMoney = getMoney / this.rateOfDollar;
          //перевірка суми яку ввів користувач
          if (getMoney < 0)
            throw new Error(`Помилка у заданні кількості грошей!`);
          //Перевірка чи вистачає грошей
          if (getMoney > this.SumUser) throw new Error(`Недостатньо грошей!`);
          this.SumUser -= getMoney;
        }
        //Метод на додавання грошей
        addMoney(add: number) {
          //перевірка того,що додає користувач
          if (add < 0) throw new Error(`Помилка у заданні кількості грошей!`);
          this.SumUser += add / this.rateOfDollar;
        }
        //Перевід доларів у гривні
        showSumInGrivna() {
          return this.#sumOfUser * this.rateOfDollar;
        }
        //вивід данних
        toString() {
          return `course of dollar:${this.rateOfDollar} - sum in grivna:${this.showSumInGrivna()} - sum in dollar ${this.SumUser}`;
        }
      }
      try {
        const userMoney = new Money(1000, 100);
        userMoney.addMoney(100);
        userMoney.getMoney(1100);
        document.write(`${userMoney}`);
      } catch (error) {
        document.write(`${error.message}`);
      }
    }
    if (targetElement.closest(`#exercise7`)) {
      //Задача 3. Об’єкт “Фірма” (використати члени-класи)
      //Опис типу для послуг
      interface Servisec {
        title: string;
        price: number;
        durationOfRealization: number;
      }
      //Константа на полсуги
      const ourServices: Servisec[] = [
        {
          title: `Мийка`,
          price: 1000,
          durationOfRealization: 10,
        },
        {
          title: `Будівля`,
          price: 10000,
          durationOfRealization: 111,
        },
      ];
      //Тип для адреси
      interface Adress {
        country: string;
        city: string;
        street: string;
        building: number;
      }
      //Константа адрес
      const ourAdress: Adress[] = [
        {
          country: `Ukraine`,
          city: `Kyjiv`,
          street: `Nezalegnosti`,
          building: 33,
        },
        {
          country: `Ukraine`,
          city: `Kyjiv`,
          street: `Tarasa Shevchenka`,
          building: 21,
        },
        {
          country: `Czech Republick`,
          city: `Prague`,
          street: `Prazska`,
          building: 5,
        },
      ];

      //Клас на фірми
      class Firm {
        //Назва
        #title: string = ``;
        //рік та місяць створення
        #yearOfEstablishment: number[] = [0, 0];
        //Послуги
        #services: Servisec[] = [];
        //Адреси
        #adresses: Adress[] = [];
        constructor(
          title: string,
          year: number[],
          servis: Servisec[],
          adress: Adress[],
        ) {
          this.Titile = title;
          this.YearOfEstablishment = year;
          this.Services = servis;
          this.Adresses = adress;
        }
        //сеттер адреси
        set Adresses(adresses: Adress[]) {
          for (let ardess of adresses) {
            //перевірка на назви
            if (
              ardess.country === ` ` ||
              ardess.city === ` ` ||
              ardess.street === ` ` ||
              ardess.country === `` ||
              ardess.city === `` ||
              ardess.street === `` ||
              ardess.building < 1
            )
              throw new Error(`помилка у адресі!`);
          }
          this.#adresses = adresses;
        }
        //гетер адреси
        get Adresses() {
          return this.#adresses;
        }

        //сетер послуг
        set Services(listOfServisec: Servisec[]) {
          for (let service of listOfServisec) {
            //перевірка назв,ціни та терміну виконання
            if (
              service.title.length < 0 ||
              service.title === ` ` ||
              service.price < 0 ||
              !isFinite(service.price) ||
              service.durationOfRealization < 0 ||
              !isFinite(service.durationOfRealization)
            )
              throw new Error(`Передевітся данні які передаєте!`);
          }
          this.#services = listOfServisec;
        }
        //гетер послуг
        get Services() {
          return this.#services;
        }
        //сетер назви компанії
        set Titile(name: string) {
          //змінна на некоректну назву
          let uncorrectName = true;
          for (let i = 0; i < name.length; i++) {
            if (name[i] !== ` `) uncorrectName = false;
          }
          if (name.length < 1 || uncorrectName)
            throw new Error(`Введіть корректну назву!`);
          this.#title = name;
        }
        //геттер назви
        get Titile() {
          return this.#title;
        }
        //сеттер дати та місяця
        set YearOfEstablishment(date: number[]) {
          //перевірка чи данні не менше за 1 та чи міцясь не більше за 12
          const chekDate = date.reduce((acc, item, index) => {
            if (item < 1) acc = 0;
            if (index === 1 && item > 12) acc = 0;
            return acc;
          }, 1);
          if (chekDate === 0) throw new Error(`Введіть корректну дату!`);
          this.#yearOfEstablishment = date;
        }
        //гетер року
        get YearOfEstablishment() {
          return this.#yearOfEstablishment;
        }
        //вивід данних
        toString() {
          return `${this.Titile},${this.YearOfEstablishment[0]}`;
        }
        //метод знаходження кількості років комппанії
        findSumYearsOfFirm(year: number) {
          if (year < this.YearOfEstablishment[0] || !isFinite(year))
            throw new Error(`Помилка у знаходженні кількості років компанії!`);
          return year - this.YearOfEstablishment[0];
        }
        //метод на знаходження відділень у місті
        showBranchesInTheCity(city: string) {
          let checkStatus: boolean = false;
          for (let branch of this.Adresses) {
            //якщо співпала назва міста ,яке шукаємо та назва міста в якому є відділення,то виводимо данні відділення
            if (branch.city.toUpperCase() === city.toUpperCase()) {
              checkStatus = true;
              for (let key in branch) {
                document.write(`${key} - ${branch[key as keyof Adress]}<br>`);
              }
              document.write(`<hr>`);
            }
          }
          if (!checkStatus)
            document.write(`В нас немає філіалів у цьому місті!<br>`);
        }
        //метод на показ послуг за таку суму та за такий період
        showServices(money: number, time: number) {
          if (money < 0 || time < 0)
            throw new Error(`Помилка у методі на знаходжнення послуг!`);
          //константа на послуги
          const servicesForClient: string[] = [];
          //проходимося по всих послугаї
          for (let servis of this.Services) {
            //якщо послуга не більше за кількість грошей та не довше за період очікування,то додаємо її до масиву послуг
            if (servis.durationOfRealization <= time && servis.price <= money) {
              servicesForClient.push(servis.title);
            }
          }
          if (servicesForClient.length < 1)
            document.write(`Нажаль не можемо вам нічого запропонувати...`);
          else
            document.write(
              `Mожемо вам запропонувати :${servicesForClient}<br>`,
            );
        }
      }
      //перевірка
      try {
        const ourFilm = new Firm(`ATB`, [2020, 12], ourServices, ourAdress);
        document.write(`${ourFilm}<br>`);
        ourFilm.showServices(1000000, 200);
      } catch (error) {
        document.write(`${error.message}`);
      }
    }
    if (targetElement.closest(`#exercise8`)) {
      ///Задача 4. Створити клас Bankomat, який моделює роботу банкомата. Клас повинен містити поля для зберігання кількості купюр кожного із номіналів від 5 до 200 гривень. Реалізувати методи знаходження максимальної та мінімальної сум, які може видати банкомат, та метод зняття деякої суми.
      //Клас на банкомат
      class Bankomat {
        //купюри на 200
        private numOf200: number;
        //купюри на 100
        private numOf100: number;
        //купюри на 50
        private numOf50: number;
        //купюри на 20
        private numOf20: number;
        //купюри на 5
        private numOf5: number;
        constructor(
          num200: number,
          num100: number,
          num50: number,
          num20: number,
          num5: number,
        ) {
          this.numOf200 = num200;
          this.numOf100 = num100;
          this.numOf50 = num50;
          this.numOf20 = num20;
          this.numOf5 = num5;
        }
        //Метод знаходження мінімальної суми
        findTheMinsum() {
          if (this.numOf5 > 0) return 5;
          else if (this.numOf20 > 0) return 20;
          else if (this.numOf50 > 0) return 50;
          else if (this.numOf100 > 0) return 100;
          else if (this.numOf200 > 0) return 200;
          else 0;
        }
        //метод знаходження максимальної суми
        findTheMaxSum() {
          return (
            this.numOf5 * 5 +
            this.numOf20 * 20 +
            this.numOf50 * 50 +
            this.numOf100 * 100 +
            200 * this.numOf200
          );
        }
        //зняття готівки
        withDraw(sum: number) {
          //змінні на числа які будемо віднімати від кількості купюр
          let numfor200: number = 0;
          let numfor100: number = 0;
          let numfor50: number = 0;
          let numFor20: number = 0;
          let numFor5: number = 0;
          //перевірка на те,чи вистачає грошей у банкоматі
          if (sum > this.findTheMaxSum())
            throw new Error(`Недостатьо грошей у банкоматі!`);
          //алгоритм на пошук потрібної купюри
          //остача від ділення на купюру
          let numLeft: number = sum % 200;
          //скільки віднімемо купюр від загальної кількості купюр
          numfor200 = Math.floor(sum / 200);
          //перевірка чи, потрібні купюри менші за цю
          if (numLeft > 0) {
            numfor100 = Math.floor(numLeft / 100);
            numLeft = numLeft % 100;
            if (numLeft > 0) {
              numfor50 = Math.floor(numLeft / 50);
              numLeft = numLeft % 50;
              if (numLeft > 0) {
                numFor20 = Math.floor(numLeft / 20);
                numLeft = numLeft % 20;
                if (numLeft > 0) {
                  numFor5 = Math.floor(numLeft / 5);
                  numLeft = numLeft % 5;
                  if (numLeft > 0)
                    throw new Error(`Немаємо номіналу такої купюри!`);
                }
              }
            }
          }
          //якщо маємо купюри в потрібній кількості,то віднімаємо змінні від кількості купюр
          if (
            numFor5 <= this.numOf5 &&
            numfor50 <= this.numOf50 &&
            numFor20 <= this.numOf20 &&
            numfor100 <= this.numOf100 &&
            numfor200 <= this.numOf200
          ) {
            this.numOf5 -= numFor5;
            this.numOf20 -= numFor20;
            this.numOf50 -= numfor50;
            this.numOf100 -= numfor100;
            this.numOf200 -= numfor200;
          } else throw new Error(`Недостатньо купюр у банкоматі!`);
        }
        //Вивід інформації
        toString() {
          return `200=${this.numOf200},100=${this.numOf100},50=${this.numOf50},20=${this.numOf20} 5=${this.numOf5}`;
        }
      }
      try {
        const bankBankomat = new Bankomat(10, 1, 1, 1, 5);
        bankBankomat.withDraw(220);
        document.write(`${bankBankomat}`);
      } catch (error) {
        document.write(`${error.message}`);
      }
    }
  });
});
