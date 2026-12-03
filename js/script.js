// ==========================================
// PATIVERA - İLETİŞİM FORMU
// ==========================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Lütfen tüm alanları doldurun.";
            formMessage.style.color = "red";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            formMessage.textContent = "Geçerli bir e-posta adresi girin.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent = "Mesajınız başarıyla kontrol edildi!";
        formMessage.style.color = "green";
        contactForm.reset();
    });
}


// ==========================================
// PATIVERA - GÖRSEL SİSTEMİ
// images KLASÖRÜ GEREKTİRMEZ
//
// Fotoğraflar Unsplash'ten gelir (internet gerekir).
// Her ürün satırı: [ürün adı, fiyat, fotoğraf kodu]
// Bir fotoğrafı değiştirmek için kodu değiştir ya da
// kodun yerine "https://..." ile başlayan tam bir link yaz.
// ==========================================

function img(code) {
    if (code.indexOf("http") === 0 || code.indexOf("data:") === 0) return code;
    return "https://images.unsplash.com/photo-" + code +
        "?w=800&q=80&auto=format&fit=crop";
}

const fallbackImage =
    "https://placehold.co/800x600/F0E8D8/244633?text=PatiVera";


// ==========================================
// ÜRÜN ÇİZİMLERİ (kodla çizilen, sadece ürünün kendisi)
// ==========================================

function shade(hex, p) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = p < 0 ? 0 : 255, k = Math.abs(p);
    r = Math.round((t - r) * k + r);
    g = Math.round((t - g) * k + g);
    b = Math.round((t - b) * k + b);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function stage(bg, body) {
    const svg =
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600' width='800' height='600'>" +
        "<rect width='800' height='600' fill='" + bg + "'/>" +
        "<ellipse cx='400' cy='545' rx='260' ry='20' fill='#000' opacity='.13'/>" +
        body + "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function esc(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

const art = {};

// ---------- TASMA ----------
art.collar = function(o) {
    const c = o.c, c2 = o.c2 || "#ffffff", w = o.w || 46;
    let s = "";
    const ring = function(stroke, width, extra) {
        return "<ellipse cx='400' cy='255' rx='215' ry='130' fill='none' stroke='" + stroke +
            "' stroke-width='" + width + "' " + (extra || "") + "/>";
    };
    s += ring(shade(c, -0.3), w + 8);
    s += ring(c, w);
    if (o.pat === "reflect") {
        s += ring("#eef3f8", 12);
        s += ring("#8ea0ad", 3, "stroke-dasharray='10 8' transform='translate(0 0)'");
    }
    if (o.pat === "paws") s += ring(c2, w * 0.3, "stroke-dasharray='0 36' stroke-linecap='round'");
    if (o.pat === "stripes") s += ring(c2, w, "stroke-dasharray='20 34'");
    if (o.pat === "stitch") s += ring(c2, 3, "stroke-dasharray='9 7'");
    // tokalar
    s += "<rect x='160' y='222' width='64' height='66' rx='10' fill='none' stroke='#9aa5b1' stroke-width='9'/>";
    s += "<rect x='180' y='248' width='44' height='14' rx='4' fill='#9aa5b1'/>";
    s += "<rect x='590' y='236' width='50' height='38' rx='6' fill='#b8c2cc'/>";
    if (o.tag || o.bell) {
        const top = 255 + 130 + w / 2 + 4;
        s += "<circle cx='400' cy='" + (top + 6) + "' r='9' fill='none' stroke='#c9a227' stroke-width='5'/>";
        const cy = top + 44;
        s += "<circle cx='400' cy='" + cy + "' r='34' fill='#f2c230' stroke='#b8901a' stroke-width='4'/>";
        if (o.bell) {
            s += "<path d='M372 " + (cy + 4) + " H428' stroke='#a77c12' stroke-width='5' stroke-linecap='round'/>";
            s += "<circle cx='400' cy='" + (cy + 16) + "' r='6' fill='#7a5a0a'/>";
            s += "<ellipse cx='388' cy='" + (cy - 14) + "' rx='9' ry='5' fill='#fff' opacity='.55'/>";
        } else {
            s += "<ellipse cx='400' cy='" + (cy + 6) + "' rx='12' ry='10' fill='#b8901a'/>";
            [[-14, -8], [-5, -16], [5, -16], [14, -8]].forEach(function(p) {
                s += "<circle cx='" + (400 + p[0]) + "' cy='" + (cy + p[1]) + "' r='4.5' fill='#b8901a'/>";
            });
        }
    }
    return stage(o.bg || "#f3ece4", s);
};

// ---------- MAMA ----------
function petFace(kind, c2) {
    if (kind === "dog") {
        return "<g fill='" + c2 + "'><circle cx='400' cy='288' r='44'/>" +
            "<ellipse cx='354' cy='282' rx='17' ry='36' transform='rotate(12 354 282)'/>" +
            "<ellipse cx='446' cy='282' rx='17' ry='36' transform='rotate(-12 446 282)'/></g>" +
            "<circle cx='385' cy='282' r='5' fill='#fff'/><circle cx='415' cy='282' r='5' fill='#fff'/>" +
            "<ellipse cx='400' cy='300' rx='10' ry='7' fill='#fff'/>";
    }
    return "<g fill='" + c2 + "'><circle cx='400' cy='290' r='44'/>" +
        "<path d='M360 268 L360 226 L392 252Z'/><path d='M440 268 L440 226 L408 252Z'/></g>" +
        "<circle cx='385' cy='286' r='5' fill='#fff'/><circle cx='415' cy='286' r='5' fill='#fff'/>" +
        "<path d='M394 301 L400 308 L406 301Z' fill='#fff'/>" +
        "<path d='M340 296 H370 M340 306 L368 302 M460 296 H430 M460 306 L432 302' stroke='#fff' stroke-width='2'/>";
}

function foodPic(kind) {
    if (kind === "fish") {
        return "<ellipse cx='392' cy='372' rx='50' ry='25' fill='#ff8a65'/>" +
            "<path d='M438 372 L474 348 L474 396Z' fill='#ff8a65'/>" +
            "<circle cx='368' cy='366' r='4.5' fill='#fff'/>" +
            "<path d='M392 352 Q400 372 392 392' stroke='#e64a19' stroke-width='3' fill='none'/>";
    }
    if (kind === "chicken") {
        return "<ellipse cx='388' cy='366' rx='40' ry='28' fill='#d9822b' transform='rotate(-30 388 366)'/>" +
            "<rect x='414' y='380' width='46' height='11' rx='5' fill='#f3e9d2' transform='rotate(-30 437 385)'/>" +
            "<circle cx='458' cy='398' r='8' fill='#f3e9d2'/><circle cx='444' cy='408' r='8' fill='#f3e9d2'/>";
    }
    if (kind === "meat") {
        return "<path d='M352 376 Q346 342 396 340 Q450 342 446 378 Q442 402 398 402 Q356 402 352 376Z' fill='#c0504d'/>" +
            "<path d='M372 366 Q396 352 424 368' stroke='#f4c7c3' stroke-width='5' fill='none'/>" +
            "<circle cx='420' cy='386' r='9' fill='#f3e9d2'/>";
    }
    if (kind === "milk") {
        return "<rect x='376' y='344' width='48' height='62' rx='10' fill='#fff' stroke='#b0bec5' stroke-width='3'/>" +
            "<rect x='386' y='330' width='28' height='18' rx='6' fill='#f48fb1'/>" +
            "<rect x='376' y='366' width='48' height='16' fill='#90caf9'/>";
    }
    if (kind === "leaf") {
        return "<path d='M350 392 Q350 340 410 336 Q450 340 446 384 Q400 410 350 392Z' fill='#66bb6a'/>" +
            "<path d='M356 388 Q400 372 438 346' stroke='#2e7d32' stroke-width='4' fill='none'/>";
    }
    let k = "";
    [[372, 360], [400, 352], [428, 362], [386, 384], [416, 386], [360, 388], [442, 388]].forEach(function(p) {
        k += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='13' fill='#a9744f'/>" +
            "<circle cx='" + (p[0] - 3) + "' cy='" + (p[1] - 3) + "' r='4' fill='#c58f66'/>";
    });
    return k;
}

art.pouch = function(o) {
    const c = o.c, c2 = shade(o.c, -0.15);
    let s = "";
    s += "<path d='M246 112 Q246 96 262 96 H538 Q554 96 554 112 V508 Q554 524 538 524 H262 Q246 524 246 508Z' fill='" + c + "'/>";
    s += "<rect x='246' y='96' width='308' height='40' rx='12' fill='" + shade(c, -0.25) + "'/>";
    s += "<rect x='246' y='486' width='308' height='38' rx='12' fill='" + shade(c, -0.25) + "'/>";
    for (let i = 0; i < 15; i++) {
        s += "<path d='M" + (262 + i * 19) + " 100 V132 M" + (262 + i * 19) + " 490 V520' stroke='#000' stroke-opacity='.13' stroke-width='3'/>";
    }
    s += "<rect x='260' y='146' width='22' height='330' rx='11' fill='#fff' opacity='.18'/>";
    s += "<rect x='284' y='160' width='232' height='312' rx='26' fill='#fff' opacity='.96'/>";
    s += "<text x='400' y='198' font-family='Arial, sans-serif' font-size='23' font-weight='bold' text-anchor='middle' fill='" + c + "'>PatiVera</text>";
    s += "<circle cx='400' cy='288' r='62' fill='" + shade(c, 0.82) + "'/>";
    s += petFace(o.icon || "cat", c);
    s += foodPic(o.pic);
    s += "<text x='400' y='436' font-family='Arial, sans-serif' font-size='25' font-weight='bold' text-anchor='middle' fill='" + c2 + "'>" + esc(o.l1) + "</text>";
    s += "<text x='400' y='462' font-family='Arial, sans-serif' font-size='15' text-anchor='middle' fill='#6b6b6b'>" + esc(o.l2) + "</text>";
    return stage(o.bg || "#f4efe8", s);
};

art.can = function(o) {
    const c = o.c;
    let s = "";
    s += "<rect x='270' y='170' width='260' height='330' fill='#cfd6dc'/>";
    s += "<rect x='270' y='214' width='260' height='242' fill='" + c + "'/>";
    s += "<ellipse cx='400' cy='500' rx='130' ry='28' fill='#aeb7bf'/>";
    s += "<ellipse cx='400' cy='456' rx='130' ry='28' fill='" + shade(c, -0.2) + "'/>";
    s += "<ellipse cx='400' cy='214' rx='130' ry='28' fill='" + shade(c, 0.15) + "'/>";
    s += "<ellipse cx='400' cy='170' rx='130' ry='28' fill='#e4e9ed' stroke='#aeb7bf' stroke-width='3'/>";
    s += "<ellipse cx='400' cy='170' rx='96' ry='18' fill='none' stroke='#c3ccd3' stroke-width='3'/>";
    s += "<ellipse cx='430' cy='168' rx='22' ry='9' fill='none' stroke='#9aa5b1' stroke-width='5'/>";
    s += "<rect x='270' y='214' width='24' height='250' fill='#fff' opacity='.2'/>";
    s += "<text x='400' y='270' font-family='Arial, sans-serif' font-size='24' font-weight='bold' text-anchor='middle' fill='#fff'>PatiVera</text>";
    s += "<g transform='translate(0 46) scale(1)'><circle cx='400' cy='300' r='50' fill='#fff' opacity='.9'/>" + petFace("cat", c).replace(/#fff/g, "#fff") + "</g>";
    s += "<text x='400' y='440' font-family='Arial, sans-serif' font-size='22' font-weight='bold' text-anchor='middle' fill='#fff'>" + esc(o.l1) + "</text>";
    return stage(o.bg || "#eef1f3", s);
};

// ---------- YATAK ----------
art.bed = function(o) {
    const c = o.c, c2 = o.c2 || shade(c, 0.35), d = shade(c, -0.18);
    let s = "";
    const fur = function(rx, ry, cx, cy) {
        return "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + ry +
            "' fill='none' stroke='" + shade(c, 0.4) + "' stroke-width='16' stroke-dasharray='1 13' stroke-linecap='round' opacity='.85'/>";
    };
    if (o.type === "donut") {
        s += "<ellipse cx='400' cy='400' rx='270' ry='120' fill='" + d + "'/>";
        s += "<ellipse cx='400' cy='372' rx='270' ry='125' fill='" + c + "'/>";
        if (o.pat === "plush") s += fur(262, 118, 400, 372);
        s += "<ellipse cx='400' cy='372' rx='180' ry='72' fill='" + shade(c, -0.12) + "'/>";
        s += "<ellipse cx='400' cy='384' rx='172' ry='62' fill='" + c2 + "'/>";
        s += "<ellipse cx='400' cy='300' rx='210' ry='30' fill='#fff' opacity='.14'/>";
    } else if (o.type === "oval") {
        s += "<rect x='140' y='330' width='520' height='140' rx='70' fill='" + d + "'/>";
        s += "<rect x='140' y='270' width='520' height='150' rx='75' fill='" + c + "'/>";
        s += "<rect x='168' y='296' width='464' height='98' rx='50' fill='none' stroke='" + shade(c, 0.45) + "' stroke-width='3' stroke-dasharray='9 7'/>";
        if (o.pat === "quilt") {
            for (let i = 0; i < 9; i++) {
                s += "<path d='M" + (220 + i * 52) + " 290 L" + (180 + i * 52) + " 392' stroke='" + shade(c, -0.25) + "' stroke-width='3' opacity='.55'/>";
                s += "<path d='M" + (180 + i * 52) + " 290 L" + (220 + i * 52) + " 392' stroke='" + shade(c, -0.25) + "' stroke-width='3' opacity='.55'/>";
            }
        }
        if (o.pat === "paws") {
            [[250, 342], [340, 318], [440, 350], [540, 322], [590, 368]].forEach(function(p) {
                s += "<g fill='" + c2 + "'><ellipse cx='" + p[0] + "' cy='" + (p[1] + 8) + "' rx='15' ry='12'/>" +
                    "<circle cx='" + (p[0] - 17) + "' cy='" + (p[1] - 8) + "' r='6'/><circle cx='" + (p[0] - 6) + "' cy='" + (p[1] - 16) + "' r='6'/>" +
                    "<circle cx='" + (p[0] + 6) + "' cy='" + (p[1] - 16) + "' r='6'/><circle cx='" + (p[0] + 17) + "' cy='" + (p[1] - 8) + "' r='6'/></g>";
            });
        }
        s += "<rect x='160' y='282' width='480' height='24' rx='12' fill='#fff' opacity='.14'/>";
    } else if (o.type === "cave") {
        s += "<ellipse cx='400' cy='460' rx='270' ry='50' fill='" + d + "'/>";
        s += "<path d='M130 450 Q130 130 400 130 Q670 130 670 450 Q670 500 400 500 Q130 500 130 450Z' fill='" + c + "'/>";
        s += "<path d='M130 450 Q130 130 400 130 Q500 130 570 190 Q330 150 220 260 Q150 340 150 470Z' fill='#fff' opacity='.16'/>";
        s += "<path d='M268 478 Q268 266 400 266 Q532 266 532 478 Q400 506 268 478Z' fill='" + shade(c, -0.55) + "'/>";
        s += "<ellipse cx='400' cy='474' rx='128' ry='20' fill='" + c2 + "'/>";
        s += "<circle cx='258' cy='214' r='6' fill='" + d + "'/><circle cx='542' cy='214' r='6' fill='" + d + "'/>";
    } else if (o.type === "bolster") {
        s += "<rect x='110' y='320' width='580' height='170' rx='46' fill='" + d + "'/>";
        s += "<rect x='110' y='250' width='580' height='90' rx='45' fill='" + c + "'/>";
        s += "<rect x='110' y='250' width='96' height='230' rx='46' fill='" + c + "'/>";
        s += "<rect x='594' y='250' width='96' height='230' rx='46' fill='" + c + "'/>";
        s += "<rect x='190' y='330' width='420' height='140' rx='28' fill='" + c2 + "'/>";
        s += "<rect x='190' y='330' width='420' height='22' rx='11' fill='#000' opacity='.07'/>";
        s += "<rect x='130' y='262' width='540' height='16' rx='8' fill='#fff' opacity='.2'/>";
    } else if (o.type === "mini") {
        s += "<rect x='210' y='290' width='380' height='190' rx='64' fill='" + d + "'/>";
        s += "<rect x='200' y='240' width='400' height='220' rx='76' fill='" + c + "'/>";
        s += "<circle cx='400' cy='350' r='11' fill='" + d + "'/>";
        s += "<path d='M400 350 L270 296 M400 350 L530 296 M400 350 L270 410 M400 350 L530 410' stroke='" + d + "' stroke-width='3' opacity='.6'/>";
        s += "<rect x='236' y='262' width='328' height='20' rx='10' fill='#fff' opacity='.2'/>";
    } else if (o.type === "travel") {
        s += "<rect x='150' y='360' width='500' height='120' rx='34' fill='" + d + "'/>";
        s += "<rect x='150' y='300' width='500' height='120' rx='34' fill='" + c + "'/>";
        s += "<path d='M400 300 V420' stroke='" + d + "' stroke-width='4' stroke-dasharray='10 7'/>";
        s += "<rect x='400' y='318' width='250' height='76' rx='26' fill='" + c2 + "' opacity='.55'/>";
        s += "<path d='M300 300 Q400 190 500 300' fill='none' stroke='#37474f' stroke-width='14' stroke-linecap='round'/>";
        s += "<rect x='376' y='334' width='48' height='30' rx='8' fill='#37474f'/>";
        s += "<rect x='386' y='342' width='28' height='14' rx='4' fill='#b0bec5'/>";
    }
    return stage(o.bg || "#f6efe9", s);
};

// ---------- OYUNCAK ----------
art.mouse = function(o) {
    let s = "";
    s += "<path d='M210 430 Q120 430 150 340 Q170 300 230 330' fill='none' stroke='#f48fb1' stroke-width='14' stroke-linecap='round'/>";
    s += "<path d='M200 450 Q200 280 360 262 Q560 250 640 380 Q600 480 400 486 Q230 490 200 450Z' fill='#b0bec5'/>";
    s += "<path d='M260 330 Q380 270 560 300' stroke='#fff' stroke-width='14' opacity='.3' fill='none' stroke-linecap='round'/>";
    s += "<circle cx='430' cy='284' r='64' fill='#b0bec5'/><circle cx='430' cy='284' r='42' fill='#f8bbd0'/>";
    s += "<circle cx='520' cy='256' r='56' fill='#b0bec5'/><circle cx='520' cy='256' r='36' fill='#f8bbd0'/>";
    s += "<circle cx='572' cy='368' r='11' fill='#37474f'/><circle cx='640' cy='392' r='15' fill='#f06292'/>";
    s += "<path d='M630 372 L720 350 M634 394 L728 400 M630 412 L716 446' stroke='#78909c' stroke-width='3' fill='none'/>";
    s += "<path d='M300 480 q-6 24 20 24 M520 484 q-6 24 20 24' stroke='#90a4ae' stroke-width='10' stroke-linecap='round' fill='none'/>";
    return stage(o.bg || "#f1ece6", s);
};

art.tunnel = function(o) {
    const c = o.c, c2 = o.c2;
    let s = "";
    s += "<path d='M180 250 Q400 190 620 250 L620 470 Q400 530 180 470Z' fill='" + c + "'/>";
    for (let i = 0; i < 6; i++) {
        const x = 180 + i * 73;
        s += "<path d='M" + x + " " + (255 - Math.round(Math.abs(i - 2.5) * 0)) + " Q" + (x + 18) + " 360 " + x + " 470' stroke='" + c2 + "' stroke-width='34' fill='none' opacity='.9'/>";
    }
    s += "<path d='M180 250 Q400 190 620 250 L620 470 Q400 530 180 470Z' fill='none' stroke='" + shade(c, -0.3) + "' stroke-width='5'/>";
    s += "<ellipse cx='620' cy='360' rx='52' ry='112' fill='" + shade(c, -0.4) + "'/>";
    s += "<ellipse cx='620' cy='360' rx='38' ry='94' fill='#2b2330'/>";
    s += "<ellipse cx='180' cy='360' rx='40' ry='112' fill='" + shade(c, -0.15) + "'/>";
    s += "<ellipse cx='180' cy='360' rx='30' ry='90' fill='none' stroke='" + shade(c, -0.4) + "' stroke-width='5'/>";
    s += "<path d='M240 232 Q400 196 560 232' stroke='#fff' stroke-width='10' opacity='.25' fill='none' stroke-linecap='round'/>";
    return stage(o.bg || "#eef1f6", s);
};

art.bell = function(o) {
    const c = o.c, c2 = o.c2;
    let s = "";
    s += "<circle cx='400' cy='320' r='190' fill='" + c + "'/>";
    s += "<path d='M232 250 Q400 340 568 250' stroke='" + c2 + "' stroke-width='30' fill='none'/>";
    s += "<path d='M222 360 Q400 450 578 360' stroke='" + c2 + "' stroke-width='30' fill='none'/>";
    s += "<path d='M300 172 Q330 320 300 470' stroke='" + c2 + "' stroke-width='24' fill='none' opacity='.9'/>";
    s += "<path d='M500 172 Q470 320 500 470' stroke='" + c2 + "' stroke-width='24' fill='none' opacity='.9'/>";
    s += "<ellipse cx='330' cy='210' rx='70' ry='34' transform='rotate(-30 330 210)' fill='#fff' opacity='.28'/>";
    s += "<circle cx='400' cy='320' r='48' fill='#f2c230' stroke='#b8901a' stroke-width='5'/>";
    s += "<path d='M366 326 H434' stroke='#a77c12' stroke-width='6' stroke-linecap='round'/>";
    s += "<circle cx='400' cy='344' r='8' fill='#7a5a0a'/>";
    s += "<ellipse cx='384' cy='298' rx='13' ry='7' fill='#fff' opacity='.55'/>";
    return stage(o.bg || "#f3eef6", s);
};

art.laser = function(o) {
    let s = "";
    s += "<defs><radialGradient id='g'><stop offset='0' stop-color='#ff1744'/><stop offset='1' stop-color='#ff1744' stop-opacity='0'/></radialGradient></defs>";
    s += "<circle cx='640' cy='430' r='62' fill='url(#g)'/><circle cx='640' cy='430' r='13' fill='#ff1744'/>";
    s += "<path d='M418 322 L632 426' stroke='#ff1744' stroke-width='5' stroke-linecap='round' opacity='.7'/>";
    s += "<g transform='rotate(-18 300 300)'>";
    s += "<rect x='110' y='262' width='320' height='76' rx='38' fill='#455a64'/>";
    s += "<rect x='110' y='262' width='140' height='76' rx='38' fill='#f06292'/>";
    s += "<rect x='200' y='262' width='60' height='76' fill='#f06292'/>";
    s += "<rect x='410' y='278' width='36' height='44' rx='10' fill='#b0bec5'/>";
    s += "<circle cx='330' cy='300' r='18' fill='#ff1744' stroke='#fff' stroke-width='4'/>";
    s += "<rect x='126' y='272' width='260' height='14' rx='7' fill='#fff' opacity='.2'/>";
    s += "<g fill='#fff'><ellipse cx='170' cy='306' rx='13' ry='10'/><circle cx='155' cy='292' r='5'/><circle cx='166' cy='286' r='5'/><circle cx='178' cy='286' r='5'/><circle cx='189' cy='292' r='5'/></g>";
    s += "</g>";
    return stage(o.bg || "#eef0f6", s);
};

// ---------- BAKIM ----------
art.comb = function(o) {
    let s = "";
    s += "<rect x='120' y='214' width='560' height='64' rx='30' fill='#90a4ae'/>";
    s += "<rect x='140' y='224' width='520' height='14' rx='7' fill='#fff' opacity='.35'/>";
    for (let i = 0; i < 22; i++) {
        s += "<rect x='" + (138 + i * 25) + "' y='272' width='9' height='150' rx='4.5' fill='#b0bec5'/>";
        s += "<rect x='" + (138 + i * 25) + "' y='272' width='3' height='150' rx='1.5' fill='#fff' opacity='.5'/>";
    }
    s += "<rect x='120' y='178' width='170' height='110' rx='46' fill='#e57373'/>";
    s += "<rect x='140' y='192' width='120' height='16' rx='8' fill='#fff' opacity='.3'/>";
    return stage(o.bg || "#f1ece8", s);
};

art.shampoo = function(o) {
    const c = o.c;
    let s = "";
    s += "<circle cx='250' cy='260' r='30' fill='#fff' opacity='.6'/><circle cx='235' cy='330' r='16' fill='#fff' opacity='.6'/><circle cx='560' cy='230' r='24' fill='#fff' opacity='.6'/><circle cx='580' cy='320' r='14' fill='#fff' opacity='.6'/>";
    s += "<rect x='352' y='96' width='96' height='62' rx='14' fill='" + shade(c, -0.3) + "'/>";
    s += "<rect x='364' y='142' width='72' height='22' fill='" + shade(c, -0.1) + "'/>";
    s += "<path d='M300 200 Q300 164 340 164 H460 Q500 164 500 200 V490 Q500 520 470 520 H330 Q300 520 300 490Z' fill='" + c + "'/>";
    s += "<rect x='316' y='190' width='20' height='300' rx='10' fill='#fff' opacity='.25'/>";
    s += "<rect x='326' y='270' width='148' height='190' rx='20' fill='#fff' opacity='.95'/>";
    s += "<text x='400' y='304' font-family='Arial, sans-serif' font-size='17' font-weight='bold' text-anchor='middle' fill='" + c + "'>PatiVera</text>";
    s += "<g fill='" + c + "'><ellipse cx='400' cy='376' rx='24' ry='19'/><circle cx='368' cy='350' r='10'/><circle cx='388' cy='336' r='10'/><circle cx='412' cy='336' r='10'/><circle cx='432' cy='350' r='10'/></g>";
    s += "<text x='400' y='432' font-family='Arial, sans-serif' font-size='21' font-weight='bold' text-anchor='middle' fill='" + shade(c, -0.25) + "'>Köpek Şampuanı</text>";
    return stage(o.bg || "#e8f2f7", s);
};

art.foam = function(o) {
    const c = o.c;
    let s = "";
    [[400, 112, 52], [352, 134, 40], [450, 138, 42], [312, 160, 28], [492, 164, 30]].forEach(function(f) {
        s += "<circle cx='" + f[0] + "' cy='" + f[1] + "' r='" + f[2] + "' fill='#fff' stroke='#d6e4ee' stroke-width='3'/>";
    });
    s += "<rect x='360' y='170' width='80' height='50' rx='12' fill='#cfd8dc'/>";
    s += "<rect x='400' y='168' width='80' height='26' rx='13' fill='#b0bec5'/>";
    s += "<rect x='334' y='214' width='132' height='40' rx='10' fill='" + shade(c, -0.25) + "'/>";
    s += "<path d='M312 270 Q312 252 334 252 H466 Q488 252 488 270 V496 Q488 520 464 520 H336 Q312 520 312 496Z' fill='" + c + "'/>";
    s += "<rect x='326' y='268' width='18' height='234' rx='9' fill='#fff' opacity='.25'/>";
    s += "<rect x='338' y='318' width='124' height='148' rx='18' fill='#fff' opacity='.95'/>";
    s += "<text x='400' y='350' font-family='Arial, sans-serif' font-size='16' font-weight='bold' text-anchor='middle' fill='" + c + "'>PatiVera</text>";
    s += "<g fill='" + c + "'><ellipse cx='400' cy='410' rx='20' ry='16'/><circle cx='374' cy='388' r='8'/><circle cx='390' cy='376' r='8'/><circle cx='410' cy='376' r='8'/><circle cx='426' cy='388' r='8'/></g>";
    s += "<text x='400' y='448' font-family='Arial, sans-serif' font-size='17' font-weight='bold' text-anchor='middle' fill='" + shade(c, -0.25) + "'>Pati Köpüğü</text>";
    return stage(o.bg || "#eaf5f0", s);
};

art.scissors = function(o) {
    let s = "";
    s += "<g transform='rotate(-14 400 330)'>";
    s += "<path d='M396 300 L350 90 Q372 84 398 110 Q412 200 404 300Z' fill='#cfd8dc' stroke='#90a4ae' stroke-width='3'/>";
    s += "<path d='M404 300 L452 90 Q430 84 404 110 Q390 200 396 300Z' fill='#e3e9ee' stroke='#90a4ae' stroke-width='3'/>";
    s += "<path d='M396 300 L318 456' stroke='#ef5350' stroke-width='20' stroke-linecap='round'/>";
    s += "<path d='M404 300 L482 456' stroke='#ef5350' stroke-width='20' stroke-linecap='round'/>";
    s += "<circle cx='296' cy='486' r='48' fill='none' stroke='#ef5350' stroke-width='22'/>";
    s += "<circle cx='504' cy='486' r='48' fill='none' stroke='#ef5350' stroke-width='22'/>";
    s += "<circle cx='400' cy='300' r='14' fill='#78909c'/><circle cx='400' cy='300' r='5' fill='#cfd8dc'/>";
    s += "</g>";
    return stage(o.bg || "#f4ecec", s);
};

art.spray = function(o) {
    const c = o.c;
    let s = "";
    s += "<path d='M392 138 H470 Q486 138 486 154 V164 H392Z' fill='#37474f'/>";
    s += "<path d='M486 150 H540 V172 H486Z' fill='#37474f'/>";
    s += "<path d='M560 156 l30 -10 M562 168 l34 0 M560 180 l30 10' stroke='#90a4ae' stroke-width='5' stroke-linecap='round'/>";
    s += "<rect x='364' y='160' width='96' height='54' rx='10' fill='" + shade(c, -0.3) + "'/>";
    s += "<path d='M452 190 Q500 210 480 262' stroke='#37474f' stroke-width='12' fill='none' stroke-linecap='round'/>";
    s += "<path d='M312 250 Q312 214 354 214 H470 Q512 214 512 250 V490 Q512 520 482 520 H342 Q312 520 312 490Z' fill='" + c + "'/>";
    s += "<rect x='326' y='240' width='20' height='260' rx='10' fill='#fff' opacity='.25'/>";
    s += "<rect x='338' y='290' width='148' height='180' rx='20' fill='#fff' opacity='.95'/>";
    s += "<text x='412' y='326' font-family='Arial, sans-serif' font-size='16' font-weight='bold' text-anchor='middle' fill='" + c + "'>PatiVera</text>";
    s += "<path d='M380 372 q16 -34 32 0 q16 34 32 0' stroke='" + c + "' stroke-width='8' fill='none' stroke-linecap='round'/>";
    s += "<text x='412' y='424' font-family='Arial, sans-serif' font-size='17' font-weight='bold' text-anchor='middle' fill='" + shade(c, -0.25) + "'>Tüy Açıcı Sprey</text>";
    return stage(o.bg || "#eef4ea", s);
};

art.dental = function(o) {
    let s = "";
    const brush = function(x, rot, col) {
        return "<g transform='rotate(" + rot + " " + x + " 320)'>" +
            "<rect x='" + (x - 14) + "' y='130' width='28' height='330' rx='14' fill='" + col + "'/>" +
            "<rect x='" + (x - 24) + "' y='96' width='48' height='86' rx='12' fill='" + col + "'/>" +
            "<rect x='" + (x - 20) + "' y='104' width='40' height='70' rx='8' fill='#fff'/>" +
            "<g stroke='#26c6da' stroke-width='5' stroke-linecap='round'><path d='M" + (x - 12) + " 110 v-22 M" + (x - 4) + " 110 v-22 M" + (x + 4) + " 110 v-22 M" + (x + 12) + " 110 v-22'/></g>" +
            "<rect x='" + (x - 6) + "' y='200' width='12' height='200' rx='6' fill='#fff' opacity='.3'/></g>";
    };
    s += brush(250, -8, "#4dd0e1");
    s += brush(340, 4, "#f48fb1");
    s += "<path d='M470 200 H640 L652 470 Q652 490 632 490 H478 Q458 490 458 470Z' fill='#7e57c2'/>";
    s += "<rect x='470' y='170' width='170' height='40' rx='10' fill='#b39ddb'/>";
    s += "<rect x='482' y='260' width='146' height='150' rx='16' fill='#fff' opacity='.95'/>";
    s += "<text x='555' y='296' font-family='Arial, sans-serif' font-size='16' font-weight='bold' text-anchor='middle' fill='#7e57c2'>PatiVera</text>";
    s += "<text x='555' y='338' font-family='Arial, sans-serif' font-size='17' font-weight='bold' text-anchor='middle' fill='#5e35b1'>Diş Macunu</text>";
    s += "<g fill='#7e57c2'><ellipse cx='555' cy='378' rx='16' ry='12'/><circle cx='536' cy='360' r='6'/><circle cx='548' cy='352' r='6'/><circle cx='562' cy='352' r='6'/><circle cx='574' cy='360' r='6'/></g>";
    return stage(o.bg || "#eef6f8", s);
};

art.massage = function(o) {
    const c = o.c;
    let s = "";
    s += "<path d='M470 180 Q640 200 640 330 Q640 440 520 470' fill='none' stroke='" + shade(c, -0.25) + "' stroke-width='26' stroke-linecap='round' opacity='.0'/>";
    s += "<ellipse cx='400' cy='320' rx='210' ry='170' fill='" + c + "'/>";
    s += "<ellipse cx='400' cy='320' rx='210' ry='170' fill='none' stroke='" + shade(c, -0.2) + "' stroke-width='8'/>";
    for (let r = 0; r < 7; r++) {
        for (let q = 0; q < 9; q++) {
            const x = 245 + q * 38 + (r % 2) * 19, y = 206 + r * 36;
            const dx = (x - 400) / 210, dy = (y - 320) / 170;
            if (dx * dx + dy * dy < 0.78) {
                s += "<circle cx='" + x + "' cy='" + y + "' r='11' fill='" + shade(c, -0.15) + "'/><circle cx='" + (x - 3) + "' cy='" + (y - 3) + "' r='4' fill='#fff' opacity='.5'/>";
            }
        }
    }
    s += "<path d='M560 420 Q640 470 590 520' fill='none' stroke='" + shade(c, -0.3) + "' stroke-width='18' stroke-linecap='round'/>";
    return stage(o.bg || "#f6eef0", s);
};

art.towel = function(o) {
    let s = "";
    const layer = function(y, col, col2, w) {
        return "<rect x='" + (400 - w / 2) + "' y='" + y + "' width='" + w + "' height='96' rx='22' fill='" + col + "'/>" +
            "<rect x='" + (400 - w / 2) + "' y='" + (y + 30) + "' width='" + w + "' height='14' fill='" + col2 + "'/>" +
            "<rect x='" + (400 - w / 2) + "' y='" + (y + 52) + "' width='" + w + "' height='8' fill='" + col2 + "'/>" +
            "<path d='M" + (400 - w / 2 + 10) + " " + (y + 88) + " h" + (w - 20) + "' stroke='#fff' stroke-width='3' stroke-dasharray='6 6' opacity='.7'/>" +
            "<path d='M" + (400 + w / 2 - 14) + " " + y + " v96' stroke='#000' stroke-opacity='.08' stroke-width='10'/>";
    };
    s += layer(390, "#80cbc4", "#e0f2f1", 440);
    s += layer(300, "#f48fb1", "#fce4ec", 420);
    s += layer(210, "#90caf9", "#e3f2fd", 400);
    return stage(o.bg || "#f3f0ea", s);
};

art.kit = function(o) {
    let s = "";
    s += "<rect x='110' y='200' width='580' height='300' rx='36' fill='#fff' stroke='#d7ccc8' stroke-width='6'/>";
    s += "<rect x='110' y='200' width='580' height='60' rx='30' fill='#80cbc4'/>";
    s += "<text x='400' y='241' font-family='Arial, sans-serif' font-size='25' font-weight='bold' text-anchor='middle' fill='#fff'>PatiVera Bakım Seti</text>";
    s += "<g transform='translate(150 300)'>";
    for (let i = 0; i < 9; i++) s += "<rect x='" + (i * 12) + "' y='60' width='6' height='70' rx='3' fill='#b0bec5'/>";
    s += "<rect x='-4' y='30' width='116' height='34' rx='17' fill='#90a4ae'/><rect x='-8' y='12' width='60' height='46' rx='20' fill='#e57373'/></g>";
    s += "<g transform='translate(318 290)'><rect x='0' y='50' width='80' height='110' rx='18' fill='#42a5f5'/><rect x='22' y='20' width='36' height='40' rx='8' fill='#1e88e5'/><rect x='10' y='80' width='60' height='56' rx='8' fill='#fff'/></g>";
    s += "<g transform='translate(450 280)'><circle cx='56' cy='70' r='58' fill='#f48fb1'/>";
    [[30, 50], [56, 38], [82, 50], [22, 78], [50, 70], [78, 78], [38, 100], [66, 100]].forEach(function(p) {
        s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='7' fill='#ec407a'/>";
    });
    s += "</g>";
    s += "<g transform='translate(580 300) rotate(-12)'><path d='M30 0 L18 100 Q30 108 44 100 Z' fill='#cfd8dc'/><path d='M52 0 L72 100 Q60 108 46 100 Z' fill='#e3e9ee'/><circle cx='20' cy='128' r='20' fill='none' stroke='#ef5350' stroke-width='9'/><circle cx='70' cy='128' r='20' fill='none' stroke='#ef5350' stroke-width='9'/></g>";
    return stage(o.bg || "#eef5f3", s);
};

// ---------- AKSESUAR ----------
function bowlShape(cx, cy, rx, ry, depth, fill, rim, food) {
    let s = "";
    s += "<path d='M" + (cx - rx) + " " + cy + " Q" + (cx - rx + 14) + " " + (cy + depth) + " " + (cx - rx * 0.6) + " " + (cy + depth) +
        " H" + (cx + rx * 0.6) + " Q" + (cx + rx - 14) + " " + (cy + depth) + " " + (cx + rx) + " " + cy + "Z' fill='" + fill + "'/>";
    s += "<ellipse cx='" + cx + "' cy='" + (cy + depth) + "' rx='" + (rx * 0.6) + "' ry='" + (ry * 0.4) + "' fill='" + shade(fill, -0.2) + "'/>";
    s += "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + ry + "' fill='" + rim + "'/>";
    s += "<ellipse cx='" + cx + "' cy='" + (cy + 2) + "' rx='" + (rx - 12) + "' ry='" + (ry - 7) + "' fill='" + (food || shade(fill, -0.25)) + "'/>";
    if (food === "kibble") { /* placeholder */ }
    return s;
}

function kibbleDots(cx, cy, rx, ry) {
    let s = "";
    [[-0.5, -0.1], [-0.2, -0.4], [0.2, -0.3], [0.5, -0.05], [-0.3, 0.3], [0.1, 0.25], [0.35, 0.4], [-0.6, 0.35], [0, -0.05]].forEach(function(p) {
        s += "<circle cx='" + (cx + p[0] * rx) + "' cy='" + (cy + p[1] * ry) + "' r='9' fill='#a9744f'/><circle cx='" + (cx + p[0] * rx - 2) + "' cy='" + (cy + p[1] * ry - 2) + "' r='3' fill='#c58f66'/>";
    });
    return s;
}

art.woodstand = function(o) {
    let s = "";
    s += "<path d='M210 340 L170 520 H220 L252 350Z' fill='#9c6b3f'/><path d='M590 340 L630 520 H580 L548 350Z' fill='#9c6b3f'/>";
    s += "<rect x='160' y='300' width='480' height='56' rx='16' fill='#c8955d'/>";
    s += "<rect x='170' y='306' width='460' height='10' rx='5' fill='#fff' opacity='.2'/>";
    s += "<path d='M200 330 H600' stroke='#a97a48' stroke-width='3' opacity='.7'/>";
    s += bowlShape(290, 296, 112, 28, 100, "#eceff1", "#ffffff", "#8d6e63");
    s += kibbleDots(290, 296, 88, 18);
    s += bowlShape(510, 296, 112, 28, 100, "#eceff1", "#ffffff", "#90caf9");
    return stage(o.bg || "#f3ede4", s);
};

art.pinkbowl = function(o) {
    let s = "";
    s += "<path d='M268 218 L284 128 L352 190Z' fill='#f06292'/><path d='M532 218 L516 128 L448 190Z' fill='#f06292'/>";
    s += "<path d='M282 192 L290 152 L322 184Z' fill='#f8bbd0'/><path d='M518 192 L510 152 L478 184Z' fill='#f8bbd0'/>";
    s += bowlShape(400, 250, 220, 56, 210, "#f48fb1", "#f8bbd0", "#fce4ec");
    s += kibbleDots(400, 252, 160, 30);
    s += "<g fill='#fff'><ellipse cx='400' cy='410' rx='34' ry='27'/><circle cx='356' cy='376' r='13'/><circle cx='382' cy='356' r='13'/><circle cx='418' cy='356' r='13'/><circle cx='444' cy='376' r='13'/></g>";
    s += "<path d='M200 280 Q206 400 270 436' stroke='#fff' stroke-width='12' opacity='.25' fill='none' stroke-linecap='round'/>";
    return stage(o.bg || "#fbeff3", s);
};

art.doublebowl = function(o) {
    let s = "";
    s += "<rect x='110' y='300' width='580' height='190' rx='60' fill='#78909c'/>";
    s += "<rect x='110' y='286' width='580' height='190' rx='60' fill='#b0bec5'/>";
    s += "<rect x='140' y='304' width='520' height='20' rx='10' fill='#fff' opacity='.25'/>";
    s += bowlShape(262, 352, 118, 34, 82, "#eceff1", "#ffffff", "#a9744f");
    s += kibbleDots(262, 352, 92, 20);
    s += bowlShape(538, 352, 118, 34, 82, "#e1f5fe", "#ffffff", "#81d4fa");
    s += "<ellipse cx='520' cy='346' rx='42' ry='7' fill='#fff' opacity='.5'/>";
    s += "<path d='M400 296 V470' stroke='#90a4ae' stroke-width='6' opacity='.6'/>";
    return stage(o.bg || "#eef1f3", s);
};

art.fountain = function(o) {
    let s = "";
    s += "<ellipse cx='400' cy='470' rx='250' ry='62' fill='#b0bec5'/>";
    s += "<ellipse cx='400' cy='452' rx='250' ry='62' fill='#eceff1'/>";
    s += "<ellipse cx='400' cy='452' rx='214' ry='46' fill='#81d4fa'/>";
    s += "<ellipse cx='400' cy='444' rx='170' ry='28' fill='#b3e5fc' opacity='.7'/>";
    s += "<path d='M326 330 Q326 160 400 150 Q474 160 474 330Z' fill='#eceff1' stroke='#cfd8dc' stroke-width='4'/>";
    s += "<path d='M338 300 Q338 200 366 168' stroke='#fff' stroke-width='14' fill='none' opacity='.7' stroke-linecap='round'/>";
    s += "<rect x='306' y='318' width='188' height='60' rx='26' fill='#cfd8dc'/>";
    s += "<ellipse cx='400' cy='378' rx='94' ry='16' fill='#81d4fa'/>";
    s += "<path d='M400 318 Q400 250 470 270 Q520 290 516 380' stroke='#4fc3f7' stroke-width='10' fill='none' opacity='.0'/>";
    s += "<path d='M470 268 Q500 280 506 360' stroke='#4fc3f7' stroke-width='9' fill='none' stroke-linecap='round' opacity='.85'/>";
    s += "<circle cx='506' cy='376' r='9' fill='#4fc3f7' opacity='.8'/><circle cx='520' cy='398' r='6' fill='#4fc3f7' opacity='.7'/>";
    s += "<rect x='352' y='226' width='96' height='14' rx='7' fill='#b0bec5'/>";
    s += "<circle cx='400' cy='200' r='9' fill='#4fc3f7'/>";
    return stage(o.bg || "#eaf4f9", s);
};

art.portable = function(o) {
    const c = o.c;
    let s = "";
    s += "<path d='M180 330 H620 L560 480 Q550 500 520 500 H280 Q250 500 240 480Z' fill='" + c + "'/>";
    for (let i = 0; i < 3; i++) {
        s += "<path d='M" + (212 + i * 8) + " " + (372 + i * 40) + " Q400 " + (400 + i * 40) + " " + (588 - i * 8) + " " + (372 + i * 40) + "' stroke='" + shade(c, -0.25) + "' stroke-width='6' fill='none'/>";
    }
    s += "<ellipse cx='400' cy='330' rx='220' ry='56' fill='" + shade(c, 0.25) + "'/>";
    s += "<ellipse cx='400' cy='334' rx='196' ry='42' fill='" + shade(c, -0.15) + "'/>";
    s += "<ellipse cx='400' cy='336' rx='168' ry='28' fill='#90caf9'/>";
    s += "<ellipse cx='330' cy='332' rx='52' ry='6' fill='#fff' opacity='.45'/>";
    s += "<path d='M616 326 Q690 270 650 214' stroke='#78909c' stroke-width='12' fill='none' stroke-linecap='round'/>";
    s += "<rect x='620' y='150' width='70' height='86' rx='34' fill='none' stroke='#90a4ae' stroke-width='12'/>";
    s += "<rect x='640' y='190' width='34' height='50' rx='8' fill='#cfd8dc'/>";
    s += "<path d='M214 380 Q200 430 232 470' stroke='#fff' stroke-width='9' opacity='.28' fill='none' stroke-linecap='round'/>";
    return stage(o.bg || "#eef6ec", s);
};

art.carrier = function(o) {
    const c = o.c;
    let s = "";
    s += "<path d='M300 220 Q300 90 400 90 Q500 90 500 220' fill='none' stroke='#37474f' stroke-width='22' stroke-linecap='round'/>";
    s += "<rect x='130' y='200' width='540' height='300' rx='48' fill='" + c + "'/>";
    s += "<rect x='130' y='200' width='540' height='64' rx='32' fill='" + shade(c, -0.18) + "'/>";
    s += "<rect x='168' y='286' width='290' height='180' rx='34' fill='#2b2b33'/>";
    for (let i = 0; i < 11; i++) {
        s += "<path d='M" + (186 + i * 25) + " 296 V456' stroke='#7d7d88' stroke-width='3'/>";
    }
    for (let j = 0; j < 7; j++) {
        s += "<path d='M178 " + (310 + j * 24) + " H448' stroke='#7d7d88' stroke-width='3'/>";
    }
    s += "<rect x='168' y='286' width='290' height='180' rx='34' fill='none' stroke='" + shade(c, -0.3) + "' stroke-width='10'/>";
    s += "<rect x='490' y='320' width='150' height='140' rx='26' fill='" + shade(c, -0.1) + "'/>";
    s += "<rect x='490' y='320' width='150' height='28' rx='14' fill='" + shade(c, -0.3) + "'/>";
    s += "<g fill='#fff' opacity='.85'><ellipse cx='565' cy='418' rx='20' ry='16'/><circle cx='538' cy='392' r='8'/><circle cx='554' cy='380' r='8'/><circle cx='576' cy='380' r='8'/><circle cx='592' cy='392' r='8'/></g>";
    s += "<path d='M130 264 H670' stroke='#fff' stroke-width='5' stroke-dasharray='12 9' opacity='.7'/>";
    s += "<rect x='386' y='258' width='28' height='16' rx='8' fill='#b0bec5'/>";
    s += "<path d='M150 230 Q400 214 650 230' stroke='#fff' stroke-width='9' opacity='.2' fill='none' stroke-linecap='round'/>";
    return stage(o.bg || "#f6eef8", s);
};

art.bottle = function(o) {
    const c = o.c;
    let s = "";
    s += "<rect x='300' y='98' width='120' height='64' rx='16' fill='" + shade(c, -0.3) + "'/>";
    s += "<rect x='284' y='156' width='152' height='24' rx='8' fill='#cfd8dc'/>";
    s += "<path d='M290 190 Q290 176 304 176 H416 Q430 176 430 190 V502 Q430 522 410 522 H310 Q290 522 290 502Z' fill='" + c + "'/>";
    s += "<rect x='304' y='196' width='18' height='296' rx='9' fill='#fff' opacity='.28'/>";
    s += "<rect x='318' y='300' width='94' height='150' rx='16' fill='#fff' opacity='.95'/>";
    s += "<text x='365' y='334' font-family='Arial, sans-serif' font-size='15' font-weight='bold' text-anchor='middle' fill='" + c + "'>PatiVera</text>";
    s += "<path d='M338 378 q10 -22 20 0 q10 22 20 0' stroke='" + c + "' stroke-width='6' fill='none' stroke-linecap='round'/>";
    s += "<text x='365' y='424' font-family='Arial, sans-serif' font-size='14' fill='#607d8b' text-anchor='middle'>Seyahat Suluk</text>";
    s += "<path d='M430 250 Q470 232 500 262 L618 358 Q640 376 622 396 Q600 412 576 394 L452 300Z' fill='" + shade(c, -0.1) + "'/>";
    s += "<path d='M468 270 L598 376' stroke='#fff' stroke-width='8' opacity='.35' stroke-linecap='round'/>";
    s += "<ellipse cx='540' cy='346' rx='72' ry='24' transform='rotate(38 540 346)' fill='#e1f5fe'/>";
    s += "<circle cx='520' cy='335' r='5' fill='#fff' opacity='.7'/>";
    return stage(o.bg || "#e9f3f8", s);
};



// ==========================================
// 6 KATEGORİ - 60 ÜRÜN
// ==========================================

const productCatalog = [
    {
        category: "Tasma",
        categoryImage: img("1600352712371-15fd49ca42b5"),   // mavi tasmalı köpek
        items: [
            ["Deri Klasik Köpek Tasması", 349, "1667716705760-233650f8f3fe"],  // kırmızı tasmalı köpek
            ["Pembe Ayarlanabilir Tasma", 229, "1566468161901-650897e9d99d?"],
            ["Reflektörlü Gece Tasması", 279, "1627581480785-eb0b104c10e8?"],
            ["Desenli Kedi Tasması", 149, "1573962579483-07368a1916cd?"],
            ["Premium Deri Tasma", 499, "1673970091575-635add70d50b"],         // deri bileklik/tasma
            ["Renkli Naylon Tasma", 189, "1773086727839-8d9180b510fc"],        // kırmızı tasmalı tüylü köpek
            ["Zilli Kedi Tasması", 119, "1746770871122-dbe135b4972a?"],
            ["Geniş Konforlu Köpek Tasması", 319, "1621101164063-ba88826cb918"], // büyük ırk köpek
            ["İsimli Özel Tasma", 399, "1682969651476-6fb48aba8b03"],       // isimli tasma
            ["Su Geçirmez Spor Tasma", 289,"1625203860757-22ac98da2b86?"]
        ]
    },
    {
        category: "Mama",
        categoryImage: img("1764576504536-dbdfa4cb1d9a"),   // mama kabında mama yiyen kedi
        items: [
            ["Premium Yetişkin Kedi Maması", 549, "1734655154254-69d1d67f6a4e?"],
            ["Somonlu Kedi Maması", 629, "1724331524660-35c3653f5aca?"],
            ["Tavuklu Kuru Kedi Maması", 479, "1658418205277-6baf0f57b191?"],
            ["Yavru Kedi Maması", 399, "1714916509874-4da1d7a367e6?"],
            ["Tahılsız Kedi Maması", 699,"1676193866128-03a926df76ef?"],
            ["Kuzu Etli Köpek Maması", 649, "1601758228006-964e41e5e8eb?"],
            ["Yavru Köpek Maması", 529, "1565674244283-993fb27a215f?"],
            ["Küçük Irk Köpek Maması", 579,"1655210913315-e8147faf7600?"],
          
        ]
    },
    {
        category: "Oyuncak",
        categoryImage: img("1591946614720-90a587da4a36"),   // peluş oyuncaklı köpek
        items: [
            ["Renkli Tüylü Kedi Oltası", 129, "1638826595775-e2eae86cda8e"],   // oyuncağa bakan kedi
            ["Peluş Fare Oyuncağı", 99, "1579272602151-d8db35b9468e?"],
            ["Sesli Köpek Topu", 179, "1524698604136-5a02fb1f7ec9"],       // çimde oynayan köpek
            ["Dayanıklı Çiğneme Oyuncağı", 249, "1535294435445-d7249524ef2e"], // Kong kemik
            ["Tünel Kedi Oyuncağı", 329, "1740965682760-02104293db72?"],
            ["Peluş Köpek Oyuncağı", 199, "1618397360709-9dd900837411"],   // peluş ayı üstünde köpek
            ["İpli Çekiştirme Oyuncağı", 139, "1627323721367-94128c3fa0f7"], // peluş ısıran yavru köpek
            ["Akıllı Hareketli Kedi Topu", 299, "1668883011396-24786aa075e3"] // yatakta oynayan kedi
        ]
    },
    {
        category: "Yatak",
        categoryImage: img("1581888227599-779811939961"),   // gri köpek yatağında yatan köpek
        items: [
            ["Yumuşak Yuvarlak Kedi Yatağı", 599, "1740965683364-51ea54d09e0d?"],
            ["Lüks Peluş Köpek Yatağı", 899,"1699309366611-c4cf7748dbec?"],
            ["Gri Minder Yatak", 449, "1733248546318-3e5e14d1b753?"],
            ["Kapitone Evcil Hayvan Yatağı", 749, "1492748046438-4b6d9ebe0c11?"],
            ["Kedi Mağara Yatağı", 699, "1603649222500-d801d0b47a62?"],
            ["Ortopedik Köpek Yatağı", 1199, "1779247751222-34671afa1be5?"],
            ["Mini Kedi Minderi", 349, "1663213100285-5762b404082f?"],
            ["Büyük Irk Köpek Yatağı", 1399, "1581888227599-779811939961?"],
            ["Desenli Pamuklu Yatak", 529, "1721368532369-0e44703af8c8?"],
            
        ]
    },
    {
        category: "Bakım",
        categoryImage: img("1528846104175-4fd300ee59da"),   // köpeği tarayan kişi
        items: [
            ["Evcil Hayvan Tarama Fırçası", 189, "1528846104175-4fd300ee59da"], // köpek tarama
            ["Köpek Şampuanı", 249, "1669281392832-9181a2b484af?"],
            ["Pati Temizleme Köpüğü", 179, "1771481103879-dd0e658fd7be?"],
            ["Tüy Açıcı Bakım Spreyi", 219, "1556229174-5e42a09e45af?"],
            ["Diş Temizleme Seti", 299, "1563635707334-5ce91b375ea6?"],
            ["Silikon Masaj Fırçası", 139, "1669281392847-fd8ba5a1f423?"],
            ["Pet Temizlik Havlusu", 199, "1592887302112-b87aca16ad2c?"],
           
        ]
    },
    {
        category: "Aksesuar",
        categoryImage: img("1764412009663-320b52cd39de"),   // pembe kapta kedi
        items: [
            ["Şık Seramik Mama Kabı", 249, "1591946559594-8c6d3b7391eb"],   // seramik mama kabı ve köpek
            ["Ahşap Standlı Mama Kabı", 399, "1600322353605-90d630a44563?"],
            ["Pembe Kedi Mama Kabı", 189,"1734654901149-02a9a5f7993b?"],
            ["Paslanmaz Çelik Mama Kabı", 299, "1767023024653-3d6f74909ccf"], // metal kaptan yiyen köpek
            ["Taşınabilir Mama Kabı", 179, "1660343001346-db839faf7bc7?"],
            ["Desenli Kedi Taşıma Çantası", 799, "1527150602-a98f7a6f2746?"],
            ["Desenli Köpek Taşıma Çantası", 799, "1542617711-b5f5abf63090?"],
            ["Modern Mama ve Su Seti", 459, "1677973591478-41b5b97d7738?"]   // kedi desenli kap
        ]
    }
];


// ==========================================
// KATEGORİ AÇIKLAMALARI
// ==========================================

const categoryDescriptions = {
    "Tasma": "Güvenli ve keyifli yürüyüşler için tasarlanmış deri, renkli, ayarlanabilir ve özel tasarımlı tasma çeşitleri.",
    "Mama": "Kedi ve köpek dostlarımızın günlük beslenmesi için özenle seçilmiş mama çeşitleri.",
    "Oyuncak": "Patili dostlarımızın oyun saatlerini daha eğlenceli hâle getiren oyuncaklar.",
    "Yatak": "Dinlenme saatlerinde konfor sağlayan yumuşak, rahat ve kullanışlı yataklar.",
    "Bakım": "Tüy, pati, diş ve genel temizlik için bakım ürünleri.",
    "Aksesuar": "Mama kapları, su kapları, taşıma çantaları ve günlük yaşam aksesuarları."
};


// ==========================================
// ÜRÜN LİSTESİNİ OLUŞTUR
// Her ürün kendi görselini alır
// ==========================================

let nextProductId = 1;
const products = [];

productCatalog.forEach(function(categoryData) {
    categoryData.items.forEach(function(item) {
        products.push({
            id: nextProductId++,
            name: item[0],
            category: categoryData.category,
            price: item[1],
            description: categoryDescriptions[categoryData.category],
            image: img(item[2])
        });
    });
});


// ==========================================
// FAVORİ VE SEPET KAYITLARI
// ==========================================

let favorites = JSON.parse(localStorage.getItem("patiVeraFavorites")) || [];
let cart = JSON.parse(localStorage.getItem("patiVeraCart")) || [];


// ==========================================
// SAYFA ALANLARI
// ==========================================

const categoryView = document.getElementById("categoryView");
const categoryContainer = document.getElementById("categoryContainer");

const categoryDetailView = document.getElementById("categoryDetailView");
const selectedCategoryImage = document.getElementById("selectedCategoryImage");
const selectedCategoryTitle = document.getElementById("selectedCategoryTitle");
const selectedCategoryDescription = document.getElementById("selectedCategoryDescription");
const showCategoryProducts = document.getElementById("showCategoryProducts");

const productView = document.getElementById("productView");
const productListTitle = document.getElementById("productListTitle");
const productContainer = document.getElementById("productContainer");

const backToCategories = document.getElementById("backToCategories");
const backToCategoryDetail = document.getElementById("backToCategoryDetail");
const searchInput = document.getElementById("searchInput");

let selectedCategory = null;


// ==========================================
// GÖRSEL HATA KONTROLÜ
// ==========================================

const categoryFallbacks = {
    "Tasma": function() { return art.collar({c:"#8d6e63", c2:"#d7ccc8", pat:"stitch", tag:true}); },
    "Mama": function() { return art.pouch({c:"#1e88e5", icon:"cat", pic:"kibble", l1:"Kuru Mama", l2:"Kedi ve Köpek"}); },
    "Oyuncak": function() { return art.bell({c:"#ec407a", c2:"#ffd54f"}); },
    "Yatak": function() { return art.bed({type:"donut", c:"#f8bbd0", pat:"plush"}); },
    "Bakım": function() { return art.comb({}); },
    "Aksesuar": function() { return art.doublebowl({}); }
};

// Bir fotoğraf internetten açılmazsa, logo yerine kategoriye uygun ürün çizimi gösterilir
function setImageFallback(img, category) {
    img.onerror = function() {
        this.onerror = null;
        const make = categoryFallbacks[category];
        this.src = make ? make() : fallbackImage;
    };
}


// ==========================================
// KATEGORİLERİ GÖSTER
// ==========================================

function displayCategories() {
    if (!categoryContainer) return;

    categoryContainer.innerHTML = "";

    productCatalog.forEach(function(categoryData) {
        const card = document.createElement("div");
        card.className = "category-card";

        const img = document.createElement("img");
        img.src = categoryData.categoryImage;
        img.alt = categoryData.category;
        img.loading = "lazy";
        setImageFallback(img, categoryData.category);

        const title = document.createElement("h3");
        title.textContent = categoryData.category;

        card.appendChild(img);
        card.appendChild(title);

        card.addEventListener("click", function() {
            openCategory(categoryData.category);
        });

        categoryContainer.appendChild(card);
    });
}


// ==========================================
// KATEGORİ DETAYI
// ==========================================

function openCategory(categoryName) {
    const data = productCatalog.find(item => item.category === categoryName);
    if (!data) return;

    selectedCategory = categoryName;

    if (categoryView) categoryView.hidden = true;
    if (categoryDetailView) categoryDetailView.hidden = false;
    if (productView) productView.hidden = true;

    if (selectedCategoryImage) {
        selectedCategoryImage.src = data.categoryImage;
        selectedCategoryImage.alt = categoryName;
        setImageFallback(selectedCategoryImage, categoryName);
    }

    if (selectedCategoryTitle) selectedCategoryTitle.textContent = categoryName;
    if (selectedCategoryDescription) {
        selectedCategoryDescription.textContent = categoryDescriptions[categoryName];
    }

    if (searchInput) searchInput.value = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
}


// ==========================================
// KATEGORİ ÜRÜNLERİ
// ==========================================

if (showCategoryProducts) {
    showCategoryProducts.addEventListener("click", function() {
        if (!selectedCategory) return;

        categoryDetailView.hidden = true;
        productView.hidden = false;

        productListTitle.textContent = selectedCategory + " Ürünleri";
        searchInput.value = "";

        filterProducts();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


// ==========================================
// GERİ DÖN BUTONLARI
// ==========================================

if (backToCategories) {
    backToCategories.addEventListener("click", function() {
        selectedCategory = null;
        categoryDetailView.hidden = true;
        productView.hidden = true;
        categoryView.hidden = false;
        if (searchInput) searchInput.value = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

if (backToCategoryDetail) {
    backToCategoryDetail.addEventListener("click", function() {
        productView.hidden = true;
        categoryDetailView.hidden = false;
        if (searchInput) searchInput.value = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


// ==========================================
// ÜRÜN DETAY PENCERESİ
// ==========================================

let activeProductId = null;

const productModal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalCategory = document.getElementById("modalCategory");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const modalCartButton = document.getElementById("modalCartButton");
const modalFavoriteButton = document.getElementById("modalFavoriteButton");

function openProductModal(productId) {
    const product = products.find(item => item.id === Number(productId));
    if (!product || !productModal) return;

    activeProductId = product.id;

    modalImage.src = product.image;
    modalImage.alt = product.name;
    setImageFallback(modalImage, product.category);

    modalName.textContent = product.name;
    modalCategory.textContent = product.category;
    modalPrice.textContent = product.price + " TL";
    modalDescription.textContent = product.description;

    updateModalFavoriteButton();

    productModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeProductModal() {
    if (productModal) productModal.style.display = "none";
    document.body.style.overflow = "";
    activeProductId = null;
}

function updateModalFavoriteButton() {
    if (!modalFavoriteButton || activeProductId === null) return;

    modalFavoriteButton.textContent = favorites.includes(activeProductId)
        ? "♥ Favorilerimden Çıkar"
        : "♡ Favorilere Ekle";
}

if (modalFavoriteButton) {
    modalFavoriteButton.addEventListener("click", function() {
        if (activeProductId !== null) {
            toggleFavorite(activeProductId);
            updateModalFavoriteButton();
        }
    });
}

if (modalCartButton) {
    modalCartButton.addEventListener("click", function() {
        if (activeProductId !== null) {
            addToCart(activeProductId);
            closeProductModal();
        }
    });
}

if (productModal) {
    productModal.addEventListener("click", function(event) {
        if (event.target === productModal) closeProductModal();
    });
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && productModal &&
        productModal.style.display === "flex") {
        closeProductModal();
    }
});


// ==========================================
// ÜRÜNLERİ GÖSTER
// ==========================================

function displayProducts(productList) {
    if (!productContainer) return;

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML =
            "<p class='no-products'>Aradığınız ürün bulunamadı.</p>";
        return;
    }

    productList.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";
        img.style.cursor = "pointer";
        setImageFallback(img, product.category);

        img.addEventListener("click", function() {
            openProductModal(product.id);
        });

        const title = document.createElement("h3");
        title.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price + " TL";

        const detailButton = document.createElement("button");
        detailButton.type = "button";
        detailButton.textContent = "Ürün Detaylarını Gör";
        detailButton.addEventListener("click", function() {
            openProductModal(product.id);
        });

        card.append(img, title, category, price, detailButton);
        productContainer.appendChild(card);
    });
}


// ==========================================
// FAVORİLERİ GÖSTER
// ==========================================

function displayFavorites() {
    const container = document.getElementById("favoriteContainer");
    if (!container) return;

    container.innerHTML = "";

    const favoriteProducts = products.filter(function(product) {
        return favorites.includes(product.id);
    });

    if (favoriteProducts.length === 0) {
        container.textContent = "Henüz favori ürününüz yok.";
        return;
    }

    favoriteProducts.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";
        setImageFallback(img, product.category);

        img.addEventListener("click", function() {
            openProductModal(product.id);
        });

        const title = document.createElement("h3");
        title.textContent = product.name;

        const category = document.createElement("p");
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price + " TL";

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Ürün Detaylarını Gör";
        button.addEventListener("click", function() {
            openProductModal(product.id);
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "♥ Favorilerden Çıkar";
        removeButton.addEventListener("click", function() {
            toggleFavorite(product.id);
        });

        card.append(img, title, category, price, button, removeButton);
        container.appendChild(card);
    });
}


// ==========================================
// FAVORİ EKLE / ÇIKAR
// ==========================================

function toggleFavorite(productId) {
    productId = Number(productId);

    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
    } else {
        favorites.push(productId);
    }

    localStorage.setItem("patiVeraFavorites", JSON.stringify(favorites));
    displayFavorites();
}


// ==========================================
// SEPETE EKLE
// ==========================================

function addToCart(productId) {
    const product = products.find(item => item.id === Number(productId));
    if (!product) return;

    cart.push(product);
    updateCart();

    alert(product.name + " sepete eklendi!");
}


// ==========================================
// SEPETİ GÜNCELLE
// ==========================================

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const cartCount = document.getElementById("cartCount");

    localStorage.setItem("patiVeraCart", JSON.stringify(cart));

    if (cartCount) cartCount.textContent = cart.length;
    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(product, index) {
        total += Number(product.price);

        const item = document.createElement("div");
        item.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = product.name + " - " + product.price + " TL";

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Kaldır";
        button.addEventListener("click", function() {
            removeFromCart(index);
        });

        item.append(name, button);
        cartItems.appendChild(item);
    });

    if (cart.length === 0) {
        cartItems.textContent = "Sepetiniz henüz boş.";
    }

    cartTotal.textContent = total;
}


// ==========================================
// SEPETTEN ÇIKAR
// ==========================================

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}


// ==========================================
// ÜRÜN ARAMA
// ==========================================

function filterProducts() {
    if (!selectedCategory || !searchInput) return;

    const searchText = searchInput.value.toLocaleLowerCase("tr-TR");

    const filteredProducts = products.filter(function(product) {
        return product.category === selectedCategory &&
            product.name.toLocaleLowerCase("tr-TR").includes(searchText);
    });

    displayProducts(filteredProducts);
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}


// ==========================================
// SAYFA İLK AÇILIŞI
// ==========================================

displayCategories();
displayFavorites();
updateCart();