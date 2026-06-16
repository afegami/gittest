document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.getElementById('saiba-mais');
  const cards = document.getElementById('cards');
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();
  if(btn && cards){
    btn.addEventListener('click', ()=>{
      cards.scrollIntoView({behavior:'smooth',block:'start'});
    });
  }
});
