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

    // --- رابط Google Apps Script لإرسال الاسم إلى الشيت ---
    const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby3QmQxCOgse-DaAVldDGjdVMgHwHoY-aVRZNJ8h6TpPyVFLevB5tbdflp1i58PMzlV9Q/exec';

    // دالة لإرسال الاسم إلى Google Sheets
    async function sendNameToSheet(name) {
        try {
            const response = await fetch(WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors', // لتجنب مشاكل CORS
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: name })
            });
            
            console.log('تم إرسال الاسم بنجاح!');
            // اختياري: يمكن إضافة تنبيه نجاح هنا، لكنناه مختبئاً لتجنب الإزعاج
            
        } catch (error) {
            console.error('خطأ في إرسال الاسم:', error);
            // لا توقف العملية، لكن أظهر تنبيهاً
            Swal.fire({
                icon: 'warning',
                title: 'تنبيه',
                text: 'حدث خطأ في حفظ الاسم، لكن البطاقة تم إنشاؤها بنجاح.',
                confirmButtonText: 'حسناً'
            });
        }
    }

    // --- Configuration for background images and settings ---
    const cardConfigs = {
        ramadan: {
            backgrounds: [
                {
                    name: 'تصميم رمضان 1',
                    file: 'ramadan_1.jpg',
                    userImageCircle: { x: 540, y: 416, radius: 321 },
                    userNameText: { x: 525, y: 1477, font: 'bold 45px "Cairo"', color: '#ffffff' }
                },
                {
                    name: 'تصميم رمضان 2',
                    file: 'ramadan_2.jpg',
                    userImageCircle: { x: 512, y: 444, radius: 194 },
                    userNameText: { x: 520, y: 1628, font: 'bold 45px "Cairo"', color: '#ffffff' }
                },
                {
                    name: 'تصميم رمضان 3',
                    file: 'ramadan_3.jpg',
                    userImageCircle: { x: 541, y: 784, radius: 264 },
                    userNameText: { x: 520, y: 1690, font: 'bold 54px "Cairo"', color: '#050227' }
                }
            ]
        },
        eidFitr: {
            backgrounds: [
                {
                    name: 'تصميم عيد الفطر 1',
                    file: 'eid_fitr_1.jpg',
                    userImageCircle: { x: 540, y: 421, radius: 327 },
                    userNameText: { x: 530, y: 1560, font: 'bold 52px "Cairo"', color: '#C19737' }

                },
                {
                    name: 'تصميم عيد الفطر 2',
                    file: 'eid_fitr_2.jpg',
                    userImageCircle: { x: 542, y: 478, radius: 223 },
                    userNameText: { x: 535, y: 1555, font: 'bold 62px "Cairo"', color: '#c27103' }
                },
                {
                    name: 'تصميم عيد الفطر 3',
                    file: 'eid_fitr_3.jpg',
                    userImageCircle: { x: 540, y: 413, radius: 303 },
                    userNameText: { x: 538, y: 1500, font: 'bold 60px "Cairo"', color: '#bc902a' }
                }
            ]
        },
        eidAdha: {
            backgrounds: [
                {
                    name: 'تصميم عيد الأضحى 1',
                    file: 'eid_adha_1.jpg',
                    userImageCircle: { x: 540, y: 417, radius: 327 },
                    userNameText: { x: 540, y: 1430, font: 'bold 65px "Cairo"', color: '#b28b67' }

                },
                {
                    name: 'تصميم عيد الأضحى 2',
                    file: 'eid_adha_2.jpg',
                    userImageCircle: { x: 645, y: 447, radius: 338 },
                    userNameText: { x: 630, y: 1580, font: 'bold 65px "Cairo"', color: '#c89058' }
                },
                {
                    name: 'تصميم عيد الأضحى 3',
                    file: 'eid_adha_3.jpg',
                    userImageCircle: { x: 540, y: 355, radius: 293 },
                    userNameText: { x: 530, y: 1325, font: 'bold 59px "Cairo"', color: '#c0a27b' }
                }
            ]
        }
    };

    let currentBackground = 'eidAdha'; // Default to Ramadan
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
            ctx.fillText('جاري تحميل صورة الخلفية...', eidCardCanvas.width / 2, eidCardCanvas.height / 2);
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
        console.error('فشل تحميل صورة الخلفية:', cardConfigs[currentBackground].backgrounds[currentBackgroundIndex].file);
        Swal.fire({
            icon: 'error',
            title: 'خطأ في التحميل',
            text: `فشل تحميل صورة الخلفية. يرجى التأكد من أن الصورة باسم "${cardConfigs[currentBackground].backgrounds[currentBackgroundIndex].file}" موجودة في نفس مجلد المشروع.`,
            confirmButtonText: 'حسناً'
        });
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, eidCardCanvas.width, eidCardCanvas.height);
        ctx.fillStyle = 'red';
        ctx.textAlign = 'center';
        ctx.font = '16px Arial';
        ctx.fillText('خطأ في تحميل صورة الخلفية. تأكد من وجودها.', eidCardCanvas.width / 2, eidCardCanvas.height / 2);
    };

    // Load default background (Ramadan, first option)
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

    // تعديل event listener لزر generateCardBtn ليكون async ويرسل الاسم
    generateCardBtn.addEventListener('click', async () => {
        const name = nameInput.value.trim();
        const imageFile = imageUpload.files[0];

        if (!name) {
            Swal.fire({
                icon: 'info',
                title: 'مطلوب إدخال اسم',
                text: 'من فضلك، أدخل الاسم',
                confirmButtonText: 'حسناً'
            });
            return;
        }

        if (!imageFile) {
            Swal.fire({
                icon: 'info',
                title: 'مطلوب رفع صورة',
                text: 'من فضلك، اختر الصورة المطلوب رفعها من جهازك',
                confirmButtonText: 'حسناً'
            });
            return;
        }

        if (!cardBackgroundImage.complete || cardBackgroundImage.naturalWidth === 0) {
            Swal.fire({
                icon: 'error',
                title: 'خطأ',
                text: 'صورة الخلفية لم يتم تحميلها بالكامل بعد أو حدث خطأ. يرجى الانتظار قليلاً ثم المحاولة مرة أخرى.',
                confirmButtonText: 'حسناً'
            });
            return;
        }

        // أرسل الاسم إلى الشيت أولاً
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
                downloadBtn.download = `بطاقة_تهنئة_${currentBackground}_${currentBackgroundIndex + 1}.png`;
                downloadBtn.style.display = 'block';
                shareBtn.style.display = 'block';

                Swal.fire({
                    icon: 'success',
                    title: 'تم الانتهاء من إنشاء بطاقة التهنئة بنجاح',
                    text: 'اضغط على زر تحميل البطاقة أو مشاركتها',
                    confirmButtonText: 'حسناً'
                });

                // Share button logic
                shareBtn.onclick = () => {
                    const dataUrl = eidCardCanvas.toDataURL('image/png');
                    fetch(dataUrl)
                        .then(res => res.blob())
                        .then(blob => {
                            const file = new File([blob], `بطاقة_تهنئة_${currentBackground}_${currentBackgroundIndex + 1}.png`, { type: blob.type });
                            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                                navigator.share({
                                    title: `بطاقة تهنئة ${currentBackground === 'ramadan' ? 'رمضان' : currentBackground === 'eidFitr' ? 'عيد الفطر' : 'عيد الأضحى'}`,
                                    text: `صممت بطاقة تهنئة ${currentBackground === 'ramadan' ? 'رمضان' : currentBackground === 'eidFitr' ? 'عيد الفطر' : 'عيد الأضحى'} 🎉🌙`,
                                    files: [file]
                                }).then(() => {
                                    // Share success
                                }).catch(err => {
                                    Swal.fire({
                                        icon: 'error',
                                        title: 'خطأ في المشاركة',
                                        text: 'حدث خطأ أثناء محاولة المشاركة. يرجى المحاولة مرة أخرى.',
                                        confirmButtonText: 'حسناً'
                                    });
                                });
                            } else {
                                Swal.fire({
                                    icon: 'info',
                                    title: 'المشاركة غير مدعومة',
                                    text: 'ميزة المشاركة غير مدعومة في هذا المتصفح. جرب تحميل البطاقة ومشاركتها يدويًا.',
                                    confirmButtonText: 'حسناً'
                                });
                            }
                        });
                };
            };
            userImg.onerror = () => {
                Swal.fire({
                    icon: 'error',
                    title: 'خطأ',
                    text: 'فشل تحميل الصورة التي اخترتها. يرجى محاولة اختيار صورة أخرى صالحة.',
                    confirmButtonText: 'حسناً'
                });
            };
            userImg.src = event.target.result;
        };
        reader.readAsDataURL(imageFile);
    });

    // Dark Mode Toggle (دمجتها هنا)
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