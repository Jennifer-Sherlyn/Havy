 function next(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    if (id === 's5') updateTimer();
    if (id === 's-error') startErrorLoading();
    if (id === 's8') typeWriter("Thank you for choosing me every day. You're the best thing in my life...", "final-msg");
}

function checkContract() {
    document.getElementById('b2').disabled = !document.getElementById('c1').checked;
}

function checkTrivia() {
    if (document.getElementById('ans').value.trim() !== "") next('s4');
}

// DNA Scanner
let scan;
let scanProgress = 0;
function startScan() {
    document.getElementById('scan-status').innerText = "Analyzing sweet DNA...";
    scan = setInterval(() => {
        scanProgress += 2;
        document.getElementById('scan-fill').style.width = scanProgress + '%';
        if (scanProgress >= 100) { clearInterval(scan); next('s5'); }
    }, 50);
}
function stopScan() {
    clearInterval(scan);
    scanProgress = 0;
    document.getElementById('scan-fill').style.width = '0%';
    document.getElementById('scan-status').innerText = "Error! Don't let go.";
}

// Counter (Set your date here: Year, Month-1, Day)
function updateTimer() {
    const start = new Date(2025, 5, 10); 
    setInterval(() => {
        const now = new Date();
        const diff = now - start;
        document.getElementById('d').innerText = Math.floor(diff / (1000*60*60*24));
        document.getElementById('h').innerText = Math.floor((diff / (1000*60*60)) % 24);
        document.getElementById('m').innerText = Math.floor((diff / 1000 / 60) % 60);
    }, 1000);
}

// Time Capsule
function openCapsule() {
    document.getElementById('capsule-content').classList.remove('hidden');
    document.getElementById('open-btn').innerText = "Continue";
    document.getElementById('open-btn').onclick = () => next('s-promises');
}

// Reasons
const reasons = ["Your laugh", "Your unconditional support", "The way you care for me", "Your intelligence"];
let curR = 0;
function nextReason() {
    curR++;
    if (curR < reasons.length) document.getElementById('reason-text').innerText = reasons[curR];
    else {
        document.getElementById('next-reason-btn').classList.add('hidden');
        document.getElementById('done-reasons').classList.remove('hidden');
    }
}

// 💌 LOVE LETTER
function openEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.classList.add('opening');
    
    setTimeout(() => {
        envelope.classList.add('hidden');
        document.getElementById('letter-content').classList.remove('hidden');
        startTypingLetter();
    }, 1000);
}

function startTypingLetter() {
    // 📝 CUSTOMIZE YOUR LETTER HERE:
    const letterParagraphs = [
        "From the moment you came into my life, everything changed. Every day by your side is a gift I never stop being grateful for.",
        
        "I love how you make me laugh even on the hardest days. I love the way you look at me, as if I were the most important person in the world.",
        
        "With you, I've learned what true love means. It's not perfect, but it's real, it's honest, and it's ours.",
        
        "I want to keep creating memories with you, sharing dreams, overcoming obstacles, and celebrating every little victory together.",
        
        "Thank you for being my partner, my confidant, my best friend, and my love. You're everything I've always dreamed of and so much more."
    ];
    
    const letterContainer = document.getElementById('letter-text');
    let paragraphIndex = 0;
    
    function typeNextParagraph() {
        if (paragraphIndex < letterParagraphs.length) {
            const p = document.createElement('p');
            p.style.marginBottom = '15px';
            p.style.lineHeight = '1.6';
            letterContainer.appendChild(p);
            
            typeWriterInElement(letterParagraphs[paragraphIndex], p, () => {
                paragraphIndex++;
                setTimeout(typeNextParagraph, 500);
            });
        } else {
            setTimeout(() => {
                document.getElementById('letter-continue').classList.remove('hidden');
            }, 500);
        }
    }
    
    typeNextParagraph();
}

function typeWriterInElement(text, element, callback) {
    let i = 0;
    element.innerHTML = "";
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 30);
        } else if (callback) {
            callback();
        }
    }
    type();
}

// 💌 SURPRISE MESSAGES
const surpriseMessages = [
    "You're the reason I smile every morning. Your love makes every day worthwhile. 💖",
    "I love how you make even the simplest moments special. You're magical. ✨",
    "Thank you for loving me on my good days and bad days. Your patience and understanding mean everything to me. 🥰",
    "With you I've discovered that true love exists. You're my favorite person in the entire universe. 🌟"
];

let openedEnvelopes = [];

function openSurpriseEnvelope(index) {
    if (openedEnvelopes.includes(index)) return;
    
    const envelopes = document.querySelectorAll('.mini-envelope');
    envelopes[index].classList.add('opened');
    openedEnvelopes.push(index);
    
    document.getElementById('surprise-text').innerText = surpriseMessages[index];
    document.getElementById('surprise-message').classList.remove('hidden');
}

function closeSurpriseMessage() {
    document.getElementById('surprise-message').classList.add('hidden');
}

// 🎟️ LOVE COUPONS
function toggleCoupon(couponElement) {
    couponElement.classList.toggle('used');
    const status = couponElement.querySelector('.coupon-status');
    
    if (couponElement.classList.contains('used')) {
        status.innerText = "Redeemed ✓";
        couponElement.style.opacity = "0.6";
    } else {
        status.innerText = "Available";
        couponElement.style.opacity = "1";
    }
}

// 🎮 MINI GAME: CATCH HEARTS
let gameActive = false;
let gameScore = 0;
let gameTimer;
let heartInterval;

function startGame() {
    if (gameActive) return;
    
    gameActive = true;
    gameScore = 0;
    document.getElementById('score').innerText = gameScore;
    document.getElementById('start-game-btn').disabled = true;
    document.getElementById('start-game-btn').innerText = "Playing...";
    document.getElementById('game-area').innerHTML = "";
    
    // Create hearts for 20 seconds
    heartInterval = setInterval(createFallingHeart, 800);
    
    // End game after 20 seconds
    gameTimer = setTimeout(() => {
        endGame();
    }, 20000);
}

function createFallingHeart() {
    const gameArea = document.getElementById('game-area');
    const heart = document.createElement('div');
    heart.className = 'game-heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 90 + '%';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    
    heart.onclick = function() {
        if (!gameActive) return;
        gameScore += 10;
        document.getElementById('score').innerText = gameScore;
        heart.remove();
        
        // Small confetti effect
        confetti({
            particleCount: 20,
            spread: 40,
            origin: { 
                x: parseFloat(heart.style.left) / 100,
                y: 0.3
            }
        });
    };
    
    gameArea.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        if (heart.parentNode) heart.remove();
    }, 5000);
}

function endGame() {
    gameActive = false;
    clearInterval(heartInterval);
    clearTimeout(gameTimer);
    
    document.getElementById('start-game-btn').disabled = false;
    document.getElementById('start-game-btn').innerText = "Play Again";
    document.getElementById('next-game-btn').classList.remove('hidden');
    
    // Message based on score
    if (gameScore >= 150) {
        alert("Amazing! 🎉 You got " + gameScore + " points. You're a champion!");
    } else if (gameScore >= 100) {
        alert("Great job! 😊 You got " + gameScore + " points. Excellent work!");
    } else {
        alert("Good try! 💪 You got " + gameScore + " points. Try again!");
    }
}

// Loading Error
function startErrorLoading() {
    let fill = document.getElementById('error-fill');
    setTimeout(() => {
        fill.style.transition = "width 3s";
        fill.style.width = "99%";
        setTimeout(() => {
            document.getElementById('error-msg').innerText = "SYSTEM BLOCKED";
            document.getElementById('fix-error').classList.remove('hidden');
        }, 3100);
    }, 100);
}
function fixAndContinue() { next('s7'); }

// NO button that runs away
function moveNo() {
    const b = document.getElementById('no');
    b.style.position = 'absolute';
    b.style.left = Math.random() * 80 + 'vw';
    b.style.top = Math.random() * 80 + 'vh';
}

// Confetti and Celebration
function celebrate() {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => next('s8'), 1000);
}

// Typewriter
function typeWriter(txt, el) {
    let i = 0;
    let target = document.getElementById(el);
    target.innerHTML = "";
    function type() {
        if (i < txt.length) { target.innerHTML += txt.charAt(i); i++; setTimeout(type, 60); }
    }
    type();
}

// Automatic heart rain
setInterval(() => {
    const h = document.createElement('div');
    h.classList.add('floating-heart');
    h.innerHTML = '❤️';
    h.style.left = Math.random() * 100 + 'vw';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 5000);
}, 400);
