const seed = [
 {id:1,title:"The Quiet Garden",artist:"Mira Sol",medium:"Oil on canvas · 2024",story:"A dreamlike study of stillness, color and the small moments that make a place feel like home.",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1100&q=88"},
 {id:2,title:"Blue Reverie",artist:"Mira Sol",medium:"Acrylic · 2023",story:"Layered blues and softened forms create a landscape that feels remembered rather than seen.",image:"https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1100&q=88"},
 {id:3,title:"Golden Hour",artist:"Mira Sol",medium:"Mixed media · 2025",story:"Warm light moves across the canvas, holding a fleeting moment just before evening.",image:"https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1100&q=88"},
 {id:4,title:"Fragments of Earth",artist:"Arun Dev",medium:"Acrylic on canvas · 2024",story:"An abstract exploration of land, memory and the organic shapes found in nature.",image:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=1100&q=88"},
 {id:5,title:"A Different Rhythm",artist:"Arun Dev",medium:"Oil and pigment · 2022",story:"Movement and contrast meet in a composition inspired by the pulse of a busy city.",image:"https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1100&q=88"},
 {id:6,title:"Red Earth",artist:"Arun Dev",medium:"Acrylic · 2025",story:"A bold palette celebrates the warmth and texture of the natural world.",image:"https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1100&q=88"},
 {id:7,title:"After the Rain",artist:"Elena Voss",medium:"Watercolor · 2023",story:"A delicate, atmospheric work about renewal, reflection and the beauty of change.",image:"https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=1100&q=88"},
 {id:8,title:"The Blue Room",artist:"Elena Voss",medium:"Oil on linen · 2024",story:"A quiet interior becomes a portrait of solitude through light, shadow and color.",image:"https://images.unsplash.com/photo-1578301978018-3005759f48f7?auto=format&fit=crop&w=1100&q=88"},
 {id:9,title:"Wild Geometry",artist:"Elena Voss",medium:"Mixed media · 2025",story:"Playful shapes and expressive marks find balance in a lively visual conversation.",image:"https://images.unsplash.com/photo-1577083288073-40892c0860a4?auto=format&fit=crop&w=1100&q=88"}
];
let artworks=[...seed], selectedArtist=null, uploadedData=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function artists(){return [...new Set(artworks.map(a=>a.artist))]}
function renderGrid(filter="all"){
 const items=artworks.filter(a=>filter==="all"||a.artist===filter);
 $("#artGrid").innerHTML=items.map((a,i)=>`<article class="art-card" data-id="${a.id}"><div class="art-image"><img loading="lazy" src="${a.image}" alt="${esc(a.title)}"></div><div class="art-card-meta"><div><h3>${esc(a.title)}</h3><p>${esc(a.artist)} · ${esc(a.medium)}</p></div><span class="art-number">0${i+1}</span></div></article>`).join("");
 document.querySelectorAll(".art-card").forEach(el=>el.addEventListener("click",()=>openArtwork(+el.dataset.id)));
}
function renderArtists(){
 $("#artistList").innerHTML=artists().map((name,i)=>{let works=artworks.filter(a=>a.artist===name);return `<article class="artist-tile" data-artist="${esc(name)}"><div class="artist-avatar">${esc(name[0])}</div><h3>${esc(name)}</h3><p>Independent visual artist</p><div class="tile-bottom"><span>${works.length} ARTWORKS</span><span>EXPLORE ↗</span></div></article>`}).join("");
 document.querySelectorAll(".artist-tile").forEach(el=>el.addEventListener("click",()=>showArtist(el.dataset.artist)));
 $("#artistPageGrid").innerHTML=artists().map(name=>{let works=artworks.filter(a=>a.artist===name);return `<article class="artist-profile" data-artist="${esc(name)}"><div class="artist-avatar">${esc(name[0])}</div><h3>${esc(name)}</h3><p>${works.length} artworks in this collection. Select to explore every work by this artist.</p><div class="profile-works">${works.slice(0,3).map(w=>`<img src="${w.image}" alt="${esc(w.title)}">`).join("")}</div></article>`}).join("");
 document.querySelectorAll(".artist-profile").forEach(el=>el.addEventListener("click",()=>showArtist(el.dataset.artist)));
}
function openArtwork(id){
 const a=artworks.find(x=>x.id===id);if(!a)return;
 $("#modalImage").src=a.image;$("#modalImage").alt=a.title;$("#modalTitle").textContent=a.title;$("#modalMedium").textContent=a.medium;$("#modalArtist").textContent=a.artist;$("#artistAvatar").textContent=a.artist[0];$("#modalDescription").textContent=a.story||"A work from the Atelier collection.";
 const others=artworks.filter(x=>x.artist===a.artist&&x.id!==a.id);
 $("#otherCount").textContent=`${others.length} MORE`;$("#otherWorks").innerHTML=others.map(w=>`<div class="other-thumb" data-id="${w.id}"><img src="${w.image}" alt="${esc(w.title)}"><span>${esc(w.title)}</span></div>`).join("")||"<small>No other artworks added yet.</small>";
 document.querySelectorAll(".other-thumb").forEach(el=>el.addEventListener("click",()=>openArtwork(+el.dataset.id)));
 $("#viewArtistBtn").onclick=()=>{closeModal();showArtist(a.artist)};
 $("#artModal").classList.add("show");$("#artModal").setAttribute("aria-hidden","false");
}
function closeModal(){$("#artModal").classList.remove("show");$("#artModal").setAttribute("aria-hidden","true")}
function showArtist(name){
 selectedArtist=name;closeModal();$("#hero").style.display="none";$("#collection").style.display="block";$("#artistFeature").style.display="none";$("#artistSection").style.display="none";
 $("#collection").scrollIntoView({behavior:"smooth"});$("#collection .section-heading h2").innerHTML=`Works by <em>${esc(name)}</em>`;$("#collection .section-note").textContent="Every artwork in this artist's collection.";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===name));renderGrid(name);setViewNav("home");
}
function resetHome(){selectedArtist=null;$("#hero").style.display="grid";$("#collection").style.display="block";$("#artistFeature").style.display="grid";$("#artistSection").style.display="block";$("#collection .section-heading h2").innerHTML='Selected <em>artworks</em>';$("#collection .section-note").innerHTML="Choose any artwork to discover its artist<br>and explore their complete collection.";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));renderGrid("all")}
function setViewNav(view){document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view))}
function navigate(view){
 $("#artistsPage").classList.toggle("active",view==="artists");$("#uploadPage").classList.toggle("active",view==="upload");
 const home=view==="home";document.querySelectorAll("main").forEach(m=>m.style.display=home?"block":"none");if(home)resetHome();setViewNav(view);$("#mobileMenu").nextElementSibling?.classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{selectedArtist=b.dataset.filter==="all"?null:b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));$("#collection .section-heading h2").innerHTML=selectedArtist?`Works by <em>${esc(selectedArtist)}</em>`:'Selected <em>artworks</em>';renderGrid(b.dataset.filter)}));
$("#exploreBtn").onclick=()=>$("#collection").scrollIntoView({behavior:"smooth"});
$("#closeModal").onclick=closeModal;$("#artModal").addEventListener("click",e=>{if(e.target===$("#artModal"))closeModal()});
$("#mobileMenu").onclick=()=>$(".main-nav").classList.toggle("open");
let chosenFile=null;
$("#artFile").addEventListener("change",e=>{chosenFile=e.target.files[0];if(!chosenFile)return;const reader=new FileReader();reader.onload=()=>{$("#uploadPreview").src=reader.result;$("#uploadPreview").style.display="block";$(".upload-icon").style.display="none"};reader.readAsDataURL(chosenFile)});
$("#uploadForm").addEventListener("submit",e=>{
 e.preventDefault();if(!chosenFile)return;const reader=new FileReader();reader.onload=()=>{const item={id:Date.now(),title:$("#artTitle").value.trim(),artist:$("#artArtist").value.trim(),medium:$("#artMedium").value.trim()||"Original artwork",story:$("#artStory").value.trim(),image:reader.result};artworks.unshift(item);try{localStorage.setItem("atelierUploads",JSON.stringify(artworks.filter(a=>a.id>1000000000000)))}catch(err){};renderGrid("all");renderArtists();$("#formMessage").textContent="Your artwork has been added to this gallery on this browser.";$("#uploadForm").reset();$("#uploadPreview").style.display="none";$(".upload-icon").style.display="block";chosenFile=null};reader.readAsDataURL(chosenFile);
});
try{const saved=JSON.parse(localStorage.getItem("atelierUploads")||"[]");artworks=[...saved,...seed]}catch(e){}
renderGrid();renderArtists();