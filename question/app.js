// 基礎編

// Q1 変数

let nickname = 'ごっしー';
let age = 28;

console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。')


// Q2 配列

let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];

console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`);


// Q3 オブジェクト

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};

console.log(user.age);


// Q4 配列×オブジェクト

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);


// Q5 四則演算

let total = 0;

for (let i = 0; i < playerList.length; i++) {
  total += playerList[i].age;
}

let average = total / playerList.length;

console.log(average);


// Q6 関数

function sayHello() {
  console.log('Hello');
}

sayHello();


let sayWorld = function () {
  console.log('World');
};

sayWorld();


//Q7 メソッド

user.birthday = '2000-09-27';

user.sayHello = function () {
  console.log('Hello!');
}

user.sayHello();


//Q8 引数

let calc = {};


calc.add = function (x, y) {
  console.log(x + y);
}

calc.add(3, 4);


calc.subtract = function (x, y) {
  console.log(x - y);
}

calc.subtract(13, 3);


calc.multiply = function (x, y) {
  console.log(x * y);
}

calc.multiply(7, 7);


calc.divide = function (x, y) {
  console.log(x / y);
}

calc.divide(30, 6)


//Q9 返り値

//function remainder(x, y) {
//   return x % y;
// }

// let result = remainder(5, 3);
// console.log(`${x}を${y}で割ったあまりは${result}です。`);

function remainder(x, y) {
  return x % y;
}

let a = 5;
let b = 3;

let result = remainder(a, b);
console.log(`${a}を${b}で割ったあまりは${result}です。`)





//Q10 スコープ（文章で回答）

//変数xは、関数fooのスコープ内で定義されているため、関数の外から参照することができない。
//そのため、x is not definedというエラーが出力される。



//応用編
//Q1 標準読み込みオブジェクト

let number = Math.floor(Math.random() * 10);
console.log(number);


//Q2 コールバック関数

setTimeout(function () {
  console.log('Hello World!');
}, 3000);

//Q3 if

let num = 3;

if (num > 0) {
  console.log('num is greater than 0');
}
else if (num < 0) {
  console.log('num is less than 0');
}
else {
  console.log('num is 0');
}


//Q4 for

let numbers = [];

for (let i = 0; i < 100; i++) {
  numbers.push(i);
}

console.log(numbers);


//Q5 for × if

let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {
  let value = mixed[i];

  if (typeof value !== 'number') {
    console.log('not number');
  }
  else if (value % 2 === 0) {
    console.log('even');
  }
  else {
    console.log('odd');
  }

}