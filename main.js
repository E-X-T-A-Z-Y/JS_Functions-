//Task_1
function oneZero(a,b){
    if (a > b) return -1;
    else if (b < a) return 1;
    else return 0;
}

console.log(oneZero(1,2))

//Task_2

function factorial(n) {
    if (n<0){
        return "Факторіал не можу бути прорахований для від'ємних чисел";
    }else if (n===0 || n===1){
        return 1;
    } else {
        return n * factorial(n-1);
    }
}

console.log(factorial(5));

//Task_3 

function gluing(a,b,c){
    return a*100+b*10+c;
}

console.log(gluing(1,2,3))

//Task_4

function calculation(length,width){
    return width === undefined ? length * length : length * width;
}

console.log(calculation(4,8));

//Task_5 

function perfect(num){
    let sum = 0 ;
    for (let i = 1; i < num; i++){
        if (num % i === 0){
            sum += i;
        }
    }
    return sum === num;
}

console.log(perfect(496));

//Task_6

function perfectRange(min,max){
    for (let i = min; i <= max ; i++){
        if (perfect(i)){
            console.log(i)
        }
    }
}

perfectRange(1,1000)

//Task_7

function showTime(hours, minutes = 0, second = 0){
    let h = String(hours).padStart(2,"0");
    let m = String(minutes).padStart(2,"0");
    let s = String(second).padStart(2,"0");

    console.log(`${h}:${m}:${s}`);
}

showTime(12,45,33);

//Task_8

function returnSecond(hours, minutes = 0, second = 0){
    return hours*60*60+minutes*60+second;
}

console.log(returnSecond(1,23,30));

//Task_9 

function fromSecond(totalSecond){
    let hours = Math.floor(totalSecond / 3600);
    let minutes = Math.floor((totalSecond % 3600)/60);
    let second = totalSecond%60;

    let h = String(hours).padStart(2,"0");
    let m = String(minutes).padStart(2,"0");
    let s = String(second).padStart(2,"0");

    return `${h}:${m}:${s}`;
}

console.log(fromSecond(7812))

//Task_10

function dateTime ( h1, m1, s1, h2, m2, s2){
    let time1 = returnSecond(h1, m1, s1);
    let time2 = returnSecond(h2, m2, s2);

    let difference = Math.abs(time1 - time2)
    
    return fromSecond(difference)
}

console.log(date(3,2,1,2,3,2));
