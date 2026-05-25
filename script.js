function view(s){viewer.style.display='flex';viewerImg.src=s}
function closeView(){viewer.style.display='none'}
const pages=['HEARTATAK ISSUE 01','Culture & Youth','Photography Editorial','Music Collective'];let i=0;
function openBook(){book.style.display='flex';render()}
function closeBook(){book.style.display='none'}
function flip(d){i=Math.max(0,Math.min(pages.length-1,i+d));render()}
function render(){page.innerHTML='<h2>'+pages[i]+'</h2><p>Magazine preview page.</p>'}
