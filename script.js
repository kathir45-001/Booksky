var del=document.getElementById("deleteitem")
var update=document.getElementById("add")
var insert=document.getElementById("Add")
var over=document.getElementById("overlay")
var can=document.getElementById("cancel")
var wel=document.getElementById("popup")
var contain=document.getElementById("bookcontainer")
var book=document.getElementById("newbook")
var tit=document.getElementById("booktitle")
var aut=document.getElementById("Author")
var short=document.getElementById("Shortdes")

function remove(event)
{
    event.target.parentElement.remove()
}

function addition()
{
    insert.style.display="block" 
    over.style.display="block"  
}

function back(event)
{
    event.preventDefault()
    insert.style.display="none" 
    over.style.display="none"
}

book.addEventListener("click",function(event)
{
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("id","bookcontainer")
    div.innerHTML=`<h2 id="title">${tit.value}</h2>
                <h4>${aut.value}</h4>
                <p>${short.value}</p>
                <button id="deleteitem" onclick="remove(event)">Delete</button><br>`
    wel.appendChild(div)
    insert.style.display="none" 
    over.style.display="none"
})