/* منطق الصفحة، مشترك بين العربية والإنجليزية. التصاميم المرسومة في templates.js */
(() => {
    // إحداثيات قوالب الصور الجاهزة
    const CONFIGS = {
    ar: {
        ramadan: {
            backgrounds: [
                { name: 'تصميم رمضان 4', file: 'ramadan_4.webp', userImageCircle: { x: 535, y: 547, radius: 205 }, userNameText: { x: 530, y: 1503, font: 'bold 54px "Cairo"', color: '#c2954c' } },
                { name: 'تصميم رمضان 5', file: 'ramadan_5.webp', userImageCircle: { x: 678, y: 480, radius: 290 }, userNameText: { x: 688, y: 1350, font: 'bold 54px "Cairo"', color: '#c49c5d' } },
                { name: 'تصميم رمضان 6', file: 'ramadan_6.webp', userImageCircle: { x: 540, y: 559, radius: 262 }, userNameText: { x: 539, y: 1580, font: 'bold 50px "Cairo"', color: '#f0eee1' } },
                { name: 'تصميم رمضان 1', file: 'ramadan_1.webp', userImageCircle: { x: 540, y: 416, radius: 321 }, userNameText: { x: 535, y: 1477, font: 'bold 42px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم رمضان 2', file: 'ramadan_2.webp', userImageCircle: { x: 512, y: 444, radius: 194 }, userNameText: { x: 520, y: 1628, font: 'bold 45px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم رمضان 3', file: 'ramadan_3.webp', userImageCircle: { x: 541, y: 784, radius: 264 }, userNameText: { x: 531, y: 1690, font: 'bold 45px "Cairo"', color: '#050227' } }
            ]
        },
        eidFitr: {
            backgrounds: [
                { name: 'تصميم عيد الفطر 4', file: 'eid_fitr_4.webp', userImageCircle: { x: 540, y: 371, radius: 312 }, userNameText: { x: 540, y: 1500, font: 'bold 58px "Cairo"', color: '#455a8d' } },
                { name: 'تصميم عيد الفطر 5', file: 'eid_fitr_5.webp', userImageCircle: { x: 540, y: 399, radius: 307 }, userNameText: { x: 540, y: 1510, font: 'bold 57px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الفطر 6', file: 'eid_fitr_6.webp', userImageCircle: { x: 540, y: 432, radius: 317 }, userNameText: { x: 525, y: 1520, font: 'bold 52px "Cairo"', color: '#ddb361' } },
                { name: 'تصميم عيد الفطر 1', file: 'eid_fitr_1.webp', userImageCircle: { x: 540, y: 421, radius: 327 }, userNameText: { x: 535, y: 1560, font: 'bold 52px "Cairo"', color: '#C19737' } },
                { name: 'تصميم عيد الفطر 2', file: 'eid_fitr_2.webp', userImageCircle: { x: 542, y: 478, radius: 223 }, userNameText: { x: 535, y: 1555, font: 'bold 48px "Cairo"', color: '#c27103' } },
                { name: 'تصميم عيد الفطر 3', file: 'eid_fitr_3.webp', userImageCircle: { x: 540, y: 413, radius: 303 }, userNameText: { x: 538, y: 1500, font: 'bold 60px "Cairo"', color: '#bc902a' } }
            ]
        },
        eidAdha: {
            backgrounds: [
                { name: 'تصميم عيد الأضحى 4', file: 'eid_adha_4.webp', userImageCircle: { x: 540, y: 355, radius: 300 }, userNameText: { x: 540, y: 1333, font: 'bold 54px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الأضحى 5', file: 'eid_adha_5.webp', userImageCircle: { x: 540, y: 355, radius: 300 }, userNameText: { x: 530, y: 1668, font: 'bold 54px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الأضحى 6', file: 'eid_adha_6.webp', userImageCircle: { x: 540, y: 561, radius: 258 }, userNameText: { x: 542, y: 1280, font: 'bold 39px "Cairo"', color: '#ffffff' } },
                { name: 'تصميم عيد الأضحى 1', file: 'eid_adha_1.webp', userImageCircle: { x: 540, y: 417, radius: 327 }, userNameText: { x: 540, y: 1430, font: 'bold 65px "Cairo"', color: '#b28b67' } },
                { name: 'تصميم عيد الأضحى 2', file: 'eid_adha_2.webp', userImageCircle: { x: 645, y: 447, radius: 338 }, userNameText: { x: 630, y: 1580, font: 'bold 55px "Cairo"', color: '#c89058' } },
                { name: 'تصميم عيد الأضحى 3', file: 'eid_adha_3.webp', userImageCircle: { x: 540, y: 355, radius: 293 }, userNameText: { x: 535, y: 1325, font: 'bold 52px "Cairo"', color: '#c0a27b' } }
            ]
        }
    },
    en: {
        ramadan: {
            backgrounds: [
                { name: 'Ramadan Design 1', file: 'ramadan_1_en.webp', userImageCircle: { x: 540, y: 416, radius: 321 }, userNameText: { x: 525, y: 1477, font: 'bold 45px "Cairo"', color: '#ffffff' } },
                { name: 'Ramadan Design 2', file: 'ramadan_2_en.webp', userImageCircle: { x: 512, y: 444, radius: 194 }, userNameText: { x: 520, y: 1628, font: 'bold 45px "Cairo"', color: '#ffffff' } },
                { name: 'Ramadan Design 3', file: 'ramadan_3_en.webp', userImageCircle: { x: 541, y: 784, radius: 264 }, userNameText: { x: 520, y: 1690, font: 'bold 54px "Cairo"', color: '#050227' } }
            ]
        },
        eidFitr: {
            backgrounds: [
                { name: 'Eid Al-Fitr Design 1', file: 'eid_fitr_1_en.webp', userImageCircle: { x: 540, y: 421, radius: 327 }, userNameText: { x: 530, y: 1560, font: 'bold 52px "Cairo"', color: '#C19737' } },
                { name: 'Eid Al-Fitr Design 2', file: 'eid_fitr_2_en.webp', userImageCircle: { x: 542, y: 478, radius: 223 }, userNameText: { x: 535, y: 1555, font: 'bold 62px "Cairo"', color: '#c27103' } },
                { name: 'Eid Al-Fitr Design 3', file: 'eid_fitr_3_en.webp', userImageCircle: { x: 540, y: 413, radius: 303 }, userNameText: { x: 538, y: 1500, font: 'bold 60px "Cairo"', color: '#bc902a' } }
            ]
        },
        eidAdha: {
            backgrounds: [
                { name: 'Eid Al-Adha Design 1', file: 'eid_adha_1_en.webp', userImageCircle: { x: 540, y: 417, radius: 327 }, userNameText: { x: 540, y: 1430, font: 'bold 65px "Cairo"', color: '#b28b67' } },
                { name: 'Eid Al-Adha Design 2', file: 'eid_adha_2_en.webp', userImageCircle: { x: 645, y: 447, radius: 338 }, userNameText: { x: 630, y: 1580, font: 'bold 65px "Cairo"', color: '#c89058' } },
                { name: 'Eid Al-Adha Design 3', file: 'eid_adha_3_en.webp', userImageCircle: { x: 540, y: 355, radius: 293 }, userNameText: { x: 530, y: 1325, font: 'bold 59px "Cairo"', color: '#c0a27b' } }
            ]
        }
    }
    };

    const LANG = document.documentElement.lang === 'en' ? 'en' : 'ar';
    const ROOT = LANG === 'en' ? '../' : '';
    const S = {
        ar: {
            missingName: 'اكتب اسمك أولاً ليظهر على البطاقة',
            missingPhoto: 'أضف صورتك، أو اختر «بدون صورة»',
            downloaded: 'تم تحميل البطاقة ✓',
            failed: 'تعذّر إنشاء البطاقة، حاول مرة أخرى',
            badImage: 'تعذّرت قراءة الصورة، اختر صورة أخرى',
            file: 'بطاقة_تهنئة', shareTitle: 'بطاقة تهنئة', shareText: 'كل عام وأنتم بخير',
            newBadge: 'جديد', classic: 'تصميم'
        },
        en: {
            missingName: 'Type your name first so it appears on the card',
            missingPhoto: 'Add your photo, or choose “No photo”',
            downloaded: 'Card downloaded ✓',
            failed: 'Could not create the card, please try again',
            badImage: 'Could not read that image, pick another one',
            file: 'greeting_card', shareTitle: 'Greeting card', shareText: 'Happy holidays',
            newBadge: 'New', classic: 'Design'
        }
    }[LANG];

    const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby3QmQxCOgse-DaAVldDGjdVMgHwHoY-aVRZNJ8h6TpPyVFLevB5tbdflp1i58PMzlV9Q/exec';

    async function sendNameToSheet(name) {
        try {
            await fetch(WEB_APP_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name })
            });
        } catch (error) {
            console.error('Error sending name:', error);
        }
    }

    // التصاميم المرسومة أولاً ثم قوالب الصور
    const catalog = {};
    Object.entries(CONFIGS[LANG]).forEach(([event, { backgrounds }]) => {
        catalog[event] = [...CardTemplates.list(LANG), ...backgrounds];
    });

    const $ = id => document.getElementById(id);
    const canvas = $('card');
    const nameInput = $('name');
    const fileInput = $('imageUpload');
    const dropzone = $('dropzone');
    const gallery = $('gallery');

    const state = { event: 'ramadan', index: 0, mode: 'photo', photo: null };
    const images = {};
    let sentName = '';

    const template = () => catalog[state.event][state.index];

    function loadImage(src) {
        if (!images[src]) {
            // onload أضمن من decode() الذي قد يتأخر كثيراً إن لم تكن الصفحة تُرسم
            images[src] = new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => resolve(img);
                img.onerror = reject;
                img.src = src;
            });
            images[src].catch(() => delete images[src]);
        }
        return images[src];
    }

    async function draw(target, bg, { preview = true, name = nameInput.value.trim() } = {}) {
        const event = state.event, mode = state.mode;
        const background = bg.file ? await loadImage(bg.file) : null;
        CardTemplates.render(target, {
            bg, event, mode, name, preview, background,
            lang: LANG,
            photo: mode === 'photo' ? state.photo : null
        });
    }

    // الرسم على لوحة مؤقتة ثم نسخها يمنع ظهور تصميم سابق إذا تأخر تحميل صورته
    // عند تغيير التصميم تظهر مصغرته فوراً إلى أن يكتمل الرسم بالدقة الكاملة
    let previewJob = 0;
    let shown = '';
    async function renderPreview() {
        const job = ++previewJob;
        const key = thumbSrc(state.index);
        if (key !== shown) {
            canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.backgroundImage = `url("${key}")`;
            canvas.classList.add('pending');
        }
        const buffer = document.createElement('canvas');
        try {
            await CardTemplates.ready(LANG, state.event);
            if (job !== previewJob) return;
            await draw(buffer, template());
        } catch (error) {
            console.error(error);
            return;
        }
        if (job !== previewJob) return;
        shown = key;
        canvas.width = buffer.width;
        canvas.height = buffer.height;
        canvas.getContext('2d').drawImage(buffer, 0, 0);
        canvas.classList.remove('pending');
        canvas.style.backgroundImage = '';
    }

    /* ---------- معرض التصاميم: مصغرات جاهزة من tools/make_thumbs.py ---------- */
    const thumbSrc = index => `${ROOT}thumbs/${LANG}_${state.event}_${index}_${state.mode}.webp`;

    function renderGallery() {
        const list = catalog[state.event];
        const designs = list.filter(bg => bg.draw).length;
        gallery.replaceChildren(...list.map((bg, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'thumb';
            const title = bg.draw ? bg.name : `${S.classic} ${index - designs + 1}`;
            button.title = title;
            button.setAttribute('aria-label', title);
            const img = document.createElement('img');
            img.src = thumbSrc(index);
            img.alt = '';
            img.width = 216;
            img.height = 384;
            button.appendChild(img);
            if (bg.draw) {
                const badge = document.createElement('span');
                badge.className = 'thumb-badge';
                badge.textContent = S.newBadge;
                button.appendChild(badge);
            }
            button.addEventListener('click', () => select(index));
            return button;
        }));
        markSelected();
    }

    function markSelected() {
        [...gallery.children].forEach((button, i) => button.setAttribute('aria-pressed', i === state.index));
    }

    function select(index) {
        const count = catalog[state.event].length;
        state.index = (index + count) % count;
        markSelected();
        // تمرير المعرض أفقياً فقط حتى لا تقفز الصفحة على الجوال
        const thumb = gallery.children[state.index].getBoundingClientRect();
        const box = gallery.getBoundingClientRect();
        if (thumb.left < box.left) gallery.scrollBy({ left: thumb.left - box.left - 8 });
        else if (thumb.right > box.right) gallery.scrollBy({ left: thumb.right - box.right + 8 });
        renderPreview();
    }

    /* ---------- المناسبة ونوع البطاقة ---------- */
    document.querySelectorAll('[data-event]').forEach(button => button.addEventListener('click', () => {
        if (button.tagName !== 'BUTTON') return;
        state.event = button.dataset.event;
        state.index = 0;
        document.body.dataset.event = state.event;
        document.querySelectorAll('button[data-event]').forEach(b => b.setAttribute('aria-pressed', b === button));
        renderGallery();
        renderPreview();
    }));

    document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
        state.mode = button.dataset.mode;
        document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b === button));
        $('photoField').hidden = state.mode === 'text';
        showError('');
        renderGallery();
        renderPreview();
    }));

    $('prevDesign').addEventListener('click', () => select(state.index - 1));
    $('nextDesign').addEventListener('click', () => select(state.index + 1));

    /* ---------- الاسم ---------- */
    nameInput.value = localStorage.getItem('cardName') || '';
    nameInput.addEventListener('input', () => {
        localStorage.setItem('cardName', nameInput.value);
        nameInput.classList.remove('invalid');
        showError('');
        renderPreview();
    });

    /* ---------- الصورة: اختيار أو سحب ثم اقتصاص ---------- */
    const cropModal = $('cropModal');
    const imageToCrop = $('imageToCrop');
    let cropper = null;
    let original = '';

    function openCrop(src) {
        cropModal.classList.add('open');
        cropper?.destroy();
        imageToCrop.onload = () => {
            imageToCrop.onload = null;
            cropper = new Cropper(imageToCrop, { aspectRatio: 1, viewMode: 1, autoCropArea: 0.85, dragMode: 'move', background: false });
        };
        imageToCrop.src = src;
    }

    function closeCrop() {
        cropModal.classList.remove('open');
        cropper?.destroy();
        cropper = null;
        imageToCrop.removeAttribute('src');
        fileInput.value = '';
    }

    function readFile(file) {
        if (!file) return;
        if (!file.type.startsWith('image/')) return showError(S.badImage);
        const reader = new FileReader();
        reader.onload = () => {
            const probe = new Image();
            probe.onload = () => {
                original = reader.result;
                openCrop(original);
            };
            probe.onerror = () => showError(S.badImage);
            probe.src = reader.result;
        };
        reader.readAsDataURL(file);
    }

    function photoChanged() {
        dropzone.classList.toggle('filled', !!state.photo);
        dropzone.classList.remove('invalid');
        $('photoActions').hidden = !state.photo;
        showError('');
        renderPreview();
    }

    dropzone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => readFile(fileInput.files[0]));
    ['dragenter', 'dragover'].forEach(type => dropzone.addEventListener(type, e => {
        e.preventDefault();
        dropzone.classList.add('dragging');
    }));
    ['dragleave', 'drop'].forEach(type => dropzone.addEventListener(type, e => {
        e.preventDefault();
        dropzone.classList.remove('dragging');
    }));
    dropzone.addEventListener('drop', e => readFile(e.dataTransfer.files[0]));

    $('cancelCrop').addEventListener('click', closeCrop);
    $('confirmCrop').addEventListener('click', () => {
        if (!cropper) return;
        const focus = cropper.getData(true);
        const img = new Image();
        img.onload = () => {
            state.photo = { img, focus };
            const thumb = $('photoThumb').getContext('2d');
            thumb.drawImage(img, focus.x, focus.y, focus.width, focus.height, 0, 0, 96, 96);
            photoChanged();
        };
        img.src = original;
        closeCrop();
    });
    $('recrop').addEventListener('click', () => openCrop(original));
    $('removePhoto').addEventListener('click', () => {
        state.photo = null;
        photoChanged();
    });

    /* ---------- التحميل والمشاركة ---------- */
    function showError(message) {
        $('error').textContent = message;
    }

    let toastTimer;
    function toast(message) {
        const box = $('toast');
        box.textContent = message;
        box.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => box.classList.remove('show'), 2600);
    }

    function missing(field, message) {
        showError(message);
        field.classList.add('invalid');
        field.scrollIntoView({ behavior: 'smooth', block: 'center' });
        field.focus({ preventScroll: true });
    }

    async function buildCard() {
        const name = nameInput.value.trim();
        if (!name) return missing(nameInput, S.missingName);
        if (state.mode === 'photo' && !state.photo) return missing(dropzone, S.missingPhoto);

        await CardTemplates.ready(LANG, state.event);
        const output = document.createElement('canvas');
        await draw(output, template(), { preview: false, name });
        const blob = await new Promise(resolve => output.toBlob(resolve, 'image/png'));
        if (!blob) throw new Error('toBlob failed');

        // يُسجَّل الاسم مرة واحدة لا مع كل تحميل
        if (name !== sentName) {
            sentName = name;
            sendNameToSheet(name);
        }
        return new File([blob], `${S.file}_${name}.png`, { type: 'image/png' });
    }

    function save(file) {
        const url = URL.createObjectURL(file);
        const link = document.createElement('a');
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        toast(S.downloaded);
    }

    let busy = false;
    function action(button, run) {
        button.addEventListener('click', async () => {
            if (busy) return;
            busy = true;
            button.classList.add('loading');
            try {
                const file = await buildCard();
                if (file) await run(file);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    console.error(error);
                    toast(S.failed);
                }
            } finally {
                busy = false;
                button.classList.remove('loading');
            }
        });
    }

    action($('downloadBtn'), save);
    action($('shareBtn'), async file => {
        try {
            await navigator.share({ files: [file], title: S.shareTitle, text: S.shareText });
        } catch (error) {
            if (error.name === 'AbortError') throw error;
            save(file);
        }
    });
    // زر المشاركة يظهر فقط في المتصفحات التي تشارك الملفات
    $('shareBtn').hidden = !navigator.canShare?.({ files: [new File([''], 'a.png', { type: 'image/png' })] });

    /* ---------- المظهر ---------- */
    if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
    $('themeToggle').addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    });

    renderGallery();
    renderPreview();
})();
