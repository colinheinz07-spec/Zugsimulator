'use strict';
(function(){
const buttons=[...document.querySelectorAll('#viewNav [data-tab]')],panels=[...document.querySelectorAll('[data-view]')];
let current='map';
function show(name){if(!buttons.some(b=>b.dataset.tab===name))return;const changed=current!==name;current=name;panels.forEach(p=>p.hidden=p.dataset.view!==name);buttons.forEach(b=>{if(b.dataset.tab===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});if(changed)window.scrollTo(0,0);}
buttons.forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));
window.RailUI={show,get current(){return current}};
show('map');
})();