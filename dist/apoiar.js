/*! DanielPro Apoiar v3.0 | PT + EN | Shared support panel */
(function () {
  'use strict';
  if (window.__dpApoiar) return; window.__dpApoiar = 1;

  var script = document.currentScript || {};
  var ds = script.dataset || {};
  var CFG = {
    variant: ds.variant === 'paid' ? 'paid' : 'free',
    accent: /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(ds.accent) ? ds.accent : '#e11d48',
    page: 'https://danielpro.dev/apoiar/',
    name: 'Daniel Marcos Domingos Manganhe',
    paypalEmail: 'danielmarcos173@gmail.com',
    paypal: 'https://www.paypal.com/myaccount/transfer/homepage/pay',
    kofi: 'https://ko-fi.com/danielpro',
    patreon: 'https://www.patreon.com/cw/DanielMarcos958',
    gumroad: 'https://danielprodev.gumroad.com/',
    liberapay: 'https://liberapay.com/danielmarcos'
  };
  var QR = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 25" class="qr" role="img" aria-label="QR M-Pesa"><path fill="#fff" d="M0 0h25v25h-25z"/><path class="qrline" stroke="#111" d="M2 2.5h7m2 0h4m1 0h7m-21 1h1m5 0h1m4 0h1m2 0h1m5 0h1m-21 1h1m1 0h3m1 0h1m1 0h2m2 0h1m1 0h1m1 0h3m1 0h1m-21 1h1m1 0h3m1 0h1m4 0h1m2 0h1m1 0h3m1 0h1m-21 1h1m1 0h3m1 0h1m1 0h2m4 0h1m1 0h3m1 0h1m-21 1h1m5 0h1m1 0h1m2 0h2m1 0h1m5 0h1m-21 1h7m1 0h1m1 0h1m1 0h1m1 0h7m-12 1h2m-10 1h1m2 0h1m1 0h1m1 0h1m2 0h3m1 0h2m1 0h1m-16 1h1m4 0h2m2 0h2m2 0h1m1 0h2m-19 1h11m3 0h2m3 0h1m-21 1h1m2 0h2m2 0h3m1 0h2m2 0h2m1 0h1m-19 1h5m1 0h4m1 0h1m1 0h1m1 0h1m1 0h4m-13 1h2m1 0h1m1 0h3m2 0h1m-19 1h7m2 0h1m3 0h8m-21 1h1m5 0h1m4 0h1m4 0h1m3 0h1m-21 1h1m1 0h3m1 0h1m1 0h4m1 0h2m2 0h2m1 0h1m-21 1h1m1 0h3m1 0h1m5 0h5m2 0h2m-21 1h1m1 0h3m1 0h1m2 0h2m1 0h1m2 0h2m1 0h1m-19 1h1m5 0h1m1 0h1m1 0h3m4 0h1m2 0h1m-21 1h7m2 0h1m1 0h1m1 0h3m2 0h3"/></svg>';

  var TX = {en: {
    btn: 'Support', title: 'Support the project', sub: 'Help me keep these projects free.',
    paid: 'Help me keep improving this project.', note: 'A voluntary contribution does not replace a subscription.',
    country: 'Mozambique', view: 'Show QR', scan: 'Scan this code with the M-Pesa app.',
    back: 'Back', close: 'Close', other: 'Other options', more: 'Support page',
    copy: 'Copy email', copied: 'Copied!', manual: 'Select and copy the email address below.',
    open: 'Open', kofi: 'One-time support', patreon: 'Monthly or one-time',
    liberapay: 'Recurring support', gumroad: 'Digital products'
  }, pt: {
    btn: 'Apoiar', title: 'Apoiar o projecto', sub: 'Ajuda-me a manter estes projectos gratuitos.',
    paid: 'Ajuda-me a continuar a melhorar este projecto.', note: 'O apoio é voluntário e não substitui a subscrição de um plano.',
    country: 'Moçambique', view: 'Ver QR', scan: 'Lê este código com a aplicação M-Pesa.',
    back: 'Voltar', close: 'Fechar', other: 'Outras opções', more: 'Página de apoio',
    copy: 'Copiar e-mail', copied: 'Copiado!', manual: 'Selecciona e copia o endereço abaixo.',
    open: 'Abrir', kofi: 'Apoio pontual', patreon: 'Mensal ou único',
    liberapay: 'Apoio recorrente', gumroad: 'Produtos digitais'
  }};
  var T = TX.pt;
  function lang() { T = /^en/i.test(document.documentElement.lang || '') ? TX.en : TX.pt; return T; }
  lang();


  var HEART = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" fill="currentColor"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.2 4.5 5.9 4.1 8 3.9 9.8 5 12 7.4 14.2 5 16 3.9 18.1 4.1c3.7.4 5.5 4.3 3.9 7.6C19.5 16.4 12 21 12 21z"/></svg>';

  /* Log\u00f3tipos oficiais das marcas (embutidos, sem hotlink): M-Pesa (Vodacom), Ko-fi, PayPal, Patreon, Gumroad, Liberapay. */
  var LOGOS = {
    mpesa: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#e60000"/><g transform="translate(8 8) scale(.08)"><path transform="translate(107 0)" fill="#fff" d="M0 0 C1 0 2 0 2 0 C3 0 4 -0 5 -0 C7 -0 10 -0 12 -0 C14 -0 16 -0 18 0 C23 0 28 0 34 0 C37 0 40 0 43 0 C54 0 66 0 77 0 C87 0 98 0 108 0 C117 0 126 0 135 0 C140 0 145 0 151 0 C156 0 161 0 166 0 C168 0 170 0 171 0 C174 0 176 0 179 0 C180 0 180 0 181 0 C185 0 187 0 190 3 C190 4 191 4 192 5 C192 6 193 7 194 8 C199 14 201 21 201 30 C201 30 201 31 201 32 C201 34 201 36 201 38 C201 40 201 41 201 43 C201 47 201 51 201 55 C201 59 201 63 201 67 C201 74 201 82 201 90 C191 88 184 84 175 79 C175 62 175 44 175 26 C120 26 64 26 8 26 C8 70 8 114 9 159 C17 150 17 150 20 145 C24 147 26 150 28 154 C37 167 48 177 62 183 C68 182 72 178 76 174 C77 174 78 173 78 172 C80 170 82 169 83 167 C85 166 87 165 88 163 C90 162 92 160 94 158 C97 154 100 151 102 148 C121 128 135 104 147 79 C151 81 155 82 160 85 C160 85 161 85 162 86 C164 87 166 88 168 89 C170 90 172 91 175 92 C176 93 178 93 179 94 C186 97 192 100 198 103 C207 108 216 112 225 116 C225 116 225 116 227 117 C233 120 239 123 246 126 C272 139 272 139 284 144 C278 160 261 174 249 184 C248 185 247 186 246 186 C191 233 110 238 42 234 C31 233 20 232 9 231 C8 259 8 287 8 316 C63 316 118 316 175 316 C175 290 175 263 175 235 C181 233 187 230 193 228 C194 228 195 228 196 227 C197 227 199 226 201 225 C201 245 201 264 201 284 C201 293 201 302 201 312 C201 320 201 327 201 335 C201 340 201 344 201 348 C201 352 201 356 201 360 C201 361 201 363 201 364 C201 376 200 385 193 394 C192 395 192 395 191 397 C189 399 189 399 187 400 C184 400 182 400 179 400 C178 400 178 400 177 400 C174 400 172 400 169 400 C167 400 165 400 163 401 C146 401 129 401 112 401 C99 401 86 401 74 401 C65 401 56 401 47 401 C42 401 36 401 31 401 C26 401 21 401 16 401 C14 401 12 401 10 401 C-4 402 -4 402 -8 398 C-10 396 -11 395 -12 392 C-13 391 -13 390 -14 390 C-14 389 -15 388 -15 387 C-16 386 -16 385 -16 385 C-18 380 -18 377 -18 372 C-18 371 -18 370 -18 368 C-18 367 -18 365 -18 364 C-18 362 -18 361 -18 360 C-18 356 -18 351 -19 347 C-19 343 -19 339 -19 335 C-19 327 -19 319 -19 311 C-19 302 -19 292 -19 283 C-19 265 -19 246 -19 227 C-20 227 -20 227 -22 227 C-60 220 -60 220 -78 215 C-80 215 -81 214 -83 214 C-87 213 -90 212 -94 211 C-94 211 -94 211 -94 210 C-94 210 -93 210 -92 210 C-67 210 -46 204 -25 190 C-24 190 -23 189 -22 189 C-20 187 -19 185 -19 182 C-18 178 -18 174 -19 170 C-18 168 -18 167 -18 165 C-18 162 -18 158 -19 155 C-19 150 -19 144 -19 139 C-19 128 -19 118 -19 107 C-19 94 -19 80 -19 67 C-19 62 -19 56 -19 51 C-19 48 -19 44 -19 41 C-19 39 -19 38 -19 36 C-19 25 -18 15 -11 6 C-10 6 -10 5 -9 4 C-6 1 -5 0 0 0 Z M74 341 C73 346 73 350 73 354 C73 357 73 359 73 361 C73 362 73 364 73 365 C73 366 73 368 73 369 C74 372 74 372 75 374 C78 376 80 376 84 376 C84 376 84 376 86 376 C87 376 88 376 90 376 C92 376 94 376 96 376 C97 376 99 376 100 376 C101 376 102 376 104 376 C107 375 107 375 109 374 C110 371 110 369 110 365 C110 365 110 364 110 363 C110 362 110 360 110 359 C110 357 110 354 110 352 C110 342 110 342 108 339 C105 339 105 339 101 339 C100 339 100 339 98 339 C97 339 96 339 94 339 C92 339 90 339 87 339 C86 339 84 339 83 339 C82 339 80 339 79 339 C76 339 76 339 74 341 Z M32 348 C32 350 32 351 32 352 C32 353 32 354 32 355 C32 356 32 356 32 357 C32 358 32 359 32 360 C32 361 32 362 32 362 C32 363 32 364 32 364 C32 366 32 366 33 367 C36 367 38 367 41 367 C42 367 43 367 44 367 C50 367 50 367 51 366 C51 365 51 364 51 362 C51 362 51 361 51 360 C51 359 51 359 51 357 C51 356 51 356 51 355 C51 354 51 354 51 352 C51 352 51 351 51 350 C51 348 51 348 50 347 C47 347 44 347 41 347 C40 347 40 347 39 347 C33 347 33 347 32 348 Z M133 349 C133 352 132 355 133 357 C133 358 133 359 133 360 C133 365 133 365 134 367 C137 367 140 367 143 367 C144 367 144 367 145 367 C146 367 147 367 148 367 C148 367 149 367 150 367 C152 367 152 367 153 366 C153 365 153 364 153 362 C153 362 153 361 153 360 C153 359 153 359 153 357 C153 356 153 356 153 355 C153 354 153 354 153 352 C153 352 153 351 153 350 C153 348 153 348 152 347 C149 347 146 347 143 347 C143 347 143 347 141 347 C135 347 135 347 133 349 Z "/></g></svg>',
    kofi: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#fff"/><svg x="8" y="8" width="32" height="32" viewBox="0 0 24 24"><path fill="#202020" d="M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208M11.351 4.662c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26M17.898 6.949c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026"/><path fill="#ff5e5b" d="M7.507 7.131c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298"/></svg></svg>',
    paypal: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#fff"/><svg x="10" y="8" width="28" height="32" viewBox="0 0 154.728 190.5"><g transform="translate(898.192 276.071)"><path d="M-837.663-237.968a5.49 5.49 0 0 0-5.423 4.633l-9.013 57.15-8.281 52.514-.005.044.01-.044 8.281-52.514c.421-2.669 2.719-4.633 5.42-4.633h26.404c26.573 0 49.127-19.387 53.246-45.658.314-1.996.482-3.973.52-5.924v-.003h-.003c-6.753-3.543-14.683-5.565-23.372-5.565z" fill="#001c64"/><path d="M-766.506-232.402c-.037 1.951-.207 3.93-.52 5.926-4.119 26.271-26.673 45.658-53.246 45.658h-26.404c-2.701 0-4.999 1.964-5.42 4.633l-8.281 52.514-5.197 32.947a4.46 4.46 0 0 0 4.405 5.153h28.66a5.49 5.49 0 0 0 5.423-4.633l7.55-47.881c.423-2.669 2.722-4.636 5.423-4.636h16.876c26.573 0 49.124-19.386 53.243-45.655 2.924-18.649-6.46-35.614-22.511-44.026z" fill="#0070e0"/><path d="M-870.225-276.071a5.49 5.49 0 0 0-5.423 4.636l-22.489 142.608a4.46 4.46 0 0 0 4.405 5.156h33.351l8.281-52.514 9.013-57.15a5.49 5.49 0 0 1 5.423-4.633h47.782c8.691 0 16.621 2.025 23.375 5.563.46-23.917-19.275-43.666-46.412-43.666z" fill="#003087"/></g></svg></svg>',
    patreon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#000"/><svg x="11" y="11" width="26" height="26" viewBox="0 0 1080 1080"><path fill="#fff" d="M1033.05,324.45c-0.19-137.9-107.59-250.92-233.6-291.7c-156.48-50.64-362.86-43.3-512.28,27.2 C106.07,145.41,49.18,332.61,47.06,519.31c-1.74,153.5,13.58,557.79,241.62,560.67c169.44,2.15,194.67-216.18,273.07-321.33 c55.78-74.81,127.6-95.94,216.01-117.82C929.71,603.22,1033.27,483.3,1033.05,324.45z"/></svg></svg>',
    gumroad: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="11" fill="#ff90e8"/><svg x="9" y="9" width="30" height="30" viewBox="0 0 24 24"><path fill="#000" d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0Zm-.007 5.12c4.48 0 5.995 3.025 6.064 4.744h-3.239c-.069-.962-.897-2.406-2.896-2.406-2.136 0-3.514 1.857-3.514 4.126 0 2.27 1.378 4.125 3.514 4.125 1.93 0 2.758-1.512 3.103-3.025h-3.103v-1.238h6.509v6.327h-2.855v-3.989c-.207 1.444-1.102 4.264-4.617 4.264-3.516 0-5.584-2.82-5.584-6.326 0-3.645 2.276-6.602 6.618-6.602z"/></svg></svg>',
    liberapay: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" aria-hidden="true"><g transform="matrix(.83012 0 0 .83012-135.4-247.7)"><path d="m259.55 385.57c0 5.145-4.169 9.318-9.318 9.318h-77.74c-5.144 0-9.318-4.174-9.318-9.318v-77.74c0-5.145 4.174-9.318 9.318-9.318h77.74c5.149 0 9.318 4.173 9.318 9.318v77.74" fill="#f6c915"/><g fill="#fff"><path d="m202.45 366.03c-3.104 0-5.541-.405-7.311-1.213-1.77-.809-3.039-1.912-3.803-3.313-.766-1.398-1.137-3-1.115-4.818.021-1.814.272-3.748.754-5.803l8.327-34.817 10.164-1.573-9.114 37.768c-.175.786-.273 1.508-.295 2.163-.023.655.098 1.235.36 1.737.262.504.71.908 1.344 1.213.633.307 1.519.504 2.656.591l-1.967 8.06"/><path d="m239.16 344.33c0 3.19-.525 6.108-1.574 8.753-1.049 2.646-2.503 4.929-4.36 6.852-1.858 1.925-4.087 3.421-6.688 4.491-2.601 1.07-5.432 1.607-8.49 1.607-1.487 0-2.973-.132-4.459-.395l-2.951 11.869h-9.704l10.884-45.37c1.748-.524 3.748-.994 5.999-1.41 2.252-.415 4.689-.622 7.312-.622 2.448 0 4.558.371 6.327 1.114 1.771.743 3.224 1.76 4.361 3.049 1.136 1.29 1.977 2.798 2.523 4.524.546 1.726.82 3.574.82 5.542m-23.802 13.442c.743.175 1.661.262 2.754.262 1.704 0 3.256-.316 4.655-.951 1.398-.633 2.59-1.518 3.574-2.655.982-1.136 1.747-2.501 2.294-4.098.546-1.595.819-3.354.819-5.278 0-1.879-.416-3.475-1.245-4.787-.831-1.311-2.273-1.967-4.327-1.967-1.4 0-2.711.131-3.935.394l-4.589 19.08"/></g></g></svg>'
  };

  /* ---------- bot\u00e3o (light DOM, herda a fonte do site) ---------- */
  var css = document.createElement('style');
  css.textContent =
    'button.dp-apoiar-btn{display:inline-flex!important;align-items:center;gap:.4em;font:inherit;font-size:.9em;font-weight:600;line-height:1.2;' +
    'padding:.45em .95em!important;border-radius:999px!important;border:1px solid currentColor!important;background:transparent;color:inherit;cursor:pointer;' +
    'opacity:.92;transition:opacity .15s,transform .15s,background .15s;white-space:nowrap;text-decoration:none;margin:0;vertical-align:middle;box-shadow:none}' +
    'button.dp-apoiar-btn:hover{opacity:1;transform:translateY(-1px);background:rgba(127,127,127,.12)}' +
    '.dp-apoiar-btn:focus-visible{outline:2px solid ' + CFG.accent + ';outline-offset:2px}' +
    'button.dp-apoiar-btn svg{display:inline-block!important;color:' + CFG.accent + ';flex:none;width:1em;height:1em}' +
    'button.dp-apoiar-btn.dp-link{border:0!important;padding:0!important;font-size:inherit;font-weight:inherit;background:none}' +
    'button.dp-apoiar-btn.dp-link:hover{background:none;text-decoration:underline}' +
    'button.dp-apoiar-btn.dp-nav{font-size:.85em;padding:.4em .8em!important;gap:.35em}' +
    '@media (max-width:560px){button.dp-apoiar-btn.dp-nav{padding:0!important;width:34px;height:34px;justify-content:center}button.dp-apoiar-btn.dp-nav .dp-l{display:none}}' +
    'button.dp-apoiar-float{position:fixed;left:16px;bottom:16px;z-index:2147483000;background:' + CFG.accent + ';color:#fff;border-color:transparent;box-shadow:0 6px 20px rgba(0,0,0,.25)}' +
    'button.dp-apoiar-float svg{color:#fff}button.dp-apoiar-float:hover{background:' + CFG.accent + '}';
  (document.head || document.documentElement).appendChild(css);

  function makeBtn(variant) {
    lang();
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'dp-apoiar-btn' + (variant === 'link' ? ' dp-link' : variant === 'nav' ? ' dp-nav' : '');
    b.setAttribute('aria-label', T.btn);
    b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = HEART + '<span class="dp-l">' + T.btn + '</span>';
    b.addEventListener('click', function (e) { e.preventDefault(); open(b); });
    return b;
  }


  // Fonts are served beside this script, loaded on first use and scoped to the panel.
  var fontRoot = script.src && new URL(ds.flatFonts !== undefined ? './' : './apoiar-fonts/', script.src);
  var fontsRequested = false;
  function loadFonts() {
    if (fontsRequested || !fontRoot || !window.FontFace || !document.fonts) return;
    fontsRequested = true;
    [['DP Playfair Display', 'playfair-display', '400 900'], ['DP Inter', 'inter', '100 900']].forEach(function (font) {
      var url = new URL(font[1] + '.woff2', fontRoot);
      var face = new FontFace(font[0], 'url("' + url.href + '") format("woff2")', { weight: font[2], display: 'swap' });
      document.fonts.add(face);
      face.load().catch(function () { /* Keep the local fallback if offline. */ });
    });
  }

  var PANEL_CSS = `
    :host{display:block;isolation:isolate;color-scheme:dark}
    *{box-sizing:border-box}
    [hidden]{display:none!important}
    .p{
      --mint:#83e5bd;--muted:#bdd1e9;--line:#39536f;--tile:rgba(27,49,73,.5);
      --pad:24px;--space:18px;
      position:relative;container-type:inline-size;
      width:100%;max-width:570px;margin:auto;padding:0;
      background:radial-gradient(ellipse at 102% -10%,#0d4955 0%,transparent 39%),
                 linear-gradient(145deg,#07182c,#041020 80%);
      color:#f7fbff;border:1px solid #496780;border-radius:24px;
      text-align:left;font:400 15px/1.45 "DP Inter",Inter,system-ui,sans-serif;
      letter-spacing:normal;text-transform:none;overflow-wrap:anywhere;
      -webkit-font-smoothing:antialiased;color-scheme:dark
    }
    dialog.p{
      position:fixed;inset:0;width:min(570px,calc(100% - 24px));height:fit-content;
      max-height:calc(100vh - 32px);
      max-height:calc(100dvh - 24px - env(safe-area-inset-top) - env(safe-area-inset-bottom));
      overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#3d617d transparent;
      box-shadow:0 24px 84px #01091688
    }
    .p::backdrop{background:#02091cc2;backdrop-filter:blur(8px)}
    @media(prefers-reduced-motion:no-preference){
      dialog[open]{animation:appear .19s ease-out}
      @keyframes appear{from{opacity:0;transform:translateY(8px)}}
      a,button{transition:border-color .15s,background-color .15s,color .15s}
    }
    button,a{font:inherit;color:inherit;line-height:1.35;letter-spacing:normal;
      text-decoration:none;cursor:pointer;background:none;border:0;padding:0;touch-action:manipulation}
    button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--mint);outline-offset:3px}
    svg{display:block;width:100%;height:auto}
    .head,.card,.mp,.pay,.paypal,.ctrl,.meta,.foot,.back,.brand{display:flex;align-items:center}
    .head{justify-content:space-between;padding:14px var(--pad) 0;gap:8px}
    .brand,.label{font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:700;color:var(--mint)}
    .x,.back{justify-content:center;min-height:44px;background:#06182cbf;border:1px solid #52728b;border-radius:50%}
    .x{display:grid;place-items:center;width:44px;flex-shrink:0;margin-right:-4px}
    .x svg{width:19px}
    .body{padding:0 var(--pad) var(--pad)}
    .intro{display:grid;grid-template-columns:1fr 16%;align-items:center;gap:12px;margin:6px 0 var(--space)}
    h2{margin:0;font:900 clamp(29px,8.5cqi,48px)/1.1 "DP Playfair Display","Playfair Display",Georgia,serif;
       letter-spacing:-.045em;text-wrap:balance}
    h2 span,.foot{color:var(--mint)}
    p{margin:0}
    .sub,.note,.scan,small{color:var(--muted)}
    .sub{margin-top:10px;font-size:clamp(14px,3cqi,16px)}
    .note{font-size:12px;margin-top:8px}
    .card,.mp,.pay{background:var(--tile);border:1px solid var(--line);border-radius:14px;gap:12px;min-width:0;padding:15px}
    .ic{display:block;flex:none;width:42px;overflow:hidden;border-radius:11px}
    .mp{width:100%;text-align:left;padding:17px;background:linear-gradient(120deg,#07383b,#082b33);
       border-color:#378482;gap:14px}
    .mp .ic{width:54px;border-radius:14px}
    .mp strong{font-size:23px}
    .mp small{color:var(--mint);font-size:14px}
    .ctrl,.back{gap:8px;border-radius:11px;min-height:44px;justify-content:center;padding:9px 13px;font-size:14px;font-weight:600}
    .ctrl{border:1px solid #617f99;white-space:nowrap}
    .ctrl svg,.back svg,.foot svg,.card>.arrow{width:17px;flex:none}
    .primary{margin-left:auto;font-weight:700;background:var(--mint);color:#041c1c;border-color:transparent;padding-inline:18px}
    .primary svg{width:19px}
    .label{color:#b0c7e3;margin:var(--space) 0 12px;font-size:11px}
    .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    strong,small{display:block}
    strong{font-size:17px;font-weight:700;line-height:1.3}
    small{margin-top:4px;font-size:13px;line-height:1.35}
    .card{position:relative;padding:16px 23px 16px 14px}
    .card>.arrow{position:absolute;top:11px;right:10px;color:#d8eaff;width:14px}
    .pay{margin-top:10px;flex-wrap:wrap;gap:10px}
    .paypal{gap:12px;margin-right:auto}
    .meta{gap:8px;flex-wrap:wrap}
    .mail{width:100%;color:var(--muted);font-size:13px}
    .mail input{width:100%;color:white;font:inherit;font-size:16px;border:1px solid var(--line);background:#071329;padding:10px;margin-top:8px;border-radius:7px}
    .foot{justify-content:center;gap:8px;min-height:44px;margin:14px auto -10px;width:fit-content;font-weight:600}
    .foot:hover{text-decoration:underline;text-underline-offset:4px}
    .card:hover,.x:hover,.back:hover,.ctrl:hover,.mp:hover{background-color:#1a374b;border-color:var(--mint)}
    .mp:hover .primary,.primary:hover{background:#a5f7d4}
    .qr-view{text-align:center;padding-top:8px}
    .back{border:1px solid var(--line);margin:0 auto 0 0}
    .qr-view h2{margin-top:8px;font-size:34px}
    .code{width:min(288px,100%);margin:18px auto;background:white;padding:7%;border-radius:16px}
    .code svg{shape-rendering:crispEdges}
    .scan{margin-top:8px;font-size:14px}
    .p *{scroll-margin-block:14px}
    @container(max-width:500px){
      .head,.body{--pad:18px;--space:15px}
      .card{padding:13px 20px 13px 11px;gap:9px}
      .ic{width:36px}
      .pay{padding:12px}
      .ctrl{padding-inline:11px}
      .card>.arrow{right:7px;top:8px;width:12px}
      strong{font-size:16px}
      small{font-size:12px}
    }
    @container(max-width:425px){
      .head,.body{--pad:15px;--space:14px}
      .head{padding-top:9px}
      .intro{margin-top:4px;gap:8px;grid-template-columns:1fr 14%}
      .sub{margin-top:7px}
      .mp{padding:12px;gap:10px}
      .mp .ic{width:40px;border-radius:10px}
      .mp strong{font-size:19px}
      .mp small{font-size:12px}
      .grid{gap:8px}
      .card{display:grid;grid-template-columns:30px 1fr;gap:8px;padding:12px 10px;align-content:center}
      .card>.arrow{display:none}
      .card .ic{width:30px;border-radius:8px}
      .card strong{font-size:15px}
      .pay{margin-top:8px;gap:8px}
      .meta{width:100%;flex-wrap:nowrap}
      .meta>*{flex:1}
      .paypal{gap:9px}
      .paypal .ic{width:30px;border-radius:8px}
      .ctrl{gap:6px;font-size:13px}
      .foot{margin-top:9px;font-size:14px}
    }
    @container(max-width:360px){
      .head,.body{--pad:12px}
      .intro{grid-template-columns:1fr}
      .heart{display:none}
      .card{display:flex;align-items:flex-start;flex-direction:column;gap:7px}
      .card>.arrow{display:block;top:13px;right:11px}
      .mp .ic{width:34px}
      .mp{gap:8px;padding:10px}
      .ctrl{padding-inline:7px}
    }
    @container(max-width:280px){
      .grid{grid-template-columns:1fr}
      .card{flex-direction:row}
      .mp,.meta{flex-wrap:wrap}
      .primary{width:100%}
    }
    @media(max-width:600px){dialog.p{border-radius:19px}}
    @media(max-height:540px){
      .head{padding-top:8px}
      .intro{margin-top:0}
      .qr-view .code{width:min(200px,75%);padding:14px;margin:10px auto}
    }
  `;

  function icon(path, cls) {
    return '<svg aria-hidden="true" class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + path + '"/></svg>';
  }
  function heart() {
    var colors = ['#3286d1', '#28b4bf', '#38cbac', '#81edbb'];
    var pixels = [' 00   33 ', '0001 2333', '001123332', '011233221', ' 1233221 ', '  32221  ', '   211   ', '    1    '];
    var svg = '<svg class="heart" viewBox="0 0 89 79" aria-hidden="true">';
    pixels.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        if (row[x] !== ' ') svg += '<rect x="' + x*10 + '" y="' + y*10 + '" width="8.2" height="8.2" rx="1.2" fill="' + colors[row[x]] + '"/>';
      }
    });
    return svg + '</svg>';
  }
  var arrow = icon('M6 18 18 6M6 6h12v12', 'arrow');
  var copyIcon = icon('M9 9h12v12H9zM5 15H3V3h12v2');
  var qrIcon = icon('M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h4v4M15 21h1M21 15h.1');
  function logo(id) { return '<span class="ic">' + LOGOS[id] + '</span>'; }
  function link(id, cls, label) {
    return '<a class="' + cls + '" href="' + CFG[id] + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
  }
  function method(id, title) {
    return link(id, 'card', logo(id) + '<span><strong>' + title + '</strong><small>' + T[id] + '</small></span>' + arrow);
  }
  function panelHTML(modal) {
    var paid = CFG.variant === 'paid';
    var more = modal && location.hostname.replace(/^www\./, '') + location.pathname.replace(/\/$/, '') !== 'danielpro.dev/apoiar';
    return '<div class="head"><span class="brand">DanielPro</span>' +
      (modal ? '<button type="button" class="x" aria-label="' + T.close + '">' + icon('M6 6l12 12M18 6 6 18') + '</button>' : '') +
      '</div><div class="body">' +
      '<div class="options"><div class="intro"><div><h2 id="dpa-t">' + T.title + '<span>.</span></h2>' +
      '<p class="sub">' + (paid ? T.paid : T.sub) + '</p></div>' + heart() + '</div>' +
      '<button type="button" class="mp" aria-controls="dpa-code">' + logo('mpesa') +
      '<span><strong>M-Pesa</strong><small>' + T.country + '</small></span>' +
      '<span class="ctrl primary">' + qrIcon + T.view + '</span></button>' +
      '<h3 class="label">' + T.other + '</h3>' +
      '<div class="grid">' + method('kofi','Ko-fi') + method('patreon','Patreon') +
      method('liberapay','Liberapay') + method('gumroad','Gumroad') + '</div>' +
      '<div class="pay"><div class="paypal">' + logo('paypal') + '<strong>PayPal</strong></div>' +
      '<div class="meta"><button class="ctrl copy" type="button">' + copyIcon +
      '<span role="status">' + T.copy + '</span></button>' + link('paypal','ctrl',T.open + arrow) + '</div>' +
      '<label class="mail" hidden>' + T.manual + '<input type="text" readonly value="' + CFG.paypalEmail + '"></label></div>' +
      (paid ? '<p class="note">' + T.note + '</p>' : '') +
      (more ? link('page','foot',T.more + icon('M3 12h18m-7-7 7 7-7 7')) : '') +
      '</div><div id="dpa-code" class="qr-view" hidden>' +
      '<button type="button" class="back">' + icon('M21 12H3m7-7-7 7 7 7') + T.back + '</button>' +
      '<h2 id="dpa-mp">M-Pesa</h2><div class="code">' + QR + '</div>' +
      '<strong>' + CFG.name + '</strong><p class="scan">' + T.scan + '</p></div></div>';
  }

  function copyEmail(panel) {
    var mail = panel.querySelector('.mail');
    var label = panel.querySelector('.copy span');
    function manual() {
      if (!mail.isConnected) return;
      mail.hidden = false;
      var input = mail.querySelector('input');
      input.focus();
      input.select();
    }
    if (!navigator.clipboard || !navigator.clipboard.writeText) return manual();
    navigator.clipboard.writeText(CFG.paypalEmail).then(function () {
      mail.hidden = true;
      label.textContent = T.copied;
      clearTimeout(panel.copyTimer);
      panel.copyTimer = setTimeout(function () { label.textContent = T.copy; }, 2200);
    }, manual);
  }

  function showCode(panel, show) {
    panel.querySelector('.options').hidden = show;
    panel.querySelector('.qr-view').hidden = !show;
    panel.setAttribute('aria-labelledby', show ? 'dpa-mp' : 'dpa-t');
    panel.scrollTop = 0;
    panel.querySelector(show ? '.back' : '.mp').focus();
  }

  function render(panel) {
    lang();
    loadFonts();
    var modal = panel.localName === 'dialog';
    panel.className = 'p';
    panel.setAttribute('aria-labelledby', 'dpa-t');
    panel.innerHTML = panelHTML(modal);
    panel.querySelector('.mp').onclick = function () { showCode(panel, true); };
    panel.querySelector('.back').onclick = function () { showCode(panel, false); };
    panel.querySelector('.copy').onclick = function () { copyEmail(panel); };
    if (modal) panel.querySelector('.x').onclick = close;
    else panel.onkeydown = function (e) {
      if (e.key === 'Escape' && !panel.querySelector('.qr-view').hidden) {
        e.preventDefault();
        showCode(panel, false);
      }
    };
  }

  var active = null;
  function mount(host, modal) {
    var root = host.shadowRoot || host.attachShadow({mode:'open'});
    var style = document.createElement('style');
    style.textContent = PANEL_CSS;
    var panel = document.createElement(modal ? 'dialog' : 'section');
    root.replaceChildren(style, panel);
    render(panel);
    return panel;
  }
  function close() {
    if (!active) return;
    var current = active;
    active = null;
    clearTimeout(current.panel.copyTimer);
    if (current.panel.open) current.panel.close();
    current.host.remove();
    document.documentElement.style.overflow = current.overflow;
    if (current.from && current.from.isConnected && current.from.focus) current.from.focus({preventScroll:true});
  }
  function open(from) {
    if (active) return;
    var host = document.createElement('div');
    host.setAttribute('data-dp-apoiar-modal','');
    var panel = mount(host, true);
    panel.addEventListener('cancel', function (e) {
      e.preventDefault();
      if (!panel.querySelector('.qr-view').hidden) showCode(panel, false);
      else close();
    });
    panel.addEventListener('close', function () { if (active && active.panel === panel) close(); });
    var outside = false;
    function onBackdrop(e) {
      var b = panel.getBoundingClientRect();
      return e.target === panel && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom);
    }
    panel.onpointerdown = function (e) { outside = onBackdrop(e); };
    panel.onclick = function (e) { if (outside && onBackdrop(e)) close(); };
    active = {host:host, panel:panel, from:from || document.activeElement, overflow:document.documentElement.style.overflow};
    document.body.appendChild(host);
    if (!panel.showModal) {
      close();
      location.assign(CFG.page);
      return;
    }
    panel.showModal();
    document.documentElement.style.overflow = 'hidden';
  }
  function renderInline(el) {
    if (!el.shadowRoot) mount(el, false);
  }
  function refresh() {
    lang();
    document.querySelectorAll('.dp-apoiar-btn').forEach(function (button) {
      button.setAttribute('aria-label',T.btn);
      var label = button.querySelector('.dp-l');
      if (label) label.textContent = T.btn;
    });
    document.querySelectorAll('[data-apoiar-inline]').forEach(function (el) {
      if (el.shadowRoot) render(el.shadowRoot.querySelector('.p'));
    });
    if (active) {
      var panel = active.panel;
      var showing = !panel.querySelector('.qr-view').hidden;
      render(panel);
      if (showing) showCode(panel, true);
      else panel.querySelector('.x').focus();
    }
  }
  // Vite sites recreate the entire footer on language or theme changes.
  function attachFooter() {
    var credit = document.querySelector('#app footer p');
    if (!credit || credit.querySelector('[data-apoiar]')) return;
    var slot = document.createElement('span');
    slot.setAttribute('data-apoiar','link');
    credit.append(' · ', slot);
    slot.__dpa = 1;
    slot.appendChild(makeBtn('link'));
  }
  function init() {
    if (ds.footer !== undefined) {
      var app = document.getElementById('app');
      if (app && !app.__dpFooter) {
        app.__dpFooter = new MutationObserver(attachFooter);
        app.__dpFooter.observe(app, {childList:true});
      }
      attachFooter();
    }
    var slots = document.querySelectorAll('[data-apoiar]');
    for (var i = 0; i < slots.length; i++) { if (!slots[i].__dpa) { slots[i].__dpa = 1; slots[i].appendChild(makeBtn(slots[i].getAttribute('data-apoiar'))); } }
    var inl = document.querySelectorAll('[data-apoiar-inline]');
    for (var j = 0; j < inl.length; j++) { if (!inl[j].__dpa) { inl[j].__dpa = 1; renderInline(inl[j]); } }
    if (ds.float && !slots.length && !inl.length && !document.querySelector('.dp-apoiar-float')) {
      var f = makeBtn(); f.classList.add('dp-apoiar-float'); if (ds.float === 'right') { f.style.left = 'auto'; f.style.right = '16px'; }
      document.body.appendChild(f);
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-apoiar-open],a[href$="#apoiar"]');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) { e.preventDefault(); open(a); }
  });
  new MutationObserver(refresh).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  window.DPApoiar = {open:open, close:close, init:init, setVariant:function (value) {
    CFG.variant = value === 'paid' ? 'paid' : 'free';
    refresh();
  }};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if (location.hash === '#apoiar') setTimeout(open, 300);
})();
