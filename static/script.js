document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const browseBtn = document.getElementById('browseBtn');
    const previewArea = document.getElementById('previewArea');
    const originalImage = document.getElementById('originalImage');
    const resultImage = document.getElementById('resultImage');
    const resultPlaceholder = document.getElementById('resultPlaceholder');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const actions = document.getElementById('actions');
    const resetBtn = document.getElementById('resetBtn');
    const downloadLink = document.getElementById('downloadLink');

    // Trigger file input
    browseBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent bubbling to uploadZone
        fileInput.click();
    });

    uploadZone.addEventListener('click', () => fileInput.click());

    // Drag and Drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('drag-over');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('drag-over');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    resetBtn.addEventListener('click', () => {
        location.reload();
    });

    function handleFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file.');
            return;
        }

        // Show original image
        const reader = new FileReader();
        reader.onload = (e) => {
            originalImage.src = e.target.result;
            showPreview();
            processImage(file);
        };
        reader.readAsDataURL(file);
    }

    function showPreview() {
        uploadZone.classList.add('hidden');
        previewArea.classList.remove('hidden');
        actions.classList.remove('hidden');
        // Reset result state
        resultImage.style.display = 'none';
        resultPlaceholder.style.display = 'none';
        loadingOverlay.classList.remove('hidden');
        downloadLink.classList.add('hidden'); // Hide download until ready
        resetBtn.style.display = 'block'; // Ensure reset is visible
    }

    function processImage(file) {
        const formData = new FormData();
        formData.append('image', file);

        fetch('/remove-bg', {
            method: 'POST',
            body: formData
        })
            .then(async response => {
                if (!response.ok) {
                    const text = await response.text();
                    throw new Error(text || 'Processing failed');
                }
                return response.blob();
            })
            .then(blob => {
                const url = URL.createObjectURL(blob);
                resultImage.src = url;
                resultImage.style.display = 'block';
                loadingOverlay.classList.add('hidden');

                // Setup download
                downloadLink.href = url;
                downloadLink.download = `removed-bg-${file.name.split('.')[0]}.png`;
                downloadLink.classList.remove('hidden');
            })
            .catch(error => {
                console.error(error);
                loadingOverlay.classList.add('hidden');
                resultPlaceholder.textContent = 'Error: ' + error.message;
                resultPlaceholder.style.display = 'block';
                alert('Error: ' + error.message);
            });
    }
});
