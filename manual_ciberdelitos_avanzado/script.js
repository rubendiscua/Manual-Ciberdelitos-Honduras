function showSection(id){document.querySelectorAll('section').forEach(sec=>sec.classList.remove('active'));document.getElementById(id).classList.add('active');}
function checkAnswer(button,type){const feedback=button.parentElement.querySelector('.feedback');if(type==='correct'){feedback.textContent='¡Correcto!';feedback.style.color='green';}else{feedback.textContent='Incorrecto. Intenta de nuevo.';feedback.style.color='red';}
}
