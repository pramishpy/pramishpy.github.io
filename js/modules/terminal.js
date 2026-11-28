/**
 * Interactive Hero Terminal & Live Code Sandbox
 */

const terminalSnippets = {
    "question.md": [
        { num: 1, html: '<span class="syn-comment"># Research question (Fall 2026)</span>' },
        { num: 2, html: '' },
        { num: 3, html: 'Federated learning shares <span class="syn-keyword">gradients</span>, not data.' },
        { num: 4, html: 'Gradient-inversion attacks rebuild the data anyway.' },
        { num: 5, html: '' },
        { num: 6, html: 'Defenses (pruning, noise, encryption) shrink the leak,' },
        { num: 7, html: 'but each one costs <span class="syn-str">accuracy</span> or <span class="syn-str">compute</span>.' },
        { num: 8, html: '' },
        { num: 9, html: '<span class="syn-func">How much of a defense\'s privacy comes from</span>' },
        { num: 10, html: '<span class="syn-func">information it removes, and how much from</span>' },
        { num: 11, html: '<span class="syn-func">randomness the attacker cannot see?</span>' }
    ],
    "harness.py": [
        { num: 1, html: '<span class="syn-comment"># Sketch of the evaluation loop</span>' },
        { num: 2, html: '<span class="syn-keyword">for</span> model <span class="syn-keyword">in</span> [<span class="syn-class">LeNet</span>(), <span class="syn-class">ResNet20_4</span>()]:' },
        { num: 3, html: '    <span class="syn-keyword">for</span> defense <span class="syn-keyword">in</span> [<span class="syn-keyword">None</span>, prune, noisy_agg, encrypt]:' },
        { num: 4, html: '        grads = client_update(model, batch, defense)' },
        { num: 5, html: '        recon = gradient_inversion(model, grads)' },
        { num: 6, html: '        log(model, defense,' },
        { num: 7, html: '            leak=<span class="syn-func">psnr</span>(recon, batch),' },
        { num: 8, html: '            utility=<span class="syn-func">test_acc</span>(model),' },
        { num: 9, html: '            cost=<span class="syn-func">wall_clock</span>())' }
    ],
    "now.json": [
        { num: 1, html: '{' },
        { num: 2, html: '  <span class="syn-str">"degree"</span>: <span class="syn-str">"B.S. Computer Science, USM, May 2027"</span>,' },
        { num: 3, html: '  <span class="syn-str">"gpa"</span>: <span class="syn-num">4.0</span>,' },
        { num: 4, html: '  <span class="syn-str">"research"</span>: [<span class="syn-str">"federated learning privacy"</span>,' },
        { num: 5, html: '               <span class="syn-str">"auditable AI"</span>, <span class="syn-str">"research data systems"</span>],' },
        { num: 6, html: '  <span class="syn-str">"writing"</span>: <span class="syn-str">"polymer data platform manuscript"</span>,' },
        { num: 7, html: '  <span class="syn-str">"next"</span>: <span class="syn-str">"CS PhD, Fall 2027"</span>' },
        { num: 8, html: '}' }
    ]
};

const statusMessages = {
    "question.md": "This is the question my federated-learning project is built around.",
    "harness.py": "Undefended attacks reproduced on LeNet and ResNet20-4. Defended runs in progress (Nov 2026).",
    "now.json": "Applying to Computer Science PhD programs for Fall 2027."
};

export function initTerminal() {
    const tabButtons = document.querySelectorAll('.terminal-tab-btn');
    const terminalBody = document.getElementById('terminal-body');
    const runBtn = document.getElementById('terminal-run-btn');
    const copyBtn = document.getElementById('terminal-copy-btn');
    
    let activeTab = "question.md";

    function renderSnippet(tabKey) {
        if (!terminalBody) return;
        activeTab = tabKey;

        const lines = terminalSnippets[tabKey] || [];
        const linesHtml = lines.map(line => `
            <div class="code-line">
                <span class="line-number">${line.num}</span>
                <span class="line-content">${line.html}</span>
            </div>
        `).join('');

        terminalBody.innerHTML = `
            <div class="terminal-code-view">${linesHtml}</div>
            <div id="terminal-exec-output"></div>
        `;
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            if (!targetTab) return;

            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderSnippet(targetTab);
        });
    });

    // Run Code Simulation
    if (runBtn) {
        runBtn.addEventListener('click', () => {
            const outputContainer = document.getElementById('terminal-exec-output');
            if (!outputContainer) return;

            outputContainer.innerHTML = `
                <div class="terminal-output">
                    <span class="terminal-cursor"></span> <em>Reading ${activeTab}...</em>
                </div>
            `;

            setTimeout(() => {
                outputContainer.innerHTML = `
                    <div class="terminal-output terminal-output-success">
                        <span class="terminal-output-badge">STATUS</span>
                        ${statusMessages[activeTab] || ""}
                    </div>
                `;
            }, 600);
        });
    }

    // Copy Snippet to Clipboard
    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const lines = terminalSnippets[activeTab] || [];
            const plainText = lines.map(l => {
                const temp = document.createElement('div');
                temp.innerHTML = l.html;
                return temp.textContent || temp.innerText || "";
            }).join('\n');

            try {
                await navigator.clipboard.writeText(plainText);
                const originalHtml = copyBtn.innerHTML;
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                copyBtn.style.color = 'var(--accent-emerald)';

                setTimeout(() => {
                    copyBtn.innerHTML = originalHtml;
                    copyBtn.style.color = '';
                }, 2000);
            } catch (err) {
                // Clipboard write failed fallback
            }
        });
    }

    // Initial render
    renderSnippet(activeTab);
}
