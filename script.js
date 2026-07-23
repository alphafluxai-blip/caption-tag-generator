document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const outputSection = document.getElementById('output-section');
    const hashtagOutput = document.getElementById('hashtag-output');
    const captionsGrid = document.getElementById('captions-grid');
    const copyHashtagsBtn = document.getElementById('copy-hashtags-btn');

    const generateCaptions = (topic) => {
        return [
            {
                style: "Short & Punchy (1-liner)",
                text: `Everything you need to know about ${topic}. 🔥`
            },
            {
                style: "Gen-Z / Viral Slang",
                text: `Not me hyperfixating on ${topic} rn 💀✨ literally rent free in my head. W or L?`
            },
            {
                style: "Deep / Aesthetic Minimal",
                text: `finding peace in the little things. ☁️\n\n${topic} & slow moments. ✨`
            },
            {
                style: "Storytelling / Engagement Hook",
                text: `I used to struggle with this, until I discovered the truth about ${topic}.\n\nHere's what changed everything for me...\n\n[Share your story here]\n\nHave you ever experienced something similar? Let me know below! 👇`
            },
            {
                style: "Question / Conversation Starter",
                text: `Let's settle this debate in the comments. 🗣️\n\nWhat's your honest opinion on ${topic}?\n\nI'll go first: [Your opinion]\nNow it's your turn! 👇`
            },
            {
                style: "Sarcastic / Witty",
                text: `My therapist told me to get a hobby. So I chose to obsess over ${topic} instead. 🙃 You're welcome.\n\nAt least I'm consistent, right?`
            },
            {
                style: "Call-To-Action Heavy (CTA)",
                text: `Ready to level up? 🚀\n\nIf you want to master ${topic}, you need to take action today.\n\n👇 CLICK THE LINK IN BIO to get started!\n📌 SAVE this post so you don't lose it!\n💬 TAG a friend who needs to see this!`
            },
            {
                style: "Emoji-rich Visual Layout",
                text: `✨ ${topic.toUpperCase()} CHECKLIST ✨\n\n✅ Step 1: Start here\n🔥 Step 2: Keep going\n🎯 Step 3: See results\n\n💡 Pro tip: Consistency is everything.\n\n👇 Drop a 💯 if you agree!`
            },
            {
                style: "Professional / Clean",
                text: `Excited to share some thoughts on ${topic}. In today's fast-paced environment, staying ahead of the curve is crucial. \n\nBy focusing on these core elements, we can drive meaningful results. \n\nI’d love to hear your insights on this below. 📈`
            },
            {
                style: "Listicle / Bullet Points",
                text: `3 Reasons Why ${topic} is a Game-Changer:\n\n1️⃣ It saves you so much time.\n2️⃣ The results are undeniable.\n3️⃣ It's easier than you think.\n\nWhich one is your favorite? ⬇️`
            },
            {
                style: "Relatable / Meme style",
                text: `Me: I'm going to be so productive today.\nAlso me: Spends 4 hours researching ${topic}. 🤡\n\nSend help (or just send coffee). ☕`
            },
            {
                style: "Motivational / Inspiring",
                text: `Success isn't an overnight thing. It's about showing up every day, especially when it comes to ${topic}. 💪\n\nKeep pushing. Don't let a bad day distract you from a great life. You've got this! 🌟`
            }
        ];
    };

    const generateHashtags = (topic, platform) => {
        let tags = ["#fyp", "#viral", "#trending"];
        const cleanTopic = topic.replace(/[^a-zA-Z0-9\s]/g, '').trim();
        const words = cleanTopic.split(/\s+/).filter(w => w.length > 2);
        
        words.forEach(word => {
            tags.push(`#${word.toLowerCase()}`);
        });

        if (platform === 'linkedin') tags = tags.filter(t => t !== '#fyp' && t !== '#viral').concat(['#networking', '#professional', '#career']);
        if (platform === 'tiktok') tags.push('#foryou', '#tiktok', '#foryoupage');
        if (platform === 'youtube_shorts') tags.push('#shorts', '#youtube', '#subscribe');
        if (platform === 'instagram') tags.push('#reels', '#explorepage', '#instagood');

        const shuffled = tags.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, 12).join(' ');
    };

    const stripEmojis = (str) => {
        return str.replace(/[\u{1F300}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{1F1E0}-\u{1F1FF}\u{200D}\u{FE0F}]/gu, '').replace(/\s{2,}/g, ' ').trim();
    };

    generateBtn.addEventListener('click', () => {
        const platform = document.getElementById('platform').value;
        let topic = document.getElementById('topic').value.trim();
        const includeEmojis = document.getElementById('include-emojis').checked;

        if (!topic) {
            topic = "my new project"; 
        }

        generateBtn.innerHTML = '<span>Generating...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
        generateBtn.style.opacity = '0.8';

        setTimeout(() => {
            // Generate Hashtags
            let hashtags = generateHashtags(topic, platform);
            if (!includeEmojis) {
                hashtags = stripEmojis(hashtags);
            }
            hashtagOutput.innerText = hashtags;

            // Generate Captions
            let variations = generateCaptions(topic);
            captionsGrid.innerHTML = ''; // Clear previous

            variations.forEach(variation => {
                let captionText = variation.text;
                if (!includeEmojis) {
                    captionText = stripEmojis(captionText);
                }

                // Create Card
                const card = document.createElement('div');
                card.className = 'caption-card';

                const header = document.createElement('div');
                header.className = 'caption-header';
                
                const badge = document.createElement('span');
                badge.className = 'caption-style-badge';
                badge.innerText = variation.style;
                
                header.appendChild(badge);

                const textDiv = document.createElement('div');
                textDiv.className = 'caption-text';
                textDiv.innerText = captionText;

                const copyBtn = document.createElement('button');
                copyBtn.className = 'copy-caption-btn tooltip';
                copyBtn.setAttribute('data-tooltip', 'Copy');
                copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
                
                copyBtn.addEventListener('click', () => {
                    navigator.clipboard.writeText(captionText).then(() => {
                        const originalHTML = copyBtn.innerHTML;
                        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                        copyBtn.setAttribute('data-tooltip', 'Copied!');
                        copyBtn.style.borderColor = '#4ade80';
                        copyBtn.style.color = '#4ade80';
                        setTimeout(() => {
                            copyBtn.innerHTML = originalHTML;
                            copyBtn.setAttribute('data-tooltip', 'Copy');
                            copyBtn.style.borderColor = '';
                            copyBtn.style.color = '';
                        }, 2000);
                    });
                });

                card.appendChild(header);
                card.appendChild(textDiv);
                card.appendChild(copyBtn);

                captionsGrid.appendChild(card);
            });
            
            outputSection.classList.remove('hidden');

            generateBtn.innerHTML = '<span>Generate 12 Variations</span> <i class="fa-solid fa-wand-magic-sparkles"></i>';
            generateBtn.style.opacity = '1';
            
            outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 800); 
    });

    const copyToClipboard = (text, btnElement, tooltipText) => {
        navigator.clipboard.writeText(text).then(() => {
            const originalIcon = btnElement.innerHTML;
            btnElement.innerHTML = '<i class="fa-solid fa-check" style="color: #4ade80;"></i>';
            btnElement.setAttribute('data-tooltip', 'Copied!');
            
            setTimeout(() => {
                btnElement.innerHTML = originalIcon;
                btnElement.setAttribute('data-tooltip', tooltipText);
            }, 2000);
        });
    };

    copyHashtagsBtn.addEventListener('click', () => {
        copyToClipboard(hashtagOutput.innerText, copyHashtagsBtn, 'Copy Hashtags');
    });
});
