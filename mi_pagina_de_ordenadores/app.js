<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nodo Informática · Reparación y soporte de ordenadores</title>
<meta name="description" content="Reparación de ordenadores y portátiles, recuperación de datos, redes y soporte para pymes. Presupuesto claro antes de tocar nada.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=IBM+Plex+Sans:wght@400;500&display=swap" rel="stylesheet">
<style>
:root{--teal:#0e3b3a;--paper:#eef2f1;--sig:#f2c230;--ink:#14201f;--mute:#5c706e;--line:#c9d4d2;--white:#fff}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font:400 1.0625rem/1.6 "IBM Plex Sans",system-ui,sans-serif;color:var(--ink);background:var(--paper)}
h1,h2,h3{font-family:"Bricolage Grotesque","Arial Narrow",sans-serif;line-height:1.05;letter-spacing:-.02em}
a{color:inherit}
:focus-visible{outline:3px solid var(--sig);outline-offset:3px}
.wrap{max-width:1100px;margin:0 auto;padding:0 1.25rem}
header{background:var(--teal);color:var(--paper)}
header .wrap{display:flex;justify-content:space-between;align-items:center;padding-block:1rem;gap:1rem;flex-wrap:wrap}
.logo{font:800 1.4rem "Bricolage Grotesque",sans-serif;text-decoration:none}
.logo span{color:var(--sig)}
nav{display:flex;gap:1.4rem;font-size:.95rem}
nav a{text-decoration:none;opacity:.85}
nav a:hover{opacity:1;text-decoration:underline}
.btn{display:inline-block;background:var(--sig);color:var(--ink);font:700 1rem "Bricolage Grotesque",sans-serif;padding:.8rem 1.4rem;border:0;border-radius:4px;text-decoration:none;cursor:pointer}
.btn:hover{background:#ffd54d}
.hero{background:var(--teal);color:var(--paper);padding:4rem 0 5rem}
.hero .wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:3rem;align-items:center}
.hero h1{font-size:clamp(2.6rem,6vw,4.6rem);font-weight:800}
.hero p{margin:1.4rem 0 2rem;max-width:34rem;opacity:.9}
.ticket{background:var(--paper);color:var(--ink);border-radius:6px;padding:1.5rem;position:relative;border-top:8px solid var(--sig)}
.ticket::after{content:"";position:absolute;left:0;right:0;bottom:-8px;height:8px;background:radial-gradient(circle at 8px 0,transparent 6px,var(--paper) 6.5px) 0 0/16px 8px}
.ticket h2{font-size:1.4rem;margin-bottom:.3rem}
.ticket small{color:var(--mute)}
.opts{display:grid;gap:.5rem;margin:1rem 0}
.opts button{font:500 1rem "IBM Plex Sans",sans-serif;text-align:left;padding:.7rem .9rem;background:var(--white);border:1.5px solid var(--line);border-radius:4px;cursor:pointer;color:var(--ink)}
.opts button[aria-pressed="true"]{border-color:var(--teal);background:#dcebe8;font-weight:500;box-shadow:inset 4px 0 0 var(--teal)}
.result{border-top:1.5px dashed var(--line);padding-top:1rem;min-height:5.5rem}
.result b{font:800 1.6rem "Bricolage Grotesque",sans-serif}
section{padding:4.5rem 0}
section h2{font-size:clamp(2rem,4vw,3rem);margin-bottom:2rem;max-width:30rem}
.services{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1.5px solid var(--ink)}
.services article{padding:1.6rem;border-right:1.5px solid var(--ink);border-bottom:1.5px solid var(--ink)}
.services article:nth-child(3n){border-right:0}
.services article:nth-last-child(-n+3){border-bottom:0}
.services h3{font-size:1.35rem;margin-bottom:.5rem}
.services p{color:var(--mute);font-size:.98rem}
.alt{background:var(--white)}
table{width:100%;border-collapse:collapse;font-size:1rem}
th,td{text-align:left;padding:.9rem .6rem;border-bottom:1.5px solid var(--line)}
th{font-family:"Bricolage Grotesque",sans-serif;font-size:1.05rem;border-bottom:2px solid var(--ink)}
td:last-child,th:last-child{text-align:right;white-space:nowrap;font-weight:500}
.tw{overflow-x:auto}
.steps{list-style:none;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;counter-reset:s}
.steps li{counter-increment:s;border-top:4px solid var(--teal);padding-top:1rem}
.steps li::before{content:counter(s);font:800 2.4rem "Bricolage Grotesque",sans-serif;color:var(--teal);display:block;line-height:1}
.steps h3{font-size:1.2rem;margin:.5rem 0 .3rem}
.steps p{color:var(--mute);font-size:.97rem}
.contact{background:var(--teal);color:var(--paper)}
.contact .wrap{display:grid;grid-template-columns:1fr 1fr;gap:3rem}
.contact p{margin-bottom:.6rem}
form{display:grid;gap:.9rem}
label{display:grid;gap:.3rem;font-size:.95rem}
input,textarea,select{font:inherit;padding:.7rem;border-radius:4px;border:0;background:var(--paper);color:var(--ink)}
.ok{background:var(--sig);color:var(--ink);padding:.8rem 1rem;border-radius:4px;font-weight:500}
footer{background:var(--ink);color:#9fb0ae;font-size:.9rem;padding:1.5rem 0}
@media(max-width:860px){
.hero .wrap,.contact .wrap{grid-template-columns:1fr}
.services{grid-template-columns:1fr}
.services article{border-right:0!important;border-bottom:1.5px solid var(--ink)!important}
.services article:last-child{border-bottom:0!important}
.steps{grid-template-columns:1fr 1fr}
nav{display:none}
}
@media(max-width:480px){.steps{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
<header>
<div class="wrap">
<a class="logo" href="#inicio">Nodo<span>.</span>Informática</a>
<nav aria-label="Principal">
<a href="#servicios">Servicios</a><a href="#tarifas">Tarifas</a><a href="#proceso">Cómo trabajamos</a><a href="#contacto">Contacto</a>
</nav>
<a class="btn" href="#contacto">Pedir presupuesto</a>
</div>
</header>

<main id="inicio">
<div class="hero">
<div class="wrap">
<div>
<h1>Tu ordenador, otra vez en marcha.</h1>
<p>Reparamos portátiles y equipos de sobremesa, recuperamos datos y damos soporte a pequeños negocios. Te damos el precio antes de tocar nada.</p>
<a class="btn" href="#contacto">Pedir presupuesto gratis</a>
</div>

<div class="ticket" aria-labelledby="t-title">
<h2 id="t-title">¿Qué le pasa a tu equipo?</h2>
<small>Elige una opción y te damos una estimación orientativa.</small>
<div class="opts" id="opts">
<button type="button" aria-pressed="false" data-t="Limpieza, cambio de pasta térmica y revisión del ventilador." data-p="35 – 50 €" data-d="Mismo día">Va lento o se calienta mucho</button>
<button type="button" aria-pressed="false" data-t="Sustitución de pantalla con garantía de 6 meses." data-p="80 – 190 €" data-d="2 – 4 días">Pantalla rota o sin imagen</button>
<button type="button" aria-pressed="false" data-t="Copia de seguridad de tus archivos y reinstalación limpia del sistema." data-p="45 – 70 €" data-d="24 – 48 h">No arranca o tiene virus</button>
<button type="button" aria-pressed="false" data-t="Diagnóstico del disco y recuperación. Solo cobramos si recuperamos algo." data-p="desde 90 €" data-d="3 – 7 días">He perdido fotos o documentos</button>
</div>
<div class="result" id="result" aria-live="polite"><small>Aquí aparecerá tu estimación.</small></div>
</div>
</div>
</div>

<section id="servicios">
<div class="wrap">
<h2>Lo que arreglamos</h2>
<div class="services">
<article><h3>Reparación de portátiles</h3><p>Pantallas, baterías, teclados, bisagras y placas. Piezas con garantía.</p></article>
<article><h3>Equipos de sobremesa</h3><p>Montaje a medida, ampliaciones de memoria y disco, y sustitución de componentes.</p></article>
<article><h3>Recuperación de datos</h3><p>Discos que no responden, tarjetas dañadas y borrados por error.</p></article>
<article><h3>Virus y limpieza</h3><p>Eliminamos malware, quitamos programas no deseados y dejamos el equipo protegido.</p></article>
<article><h3>Redes y wifi</h3><p>Cobertura en toda la casa o el local, routers, cableado y puntos de acceso.</p></article>
<article><h3>Soporte para pymes</h3><p>Mantenimiento mensual, copias de seguridad y asistencia remota cuando la necesites.</p></article>
</div>
</div>
</section>

<section id="tarifas" class="alt">
<div class="wrap">
<h2>Tarifas claras</h2>
<div class="tw">
<table>
<thead><tr><th scope="col">Servicio</th><th scope="col">Precio</th></tr></thead>
<tbody>
<tr><td>Diagnóstico (se descuenta si reparas con nosotros)</td><td>15 €</td></tr>
<tr><td>Limpieza interna y pasta térmica</td><td>35 €</td></tr>
<tr><td>Formateo e instalación del sistema</td><td>45 €</td></tr>
<tr><td>Cambio de disco por SSD, con clonado</td><td>desde 60 €</td></tr>
<tr><td>Eliminación de virus</td><td>40 €</td></tr>
<tr><td>Instalación de red wifi</td><td>desde 55 €</td></tr>
<tr><td>Asistencia en casa o en tu negocio</td><td>30 € / hora</td></tr>
</tbody>
</table>
</div>
<p style="margin-top:1rem;color:var(--mute);font-size:.95rem">Los precios no incluyen piezas. Siempre te pasamos el presupuesto final antes de empezar.</p>
</div>
</section>

<section id="proceso">
<div class="wrap">
<h2>Cómo trabajamos</h2>
<ol class="steps">
<li><h3>Nos cuentas</h3><p>Por teléfono, formulario o en el taller.</p></li>
<li><h3>Diagnosticamos</h3><p>Revisamos el equipo y te damos precio y plazo.</p></li>
<li><h3>Reparamos</h3><p>Solo empezamos cuando tú lo aceptas.</p></li>
<li><h3>Entregamos</h3><p>Pruebas contigo y garantía por escrito.</p></li>
</ol>
</div>
</section>

<section id="contacto" class="contact">
<div class="wrap">
<div>
<h2>Cuéntanos qué necesitas</h2>
<p>Respondemos el mismo día laborable.</p>
<p>Lunes a viernes, 10:00 – 14:00 y 17:00 – 20:00</p>
<p>Teléfono: 600 000 000</p>
<p>Correo: hola@nodoinformatica.example</p>
</div>
<form id="f">
<label>Nombre<input name="n" required autocomplete="name"></label>
<label>Teléfono o correo<input name="c" required></label>
<label>Qué necesitas
<select name="s"><option>Reparar un equipo</option><option>Recuperar datos</option><option>Red o wifi</option><option>Soporte para mi negocio</option></select>
</label>
<label>Detalles<textarea name="m" rows="3"></textarea></label>
<button class="btn" type="submit">Enviar consulta</button>
<div id="ok" class="ok" role="status" hidden>Recibido. Te contactaremos hoy o el próximo día laborable.</div>
</form>
</div>
</section>
</main>

<footer><div class="wrap">© 2026 Nodo Informática. Todos los derechos reservados.</div></footer>

<script>
const opts=document.getElementById('opts'),res=document.getElementById('result');
opts.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  opts.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  res.innerHTML='<b>'+b.dataset.p+'</b><br><small>Plazo: '+b.dataset.d+'</small><p style="font-size:.95rem;margin-top:.3rem">'+b.dataset.t+'</p>';
});
document.getElementById('f').addEventListener('submit',e=>{
  e.preventDefault();document.getElementById('ok').hidden=false;e.target.reset();
});
</script>
</body>
</html>