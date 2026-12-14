/* تصاميم مرسومة على الـ Canvas (1080×1920) — كل تصميم له تخطيطان: بصورة وبدون صورة.
   الملف مشترك بين النسخة العربية والإنجليزية. */
(function () {
    const W = 1080, H = 1920;

    const TEXTS = {
        ar: {
            ramadan: { a: 'رمضان', b: 'كريم', kicker: 'شهرٌ مبارك', sub: 'أعاده الله علينا وعليكم باليمن والبركات' },
            eidFitr: { a: 'عيد', b: 'مبارك', kicker: 'عيد الفطر السعيد', sub: 'تقبّل الله منا ومنكم صالح الأعمال' },
            eidAdha: { a: 'أضحى', b: 'مبارك', kicker: 'عيد الأضحى المبارك', sub: 'كل عام وأنتم إلى الله أقرب' },
            from: 'مع أطيب التهاني', yourName: 'اسمك هنا'
        },
        en: {
            ramadan: { a: 'Ramadan', b: 'Kareem', kicker: 'A BLESSED MONTH', sub: 'Wishing you peace, mercy and blessings' },
            eidFitr: { a: 'Eid', b: 'Mubarak', kicker: 'EID AL-FITR', sub: 'May Allah accept our good deeds' },
            eidAdha: { a: 'Eid', b: 'Mubarak', kicker: 'EID AL-ADHA', sub: 'May your sacrifice be accepted' },
            from: 'WITH WARM WISHES', yourName: 'Your Name'
        }
    };

    const FONTS = {
        ar: { display: ['700', 'Reem Kufi'], script: ['700', 'Amiri'], serif: ['700', 'Amiri'], sans: ['300', 'Alexandria'], bold: ['700', 'Alexandria'] },
        en: { display: ['800', 'Alexandria'], script: ['italic 700', 'Playfair Display'], serif: ['700', 'Playfair Display'], sans: ['300', 'Alexandria'], bold: ['600', 'Alexandria'] }
    };

    /* ---------- أدوات الرسم ---------- */
    const font = (o, kind, size) => {
        const [weight, family] = FONTS[o.lang][kind];
        return `${weight} ${size}px "${family}", "Cairo", sans-serif`;
    };

    // العبارات الثابتة العربية مرسومة مسبقاً بخط ثمانية (art.js)، وما يكتبه المستخدم بخط ويب
    const ART_KIND = { display: 'sans', script: 'serif', serif: 'serif', sans: 'text' };
    const images = {};

    function art(o, str, kind) {
        const meta = o.lang === 'ar' && window.CARD_ART && window.CARD_ART[`${ART_KIND[kind]}|${str}`];
        if (!meta) return null;
        const [file, size, base, w, h] = meta;
        const img = images[file];
        return img && img.naturalWidth ? { img, size, base, w, h } : null;
    }

    // تُحمَّل عبارات المناسبة المطلوبة فقط (أو كلها إن لم تُحدَّد)
    function loadArt(event) {
        const t = event && TEXTS.ar[event];
        const wanted = t && [t.a, t.b, `${t.a} ${t.b}`, t.kicker, t.sub, TEXTS.ar.from];
        return Promise.all(Object.entries(window.CARD_ART || {})
            .filter(([key]) => !wanted || wanted.includes(key.slice(key.indexOf('|') + 1)))
            .map(([, [file]]) => {
                const img = images[file] || (images[file] = new Image());
                // complete مع وجود src يعني انتهى التحميل، بنجاح أو بفشل
                if (img.src && img.complete) return null;
                return new Promise(resolve => {
                    img.addEventListener('load', resolve, { once: true });
                    img.addEventListener('error', resolve, { once: true });
                    if (!img.src) img.src = `art/${file}`;
                });
            }));
    }

    // تلوين الصورة البيضاء بلون أو تدرج مع الحفاظ على إحداثيات البطاقة
    function drawArt(c, a, x, y, scale, color) {
        const w = a.w * scale, h = a.h * scale;
        const left = x - w / 2, top = y - a.base * scale;
        const layer = document.createElement('canvas');
        layer.width = Math.ceil(w);
        layer.height = Math.ceil(h);
        const l = layer.getContext('2d');
        l.drawImage(a.img, 0, 0, w, h);
        l.globalCompositeOperation = 'source-in';
        l.translate(-left, -top);
        l.fillStyle = color;
        l.fillRect(left, top, w, h);
        c.drawImage(layer, left, top);
    }

    // نص يتقلص تلقائياً حتى لا يتجاوز العرض المسموح
    function text(c, o, str, x, y, { kind = 'sans', size = 40, color = '#fff', max = 920, align = 'center' } = {}) {
        const a = kind !== 'bold' && art(o, str, kind);
        if (a) return drawArt(c, a, x, y, Math.min(size / a.size, max / a.w), color);
        c.save();
        c.direction = o.lang === 'ar' ? 'rtl' : 'ltr';
        c.textAlign = align;
        c.textBaseline = 'alphabetic';
        c.font = font(o, kind, size);
        const width = c.measureText(str).width;
        if (width > max) c.font = font(o, kind, Math.floor(size * max / width));
        c.fillStyle = color;
        c.fillText(str, x, y);
        c.restore();
    }

    function linear(c, x0, y0, x1, y1, stops) {
        const g = c.createLinearGradient(x0, y0, x1, y1);
        stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
        return g;
    }

    function glow(c, x, y, r, color) {
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, color);
        g.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));
        c.fillStyle = g;
        c.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // أرقام شبه عشوائية ثابتة حتى لا تتغير النجوم مع كل إعادة رسم
    function seeded(seed) {
        return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    }

    // قوس مدبب (محراب)
    function archPath(c, x, y, w, h) {
        const spring = y + w * 0.62;
        c.beginPath();
        c.moveTo(x, y + h);
        c.lineTo(x, spring);
        c.bezierCurveTo(x, y + w * 0.25, x + w * 0.34, y + w * 0.16, x + w / 2, y);
        c.bezierCurveTo(x + w * 0.66, y + w * 0.16, x + w, y + w * 0.25, x + w, spring);
        c.lineTo(x + w, y + h);
        c.closePath();
    }

    function roundPath(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
    }

    function starPath(c, x, y, outer, inner, points = 8, rotation = 0) {
        c.beginPath();
        for (let i = 0; i < points * 2; i++) {
            const a = rotation + (Math.PI * i) / points - Math.PI / 2;
            const r = i % 2 ? inner : outer;
            c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        }
        c.closePath();
    }

    function crescent(c, x, y, r, color) {
        const layer = document.createElement('canvas');
        const size = Math.ceil(r * 2 + 4);
        layer.width = layer.height = size;
        const l = layer.getContext('2d');
        l.fillStyle = color;
        l.beginPath();
        l.arc(size / 2, size / 2, r, 0, Math.PI * 2);
        l.fill();
        l.globalCompositeOperation = 'destination-out';
        l.beginPath();
        l.arc(size / 2 + r * 0.38, size / 2 - r * 0.22, r * 0.84, 0, Math.PI * 2);
        l.fill();
        c.drawImage(layer, x - size / 2, y - size / 2);
    }

    // رمز كل مناسبة: هلال لرمضان، نجمة مضيئة للفطر، الكعبة المشرفة للأضحى
    function motif(c, event, x, y, r, color, accent) {
        c.save();
        if (event === 'ramadan') {
            crescent(c, x, y, r, color);
            c.fillStyle = color;
            starPath(c, x + r * 0.42, y - r * 0.16, r * 0.2, r * 0.08, 5);
            c.fill();
        } else if (event === 'eidFitr') {
            c.fillStyle = color;
            starPath(c, x, y, r, r * 0.3, 4);
            c.fill();
            starPath(c, x, y, r * 0.6, r * 0.22, 4, Math.PI / 4);
            c.fill();
            starPath(c, x + r * 0.75, y - r * 0.72, r * 0.26, r * 0.07, 4);
            c.fill();
        } else {
            const s = r * 0.86;
            const face = (pts, fill) => {
                c.beginPath();
                pts.forEach(([px, py]) => c.lineTo(x + px * s, y + py * s));
                c.closePath();
                c.fillStyle = fill;
                c.fill();
            };
            face([[-1, -0.55], [0, -0.2], [0, 1], [-1, 0.6]], '#17130f');
            face([[0, -0.2], [1, -0.55], [1, 0.6], [0, 1]], '#2a231b');
            face([[-1, -0.55], [0, -0.92], [1, -0.55], [0, -0.2]], '#3b3228');
            face([[-1, -0.27], [0, 0.08], [0, 0.24], [-1, -0.11]], accent || color);
            face([[0, 0.08], [1, -0.27], [1, -0.11], [0, 0.24]], accent || color);
            face([[0.3, 0.36], [0.56, 0.26], [0.56, 0.79], [0.3, 0.89]], accent || color);
        }
        c.restore();
    }

    // اقتصاص يحافظ على الوجه: يوسّع مربع التحديد ليلائم نسبة إطار التصميم
    function drawPhoto(c, photo, x, y, w, h) {
        const { img, focus } = photo;
        const iw = img.naturalWidth, ih = img.naturalHeight;
        const ratio = w / h;
        let sw = Math.max(focus.width, focus.height * ratio);
        let sh = sw / ratio;
        if (sw > iw) { sw = iw; sh = sw / ratio; }
        if (sh > ih) { sh = ih; sw = sh * ratio; }
        const clamp = (v, max) => Math.min(Math.max(v, 0), max);
        const sx = clamp(focus.x + focus.width / 2 - sw / 2, iw - sw);
        const sy = clamp(focus.y + focus.height / 2 - sh / 2, ih - sh);
        c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    }

    // يملأ المسار الحالي بصورة المستخدم أو بظل توضيحي قبل رفعها
    function framed(c, o, x, y, w, h) {
        c.save();
        c.clip();
        if (o.photo) {
            drawPhoto(c, o.photo, x, y, w, h);
        } else {
            c.fillStyle = linear(c, x, y, x, y + h, ['#c9c4bb', '#8f897f']);
            c.fillRect(x, y, w, h);
            c.fillStyle = 'rgba(255,255,255,0.55)';
            c.beginPath();
            c.arc(x + w / 2, y + h * 0.42, w * 0.17, 0, Math.PI * 2);
            c.fill();
            c.beginPath();
            c.ellipse(x + w / 2, y + h * 0.93, w * 0.36, h * 0.27, 0, Math.PI, 0);
            c.fill();
        }
        c.restore();
    }

    function signature(c, o, y, color, accent, x = W / 2) {
        text(c, o, o.t.from, x, y, { size: 32, color: accent });
        c.fillStyle = accent;
        c.fillRect(x - 45, y + 26, 90, 3);
        text(c, o, o.name, x, y + 108, { kind: 'bold', size: 58, color, max: 820 });
    }

    /* ---------- 1) ليل: سماء سينمائية وكثبان ---------- */
    function nocturne(c, o) {
        const p = {
            ramadan: { sky: ['#050a24', '#14204f', '#3b2f63'], dunes: ['#2a2150', '#1a1539', '#0b0a22'], gold: ['#fff1c4', '#e3b45a'] },
            eidFitr: { sky: ['#01201f', '#07423d', '#1d6a5a'], dunes: ['#0f4a40', '#07322d', '#021b19'], gold: ['#fbf3d5', '#d9b566'] },
            eidAdha: { sky: ['#1b0a18', '#4a1730', '#a5503d'], dunes: ['#6d2a2b', '#431722', '#1f0a13'], gold: ['#ffefd2', '#e8ab62'] }
        }[o.event];
        const [light, gold] = p.gold;

        c.fillStyle = linear(c, 0, 0, 0, H, p.sky);
        c.fillRect(0, 0, W, H);
        glow(c, W / 2, 480, 720, 'rgba(255,214,140,0.20)');

        const rnd = seeded(41);
        for (let i = 0; i < 150; i++) {
            c.fillStyle = `rgba(255,244,214,${0.15 + rnd() * 0.7})`;
            c.beginPath();
            c.arc(rnd() * W, rnd() * H * 0.72, rnd() * 2.4 + 0.5, 0, Math.PI * 2);
            c.fill();
        }

        p.dunes.forEach((color, i) => {
            const y = 1520 + i * 105;
            c.fillStyle = color;
            c.beginPath();
            c.moveTo(0, y + (i % 2 ? -40 : 60));
            c.bezierCurveTo(W * 0.3, y - 130 + i * 50, W * 0.65, y + 150 - i * 40, W, y + (i % 2 ? 50 : -60));
            c.lineTo(W, H);
            c.lineTo(0, H);
            c.fill();
        });

        const goldFill = linear(c, 0, 1000, 0, 1400, [light, gold]);

        if (o.mode === 'photo') {
            const x = 210, y = 150, w = 660, h = 860;
            c.lineWidth = 3;
            c.strokeStyle = gold;
            archPath(c, x - 26, y - 34, w + 52, h + 60);
            c.stroke();
            c.save();
            c.shadowColor = 'rgba(255,200,110,0.45)';
            c.shadowBlur = 70;
            archPath(c, x, y, w, h);
            c.fillStyle = p.dunes[1];
            c.fill();
            c.restore();
            archPath(c, x, y, w, h);
            framed(c, o, x, y, w, h);
            motif(c, o.event, 900, 180, 92, light, gold);

            text(c, o, `${o.t.a} ${o.t.b}`, W / 2, 1230, { kind: 'script', size: 176, color: goldFill });
            text(c, o, o.t.sub, W / 2, 1340, { size: 40, color: 'rgba(255,246,225,0.88)' });
            signature(c, o, 1620, '#fff', gold);
        } else {
            glow(c, W / 2, 430, 420, 'rgba(255,224,160,0.34)');
            c.save();
            c.shadowColor = 'rgba(255,210,130,0.6)';
            c.shadowBlur = 60;
            motif(c, o.event, W / 2, 430, 250, light, gold);
            c.restore();

            text(c, o, o.t.kicker, W / 2, 800, { size: 38, color: gold });
            text(c, o, o.t.a, W / 2, 1075, { kind: 'script', size: 260, color: goldFill });
            text(c, o, o.t.b, W / 2, 1345, { kind: 'script', size: 200, color: '#fff8e8' });
            text(c, o, o.t.sub, W / 2, 1465, { size: 40, color: 'rgba(255,246,225,0.88)' });
            signature(c, o, 1640, '#fff', gold);
        }
    }

    /* ---------- 2) فسيفساء: هندسة عصرية بألوان صريحة ---------- */
    function mosaic(c, o) {
        const p = {
            ramadan: { dark: '#14213d', colors: ['#e9a23b', '#c8553d', '#2a6f77', '#f2e8d5'] },
            eidFitr: { dark: '#123c33', colors: ['#f0b429', '#e76f51', '#2a9d8f', '#f6efe0'] },
            eidAdha: { dark: '#3a1f1a', colors: ['#d98e32', '#9c3d2e', '#5f7a61', '#f1e6d3'] }
        }[o.event];
        const cell = 180;

        c.fillStyle = p.dark;
        c.fillRect(0, 0, W, H);

        const tiles = (y0, rows, seed) => {
            const rnd = seeded(seed);
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < 6; col++) {
                    const bg = Math.floor(rnd() * 4);
                    const fg = p.colors[(bg + 1 + Math.floor(rnd() * 3)) % 4];
                    const shape = Math.floor(rnd() * 5);
                    const turn = Math.floor(rnd() * 4);
                    c.save();
                    c.translate(col * cell + 90, y0 + row * cell + 90);
                    c.fillStyle = p.colors[bg];
                    c.fillRect(-90, -90, cell, cell);
                    c.fillStyle = fg;
                    if (shape === 0) {
                        c.rotate(turn * Math.PI / 2);
                        c.beginPath();
                        c.moveTo(-90, -90);
                        c.arc(-90, -90, cell, 0, Math.PI / 2);
                        c.fill();
                    } else if (shape === 1) {
                        c.rotate(turn * Math.PI / 2);
                        c.beginPath();
                        c.arc(0, 90, 90, Math.PI, 0);
                        c.fill();
                        c.beginPath();
                        c.arc(0, 0, 90, Math.PI, 0);
                        c.fill();
                    } else if (shape === 2) {
                        archPath(c, -55, -68, 110, 158);
                        c.fill();
                    } else if (shape === 3) {
                        starPath(c, 0, 0, 72, 52);
                        c.fill();
                        c.fillStyle = p.colors[bg];
                        c.beginPath();
                        c.arc(0, 0, 24, 0, Math.PI * 2);
                        c.fill();
                    } else {
                        motif(c, o.event, 0, 0, 58, fg, p.colors[3]);
                    }
                    c.restore();
                }
            }
        };

        const cream = p.colors[3], accent = p.colors[0];

        if (o.mode === 'photo') {
            tiles(0, 6, 19);
            const x = 180, y = 180, w = 720, h = 900;
            c.fillStyle = p.dark;
            archPath(c, x - 22, y - 30, w + 44, h + 30);
            c.fill();
            archPath(c, x, y, w, h);
            framed(c, o, x, y, w, h);

            c.fillStyle = p.dark;
            c.fillRect(0, 1080, W, H - 1080);
            text(c, o, `${o.t.a} ${o.t.b}`, W / 2, 1300, { kind: 'display', size: 180, color: cream, max: 940 });
            text(c, o, o.t.sub, W / 2, 1410, { size: 40, color: accent });
            roundPath(c, 140, 1510, 800, 240, 120);
            c.fillStyle = cream;
            c.fill();
            text(c, o, o.t.from, W / 2, 1590, { size: 30, color: p.colors[1] });
            text(c, o, o.name, W / 2, 1690, { kind: 'bold', size: 62, color: p.dark, max: 680 });
        } else {
            tiles(0, 4, 7);
            tiles(1740, 1, 53);
            text(c, o, o.t.a, W / 2, 1040, { kind: 'display', size: 320, color: cream, max: 940 });
            text(c, o, o.t.b, W / 2, 1310, { kind: 'display', size: 250, color: accent, max: 940 });
            text(c, o, o.t.sub, W / 2, 1420, { size: 40, color: cream });
            signature(c, o, 1560, cream, accent);
        }
    }

    /* ---------- 3) محراب: ورق فاخر وخطوط ذهبية رفيعة ---------- */
    function gallery(c, o) {
        const p = {
            ramadan: { paper: '#f4eee3', ink: '#1f2a44', line: '#a8823d' },
            eidFitr: { paper: '#eef0e8', ink: '#1d4a3f', line: '#a98a45' },
            eidAdha: { paper: '#f5ebe0', ink: '#5a2a22', line: '#b07d46' }
        }[o.event];

        c.fillStyle = p.paper;
        c.fillRect(0, 0, W, H);
        const rnd = seeded(97);
        for (let i = 0; i < 9000; i++) {
            c.fillStyle = `rgba(90,70,40,${rnd() * 0.07})`;
            c.fillRect(rnd() * W, rnd() * H, 2, 2);
        }

        // شبكة نجوم ثمانية باهتة
        c.save();
        c.strokeStyle = p.line;
        c.globalAlpha = 0.13;
        c.lineWidth = 2;
        for (let y = 0; y <= H; y += 120) {
            for (let x = 0; x <= W; x += 120) {
                starPath(c, x, y, 60, 42);
                c.stroke();
            }
        }
        c.restore();

        c.fillStyle = p.paper;
        archPath(c, 70, 70, 940, 1780);
        c.fill();
        c.strokeStyle = p.line;
        c.lineWidth = 4;
        c.stroke();
        c.lineWidth = 1.5;
        archPath(c, 94, 108, 892, 1718);
        c.stroke();

        const divider = y => {
            c.fillStyle = p.line;
            c.fillRect(W / 2 - 230, y, 190, 2);
            c.fillRect(W / 2 + 40, y, 190, 2);
            starPath(c, W / 2, y + 1, 22, 13);
            c.fill();
        };

        if (o.mode === 'photo') {
            const x = 250, y = 250, w = 580, h = 750;
            c.lineWidth = 2;
            archPath(c, x - 24, y - 32, w + 48, h + 56);
            c.stroke();
            archPath(c, x, y, w, h);
            framed(c, o, x, y, w, h);

            text(c, o, o.t.kicker, W / 2, 1120, { size: 34, color: p.line });
            text(c, o, `${o.t.a} ${o.t.b}`, W / 2, 1295, { kind: 'serif', size: 150, color: p.ink, max: 800 });
            divider(1365);
            text(c, o, o.t.sub, W / 2, 1460, { size: 36, color: p.ink, max: 800 });
            signature(c, o, 1620, p.ink, p.line);
        } else {
            const cy = 620;
            c.lineWidth = 2;
            [[330, 250, 16, 0], [270, 205, 16, Math.PI / 16], [215, 150, 8, 0], [190, 135, 8, Math.PI / 8]].forEach(([a, b, n, rot]) => {
                starPath(c, W / 2, cy, a, b, n, rot);
                c.stroke();
            });
            c.fillStyle = p.ink;
            c.beginPath();
            c.arc(W / 2, cy, 130, 0, Math.PI * 2);
            c.fill();
            motif(c, o.event, W / 2, cy, 74, o.event === 'eidAdha' ? p.line : p.paper, p.line);

            text(c, o, o.t.kicker, W / 2, 1070, { size: 38, color: p.line });
            text(c, o, o.t.a, W / 2, 1240, { kind: 'serif', size: 200, color: p.ink, max: 800 });
            text(c, o, o.t.b, W / 2, 1420, { kind: 'serif', size: 130, color: p.line, max: 800 });
            divider(1515);
            text(c, o, o.t.sub, W / 2, 1585, { size: 36, color: p.ink, max: 800 });
            signature(c, o, 1680, p.ink, p.line);
        }
    }

    /* ---------- 4) خط: التايبوغرافي هو البطل ---------- */
    function typo(c, o) {
        const p = {
            ramadan: { bg: '#2437c9', ink: '#fdf6e3', pop: '#ffc53d' },
            eidFitr: { bg: '#f2542d', ink: '#fff6ea', pop: '#14332e' },
            eidAdha: { bg: '#0f5c46', ink: '#f7efdc', pop: '#ff9f5a' }
        }[o.event];

        c.fillStyle = p.bg;
        c.fillRect(0, 0, W, H);

        // صفوف باهتة من اسم المناسبة كخلفية
        c.save();
        c.globalAlpha = 0.09;
        const word = art(o, o.t.a, 'display');
        c.font = font(o, 'display', 230);
        const unit = (word ? word.w * 230 / word.size : c.measureText(o.t.a).width) + 50;
        for (let row = 0; row < 8; row++) {
            for (let k = -3; k <= 3; k++) {
                text(c, o, o.t.a, W / 2 + k * unit + (row % 2 ? unit / 2 : 0), 200 + row * 250, { kind: 'display', size: 230, color: p.ink, max: unit });
            }
        }
        c.restore();

        const badge = (x, y, r) => {
            c.fillStyle = p.pop;
            starPath(c, x, y, r, r * 0.86, 16);
            c.fill();
            motif(c, o.event, x, y, r * 0.5, p.bg, p.ink);
        };

        if (o.mode === 'photo') {
            c.save();
            c.translate(W / 2, 600);
            c.rotate(-0.045);
            c.shadowColor = 'rgba(0,0,0,0.35)';
            c.shadowBlur = 60;
            c.shadowOffsetY = 30;
            c.fillStyle = p.ink;
            roundPath(c, -370, -450, 740, 900, 44);
            c.fill();
            c.shadowColor = 'transparent';
            roundPath(c, -342, -422, 684, 844, 26);
            framed(c, o, -342, -422, 684, 844);
            c.restore();
            badge(880, 180, 120);

            text(c, o, o.t.a, W / 2, 1335, { kind: 'display', size: 280, color: p.ink, max: 960 });
            text(c, o, o.t.b, W / 2, 1515, { kind: 'display', size: 170, color: p.pop, max: 960 });
            text(c, o, o.t.sub, W / 2, 1655, { size: 36, color: p.ink });
            c.fillStyle = p.ink;
            c.fillRect(90, 1700, 900, 2);
            text(c, o, o.name, W / 2, 1810, { kind: 'bold', size: 62, color: p.ink, max: 880 });
        } else {
            badge(W / 2, 370, 210);
            text(c, o, o.t.a, W / 2, 960, { kind: 'display', size: 440, color: p.ink, max: 960 });
            text(c, o, o.t.b, W / 2, 1330, { kind: 'display', size: 350, color: p.pop, max: 960 });
            text(c, o, o.t.sub, W / 2, 1490, { size: 42, color: p.ink });
            c.fillStyle = p.ink;
            c.fillRect(90, 1560, 900, 2);
            signature(c, o, 1665, p.ink, p.pop);
        }
    }

    /* ---------- 5) غلاف: صورة كاملة كغلاف مجلة / أضواء وزجاج بدون صورة ---------- */
    function cover(c, o) {
        const p = {
            ramadan: { base: '#0c0f2e', orbs: ['rgba(98,84,255,0.85)', 'rgba(255,170,80,0.65)', 'rgba(0,170,200,0.55)'], pop: '#ffd27a' },
            eidFitr: { base: '#06231f', orbs: ['rgba(0,190,150,0.8)', 'rgba(255,196,84,0.6)', 'rgba(70,120,255,0.5)'], pop: '#ffdc8a' },
            eidAdha: { base: '#26100f', orbs: ['rgba(230,92,62,0.8)', 'rgba(255,180,80,0.65)', 'rgba(140,60,150,0.55)'], pop: '#ffc98a' }
        }[o.event];

        c.fillStyle = p.base;
        c.fillRect(0, 0, W, H);

        const frame = () => {
            c.strokeStyle = 'rgba(255,255,255,0.55)';
            c.lineWidth = 2;
            c.strokeRect(48, 48, W - 96, H - 96);
        };

        if (o.mode === 'photo') {
            c.beginPath();
            c.rect(0, 0, W, H);
            framed(c, o, 0, 0, W, H);
            const shade = (y0, y1, from, to) => {
                const g = c.createLinearGradient(0, y0, 0, y1);
                g.addColorStop(0, from);
                g.addColorStop(1, to);
                c.fillStyle = g;
                c.fillRect(0, y0, W, y1 - y0);
            };
            shade(0, 420, 'rgba(0,0,0,0.55)', 'rgba(0,0,0,0)');
            shade(940, 1560, 'rgba(0,0,0,0)', p.base);
            c.fillStyle = p.base;
            c.fillRect(0, 1559, W, H - 1559);
            frame();

            motif(c, o.event, W / 2, 160, 56, p.pop, p.pop);
            text(c, o, o.t.kicker, W / 2, 285, { size: 34, color: '#fff' });
            text(c, o, o.t.a, W / 2, 1400, { kind: 'display', size: 270, color: '#fff', max: 900 });
            text(c, o, o.t.b, W / 2, 1565, { kind: 'script', size: 170, color: p.pop, max: 900 });
            text(c, o, o.t.sub, W / 2, 1660, { size: 36, color: 'rgba(255,255,255,0.85)' });
            text(c, o, o.name, W / 2, 1800, { kind: 'bold', size: 52, color: '#fff', max: 860 });
        } else {
            glow(c, 180, 330, 760, p.orbs[0]);
            glow(c, 950, 900, 700, p.orbs[1]);
            glow(c, 200, 1640, 760, p.orbs[2]);
            frame();

            roundPath(c, 100, 330, 880, 1260, 60);
            c.fillStyle = 'rgba(255,255,255,0.09)';
            c.fill();
            c.strokeStyle = 'rgba(255,255,255,0.35)';
            c.lineWidth = 2;
            c.stroke();

            c.fillStyle = p.base;
            c.beginPath();
            c.arc(W / 2, 330, 150, 0, Math.PI * 2);
            c.fill();
            c.stroke();
            motif(c, o.event, W / 2, 330, 86, p.pop, p.pop);

            text(c, o, o.t.kicker, W / 2, 610, { size: 38, color: p.pop });
            text(c, o, o.t.a, W / 2, 900, { kind: 'display', size: 280, color: '#fff', max: 780 });
            text(c, o, o.t.b, W / 2, 1140, { kind: 'script', size: 200, color: p.pop, max: 780 });
            text(c, o, o.t.sub, W / 2, 1270, { size: 36, color: 'rgba(255,255,255,0.88)', max: 780 });
            signature(c, o, 1400, '#fff', p.pop);
        }
    }

    const DESIGNS = [
        { draw: nocturne, ar: 'ليلٌ مضيء', en: 'Luminous Night' },
        { draw: typo, ar: 'خطٌّ جريء', en: 'Bold Type' },
        { draw: mosaic, ar: 'فسيفساء عصرية', en: 'Modern Mosaic' },
        { draw: cover, ar: 'غلاف المجلة', en: 'Magazine Cover' },
        { draw: gallery, ar: 'المحراب الفاخر', en: 'Fine Arch' }
    ];

    // ألوان ميدالية كل قالب جاهز عند اختيار "بدون صورة": [أعلى، أسفل، الزخرفة]
    // ramadan_4 غير مذكور لأن دائرته تحتوي رسمة أصلاً
    const EMBLEMS = {
        ramadan_1: ['#85565a', '#553337', '#f3e2c2'],
        ramadan_2: ['#3f5a4f', '#273c34', '#e0b35c'],
        ramadan_3: ['#26367f', '#0b0f3a', '#bfe0ff'],
        ramadan_5: ['#27486a', '#132a44', '#e2b366'],
        ramadan_6: ['#8a6536', '#5a3f20', '#f6e7c6'],
        eid_fitr_1: ['#35416b', '#1e2647', '#e8b93d'],
        eid_fitr_2: ['#2c5f86', '#1d3557', '#e2b65c'],
        eid_fitr_3: ['#c9a04a', '#94701f', '#fff6de'],
        eid_fitr_4: ['#3a7fb0', '#2c4a86', '#eef6fb'],
        eid_fitr_5: ['#17706c', '#0a3a3a', '#f2e6c4'],
        eid_fitr_6: ['#52704f', '#2f432f', '#e5bf6a'],
        eid_adha_1: ['#1d7a80', '#0f4f56', '#e8c98f'],
        eid_adha_2: ['#2f4160', '#1a2438', '#d9a56a'],
        eid_adha_3: ['#5d4b45', '#332825', '#d3b280'],
        eid_adha_4: ['#d9a45b', '#a06a2a', '#fff4dd'],
        eid_adha_5: ['#35507a', '#1f6f78', '#f0e6cf'],
        eid_adha_6: ['#1f4a3a', '#0e2a22', '#e4bf72']
    };

    function emblem(c, bg, event) {
        const colors = EMBLEMS[bg.file.replace(/(_en)?\.\w+$/, '')];
        if (!colors) return;
        const [top, bottom, accent] = colors;
        const { x, y, radius: r } = bg.userImageCircle;

        c.save();
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.clip();
        c.fillStyle = linear(c, x, y - r, x, y + r, [top, bottom]);
        c.fillRect(x - r, y - r, r * 2, r * 2);

        c.strokeStyle = accent;
        c.lineWidth = 2;
        c.globalAlpha = 0.13;
        const step = r / 3.5;
        for (let dy = -r; dy <= r; dy += step) {
            for (let dx = -r; dx <= r; dx += step) {
                starPath(c, x + dx, y + dy, step / 2, step * 0.35);
                c.stroke();
            }
        }

        // قرص هادئ خلف الرمز ثم حلقات ونجمة هندسية
        c.globalAlpha = 1;
        c.fillStyle = bottom;
        c.beginPath();
        c.arc(x, y, r * 0.66, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 0.75;
        starPath(c, x, y, r * 0.84, r * 0.7, 16);
        c.stroke();
        [0.92, 0.6].forEach(k => {
            c.beginPath();
            c.arc(x, y, r * k, 0, Math.PI * 2);
            c.stroke();
        });
        c.globalAlpha = 1;
        motif(c, event, x, y, r * 0.4, accent, accent);
        c.restore();
    }

    // تصاميم الصور الجاهزة: دائرة للصورة (أو ميدالية بدون صورة) ثم الاسم
    function raster(c, bg, background, { event, mode, photo, name, preview }) {
        c.drawImage(background, 0, 0);
        if (mode === 'text') emblem(c, bg, event);
        const { x, y, radius } = bg.userImageCircle;
        // قبل رفع الصورة يظهر في المعاينة ظل توضيحي بدل الدائرة الفارغة
        if (mode === 'photo' && (photo || preview)) {
            c.beginPath();
            c.arc(x, y, radius, 0, Math.PI * 2);
            framed(c, { photo }, x - radius, y - radius, radius * 2, radius * 2);
        }
        if (name) {
            c.save();
            c.fillStyle = bg.userNameText.color;
            c.font = bg.userNameText.font;
            c.textAlign = 'center';
            c.fillText(name, bg.userNameText.x, bg.userNameText.y, 900);
            c.restore();
        }
    }

    window.CardTemplates = {
        list(lang) {
            return DESIGNS.map(d => ({ name: d[lang], draw: d.draw }));
        },

        // الخطوط يجب أن تُحمّل قبل الرسم وإلا استبدلها المتصفح بخط آخر
        ready(lang, event) {
            const sample = lang === 'ar' ? 'عيد مبارك رمضان' : 'Eid Mubarak';
            const faces = [...Object.values(FONTS[lang]), ['700', 'Cairo']];
            const fonts = Promise.all(faces.map(([weight, family]) => document.fonts.load(`${weight} 60px "${family}"`, sample))).catch(() => { });
            // خط بطيء من الشبكة لا يُبقي البطاقة فارغة
            const limited = Promise.race([fonts, new Promise(resolve => setTimeout(resolve, 4000))]);
            return lang === 'ar' ? Promise.all([limited, loadArt(event)]) : limited;
        },

        render(canvas, { bg, event, lang, mode, name, photo, background, preview }) {
            const c = canvas.getContext('2d');
            const size = bg.draw ? [W, H] : [background.naturalWidth, background.naturalHeight];
            if (canvas.width !== size[0] || canvas.height !== size[1]) [canvas.width, canvas.height] = size;
            c.clearRect(0, 0, canvas.width, canvas.height);
            if (!bg.draw) return raster(c, bg, background, { event, mode, photo, name, preview });

            const t = TEXTS[lang];
            bg.draw(c, {
                event, lang, mode, photo,
                name: name || (preview ? t.yourName : ''),
                t: { ...t[event], from: t.from }
            });
        }
    };
})();
