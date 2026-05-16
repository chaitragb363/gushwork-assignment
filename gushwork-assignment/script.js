
const stickyHeader = document.getElementById('stickyHeader');

window.addEventListener('scroll',()=>{
  if(window.scrollY > 500){
    stickyHeader.classList.add('show');
  }else{
    stickyHeader.classList.remove('show');
  }
});

const carousel = document.getElementById('carousel');

document.querySelector('.next').addEventListener('click',()=>{
  carousel.scrollBy({
    left:320,
    behavior:'smooth'
  });
});

document.querySelector('.prev').addEventListener('click',()=>{
  carousel.scrollBy({
    left:-320,
    behavior:'smooth'
  });
});
