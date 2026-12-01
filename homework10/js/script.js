"use strict";
window.addEventListener(`load`, () => {
    document.addEventListener(`click`, (e) => {
        const targetElement = e.target;
        if (targetElement.closest(`#button1`)) {
            //Задача 1. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування бульбашкою.
            ///Створення масиву
            const arrWithRandomNums = setArr(-300, 300, 30);
            ///Функція на створення масиву
            function setArr(minNum, maxNum, quantity) {
                const arr = [];
                for (let i = 0; i < quantity; i++) {
                    const randomNum = minNum + Math.floor(Math.random() * (maxNum - minNum + 1));
                    arr.push(randomNum);
                }
                return arr;
            }
            ///Функція на сортування бульбашкою
            function bubleSort(arr) {
                //Кінцевий індек
                let endIndex = arr.length - 1;
                //Змінна на кількість змін у масиві
                let quantityOfChanges = 0;
                //Змінна яка допомоде у перевірці,чи всі елементи на своїх місцях
                let changeStatus;
                do {
                    //Якщо елементи будуть у правильному порядку,то цикл прирветься 
                    changeStatus = false;
                    for (let i = 1; i <= endIndex; i++) {
                        //Перевірка на те,чи попередній елемент у масиві більшій за той,який ми розглядаємо
                        if (arr[i - 1] > arr[i]) {
                            //Якщо умова спрацювала,цикл йде на ще одне коло
                            changeStatus = true;
                            const spot = arr[i - 1];
                            arr[i - 1] = arr[i];
                            arr[i] = spot;
                            quantityOfChanges++;
                        }
                    }
                    //Зменшення кінцевого індексу після кожного кола
                    endIndex--;
                } while (changeStatus);
                //Повернення результату
                document.write(`${arr}</br>`);
                return quantityOfChanges;
            }
            ///Виводимо результат   
            document.write(`Кількість обмінів способом сортування :${bubleSort(arrWithRandomNums)}`);
        }
        if (targetElement.closest(`#button2`)) {
            //Задача 2. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування змішуванням.
            ///Створення масиву
            const arrWithRandomNums = setArr(-300, 300, 30);
            ///Функція на створення масиву
            function setArr(minNum, maxNum, quantity) {
                const arr = [];
                for (let i = 0; i < quantity; i++) {
                    const randomNum = minNum + Math.floor(Math.random() * (maxNum - minNum + 1));
                    arr.push(randomNum);
                }
                return arr;
            }
            //Функція на сортування змішуванням
            function shakerSortArr(arr) {
                //Копіюємо масив щоб не мутувати оригиніфльний масив
                const copyArr = [...arr];
                //Закінчуємо цим індексом
                let endIndex = copyArr.length - 1;
                //Починаємо з цього індексу
                let startIndex = 1;
                //Змінна на кількість змін у масиві
                let quantityOfChanges = 0;
                //Змінна яка допомоде у перевірці,чи всі елементи на своїх місцях
                let checkStatus;
                do {
                    //Йдемо з ліва на право
                    checkStatus = false;
                    for (let i = startIndex; i <= endIndex; i++) {
                        if (copyArr[i] < copyArr[i - 1]) {
                            //якщо ця умова спрацювала,продовжуємо цикл
                            checkStatus = true;
                            const spot = copyArr[i - 1];
                            copyArr[i - 1] = copyArr[i];
                            copyArr[i] = spot;
                            quantityOfChanges++;
                        }
                    }
                    //Зменшуємо останній індекс,тому що найбільший вже на своєму місці
                    endIndex--;
                    //Якщо елементи на своїх місцях ,пририваємо цикл
                    if (checkStatus === false)
                        break;
                    checkStatus = false;
                    //Йдемо з кінця
                    for (let i = endIndex; i >= startIndex; i--) {
                        if (copyArr[i] < copyArr[i - 1]) {
                            //Якщо ця умова спрацювала,йдемо ще на одне коло
                            checkStatus = true;
                            const spot = copyArr[i - 1];
                            copyArr[i - 1] = copyArr[i];
                            copyArr[i] = spot;
                            quantityOfChanges++;
                        }
                    }
                    //Збільшуємо перший індекс,тому що найменший вже на своєму місці
                    startIndex++;
                } while (checkStatus);
                document.write(`${copyArr}<br>`);
                //Повернення результату
                return quantityOfChanges;
            }
            //Вивід результату
            document.write(`Під час сортування змішуванням, будо переміщень : ${shakerSortArr(arrWithRandomNums)}`);
        }
        if (targetElement.closest(`#button3`)) {
            ///Задача 3. Дано масив 30 випадкових цілих чисел. Підрахувати скільки було обмінів під час сортування включеннями.
            ///Створення масиву
            const arrWithRandomNums = setArr(-300, 300, 30);
            ///Функція на створення масиву
            function setArr(minNum, maxNum, quantity) {
                const arr = [];
                for (let i = 0; i < quantity; i++) {
                    const randomNum = minNum + Math.floor(Math.random() * (maxNum - minNum + 1));
                    arr.push(randomNum);
                }
                return arr;
            }
            //Функція на сортування включенням
            function sortInclodes(arr) {
                //Копіюємо масив щоб не мутувати оригиніфльний масив
                const copyOfArr = [...arr];
                //Змінна на рахування кількості перестановок
                let quantityOfChanges = 0;
                for (let k = 1; k < copyOfArr.length; k++) {
                    //Змінна на попередній елемент(сусідній з ліва елемент)
                    let i = k - 1;
                    //Константа елемента якого зараз порівнюємо
                    const currentElement = copyOfArr[k];
                    //Робимо цикл до тих пір,поки змінна на попередній елемент більше 0,та елемент який ми зараз порівнюємо менший за попередній
                    while (i >= 0 && currentElement < copyOfArr[i]) {
                        copyOfArr[i + 1] = copyOfArr[i];
                        i--;
                        quantityOfChanges++;
                    }
                    //Ставимо поточний елемент на позицію [Змінна на попередній елемент + 1]
                    copyOfArr[i + 1] = currentElement;
                }
                document.write(`${copyOfArr}<br>`);
                //Повертаємо результат
                return quantityOfChanges;
            }
            document.write(`Обмінів під час сортування включеннями було:${sortInclodes(arrWithRandomNums)}</br`);
        }
        ///Задача 4. Для розглянутих методів сортування спробувати вивести етапи сортування шляхом виведення відповідних таблиць за зразком.
        if (targetElement.closest(`#button4`)) {
            const numArr = [6, 10, 2, 0, 3,];
            ///Функція на сортування бульбашкою
            function bubleSort(arr) {
                document.write(`Cортування бульбашкою цього масива:${arr}<br>`);
                //Копіюємо масив щоб не мутувати оригінал
                const copyArr = [...arr];
                //Кінцевий індек
                let endIndex = copyArr.length - 1;
                //Змінна яка допомоде у перевірці,чи всі елементи на своїх місцях
                let changeStatus;
                do {
                    //Якщо елементи будуть у правильному порядку,то цикл прирветься 
                    changeStatus = false;
                    for (let i = 1; i <= endIndex; i++) {
                        //Перевірка на те,чи попередній елемент у масиві більшій за той,який ми розглядаємо
                        if (copyArr[i - 1] > copyArr[i]) {
                            //Якщо умова спрацювала,цикл йде на ще одне коло
                            changeStatus = true;
                            const spot = copyArr[i - 1];
                            copyArr[i - 1] = copyArr[i];
                            copyArr[i] = spot;
                            //Виведення масиву
                            document.write(`[${copyArr}]<br>`);
                        }
                    }
                    //Зменшення кінцевого індексу після кожного кола
                    endIndex--;
                } while (changeStatus);
                document.write(`<hr>`);
            }
            //Функція на сортування змішуванням
            function shakerSortArr(arr) {
                //Копіюємо масив щоб не мутувати оригиніфльний масив
                const copyArr = [...arr];
                document.write(`Сортування способом змішування масиву: ${arr}<br>`);
                //Закінчуємо цим індексом
                let endIndex = copyArr.length - 1;
                //Починаємо з цього індексу
                let startIndex = 1;
                //Змінна яка допомоде у перевірці,чи всі елементи на своїх місцях
                let checkStatus;
                do {
                    //Йдемо з ліва на право
                    checkStatus = false;
                    for (let i = startIndex; i <= endIndex; i++) {
                        if (copyArr[i] < copyArr[i - 1]) {
                            //якщо ця умова спрацювала,продовжуємо цикл
                            checkStatus = true;
                            const spot = copyArr[i - 1];
                            copyArr[i - 1] = copyArr[i];
                            copyArr[i] = spot;
                            //Виведення масиву
                            document.write(`[${copyArr}]<br>`);
                        }
                    }
                    //Зменшуємо останній індекс,тому що найбільший вже на своєму місці
                    endIndex--;
                    //Якщо елементи на своїх місцях ,пририваємо цикл
                    if (checkStatus === false)
                        break;
                    checkStatus = false;
                    //Йдемо з кінця
                    for (let i = endIndex; i >= startIndex; i--) {
                        if (copyArr[i] < copyArr[i - 1]) {
                            //Якщо ця умова спрацювала,йдемо ще на одне коло
                            checkStatus = true;
                            const spot = copyArr[i - 1];
                            copyArr[i - 1] = copyArr[i];
                            copyArr[i] = spot;
                            //Виведення масиву
                            document.write(`[${copyArr}]<br>`);
                        }
                    }
                    //Збільшуємо перший індекс,тому що найменший вже на своєму місці
                    startIndex++;
                } while (checkStatus);
                document.write(`<hr>`);
            }
            //Функція на сортування включенням
            function sortInclodes(arr) {
                //Копіюємо масив щоб не мутувати оригиніфльний масив
                document.write(`Сортування способом змішування масиву: ${arr}<br>`);
                const copyOfArr = [...arr];
                for (let k = 1; k < copyOfArr.length; k++) {
                    //Змінна на попередній елемент(сусідній з ліва елемент)
                    let i = k - 1;
                    //Константа елемента якого зараз порівнюємо
                    const currentElement = copyOfArr[k];
                    //Робимо цикл до тих пір,поки змінна на попередній елемент більше 0,та елемент який ми зараз порівнюємо менший за попередній
                    while (i >= 0 && currentElement < copyOfArr[i]) {
                        copyOfArr[i + 1] = copyOfArr[i];
                        i--;
                        document.write(`[${copyOfArr}]<br>`);
                    }
                    //Ставимо поточний елемент на позицію [Змінна на попередній елемент + 1]
                    copyOfArr[i + 1] = currentElement;
                    document.write(`[${copyOfArr}]<br>`);
                }
            }
            sortInclodes(numArr);
            shakerSortArr(numArr);
            bubleSort(numArr);
        }
        //Задача 5. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я «Olga» і під яким індексом.
        if (targetElement.closest(`#button5`)) {
            //Масив імен
            const arrOfNames = [`Olga`, `Oleg`, `Olga`, `Vlad`, `Olga`, `Olga`, `Olga`, `Olga`, `Olga`, `Volodimyr`, `Olga`, `Olga`, `Olga`, `Mykola`, `Elizabet`,];
            //Сортуємо за допомогою бульбашки за довжиню 
            function sortArrWithNames(arr) {
                const copyOfArr = [...arr];
                let lastIndex = copyOfArr.length - 1;
                let changeStatus;
                do {
                    changeStatus = false;
                    for (let i = 1; i <= lastIndex; i++) {
                        if (copyOfArr[i].length < copyOfArr[i - 1].length) {
                            changeStatus = true;
                            const spot = copyOfArr[i - 1];
                            copyOfArr[i - 1] = copyOfArr[i];
                            copyOfArr[i] = spot;
                            //Перевірка на те,чи є елементи однаковою довжину
                        }
                        else if (copyOfArr[i].length === copyOfArr[i - 1].length) {
                            //Ставимо однакові за довжиною елементи у алфавітному порядку
                            if (copyOfArr[i] < copyOfArr[i - 1]) {
                                changeStatus = true;
                                const spot = copyOfArr[i - 1];
                                copyOfArr[i - 1] = copyOfArr[i];
                                copyOfArr[i] = spot;
                            }
                        }
                    }
                    lastIndex--;
                } while (changeStatus);
                return copyOfArr;
            }
            ////Функція на знаходження елемента за допомогою бінарного пошуку
            function findIndexWithBinarySearch(arr, name) {
                //Беремо до константи ім'я яке шукаємо
                const lookingItem = name;
                //Мінімальний індекс
                let startIndex = 0;
                //Максимальний індекс
                let endIndex = arr.length - 1;
                //Цикл до тих пір поки мінінмальний індекс менший або дорівнює максимальному
                while (startIndex <= endIndex) {
                    let halfIndex = Math.floor((startIndex + endIndex) / 2);
                    //Перевірка на те,якщо ми знайшли потрібний елемент
                    if (arr[halfIndex] === lookingItem) {
                        //Змінна на пошук першого елементу
                        let firstIndex = 0;
                        //Якщо у нас таких елементів у масиві декілька,шукаємо перший
                        while (halfIndex - (firstIndex + 1) >= 0 && arr[halfIndex - (firstIndex + 1)] === lookingItem) {
                            firstIndex++;
                        }
                        //Просто повернення індексу елемента
                        return halfIndex - firstIndex;
                    }
                    //Перевірка на те чи є елемент який ми занйшли більшим або меншим
                    if (arr[halfIndex].length > lookingItem.length) {
                        endIndex = halfIndex - 1;
                    }
                    else if (arr[halfIndex].length < lookingItem.length) {
                        startIndex = halfIndex + 1;
                    }
                    else {
                        //Якщо у ми знайшли елементи одинокової довжини,але це не той елемент який ми шукаємо,то порівнюємо ці два елементи відносно алфавіту 
                        if (arr[halfIndex] < lookingItem) {
                            //Тобто якщо елемент який ми шкаємо є далі по алфавіту ніж за те ім'я яке ми занйшли,то переносимо початковий індекс
                            startIndex = halfIndex + 1;
                        }
                        else {
                            //та навпаки
                            endIndex = halfIndex - 1;
                        }
                    }
                }
                //Повертаємо якщо нашого елементу немає у маисві
                return -1;
            }
            //Константа на вже відсортованний масив
            const sortedArr = sortArrWithNames(arrOfNames);
            //Вивід результату
            document.write(`Індекс імені Olga у масиві:[${sortedArr}] є : ${findIndexWithBinarySearch(sortedArr, 'Olga')}</br>`);
        }
        //Задача 6. Дано масив імен. Застосовуючи відповідне сортування та бінарний пошук визначити, чи є у масиві ім’я довжиною 5 символів і під яким індексом.
        if (targetElement.closest(`#button6`)) {
            //Створюємо масив з рандомними іменами
            const arrOfNames = [`Eva`, `Eva`, `Eva`, `Eva`, `Eva`, `Liza`, `Petro`, `Petro`, `Petro`, `Petro`, `Mykola`, `Eva`, `Vladyslav`, `Kirylo`, `Arsen`, `Olga`, `Vladyslav`, `Vladyslav`, `Vladyslav`];
            //Сортуємо масив за допомогою сортування міксером
            function sortArrByLenghtAndAlphabet(arr) {
                const copiedArr = [...arr];
                let starIndex = 1;
                let endIndex = copiedArr.length - 1;
                let changeCheck;
                do {
                    changeCheck = false;
                    //Сортування за довжиною
                    for (let i = starIndex; i <= endIndex; i++) {
                        if (copiedArr[i].length < copiedArr[i - 1].length) {
                            changeCheck = true;
                            const spot = copiedArr[i - 1];
                            copiedArr[i - 1] = copiedArr[i];
                            copiedArr[i] = spot;
                            //Якщо довжина ім'я однакова, то сортуємо за алфавітом
                        }
                        else if (copiedArr[i].length === copiedArr[i - 1].length) {
                            if (copiedArr[i] < copiedArr[i - 1]) {
                                changeCheck = true;
                                const spot = copiedArr[i - 1];
                                copiedArr[i - 1] = copiedArr[i];
                                copiedArr[i] = spot;
                            }
                        }
                    }
                    //Поставили найдовше ім'я у кінець,виключаємо цей індекс від сортування,тому що елемент уже в правильній позиції
                    endIndex--;
                    if (changeCheck === false)
                        break;
                    changeCheck = false;
                    //Сортування у іншу сторону
                    for (let i = endIndex; i >= starIndex; i--) {
                        //Сортування за довжиною
                        if (copiedArr[i - 1].length > copiedArr[i].length) {
                            changeCheck = true;
                            const spot = copiedArr[i - 1];
                            copiedArr[i - 1] = copiedArr[i];
                            copiedArr[i] = spot;
                            //Якщо довжина ім'я однакова, то сортуємо за алфавітом
                        }
                        else if (copiedArr[i - 1].length === copiedArr[i].length) {
                            if (copiedArr[i - 1] > copiedArr[i]) {
                                changeCheck = true;
                                const spot = copiedArr[i - 1];
                                copiedArr[i - 1] = copiedArr[i];
                                copiedArr[i] = spot;
                            }
                        }
                    }
                    //Поставили найкоротше ім'я на початок,виключаємо цей індекс від сортування,тому що елемент уже в правильній позиції
                    starIndex++;
                } while (changeCheck);
                return copiedArr;
            }
            //Функція на бінарний пошук
            function findTheWord(arr, lookingLength) {
                //Початковий індекс
                let startIndex = 0;
                //Кінцевий індекс
                let endIndex = arr.length - 1;
                //Виконуємо до тих пір поки початковий індекс <= кінцевему індексу
                while (startIndex <= endIndex) {
                    //Шукаємо середній індекс
                    const middleIndex = Math.floor((startIndex + endIndex) / 2);
                    //Перевірка на те,чи ми знайшли індекс нашого елемента
                    if (arr[middleIndex].length === lookingLength) {
                        //Змінна допомагає в находженні індексу першого елемента якщо такиих елементів декілька по довжні якій ми задали(lookingLength),але це працю лише тоді,коли індекс виявився більшим за наше число,тому що тоді ми знаходимо останній елемент
                        let findIndexOfFirst = 0;
                        //Перевірка на те,чи це ми найшли перший елемент
                        while (middleIndex - (findIndexOfFirst + 1) >= 0 && arr[middleIndex - (findIndexOfFirst + 1)].length === lookingLength) {
                            findIndexOfFirst++;
                        }
                        //Повернення індексу
                        return middleIndex - findIndexOfFirst;
                    }
                    //Перевірка на те,чи елемент з середнім індексом більший або менший за елемент який ми шукаємо
                    if (arr[middleIndex].length < lookingLength) {
                        startIndex = middleIndex + 1;
                    }
                    else {
                        endIndex = middleIndex - 1;
                    }
                }
                //Повертаємо,якщо немає елементу такої довжини
                return -1;
            }
            //масив з відсортованим масивом імен
            const sortedArr = sortArrByLenghtAndAlphabet(arrOfNames);
            //Вивід результату
            document.write(`${sortedArr}<br>`);
            document.write(`Індекс елементу,який ми шукаємо: ${findTheWord(sortedArr, 9)}`);
        }
        ///Задача 7. Сформувати двовимірний масив (4*8) з номерами днів (описати окремий тип для днів). Заповнити його випадковим чином. Підрахувати для кожного рядка кількість неділь.
        if (targetElement.closest(`#button7`)) {
            ///Описуємо типи для днів
            let DayOfWeek;
            (function (DayOfWeek) {
                DayOfWeek[DayOfWeek["Monday"] = 0] = "Monday";
                DayOfWeek[DayOfWeek["Tuesday"] = 1] = "Tuesday";
                DayOfWeek[DayOfWeek["Wednesday"] = 2] = "Wednesday";
                DayOfWeek[DayOfWeek["Thursday"] = 3] = "Thursday";
                DayOfWeek[DayOfWeek["Friday"] = 4] = "Friday";
                DayOfWeek[DayOfWeek["Saturday"] = 5] = "Saturday";
                DayOfWeek[DayOfWeek["Sunday"] = 6] = "Sunday";
            })(DayOfWeek || (DayOfWeek = {}));
            //Заповеюємо масив за допомогою функції
            const arrOfDayOfWeek = fillArrayWithDayOfWeek(4, 8, DayOfWeek.Monday, DayOfWeek.Sunday);
            //Функція на заповнення масиву
            function fillArrayWithDayOfWeek(rows, columns, from, to) {
                const arrForReturn = Array.from({ length: rows }, () => Array.from({ length: columns }, () => from + Math.floor(Math.random() * (to - from + 1))));
                return arrForReturn;
            }
            //Функція на рахування неділь та показ масиву
            function countDayInRowAndShowArr(day, arr) {
                //Цикл на показ маисву
                for (let row of arr) {
                    document.write(`[`);
                    for (let column of row) {
                        document.write(`${column},`);
                    }
                    document.write(`]<br>`);
                }
                //Змінна на показ числа рядку
                let indexOfRow = 0;
                //Цикл на перегляд кожної комірки у рядку
                for (let row of arr) {
                    //Змінна на рахування скільки неділь є у рядку
                    let countOfDay = 0;
                    for (let i = 0; i < row.length; i++) {
                        if (row[i] === day) {
                            countOfDay++;
                        }
                    }
                    indexOfRow++;
                    //Вивід результату
                    document.write(`У рядку(${indexOfRow}) кількість неділь є ${countOfDay}<br>`);
                }
            }
            countDayInRowAndShowArr(DayOfWeek.Sunday, arrOfDayOfWeek);
        }
    });
});
