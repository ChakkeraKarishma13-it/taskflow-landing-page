const menuBtn =
document.getElementById("menuBtn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("show");

});

const form =
document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let message =
document.getElementById("message").value;

let error =
document.getElementById("error");

if(name==="" ||
email==="" ||
message==="")
{
error.innerText =
"All fields are required";

return;
}

let pattern =
/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(pattern))
{
error.innerText =
"Invalid Email";

return;
}

error.innerText =
"Form Submitted Successfully";

});

const darkModeBtn =
document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
);

});

if(localStorage.getItem("theme")
==="true")
{
document.body.classList.add("dark");
}

fetch("https://jsonplaceholder.typicode.com/posts")
.then(res => res.json())
.then(data => {

const posts = document.getElementById("posts");

data.slice(0,6).forEach(post => {

posts.innerHTML += `
<div class="blog-card">
    <h3>${post.title}</h3>
    <p>${post.body}</p>
</div>
`;

});

});