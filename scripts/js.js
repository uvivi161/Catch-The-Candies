

start.style.animation="fontChange 1s infinite";
document.querySelector("body").addEventListener("click", m);

function m(){
    start.style.display="none";
//----------הקצאות-----------------

if (localStorage.getItem("all_your_games") == null) {
    const arr_games = [];
    const str = JSON.stringify(arr_games);
    localStorage.setItem("all_your_games", str);
}
let id_counter = 0;
let scoreDiv = document.querySelector("#your_score");
let score = 0
let count_candies_in_arr = 0;//בודק שלא יהיו כפולים באוביקט הנוכחי
scoreDiv.innerText = score;
let minString, secondString, intervalTimer
const timer = { minutes: 1, seconds: 0 }
let timerArr = []
const timerDisplay = document.querySelector("#timer")
let IsGameOver = false
const splashed_Candies = [];
let levelfast = localStorage.getItem("the_level")//הרמה הנבחרת

//-----------------הוספת פצצות ברמה 3-----------------
if (levelfast == 3) {
    candies = [booomb, ...candies, booomb];
}

//-------------------פונקצית Random----------------
function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


//-------------הוזזת הילד----------------
const move_chamudi = () => {
    let j = 20;
    let count_move = 5;
    let chamudi = document.querySelector("#chamudi");
    chamudi.style.left = `${j}vw`;
    const chamudiWidth = 10;
    const maxMove = 100 - chamudiWidth;
    const minMove = 0;

    document.addEventListener("keydown", function (event) {
        if (IsGameOver == false) {

            if (event.key === "ArrowRight") {
                if (j + count_move <= maxMove) {
                    j += count_move;
                    chamudi.style.left = `${j}vw`;
                }
                chamudi.style.transform = "scaleX(1)";
            }
            if (event.key === "ArrowLeft") {
                if (j - count_move >= minMove) {
                    j -= count_move;
                    chamudi.style.left = `${j}vw`;
                }
                chamudi.style.transform = "scaleX(-1)";
            }
        }
    });
}

move_chamudi();


//--------------זריקת סוכריות---------------

const freq = 2;

const splash_candies = setInterval(function () {

    if (IsGameOver == false) {
        let index = getRndInteger(0, candies.length - 1);
        let place = getRndInteger(10, 80);
        let new_candy = document.createElement('img')
        new_candy.src = `${candies[index].src}`;
        new_candy.style.width = `${candies[index].width}px`;
        new_candy.style.position = "absolute"
        new_candy.style.left = `${place}vw`;
        new_candy.style.animation = `moveAcrossRight ${freq}s linear forwards`;
        new_candy.id = `id${id_counter++}`;
        new_candy.classList = "candies_class";
        document.querySelector('#candy_div').append(new_candy);
        splashed_Candies.push(new_candy.id);

    }
}, 500 * (4 - levelfast));



//-----------------בדיקה-------------
const check = setInterval(() => {

    const b = document.querySelector("#chamudi");
    const b_place = b.getBoundingClientRect();
    splashed_Candies.forEach((candy) => {
        const current = document.getElementById(candy);
        const current_place = current.getBoundingClientRect();
        if (b_place.top <= current_place.top) {

            if (b_place.right <= current_place.right && b_place.left >= current_place.left ||
                b_place.right >= current_place.right && b_place.left <= current_place.left
            ) {
                current.style.display = "none";
                let ind = current.src.substring(current.src.lastIndexOf('/'))
                let inde = `../images${ind}`;
                let current_obj
                count_candies_in_arr = 0;
                candies.map(function (val) {
                    if (val.src == inde && count_candies_in_arr == 0) {
                        current_obj = val;
                        count_candies_in_arr++;
                    }
                }
                )
                switch (current_obj.category) {
                    case "candy":
                        document.querySelector("#catch").play();
                        let { price } = current_obj;
                        score += price;
                        scoreDiv.innerText = score;
                        if (score >= 1000) {
                            timeLeft = 0;
                        }
                        break;
                    case "heart":
                        addHeart();
                        break;
                    case "bomb":
                        boom();
                        break;
                }
            }
            else if (current_place.top > b_place.top + 150) {
                current.style.display = "none";
            }

        }
    })
}, 100);






//-------------טיימר----------------
let timeLeft = 60;
const timerElement = document.getElementById('timer');

const timerInterval = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const formattedTime = String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    timerElement.innerText = formattedTime;

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        if (IsGameOver == false)
            gameOver();
        timerElement.innerText = " Time's up";
    }
    else {
        timeLeft--;
    }
}, 1000);

//----------------הוספת לב------------
const addHeart = () => {
    document.querySelector("#heart").play();
    if (timeLeft <= 50)
        timeLeft += 10;
    else timeLeft = 60;
}

//---------------פצצה----------------
const boom = () => {
    game_background.style.display = "none"
    document.querySelector("#boom").play();
    timeLeft = 0
    bomb.style.display = "inline"
    IsGameOver = true;
    document.querySelector("body").style.backgroundColor = "black"

    gameOver();
}

//-------------סוף משחק-------------
function gameOver() {

    document.querySelector("body").removeEventListener("click", m);

    background_img.style.display = "none"
    chamudi.style.display = "none";
    candy_div.style.display = "none"
    your_score.style.display = "none";
    document.querySelector("#timer").style.display = "none";
    if (IsGameOver == true)
        myTimeOut = setTimeout(() => {
            document.querySelector("body").style.backgroundColor = "white"
            game_background.style.display = "block"

            document.querySelector("#loser").play();

            bomb.style.display = "none"
            lose.style.display = "flex"
            document.querySelector("#refresh").style.display = "block"

        }, 2 * 1000);

    else {
        if (score >= 1000) {
            win.style.display = "flex"
            document.querySelector("#claps").play();
            win_span.innerText = `Congretulation!!!! \n your score : ${score} !!!`;
            document.querySelector("#refresh").style.display = "block"

        }
        else {
            win_span.innerText = `maybe in the next time:( \n your score : ${score}/1000`;
            win.style.display = "flex"
            document.querySelector("#loser").play();

            document.querySelector("#refresh").style.display = "block"
        }
    }

    const list = document.querySelectorAll(".deco")
    for (item of list) {
        item.classList.add("animate");

    }


    clearInterval(check);
    clearInterval(splash_candies);
    push_points();
}

//-----------------הוספת המשחק למערך------------------//

function push_points() {
    const arr_games_str = localStorage.getItem("all_your_games");
    const arr = JSON.parse(arr_games_str);
    arr.push(score);
    const str = JSON.stringify(arr);
    localStorage.setItem("all_your_games", str);

}


document.querySelector("#refresh").onclick = () => {
    location.reload();

}



}


// };


