document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name');
    const imageUpload = document.getElementById('imageUpload');
    const generateCardBtn = document.getElementById('generateCardBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const shareBtn = document.getElementById('shareBtn');
    const eidCardCanvas = document.getElementById('eidCardCanvas');
    const ctx = eidCardCanvas.getContext('2d');
    const ramadanBtn = document.getElementById('ramadanBtn');
    const eidFitrBtn = document.getElementById('eidFitrBtn');
    const eidAdhaBtn = document.getElementById('eidAdhaBtn');
    const backgroundSelect = document.getElementById('backgroundSelect');

    // --- Google Apps Script URL for sending name to sheet ---
    const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby3QmQxCOgse-DaAVldDGjdVMgHwHoY-aVRZNJ8h6TpPyVFLevB5tbdflp1i58PMzlV9Q/exec';

    // Function to send name to Google Sheets
    async function sendNameToSheet(name) {
        try {
            const response = await fetch(WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors', // To avoid CORS issues
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: name })
            });
            
            console.log('Name sent successfully!');
            // Optional: Add success alert here if needed, but keeping it hidden to avoid annoyance
            
        } catch (error) {
            console.error('Error sending name:', error);
            // Don't stop the process, but show a warning
            Swal.fire({
                icon: 'warning',
                title: 'Alert',
                text: 'An error occurred while saving the name, but the card was generated successfully.',
                confirmButtonText: 'OK'
            });
        }
    }

    // --- Configuration for background images and settings ---
    const cardConfigs = {
        ramadan: {
            backgrounds: [
                {
                    name: 'Ramadan Design 1',
                    file: 'ramadan_1_en.jpg',
                    userImageCircle: { x: 540, y: 416, radius: 321 },
                    userNameText: { x: 525, y: 1477, font: 'bold 45px "Cairo"', color: '#ffffff' }
                },
                {
                    name: 'Ramadan Design 2',
                    file: 'ramadan_2_en.jpg',
                    userImageCircle: { x: 512, y: 444, radius: 194 },
                    userNameText: { x: 520, y: 1628, font: 'bold 45px "Cairo"', color: '#ffffff' }
                },
                {
                    name: 'Ramadan Design 3',
                    file: 'ramadan_3_en.jpg',
                    userImageCircle: { x: 541, y: 784, radius: 264 },
                    userNameText: { x: 520, y: 1690, font: 'bold 54px "Cairo"', color: '#050227' }
                }
            ]
        },
        eidFitr: {
            backgrounds: [
                {
                    name: 'Eid al-Fitr Design 1',
                    file: 'eid_fitr_1_en.jpg',
                    userImageCircle: { x: 540, y: 421, radius: 327 },
                    userNameText: { x: 530, y: 1560, font: 'bold 52px "Cairo"', color: '#C19737' }
                },
                {
                    name: 'Eid al-Fitr Design 2',
                    file: 'eid_fitr_2_en.jpg',
                    userImageCircle: { x: 542, y: 478, radius: 223 },
                    userNameText: { x: 535, y: 1555, font: 'bold 62px "Cairo"', color: '#c27103' }
                },
                {
                    name: 'Eid al-Fitr Design 3',
                    file: 'eid_fitr_3_en.jpg',
                    userImageCircle: { x: 540, y: 413, radius: 303 },
                    userNameText: { x: 538, y: 1560, font: 'bold 60px "Cairo"', color: '#bc902a' }
                }
            ]
        },
        eidAdha: {
            backgrounds: [
                {
                    name: 'Eid al-Adha Design 1',
                    file: 'eid_adha_1_en.jpg',
                    userImageCircle: { x: 540, y: 417, radius: 327 },
                    userNameText: { x: 540, y: 1430, font: 'bold 65px "Cairo"', color: '#b28b67' }
                },
                {
                    name: 'Eid al-Adha Design 2',
                    file: 'eid_adha_2_en.jpg',
                    userImageCircle: { x: 645, y: 447, radius: 338 },
                    userNameText: { x: 630, y: 1580, font: 'bold 65px "Cairo"', color: '#c89058' }
                },
                {
                    name: 'Eid al-Adha Design 3',
                    file: 'eid_adha_3_en.jpg',
                    userImageCircle: { x: 540, y: 355, radius: 293 },
                    userNameText: { x: 530, y: 1325, font: 'bold 59px "Cairo"', color: '#c0a27b' }
                }
            ]
        }
    };

    let currentBackground = 'eidAdha'; // Default to Eid al-Adha
    let currentBackgroundIndex = 0; // Default to first background
    const cardBackgroundImage = new Image();

    // Default canvas size
    eidCardCanvas.width = 422;
    eidCardCanvas.height = 750;

    const drawInitialBackground = () => {
        if (cardBackgroundImage.complete && cardBackgroundImage.naturalWidth > 0) {
            eidCardCanvas.width = cardBackgroundImage.width;
            eidCardCanvas.height = cardBackgroundImage.height;
            ctx.drawImage(cardBackgroundImage, 0, 0, eidCardCanvas.width, eidCardCanvas.height);
        } else {
            ctx.fillStyle = '#f0f0f0';
            ctx.fillRect(0, 0, eidCardCanvas.width, eidCardCanvas.height);
            ctx.fillStyle = 'black';
            ctx.textAlign = 'center';
            ctx.font = '16px Arial';
            ctx.fillText('Loading background image...', eidCardCanvas.width / 2, eidCardCanvas.height / 2);
        }
    };

    const updateBackgroundOptions = () => {
        backgroundSelect.innerHTML = ''; // Clear existing options
        cardConfigs[currentBackground].backgrounds.forEach((bg, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = bg.name;
            backgroundSelect.appendChild(option);
        });
        backgroundSelect.value = currentBackgroundIndex;
    };

    const loadBackgroundImage = (type, index = 0) => {
        currentBackground = type;
        currentBackgroundIndex = index;
        cardBackgroundImage.src = cardConfigs[type].backgrounds[index].file;
        document.querySelectorAll('.event-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`${type}Btn`).classList.add('active');
        updateBackgroundOptions();
    };

    cardBackgroundImage.onload = () => {
        drawInitialBackground();
    };

    cardBackgroundImage.onerror = () => {
        console.error('Failed to load background image:', cardConfigs[currentBackground].backgrounds[currentBackgroundIndex].file);
        Swal.fire({
            icon: 'error',
            title: 'Loading Error',
            text: `Failed to load the background image. Please ensure the image "${cardConfigs[currentBackground].backgrounds[currentBackgroundIndex].file}" exists in the project folder.`,
            confirmButtonText: 'OK'
        });
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, eidCardCanvas.width, eidCardCanvas.height);
        ctx.fillStyle = 'red';
        ctx.textAlign = 'center';
        ctx.font = '16px Arial';
        ctx.fillText('Error loading background image. Ensure it exists.', eidCardCanvas.width / 2, eidCardCanvas.height / 2);
    };

    // Load default background (Eid al-Adha, first option)
    loadBackgroundImage('ramadan', 0);

    // Event listeners for buttons
    ramadanBtn.addEventListener('click', () => loadBackgroundImage('ramadan', 0));
    eidFitrBtn.addEventListener('click', () => loadBackgroundImage('eidFitr', 0));
    eidAdhaBtn.addEventListener('click', () => loadBackgroundImage('eidAdha', 0));

    // Event listener for background selection
    backgroundSelect.addEventListener('change', () => {
        loadBackgroundImage(currentBackground, parseInt(backgroundSelect.value));
    });

    downloadBtn.style.display = 'none';
    shareBtn.style.display = 'none';

    // Modified event listener for generateCardBtn to be async and send name
    generateCardBtn.addEventListener('click', async () => {
        const name = nameInput.value.trim();
        const imageFile = imageUpload.files[0];

        if (!name) {
            Swal.fire({
                icon: 'info',
                title: 'Name Required',
                text: 'Please enter a name.',
                confirmButtonText: 'OK'
            });
            return;
        }

        if (!imageFile) {
            Swal.fire({
                icon: 'info',
                title: 'Image Required',
                text: 'Please select an image to upload.',
                confirmButtonText: 'OK'
            });
            return;
        }

        if (!cardBackgroundImage.complete || cardBackgroundImage.naturalWidth === 0) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'The background image has not loaded yet or failed to load. Please wait and try again.',
                confirmButtonText: 'OK'
            });
            return;
        }

        // Send the name to the sheet first
        await sendNameToSheet(name);

        const reader = new FileReader();
        reader.onload = function (event) {
            const userImg = new Image();
            userImg.onload = function () {
                ctx.drawImage(cardBackgroundImage, 0, 0, eidCardCanvas.width, eidCardCanvas.height);

                // Use the configuration for the current background image
                const config = cardConfigs[currentBackground].backgrounds[currentBackgroundIndex];

                ctx.save();
                ctx.beginPath();
                ctx.arc(config.userImageCircle.x, config.userImageCircle.y, config.userImageCircle.radius, 0, Math.PI * 2, true);
                ctx.closePath();
                ctx.clip();

                let sx = 0, sy = 0, sWidth = userImg.width, sHeight = userImg.height;
                const imgAspectRatio = userImg.width / userImg.height;
                const circleDiameter = config.userImageCircle.radius * 2;

                if (imgAspectRatio > 1) {
                    sHeight = userImg.height;
                    sWidth = sHeight;
                    sx = (userImg.width - sWidth) / 2;
                } else {
                    sWidth = userImg.width;
                    sHeight = sWidth;
                    sy = (userImg.height - sHeight) / 2;
                }
                ctx.drawImage(userImg, sx, sy, sWidth, sHeight,
                    config.userImageCircle.x - config.userImageCircle.radius,
                    config.userImageCircle.y - config.userImageCircle.radius,
                    circleDiameter, circleDiameter);
                ctx.restore();

                ctx.fillStyle = config.userNameText.color;
                ctx.font = config.userNameText.font;
                ctx.textAlign = 'center';
                ctx.fillText(name, config.userNameText.x, config.userNameText.y);

                downloadBtn.href = eidCardCanvas.toDataURL('image/jpeg');
                downloadBtn.download = `greeting_card_${currentBackground}_${currentBackgroundIndex + 1}.png`;
                downloadBtn.style.display = 'block';
                shareBtn.style.display = 'block';

                Swal.fire({
                    icon: 'success',
                    title: 'Card Generated Successfully',
                    text: 'Click the download or share button to proceed.',
                    confirmButtonText: 'OK'
                });

                // Share button logic
                shareBtn.onclick = () => {
                    const dataUrl = eidCardCanvas.toDataURL('image/png');
                    fetch(dataUrl)
                        .then(res => res.blob())
                        .then(blob => {
                            const file = new File([blob], `greeting_card_${currentBackground}_${currentBackgroundIndex + 1}.png`, { type: blob.type });
                            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                                navigator.share({
                                    title: `Greeting Card for ${currentBackground === 'ramadan' ? 'Ramadan' : currentBackground === 'eidFitr' ? 'Eid al-Fitr' : 'Eid al-Adha'}`,
                                    text: `I designed a ${currentBackground === 'ramadan' ? 'Ramadan' : currentBackground === 'eidFitr' ? 'Eid al-Fitr' : 'Eid al-Adha'} greeting card! 🎉🌙`,
                                    files: [file]
                                }).then(() => {
                                    // Share success
                                }).catch(err => {
                                    Swal.fire({
                                        icon: 'error',
                                        title: 'Sharing Error',
                                        text: 'An error occurred while trying to share. Please try again.',
                                        confirmButtonText: 'OK'
                                    });
                                });
                            } else {
                                Swal.fire({
                                    icon: 'info',
                                    title: 'Sharing Not Supported',
                                    text: 'Sharing is not supported in this browser. Try downloading the card and sharing it manually.',
                                    confirmButtonText: 'OK'
                                });
                            }
                        });
                };
            };
            userImg.onerror = () => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Failed to load the selected image. Please try another valid image.',
                    confirmButtonText: 'OK'
                });
            };
            userImg.src = event.target.result;
        };
        reader.readAsDataURL(imageFile);
    });

    // Dark Mode Toggle (integrated here)
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        // Optionally save preference to localStorage
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // Load theme preference on page load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
});