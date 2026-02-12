//画面が読み込まれた瞬間に実行される
//学習用で、実際のサイトではあまり使わない
alert('Hello World!');

//開発者が中身を確認するための表示
//画面には表示されず、consoleタブだけに表示
console.log('Hello World!');

//textという「箱（変数）」を作る
// 中身は「JavaScriptの練習」という文字
//まだどこにも表示はしていない
let text = 'JavaScriptの練習';

//今 textの中に何が入っているかを確認（正しく入ったかチェック）
//consoleに「JavaScriptの練習」と出る
console.log(text);

//textの中身を別の文字に入れ替え（上書き）
//同じ箱を使い回し。前の文字は消え、新しい文字になる
text = 'JavaScriptをマスターした';

//入れ替え後の中身をもう一度確認（上書きできたかチェック）
//consoleに「JavaScriptをマスターした」と出る
console.log(text);

// 処理①
let longText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
console.log(longText);
console.log(longText);
console.log(longText);

// 処理②
console.log(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
);
console.log(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
);
console.log(
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.'
);

//文字列型「文字列の連結」
let name = 'ジョニー';
let greet = '私は' + name + '！'; //nameはブラウザ既存の名前と被るため、非推奨の警告が出てる。動作自体は問題なし。実際はuserNameなどにすると◎
console.log(greet);

//文字列と似たデータ型「テンプレートリテラル」
//→文章中で改行できる。「${変数名}」で変数を埋め込みできる。
//古いブラウザでは動かない新しい書き方のため、トランスパイルする仕組みがある環境以外 使用に注意。
let template = 'テンプレートリテラル'; // ※ これは文字列
let templateText = `これが${template}です。
${template}は改行もできます。`; // これはテンプレートリテラル
console.log(templateText);

//数値型（number型）
let num = 10;
let strTen = '10'; //クォートで囲むと文字列となってしまう
console.log(num, strTen);

let minus = -10;//マイナスも数値型に含まれる
let decimal = 1.1;//小数も数値型に含まれる
console.log(minus, decimal);

//計算も可能
let num1 = 25;
let num2 = 2;
console.log(num1 * num2); //掛け算　(*を、+,-,/に書き換えて計算方法を変更)

//「変数に入っている現在の値に対して追加で計算する式」
//let number = 5;
//number = number + 3;
//console.log(number);
//上記のような場合にのみ、以下のように省略が可能
let number = 5;
number += 3; // number = number + 3と同じ
console.log(number);

number -= 1; // number = number - 1と同じ
console.log(number);
number *= 5; // number = number * 5と同じ
console.log(number);
number /= 7; // number = number / 7と同じ
console.log(number);

//インクリメント（1を足す）
let increment = 0;
console.log(increment);
increment++; // increment += 1と同じ
console.log(increment)

//デクリメント（1を引く）
let decrement = 10;
console.log(decrement);
decrement--; // decrement -= 1と同じ
console.log(decrement);

//特殊な計算方法
//「%」剰余（割った余り）
//「**」累乗
let bigNum = 25;
let smallNum = 2;
console.log(bigNum ** smallNum); // 25の2乗なので、25 * 25となり、625が表示される

//数値の計算をしたい場合は、文字列型になっていないか注意。
// 25 と 2 という文字列の連結になる（252と表示される）
let stringNum1 = '25';
let stringNum2 = '2';
console.log(stringNum1 + stringNum2);
//文字列と数値の組み合わせでも同様になる（252と表示される。）
let stringNum = '25';
let numberNum = 2;
console.log(stringNum + numberNum);

//配列型（array型）
//JSを使って複数ユーザーの名前を保持したい場合、いくつも定義するのは手間なので、配列を使う。
let names = ['John','Bob','Michael','Emma'];//配列の順番を「インデックス」と呼ぶ。
console.log('name[0]=>',names[0])//インデックスは0から始まる。配列の1つ目の値を取得する場合、変数名は[0]
console.log('names[1] => ', names[1]);
console.log('names[2] => ', names[2]);
console.log('names[3] => ', names[3]);
console.log('names.length => ', names.length); //配列に入っている値の個数が取得(今回データが4件あるので「4」と表示)

//空の配列を定義した後に、値を追加することも可能
let emptyNames = [];
emptyNames[0] = 'John';
emptyNames[1] = 'Bob';
emptyNames[2] = 'Michael';
emptyNames[3] = 'Emma';
console.log(emptyNames, emptyNames.length);

//オブジェクト型(object型)
//let John = ['John', '26', 'A', 'card'];　と配列を使ったとする。[名前、年齢、血液型、趣味]
// John[0]で名前、John[1]で年齢を取得できることがわかるのは、ソースコードを書いた本人のみ。
//このような時に「オブジェクト」というデータ型を使う。{ }で囲むことで定義。
//let John = {
//  name: 'John', // key（キー）: value（バリュー）　→この「key: value」のセットで定義。このセットをプロパティと呼ぶ
//  age: 26,
//  bloodType: 'A',
//  favorite: 'card',
//};
//プロパティを複数持たせる場合、配列同様「,」区切りで指定。

//上記から血液型を取得
//console.log(John.bloodType); // => A

//空のオブジェクトを変数に代入後、それぞれにキーに値を入れることも可能。
let Andy = {};
Andy.name = 'Andy';
Andy.age = 19;
Andy.bloodType = 'B';
Andy.favorite = 'sweets';

//配列とオブジェクトの使い分け
//「配列」・・・同じジャンルのものをまとめるとき
//「オブジェクト」・・・同じもののそれぞれの属性をまとめるとき

//下記はどれも「フルーツ」という同じジャンルにまとめられるので、配列が便利。
let fruits = ['apple', 'banana', 'grape'];

//どれも「りんごの"情報"」で、「形」「色」など別の情報。なのでオブジェクトが便利。
let apple = {
  color: 'red',
  shape: 'round',
  taste: 'wonderful',
};

//配列の中にオブジェクトを入れることもできます。
//（ その逆でオブジェクトの中に配列を入れることもできます。）
let vehicles = [
  { name: 'car', color: 'red', speed: 'normal' },
  { name: 'train', color: 'green', speed: 'fast' },
  { name: 'airplane', color: 'grey', speed: 'faster' },
];

//もし、考えてもわからない時は簡単に解決できる。
// typeof演算子を使用してconsole.logで出力して中身を確認。
let one = '1';
let two = 2;
console.log('one →', typeof one, one); // one → string 1
console.log('two →', typeof two, two); // one → number 2

//関数(引数を使う場合)
function getArea(radius) {
//引数を使わない場合、上の()内は入力なし、次に「let radius = 2」などと数値を入れる
let circle = radius * radius * 3.14;
console.log('円の面積は' + circle + 'です');
}

// 関数の呼び出し 「関数名();」
//引数を使う場合「()に数値」
getArea(5);
getArea(6);

//返り値・・・returnの右側に書いたものは、関数の呼び出し箇所に返すことができ、この返ってきた値を返り値という
//関数の処理結果を変数に代入したり、他の関数の引数に渡したりできる
function getArea(radius) {
  let circle = radius * radius * 3.14;
  return circle;
//returnの処理を実行すると、関数の処理はそこで終了する。
//returnより下は動かない。
console.log('ここはreturnよりも後ろの処理です。');
}

getArea(5);

//関数の定義方法は2パターンある。細かい違いはあるが、ほぼ同じように動かすことができる。
//下記どちらも呼び出すときは「define1();」「define2();」で実行可能。

function define1() { // define1という名前の関数
  return 'This is console in showConsole function!';
}

const define2 = function() { // 名前のない関数（無名関数）を変数define2に代入
  return 'This is console in showConsole function!';
}

//コールバック関数・・・引数には、数値や文字列以外にも関数を渡すことができ、この「引数に渡す関数」のこと。
function doFunc(callback) {
  console.log('doFuncが呼び出されました');
  callback();
}

doFunc(function() {
  console.log('コールバック関数が呼び出されました');
});

function output() {
  console.log('コールバック関数が呼び出されました');
}

doFunc(output)  // 名前付きの関数を渡す時は、()を付けずに渡す

//オブジェクトに関数を持たせる（オブジェクトの中の関数を「メソッド」という。）
//Johnという名前のオブジェクトを作る
let John = {
  //nameという項目（キー）に、'John'という文字（値）を入れている
  name: 'John',  // key（キー）: value（バリュー）
  //年齢の情報を追加(John.ageで26を取り出せる)
  age: 26,
  //血液型の情報を追加(John.bloodTypeで'A'を取り出せる)
  bloodType: 'A',
  //好きなものの情報
  favorite: 'card',
  //singという名前の項目に、関数を入れている。→オブジェクトが「動き」を持つ
  sing: function() {
  //singが実行されたときに、consoleに文字を出す命令
    console.log('LA~LA~LA~~~♪');
  }
};
//↑ここまでがオブジェクトJohnの定義。（関数の終わり）

//Johnの中にあるsingを呼び出す。→関数が実行され、consoleに歌が表示される。
John.sing();

//標準読み込みオブジェクト
let round = Math.round(2.86); // 四捨五入
console.log('round => ', round);

let ceil = Math.ceil(4.05);   // 切り上げ
console.log('ceil => ', ceil);

let floor = Math.floor(4.98); // 切り下げ
console.log('floor => ', floor);

let random = Math.random(); // 0~1までの乱数の生成
console.log('random => ', random);

//スコープ・・・変数の有効範囲
//グローバル変数・・・どこからでも参照できる変数
//ローカル変数・・・関数ないでしか参照できない変数

//↓値は関数の中で代入したいが、その関数を外で使いたい時。
//関数の中で定義した変数はその関数内でしか使えないが、関数の外で定義した変数は関数の中からでも参照できる
let userAge = 0;  // 変数の定義を関数の外で行う
myFunc()

function myFunc() {
  userAge = 27; //再代入するようにする
  console.log(userAge); // => 27がConsoleに表示される
}

console.log(userAge);   // => 27がConsoleに表示される
//↑グローバル変数は一見便利そうだが、どこからでも値が書き換えられるという特徴から、
// 予想外の書き換えが起きて、バグになることもよくあるので基本的には使用しない

//true=正しい、false=誤り
if (false) {
  console.log('trueです！');
}
console.log('処理が終わりました');

//比較演算子
let tall = 185;
if (tall >= 180) {
  console.log('高身長です');
}

// ===	厳密に等しい　・・・値だけでなく型も一致している
// ==	等しい　　　　　・・・値が同じなら、型が違っても等しいとする
// !==	厳密に等しくない
// !=	等しくない
// >	より大きい
// >=	以上
// <	未満
// <=	以下

let val = 26;
console.log(val >= 20);
console.log(val === '26');
console.log(val == '26');
console.log('hello' === 'world');

//else if で条件を追加（条件分岐）
let signal = 'red' ;
if (signal === 'red'){
  console.log('赤信号です。止まりましょう');
} else if(signal == 'blue'){
  consoke.log('青信号です。進みましょう');
} else if(signal === 'yellow'){
  console.log('黄色信号です。空気を読みましょう');
}

//全ての条件式がtrueになるが、
//コンソールには「健康診断でバリウムを飲みます」のみ表示される。
// → if文は、上からチェックしていき、「最初にtrueになった条件の処理だけ」が動くため。
let myAge = 60;
if (myAge >= 35) {
  console.log('健康診断でバリウムを飲みます');
} else if (myAge >= 20) {
  console.log('お酒が飲めます');
} else if (myAge >= 18) {
  console.log('選挙権があります');
}

//「子供です」のみが表示される。
let Age = 12; // 数字を12に変更
if (Age >= 35) {
  console.log('健康診断でバリウムを飲みます');
} else if (Age >= 20) {
  console.log('お酒が飲めます');
} else if (Age >= 18) {
  console.log('選挙権があります');
} else {
  console.log('子供です');
}

//論理演算子　(「または」「かつ」の条件式を作る演算子)

//条件Aまたは条件Bのどちらかがtrueだった場合、という条件式
//「または」・・・「||]を使用
let loto = 8;

if (loto === 7 || loto === 8) {
  console.log('当たり');
} else {
  console.log('ハズレ');
}

let numVal = 8;
let strVal = 'text'

console.log(numVal === 7 || strVal === 'text');

//「かつ」・・・「&&」を使用
let userA = '到着';
let userB = '不在';

if (userA === '到着' && userB === '到着') {
  console.log('全員揃ったので出発します。');
} else {
  console.log('揃っていないため、出発できません。');
}

//三項演算子・・・if文の代替として、1行で記述できる書き方（if文の書き方がもう一つある、と思ってOK）
//構文・・・　条件式 ? trueの時の処理 : falseの時の処理
let errMsg = '';

// if 文を使った書き方
if (errMsg === '') {
    console.log('ない！');
} else {
    console.log('ある！');
}

// 三項演算子を使った書き方
errMsg === '' ? console.log('ない！') : console.log('ある！');

let numberA = 1;

// numberを2で割った時
// 割り切れたら「偶数です」、割り切れなかったら「奇数です」
// という文字列をtextに代入する
let textA = numberA % 2 === 0 ? '偶数です' : '奇数です';
console.log(textA); // 奇数です

//Truthy (真値) と Falsy (偽値)
if (1) {
    console.log('hoge');
}
if (0) {
    console.log('piyo');
}
//型変換をしてtrueになるような値をTruthyな値といい、型変換をしてfalseになるような値をFalsyな値という
//Falsyな値・・・false, undefind, null, 0, ''(空文字)など。
//上のコードでは、1は「Truthy」な値と言え、consoleに「hoge」と表示されるが、
//０はFalsyな値と言え、consoleにpiyoと表示はされない。

//for文・・・繰り返し処理するためのもの
//for(初期値; 繰り返しの条件式; 処理の後にされる式){
  //ここに繰り返す処理をかく
//}

//「初期値」・・・繰り返す条件式や処理で使うために最初に定義するもの
//「繰り返しの条件式」・・・if文の条件式と同じように繰り返すかどうかの条件
//「処理の後にされる式」・・・for文の{ }内に書いてある処理が終わるごとに計算される式

for (let i = 0; i < 10; i++) {
  console.log(i + '回目のコンソール');
}
// let i = 0;　▶︎①初期値
// i < 10;　　　▶︎②条件式
// i++　　　　　▶︎③後処理
// console.log(i + '回目のコンソール')　▶︎④繰り返す処理

//【上記のコードがどのように処理されているか】
//1.「①初期値」 として、変数「i」に「0」が代入される。
//2.「②条件式」 がチェックされる
//3.２の「②条件式」が、「true」なら「④繰り返す処理」を実行
//　「false」なら、「④繰り返す処理」は終了
//4.「③後処理」を実行。今回は「i」に「1」を足す。
//5.「②条件式」が「false」になるまで、②④③の順で処理を繰り返す。

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];  //変数「numbers」に1〜10の数値の配列を代入
let sum = 0;                                    //変数「sum」に0を代入

for (let i = 0; i < numbers.length; i++) {　　　 //「i」が配列の長さ「numbers.lenght」未満で後処理の式「i++」
                                                // ▶︎　配列の長さと同じ回数だけ処理が繰り返される
  sum += numbers[i];                            //繰り返しの処理。「sum = sum + numbers[i];」と同じ式。
}                                               //変数「i」の値は、0から始まって、順番に1ずつ加算される

console.log(sum);

//1周目：sum = sum + numbers[0];  // sum = 0 + 1
//2周目：sum = sum + numbers[1];  // sum = 1 + 2
//3周目：sum = sum + numbers[2];  // sum = 3 + 3
//︙
//9周目：sum = sum + numbers[8];  // sum = 36 + 9
//10周目：sum = sum + numbers[9]; // sum = 45 + 10
//という順に繰り返し計算され、最終的にコンソールには「55」が表示される