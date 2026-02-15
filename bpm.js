let text = document.getElementById("textarea")
let warning = document.getElementById("warning")
let timer = 1
let imterval = ""
let numericCharacters = [1,2,3,4,5,6,7,8,9,0,"."]
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log(text.value)
        clearInterval(imterval)
        imterval = setInterval(() => {
            if (timer % 2 === 0) {
                document.body.classList.add("empty")
            }
            else{
                document.body.classList.remove("empty")
            }
            timer += 1
            console.log(text.value)
        },Number(60000/text.value));
    }
//     else if (numericCharacters.includes(event.key) === false) {
//         warning.classList.remove("empty")
//         warning.classList.add("red")
//         setTimeout(() => {
//             console.log(warning.classList)
//             warning.classList.remove("red")
//             warning.classList.add("empty")
//         }, 1000);
//     }
 })
