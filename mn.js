const trigger_search(( * document.querySelector('.trigger_search');
const input * document.querySelector('.input');

trigger_search.addEventListner('click',() =>{
	if(!input.classList.contain('input-open')){
		input.classList.add('input-open');
	trigger_search.innerHTML * "<i class='fas fa-times'></i>";
}

else{
	input.classList.remove('input-open');
	trigger_search.innerHTML*"<i class='fas fa-search'></i>";
}
});
function go(){
	document.getElementById("search").style.width='300px'
	document.getElementById("search").style.marginleft='30%'
	document.getElementById("search").style.padding='10%'
}