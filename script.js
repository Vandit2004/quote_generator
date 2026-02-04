const quotes = [
    {
        text: "Thunder roars but does not strike. Lightning strikes but does not roar. Choose to be lightning.",
        author: "Goodreads"
    },
    {
        text: "Do not watch the clock. Do what it does. Keep going.",
        author: "Sam Levenson"
    },
    {
        text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "You only live once, but if you do it right, once is enough.",
        author: "Mae West"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    }
];

let btn = document.querySelector(".btn")
let btn1 = document.querySelector(".btn-1")
let author = document.querySelector("#author")
let block = document.querySelector("#quote")
let span = document.querySelector("span")
btn.addEventListener("click",function(){
   let random = Math.floor(Math.random()*quotes.length)
   block.innerHTML = quotes[random].text
   author.innerHTML = quotes[random].author
})
btn1.addEventListener("click", function() {
   alert("hello ! have a nice day")
});
