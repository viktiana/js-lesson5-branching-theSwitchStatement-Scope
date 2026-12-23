// let bob = 0;
// bob = 2;

// const bob2 = 5;

// var bob3 = 0;

// //var = let oblast' vydymosti

// // var - global string
// // let - local/blochna string

// const userName = "viktiana";

// if (true){
//     let name2 = "user 1234"
//     console.log(name2); //pravylyno
// }

// console.log(name2); //error

// console.log(userName); //pavyliono


///////////

//Вибір тарифу на сайті (Легке)
// Створи змінну plan = 'premium'.
// Якщо тариф premium, створи всередині if змінну price = 500.
// Якщо free — створи price = 0.
// Виведи ціну всередині кожного блоку.
// Спробуй вивести price після if else.
// Що станеться і чому?

// let plan = 'premium';

// if (plan === 'premium') {
//     let price = 500;
//     console.log(price);
// }

// else if (plan === 'free') {
//     let price = 0;
//     console.log(price);
// }

// console.log(price);
// // vyvylos' 500 i error , tomuscho price stvorena vseredeni if

//////

// //2. Перевірка пароля
// Середнє
// Створи:
// const password = 'qwerty123';
// Якщо довжина пароля більша або дорівнює 8, створи status = 'Strong password'.
// Інакше створи status = 'Weak password'.
// Виведи статус.
// Спробуй вивести status за межами if else.

const password = 'qwerty123';

if (password.length >= 8){
    let passwordStatus = 'strong password';
    console.log(passwordStatus);
}
else{
    let passwordStatus = 'weak password';
    console.log(passwordStatus);
}

console.log(passwordStatus);
// vyvylos' za mezhi 'strong password'