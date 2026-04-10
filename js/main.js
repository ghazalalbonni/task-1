let div = document.getElementById("div1")
let one = 1;
let two = 2;
let three = 3;
let child1 = document.createElement("div")
let child2 = document.createElement("div")
let child3 = document.createElement("div")
let text1 = document.createTextNode(1)
let text2 = document.createTextNode(3)
let text3 = document.createTextNode(2)
child1.appendChild(text1)
child2.appendChild(text2)
child3.appendChild(text3)
div.appendChild(child1  )
div.appendChild(child2 )
div.appendChild(child3 )


let arr = []
for (let i = 0 ; i < div.children.length ; i++) {
    arr.push(div.children[i].cloneNode(true))
}
console.log(arr)

arr.forEach(element => {
    element.style.order= Number(element.textContent)
})

let res = document.getElementById("res")
res.innerHTML = ""
arr.forEach(element => {
    res.appendChild(element)
})