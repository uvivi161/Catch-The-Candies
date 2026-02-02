
level_text.onkeyup=(e)=>{
    let thelevel = e.currentTarget.value;
    if (thelevel > 3)
        thelevel = 3;
    else if (thelevel < 1)
        thelevel = 1;
        e.currentTarget.value = thelevel;
}


document.getElementById("begin").onclick=(e)=>{

    e.preventDefault();
    let thelevel = level_text.value;
    localStorage.setItem("the_level", thelevel);
    window.location.href = "html/html.html"

}

//---------------------פונקצית מיון--------------------
const fu = () => {

    instruction.classList.add("animate");
    instruction.style.display="flex";
    const new_arr = candies.filter((value, index, self) =>
        index === self.findIndex((c) => (
            c.src === value.src
        ))
    );
    new_arr.sort((a, b) => a.price - b.price);
    new_arr.forEach(element => {
        let a=Object.entries(element)
        if(a[1][1]!=0){

            let candyImg = document.createElement('img')
            let candyPrice = document.createElement('span')
            candyImg.src = element.src.substring(3);
            candyPrice = `= ${element.price}`;
            candyImg.style.width="30px"
            candyImg.style.margin="15px"
            candyImg.style.marginRight="2px"


            document.querySelector('#here_will_be_candies').append(candyImg);
            document.querySelector('#here_will_be_candies').append(candyPrice);

        }
    });


}

const fu1 = () => {
    instruction.style.display="none"
    location.reload();

}


game_ins.addEventListener("click", fu);



instruction.addEventListener("click", fu1);

// window.addEventListener("scroll", fu1);


