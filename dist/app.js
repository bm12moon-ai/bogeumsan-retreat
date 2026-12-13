'use strict';
const $ = (s) => document.querySelector(s);
const photos = [
  [
    "entrance-clean",
    "센터 입구 및 전경"
  ],
  [
    "IMG_4883-clean",
    "진입로에서 바라본 센터 전경"
  ],
  [
    "IMG_4896-clean",
    "센터 정면 전경"
  ],
  [
    "IMG_4880",
    "예배 공간"
  ],
  [
    "IMG_4891",
    "예배 강단"
  ],
  [
    "IMG_4846",
    "앰프 음향"
  ],
  [
    "IMG_4892-clean",
    "센터 컴퓨터"
  ],
  [
    "IMG_4876-clean",
    "실내 냉방 시설"
  ],
  [
    "shared-kitchen-clean",
    "센터 주방 전경"
  ],
  [
    "IMG_4848-clean",
    "센터 주방 조리대"
  ],
  [
    "room-clean",
    "외부 컨테이너 숙소 방 내부"
  ],
  [
    "kitchen-clean",
    "외부 컨테이너 숙소 주방"
  ],
  [
    "IMG_4865-clean",
    "외부 컨테이너 숙소 화장실 및 샤워실"
  ],
  [
    "bathroom-clean",
    "센터 내부 화장실"
  ],
  [
    "IMG_4844-clean",
    "센터 내부 화장실"
  ],
  [
    "outdoor-shower-clean",
    "센터 외부 화장실 및 샤워실"
  ],
  [
    "IMG_4856-clean",
    "센터 외부 화장실 및 샤워실 위치"
  ],
  [
    "exterior-clean",
    "센터 뒷마당 전경"
  ],
  [
    "IMG_4872",
    "센터 앞 공터"
  ],
  [
    "IMG_4859-clean",
    "센터 뒷마당"
  ],
  [
    "IMG_4866-clean",
    "센터 뒷마당 — 야외 공간"
  ],
  [
    "IMG_4852-clean",
    "야외 분리수거함"
  ],
  [
    "IMG_4867-clean",
    "수영장 외부 전경"
  ],
  [
    "pool-clean",
    "수영장 내부"
  ]
];
const photoGroups = [{"id": "exterior", "title": "센터 전경", "indices": [0, 1, 2]}, {"id": "worship", "title": "예배 공간과 음향 시설", "indices": [3, 4, 5, 6, 7]}, {"id": "kitchen", "title": "센터 주방", "indices": [8, 9]}, {"id": "lodging", "title": "외부 컨테이너 숙소", "indices": [10, 11, 12]}, {"id": "washrooms", "title": "화장실과 샤워실", "indices": [13, 14, 15, 16]}, {"id": "grounds", "title": "마당과 야외 공간", "indices": [17, 18, 19, 20, 21]}, {"id": "pool", "title": "수영장", "indices": [22, 23]}];
let currentPhoto=0;
let activeGroup='all';
let activeIndices=photos.map((_,i)=>i);
const dialog=$('#lightbox');
function setGalleryGroup(group){
 activeGroup=group;
 activeIndices=group==='all'?photos.map((_,i)=>i):photoGroups.find(g=>g.id===group).indices;
 document.querySelectorAll('#gallery-filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===group)));
 document.querySelectorAll('.thumbnails button').forEach((b,i)=>{b.hidden=!activeIndices.includes(i);});
}
function showPhoto(index){
 currentPhoto=index;const [file,caption]=photos[index];
 $('#large-photo').src=`assets/${file}.webp`;$('#large-photo').alt=caption;$('#large-photo').parentElement.classList.toggle('rotate-photo',file==='IMG_4846');$('#photo-caption').textContent=caption;
 $('#photo-count').textContent=`${activeIndices.indexOf(index)+1} / ${activeIndices.length}`;
 document.querySelectorAll('.thumbnails button').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
 if(dialog.open)$('#thumbnails').children[index]?.scrollIntoView({block:'nearest',inline:'nearest'});
}
function movePhoto(step){const position=activeIndices.indexOf(currentPhoto);showPhoto(activeIndices[(position+step+activeIndices.length)%activeIndices.length]);}
function openGallery(index,group='all'){setGalleryGroup(group);showPhoto(index);dialog.showModal();$('#thumbnails').children[index]?.scrollIntoView({block:'nearest',inline:'nearest'});document.body.style.overflow='hidden';}
[{id:'all',title:'전체'},...photoGroups].forEach(g=>{const b=document.createElement('button');b.type='button';b.textContent=g.title;b.dataset.group=g.id;b.addEventListener('click',()=>{setGalleryGroup(g.id);showPhoto(activeIndices[0]);});$('#gallery-filters').append(b);});
photos.forEach(([file,caption],i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`${i+1}번째 사진: ${caption}`);const img=document.createElement('img');img.src=`assets/${file}.webp`;img.alt='';img.loading='lazy';b.append(img);if(file==='IMG_4846')b.classList.add('rotate-photo');b.addEventListener('click',()=>showPhoto(i));$('#thumbnails').append(b);});
document.querySelectorAll('[data-photo]').forEach(b=>b.addEventListener('click',()=>openGallery(Number(b.dataset.photo),b.dataset.group||'all')));
$('#gallery-total').textContent=`${photos.length}장 ↗`;
$('#all-photos').addEventListener('click',()=>openGallery(0));$('#close-gallery').addEventListener('click',()=>dialog.close());
$('#prev-photo').addEventListener('click',()=>movePhoto(-1));$('#next-photo').addEventListener('click',()=>movePhoto(1));
dialog.addEventListener('close',()=>{document.body.style.overflow='';});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();movePhoto(1);}if(e.key==='ArrowLeft'){e.preventDefault();movePhoto(-1);}});
let toastTimer;
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('show');toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3500);}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast('복사했습니다.');}catch{const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();toast(ok?'복사했습니다.':'복사하지 못했습니다. 내용을 길게 눌러 직접 복사해 주세요.');}}
$('#copy-address').addEventListener('click',()=>copyText('경기 여주시 북내면 운촌2길 104'));
const form=$('#request-form');
function todayKorea(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
function refreshDateLimits(){const today=todayKorea();form.elements.start.min=today;form.elements.end.min=form.elements.start.value>today?form.elements.start.value:today;}
refreshDateLimits();
let dateWarningField;
function showDateWarning(message,field){dateWarningField=field;$('#date-warning-text').textContent=message;$('#date-warning').showModal();}
$('#date-warning').addEventListener('close',()=>dateWarningField?.focus());
function isSunday(value){return Boolean(value)&&new Date(`${value}T00:00:00Z`).getUTCDay()===0;}
function handleDateChange(field){
 if(isSunday(field.value)){field.value='';refreshDateLimits();showDateWarning('주일은 이용하실 수 없습니다. 월요일부터 토요일 중에서 선택해 주세요.',field);return;}
 if(field===form.elements.start&&field.value&&(!form.elements.end.value||form.elements.end.value<field.value))form.elements.end.value=field.value;
 refreshDateLimits();
 const {start,end}=form.elements;
 if(start.value&&end.value){const error=validateDates(start.value,end.value,todayKorea());if(error){end.value='';showDateWarning(error,end);}}
}
['start','end'].forEach(name=>form.elements[name].addEventListener('change',()=>handleDateChange(form.elements[name])));
window.addEventListener('focus',refreshDateLimits);
form.addEventListener('input',()=>{$('#message-result').hidden=true;$('#form-error').textContent='';});
function validateDates(start,end,today){if(start<today||end<today)return '오늘 이후의 날짜를 선택해 주세요.';if(end<start)return '종료일은 시작일과 같거나 이후여야 합니다.';const first=new Date(`${start}T00:00:00Z`);const last=new Date(`${end}T00:00:00Z`);const days=Math.round((last-first)/86400000);const untilSunday=(7-first.getUTCDay())%7;if(days>=untilSunday)return '주일은 이용 제외일입니다. 주일이 포함되지 않도록 일정을 선택해 주세요.';return '';}
form.addEventListener('submit',e=>{e.preventDefault();refreshDateLimits();const d=Object.fromEntries(new FormData(form));for(const k of ['church','denomination','contact','phone']){d[k]=d[k].trim();if(!d[k]){$('#form-error').textContent='필수 항목을 입력해 주세요.';form.elements[k].focus();return;}}const error=validateDates(d.start,d.end,todayKorea());if(error){$('#form-error').textContent=error;form.elements.start.focus();return;}if(!/^[+\d\s()-]{8,25}$/.test(d.phone)||d.phone.replace(/\D/g,'').length<8){$('#form-error').textContent='담당자 연락처를 확인해 주세요.';form.elements.phone.focus();return;}
const msg=`[복음산 전인치유센터 이용 문의 / 통화 후 회신]\n\n교회명: ${d.church}\n교단: ${d.denomination}\n담당자: ${d.contact}\n연락처: ${d.phone}\n사용 목적: ${d.purpose}\n이용 일정: ${d.start} ~ ${d.end}\n참석 예정 인원: ${d.people}명\n도착·퇴실 예정: ${d.times.trim()||'통화 시 협의'}\n이용 형태: ${d.stay}\n식사 준비 방법: ${d.meal}\n기타 요청사항: ${d.notes.trim()||'없음'}\n\n통화 후 위 내용으로 회신드립니다. 예약 확정은 전화로 안내 부탁드립니다.`;
$('#message-preview').value=msg;const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);$('#send-message').href=`sms:01047422777${ios?'&':'?'}body=${encodeURIComponent(msg)}`;$('#message-result').hidden=false;$('#message-result').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});toast('문자 내용을 만들었습니다. 아직 전송되지 않았습니다.');});
$('#copy-message').addEventListener('click',()=>copyText($('#message-preview').value));

// A desktop wheel gesture advances one section or one viewport of a long section.
const wheelSections = document.querySelectorAll(
  '#about, #spaces, .facility-group, #guide, #request, #location, .closing, footer'
);
const hasMousePointer = matchMedia('(any-pointer: fine)');
const reduceWheelMotion = matchMedia('(prefers-reduced-motion: reduce)');
let lastWheelAt = -Infinity;
let wheelAnimationEndsAt = 0;

function wheelScrollStops() {
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const maxStep = window.innerHeight * 0.88;
  const stops = [0];

  for (const section of wheelSections) {
    const top = Math.max(0, section.getBoundingClientRect().top + window.scrollY - 24);
    const sectionStop = Math.min(top, maxScroll);
    while (sectionStop - stops.at(-1) > maxStep) {
      stops.push(stops.at(-1) + maxStep);
    }
    if (sectionStop - stops.at(-1) > 20) stops.push(sectionStop);
  }

  if (stops.at(-1) < maxScroll) stops.push(maxScroll);
  return stops;
}

window.addEventListener('wheel', event => {
  if (
    !hasMousePointer.matches || !event.cancelable || event.defaultPrevented || event.ctrlKey ||
    event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
    document.querySelector('dialog[open]') ||
    event.target.closest?.('input, textarea, select, [contenteditable], [role="listbox"]')
  ) return;

  const now = performance.now();
  const startsGesture = now - lastWheelAt > 150;
  lastWheelAt = now;
  const goingDown = event.deltaY > 0;
  const current = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if ((goingDown && current >= maxScroll - 1) || (!goingDown && current <= 1)) return;

  event.preventDefault();
  if (!startsGesture || now < wheelAnimationEndsAt) return;

  const stops = wheelScrollStops();
  const target = goingDown
    ? stops.find(top => top > current + 14) ?? maxScroll
    : stops.findLast(top => top < current - 14) ?? 0;
  wheelAnimationEndsAt = now + (reduceWheelMotion.matches ? 0 : 480);
  window.scrollTo({top: target, behavior: reduceWheelMotion.matches ? 'instant' : 'smooth'});
}, {passive: false});
