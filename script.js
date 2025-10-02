function scrollToTop(){
window.scrollTo({top:0, behavior:'smooth'});
}

function filterMenu(){
const input = document.getElementById('searchInput').value.toLowerCase();
const items = document.querySelectorAll('.menu-item');
items.forEach(item=>{
const text = item.innerText.toLowerCase();
item.style.display = text.includes(input) ? '' : 'none';
});
}