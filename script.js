alert("მოგესალმებით,იმისათვის,რომ გადმოხვიდეთ ჩვენს საიტზე,გთხოვთ გვიპასუხეთ კითხვებზე")
let sax=prompt("შემოიტანეთ თქვენი სახელი")
let gv=prompt("შემოიტანეთ თქვენი გვარი")
let mis=prompt("შემოიტანეთ თქვენი ფაქტობრივი მისამართი")
let fost=prompt("შემოიტანეთ ელექტრონული ფოსტა")
let tel=prompt("გთხოვთ,შემოიტანეთ ტელეფონის ნომერი")
let asaki=parseInt(prompt("რამდენი წლის ხართ?"))

if (asaki > 18){
    document.getElementById('siteContent').style.display='flex'
} else {
    document.getElementById('blocked').style.display='flex'
}


function filterBoxes(filter){
    const boxes=document.querySelectorAll('.box')
    const cont=document.getElementsByClassName('container')
    for (let i=0;i<boxes.length;i++){
        if (filter=='all' || boxes[i].classList.contains(filter)){
            boxes[i].style.display='flex'

        }
        else {
            boxes[i].style.display='none'
        }
    }
}
