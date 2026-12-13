"use strict";
window.addEventListener(`load`, () => {
    document.addEventListener(`click`, (e) => {
        var _a;
        const targetElement = e.target;
        //Задача 1. Генерація всіх підмножин: Реалізуйте рекурсивну функцію, яка генерує всі можливі підмножини заданого масиву. Наприклад, для масиву [1, 2, 3] можливі підмножини: [], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3].
        if (targetElement.closest(`#exercise1`)) {
            //Сьворюємо масив
            const arrOfNum = [1, 2, 3];
            //Функція на перегляд підмножин
            function showSubsets(emptyArr, arr, position) {
                //Коли позиція досягає останнього елемента виводимо вже напомвнений порожній масив
                if (position === arr.length)
                    document.write(`[${emptyArr}]`);
                else {
                    //До порожнього масиву додоємо по черзі елементи з повного масиву
                    showSubsets([...emptyArr, arr[position]], arr, position + 1);
                    //До порожнього масиву не додовати ті елементи які там вже є,а викликаємо функцію знову і додоємо наступний елемент,та не додаємо такий ж самий елемент 
                    showSubsets(emptyArr, arr, position + 1);
                }
            }
            showSubsets([], arrOfNum, 0);
        }
        if (targetElement.closest(`#exercise2`)) {
            //Задача 2.  Дано масив імен спортсменів. Розробити програму для виведення усіх можливих результатів змагань (списки імен у відповідності до місць, які вони займуть)
            //Масив імен участників
            const arrOfNames = [`Mykyta`, `Arsen`, `Andrii`];
            //Функція на показ усіх можливиї варіантів результату змагання
            function showResultOfCompetition(emptyArr, arr) {
                //Якщо вже всі участники на своїх позиціях то виводимо результат
                if (arr.length === 0) {
                    for (let i = 0; i < emptyArr.length; i++) {
                        document.write(`На місці ${i + 1} є: ${emptyArr[i]}<br>`);
                    }
                    document.write(`<hr>`);
                }
                else {
                    //Формування кожного можливого результату
                    for (let i = 0; i < arr.length; i++) {
                        //Добавляємо елементи поступово,спершу починаємо з першого, але виключаємо цей елемент для наступного виклику функції і так до поки не будуть вилучені усі елементи
                        showResultOfCompetition([...emptyArr, arr[i]], arr.filter((_, index) => index !== i));
                    }
                }
            }
            showResultOfCompetition([], arrOfNames);
        }
        if (targetElement.closest(`#exercise3`)) {
            //Задача 3. Виведіть всі можливі наступні комбінації ходів користувачів у грі“Хрестики-нулики”, починаючи з деякої заданої ситуації (тобто маємо двовимірний масив з елементами : 0 - нулик, Х - хрестик, пробіл - ще не зайнято, і вам треба самостійно вивести всі можливі шляхи заповнення ще незаповнених клітинок (де пробіли). Поки можна не підраховувати чи вже є 3 хрестики чи 3 нулики у рядок.
            //Ігрове поле
            const playGround = [
                [` `, ` `, ` `], [`X`, `0`, `X`], [`0`, `X`, `0`]
            ];
            //Функція на всі можливі варіанти
            function showResultsOfGame(arr) {
                //Копіюємо батьківський масив для уникнення його мутації
                let copyOfArr = arr.map((row) => [...row]);
                //Рахуємо скількі хрестиків у нас є та нулів
                let countityOfX = copyOfArr.flat().filter(item => item === `X`).length;
                let countityOf0 = copyOfArr.flat().filter(item => item === `0`).length;
                //Змінна на знак який ми поставимо
                let mark = ``;
                //Перевірка на те - чий зараз хід,хрестика чи нулика
                if (countityOfX === countityOf0 || countityOfX === 0 && countityOf0 === 0) {
                    mark = `X`;
                }
                else
                    mark = `0`;
                //Рахуємо скільки порожніх місць ми маємо
                let emptySpots = copyOfArr.reduce((accGlobal, row) => accGlobal + row.reduce((accOfEmptySpot, item) => {
                    if (item === ` `)
                        accOfEmptySpot += 1;
                    return accOfEmptySpot;
                }, 0), 0);
                //Цикл на вивід ігрового поля
                for (let i = 0; i < copyOfArr.length; i++) {
                    document.write(`${copyOfArr[i]}<br>`);
                }
                document.write(`<hr>`);
                //Умова на завершення функції(основна умова)
                if (emptySpots === 0) {
                    return;
                }
                //Цикл на знаходження позицій пустих місць
                for (let i = 0; i < copyOfArr.length; i++) {
                    for (let j = 0; j < copyOfArr[i].length; j++) {
                        //Умова,якщо знайшли пусту клітинку
                        if (copyOfArr[i][j] === ` `) {
                            //Ставимо в пусту клітинку нуль або Х
                            copyOfArr[i][j] = mark;
                            //Визиваємо функцію ще раз,але вже передаємо масив з заповненою клітинкою
                            showResultsOfGame(copyOfArr);
                            //Чистемо цю клітинку для того,у викликах функції,у наступних ітераціях, ця клітинка була вільна - це робиться для перегляду усіх можливих варіантів ходів
                            copyOfArr[i][j] = ` `;
                        }
                    }
                }
            }
            //Виклик функції
            showResultsOfGame(playGround);
        }
        if (targetElement.closest(`#exercise4`)) {
            //Задача 4. Дано масив хлопців і дівчат вивести всі можливі комбінації для танців з хлопців і дівчат.
            //Масив дівчат та хлопців
            const arrOfNamesGirls = [`Ganna`, `Olga`, `Nyna`];
            const arrOfNamesBoys = [`Vasyl`, `Mykola`, `Oleg`];
            //Функція на створення всіх можливих пар,до функції передаємо два масива та один порожній
            function makeACoupleForDancing(arrOfGirls, arrOfBoys, emptyArr) {
                //Виводимо та повертаємо порожній масив,коли масив хлопців буде пустим
                if (arrOfBoys.length === 0)
                    return document.write(`${emptyArr}<br>`);
                //Логіка тут така,ми беремо кожного хлопця із масиву хлопців,та ставимо його з дівчиною по порядку,тобто спочатку перший хлопець та перша дівчина,другий хлопець та друго дівчина,третій хлопець,третя дівчина,але на друій ітерації ми ставимо вже першого хлопця с другою дівчиною,а далі вже по порядку.Але у наступні виклики функції(рекурсії) передаються масиви без тих хлопців та дівчат які вже в парі.
                for (let j = 0; j < arrOfGirls.length; j++) {
                    makeACoupleForDancing(arrOfGirls.filter((_, index) => index !== j), arrOfBoys.filter((_, index) => index !== 0), [...emptyArr, `${arrOfBoys[0]}-${arrOfGirls[j]}`]);
                }
            }
            makeACoupleForDancing(arrOfNamesGirls, arrOfNamesBoys, []);
        }
        if (targetElement.closest(`#exercise5`)) {
            //Задача 5.  З використанням замикань розробити ітератор, тобто функцію, що буде поступово за окремими викликами видавати по одне значення від заданого мінімального до заданого максимального. Якщо значення досягне максимального, то наступним буде мінімальне значення. З використанням цієї функції реалізувати перебір номерів місяців. 
            //Користувач вводить число
            const userSetANum = parseFloat((_a = prompt(`Введіть число від 1 до 12`)) !== null && _a !== void 0 ? _a : `1`);
            function functionForIteration(num, step) {
                //Максимальне число місяців
                const maxNumOfMonth = 12;
                //Мінімальне число місяців
                const minNumOfMonth = 1;
                //Число до якого будемо додавати
                const minNum = num;
                //Змінна для додвавання 
                let numForChange = num;
                //Перевірка того,що ввів користувач
                if (!isFinite(num) || num < minNumOfMonth || num > maxNumOfMonth || isNaN(num)) {
                    alert(`Введіть число від 1 до 12!`);
                    throw new Error(`Користувач ввів щось не то!`);
                }
                //Функція для показу місяця з якого починаємо
                function showNum() {
                    return minNum;
                }
                //Функція для додавання кроку(step) до числа місяця
                function addOneToNum() {
                    numForChange += step;
                    //Перевірка на те,чи число вже більше максимального числа місяця
                    if (numForChange > maxNumOfMonth)
                        return numForChange = minNum;
                    else
                        return numForChange;
                }
                return [addOneToNum, showNum];
            }
            //Проводимо дуструкторізацію поверненого масива
            let [addOneToNum, showNum] = functionForIteration(userSetANum, 1);
            //Виводимо з якого місяця починаємо
            document.write(`починаємо з місяця номер :${showNum()}<br>`);
            //Виводимо усі номери місяців,починаючи з наступного місяця який ввів користувач,це можна було реальзувати звичайним циклом,але можна і рекурсіей(не бажано!)
            function showNums(num, maxNum) {
                if (num <= maxNum) {
                    document.write(`наступний місяць номер: ${addOneToNum()}<br>`);
                }
                else
                    return;
                showNums(num + 1, maxNum);
            }
            showNums(1, 12);
        }
        if (targetElement.closest(`#exercise6`)) {
            //Задача 6. З використанням замикань розробити ітератор, тобто функцію, що буде поступово за окремими викликами видавати по одну букву наперед заданого слова. З використанням нього розробити гру «Прекладач». Виводимо для користувача опис цього слова і по одну букву користувач вводить переклад цього слова. Підрахувати кількість вгаданих букв
            //Функція на виклик букв слова
            function spellTheWord(word, description) {
                //змінна на позицію букви яку зараз вгадує користувач
                let positionOfLetter = 0;
                //лічильник букв які вгадав користувач
                let counterOfMatchedLetters = 0;
                //Позиція наступної букви яку ми покажемо гравцю
                let positionOfNextLetter = positionOfLetter + 1;
                //функція на показ опису слова для гравця
                function showTheDesciprionOfTheWord() {
                    return description;
                }
                function chooseTheLetter() {
                    var _a, _b;
                    //перевірка на те,якщо позиція наступної букви дійшо до кінця,то починаємо з початку(тобто в кінці нам покажуть першу букву) 
                    if (positionOfNextLetter === word.length)
                        positionOfNextLetter = 0;
                    //Користувач вводить букву яка на його думку є у цьому слові на такій позиції
                    const userSetALetter = (_a = prompt(`Введіть букву номер ${positionOfLetter + 1}, у слові є буква ${word[positionOfNextLetter]}`)) !== null && _a !== void 0 ? _a : ` `;
                    //перевірка на те,щоб користувач щось ввів та аби-це було лише один символ
                    if (userSetALetter.length < 1 || userSetALetter.length > 1) {
                        alert(`Лише букву, лише одну!`);
                        throw new Error(`Користувач ввів не правільні данні!`);
                    }
                    //якщо користувач вгадав,то додоємо одиницю до лічильника вгаданих букв
                    if (userSetALetter.toUpperCase() === word[positionOfLetter].toUpperCase())
                        counterOfMatchedLetters += 1;
                    //збільшуємо позицію для вгадування наступного символа
                    ++positionOfLetter;
                    //збільшуємо позицію наступного символа,щоб перейти до наступного символа відносно вгадуванного символа
                    ++positionOfNextLetter;
                    //якщо число позиції останньої букви яку вгадує користувач дорівнює довжині загаданого слова,то виконуємо цю умову
                    if (positionOfLetter === word.length) {
                        //Питаємо,чи користувач вгадав що це за слово
                        const userKnowTheWord = confirm(`Ви вгадали що це за слово?`);
                        //Якщо так,то виконуємо цю умову
                        if (userKnowTheWord === true) {
                            //Користувач вводить слово
                            const userSetTheWord = (_b = prompt(`Введіть це слово:`)) !== null && _b !== void 0 ? _b : ` `;
                            //Порівнюємо слово користувача з загаданим словом та виконуємо умову якщо користувач вгадав , або виконуємо else якщо невгадав
                            if (userSetTheWord.toUpperCase() === word.toUpperCase()) {
                                document.write(`Супер ви вгадали!Це слово:${word}<br>`);
                                document.write(`Кількість вгаданих букв:${counterOfMatchedLetters}<br>`);
                            }
                            else {
                                document.write(`Нажаль ви не вгадали...Це слово:${word}<br>`);
                                document.write(`Кількість вгаданих букв:${counterOfMatchedLetters}<br>`);
                            }
                        }
                        else {
                            //виконуємо,якщо користувач немає й гадки,що це за слово
                            document.write(`Це слово - ${word}<br>`);
                            document.write(`Кількість вгаданих букв:${counterOfMatchedLetters}<br>`);
                        }
                        //Обнулюємо усе,лічильник букв які вгадав користувач та ставимо позицію букви яку вгадуємо на початок
                        counterOfMatchedLetters = 0;
                        positionOfLetter = 0;
                    }
                }
                //повертаємо функцію на опис слова та на вгадування букви
                return [showTheDesciprionOfTheWord, chooseTheLetter];
            }
            //Виконуємо диструктурізацію
            const [showTheDesciprionOfTheWord, chooseTheLetter] = spellTheWord(`Борщ`, `Українська національна страва,туда йде буряк,картопля та м'ясо свіні(страва червоного кольору)`);
            //присвоюємо цій змінній функцію на вивід опису
            let getTheFun0 = showTheDesciprionOfTheWord;
            //виводимо опис
            alert(getTheFun0());
            //Присвоюємо цій змінній функцію на вгадування букв
            let getTheFun1 = chooseTheLetter;
            //викликаємо функції на вгадування букв
            getTheFun1();
            getTheFun1();
            getTheFun1();
            getTheFun1();
        }
        if (targetElement.closest(`#exercise7`)) {
            //функція на два рандомні числа та чи знає користува
            function checkUserMath(fromNum, toNum) {
                var _a;
                //Перше рандомне число
                const firstRandomNum = fromNum + Math.floor(Math.random() * (toNum - fromNum + 1));
                //Друге рандомне число
                const secondRandomNum = fromNum + Math.floor(Math.random() * (toNum - fromNum + 1));
                //Питаємо користувача чи знає він їх суму
                const userAnswer = parseFloat((_a = prompt(`Скільки буде ${firstRandomNum} + ${secondRandomNum}`)) !== null && _a !== void 0 ? _a : `0`);
                //Виконуємо умови на правильну та неправильну відповідь
                if (userAnswer === (firstRandomNum + secondRandomNum))
                    alert(`Супер,ваша відповідь вірна`);
                else
                    alert(`Нажаль,ваша відповідь не вірна...`);
            }
            //Функцію викликаємо одразу щоб користувач не чекав на перший приклад 10 секунд
            checkUserMath(1, 10);
            //У інтервалі викликаємо функцію кожні 10 секунд
            const idOfInterval = setInterval(() => {
                checkUserMath(1, 10);
            }, 10000);
        }
        if (targetElement.closest(`#exercise8`)) {
            //Задача 8. При старті питаємо у користувача чи хоче він читати новини. Якщо так, то одразу переходимо до сайту Ukr.Net, якщо ні, то через 20 секунд самі переходимо на сайт ukr.net. Для цього через 20 секунд після відкриття треба виконати команду
            //Функція на запитання користвувача,чи хочу він відвідати сайт
            function quastionForUser(link) {
                //Питаємо користувача,чи хоче віне відвідати сайт
                const userWantToVisitSite = confirm(`Ви хочете відвідати сайт?`);
                //Якзо так то переходимо на сайт
                if (userWantToVisitSite === true)
                    window.location.href = link;
                else {
                    //Якщо ні,переходимо на сайт через 20 секунд
                    setTimeout(() => {
                        window.location.href = link;
                    }, 5000);
                }
            }
            //У функцію передаємо посилання на сайт
            quastionForUser(`https://www.ukr.net/`);
        }
    });
});
