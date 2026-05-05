document.addEventListener('DOMContentLoaded', () => {
    const compileBtn = document.getElementById('compile-btn');
    const codeInput = document.getElementById('code-input');
    const languageBadge = document.getElementById('language-badge');
    const alertsContainer = document.getElementById('alerts-container');
    
    // Output elements
    const outTokens = document.getElementById('output-tokens');
    const outTac = document.getElementById('output-tac');
    const outOptTac = document.getElementById('output-opt-tac');
    const outAssembly = document.getElementById('output-assembly');
    const optStats = document.getElementById('opt-stats');

    // Tab switching logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    compileBtn.addEventListener('click', async () => {
        const code = codeInput.value;
        if (!code.trim()) return;

        compileBtn.disabled = true;
        compileBtn.textContent = 'Compiling...';
        
        try {
            const response = await fetch('/api/compile', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ code })
            });

            const data = await response.json();

            if (!response.ok) {
                renderAlerts([data.error || 'Server error occurred'], 'error');
                return;
            }

            // Update Language Badge
            languageBadge.textContent = data.language;
            languageBadge.className = 'badge success';

            // Update Alerts (Errors/Warnings)
            renderAlerts(data.errors, 'error');

            // Render Outputs
            outTokens.textContent = data.tokens.map(t => `${t.type.padEnd(15)} : ${t.value.replace(/\n/g, '\\n')}`).join('\n');
            outTac.textContent = data.tac.join('\n');
            
            // Render Optimized TAC
            optStats.textContent = `Stats: Folded ${data.optimization_stats.folded} instructions, Removed ${data.optimization_stats.removed} dead assignments.`;
            outOptTac.textContent = data.optimized_tac.join('\n');
            
            outAssembly.textContent = data.assembly.join('\n');

        } catch (err) {
            console.error(err);
            renderAlerts(['Failed to connect to the compilation server.'], 'error');
        } finally {
            compileBtn.disabled = false;
            compileBtn.textContent = 'Compile Code';
        }
    });

    function renderAlerts(messages, type) {
        alertsContainer.innerHTML = '';
        if (!messages || messages.length === 0) return;
        
        messages.forEach(msg => {
            const div = document.createElement('div');
            div.className = `alert ${type}`;
            div.textContent = typeof msg === 'object' ? JSON.stringify(msg) : msg;
            alertsContainer.appendChild(div);
        });
    }
    
    // Enable basic tab indentation in textarea
    codeInput.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + "    " + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 4;
        }
    });
});
