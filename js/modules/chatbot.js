/**
 * Intelligent Portfolio AI Assistant Chatbot
 */

const knowledgeBase = [
    {
        keywords: ["hello", "hi", "hey", "greetings", "who are you", "what can you do"],
        response: "Hello! I can answer questions about Pramish's **research**, **projects**, **PhD plans**, **education**, and **how to contact him**."
    },
    {
        keywords: ["research", "interest", "focus", "trustworthy", "study", "studies"],
        response: "Pramish studies **trustworthy data systems**: making systems that hold sensitive data private, auditable, and accountable. His current project measures how well defenses protect **federated learning** against gradient-inversion attacks, with Dr. Ahmed Sherif at USM. He also built research data infrastructure for the Gu polymer lab and an auditable deepfake-detection proof of concept for the Mississippi Department of Public Safety."
    },
    {
        keywords: ["federated", "gradient", "inversion", "privacy", "sherif", "defense", "attack", "gi-nas", "shadowdef"],
        response: "In federated learning, clients share gradients instead of raw data, but **gradient-inversion attacks** can rebuild the data from those gradients. Pramish surveyed seven families of defenses, built an evaluation harness, and reproduced undefended attacks on LeNet and ResNet20-4. He is now testing defenses (pruning, noisy aggregation, encryption) to measure the trade-off between privacy, accuracy, and compute. A paper is planned for Spring 2027."
    },
    {
        keywords: ["phd", "grad", "graduate", "apply", "applying", "fall 2027", "admission"],
        response: "Yes. Pramish graduates in **May 2027** and is applying to **Computer Science PhD programs for Fall 2027**, with interests in privacy-preserving ML, federated learning security, and auditable AI. His CV is linked at the top of the page."
    },
    {
        keywords: ["deeptrace", "deepfake", "public safety", "dps", "forensic", "synthetic media", "audit trail"],
        response: "**DeepTrace** is a deepfake-detection proof of concept for the Mississippi Department of Public Safety, built by the Synthetic Media Intercept team in the Mississippi AI Innovation Hub. Because the reports may be used in court, Pramish built the audio and video pipeline, a two-tier report (headline score plus evidence), and a SHA-256 hash-chained audit trail. Benchmarking on FaceForensics++ and ASVspoof is next."
    },
    {
        keywords: ["ai4all", "ignite", "cdc", "natality", "xgboost", "tabnet", "preterm", "bias", "fairness", "equibirth"],
        response: "As an **AI4ALL Ignite Fellow** (Jan to Sep 2026), Pramish worked on **EquiBirth AI**, a team project that pooled **24.9 million CDC birth records**, trained XGBoost and TabNet on a 3-million-row stratified sample to predict preterm birth, and audited the models for disparities with SHAP and g-computation. He built the data pipeline, tuned the models, ran the bias audit, and built the Streamlit dashboard."
    },
    {
        keywords: ["polymer morphology", "polymer", "gu", "django", "records", "database", "50000", "publication", "manuscript", "paper"],
        response: "At the **Gu Research Group** (USM School of Polymer Science and Engineering), Pramish built the Polymer Morphology data platform (Django, React, PostgreSQL, Google Cloud Run, Firebase). It holds 50,000+ files from 20+ studies and cut data sorting and retrieval time by about **90%**. A manuscript on the platform is in preparation (<a href='https://polymermorphology.org' target='_blank' style='color:var(--accent-indigo); text-decoration:underline;'>polymermorphology.org</a>)."
    },
    {
        keywords: ["nursing", "transcript", "textract", "board of nursing", "fraud", "bedrock", "step functions", "innovation hub"],
        response: "As an **AI Innovation Hub Fellow** (Feb to May 2026), Pramish built a serverless AWS pipeline for the Mississippi State Board of Nursing that extracts 16 fields from PDF transcripts with Amazon Textract and Bedrock Nova Pro. An 18-rule verification engine flags anomalies for human review, and every AI decision is written to an append-only audit log."
    },
    {
        keywords: ["polyvision", "microscopy", "c++", "qt", "opencv", "computer vision"],
        response: "**PolyVision** is a C++ and Qt 6 desktop application that generates, analyzes, and visualizes polymer microscopy images, using edge detection and procedural noise models to batch-process 500+ scans."
    },
    {
        keywords: ["igor", "copilot", "gemini", "pywin32", "fastapi"],
        response: "**Igor Copilot** is a FastAPI bridge that connects the Gemini API to WaveMetrics Igor Pro through Windows COM, so researchers can drive the analysis software in plain language."
    },
    {
        keywords: ["clean-slate", "expungement", "entrepreneurship", "hult prize", "co-founder", "treasurer", "leadership", "hisaab", "hatchathon", "pitch"],
        response: "Pramish **co-founded Clean-Slate**, a guided expungement platform that won $1,000 at the Hult Prize campus final and $500 from Checkpoint. He is **Treasurer of the USM Entrepreneurship Society**, pitched **Hisaab** (receipt-to-reimbursement software) at Pitch Night in October 2026, and competed in **Hatchathon 2026**."
    },
    {
        keywords: ["skills", "technologies", "languages", "stack", "tools", "python", "frameworks"],
        response: "Pramish's main tools:\n- **Languages:** Python, TypeScript, JavaScript, C++, SQL, Go\n- **ML:** PyTorch, scikit-learn, XGBoost, Hugging Face, SHAP, OpenCV\n- **Systems:** Django, FastAPI, React, PostgreSQL, AWS, Google Cloud, Firebase, Docker"
    },
    {
        keywords: ["education", "gpa", "degree", "university", "usm", "coursework", "presidents list", "scholarship", "upsilon"],
        response: "Pramish is completing a **B.S. in Computer Science at The University of Southern Mississippi** (May 2027) with a **4.0 GPA**, the President's List for five consecutive semesters, and a full-tuition Academic Excellence Scholarship. He was invited to Upsilon Pi Epsilon in 2026."
    },
    {
        keywords: ["contact", "email", "collaborate", "reach", "location", "message", "cv", "resume"],
        response: "Email Pramish at **pramish.pandey@usm.edu** or use the form on this page. His CV is <a href='resources/cv.pdf' target='_blank' style='color:var(--accent-indigo); text-decoration:underline;'>here</a>, and his code is on <a href='https://github.com/pramishpy' target='_blank' style='color:var(--accent-indigo); text-decoration:underline;'>GitHub</a>."
    }
];

// Short keywords must match whole words (so "hi" does not match "his");
// longer keywords match at the start of a word (so "apply" matches "applying").
function keywordMatches(text, keyword) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = keyword.length <= 3 ? `\\b${escaped}\\b` : `\\b${escaped}`;
    return new RegExp(pattern, 'i').test(text);
}

export function initChatbot() {
    const launcher = document.getElementById('chatbot-launcher');
    const modal = document.getElementById('chatbot-modal');
    const closeBtn = document.getElementById('chatbot-close');
    const clearBtn = document.getElementById('chatbot-clear');
    const messagesContainer = document.getElementById('chatbot-messages');
    const inputField = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const chips = document.querySelectorAll('.chip-btn');

    if (!launcher || !modal || !messagesContainer) return;

    function openChat() {
        modal.classList.add('open');
        launcher.setAttribute('aria-expanded', 'true');
        inputField?.focus();
        
        if (messagesContainer.children.length === 0) {
            appendBotMessage("Hi! I'm a small assistant for this site. Ask about Pramish's research, projects, or PhD plans.");
        }
    }

    function closeChat() {
        modal.classList.remove('open');
        launcher.setAttribute('aria-expanded', 'false');
    }

    launcher.addEventListener('click', () => {
        if (modal.classList.contains('open')) {
            closeChat();
        } else {
            openChat();
        }
    });

    closeBtn?.addEventListener('click', closeChat);

    clearBtn?.addEventListener('click', () => {
        messagesContainer.innerHTML = '';
        appendBotMessage("Conversation reset. How else can I assist you with Pramish's portfolio?");
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeChat();
        }
    });

    function appendUserMessage(text) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble user';
        bubble.textContent = text;
        messagesContainer.appendChild(bubble);
        scrollToBottom();
    }

    function formatMarkdown(text) {
        // Convert **bold** to <strong>
        let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        // Convert bullet lists
        if (formatted.includes('\n- ')) {
            const lines = formatted.split('\n');
            let inList = false;
            let listHtml = '';
            for (const line of lines) {
                if (line.startsWith('- ')) {
                    if (!inList) { listHtml += '<ul>'; inList = true; }
                    listHtml += `<li>${line.slice(2)}</li>`;
                } else {
                    if (inList) { listHtml += '</ul>'; inList = false; }
                    listHtml += (listHtml ? '<br>' : '') + line;
                }
            }
            if (inList) listHtml += '</ul>';
            formatted = listHtml;
        }
        return formatted;
    }

    function appendBotMessage(text) {
        const bubble = document.createElement('div');
        bubble.className = 'chat-bubble bot';
        bubble.innerHTML = formatMarkdown(text);
        messagesContainer.appendChild(bubble);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.id = 'typing-indicator';
        indicator.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        messagesContainer.appendChild(indicator);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function getResponse(query) {
        const normalized = query.toLowerCase().trim();

        for (const item of knowledgeBase) {
            if (item.keywords.some(k => keywordMatches(normalized, k))) {
                return item.response;
            }
        }

        return "I don't have an answer for that one. Try asking about Pramish's **research**, **federated learning work**, **PhD plans**, **projects**, or **how to contact him**.";
    }

    function handleSend() {
        const text = inputField?.value.trim();
        if (!text) return;

        appendUserMessage(text);
        if (inputField) inputField.value = '';

        showTypingIndicator();

        setTimeout(() => {
            removeTypingIndicator();
            const response = getResponse(text);
            appendBotMessage(response);
        }, 450);
    }

    sendBtn?.addEventListener('click', handleSend);

    inputField?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSend();
        }
    });

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt') || chip.textContent.trim();
            if (prompt) {
                if (!modal.classList.contains('open')) openChat();
                appendUserMessage(prompt);
                showTypingIndicator();
                setTimeout(() => {
                    removeTypingIndicator();
                    const response = getResponse(prompt);
                    appendBotMessage(response);
                }, 400);
            }
        });
    });
}
