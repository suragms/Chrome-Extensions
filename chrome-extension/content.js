// Content script

console.log("AI Productivity Toolkit content script loaded.");

let overlay = null;
let startX, startY;
let isSelecting = false;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "start_capture") {
        createOverlay();
        sendResponse({ status: "started" });
    }
    if (request.action === "ping") {
        sendResponse({ status: "pong" });
    }
    return true;
});

function createOverlay() {
    if (overlay) return; // Already exists

    overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100vw';
    overlay.style.height = '100vh';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.3)';
    overlay.style.zIndex = '2147483647'; // Max z-index
    overlay.style.cursor = 'crosshair';

    document.body.appendChild(overlay);

    overlay.addEventListener('mousedown', onMouseDown);
}

function onMouseDown(e) {
    isSelecting = true;
    startX = e.clientX;
    startY = e.clientY;

    const selectionBox = document.createElement('div');
    selectionBox.id = 'ocr-selection-box';
    selectionBox.style.position = 'absolute';
    selectionBox.style.border = '2px solid #3498db';
    selectionBox.style.backgroundColor = 'rgba(52, 152, 219, 0.2)';
    selectionBox.style.left = startX + 'px';
    selectionBox.style.top = startY + 'px';
    selectionBox.style.pointerEvents = 'none'; // Let mouse events pass through to overlay
    overlay.appendChild(selectionBox);

    function onMouseMove(e) {
        if (!isSelecting) return;
        const currentX = e.clientX;
        const currentY = e.clientY;

        const width = Math.abs(currentX - startX);
        const height = Math.abs(currentY - startY);
        const left = Math.min(currentX, startX);
        const top = Math.min(currentY, startY);

        selectionBox.style.width = width + 'px';
        selectionBox.style.height = height + 'px';
        selectionBox.style.left = left + 'px';
        selectionBox.style.top = top + 'px';
    }

    function onMouseUp(e) {
        isSelecting = false;
        overlay.removeEventListener('mousemove', onMouseMove);
        overlay.removeEventListener('mouseup', onMouseUp);
        overlay.removeEventListener('mousedown', onMouseDown);

        // Remove overlay
        document.body.removeChild(overlay);
        overlay = null;

        const rect = selectionBox.getBoundingClientRect();

        // Send coordinates to background for capture
        chrome.runtime.sendMessage({
            action: "capture_area",
            coords: {
                x: rect.left,
                y: rect.top,
                width: rect.width,
                height: rect.height,
                pixelRatio: window.devicePixelRatio
            }
        });
    }

    overlay.addEventListener('mousemove', onMouseMove);
    overlay.addEventListener('mouseup', onMouseUp);
}
