const currentPage=window.Location.pathname.split("/").pop();
const navLinks=document.querySelectorAll("nav-link a");
navLinks.forEach(link =>{
    if(link.getAttribute("href")===currentPage){
link.classList.add("active");
    }
});