
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const qualitySlider = document.getElementById('quality');
const qualityVal = document.getElementById('quality-val');
const resultBox = document.getElementById('result-box');
const previewImg = document.getElementById('preview-img');
const jpgLinkInput = document.getElementById('jpg-link');
const downloadBtn = document.getElementById('download-btn');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let loadedImage = null;
let originalName = 'converted-image';

// Qualité de conversion
qualitySlider.addEventListener('input', () => {
    qualityVal.innerText = qualitySlider.value + '%';

    if (loadedImage) convertToJpg();
});

// Gestion du glisser-déposer
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');

    if (e.dataTransfer.files.length) {
        handleFile(e.dataTransfer.files[0]);
    }
});

// Sélection de fichier
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length) {
        handleFile(e.target.files[0]);
    }
});

// Chargement de l'image
function handleFile(file) {
    if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file.');
        return;
    }

    originalName = file.name.replace(/\.[^/.]+$/, '');

    const reader = new FileReader();

    reader.onload = (event) => {
        const img = new Image();

        img.onload = () => {
            loadedImage = img;
            convertToJpg();
        };

        img.onerror = () => {
            alert('Unable to load this image.');
        };

        img.src = event.target.result;
    };

    reader.onerror = () => {
        alert('Unable to read this file.');
    };

    reader.readAsDataURL(file);
}

// Conversion en JPG
function convertToJpg() {
    canvas.width = loadedImage.width;
    canvas.height = loadedImage.height;

    // Fond blanc pour les images transparentes
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(loadedImage, 0, 0);

    const quality = parseInt(qualitySlider.value, 10) / 100;
    const jpgDataUrl = canvas.toDataURL('image/jpeg', quality);

    // Aperçu de l'image
    previewImg.src = jpgDataUrl;

    // Lien de téléchargement
    jpgLinkInput.value = jpgDataUrl;
    downloadBtn.href = jpgDataUrl;
    downloadBtn.download = originalName + '.jpg';

    resultBox.style.display = 'block';
}

// Copier le lien
function copyLink() {
    jpgLinkInput.select();

    navigator.clipboard.writeText(jpgLinkInput.value)
        .then(() => {
            const copyBtn = document.getElementById('copy-btn');

            copyBtn.innerText = 'Copied!';

            setTimeout(() => {
                copyBtn.innerText = 'Copy Link';
            }, 2000);
        })
        .catch(() => {
            alert('Unable to copy the link.');
        });
}
