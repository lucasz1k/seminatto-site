const T=[["Branco", "Agregados brancos aparentes sobre base clara, textura granilhada. Luminoso e atemporal."], ["Palha", "Tom areia com agregados dourados aparentes em toda a superfície. Quente e natural."], ["Cinza", "Agregados em tons de cinza sobre base clara, acabamento polido. Sóbrio e contemporâneo."], ["Veneza", "Agregados graúdos de pedra natural, em cinzas e terrosos. A presença do granilite clássico."], ["Atérmico", "Base lisa e clara com poros aparentes. Não retém calor: feito para bordas e decks."]];
const chips=[...document.querySelectorAll('.chip')],tiles=[...document.querySelectorAll('.tile')];
function pick(i){[chips,tiles].forEach(g=>g.forEach((b,k)=>{b.classList.toggle('on',k===i);if(b.classList.contains('chip'))b.setAttribute('aria-pressed',k===i)}));
document.getElementById('tx-name').textContent=T[i][0];document.getElementById('tx-desc').textContent=T[i][1];}
[...chips,...tiles].forEach(b=>b.addEventListener('click',()=>pick(+b.dataset.i)));
