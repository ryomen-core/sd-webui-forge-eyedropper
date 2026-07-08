document.addEventListener('pointerdown', function(e) {
    if (e.altKey && e.button === 0) {
        const container = e.target.closest('.forge-image-container');
        if (!container) return;

        const img = container.querySelector('img.forge-image');
        const colorInput = Array.from(document.querySelectorAll('input[type="color"]')).find(input => input.offsetParent !== null); 

        if (img && colorInput) {
            e.preventDefault(); 
            e.stopImmediatePropagation(); 
            
            const rect = img.getBoundingClientRect();
            const scaleX = img.naturalWidth / rect.width;
            const scaleY = img.naturalHeight / rect.height;

            const x = (e.clientX - rect.left) * scaleX;
            const y = (e.clientY - rect.top) * scaleY;

            const tempCanvas = document.createElement('canvas');
            tempCanvas.width = 1;
            tempCanvas.height = 1;
            const ctx = tempCanvas.getContext('2d', { willReadFrequently: true });
            
            ctx.drawImage(img, x, y, 1, 1, 0, 0, 1, 1);
            const pixelData = ctx.getImageData(0, 0, 1, 1).data;
            
            const hexColor = "#" + 
                ("0" + pixelData[0].toString(16)).slice(-2) + 
                ("0" + pixelData[1].toString(16)).slice(-2) + 
                ("0" + pixelData[2].toString(16)).slice(-2);

            colorInput.value = hexColor;
            colorInput.dispatchEvent(new Event('input', { bubbles: true }));
            colorInput.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
}, true);