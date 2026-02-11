let counter = 1;
while (counter <= 10) {
    console.log(counter);
    counter += 1;
}



for (let i = 2; i <= 20; i += 2){
    if (i % 2 === 0) {
        console.log(i);
    continue
    };
}

for (let i =1; i <= 10; i += 1){
    console.log(`7 * ${i} =  ${7*i}`);
    
}

//Створити скрипт, який виводить в консоль всі числа , які менші за n. Якщо зустрічається число, що більше або дорівнює n, цикл повинен бути закінчений за допомогою break.


const n = prompt("enter a number")
for (let i = 0; ; i += 1 ){
    if (i >= n) {
        break
    }
    console.log(i);
    
}


//За допомогою циклу while вивести в консоль всі числа від 1 до 20, крім чисел, кратних 3. Якщо зустрінете число, кратне 3, цикл повинен продовжити виконання за допомогою оператора continue.

let i = 1;
while (i <= 20) {  
    if (i % 3 === 0) {
        i += 1;
        continue;
    }
    console.log(i);
    i += 1;
}

