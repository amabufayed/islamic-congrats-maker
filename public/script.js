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
                { name: 'تصميم رمضان 4', file: 'ramadan_4.png', isNew: true, userImageCircle: { x: 535, y: 547, radius: 205 }, userNameText: { x: 530, y: 1503, font: 'bold 54px "Cairo"', color: '#c2954c' } },
                { name: 'تصميم رمضان 5', file: 'ramadan_5.png', isNew: true, userImageCircle: { x: 678, y: 480, radius: 290 }, userNameText: { x: 688, y: 1350, font: 'bold 54px "Cairo"', color: '#c49c5d' } },
                { name: 'تصميم رمضان 6', file: 'ramadan_6.png', isNew: true, userImageCircle: { x: 540, y: 559, radius: 262 }, userNameText: { x: 539, y: 1580, font: 'bold 50px "Cairo"', color: '#f0eee1' } },
                { name: 'تصميم رمضان 1', file: 'ramadan_1.jpg', userImageCircle: { x: 540, y: 416, radius: 321 }, userNameText: { x: 535, y: 1477, font: 'bold 42px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم رمضان 2', file: 'ramadan_2.jpg', userImageCircle: { x: 512, y: 444, radius: 194 }, userNameText: { x: 520, y: 1628, font: 'bold 45px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم رمضان 3', file: 'ramadan_3.jpg', userImageCircle: { x: 541, y: 784, radius: 264 }, userNameText: { x: 531, y: 1690, font: 'bold 45px "Cairo"', color: '#050227' } }
            ]
        },
        eidFitr: {
            backgrounds: [
                { name: 'تصميم عيد الفطر 4', file: 'eid_fitr_4.png', isNew: true, userImageCircle: { x: 540, y: 371, radius: 312 }, userNameText: { x: 540, y: 1500, font: 'bold 58px "Cairo"', color: '#455a8d' } },
                { name: 'تصميم عيد الفطر 5', file: 'eid_fitr_5.png', isNew: true, userImageCircle: { x: 540, y: 399, radius: 307 }, userNameText: { x: 540, y: 1510, font: 'bold 57px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الفطر 6', file: 'eid_fitr_6.png', isNew: true, userImageCircle: { x: 540, y: 432, radius: 317 }, userNameText: { x: 525, y: 1520, font: 'bold 52px "Cairo"', color: '#ddb361' } },
                { name: 'تصميم عيد الفطر 1', file: 'eid_fitr_1.jpg', userImageCircle: { x: 540, y: 421, radius: 327 }, userNameText: { x: 535, y: 1560, font: 'bold 52px "Cairo"', color: '#C19737' } },
                { name: 'تصميم عيد الفطر 2', file: 'eid_fitr_2.jpg', userImageCircle: { x: 542, y: 478, radius: 223 }, userNameText: { x: 535, y: 1555, font: 'bold 48px "Cairo"', color: '#c27103' } },
                { name: 'تصميم عيد الفطر 3', file: 'eid_fitr_3.jpg', userImageCircle: { x: 540, y: 413, radius: 303 }, userNameText: { x: 538, y: 1500, font: 'bold 60px "Cairo"', color: '#bc902a' } }
            ]
        },
        eidAdha: {
            backgrounds: [
                { name: 'تصميم عيد الأضحى 4', file: 'eid_adha_4.png', isNew: true, userImageCircle: { x: 540, y: 355, radius: 300 }, userNameText: { x: 540, y: 1333, font: 'bold 54px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الأضحى 5', file: 'eid_adha_5.png', isNew: true, userImageCircle: { x: 540, y: 355, radius: 300 }, userNameText: { x: 530, y: 1668, font: 'bold 54px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الأضحى 6', file: 'eid_adha_6.png', isNew: true, userImageCircle: { x: 540, y: 561, radius: 258 }, userNameText: { x: 542, y: 1280, font: 'bold 39px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الأضحى 1', file: 'eid_adha_1.jpg', userImageCircle: { x: 540, y: 417, radius: 327 }, userNameText: { x: 540, y: 1430, font: 'bold 65px "Cairo"', color: '#b28b67' } },
                { name: 'تصميم عيد الأضحى 2', file: 'eid_adha_2.jpg', userImageCircle: { x: 645, y: 447, radius: 338 }, userNameText: { x: 630, y: 1580, font: 'bold 55px "Cairo"', color: '#c89058' } },
                { name: 'تصميم عيد الأضحى 3', file: 'eid_adha_3.jpg', userImageCircle: { x: 540, y: 355, radius: 293 }, userNameText: { x: 535, y: 1325, font: 'bold 52px "Cairo"', color: '#c0a27b' } }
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
        // Native select sync
        backgroundSelect.innerHTML = '';
        cardConfigs[currentBackground].backgrounds.forEach((bg, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = bg.name;
            backgroundSelect.appendChild(option);
        });
        backgroundSelect.value = currentBackgroundIndex;

        // Custom select sync
        const customOptionsContainer = document.getElementById('customSelectOptions');
        if (customOptionsContainer) {
            customOptionsContainer.innerHTML = '';

            const backgrounds = cardConfigs[currentBackground].backgrounds;
            const newBgs = backgrounds.filter(bg => bg.isNew);
            const classicBgs = backgrounds.filter(bg => !bg.isNew);

            const buildOption = (bg, index) => {
                const optDiv = document.createElement('div');
                optDiv.className = 'custom-select-option';
                if (index === currentBackgroundIndex) {
                    optDiv.classList.add('selected');
                }
                const nameSpan = document.createElement('span');
                nameSpan.className = 'option-text';
                nameSpan.textContent = bg.name;
                optDiv.appendChild(nameSpan);
                if (bg.isNew) {
                    const badgeSpan = document.createElement('span');
                    badgeSpan.className = 'badge-new';
                    badgeSpan.textContent = 'جديد';
                    optDiv.appendChild(badgeSpan);
                }
                optDiv.addEventListener('click', () => {
                    loadBackgroundImage(currentBackground, index);
                    document.getElementById('customSelectContainer').classList.remove('open');
                });
                return optDiv;
            };

            if (newBgs.length > 0) {
                // Section header for new templates
                const newHeader = document.createElement('div');
                newHeader.className = 'custom-select-section-header';
                newHeader.innerHTML = '✨ قوالب جديدة';
                customOptionsContainer.appendChild(newHeader);
                newBgs.forEach(bg => {
                    const index = backgrounds.indexOf(bg);
                    customOptionsContainer.appendChild(buildOption(bg, index));
                });
            }

            if (classicBgs.length > 0) {
                // Divider between sections
                if (newBgs.length > 0) {
                    const divider = document.createElement('div');
                    divider.className = 'custom-select-divider';
                    customOptionsContainer.appendChild(divider);

                    const classicHeader = document.createElement('div');
                    classicHeader.className = 'custom-select-section-header classic';
                    classicHeader.innerHTML = '🎨 القوالب الكلاسيكية';
                    customOptionsContainer.appendChild(classicHeader);
                }
                classicBgs.forEach(bg => {
                    const index = backgrounds.indexOf(bg);
                    customOptionsContainer.appendChild(buildOption(bg, index));
                });
            }

            // Update trigger label
            const triggerText = document.getElementById('customSelectValue');
            const currentBg = backgrounds[currentBackgroundIndex];
            if (triggerText) {
                triggerText.innerHTML = currentBg.isNew
                    ? `<span style="color:#ef4444">✨</span> ${currentBg.name}`
                    : currentBg.name;
            }
        }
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

    // Toggle custom select dropdown
    const customSelectContainer = document.getElementById('customSelectContainer');
    const customSelectTrigger = document.getElementById('customSelectTrigger');
    if (customSelectTrigger && customSelectContainer) {
        customSelectTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            customSelectContainer.classList.toggle('open');
        });

        document.addEventListener('click', () => {
            customSelectContainer.classList.remove('open');
        });
    }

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
    generateCardBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();

        if (!name) {
            Swal.fire({
                icon: 'info',
                title: 'أين اسمك الجميل؟ ✍️',
                text: 'يرجى إدخال اسمك لنتمكن من كتابته على بطاقة التهنئة!',
                confirmButtonText: 'سأكتبه الآن ✨'
            });
            return;
        }

        if (!croppedImageBlob && !imageUpload.files[0]) {
            Swal.fire({
                icon: 'info',
                title: 'أضف صورتك الشخصية 📸',
                text: 'لتكتمل بطاقتك، يرجى اختيار صورة وقصّها لتناسب التصميم!',
                confirmButtonText: 'اختر صورة 🎨'
            });
            return;
        }

        if (!cardBackgroundImage.complete) {
            Swal.fire({
                icon: 'error',
                title: 'جاري تهيئة التصميم ⏳',
                text: 'نعمل على تجهيز الخلفية الفنية، يرجى الانتظار للحظات...',
                showConfirmButton: false,
                timer: 1500
            });
            return;
        }

        const progressContainer = document.getElementById('progressContainer');
        const progressFill = document.getElementById('progressFill');
        const progressText = document.querySelector('.progress-text');

        progressContainer.style.display = 'block';
        progressFill.style.width = '20%';
        progressText.textContent = 'جاري معالجة الصورة... 20%';
        generateCardBtn.disabled = true;
        generateCardBtn.textContent = 'جاري الإنشاء...';

        // إرسال الاسم في الخلفية دون تعطيل عملية الإنشاء الفورية
        sendNameToSheet(name);

        try {
            const finalBlob = croppedImageBlob || imageUpload.files[0];
            const reader = new FileReader();
            reader.onload = (e) => {
                progressFill.style.width = '60%';
                progressText.textContent = 'جاري دمج وتوليد البطاقة... 60%';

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
                            title: 'مبارك! بطاقتك جاهزة 🎉',
                            text: 'تم تصميم بطاقة التهنئة الخاصة بك بنجاح وبأعلى جودة. يمكنك تحميلها ومشاركتها مع من تحب الآن!',
                            confirmButtonText: 'رائع! 😍'
                        });
                    }, 300);
                };
                userImg.src = e.target.result;
            };

            reader.readAsDataURL(finalBlob);
        } catch (err) {
            progressContainer.style.display = 'none';
            generateCardBtn.disabled = false;
            generateCardBtn.textContent = 'إنشاء البطاقة';
            Swal.fire({
                icon: 'error',
                title: 'عذراً، حدث خطأ ما ⚠️',
                text: 'لم نتمكن من إتمام العملية، يرجى المحاولة مرة أخرى.',
                confirmButtonText: 'حسناً'
            });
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
                Swal.fire({
                    icon: 'info',
                    title: 'مشاركة البطاقة 📤',
                    text: 'المشاركة المباشرة غير مدعومة في متصفحك الحالي. يرجى تحميل البطاقة ومشاركتها يدوياً مع أصدقائك!',
                    confirmButtonText: 'حسناً، سأحملها 👍'
                });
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