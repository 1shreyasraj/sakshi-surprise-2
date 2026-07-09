let entered = "";

const correctPass = "2002";

function showPage(id){

document.querySelectorAll(".page")
.forEach(page=>{
page.classList.remove("active");
});

document.getElementById(id)
.classList.add("active");
createPageEmojiBlasts(id);

if(id==="page4"){
setupGallerySwipe();
createStickersHearts();
}

if(id==="page5"){
startLetter();
}
if(id==="page6"){
	createHugEmojis();
}
// stop collage collision if leaving page10
const existingColl=document.querySelector('.collage-container');
if(existingColl && existingColl._collisionInterval && id !== 'page10'){
	clearInterval(existingColl._collisionInterval);
	existingColl._collisionInterval = null;
}
if(id === 'page10'){
	initCollageCollision();
}
if(id==="page2"){ 
setupKeypadDrag();
setupPasscodeKeyboard();
} else {
removePasscodeKeyboard();
}
}

function addNum(num, event){

if(entered.length>=4){
return;
}

entered += num;

document.getElementById(
"d"+entered.length
).innerHTML="●";

// Heart burst effect from clicked button, fallback to default burst
if(event && event.target){
createHeartBurstFromButton(event.target);
} else {
createHeartBurst();
}

if(entered===correctPass){

setTimeout(()=>{
showPage("page3");
},1000);

}
else if(entered.length===4){

setTimeout(()=>{
showWrongPassword();
clearPass();
},1000);

}
}

function clearPass(){

entered="";

for(let i=1;i<=4;i++){

document.getElementById(
"d"+i
).innerHTML="○";

}
}

const letterText =

`Dear Sakshi ❤️,

Happy Birthday.

Thank you for every memory, every smile, every laugh, and every beautiful moment we shared together.

You brought happiness into my life in ways you may never fully realize. Some conversations become memories, and some memories become a part of us forever.

No matter where life takes us, you will always have a special place in my heart.

I miss you deeply, dear Sakshi.

Today, I want to wish you happiness, success, good health, and countless reasons to smile.

May every dream you have come true.

Whatever happens, I will always be grateful for the time we spent together.

I Miss You ❤️

With warmth and affection,

❤️ Shreyas ❤️`;

let started=false;

function startLetter(){

if(started) return;

started=true;

let i=0;

let box=
document.getElementById(
"typewriter"
);

let timer=setInterval(()=>{

box.innerHTML +=
letterText.charAt(i);

i++;

if(i>=letterText.length){
clearInterval(timer);
}

},80);

}

function createHeartBurstFromButton(button){
const emojis=["❤️","💖","💕","💗","�","💞","❣️"];
const rect=button.getBoundingClientRect();
const centerX=rect.left+rect.width/2;
const centerY=rect.top+rect.height/2;

for(let i=0;i<8;i++){
const heart=document.createElement("div");
heart.classList.add("heart-burst");
heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];
heart.style.position="fixed";
heart.style.left=centerX+"px";
heart.style.top=centerY+"px";
heart.style.fontSize=(25+Math.random()*30)+"px";
const angle=(Math.PI*2*i)/8;
const distance=200;
const tx=Math.cos(angle)*distance;
const ty=Math.sin(angle)*distance;
heart.style.setProperty("--tx",tx+"px");
heart.style.setProperty("--ty",ty+"px");
document.body.appendChild(heart);
setTimeout(()=>{heart.remove();},1500);
}
}

function createHeartBurst(){
const emojis=["❤️","💖","💕","💗","�","💞","❣️"];
for(let i=0;i<8;i++){
const heart=document.createElement("div");
heart.classList.add("heart-burst");
heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];
heart.style.left=(40+Math.random()*20)+"%";
heart.style.top="60%";
heart.style.fontSize=(25+Math.random()*30)+"px";
heart.style.setProperty("--tx",(Math.random()-0.5)*200+"px");
heart.style.setProperty("--ty",-200-Math.random()*100+"px");
document.getElementById("page2").appendChild(heart);
setTimeout(()=>{heart.remove();},1500);
}
}

function createPageEmojiBlasts(id){
	const pagesWithBurst = ['page1','page3','page4'];
	if(!pagesWithBurst.includes(id)) return;
	const emojis = ["❤️","💖","💕","💗","💝","💞","❣️","🌸","🌹","💐","✨"];
	const page = document.getElementById(id);
	if(!page) return;
	for(let i=0;i<3;i++){
		const emoji = document.createElement('div');
		emoji.className='page-emoji-burst';
		emoji.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];
		emoji.style.position='absolute';
		emoji.style.left = (10 + Math.random()*75) + '%';
		emoji.style.top = (10 + Math.random()*65) + '%';
		emoji.style.fontSize = (26 + Math.random()*22) + 'px';
		emoji.style.opacity = '1';
		page.appendChild(emoji);
		setTimeout(()=>emoji.remove(), 2200 + Math.random()*800);
	}
}

// Ask why on NO
function askWhyNo(){
	document.getElementById('noModal').classList.remove('hidden');
}

function closeNoModal(){
	const modal=document.getElementById('noModal');
	modal.classList.add('hidden');
}

function showWrongPassword(){
	const sadEmojis=["😢","😭","😞","😔"];
	const page2=document.getElementById("page2");

	const msg=document.createElement('div');
	msg.className='try-again-msg';
	msg.textContent='Please try again 😭';
	page2.appendChild(msg);
	setTimeout(()=>msg.remove(),1800);

	const cryingEmoji=document.createElement("div");
	cryingEmoji.classList.add("crying-emoji");
	cryingEmoji.innerHTML="😭";
	page2.appendChild(cryingEmoji);

	for(let i=0;i<6;i++){
		const sadEmoji=document.createElement("div");
		sadEmoji.classList.add("sad-burst");
		sadEmoji.innerHTML=sadEmojis[Math.floor(Math.random()*sadEmojis.length)];
		sadEmoji.style.left=(35+Math.random()*30)+"%";
		sadEmoji.style.top=(55+Math.random()*20)+"%";
		sadEmoji.style.fontSize=(22+Math.random()*20)+"px";
		sadEmoji.style.setProperty("--tx",(Math.random()-0.5)*180+"px");
		sadEmoji.style.setProperty("--ty",-180-Math.random()*60+"px");
		page2.appendChild(sadEmoji);
		setTimeout(()=>{sadEmoji.remove();},2200);
	}

	setTimeout(()=>{cryingEmoji.remove();},2200);
}

function createHeart(){
	const activePage = document.querySelector('.page.active');
	if(!activePage) return;
	const pageId = activePage.id;
	if(pageId === 'page10' && Math.random() > 0.75) return;
	const emojis = ["❤️","💖","💕","💗","💝","💞","❣️","🌸","🌹","💐","💌"];
	const count = pageId === 'page10' ? 1 : 3;
	for(let i=0;i<count;i++){
		const heart = document.createElement('div');
		heart.classList.add('heart');
		heart.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];
		heart.style.left = Math.max(2, Math.min(96, 4 + Math.random()*92)) + 'vw';
		heart.style.top = 'calc(100vh - 12px)';
		heart.style.fontSize = (18 + Math.random()*28) + 'px';
		heart.style.animationDuration = (4 + Math.random()*3) + 's';
		heart.style.opacity = pageId === 'page10' ? '0.65' : '0.94';
		heart.style.setProperty('--dx', (Math.random()-0.5)*35 + 'px');
		document.body.appendChild(heart);
		setTimeout(()=>{ heart.remove(); }, 9500);
	}
}

function initCollageCollision(){
	const container = document.querySelector('.collage-container');
	if(!container) return;
	const items = Array.from(container.querySelectorAll('.collage-item'));
	if(!items.length) return;
	items.forEach(it=> it.style.zIndex = 5);
	// clear existing interval if any
	if(container._collisionInterval) clearInterval(container._collisionInterval);
	container._collisionInterval = setInterval(()=>{
		const selected = items.sort(()=>0.5-Math.random()).slice(0,3);
		selected.forEach((item, index) => {
			const dx = (Math.random()-0.5)*80;
			const dy = (Math.random()-0.5)*80;
			const rot = (Math.random()-0.5)*18;
			item.style.animation = 'none';
			item.style.transition = 'transform 0.25s ease-out';
			item.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
			item.style.zIndex = 20 + index;
		});
		setTimeout(()=>{
			selected.forEach(item => {
				item.style.transform='';
				item.style.zIndex = 5;
				setTimeout(()=>{
					item.style.transition = '';
					item.style.animation = '';
				}, 260);
			});
		},700);
	},1100);
}

let lastSwipeTime=0;
let touchStartX=0;

function setupGallerySwipe(){
const gallery=document.getElementById("gallery");
if(!gallery) return;

gallery.addEventListener("touchstart",e=>{
touchStartX=e.touches[0].clientX;
});

gallery.addEventListener("touchend",e=>{
const touchEndX=e.changedTouches[0].clientX;
if(Math.abs(touchEndX-touchStartX)>50){
const now=Date.now();
if(now-lastSwipeTime>300){
lastSwipeTime=now;
createSwipeHearts();
}
}
});

gallery.addEventListener("scroll",e=>{
const now=Date.now();
if(now-lastSwipeTime>500){
lastSwipeTime=now;
createSwipeHearts();
}
});
}

function createSwipeHearts(){
const emojis=["❤️","💖","💕","💗","�","💞","❣️"];
for(let i=0;i<6;i++){
const heart=document.createElement("div");
heart.classList.add("heart-burst");
heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];
heart.style.position="fixed";
heart.style.left=(30+Math.random()*40)+"%";
heart.style.top="60%";
heart.style.fontSize=(20+Math.random()*25)+"px";
heart.style.setProperty("--tx",(Math.random()-0.5)*250+"px");
heart.style.setProperty("--ty",-250-Math.random()*100+"px");
heart.style.zIndex="999";
document.body.appendChild(heart);
setTimeout(()=>{heart.remove();},1500);
}
}

function createStickersHearts(){
const page4=document.getElementById("page4");
if(!page4) return;
const emojis=["❤️","💖","💕","💝","💞"];
for(let i=0;i<4;i++){
setTimeout(()=>{
const heart=document.createElement("div");
heart.classList.add("bouncing-heart-from-sticker");
heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];
heart.style.fontSize=(25+Math.random()*20)+"px";
page4.appendChild(heart);
setTimeout(()=>{heart.remove();},2000);
},i*300);
}

}

function createHugEmojis(){
	const container=document.getElementById('hugEmojis');
	if(!container) return;
	container.innerHTML='';
	const emojis=['🤗','💖','💞','💕','✨','💝'];
	for(let i=0;i<6;i++){
		const e=document.createElement('div');
		e.className='moving-hug-emoji';
		e.textContent = emojis[i%emojis.length];
		e.style.left=(10 + Math.random()*80)+'%';
		e.style.top=(30 + Math.random()*40)+'%';
		e.style.fontSize=(28+Math.random()*36)+'px';
		container.appendChild(e);
		setTimeout(()=>{e.remove();},6000);
	}
}

function handleWillYou(yes){
	if(yes){
		showPage('page9');
		return;
	}
	const page8=document.getElementById('page8');
	const sticker=document.createElement('div');
	sticker.className='shared-sticker';
	sticker.innerHTML='<img src="sticker_no.svg" alt="sticker" />';
	page8.appendChild(sticker);
	setTimeout(()=>sticker.remove(),2400);
	askWhyNo();
	page8.addEventListener('click',()=>askWhyNo(),{once:true});
}
 

let passcodeKeyboardListener = null;

function setupPasscodeKeyboard(){
removePasscodeKeyboard();
passcodeKeyboardListener = function(e){
const key = e.key;
if(/^[0-9]$/.test(key)){
addNum(key);
e.preventDefault();
}
if(key === "Backspace" || key === "Delete"){
clearPass();
e.preventDefault();
}
};
document.addEventListener("keydown", passcodeKeyboardListener);
}

function removePasscodeKeyboard(){
if(passcodeKeyboardListener){
 document.removeEventListener("keydown", passcodeKeyboardListener);
 passcodeKeyboardListener = null;
}
}

let keypadDragState={
isDragging:false,
offsetX:0,
offsetY:0,
startX:0,
startY:0
};

function setupKeypadDrag(){
const keypad=document.getElementById("keypad");
if(!keypad) return;

keypad.addEventListener("touchstart",(e)=>{
keypadDragState.isDragging=true;
keypadDragState.startX=e.touches[0].clientX;
keypadDragState.startY=e.touches[0].clientY;
const rect=keypad.getBoundingClientRect();
keypadDragState.offsetX=rect.left-e.touches[0].clientX;
keypadDragState.offsetY=rect.top-e.touches[0].clientY;
keypad.style.cursor="grabbing";
});

document.addEventListener("touchmove",(e)=>{
if(!keypadDragState.isDragging) return;
const newX=e.touches[0].clientX+keypadDragState.offsetX;
const newY=e.touches[0].clientY+keypadDragState.offsetY;
keypad.style.position="fixed";
keypad.style.left=newX+"px";
keypad.style.top=newY+"px";
keypad.style.transform="none";
});

document.addEventListener("touchend",()=>{
keypadDragState.isDragging=false;
keypad.style.cursor="grab";
});

keypad.addEventListener("mousedown",(e)=>{
keypadDragState.isDragging=true;
keypadDragState.startX=e.clientX;
keypadDragState.startY=e.clientY;
const rect=keypad.getBoundingClientRect();
keypadDragState.offsetX=rect.left-e.clientX;
keypadDragState.offsetY=rect.top-e.clientY;
keypad.style.cursor="grabbing";
});

document.addEventListener("mousemove",(e)=>{
if(!keypadDragState.isDragging) return;
const newX=e.clientX+keypadDragState.offsetX;
const newY=e.clientY+keypadDragState.offsetY;
keypad.style.position="fixed";
keypad.style.left=newX+"px";
keypad.style.top=newY+"px";
keypad.style.transform="none";
});

document.addEventListener("mouseup",()=>{
keypadDragState.isDragging=false;
keypad.style.cursor="grab";
});
}

setInterval(
createHeart,
250
);
