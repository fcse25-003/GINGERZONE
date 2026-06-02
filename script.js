// ================= GINGERZONE CORE APPLICATION ENGINE =================

// --- 1. CONFIGURATIONS & MOCK DATA ---
const MOCK_PROFILES = [
    {
        id: 'prof-chloe',
        name: 'Chloe',
        age: 22,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=340&q=80',
        bio: 'Techno DJ 🎧, retro collector, and iced latte addict. Swipe right if you are ready to explore the neon city under midnight! ✨💜',
        tags: ['🎵 Techno', '☕ Coffee', '🎨 Vinyl'],
        replies: [
            "Hey! Saw your profile vibe and immediately swiped. What tracks are you listening to right now?",
            "No way! That is awesome. We should definitely go vinyl hunting sometime.",
            "I am actually playing a secret set this Friday, you should totally come as my VIP guest!"
        ]
    },
    {
        id: 'prof-dorian',
        name: 'Dorian',
        age: 25,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=340&q=80',
        bio: 'UI Designer & amateur bouldering climber 🧗. I spend way too much time selecting custom gradients and drinking cold brew. Let\'s play a round of Truth or Dare!',
        tags: ['💻 Code', '🧗 Bouldering', '🍕 Foodie'],
        replies: [
            "What's up! Glad we matched. Truth or Dare: Have you ever sent a text to the completely wrong person?",
            "Haha, classic! That is hilarious. Your turn to ask me something now.",
            "Honestly, we should grab some tacos and design a website together. Perfect date?"
        ]
    },
    {
        id: 'prof-elena',
        name: 'Elena',
        age: 24,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=340&q=80',
        bio: 'Wanderlust explorer ✈️. Just came back from backpacking across Japan. Looking for a partner in crime to explore hidden coffee shops and rooftops.',
        tags: ['✈️ Travel', '🍜 Ramen', '🍿 Cinema'],
        replies: [
            "Konnichiwa! 🌸 Your profile looked super chill. If you could fly anywhere tonight, where would you go?",
            "Ooh, Tokyo is magical! You would love the cyberpunk vibes of Akihabara at night.",
            "Let\'s make a deal: we grab ramen this weekend and exchange backpacking horror stories!"
        ]
    },
    {
        id: 'prof-marcus',
        name: 'Marcus',
        age: 27,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=340&q=80',
        bio: 'Personal trainer & local indie band bassist 🎸. Gym by day, rock n roll by night. Let\'s swap playlists or find some good live music.',
        tags: ['💪 Fitness', '🎸 Bass', '🍔 CheatDay'],
        replies: [
            "Yo! Awesome to match with you. What kind of music gets you pumped in the morning?",
            "Bass players do it better, trust me! 🎸 Let\'s hit a concert soon.",
            "I\'m wrapping up band practice in an hour. Hit me with a truth or a dare!"
        ]
    },
    {
        id: 'prof-violet',
        name: 'Violet',
        age: 23,
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=340&q=80',
        bio: 'Aesthetic blogger & plant mother 🌿. I love stargazing, neon art galleries, and writing short mystery stories. Tell me a secret!',
        tags: ['🌿 Plants', '🔮 Astrology', '📚 Writing'],
        replies: [
            "Hey stranger! 💫 Did you know you look like a total Amethyst theme person?",
            "Haha, my plants are literally taking over my living room. Send help!",
            "Tell me an anonymous secret. I won't tell anyone, promise! 🤫"
        ]
    }
];

const GAME_PROMPTS = {
    classic: {
        truth: [
            "What is the most embarrassing song on your Spotify playlist?",
            "Have you ever lied to get out of a bad date?",
            "What was your first impression of GINGERZONE?",
            "If you could trade lives with someone for a day, who would it be?",
            "What is a secret crush you've never told anyone about?"
        ],
        dare: [
            "Send a screenshot of your most recent search history to your best friend.",
            "Text your crush and say: 'GINGERZONE told me to tell you that you are cute.'",
            "Try to lick your elbow.",
            "Do your best runway model walk across the room.",
            "Show the last photo in your camera roll."
        ]
    },
    party: {
        truth: [
            "Have you ever snooped through someone's phone?",
            "What is the most childish thing you still do?",
            "Have you ever gone skinny dipping?",
            "What is the worst advice you have ever given someone?",
            "What is the most ridiculous reason you've broken up with someone?"
        ],
        dare: [
            "Let another player post whatever they want on your social media story.",
            "Eat a spoonful of hot sauce or mustard.",
            "Talk in a foreign accent for the next 3 rounds of the game.",
            "Do 20 squats right now.",
            "Call a random contact and sing 'Happy Birthday' to them."
        ]
    },
    extreme: {
        truth: [
            "What is the biggest secret you've kept from your parents?",
            "Have you ever walked in on someone in the bathroom?",
            "What is the most scandalous thing you have done in public?",
            "Who in this room/chat would you choose if you had to date one person?",
            "Have you ever cheated on a test or a game and got away with it?"
        ],
        dare: [
            "Do a plank for a solid 2 minutes without stopping.",
            "Send an anonymous spicy message to the 3rd contact on your list.",
            "Bite into a raw lemon slice without making a face.",
            "Let someone draw a funny tattoo on your arm with a permanent marker.",
            "Whisper a dark secret to the person sitting closest to you."
        ]
    }
};

// Nested sequential stories structures (representation of user bubble slides)
const MOCK_STORIES = [
    {
        username: 'Chloe',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
        slides: [
            { text: 'Playing tonight at Nebula Bar! 🎧💜', bg: 'story-bg-1', time: '2h ago' },
            { text: 'Set list is ready. Deep techno vibes inbound! 🚀🌊', bg: 'story-bg-3', time: '1h ago' }
        ]
    },
    {
        username: 'Dorian',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        slides: [
            { text: 'Just sent an extreme dare to Chloe. Will she do it? 🃏😅', bg: 'story-bg-2', time: '4h ago' }
        ]
    },
    {
        username: 'Elena',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        slides: [
            { text: 'Stuck in transit, dreaming of warm ramen 🍜✈️', bg: 'story-bg-3', time: '5h ago' }
        ]
    },
    {
        username: 'Marcus',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
        slides: [
            { text: 'New bass lines sounding heavy in the studio! 🎸🔥', bg: 'story-bg-4', time: '7h ago' }
        ]
    }
];

// --- 2. GLOBAL CONTROLLERS ---
let activeUser = null;
let currentDeckIndex = 0;
let activeChatMatchId = null;
let activeGameDifficulty = 'classic';
let activeStoryBgClass = 'story-bg-1';
let activeStoryUserIndex = 0;
let activeStorySlideIndex = 0;
let storyTimer = null;
let storyProgress = 0;
const STORY_DURATION = 5000; // 5 seconds

// --- 3. THEME TOGGLING AND REINITIALIZATION ---
function initApp() {
    // 1. Sync theme from localStorage
    const savedTheme = localStorage.getItem('gingerzone_theme') || 'nebula';
    document.body.setAttribute('data-theme', savedTheme);

    // Sync active theme selector buttons on current page
    const themeDots = document.querySelectorAll('.theme-dot');
    themeDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.classList.contains(savedTheme)) {
            dot.classList.add('active');
        }
    });

    // 2. Fetch session user
    activeUser = JSON.parse(localStorage.getItem('gingerzone_current_user'));
}

function switchTheme(themeName, event) {
    if (event) {
        event.stopPropagation();
    }
    // Set theme
    localStorage.setItem('gingerzone_theme', themeName);
    document.body.setAttribute('data-theme', themeName);

    // Sync active classes
    const themeDots = document.querySelectorAll('.theme-dot');
    themeDots.forEach(dot => {
        dot.classList.remove('active');
        if (dot.classList.contains(themeName)) {
            dot.classList.add('active');
        }
    });
}

function logout() {
    localStorage.removeItem('gingerzone_current_user');
    alert("Logged out successfully. See you in the zone!");
    window.location.href = "index.html";
}

// --- 4. DASHBOARD GENERAL LAYOUT CONTROLLERS ---
function loadDashboard() {
    if (!activeUser) return;

    // Greeting elements
    document.getElementById('sidebar-username').innerText = activeUser.username;
    document.getElementById('sidebar-avatar').innerText = activeUser.username.substring(0, 2).toUpperCase();
    document.getElementById('greeting-username').innerText = `Hello, ${activeUser.username}! 👋`;

    // Share link display URL builder
    const anonUrlLabel = document.getElementById('anon-share-url');
    if (anonUrlLabel) {
        const publicUrl = window.location.origin + window.location.pathname.replace('dashboard.html', 'anonymous.html') + `?to=${activeUser.username}`;
        anonUrlLabel.innerText = publicUrl;
    }

    // 1. Stories setup
    renderStoriesBar();

    // 2. Matches swipe cards deck setup
    renderSwiperDeck();

    // 3. Render active chats and match bubbles (including global lobby chat!)
    renderMatchesChatList();

    // 4. Render anonymous inbox list
    renderAnonymousInbox();

    // 5. Check if URL has ?tab= parameter to switch immediately
    const urlParams = new URLSearchParams(window.location.search);
    const targetTab = urlParams.get('tab');
    if (targetTab) {
        const matchingMenuItem = document.querySelector(`.menu-item[onclick*="'${targetTab}'"]`);
        if (matchingMenuItem) {
            switchDashboardTab(targetTab, matchingMenuItem);
        }
    }
}

function switchDashboardTab(tabId, menuItem) {
    // Hide all tab panels
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));

    // Deactivate all sidebar items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));

    // Activate selected panel and item
    const selectedContent = document.getElementById(`tab-${tabId}`);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
    if (menuItem) {
        menuItem.classList.add('active');
    }

    // Special: clean active animations or stop timers if leaving stories
    if (tabId !== 'stories') {
        closeStoryViewer();
    }
}

// --- 5. NESTED STORIES & STATUS BUBBLES PORTAL ---
function renderStoriesBar() {
    const storiesBar = document.getElementById('dashboard-stories-bar');
    const storiesGrid = document.getElementById('stories-grid-container');
    if (!storiesBar) return;

    // Fetch existing stories from memory or fallback
    let userStories = JSON.parse(localStorage.getItem('gingerzone_active_stories'));

    // Save in storage if not already there
    if (!userStories) {
        userStories = MOCK_STORIES;
        localStorage.setItem('gingerzone_active_stories', JSON.stringify(MOCK_STORIES));
    }

    // 1. Top bar bubbles rendering
    storiesBar.innerHTML = '';
    
    // Always include a "Add Story" bubble at start
    const addBubble = document.createElement('div');
    addBubble.className = 'story-node';
    addBubble.onclick = () => switchDashboardTab('stories', document.querySelector('[onclick*="stories"]'));
    addBubble.innerHTML = `
        <div class="story-avatar-wrap" style="background: var(--panel-border);">
            <div class="story-avatar" style="background: rgba(255, 255, 255, 0.05); font-size: 1.5rem;">+</div>
        </div>
        <div class="story-name">Add Story</div>
    `;
    storiesBar.appendChild(addBubble);

    userStories.forEach((st, idx) => {
        if (st.slides && st.slides.length > 0) {
            const node = document.createElement('div');
            node.className = 'story-node';
            node.onclick = () => openStoryViewer(idx);
            node.innerHTML = `
                <div class="story-avatar-wrap">
                    <img src="${st.avatar}" class="story-avatar" alt="${st.username}">
                </div>
                <div class="story-name">${st.username}</div>
            `;
            storiesBar.appendChild(node);
        }
    });

    // 2. Feed cards grid in stories tab (shows newest slide of each user)
    if (storiesGrid) {
        storiesGrid.innerHTML = '';
        userStories.forEach((st, idx) => {
            if (st.slides && st.slides.length > 0) {
                // Get newest slide (last in array)
                const lastSlide = st.slides[st.slides.length - 1];
                
                const gridCard = document.createElement('div');
                gridCard.className = `feature-card glass-panel ${lastSlide.bg}`;
                gridCard.style.padding = '30px 20px';
                gridCard.style.display = 'flex';
                gridCard.style.flexDirection = 'column';
                gridCard.style.justifyContent = 'space-between';
                gridCard.style.height = '240px';
                gridCard.style.cursor = 'pointer';
                gridCard.onclick = () => openStoryViewer(idx);

                gridCard.innerHTML = `
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <img src="${st.avatar}" style="width: 32px; height: 32px; border-radius: 50%; border: 1px solid white;">
                        <span style="font-weight: 600; font-size: 0.85rem;">@${st.username}</span>
                    </div>
                    <div style="font-family: 'Outfit', sans-serif; font-size: 1.1rem; font-weight: bold; margin: 20px 0; text-align: center; text-shadow: 0 2px 8px rgba(0,0,0,0.5);">
                        "${lastSlide.text}"
                    </div>
                    <div style="font-size: 0.72rem; color: rgba(255,255,255,0.7); text-align: right;">
                        ${lastSlide.time} (${st.slides.length} slides)
                    </div>
                `;
                storiesGrid.appendChild(gridCard);
            }
        });
    }
}

function selectStoryBg(bgClass, element) {
    activeStoryBgClass = bgClass;
    const items = document.querySelectorAll('.story-bg-option');
    items.forEach(it => it.classList.remove('active'));
    element.classList.add('active');
}

function createCustomStory() {
    const textInput = document.getElementById('story-status-text');
    const text = textInput.value.trim();

    if (!text) {
        alert("Please write a status message to publish!");
        return;
    }

    let userStories = JSON.parse(localStorage.getItem('gingerzone_active_stories')) || MOCK_STORIES;

    // Look if user already has a story bubble
    let existingStory = userStories.find(st => st.username.toLowerCase() === activeUser.username.toLowerCase());

    const newSlide = {
        text: text,
        bg: activeStoryBgClass,
        time: 'Just now'
    };

    if (existingStory) {
        existingStory.slides.push(newSlide);
    } else {
        // Create new bubble
        const newStory = {
            username: activeUser.username,
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
            slides: [newSlide]
        };
        userStories.unshift(newStory);
    }

    localStorage.setItem('gingerzone_active_stories', JSON.stringify(userStories));

    // Clear input
    textInput.value = '';
    alert("Your thoughts have been appended to your GINGERZONE story bubble!");

    // Rerender stories
    renderStoriesBar();
}

function openStoryViewer(userIndex) {
    const overlay = document.getElementById('story-viewer-overlay');
    if (!overlay) return;

    const stories = JSON.parse(localStorage.getItem('gingerzone_active_stories')) || MOCK_STORIES;
    if (userIndex < 0 || userIndex >= stories.length) return;

    activeStoryUserIndex = userIndex;
    activeStorySlideIndex = 0;
    overlay.style.display = 'flex';

    renderStorySlide();
}

function renderStorySlide() {
    const stories = JSON.parse(localStorage.getItem('gingerzone_active_stories')) || MOCK_STORIES;
    const userStory = stories[activeStoryUserIndex];
    const slide = userStory.slides[activeStorySlideIndex];

    // Reset progress
    clearInterval(storyTimer);
    storyProgress = 0;

    // Header info
    document.getElementById('viewer-profile-avatar').style.backgroundImage = `url(${userStory.avatar})`;
    document.getElementById('viewer-profile-avatar').innerText = ''; // clear initial fallback text
    document.getElementById('viewer-profile-name').innerText = userStory.username;
    document.getElementById('viewer-story-timestamp').innerText = slide.time;

    // Background & text content
    const bgContainer = document.getElementById('viewer-story-background');
    bgContainer.className = 'story-viewer-bg ' + slide.bg;
    document.getElementById('viewer-story-text').innerText = `"${slide.text}"`;

    // Segment progress bars loader
    const segmentBar = document.getElementById('story-timer-segments');
    segmentBar.innerHTML = '';
    
    userStory.slides.forEach((_, sIdx) => {
        const seg = document.createElement('div');
        seg.className = 'timer-segment';
        
        const prog = document.createElement('div');
        prog.className = 'timer-progress';
        
        if (sIdx < activeStorySlideIndex) {
            prog.style.width = '100%';
        } else if (sIdx > activeStorySlideIndex) {
            prog.style.width = '0%';
        } else {
            prog.id = 'active-story-progress';
        }
        
        seg.appendChild(prog);
        segmentBar.appendChild(seg);
    });

    // Start progress timer ticker
    const tickRate = 50; // ms
    const increment = (tickRate / STORY_DURATION) * 100;
    const activeProgBar = document.getElementById('active-story-progress');

    storyTimer = setInterval(() => {
        storyProgress += increment;
        if (activeProgBar) {
            activeProgBar.style.width = storyProgress + '%';
        }

        if (storyProgress >= 100) {
            clearInterval(storyTimer);
            nextStorySlide();
        }
    }, tickRate);
}

function nextStorySlide() {
    const stories = JSON.parse(localStorage.getItem('gingerzone_active_stories')) || MOCK_STORIES;
    const userStory = stories[activeStoryUserIndex];

    if (activeStorySlideIndex < userStory.slides.length - 1) {
        activeStorySlideIndex++;
        renderStorySlide();
    } else {
        // Completed all slides for this user! Go to the next user's story!
        if (activeStoryUserIndex < stories.length - 1) {
            activeStoryUserIndex++;
            activeStorySlideIndex = 0;
            renderStorySlide();
        } else {
            closeStoryViewer();
        }
    }
}

function prevStorySlide() {
    const stories = JSON.parse(localStorage.getItem('gingerzone_active_stories')) || MOCK_STORIES;
    
    if (activeStorySlideIndex > 0) {
        activeStorySlideIndex--;
        renderStorySlide();
    } else {
        // Go to previous user's story
        if (activeStoryUserIndex > 0) {
            activeStoryUserIndex--;
            const prevUserStory = stories[activeStoryUserIndex];
            activeStorySlideIndex = prevUserStory.slides.length - 1;
            renderStorySlide();
        } else {
            // Restart current slide
            renderStorySlide();
        }
    }
}

function closeStoryViewer() {
    clearInterval(storyTimer);
    const overlay = document.getElementById('story-viewer-overlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function reactToStory(emoji) {
    alert(`Reacted with ${emoji}! Note: In live systems, @${document.getElementById('viewer-profile-name').innerText} will see this in their inbox!`);
}

function handleStoryReplyKeyPress(event) {
    if (event.key === 'Enter') {
        const input = document.getElementById('story-reply-text');
        const text = input.value.trim();
        if (!text) return;

        alert(`Reply sent anonymously: "${text}"`);
        input.value = '';
    }
}

// --- 6. MATCHES SWIPER, PRIVATE CHAT & GLOBAL CHAT ROOMS ---
function renderMatchesChatList() {
    const row = document.getElementById('matches-chat-row');
    if (!row) return;

    row.innerHTML = '';

    // ALWAYS PREPEND GLOBAL LOBBY BUBBLE AT THE VERY START
    const lobbyBubble = document.createElement('div');
    lobbyBubble.className = 'match-bubble';
    if (activeChatMatchId === 'lobby') {
        lobbyBubble.classList.add('active');
    }
    lobbyBubble.onclick = () => openChatWindow('lobby');
    lobbyBubble.innerHTML = `
        <div class="match-bubble-avatar" style="background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple)); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">🌐</div>
        <div class="match-bubble-name" style="color: var(--accent-blue); font-weight: bold;">Global Lobby</div>
    `;
    row.appendChild(lobbyBubble);

    const matchKey = `gingerzone_matches_${activeUser.username}`;
    const userMatches = JSON.parse(localStorage.getItem(matchKey)) || [];

    userMatches.forEach(mid => {
        const profile = MOCK_PROFILES.find(p => p.id === mid);
        if (!profile) return;

        const bubble = document.createElement('div');
        bubble.className = 'match-bubble';
        if (activeChatMatchId === profile.id) {
            bubble.classList.add('active');
        }
        bubble.onclick = () => openChatWindow(profile.id);

        bubble.innerHTML = `
            <div class="match-bubble-avatar" style="background-image: url(${profile.avatar});"></div>
            <div class="match-bubble-name">${profile.name}</div>
        `;
        row.appendChild(bubble);
    });
}

function openChatWindow(matchId) {
    activeChatMatchId = matchId;
    
    // Show chat viewport, hide placeholder
    document.getElementById('chat-placeholder').style.display = 'none';
    document.getElementById('chat-active-block').style.display = 'flex';

    if (matchId === 'lobby') {
        // Setup lobby view
        document.getElementById('chat-header-avatar').style.display = 'none';
        document.getElementById('chat-header-name').innerText = '🌐 Global Zone Chat';
        document.getElementById('chat-header-status').innerHTML = '<span style="color: #00f0ff; font-weight: bold;">● 128 Online</span>';
        document.getElementById('chat-header-typing').innerText = '';
        renderLobbyChatMessageHistory();
    } else {
        // Setup private profile chat
        document.getElementById('chat-header-avatar').style.display = 'block';
        const profile = MOCK_PROFILES.find(p => p.id === matchId);
        if (!profile) return;
        
        document.getElementById('chat-header-avatar').src = profile.avatar;
        document.getElementById('chat-header-name').innerText = profile.name;
        document.getElementById('chat-header-status').innerText = 'Online';
        document.getElementById('chat-header-typing').innerText = '';
        renderChatMessageHistory();
    }
}

function renderLobbyChatMessageHistory() {
    const msgHistory = document.getElementById('chat-message-history');
    if (!msgHistory || activeChatMatchId !== 'lobby') return;

    msgHistory.innerHTML = '';

    const lobbyKey = `gingerzone_global_lobby`;
    let lobbyHistory = JSON.parse(localStorage.getItem(lobbyKey));

    // Prepopulate lobby comments on first load
    if (!lobbyHistory || lobbyHistory.length === 0) {
        lobbyHistory = [
            { sender: 'chloe_nebula', text: 'Midnight Nebula theme is easily the best color mode! 💜🌃', isSelf: false },
            { sender: 'astro_coder', text: 'Who wants to spin the Truth or Dare wheel? I drew Extreme and barely survived 🌶️😂', isSelf: false },
            { sender: 'neon_vibes', text: 'Just posted a status bubble! Check the Stories tab y\'all! 📸✨', isSelf: false }
        ];
        localStorage.setItem(lobbyKey, JSON.stringify(lobbyHistory));
    }

    lobbyHistory.forEach(msg => {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble-msg ${msg.isSelf ? 'sent' : 'received'}`;
        
        if (msg.isSelf) {
            bubble.innerText = msg.text;
        } else {
            // Group chat formatting displaying nicknames
            bubble.innerHTML = `<strong style="color: var(--accent-purple); font-size: 0.72rem; display: block; margin-bottom: 2px;">@${msg.sender}</strong>${msg.text}`;
        }
        msgHistory.appendChild(bubble);
    });

    msgHistory.scrollTop = msgHistory.scrollHeight;
}

function renderChatMessageHistory() {
    const msgHistory = document.getElementById('chat-message-history');
    if (!msgHistory || !activeChatMatchId || activeChatMatchId === 'lobby') return;

    msgHistory.innerHTML = '';

    const chatKey = `gingerzone_chat_${activeUser.username}_${activeChatMatchId}`;
    let chatHistory = JSON.parse(localStorage.getItem(chatKey)) || [];

    if (chatHistory.length === 0) {
        const openingReplies = MOCK_PROFILES.find(p => p.id === activeChatMatchId).bio.includes('Truth or Dare') 
            ? "Hey! Let's play Truth or Dare, spin the wheel in the dashboard or click card draw to start! 🃏"
            : "Hey! Loved your profile vibe. What are you up to today?";
            
        chatHistory = [
            {
                id: 'msg-init',
                sender: 'match',
                text: openingReplies,
                timestamp: new Date().toISOString()
            }
        ];
        localStorage.setItem(chatKey, JSON.stringify(chatHistory));
    }

    chatHistory.forEach(msg => {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble-msg ${msg.sender === 'user' ? 'sent' : 'received'}`;
        bubble.innerText = msg.text;
        msgHistory.appendChild(bubble);
    });

    msgHistory.scrollTop = msgHistory.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('chat-input-text');
    const text = input.value.trim();

    if (!text || !activeChatMatchId) return;

    if (activeChatMatchId === 'lobby') {
        const lobbyKey = `gingerzone_global_lobby`;
        let lobbyHistory = JSON.parse(localStorage.getItem(lobbyKey)) || [];

        // Push self message to lobby
        const userMsg = {
            sender: activeUser.username,
            text: text,
            isSelf: true,
            timestamp: new Date().toISOString()
        };
        lobbyHistory.push(userMsg);
        localStorage.setItem(lobbyKey, JSON.stringify(lobbyHistory));

        input.value = '';
        renderLobbyChatMessageHistory();

        // Trigger lobby auto reply after a brief delay
        triggerLobbyAutoReply();
    } else {
        // Push private message
        const chatKey = `gingerzone_chat_${activeUser.username}_${activeChatMatchId}`;
        let chatHistory = JSON.parse(localStorage.getItem(chatKey)) || [];

        const userMsg = {
            id: 'msg-' + Date.now(),
            sender: 'user',
            text: text,
            timestamp: new Date().toISOString()
        };
        chatHistory.push(userMsg);
        localStorage.setItem(chatKey, JSON.stringify(chatHistory));

        input.value = '';
        renderChatMessageHistory();
        triggerMatchAutoReply();
    }
}

function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

// Automated responses for group global lobby
function triggerLobbyAutoReply() {
    const typingLabel = document.getElementById('chat-header-typing');
    const lobbyHandles = ['retro_queen', 'hacker_ginger', 'astro_soul', 'dorian_boulders', 'violet_botanist'];
    const lobbyComments = [
        "That is super interesting! 🌟",
        "Welcome to the room! Sparking vibes is what we do here in GINGERZONE.",
        "Anyone up for a classic truth or dare card? 🃏",
        "Vibes are looking completely neon tonight.",
        "I just sent an anonymous secret to Dorian, hope he doesn't find out! 🤫",
        "Add a story thought bubble! Let's build up the carousel!"
    ];

    const randomHandle = lobbyHandles[Math.floor(Math.random() * lobbyHandles.length)];
    const randomComment = lobbyComments[Math.floor(Math.random() * lobbyComments.length)];

    setTimeout(() => {
        if (typingLabel && activeChatMatchId === 'lobby') {
            typingLabel.innerText = `@${randomHandle} is typing...`;
        }
    }, 500);

    setTimeout(() => {
        if (typingLabel) typingLabel.innerText = '';
        
        if (activeChatMatchId !== 'lobby') return; // User switched chats in the meantime

        const lobbyKey = `gingerzone_global_lobby`;
        let lobbyHistory = JSON.parse(localStorage.getItem(lobbyKey)) || [];

        const commentMsg = {
            sender: randomHandle,
            text: randomComment,
            isSelf: false,
            timestamp: new Date().toISOString()
        };

        lobbyHistory.push(commentMsg);
        localStorage.setItem(lobbyKey, JSON.stringify(lobbyHistory));

        renderLobbyChatMessageHistory();
    }, 1800);
}

// Private match replies
function triggerMatchAutoReply() {
    const profile = MOCK_PROFILES.find(p => p.id === activeChatMatchId);
    if (!profile) return;

    const typingLabel = document.getElementById('chat-header-typing');
    setTimeout(() => {
        if (typingLabel && activeChatMatchId === profile.id) typingLabel.innerText = `${profile.name} is typing...`;
    }, 500);

    setTimeout(() => {
        if (typingLabel) typingLabel.innerText = '';

        if (activeChatMatchId !== profile.id) return; // Switched chats

        const chatKey = `gingerzone_chat_${activeUser.username}_${activeChatMatchId}`;
        let chatHistory = JSON.parse(localStorage.getItem(chatKey)) || [];

        const userMsgCount = chatHistory.filter(m => m.sender === 'user').length;
        const replyIndex = Math.min(userMsgCount - 1, profile.replies.length - 1);
        const replyText = profile.replies[replyIndex] || "That sounds awesome! Let's play Truth or Dare in the games tab!";

        const matchMsg = {
            id: 'msg-reply-' + Date.now(),
            sender: 'match',
            text: replyText,
            timestamp: new Date().toISOString()
        };

        chatHistory.push(matchMsg);
        localStorage.setItem(chatKey, JSON.stringify(chatHistory));

        renderChatMessageHistory();
    }, 2000);
}

// --- 7. MATCHES CARD DECK HANDLERS ---
function renderSwiperDeck() {
    const deck = document.getElementById('swiper-deck');
    if (!deck) return;

    deck.innerHTML = '';

    const swipedList = JSON.parse(localStorage.getItem(`gingerzone_swiped_${activeUser.username}`)) || [];
    const unswipedProfiles = MOCK_PROFILES.filter(p => !swipedList.includes(p.id));

    if (unswipedProfiles.length === 0) {
        deck.innerHTML = `
            <div class="profile-card glass-panel" style="background: radial-gradient(circle at center, #1b0e35 0%, #0d061c 100%); justify-content: center; align-items: center; padding: 30px; text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 20px;">🏜️</div>
                <h2>Out of Cards!</h2>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 10px;">You have swiped through all local profiles in GINGERZONE. Check back later or tap reset below!</p>
                <button class="btn-glow" style="margin-top: 20px; font-size: 0.85rem;" onclick="resetSwipesDeck()">Reset Deck 🔄</button>
            </div>
        `;
        document.querySelector('.swiper-controls').style.opacity = '0.3';
        document.querySelector('.swiper-controls').style.pointerEvents = 'none';
        return;
    }

    document.querySelector('.swiper-controls').style.opacity = '1';
    document.querySelector('.swiper-controls').style.pointerEvents = 'all';

    const cardLimit = Math.min(unswipedProfiles.length, 2);
    for (let i = 0; i < cardLimit; i++) {
        const prof = unswipedProfiles[i];
        const card = document.createElement('div');
        card.className = `profile-card ${i === 1 ? 'behind' : ''}`;
        card.style.backgroundImage = `url(${prof.avatar})`;
        
        let tagsHtml = '';
        prof.tags.forEach(t => {
            tagsHtml += `<span class="profile-tag">${t}</span>`;
        });

        card.innerHTML = `
            <div class="profile-info-panel">
                <h2 class="profile-title">${prof.name} <span class="profile-age">${prof.age}</span></h2>
                <p class="profile-bio">${prof.bio}</p>
                <div class="profile-tags">${tagsHtml}</div>
            </div>
        `;
        deck.appendChild(card);
    }
}

function recordSwipeAction(actionType) {
    const swipedList = JSON.parse(localStorage.getItem(`gingerzone_swiped_${activeUser.username}`)) || [];
    const unswiped = MOCK_PROFILES.filter(p => !swipedList.includes(p.id));

    if (unswiped.length === 0) return;

    const currentTarget = unswiped[0];
    swipedList.push(currentTarget.id);
    localStorage.setItem(`gingerzone_swiped_${activeUser.username}`, JSON.stringify(swipedList));

    if (actionType === 'like' || actionType === 'superlike') {
        const matchChance = actionType === 'superlike' ? 0.95 : 0.7;
        if (Math.random() < matchChance) {
            triggerMatchPopup(currentTarget);
        }
    }

    renderSwiperDeck();
}

function swipeLeft() {
    const deck = document.getElementById('swiper-deck');
    const firstCard = deck.querySelector('.profile-card:not(.behind)');
    if (firstCard) {
        firstCard.style.transform = 'translateX(-150%) rotate(-30deg)';
        firstCard.style.opacity = '0';
        setTimeout(() => recordSwipeAction('pass'), 350);
    }
}

function swipeRight() {
    const deck = document.getElementById('swiper-deck');
    const firstCard = deck.querySelector('.profile-card:not(.behind)');
    if (firstCard) {
        firstCard.style.transform = 'translateX(150%) rotate(30deg)';
        firstCard.style.opacity = '0';
        setTimeout(() => recordSwipeAction('like'), 350);
    }
}

function swipeSuper() {
    const deck = document.getElementById('swiper-deck');
    const firstCard = deck.querySelector('.profile-card:not(.behind)');
    if (firstCard) {
        firstCard.style.transform = 'translateY(-150%) scale(1.1)';
        firstCard.style.opacity = '0';
        setTimeout(() => recordSwipeAction('superlike'), 350);
    }
}

function resetSwipesDeck() {
    localStorage.removeItem(`gingerzone_swiped_${activeUser.username}`);
    renderSwiperDeck();
}

let pendingMatchUser = null;
function triggerMatchPopup(profile) {
    pendingMatchUser = profile;
    const matchKey = `gingerzone_matches_${activeUser.username}`;
    let userMatches = JSON.parse(localStorage.getItem(matchKey)) || [];
    
    if (!userMatches.includes(profile.id)) {
        userMatches.push(profile.id);
        localStorage.setItem(matchKey, JSON.stringify(userMatches));
    }

    const modal = document.getElementById('match-congrats-modal');
    document.getElementById('match-avatar-match').style.backgroundImage = `url(${profile.avatar})`;
    document.getElementById('match-congrats-name').innerText = profile.name;
    modal.style.display = 'flex';
}

function closeMatchModal() {
    document.getElementById('match-congrats-modal').style.display = 'none';
    renderMatchesChatList();
}

function startMessageFromMatchModal() {
    closeMatchModal();
    if (pendingMatchUser) {
        openChatWindow(pendingMatchUser.id);
    }
}

// --- 8. ANONYMOUS INBOX SYSTEM IN DASHBOARD ---
function renderAnonymousInbox() {
    const inboxList = document.getElementById('anon-inbox-list');
    if (!inboxList) return;

    inboxList.innerHTML = '';

    const inboxKey = `gingerzone_anon_inbox_${activeUser.username}`;
    let inbox = JSON.parse(localStorage.getItem(inboxKey)) || [];

    if (inbox.length === 0) {
        inboxList.innerHTML = `
            <div class="inbox-empty">
                <i class="fa-regular fa-folder-open" style="font-size: 2.5rem; margin-bottom: 12px; opacity: 0.3;"></i>
                <p>Inbox is empty. Share your custom link online to start receiving secret notes!</p>
            </div>
        `;
        return;
    }

    inbox.forEach(msg => {
        const date = new Date(msg.timestamp).toLocaleString();
        const card = document.createElement('div');
        card.className = 'inbox-msg-card';
        card.innerHTML = `
            <span class="inbox-msg-date">${date} &bull; ${msg.sender}</span>
            <div class="inbox-msg-content">"${msg.content}"</div>
        `;
        inboxList.appendChild(card);
    });
}

function sendSelfAnonMsg() {
    const textarea = document.getElementById('self-anon-msg');
    const content = textarea.value.trim();

    if (!content) {
        alert("Please write some test text first!");
        return;
    }

    const inboxKey = `gingerzone_anon_inbox_${activeUser.username}`;
    let inbox = JSON.parse(localStorage.getItem(inboxKey)) || [];

    const testMsg = {
        id: 'msg-test-' + Date.now(),
        sender: 'Anonymous 🕵️ (Self-Test)',
        content: content,
        timestamp: new Date().toISOString()
    };

    inbox.unshift(testMsg);
    localStorage.setItem(inboxKey, JSON.stringify(inbox));

    textarea.value = '';
    renderAnonymousInbox();
    alert("Test message injected into your Secret Inbox!");
}

function clearAnonInbox() {
    if (confirm("Are you sure you want to delete all anonymous secrets in your inbox? This cannot be undone!")) {
        const inboxKey = `gingerzone_anon_inbox_${activeUser.username}`;
        localStorage.setItem(inboxKey, JSON.stringify([]));
        renderAnonymousInbox();
    }
}

function copyShareLink() {
    const urlLabel = document.getElementById('anon-share-url');
    if (!urlLabel) return;

    navigator.clipboard.writeText(urlLabel.innerText).then(() => {
        alert("Share link copied to clipboard! 📋✨ Share it on your socials!");
    }).catch(err => {
        alert("Failed to copy link. Please manually highlight and copy the text.");
    });
}

// --- 9. TRUTH OR DARE GAME ENGINE ---
function setGameDifficulty(diff, button) {
    activeGameDifficulty = diff;
    const diffButtons = document.querySelectorAll('.difficulty-btn');
    diffButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
}

function flipPromptCard() {
    const flipper = document.getElementById('flipper-container');
    if (flipper) {
        flipper.classList.toggle('flipped');
    }
}

function drawPrompt(type) {
    const typeIndicator = document.getElementById('card-type-indicator');
    const promptLabel = document.getElementById('card-prompt-label');
    const flipper = document.getElementById('flipper-container');

    if (!promptLabel) return;

    const customKey = `gingerzone_custom_prompts_${activeUser.username}`;
    let customPool = JSON.parse(localStorage.getItem(customKey)) || [];

    let filteredCustom = customPool.filter(p => p.type === type);
    let standardList = GAME_PROMPTS[activeGameDifficulty][type];
    let fullList = [...standardList];
    filteredCustom.forEach(c => fullList.push(c.text));

    const randomIdx = Math.floor(Math.random() * fullList.length);
    const chosenPrompt = fullList[randomIdx];

    flipper.classList.remove('flipped');

    setTimeout(() => {
        typeIndicator.innerText = type;
        typeIndicator.className = `card-type-tag ${type === 'truth' ? 'truth-tag' : 'dare-tag'}`;
        promptLabel.innerText = `"${chosenPrompt}"`;
        flipper.classList.add('flipped');
    }, 150);
}

function injectCustomPrompt() {
    const typeSelect = document.getElementById('custom-prompt-type');
    const textInput = document.getElementById('custom-prompt-text');
    
    const type = typeSelect.value;
    const text = textInput.value.trim();

    if (!text) {
        alert("Please write prompt card text before injecting!");
        return;
    }

    const customKey = `gingerzone_custom_prompts_${activeUser.username}`;
    let customPool = JSON.parse(localStorage.getItem(customKey)) || [];

    const newPromptObj = {
        id: 'custom-card-' + Date.now(),
        type: type,
        text: text
    };

    customPool.push(newPromptObj);
    localStorage.setItem(customKey, JSON.stringify(customPool));

    textInput.value = '';
    alert(`Successfully injected customized ${type} prompt into your GINGERZONE card pool! 🚀 Draw cards above to reveal it!`);
}

// Spin Wheel Rotation
let currentWheelRotation = 0;
let isSpinning = false;

function spinTheWheel() {
    if (isSpinning) return;

    const wheel = document.getElementById('game-spin-wheel');
    const spinBtn = document.getElementById('wheel-spin-btn');

    if (!wheel) return;

    isSpinning = true;
    spinBtn.disabled = true;
    spinBtn.innerText = "SPINNING...";

    const fullSpins = 5 + Math.floor(Math.random() * 5);
    const extraDegrees = Math.floor(Math.random() * 360);
    const spinDegrees = (fullSpins * 360) + extraDegrees;

    currentWheelRotation += spinDegrees;

    wheel.style.transition = 'transform 3.5s cubic-bezier(0.1, 0.8, 0.3, 1)';
    wheel.style.transform = `rotate(${currentWheelRotation}deg)`;

    setTimeout(() => {
        isSpinning = false;
        spinBtn.disabled = false;
        spinBtn.innerText = "SPIN WHEEL";

        const resultType = Math.random() < 0.5 ? 'truth' : 'dare';
        alert(`Wheel landed on: ${resultType.toUpperCase()}! Drawing prompt card now... 🎰✨`);
        drawPrompt(resultType);
    }, 3650);
}