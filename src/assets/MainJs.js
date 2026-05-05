document.addEventListener('selectstart', (e) => { e.preventDefault(); });
document.addEventListener('keydown', function (e) {
    if (e.key === 'PrintScreen') {
        e.preventDefault();
        alert('Screenshots are not allowed');
    }
});

document.addEventListener('contextmenu', (e) => { e.preventDefault(); });

document.addEventListener('keydown', function (e) {
    if (e.key === 'PrintScreenshots') {
        e.preventDefault();
        alert('Screenshots are not allowed')
    }
})
document.addEventListener('dragstart', (e) => { e.preventDefault(); });
document.addEventListener('keydown', function (e) {
    // Disable F12 key
    if (e.key === 'F12') {
        e.preventDefault();
        alert('Developer tools are not allowed');
    }
    // Disable Ctrl+Shift+I
    if (e.ctrlKey && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        alert('Developer tools are not allowed');
    }
    // Disable Ctrl+Shift+J
    if (e.ctrlKey && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        alert('Developer tools are not allowed');
    }
    // Disable Ctrl+U
    if (e.ctrlKey && e.key === 'U') {
        e.preventDefault();
        alert('Viewing page source is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+S
    if (e.ctrlKey && e.key === 'S') {
        e.preventDefault();
        alert('Saving the page is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+P
    if (e.ctrlKey && e.key === 'P') {
        e.preventDefault();
        alert('Printing the page is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+C
    if (e.ctrlKey && e.key === 'C') {
        e.preventDefault();
        alert('Copying content is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+X
    if (e.ctrlKey && e.key === 'X') {
        e.preventDefault();
        alert('Cutting content is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+V
    if (e.ctrlKey && e.key === 'V') {
        e.preventDefault();
        alert('Pasting content is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+A
    if (e.ctrlKey && e.key === 'A') {
        e.preventDefault();
        alert('Selecting all content is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+F
    if (e.ctrlKey && e.key === 'F') {
        e.preventDefault();
        alert('Finding content is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+H
    if (e.ctrlKey && e.key === 'H') {
        e.preventDefault();
        alert('Viewing history is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+N
    if (e.ctrlKey && e.key === 'N') {
        e.preventDefault();
        alert('Opening a new window is not allowed');
    }
});
document.addEventListener('keydown', function (e) {
    // Disable Ctrl+T
    if (e.ctrlKey && e.key === 'T') {
        e.preventDefault();
        alert('Opening a new tab is not allowed');
    }
});