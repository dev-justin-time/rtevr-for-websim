
        // --- Mobile Menu Toggle ---
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenuBtn.addEventListener('click', () => {
            const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
            mobileMenu.classList.toggle('hidden');
        });

        // --- File Upload & Preview Logic ---
        const dropzone = document.getElementById('dropzone');
        const logoUpload = document.getElementById('logo-upload');
        const uploadPlaceholder = document.getElementById('upload-placeholder');
        const uploadPreview = document.getElementById('upload-preview');
        const previewImage = document.getElementById('preview-image');
        const removeImageBtn = document.getElementById('remove-image');
        const previewLogoBox = document.getElementById('preview-logo-box');

        dropzone.addEventListener('click', () => logoUpload.click());
        dropzone.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                logoUpload.click();
            }
        });

        logoUpload.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const objectUrl = URL.createObjectURL(file);
                previewImage.src = objectUrl;
                uploadPlaceholder.classList.add('hidden');
                uploadPreview.classList.remove('hidden');

                // Update live preview box
                previewLogoBox.innerHTML = `<img src="${objectUrl}" class="w-full h-full object-cover" alt="Uploaded logo">`;
            }
        });

        removeImageBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            logoUpload.value = '';
            uploadPlaceholder.classList.remove('hidden');
            uploadPreview.classList.add('hidden');
            previewLogoBox.innerHTML = '<span>No Logo</span>';
        });

        // Drag and drop support
        dropzone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropzone.classList.add('bg-sky/40');
        });
        dropzone.addEventListener('dragleave', () => {
            dropzone.classList.remove('bg-sky/40');
        });
        dropzone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropzone.classList.remove('bg-sky/40');
            if (e.dataTransfer.files.length) {
                logoUpload.files = e.dataTransfer.files;
                logoUpload.dispatchEvent(new Event('change'));
            }
        });

        // --- Color Picker Live Preview ---
        const colorPrimary = document.getElementById('color-primary');
        const colorAccent = document.getElementById('color-accent');
        const primaryHex = document.getElementById('color-primary-hex');
        const accentHex = document.getElementById('color-accent-hex');

        function updatePreviewColors() {
            primaryHex.textContent = colorPrimary.value;
            accentHex.textContent = colorAccent.value;
            document.documentElement.style.setProperty('--preview-primary', colorPrimary.value);
            document.documentElement.style.setProperty('--preview-accent', colorAccent.value);
        }
        colorPrimary.addEventListener('input', updatePreviewColors);
        colorAccent.addEventListener('input', updatePreviewColors);

        // --- Simulated Demo Logic ---
        const runDemoBtn = document.getElementById('run-demo-btn');
        const demoLog = document.getElementById('demo-log');
        const demoIdle = document.getElementById('demo-idle');
        const demoProgress = document.getElementById('demo-progress');
        const demoComplete = document.getElementById('demo-complete');
        const progressBar = document.getElementById('progress-bar');
        const progressPercent = document.getElementById('progress-percent');
        const progressStepText = document.getElementById('progress-step-text');
        const demoActionDetail = document.getElementById('demo-action-detail');
        const scanningLine = document.getElementById('scanning-line');
        const resultsContainer = document.getElementById('results-container');

        const simulationSteps = [
            { msg: "Initializing secure browser context...", detail: "Allocating memory and sandbox environment", progress: 15, delay: 800 },
            { msg: "Navigating to target industry databases...", detail: "GET https://example-industry-db.com/reports", progress: 35, delay: 1200 },
            { msg: "Parsing DOM elements for structured data...", detail: "Extracting tables, metadata, and text nodes", progress: 60, delay: 1500 },
            { msg: "Cross-referencing findings with brand guidelines...", detail: "Matching extracted entities with user context", progress: 80, delay: 1000 },
            { msg: "Compiling organized results...", detail: "Formatting JSON and generating summary cards", progress: 100, delay: 800 }
        ];

        const sampleResults = [
            { title: "Market Trend Report 2026", source: "IndustryDaily.com", metric: "+24% YoY Growth", tag: "Primary Source" },
            { title: "Competitor Packaging Analysis", source: "EcoWatch Blog", metric: "12 Brands Analyzed", tag: "Secondary" },
            { title: "Supply Chain Sustainability", source: "GlobalTrade.org", metric: "85% Compliance Rate", tag: "Data Point" },
            { title: "Consumer Sentiment Summary", source: "SocialListen API", metric: "4.2/5 Avg Rating", tag: "Aggregated" }
        ];

        function addLogEntry(text, type = 'info') {
            const entry = document.createElement('div');
            entry.className = 'mb-1 font-mono text-xs';
            const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

            if (type === 'success') {
                entry.innerHTML = `<span class="text-paper/50">[${timestamp}]</span> <span class="text-lime">✓ ${text}</span>`;
            } else if (type === 'action') {
                entry.innerHTML = `<span class="text-paper/50">[${timestamp}]</span> <span class="text-sky">&gt; ${text}</span>`;
            } else {
                entry.innerHTML = `<span class="text-paper/50">[${timestamp}]</span> <span class="text-paper/80">${text}</span>`;
            }
            demoLog.appendChild(entry);
            demoLog.scrollTop = demoLog.scrollHeight;
        }

        function currentDemo() {
            return window.selectedDemo || null;
        }

        function buildResults() {
            var demo = currentDemo();
            if (!demo) return sampleResults;
            var cat = demo.category === 'student' ? 'Student demo' : 'General demo';
            return [
                { title: demo.title, source: 'Demo #' + demo.id + ' · ' + cat, metric: 'rtrvr.ai prompt', tag: 'Input' },
                { title: 'Collected JSON', source: 'Fields from the prompt above', metric: 'Structured output', tag: 'rtrvr.ai' },
                { title: 'Page to build', source: demo.websim, metric: 'Websim spec', tag: 'Websim' },
                { title: 'Ready to try', source: 'Open demo.html#demo-' + demo.id + ' for the full prompt pair', metric: 'Next step', tag: 'Demo' }
            ];
        }

        async function runSimulation() {
            runDemoBtn.disabled = true;
            runDemoBtn.innerHTML = `<svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-ink" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Running...`;

            demoIdle.classList.add('hidden');
            demoComplete.classList.add('hidden');
            demoProgress.classList.remove('hidden');
            demoLog.innerHTML = ''; // Clear previous logs
            addLogEntry("Simulation initiated by user.", "info");
            var activeDemo = currentDemo();
            if (activeDemo) {
                addLogEntry("Input demo: " + activeDemo.title + " (demo #" + activeDemo.id + ")", "info");
                activeDemo.rtrvr.split("\n").forEach(function (line) {
                    if (line.trim()) addLogEntry(line.trim(), "action");
                });
            }

            for (const step of simulationSteps) {
                addLogEntry(step.msg, "action");
                progressStepText.textContent = step.msg;
                demoActionDetail.textContent = step.detail;

                // Animate progress bar
                progressBar.style.width = `${step.progress}%`;
                progressPercent.textContent = `${step.progress}%`;

                if (step.progress > 30 && step.progress < 90) {
                    scanningLine.classList.remove('hidden');
                } else {
                    scanningLine.classList.add('hidden');
                }

                await new Promise(resolve => setTimeout(resolve, step.delay));
            }

            addLogEntry("Research compilation complete.", "success");
            addLogEntry("Session data retained locally only.", "info");

            await new Promise(resolve => setTimeout(resolve, 500));

            demoProgress.classList.add('hidden');
            demoComplete.classList.remove('hidden');
            runDemoBtn.disabled = false;
            runDemoBtn.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg> Re-run Simulation`;

            // Render results
            resultsContainer.innerHTML = '';
            var currentResults = buildResults();
            currentResults.forEach((res, index) => {
                const card = document.createElement('div');
                card.className = 'bg-canvas border border-ink rounded-card p-4';
                card.innerHTML = `
                    <div class="flex justify-between items-start gap-2 mb-2">
                        <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-ink bg-lime border border-ink px-2 py-0.5 rounded-control">${res.tag}</span>
                        <svg class="w-4 h-4 text-muted shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                    </div>
                    <h4 class="text-ink font-extrabold text-sm mb-1">${res.title}</h4>
                    <p class="text-xs text-muted mb-3">${res.source}</p>
                    <div class="flex items-center gap-2 text-xs font-mono font-semibold text-ink">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                        ${res.metric}
                    </div>
                `;
                // Staggered animation
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                resultsContainer.appendChild(card);
                setTimeout(() => {
                    card.style.transition = 'all 0.3s ease-out';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }

        runDemoBtn.addEventListener('click', runSimulation);

        // --- Copy & Download Functions ---
        function copyResults() {
            const text = buildResults().map(r => `${r.title} (${r.source}): ${r.metric}`).join('\n');
            navigator.clipboard.writeText(`Simulated Research Summary:\n\n${text}\n\n[Generated by rtrvr.ai Prototype]`).then(() => {
                alert('Summary copied to clipboard!');
            });
        }

        function downloadResults() {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(buildResults(), null, 2));
            const downloadAnchorNode = document.createElement('a');
            downloadAnchorNode.setAttribute("href", dataStr);
            downloadAnchorNode.setAttribute("download", "rtrvr_simulated_results.json");
            document.body.appendChild(downloadAnchorNode);
            downloadAnchorNode.click();
            downloadAnchorNode.remove();
        }

        // --- Pitch Copy Template ---
        const copyPitchBtn = document.getElementById('copy-pitch-btn');
        const pitchCopiedMsg = document.getElementById('pitch-copied-msg');

        copyPitchBtn.addEventListener('click', () => {
            const template = `PITCH OUTLINE TEMPLATE:

1. The Hook: "Manual competitive research is costing your team X hours per week."
2. The Solution: "rtrvr.ai automates browser-based data collection, transforming unstructured web data into structured insights in minutes, not days."
3. The Proof: "In our simulation, we extracted and organized key market metrics from multiple sources with zero manual intervention."
4. The Ask: "Let's schedule a 15-minute call to discuss a pilot program for your intelligence team."`;

            navigator.clipboard.writeText(template).then(() => {
                pitchCopiedMsg.classList.remove('hidden');
                setTimeout(() => pitchCopiedMsg.classList.add('hidden'), 3000);
            });
        });

        // Initialize colors on load
        updatePreviewColors();
    

        // --- Demo prompts picker (uses js/rt-demos.js, student demos first) ---
        (function () {
            var demos = window.RT_DEMOS || [];
            var select = document.getElementById('demo-select');
            var preview = document.getElementById('demo-prompt-preview');
            var catChip = document.getElementById('demo-cat-chip');
            var idChip = document.getElementById('demo-id-chip');
            var useBtn = document.getElementById('demo-use-btn');
            var copyBtn = document.getElementById('demo-copy-btn');
            var openLink = document.getElementById('demo-open-link');
            var status = document.getElementById('demo-use-status');
            if (!select || !demos.length) return;

            function label(d) {
                var cat = d.category === 'student' ? 'Student' : 'General';
                return '#' + d.id + ' ' + cat + ' — ' + d.title;
            }

            select.innerHTML = demos.map(function (d) {
                return '<option value="' + d.id + '">' + label(d).replace(/</g, '&lt;') + '</option>';
            }).join('');

            function current() {
                var id = Number(select.value);
                for (var i = 0; i < demos.length; i++) {
                    if (demos[i].id === id) return demos[i];
                }
                return demos[0];
            }

            function render() {
                var d = current();
                if (!d) return;
                preview.textContent = d.rtrvr;
                catChip.textContent = d.category === 'student' ? 'Student' : 'General';
                catChip.style.background = d.category === 'student' ? '#F3A6C7' : '#8FD3F4';
                idChip.textContent = '#' + d.id;
                openLink.href = 'demo.html#demo-' + d.id;
                var active = document.getElementById('demo-active');
                if (active) active.textContent = 'Input: #' + d.id + ' ' + d.title;
                window.selectedDemo = d;
            }

            select.addEventListener('change', render);

            useBtn.addEventListener('click', function () {
                var d = current();
                if (!d) return;
                var box = document.getElementById('guidelines');
                if (box) {
                    box.value = d.rtrvr;
                    box.dispatchEvent(new Event('input', { bubbles: true }));
                }
                window.selectedDemo = d;
                status.textContent = 'Prompt loaded. Scroll down to "Simulated Research Demo" and press Run.';
                var target = document.getElementById('demo');
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });

            copyBtn.addEventListener('click', function () {
                var d = current();
                if (!d) return;
                var text = d.rtrvr;
                function done(msg) { status.textContent = msg; setTimeout(function () { status.textContent = ''; }, 1800); }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () { done('Prompt copied.'); }).catch(function () { fallback(); });
                } else { fallback(); }
                function fallback() {
                    var a = document.createElement('textarea');
                    a.value = text; a.style.position = 'fixed'; a.style.top = '-1000px';
                    document.body.appendChild(a); a.select();
                    try { document.execCommand('copy'); done('Prompt copied.'); } catch (e) { done('Copy failed. Select the text and copy by hand.'); }
                    a.remove();
                }
            });

            render();
        })();
