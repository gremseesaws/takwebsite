function go(p){
document.querySelectorAll('.page').forEach(x=>x.classList.remove('active'));
document.getElementById(p).classList.add('active');
}

/* SCROLL REVEAL */
const obs=new IntersectionObserver(entries=>{
entries.forEach(e=>{
if(e.isIntersecting)e.target.classList.add('show');
});
},{threshold:0.1});

setTimeout(()=>{
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
},300);

/* FULLSCREEN VIEWER */
function openViewer(src){
document.getElementById('viewer').style.display='flex';
document.getElementById('viewerImg').src=src;
}
function closeViewer(){
document.getElementById('viewer').style.display='none';
}

/* FLIPBOOK */
let page=0;
const pages=[
"ISSUE 01 — COVER",
"PAGE 1 — CULTURE",
"PAGE 2 — MUSIC",
"PAGE 3 — FASHION",
"PAGE 4 — PHOTOGRAPHY"
];

function openFlipbook(){
document.getElementById('flipbook').style.display='flex';
page=0;
render();
}

function closeFlipbook(){
document.getElementById('flipbook').style.display='none';
}

function nextPage(){
if(page<pages.length-1)page++;
render();
}

function prevPage(){
if(page>0)page--;
render();
}

function render(){
document.getElementById('page').innerHTML=pages[page];
}
