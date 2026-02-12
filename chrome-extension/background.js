// Background service worker

chrome.runtime.onInstalled.addListener(() => {
    console.log('AI Productivity Toolkit installed.');
});

// Store the capture tab ID and coordinates temporarily
let captureTarget = null;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "capture_selection") {
        // Logic if we want to initiate from background (less common for this flow)
    }

    if (request.action === "capture_area") {
        // 1. Capture the visible tab
        chrome.tabs.captureVisibleTab(null, { format: "png" }, (dataUrl) => {
            if (chrome.runtime.lastError) {
                console.error(chrome.runtime.lastError);
                sendResponse({ error: "Capture failed" });
                return;
            }

            // 2. Crop the image (This usually requires an Offscreen document or a canvas in a popup/content script)
            // For V3 compatibility without offscreen, we can send the full image and coords back to content script
            // or popup to crop. Here we will mock the OCR result directly for simplicity 
            // as real cropping in service worker is complex without offscreen API setup.

            console.log("Captured visible tab. Coordinates:", request.coords);

            // Mock OCR Processing
            const mockText = "Extracted Text:\nTo build a suite of lightweight AI-powered Chrome Extensions that help professionals save time and increase productivity.";

            // Store result so popup can pick it up
            chrome.storage.local.set({ lastOcrResult: mockText }, () => {
                // Optional: Notification
                chrome.notifications.create({
                    type: 'basic',
                    iconUrl: 'icons/icon48.png',
                    title: 'OCR Complete',
                    message: 'Text extracted and saved to clipboard (simulated).'
                });
            });

            sendResponse({ success: true, text: mockText });
        });
        return true; // Keep message channel open for async response
    }
});
