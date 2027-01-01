const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}));
const filters=[...document.querySelectorAll('.filter')],monsters=[...document.querySelectorAll('.monster')],galleryMore=document.querySelector('#gallery-more');
const galleryLimit=9;
let chosenFilter='all',expandedGallery=false;
function renderMonsterGallery(){
  const showAll=chosenFilter==='all';
  monsters.forEach((card,index)=>{
    const matches=showAll||(chosenFilter==='christmas'?card.dataset.collection==='christmas':card.dataset.category===chosenFilter);
    card.hidden=!matches||(showAll&&!expandedGallery&&index>=galleryLimit);
  });
  galleryMore.hidden=!showAll||monsters.length<=galleryLimit;
  galleryMore.textContent=expandedGallery?'Show fewer creatures':`Show all ${monsters.length} creatures`;
  galleryMore.setAttribute('aria-expanded',String(expandedGallery));
}
filters.forEach(button=>button.addEventListener('click',()=>{
  chosenFilter=button.dataset.filter;
  expandedGallery=false;
  filters.forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
  renderMonsterGallery();
}));
galleryMore.addEventListener('click',()=>{expandedGallery=!expandedGallery;renderMonsterGallery()});
renderMonsterGallery();
const dialog=document.querySelector('#monster-dialog');monsters.forEach(card=>card.addEventListener('click',()=>{document.querySelector('#dialog-image').src=card.dataset.image;document.querySelector('#dialog-image').alt=card.dataset.name+' concept art';document.querySelector('#dialog-title').textContent=card.dataset.name;document.querySelector('#dialog-description').textContent=card.dataset.description;dialog.showModal()}));dialog.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>dialog.close()));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});

/* Native sharing on supported devices; copy a share-ready caption elsewhere. */
const shareChueca=document.querySelector('#share-chueca');
const shareStatus=document.querySelector('#share-status');
if(shareChueca && shareStatus){
  const shareData={title:'Chueca vs. the World',text:'Five pounds of fearlessness. #ChuecaChihuahua',url:'https://chuecachihuahua.com/'};
  const shareText=shareData.text+' '+shareData.url;
  let shareReset;
  function shareFeedback(message,label){
    clearTimeout(shareReset);
    shareStatus.textContent=message;
    shareChueca.textContent=label;
    shareReset=setTimeout(()=>{shareChueca.textContent='Share Chueca';shareStatus.textContent=''},3500);
  }
  shareChueca.hidden=false;
  shareChueca.addEventListener('click',async()=>{
    if(typeof navigator.share==='function'){
      try{await navigator.share(shareData);return}
      catch(error){if(error.name==='AbortError')return}
    }
    try{
      if(!navigator.clipboard || typeof navigator.clipboard.writeText!=='function')throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(shareText);
      shareFeedback('Website link and hashtag copied to your clipboard.','Copied!');
    }catch{
      window.prompt('Copy this caption to share Chueca:',shareText);
    }
  });
}
