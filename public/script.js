document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('name');
    const imageUpload = document.getElementById('imageUpload');
    const uploadButton = document.getElementById('uploadButton');
    const generateCardBtn = document.getElementById('generateCardBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const shareBtn = document.getElementById('shareBtn');
    const eidCardCanvas = document.getElementById('eidCardCanvas');
    const ctx = eidCardCanvas.getContext('2d');
    const ramadanBtn = document.getElementById('ramadanBtn');
    const eidFitrBtn = document.getElementById('eidFitrBtn');
    const eidAdhaBtn = document.getElementById('eidAdhaBtn');
    const backgroundSelect = document.getElementById('backgroundSelect');

    // عناصر الاقتصاص
    const cropModal = document.getElementById('cropModal');
    const imageToCrop = document.getElementById('imageToCrop');
    const cancelCrop = document.getElementById('cancelCrop');
    const confirmCrop = document.getElementById('confirmCrop');
    const uploadText = uploadButton.querySelector('.upload-text');
    const fileNameSpan = uploadButton.querySelector('.file-name');

    let cropper = null;
    let croppedImageBlob = null;

    // --- رجعتها زي ما كانت بالضبط كما طلبت ---
    const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby3QmQxCOgse-DaAVldDGjdVMgHwHoY-aVRZNJ8h6TpPyVFLevB5tbdflp1i58PMzlV9Q/exec';

    async function sendNameToSheet(name) {
        try {
            const response = await fetch(WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: name })
            });
            
            console.log('تم إرسال الاسم بنجاح!');
        } catch (error) {
            console.error('خطأ في إرسال الاسم:', error);
           
        }
    }

    // --- باقي الكود كما هو مع الاقتصاص فقط ---
    const cardConfigs = {
        ramadan: {
            backgrounds: [
                { name: 'تصميم رمضان 1', file: 'ramadan_1.jpg', userImageCircle: { x: 540, y: 416, radius: 321 }, userNameText: { x: 525, y: 1477, font: 'bold 45px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم رمضان 2', file: 'ramadan_2.jpg', userImageCircle: { x: 512, y: 444, radius: 194 }, userNameText: { x: 520, y: 1628, font: 'bold 45px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم رمضان 3', file: 'ramadan_3.jpg', userImageCircle: { x: 541, y: 784, radius: 264 }, userNameText: { x: 520, y: 1690, font: 'bold 54px "Cairo"', color: '#050227' } }
            ]
        },
        eidFitr: {
            backgrounds: [
                { name: 'تصميم عيد الفطر 1', file: 'eid_fitr_1.jpg', userImageCircle: { x: 540, y: 421, radius: 327 }, userNameText: { x: 530, y: 1560, font: 'bold 52px "Cairo"', color: '#C19737' } },
                { name: 'تصميم عيد الفطر 2', file: 'eid_fitr_2.jpg', userImageCircle: { x: 542, y: 478, radius: 223 }, userNameText: { x: 535, y: 1555, font: 'bold 62px "Cairo"', color: '#c27103' } },
                { name: 'تصميم عيد الفطر 3', file: 'eid_fitr_3.jpg', userImageCircle: { x: 540, y: 413, radius: 303 }, userNameText: { x: 538, y: 1500, font: 'bold 60px "Cairo"', color: '#bc902a' } }
            ]
        },
        eidAdha: {
            backgrounds: [
                { name: 'تصميم عيد الأضحى 1', file: 'eid_adha_1.jpg', userImageCircle: { x: 540, y: 417, radius: 327 }, userNameText: { x: 540, y: 1430, font: 'bold 65px "Cairo"', color: '#b28b67' } },
                { name: 'تصميم عيد الأضحى 2', file: 'eid_adha_2.jpg', userImageCircle: { x: 645, y: 447, radius: 338 }, userNameText: { x: 630, y: 1580, font: 'bold 65px "Cairo"', color: '#c89058' } },
                { name: 'تصميم عيد الأضحى 3', file: 'eid_adha_3.jpg', userImageCircle: { x: 540, y: 355, radius: 293 }, userNameText: { x: 530, y: 1325, font: 'bold 59px "Cairo"', color: '#c0a27b' } }
            ]
        }
    };

    let currentBackground = 'ramadan';
    let currentBackgroundIndex = 0;
    const cardBackgroundImage = new Image();

    eidCardCanvas.width = 422;
    eidCardCanvas.height = 750;

    const drawInitialBackground = () => {
        if (cardBackgroundImage.complete && cardBackgroundImage.naturalWidth > 0) {
            eidCardCanvas.width = cardBackgroundImage.naturalWidth;
            eidCardCanvas.height = cardBackgroundImage.naturalHeight;
            ctx.drawImage(cardBackgroundImage, 0, 0, eidCardCanvas.width, eidCardCanvas.height);
        }
    };

    const updateBackgroundOptions = () => {
        backgroundSelect.innerHTML = '';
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

    cardBackgroundImage.onload = drawInitialBackground;

    loadBackgroundImage('ramadan', 0);

    ramadanBtn.addEventListener('click', () => loadBackgroundImage('ramadan', 0));
    eidFitrBtn.addEventListener('click', () => loadBackgroundImage('eidFitr', 0));
    eidAdhaBtn.addEventListener('click', () => loadBackgroundImage('eidAdha', 0));
    backgroundSelect.addEventListener('change', () => loadBackgroundImage(currentBackground, parseInt(backgroundSelect.value)));

    downloadBtn.style.display = 'none';
    shareBtn.style.display = 'none';

    // ==================== خاصية الاقتصاص ====================
    uploadButton.addEventListener('click', () => imageUpload.click());

    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        fileNameSpan.textContent = file.name;

        const reader = new FileReader();
        reader.onload = (ev) => {
            imageToCrop.src = ev.target.result;
            cropModal.style.display = 'flex';

            if (cropper) cropper.destroy();

            cropper = new Cropper(imageToCrop, {
                aspectRatio: 1,
                viewMode: 1,
                autoCropArea: 0.85,
                responsive: true,
                cropBoxMovable: true,
                cropBoxResizable: true,
                dragMode: 'move',
                background: false,
                modal: true,
                guides: true,
                center: true,
                highlight: false,
            });
        };
        reader.readAsDataURL(file);
    });

    cancelCrop.addEventListener('click', () => {
        cropModal.style.display = 'none';
        if (cropper) cropper.destroy();
        imageUpload.value = '';
        croppedImageBlob = null;
        uploadText.textContent = 'اختر صورة من جهازك';
        fileNameSpan.textContent = '';
    });

    confirmCrop.addEventListener('click', () => {
        if (!cropper) return;

        cropper.getCroppedCanvas({ width: 1080 }).toBlob((blob) => {
            croppedImageBlob = blob;
            cropModal.style.display = 'none';
            uploadText.textContent = 'تم قص الصورة بنجاح ✓';
            if (cropper) cropper.destroy();
        }, 'image/jpeg', 0.95);
    });

    // ==================== إنشاء البطاقة ====================
    generateCardBtn.addEventListener('click', async () => {
        const name = nameInput.value.trim();

        if (!name) {
            Swal.fire({ icon: 'info', title: 'مطلوب الاسم', text: 'من فضلك أدخل اسمك', confirmButtonText: 'حسناً' });
            return;
        }

        if (!croppedImageBlob && !imageUpload.files[0]) {
            Swal.fire({ icon: 'info', title: 'مطلوب صورة', text: 'ارفع وقص صورة أولاً', confirmButtonText: 'حسناً' });
            return;
        }

        if (!cardBackgroundImage.complete) {
            Swal.fire({ icon: 'error', title: 'جاري تحميل الخلفية', text: 'انتظر قليلاً...' });
            return;
        }

        const progressContainer = document.getElementById('progressContainer');
        const progressFill = document.getElementById('progressFill');
        const progressText = document.querySelector('.progress-text');

        progressContainer.style.display = 'block';
        generateCardBtn.disabled = true;
        generateCardBtn.textContent = 'جاري الإنشاء...';

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 18) + 10;
            if (progress > 90) progress = 90;
            progressFill.style.width = progress + '%';
            progressText.textContent = `جاري إنشاء بطاقتك... ${Math.round(progress)}%`;
        }, 280);

        try {
            await sendNameToSheet(name);

            const finalBlob = croppedImageBlob || imageUpload.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                const userImg = new Image();
                userImg.onload = () => {
                    ctx.drawImage(cardBackgroundImage, 0, 0, eidCardCanvas.width, eidCardCanvas.height);

                    const config = cardConfigs[currentBackground].backgrounds[currentBackgroundIndex];

                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(config.userImageCircle.x, config.userImageCircle.y, config.userImageCircle.radius, 0, Math.PI * 2);
                    ctx.clip();

                    const diameter = config.userImageCircle.radius * 2;
                    const ratio = userImg.width / userImg.height;
                    let sw = userImg.width, sh = userImg.height, sx = 0, sy = 0;

                    if (ratio > 1) {
                        sw = sh = userImg.height;
                        sx = (userImg.width - sw) / 2;
                    } else {
                        sw = sh = userImg.width;
                        sy = (userImg.height - sh) / 2;
                    }

                    ctx.drawImage(userImg, sx, sy, sw, sh,
                        config.userImageCircle.x - config.userImageCircle.radius,
                        config.userImageCircle.y - config.userImageCircle.radius,
                        diameter, diameter);
                    ctx.restore();

                    ctx.fillStyle = config.userNameText.color;
                    ctx.font = config.userNameText.font;
                    ctx.textAlign = 'center';
                    ctx.fillText(name, config.userNameText.x, config.userNameText.y);

                    clearInterval(interval);
                    progressFill.style.width = '100%';
                    progressText.textContent = 'تم بنجاح! 🎉';

                    setTimeout(() => {
                        progressContainer.style.display = 'none';
                        downloadBtn.href = eidCardCanvas.toDataURL('image/png');
                        downloadBtn.download = `بطاقة_تهنئة_${name}.png`;
                        downloadBtn.style.display = 'block';
                        shareBtn.style.display = 'block';
                        generateCardBtn.disabled = false;
                        generateCardBtn.textContent = 'إنشاء البطاقة';

                        Swal.fire({
                            icon: 'success',
                            title: 'تم إنشاء البطاقة بنجاح!',
                            text: 'يمكنك التحميل أو المشاركة الآن',
                            confirmButtonText: 'رائع! 😍'
                        });
                    }, 800);
                };
                userImg.src = e.target.result;
            };

            if (finalBlob instanceof Blob) {
                reader.readAsDataURL(finalBlob);
            } else {
                reader.readAsDataURL(finalBlob);
            }
        } catch (err) {
            clearInterval(interval);
            progressContainer.style.display = 'none';
            generateCardBtn.disabled = false;
            generateCardBtn.textContent = 'إنشاء البطاقة';
            Swal.fire('خطأ', 'حدث خطأ، حاول مرة أخرى', 'error');
        }
    });

    // مشاركة + Dark Mode كما كانت
    shareBtn.onclick = () => {
        const dataUrl = eidCardCanvas.toDataURL('image/png');
        fetch(dataUrl).then(res => res.blob()).then(blob => {
            const file = new File([blob], `بطاقة_تهنئة_${nameInput.value.trim() || 'العيد'}.png`, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                navigator.share({
                    title: 'بطاقة تهنئة من تصميمي 🎉',
                    text: 'كل عام وأنتم بخير',
                    files: [file]
                });
            } else {
                Swal.fire('تنبيه', 'المشاركة غير مدعومة، حمل البطاقة وشاركها يدويًا', 'info');
            }
        });
    };

    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
});

function closePrivacyBar() {
    document.getElementById("privacyBar").style.display = "none";
    localStorage.setItem("privacyAccepted", "true");
  }

  window.onload = function () {
    if (localStorage.getItem("privacyAccepted") === "true") {
      document.getElementById("privacyBar").style.display = "none";
    }
  };