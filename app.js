const pros=[
 {name:"João Elétrica",cat:"Elétrica",emoji:"⚡",rating:"4,9",reviews:38,desc:"Instalações, manutenção e pequenos reparos elétricos.",phone:"5544999990001",premium:true},
 {name:"Maria da Limpeza",cat:"Limpeza",emoji:"🧹",rating:"5,0",reviews:24,desc:"Limpeza residencial e comercial com horário agendado.",phone:"5544999990002",premium:false},
 {name:"Auto Prado",cat:"Mecânica",emoji:"🔧",rating:"4,8",reviews:51,desc:"Mecânica, revisão, freios, suspensão e diagnóstico.",phone:"5544999990003",premium:true},
 {name:"Carlos Encanador",cat:"Encanamento",emoji:"🚰",rating:"4,9",reviews:19,desc:"Vazamentos, torneiras, caixas d’água e instalações.",phone:"5544999990004",premium:false},
 {name:"Studio Bella",cat:"Beleza",emoji:"✂️",rating:"4,9",reviews:42,desc:"Cabelo, escova, manicure e serviços de beleza.",phone:"5544999990005",premium:true},
 {name:"Tech Prado",cat:"Tecnologia",emoji:"💻",rating:"4,7",reviews:16,desc:"Celulares, computadores, formatação e assistência.",phone:"5544999990006",premium:false},
 {name:"Jardins Prado",cat:"Jardinagem",emoji:"🌱",rating:"4,8",reviews:12,desc:"Corte de grama, poda e manutenção de jardins.",phone:"5544999990007",premium:false},
 {name:"Doce Sabor",cat:"Alimentação",emoji:"🍰",rating:"5,0",reviews:27,desc:"Bolos, doces e encomendas para festas.",phone:"5544999990008",premium:true},
 {name:"Prado Transportes",cat:"Transporte",emoji:"🚚",rating:"4,8",reviews:14,desc:"Fretes e pequenos transportes na região.",phone:"5544999990009",premium:false}
];
const cats=[
 ["⚡","Elétrica"],["🚰","Encanamento"],["🧹","Limpeza"],["🔧","Mecânica"],["✂️","Beleza"],
 ["💻","Tecnologia"],["🌱","Jardinagem"],["🍰","Alimentação"],["🚚","Transporte"],["🏠","Construção"]
];
function init(){
 const select=document.getElementById("catFilter");
 cats.forEach(c=>select.innerHTML+=`<option>${c[1]}</option>`);
 document.getElementById("categories").innerHTML=cats.map(c=>`<div class="cat" onclick="chooseCat('${c[1]}')"><div class="ico">${c[0]}</div><b>${c[1]}</b><small>Encontrar profissionais</small></div>`).join("");
 render(pros);
}
function render(list){
 const el=document.getElementById("pros");
 document.getElementById("empty").classList.toggle("hidden",list.length>0);
 el.innerHTML=list.map(p=>`<article class="pro">
  <div class="pro-top"><div class="avatar">${p.emoji}</div><div><h3>${p.name} ${p.premium?"✓":""}</h3><div class="catname">${p.cat}${p.premium?" · Premium":""}</div></div></div>
  <div class="rating"><span>★★★★★</span> ${p.rating} <small>(${p.reviews} avaliações)</small></div>
  <p>${p.desc}</p>
  <div class="pro-actions"><button class="outline" onclick="profile('${p.name}')">Ver perfil</button><button class="wa" onclick="whatsapp('${p.phone}','${p.name}')">WhatsApp</button></div>
 </article>`).join("");
}
function filterPros(){
 const q=document.getElementById("searchInput").value.toLowerCase();
 const c=document.getElementById("catFilter").value;
 render(pros.filter(p=>(!q || `${p.name} ${p.cat} ${p.desc}`.toLowerCase().includes(q))&&(!c||p.cat===c)));
}
function chooseCat(c){document.getElementById("catFilter").value=c;filterPros();scrollToPros()}
function resetFilters(){document.getElementById("searchInput").value="";document.getElementById("catFilter").value="";render(pros)}
function scrollToPros(){document.getElementById("profissionais").scrollIntoView({behavior:"smooth"})}
function whatsapp(phone,name){window.open(`https://wa.me/${phone}?text=${encodeURIComponent("Olá, encontrei o serviço de "+name+" no Prado Resolve e gostaria de saber mais.")}`,"_blank")}
function profile(name){
 const p=pros.find(x=>x.name===name);
 document.getElementById("modalContent").innerHTML=`<div class="form"><div class="pro-top"><div class="avatar">${p.emoji}</div><div><h2>${p.name}</h2><div class="catname">${p.cat} · ⭐ ${p.rating}</div></div></div><p>${p.desc}</p><p><b>Prado Ferreira — PR</b></p><button class="btn full" onclick="whatsapp('${p.phone}','${p.name}')">Conversar pelo WhatsApp</button><br><br><button class="btn ghost full" onclick="openModal('orcamento')">Solicitar orçamento</button></div>`;
 document.getElementById("modal").classList.remove("hidden");
}
function openModal(type){
 let html="";
 if(type==="login") html=`<div class="form"><h2>Entrar</h2><p>Entre no seu painel do Prado Resolve.</p><label>E-mail</label><input type="email" placeholder="seu@email.com"><label>Senha</label><input type="password" placeholder="••••••••"><button class="btn">Entrar</button><p><small>A autenticação real será conectada ao backend na próxima etapa.</small></p></div>`;
 if(type==="cadastro") html=`<div class="form"><h2>Criar cadastro</h2><p>Você é morador ou profissional?</p><select><option>Morador / Cliente</option><option>Profissional</option></select><label>Nome</label><input placeholder="Seu nome ou nome do negócio"><label>WhatsApp</label><input placeholder="(44) 99999-9999"><label>E-mail</label><input type="email" placeholder="seu@email.com"><button class="btn">Criar cadastro</button><p><small>Protótipo V2: dados ainda não são enviados para um servidor.</small></p></div>`;
 if(type==="orcamento") html=`<div class="form"><h2>Solicitar orçamento</h2><p>Conte o que você precisa e encontre profissionais.</p><label>Serviço</label><select>${cats.map(c=>`<option>${c[1]}</option>`).join("")}</select><label>Descreva o serviço</label><textarea placeholder="Ex.: preciso instalar duas tomadas..."></textarea><label>Seu WhatsApp</label><input placeholder="(44) 99999-9999"><button class="btn">Enviar solicitação</button><p><small>Na versão final, a solicitação aparecerá no painel dos profissionais.</small></p></div>`;
 document.getElementById("modalContent").innerHTML=html;
 document.getElementById("modal").classList.remove("hidden");
}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
function toggleMenu(){document.querySelector(".nav nav").classList.toggle("open")}
init();
