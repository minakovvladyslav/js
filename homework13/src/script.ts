window.addEventListener(`load`, () => {
  document.addEventListener(`click`, (e: MouseEvent) => {
    const targetElement = e.target as HTMLElement;
    if (targetElement.closest(`#exercise1`)) {
      //Задача 0, Дано два об’єкта. Обидва містять масив цілих чисел. При цьому у одному з них є функція знаходження суми,а у іншому – функція для знаходження добутку тих, які знаходяться між заданими мінімальним і максимальних значенням.Використати обидва методи стосовно обидвох об’єктів (використати call, apply)
      //Опис першого типу
      type objOne = {
        nums: number[];
        findSum(this: { nums: number[] }): number;
      };
      //Опис першого об'єкта
      const obj1: objOne = {
        nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        findSum() {
          return this.nums.reduce((sum, num) => (sum += num));
        },
      };
      //Опис другого типу
      type objTwo = {
        nums: number[];
        funcFindProduct(min: number, max: number): number;
      };
      //Опис другого об'єкта
      const obj2: objTwo = {
        nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        //Функція на знаходження добутку у заданному діапазоні
        funcFindProduct(min: number, max: number) {
          if (min > this.nums.length || max > this.nums.length || max < min) {
            alert(`Невірно задані координати`);
            throw new Error(`User set wrong nums`);
          }
          let sum = 1;
          for (let i = min; i <= max; i++) {
            sum = sum * this.nums[i];
          }
          return sum;
        },
      };
      //Вивід результатів,викликаємо дві функції до двох масивів
      document.write(
        `Використання функції знахождення суми з першого об'єкту до першого об'єкту за допомогою (call):${obj1.findSum.call(obj1)}<br>`,
      );
      document.write(
        `Використання функції знахождення добутку чисел, які знаходяться між заданими мінімальним і максимальних значенням з другого об'єкту до першого об'єкту за допомогою (apply):${obj2.funcFindProduct.apply(obj1, [1, 5])}<br>`,
      );
      document.write(
        `Використання функції знахождення суми з першого об'єкту до другого об'єкту за допомогою (call):${obj1.findSum.call(obj2)}<br>`,
      );
      document.write(
        `Використання функції знахождення добутку чисел, які знаходяться між заданими мінімальним і максимальних значенням з другого об'єкту до другого об'єкту за допомогою (apply):${obj2.funcFindProduct.apply(obj2, [0, 2])}<br>`,
      );
    }
    if (targetElement.closest(`#exercise2`)) {
      //Задача 1. Створити об’єкт «Тир». У масиві зберігаються 1, якщо у цьому квадраті є заєць і 0 в іншому випадку.
      //Описуємо масив
      type game = {
        field: number[];
        giveAShot(): void;
        setTheRabbit(quantity: number): void;
        displayGameField(): void;
      };
      const gameField: game = {
        //Опис ігрового поля
        field: [0, 0, 0, 0, 0, 0],
        //Метод на постріл гравця
        giveAShot() {
          //Гравець обирає ціль
          let userSetATarget: number = parseFloat(
            prompt(`Виберіть позицію від 1 до ${this.field.length}`) ?? ` `,
          );
          //Перевірка того що ввів гравець
          if (
            userSetATarget < 1 ||
            userSetATarget > this.field.length ||
            !isFinite(userSetATarget)
          ) {
            alert(`Error`);
            throw new Error(`Користувач ввів не ті данні!`);
          }
          //Віднімаємо від числа заданного користувачем 1,щоб можна було працювати з масивом
          userSetATarget -= 1;
          //Перевірка на те,чи поцілив користувач
          if (this.field[userSetATarget] === 1) alert(`Супер,точно в ціль!`);
          else alert(`Нажаль промах...`);
        },
        //Метод на встановлення зайців
        setTheRabbit(quantity: number) {
          let count = quantity;
          //Цикл продовжуєтся до тих пір,поки не сховаємо усіх зайців
          while (count > 0) {
            //Обираємо рандомну позицію
            const randomPosition = Math.floor(
              Math.random() * this.field.length,
            );
            //перевірка на те,чи ховаєтся там вже заяць
            if (this.field[randomPosition] === 0) {
              //віднімаємо 1 від кількості зайців
              count -= 1;
              //встановалюємо на позицію зайця
              this.field[randomPosition] = 1;
            } else continue;
          }
        },
        //Метод на показ ігрового поля
        displayGameField() {
          document.write(`${this.field}`);
        },
      };
      //Виклик метода на встановлення зайців
      gameField.setTheRabbit(2);
      //Виклик метода на постріл гравця
      gameField.giveAShot();
      //Виклик метода на показ ігрового поля
      gameField.displayGameField();
    }
    if (targetElement.closest(`#exercise3`)) {
      //Задача 2. Створити об’єкт «Авто».
      //       Поля(властивості)
      // Марка
      // Розмір бака
      // Кількість наявних літрів
      // Кількість місць
      // Кількість пасажирів
      // Методи (дії)
      // Заправка на вказану кількість літрів
      // Виведення кількості пасажирів
      // Додавання пасажирів
      // Висадка пасажирів

      //тип на авто
      type car = {
        // Марка
        brand: string;
        // Розмір бака
        sizeOfTank: number;
        // Кількість наявних літрів
        quantityOfAvailableFuel: number;
        // Кількість місць
        quantityOfSeats: number;
        // Кількість пасажирів
        quantityOfPasengers: number;
        //Методи
        toFillTank(fuel: number): void;
        displayQuantityOfPasengers(): void;
        addPasengers(passengers: number): void;
        toDropOffPassengers(passengers: number): void;
      };
      const ourCar: car = {
        // Марка
        brand: `Toyota`,
        // Розмір бака
        sizeOfTank: 30,
        // Кількість наявних літрів
        quantityOfAvailableFuel: 15,
        // Кількість місць
        quantityOfSeats: 5,
        // Кількість пасажирів
        quantityOfPasengers: 2,
        //Методи
        // Заправка на вказану кількість літрів
        toFillTank(fuel: number) {
          if (this.quantityOfAvailableFuel + fuel > this.sizeOfTank) {
            alert(
              `Хочете заправити забагато палива!Є можливість додати лише:${this.sizeOfTank - this.quantityOfAvailableFuel}`,
            );
            throw new Error(`Хочете заправити забагато палива!`);
          } else {
            this.quantityOfAvailableFuel += fuel;
          }
        },
        // Виведення кількості пасажирів
        displayQuantityOfPasengers() {
          document.write(`Кількість пасажирів = ${this.quantityOfPasengers}`);
        },
        // Додавання пасажирів
        addPasengers(passengers: number) {
          if (this.quantityOfPasengers + passengers > this.quantityOfSeats) {
            alert(
              `Машина замала на таку кількість пасажирів.Є можливість додати лише ${this.quantityOfSeats - this.quantityOfPasengers}`,
            );
            throw new Error(`Машина замала на таку кількість пасажирів!`);
          } else {
            this.quantityOfPasengers += passengers;
          }
        },
        // Висадка пасажирів
        toDropOffPassengers(passengers: number) {
          if (this.quantityOfPasengers - passengers < 0) {
            alert(
              `Немає такої кількості пасажирів!В наявності лише :${this.quantityOfPasengers}`,
            );
            throw new Error(`Немає такої кількості пасажирів!`);
          } else {
            this.quantityOfPasengers -= passengers;
          }
        },
      };
      //Виклик методів
      ourCar.addPasengers(1);
      ourCar.toDropOffPassengers(2);
      ourCar.toFillTank(14);
      ourCar.displayQuantityOfPasengers();
    }
    if(targetElement.closest(`#exercise4`)) {
        //         Задача 3. Розробити клас MultChecker для перевірки таблиці множення
        // Поля
        // Число, яке перевіряємо (наприклад, перевірка частини таблиці множення на 7)
        // Кількість правильних відповідей
        // Кількість неправильних відповідей
        // Методи
        // Генерування прикладу (метод випадковим чином визначає друге число, перше число фіксоване)
        // Перевірка правильності вказаної відповіді
        // render - виведення інформації про тестування на екран

        //Описуємо клас
        class MultChecker {
          // Число, яке перевіряємо 
          checkNum: number;
          // Кількість правильних відповідей
          quantityOfCorrectAnswer: number;
          // Кількість неправильних відповідей
          quantityOfUncorrectAnswer: number;
          constructor(num: number) {
            this.quantityOfCorrectAnswer = 0;
            this.quantityOfUncorrectAnswer = 0;
            this.checkNum = num;
          }
          // Методи
          makeATask() {
            // Генерування прикладу (метод випадковим чином визначає друге число, перше число фіксоване)
            //Задаеємо рандомне число
            const randomNum = 1 + Math.floor(Math.random() * 10);
            //Вивоадимо приклад до користувача
            const userAnswer = parseFloat(
              prompt(`Скільки буде ${this.checkNum} * ${randomNum}`) ?? ` `,
            );
            //Перевірка того,що ввів користувач
            if (isNaN(userAnswer)) {
              alert(`Введіть число!`);
            }
            //Знаходимо правильну відповідь
            const correctAnswer = this.checkNum * randomNum;
            //Передаємо з цієї функції відповідь користувача,та правильну відповідь
            return { userAnswer, correctAnswer };
          }
          // Перевірка правильності вказаної відповіді
          chekAnswer() {
            //Робимо диструкторізацію з функції
            const { userAnswer, correctAnswer } = this.makeATask();
            //Перевірка та додавання до правильної відповіді або до неправильної відповіді
            if (userAnswer !== correctAnswer) {
              alert(`Неправильно!`);
              this.quantityOfUncorrectAnswer += 1;
            } else {
              alert("Правильна відповідь!");
              this.quantityOfCorrectAnswer += 1;
            }
          }
          // render - виведення інформації про тестування на екран
          render() {
            document.write(
              `Кількість правильних відповідей = ${this.quantityOfCorrectAnswer}<br>`,
            );
            document.write(
              `Кількість неправильних відповідей = ${this.quantityOfUncorrectAnswer}<br>`,
            );
          }
        }
        const checkNum = new MultChecker(7) 
        checkNum.chekAnswer()
        checkNum.render()
      }
      if(targetElement.closest(`#exercise5`)) {
        //Задача 4. Розробити клас Banner
        //Описуємо тип банера
        type add = {
          photo:string,
          webSite:string
        }
        //Описуємо тип масиву реклам
        type AddBanners = [ 
          add,
          add,
          add,
        ]
        //Описуємо клас банерів
        class Baner {
          banners: AddBanners
          constructor(banners:AddBanners) {
            this.banners = banners
          }
          //Функція на пошук рандомного банера
          chooseArandomBanner() {
            const randomNum =  Math.floor(Math.random()* this.banners.length)
            return this.banners[randomNum]
          }
          //Функція на показ рандомного банера
          displayRandomBanner() {
            const banner = this.chooseArandomBanner()
            document.write(`<img atl="Baner" src="${banner.photo}" style="object-fit:cover;height:50%;position:absolute;top:20%; width:45%;left:50%;transform:translate(-50%,0);">`)
            document.write(`<a href="${banner.webSite}" style="border-radius:5px;padding:20px;background-color:black;color:white;text-align:center;position:absolute;bottom:10%;left:50%;transform:translate(-50%,0);">run</a>`)
          }
        }
        //Масив з банерами
        const bannersForAdd:AddBanners = [
          {
            photo:`https://tse1.mm.bing.net/th/id/OIP.bawaZ0DHicipxtQWfMb_2wHaDt?r=0&pid=Api&h=220&P=0`,
            webSite:`https://www.nasa.gov/`,
          },
          {
            photo:`https://tse4.mm.bing.net/th?id=OIF.sNZD%2bi6dxfHQ1nukeZORsw&r=0&pid=Api&h=220&P=0`,
            webSite:`https://www.pravda.com.ua/`,
          },
          {
            photo:`https://tse1.mm.bing.net/th/id/OIP.XB-MQzkwXIRhgrPxudSh5wHaEK?r=0&pid=Api&h=220&P=0`,
            webSite:`https://www.kinofilms.ua/ukr/movie/567/`,
          }
        ]
        const runBaners = new Baner(bannersForAdd)
        //Виклик функції показу банера
        runBaners.displayRandomBanner()
      }
      if(targetElement.closest(`#exercise6`)) {
        //Задача 5. Розробити клас «Керівник танців»
//         Поля
// Масив імен хлопців
// Масив імен дівчат
// Методи
// Метод випадкового вибору імені хлопця
// Метод випадкового вибору імені дівчини
// Метод виведення пари для танців
// Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців

        // Масив імен хлопців
        const boyNames:string[] = [`Igor`,`Pavlo`,`Dmytro`,]
        // Масив імен дівчат
        const girlNames:string[] = [`Anastaisa`,`Nadia`,`Elizaveta`,]
        //Клас на створення пари для танців
        class CoupleForDancing {
          //Масив хлоппців
          boys:string[]
          //Масив дівчат
          girls:string[]
          constructor(arrG:string[],arrB:string[]) {
            this.boys = arrB
            this.girls = arrG
          }
          // Метод випадкового вибору імені хлопця
          choiseABoy() {
            const randomNum = Math.floor(Math.random()* this.boys.length)
            return this.boys[randomNum]
          }
          // Метод випадкового вибору імені дівчини
          choiseAGirl() {
            const randomNum = Math.floor(Math.random()* this.girls.length)
            return this.girls[randomNum]
          }
          // Метод виведення пари для танців
          getACouple() {
            const couple = `${this.choiseABoy()} - ${this.choiseAGirl()}`
            document.write(`${couple}<br>`) 
          }
          // Метод run , який ініціює через кожні 5 секунд виведення нової пари для танців
          run(interval:number) {
            //Відразу виводимо одну пару,щоб користувач не думав,що сайт завис,або нічого не працює
            this.getACouple()
            //Виводимо пару через інтервал
            setInterval(()=> {
              this.getACouple()
            },interval)
          }
        }
        const couples = new CoupleForDancing(girlNames,boyNames)

        couples.run(5000)
      }
  });
});
