document.addEventListener('DOMContentLoaded', () => {
    // Tab Switching Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}-section`).classList.add('active');
        });
    });

    // --- Email Writer Logic ---
    const emailGenerateBtn = document.getElementById('email-generate-btn');
    const emailResultDiv = document.getElementById('email-result');
    const emailResultText = emailResultDiv.querySelector('textarea');
    const emailCopyBtn = emailResultDiv.querySelector('.copy-btn');

    emailGenerateBtn.addEventListener('click', async () => {
        const tone = document.getElementById('email-tone').value;
        const prompt = document.getElementById('email-prompt').value;

        if (!prompt) {
            alert('Please enter a prompt.');
            return;
        }

        emailGenerateBtn.textContent = 'Generating...';
        emailGenerateBtn.disabled = true;

        try {
            const response = await fetch('http://localhost:3000/api/email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tone, prompt })
            });

            const data = await response.json();

            if (response.status === 429) {
                // Rate limit exceeded
                emailResultText.value = `⚠️ ${data.message}\n\nYou have used all ${data.limit} free requests for today. Please try again tomorrow or upgrade to premium for unlimited access.`;
                emailResultDiv.classList.remove('hidden');
                return;
            }

            if (!response.ok) throw new Error(data.error || 'Network response was not ok');

            // Show remaining requests
            const remaining = response.headers.get('X-RateLimit-Remaining');
            if (remaining !== null) {
                console.log(`Requests remaining today: ${remaining}`);
            }

            emailResultText.value = data.email;
            emailResultDiv.classList.remove('hidden');
        } catch (error) {
            console.error('Error:', error);
            emailResultText.value = 'Error generating email. Ensure backend is running.';
            emailResultDiv.classList.remove('hidden');
        } finally {
            emailGenerateBtn.textContent = 'Generate Email';
            emailGenerateBtn.disabled = false;
        }
    });

    emailCopyBtn.addEventListener('click', () => {
        emailResultText.select();
        document.execCommand('copy');
        emailCopyBtn.textContent = 'Copied!';
        setTimeout(() => emailCopyBtn.textContent = 'Copy', 2000);
    });


    // --- LinkedIn Logic ---
    const linkedinGenerateBtn = document.getElementById('linkedin-generate-btn');
    const linkedinResultDiv = document.getElementById('linkedin-result');
    const linkedinResultText = linkedinResultDiv.querySelector('textarea');
    const linkedinCopyBtn = linkedinResultDiv.querySelector('.copy-btn');

    linkedinGenerateBtn.addEventListener('click', async () => {
        const url = document.getElementById('linkedin-url').value;
        const context = document.getElementById('linkedin-context').value;

        if (!context && !url) {
            alert('Please provide a URL or context.');
            return;
        }

        linkedinGenerateBtn.textContent = 'Generating...';
        linkedinGenerateBtn.disabled = true;

        try {
            const response = await fetch('http://localhost:3000/api/linkedin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, context })
            });

            const data = await response.json();

            if (response.status === 429) {
                // Rate limit exceeded
                linkedinResultText.value = `⚠️ ${data.message}\n\nYou have used all ${data.limit} free requests for today. Please try again tomorrow or upgrade to premium for unlimited access.`;
                linkedinResultDiv.classList.remove('hidden');
                return;
            }

            if (!response.ok) throw new Error(data.error || 'Network response was not ok');

            // Show remaining requests
            const remaining = response.headers.get('X-RateLimit-Remaining');
            if (remaining !== null) {
                console.log(`Requests remaining today: ${remaining}`);
            }

            linkedinResultText.value = data.message;
            linkedinResultDiv.classList.remove('hidden');
        } catch (error) {
            console.error('Error:', error);
            linkedinResultText.value = 'Error generating message. Ensure backend is running.';
            linkedinResultDiv.classList.remove('hidden');
        } finally {
            linkedinGenerateBtn.textContent = 'Generate Message';
            linkedinGenerateBtn.disabled = false;
        }
    });

    linkedinCopyBtn.addEventListener('click', () => {
        linkedinResultText.select();
        document.execCommand('copy');
        linkedinCopyBtn.textContent = 'Copied!';
        setTimeout(() => linkedinCopyBtn.textContent = 'Copy', 2000);
    });


    // --- WhatsApp Logic ---
    const whatsappSendBtn = document.getElementById('whatsapp-send-btn');
    const whatsappStatus = document.getElementById('whatsapp-status');

    whatsappSendBtn.addEventListener('click', () => {
        const fileInput = document.getElementById('whatsapp-csv');
        const file = fileInput.files[0];
        const msgTemplate = document.getElementById('whatsapp-msg').value;

        if (!file) {
            alert('Please upload a CSV file.');
            return;
        }
        if (!msgTemplate) {
            alert('Please enter a message.');
            return;
        }

        const reader = new FileReader();
        reader.onload = function (e) {
            const text = e.target.result;
            const rows = text.split('\n');
            let count = 0;

            // Simple parsing assuming Name,Phone format (skip header if present logic needed, but keeping simple)
            rows.forEach((row, index) => {
                const cols = row.split(',');
                if (cols.length >= 2) {
                    const name = cols[0].trim();
                    const phone = cols[1].trim();

                    if (phone) { // Basic validation
                        // Simple delay simulation to avoid instant popup blocking
                        setTimeout(() => {
                            const msg = msgTemplate.replace('{name}', name);
                            const url = `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(msg)}`;
                            window.open(url, '_blank');
                            whatsappStatus.textContent = `Opened chat for ${name} (${index + 1}/${rows.length})`;
                        }, index * 3000); // 3 seconds delay between tabs
                        count++;
                    }
                }
            });
            whatsappStatus.textContent = `Processing ${count} contacts...`;
        };
        reader.readAsText(file);
    });


    // --- OCR Logic ---
    const ocrCaptureBtn = document.getElementById('ocr-capture-btn');
    const ocrResultDiv = document.getElementById('ocr-result');
    const ocrResultText = ocrResultDiv.querySelector('textarea');
    const ocrCopyBtn = ocrResultDiv.querySelector('.copy-btn');

    ocrCaptureBtn.addEventListener('click', () => {
        // Close popup to take screenshot (optional, but usually better for full screen capture)
        // For partial capture, we need content script injection

        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            chrome.tabs.sendMessage(tabs[0].id, { action: "start_capture" }, (response) => {
                if (chrome.runtime.lastError) {
                    whatsappStatus.textContent = "Error: Refresh the page and try again.";
                } else {
                    window.close(); // Close popup so user can select area
                }
            });
        });
    });

    // Listen for OCR result from background/content
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === "ocr_result") {
            // Since popup closes on capture start, this might not be received here if we don't reopen it.
            // Usually, we would save result to storage and show it when user reopens,
            // OR use a sidePanel or notification.
            // For simplicity: We will just log it or maybe show a notification.
            // In a real app, we'd store it in local storage.
        }
    });

    // Load partial OCR result if exists (simplified)
    chrome.storage.local.get(['lastOcrResult'], (result) => {
        if (result.lastOcrResult) {
            ocrResultText.value = result.lastOcrResult;
            ocrResultDiv.classList.remove('hidden');
            // Clear it so it doesn't persist forever
            chrome.storage.local.remove(['lastOcrResult']);
        }
    });

    ocrCopyBtn.addEventListener('click', () => {
        ocrResultText.select();
        document.execCommand('copy');
        ocrCopyBtn.textContent = 'Copied!';
        setTimeout(() => ocrCopyBtn.textContent = 'Copy', 2000);
    });
});
