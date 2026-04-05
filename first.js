let boxes=document.querySelectorAll("#one");

let resetbtn=document.querySelector("#btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let newbtn=document.querySelector("#new-btn");

let turnO=true;
let count=0;

const winPattern=[
    [0, 1, 2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            console.log("O");
            box.innerHTML="O";
            turnO=false;
        }else{
            console.log("X");
            box.innerHTML="X";
            turnO=true;
        }

        box.disabled=true;
        count++;
        

       let iswinner=chkwinner();

       if(count==9&& !iswinner){
        gameDraw();
       }
    })
})

const gameDraw=()=>{
    msg.innerHTML="Game was a Draw";
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const resetgame=()=>{
    msgContainer.classList.add("hide");
    turnO=true;
    count=0;
    enableBox();
    
}
const disableBoxes=()=>{
     for(let box of boxes){
        box.disabled=true;
     }
}
const enableBox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerHTML="";
    }
}
const showWinner=(winner)=>{
//    msg.innerHTML='congrats!,winner is player ${winner}';
//     msg-container.clssList.remove("hide");
//    disableBoxes();
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();

}

const chkwinner=()=>{
    for(let pattern of winPattern){
        let val1=boxes[pattern[0]].innerHTML;
        let val2=boxes[pattern[1]].innerHTML;
        let val3=boxes[pattern[2]].innerHTML;

        if(val1 !="" && val2!="" && val3 !=""){
            if(val1==val2 && val2==val3){
                
                showWinner(val1);
                return true;
            }
        }
    }
    return false;
}

newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);

