const allowedExtensions=['pdf','doc','docx'];
const maxPremiumBytes=1024*1024;
const extOf=file=>file.name.split('.').pop().toLowerCase();
function showBasic(file){
  const result=document.getElementById('basicResult'),error=document.getElementById('basicError');
  if(!file)return;
  if(!allowedExtensions.includes(extOf(file))){error.textContent='Only PDF, DOC & DOCX files are allowed.';error.classList.add('visible');result.hidden=true;return;}
  error.textContent='File type accepted.';error.classList.add('success');
  result.hidden=false;result.textContent=`Selected: ${file.name} · ${(file.size/1024/1024).toFixed(2)} MB`;
}
function showPremium(file){
  if(!file)return;
  const result=document.getElementById('premiumResult');
  const name=document.getElementById('fileName'),size=document.getElementById('fileSize');
  const error=document.getElementById('premiumError'),status=document.getElementById('fileStatus');
  const bar=document.getElementById('progressBar');
  result.hidden=false;name.textContent=file.name;size.textContent=`${(file.size/1024/1024).toFixed(2)} MB`;
  bar.style.width='100%';
  if(!allowedExtensions.includes(extOf(file))){
    error.textContent='Only PDF, DOC & DOCX files are allowed.';status.textContent='Invalid file type';bar.style.background='#e35b6a';return;
  }
  if(file.size>maxPremiumBytes){
    error.textContent='File size must be 1 MB or less.';status.textContent='File too large';bar.style.background='#e35b6a';return;
  }
  error.textContent='';status.textContent='File ready · Local selection only';bar.style.background='linear-gradient(90deg,#8b5cf6,#20b7c5)';
}
function setupDrop(dropId,inputId,handler){
  const drop=document.getElementById(dropId),input=document.getElementById(inputId);
  drop.addEventListener('click',()=>input.click());
  drop.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
  input.addEventListener('change',()=>{if(input.files[0])handler(input.files[0]);input.value='';});
  ['dragenter','dragover'].forEach(type=>drop.addEventListener(type,e=>{e.preventDefault();drop.classList.add('dragover');}));
  ['dragleave','drop'].forEach(type=>drop.addEventListener(type,e=>{e.preventDefault();drop.classList.remove('dragover');}));
  drop.addEventListener('drop',e=>{const file=e.dataTransfer.files[0];if(file)handler(file);});
}
setupDrop('basicDrop','basicInput',showBasic);
setupDrop('premiumDrop','premiumInput',showPremium);
function clearPremium(){
  document.getElementById('premiumResult').hidden=true;
  document.getElementById('premiumError').textContent='';
}
document.getElementById('removeFile').addEventListener('click',clearPremium);
document.getElementById('removeFileText').addEventListener('click',clearPremium);
