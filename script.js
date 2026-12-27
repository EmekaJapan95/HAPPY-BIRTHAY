const memories = [
    `HAPPY BIRTHDAY TO YOU, MY FUTURE NEUROSURGEON! ❤️🎂🌹`,
    `Once upon a time, there was the last-born of the class 😂.`,
    `A bright and intelligent girl. A girl who acts like she doesn't know any bad thing at all 😹🤦 (which I know it's not true.)`,
    `Someone I Like teasing, and honestly, I don't even know why 😹. Maybe because she was one of the smallest in the class. Who knows? 😭`,
    `A girl who cries over the tiniest things. Till now, I'm still trying to figure out why you do that 😂. Imagine crying because a teacher didn't mark your test well when you were actually the person with the highest score! Omo! 😂💔`,
    `A girl who doesn't like looking for things. A girl whose ruler was accidentally broken by someone, and she got so angry that she went outside the classroom to sit down like a beggar 😹. Like, WHY?! 😭😒`,
    `A girl who made a boy lose focus just by looking at her 🌚. Omo, Richmond na real mumu oh! 😂`,
    `A girl who loves licking sweets 🍬.`,
    `A girl who doesn't like seeing her classmates doing bad things. And instead of just minding her business, she'll make sure she preaches to the person until they repent. Omo, that day, just get ready to repent! 😂 But me? I no go repent! 😂💔`,
    `A girl whose close friend accidentally removed the rope on her Bible, and she got so angry that they had to buy glue just to fix it. 😭😂`,
    `A girl who will give you the full history of how she got something if you mistakenly spoil or misplace any of her belongings. 😂 Omo, the explanation no get part two! 😹`,
    `My future neurosurgeon! 🥹❤️`,
    `A girl who doesn't like leading during assembly 😅.`,
    `A girl who is so flexible that even her wrist can rotate 360° like say bone no dey there! 😭😂`,
    `A girl I once told that I would take out on an ice cream date, and her response was, "God forbid!" 😭💔 Like, what did I do to deserve that?!`,
    `A girl who cannot fry plantain! 😭 Omo, even my last born sabi fry plantain, but you? You will just burn the whole thing! 😂💔 And when they asked you what happened, you said you had forgotten how to fry plantain. Like, how do you forget such a thing?! 😭`,
    `A girl who loves school more than anything. Omo, even when she's not feeling well, she'll still find her way to school. 🤦😂`,
    `A girl who hates seeing Adam's apple. One day, I go carry that thing come put for your mouth make you chop am! 😭😂`,
    `A girl who likes biting people like say she be dog. 🤦😂`,
    `A girl with the longest hair in the school. A girl who doesn't even look like her age. I honestly don't know where you keep getting all that height from, but one thing is certain: you will never grow taller than me! Keep that in mind! 😭😂`,
    `A girl I once told that I would marry her sister with 50 naira, and she told me to bring ₦1 million. Omo, gold digger! 😂💔`,
    `Abeg, make sure you enter school and become a doctor so I can proudly brag that I have a friend who is a doctor. 🥹❤️`,
    `And if I be a man of God, which I know I am, I pray you get married at the age of 20. But, if you reach that age and you're still not married, just call me. I'll come and marry you! 😂`,
    `And you already know how much I'm paying for your bride price: just ₦50! 😂💔 Abeg, no complain oh! And don't forget our agreement: 12 children! 🤝😭`
];
const serious = [
    `But seriously, don't mind all these things I've written. 😂❤️`,
    `The truth is,i'm just jobless so I decided to put all these memories together and write you a birthday letter. Because sometimes, the best gifts aren't the ones you buy but the memories and laughter you share with someone, even though I can't write down all the things that happened during secondary school. 🥹❤️`,
    `I hope you never lose that beautiful, intelligent, funny and unique personality of yours. Keep being the amazing person you are. Keep chasing your dreams, keep making mummy and daddy proud, and most importantly, never stop being yourself. most importantly no do FRUAD (YAHOO) its a bad thing and it will not take u anywhere if u want to make money make it legally not iligally say no to FRUAD if ur caught u will be sent to jail. and as a good friend i will come and give u food there  `,
    `I pray that God blesses you with good health, happiness, wisdom, favour and everything your heart desires. May you continue to grow in grace, knowledge and prosperity. May this new chapter of your life bring you countless reasons to smile, beautiful opportunities and unforgettable memories.`,
    `And please, don't forget that your future neurosurgeon journey is waiting for you. I still have a brain for you to fix! 😭😂❤️`
];

// The uploaded memories are placed between parts of the letter so they appear as you read.
const media = [
    { after: 4, type: "image", src: "class-memory-1.jpg", caption: "One of those memories worth keeping forever ❤️", side: "right" },
    { after: 10, type: "image", src: "assets/class-memory-2.jpg", caption: "The memories, the people, the good times 🥹", side: "left" },
    { after: 17, type: "video", src: "assets/birthday-memory.mp4", caption: "A little video memory — press play for the full moment 🎬❤️", side: "right" }
];

function addMemory(container, text) {
    const div = document.createElement("div"); div.className = "memory";
    const p = document.createElement("p"); p.textContent = text;
    div.appendChild(p); container.appendChild(div);
}
function addMedia(container, item) {
    const fig = document.createElement("figure"); fig.className = "memory-media " + item.side;
    const el = document.createElement(item.type === "video" ? "video" : "img");
    el.src = item.src;
    if (item.type === "video") { el.controls = true; el.playsInline = true; el.preload = "metadata"; el.muted = true; el.setAttribute("aria-label", item.caption); }
    else { el.alt = item.caption; el.loading = "lazy"; }
    el.addEventListener("click", () => openLightbox(item));
    const tag = document.createElement("span"); tag.className = "float-label"; tag.textContent = item.type === "video" ? "🎬" : "📸";
    const cap = document.createElement("figcaption"); cap.textContent = item.caption;
    fig.append(el, tag, cap); container.appendChild(fig);
}
const memoryBox = document.getElementById("memories");
memories.forEach((m, i) => {
    addMemory(memoryBox, m);
    media.filter(x => x.after === i + 1).forEach(x => addMedia(memoryBox, x));
});
const seriousBox = document.getElementById("serious");
serious.forEach(m => addMemory(seriousBox, m));

let observer;
function watchReveal() {
    observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                if (entry.target.matches(".memory-media")) {
                    const v = entry.target.querySelector("video");
                    if (v) { v.play().catch(() => { }); }
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: .12 });
    document.querySelectorAll(".memory,.memory-media").forEach(el => observer.observe(el));
}
document.getElementById("openBtn").addEventListener("click", () => {
    document.getElementById("opening").style.display = "none";
    document.getElementById("letter").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    watchReveal();
});
function openLightbox(item) {
    const box = document.getElementById("lightbox"), content = document.getElementById("lightboxContent");
    content.replaceChildren();
    const el = document.createElement(item.type === "video" ? "video" : "img");
    el.src = item.src;
    if (item.type === "video") { el.controls = true; el.autoplay = true; el.playsInline = true; }
    else el.alt = item.caption;
    content.appendChild(el); box.classList.add("open");
}
function closeLightbox() {
    const box = document.getElementById("lightbox");
    box.classList.remove("open");
    document.getElementById("lightboxContent").replaceChildren();
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

function heart() {
    const h = document.createElement("span"); h.className = "heart";
    h.textContent = ["❤️", "💕", "💗", "🌹", "✨", "💖"][Math.floor(Math.random() * 6)];
    h.style.left = Math.random() * 100 + "vw"; h.style.fontSize = (15 + Math.random() * 18) + "px";
    h.style.animationDuration = (6 + Math.random() * 5) + "s"; document.body.appendChild(h);
    setTimeout(() => h.remove(), 12000);
}
setInterval(heart, 650);
function celebrate() {
    const symbols = ["🎉", "🎊", "❤️", "🌹", "💖", "✨", "🎂", "🥳"];
    for (let i = 0; i < 90; i++)setTimeout(() => {
        const c = document.createElement("span"); c.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        c.style.cssText = `position:fixed;left:${Math.random() * 100}vw;top:-35px;font-size:25px;z-index:30;pointer-events:none`;
        document.body.appendChild(c);
        const duration = 2200 + Math.random() * 1800;
        c.animate([{ transform: "translateY(0) rotate(0)", opacity: 1 }, { transform: `translateY(${innerHeight + 80}px) rotate(700deg)`, opacity: 0 }], { duration, easing: "ease-in" });
        setTimeout(() => c.remove(), duration);
    }, i * 22);
}
document.getElementById("celebrateBtn").addEventListener("click", celebrate);