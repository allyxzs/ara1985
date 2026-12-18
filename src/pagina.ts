// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Recipe Writing Studio · ara1985</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#34d39933,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(26px,4.4vw,42px);margin:0;letter-spacing:-.02em}h1 .num{color:#34d399}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px)}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#34d399;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:100%;height:auto}.hero p{color:#34d399;font-weight:700;margin:8px 0 0}
.form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#34d399;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#34d399;border:1.5px solid #34d399;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#34d39914;border:1px solid #34d39955;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px}.stat b{display:block;font-size:26px;color:#34d399;word-break:break-word}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(260px,5fr) minmax(300px,7fr);gap:22px}@media(max-width:760px){.wrap{grid-template-columns:1fr}}.hero{font-family:ui-monospace,Menlo,monospace}.stat b{font-family:ui-monospace,Menlo,monospace}
</style></head><body>
<header><div><h1><span class="num">ara1985</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="320" height="200" role="img" aria-label="hero"><rect x="104" y="8" width="112" height="86" rx="6" fill="#e8edf5"/><g stroke="#5a6982" stroke-width="4" stroke-linecap="round"><line x1="120" y1="28" x2="200" y2="28"/><line x1="120" y1="44" x2="186" y2="44"/><line x1="120" y1="60" x2="200" y2="60"/><line x1="120" y1="76" x2="168" y2="76"/></g><rect x="52" y="92" width="216" height="16" rx="8" fill="#34d399"/><circle cx="52" cy="100" r="11" fill="#16202f" stroke="#34d399" stroke-width="3"/><circle cx="268" cy="100" r="11" fill="#16202f" stroke="#34d399" stroke-width="3"/><polygon points="66,108 254,108 238,182 82,182" fill="#16202f" stroke="#26344c" stroke-width="3"/><circle cx="96" cy="130" r="7" fill="#34d399"/><circle cx="118" cy="130" r="7" fill="#9fb0c7"/><circle cx="140" cy="130" r="7" fill="#9fb0c7"/><circle cx="162" cy="130" r="7" fill="#9fb0c7"/><circle cx="184" cy="130" r="7" fill="#9fb0c7"/><circle cx="206" cy="130" r="7" fill="#34d399"/><circle cx="228" cy="130" r="7" fill="#9fb0c7"/><circle cx="105" cy="149" r="7" fill="#9fb0c7"/><circle cx="127" cy="149" r="7" fill="#9fb0c7"/><circle cx="149" cy="149" r="7" fill="#9fb0c7"/><circle cx="171" cy="149" r="7" fill="#34d399"/><circle cx="193" cy="149" r="7" fill="#9fb0c7"/><circle cx="215" cy="149" r="7" fill="#9fb0c7"/><circle cx="237" cy="149" r="7" fill="#9fb0c7"/><circle cx="96" cy="168" r="7" fill="#9fb0c7"/><circle cx="118" cy="168" r="7" fill="#34d399"/><circle cx="140" cy="168" r="7" fill="#9fb0c7"/><circle cx="162" cy="168" r="7" fill="#9fb0c7"/><circle cx="184" cy="168" r="7" fill="#9fb0c7"/><circle cx="206" cy="168" r="7" fill="#9fb0c7"/><circle cx="228" cy="168" r="7" fill="#34d399"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Recipe Writing Studio", "subtitle": "Clear recipes: yield, timing and steps that read well", "hero": "The recipe-card typewriter, one clean card at a time", "run": "Check the card", "demo": "Load demo", "result": "Card report", "note": "Write for a tired cook: yield first, times honest, one action per step.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "f_servings": "Yield (servings)", "f_scale_to": "Scale to (servings)", "f_prep_min": "Prep (min)", "f_cook_min": "Cook (min)", "f_rest_min": "Rest (min)", "f_ingredients": "Ingredients (count)", "f_steps": "Steps (count)", "f_difficulty": "Difficulty", "opt_easy": "Easy", "opt_medium": "Medium", "opt_hard": "Hard", "r_difficulty": "Difficulty", "r_servings": "Yield (servings)", "r_scaled_servings": "Scaled yield", "r_scale_factor": "Scale factor", "r_total_min": "Total time (min)", "r_active_min": "Active time (min)", "r_ingredients": "Ingredients", "r_steps": "Steps", "r_ingredients_per_step": "Ingredients per step", "r_clarity_score": "Clarity score (/100)", "r_reading_min": "Reading time (min)", "r_warnings": "Warnings", "w_crowded_steps": "Crowded steps: split steps so each adds at most ~2 new ingredients.", "w_few_steps": "Very few steps for this many ingredients: readers will get lost.", "w_long_recipe": "Long total time: say it up front so nobody starts at 7 pm.", "w_scale_big": "Big scale change: salt, spices and leavening do not scale linearly — taste and adjust.", "w_rest_included": "Rest time is inside the total: keep it visible on the card."}, "pt": {"title": "Recipe Writing Studio", "subtitle": "Receitas claras: rendimento, tempos e passos bem escritos", "hero": "A máquina de escrever de fichas, uma ficha limpa por vez", "run": "Conferir a ficha", "demo": "Carregar demo", "result": "Relatório da ficha", "note": "Escreva para quem cozinha cansado: rendimento primeiro, tempos honestos, uma ação por passo.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "f_servings": "Rendimento (porções)", "f_scale_to": "Escalar para (porções)", "f_prep_min": "Preparo (min)", "f_cook_min": "Cozimento (min)", "f_rest_min": "Descanso (min)", "f_ingredients": "Ingredientes (quantidade)", "f_steps": "Passos (quantidade)", "f_difficulty": "Dificuldade", "opt_easy": "Fácil", "opt_medium": "Média", "opt_hard": "Difícil", "r_difficulty": "Dificuldade", "r_servings": "Rendimento (porções)", "r_scaled_servings": "Rendimento escalado", "r_scale_factor": "Fator de escala", "r_total_min": "Tempo total (min)", "r_active_min": "Tempo ativo (min)", "r_ingredients": "Ingredientes", "r_steps": "Passos", "r_ingredients_per_step": "Ingredientes por passo", "r_clarity_score": "Pontuação de clareza (/100)", "r_reading_min": "Tempo de leitura (min)", "r_warnings": "Alertas", "w_crowded_steps": "Passos lotados: divida para cada passo adicionar no máximo ~2 ingredientes novos.", "w_few_steps": "Poucos passos para tantos ingredientes: o leitor se perde.", "w_long_recipe": "Tempo total longo: avise no início para ninguém começar às 19h.", "w_scale_big": "Escala grande: sal, especiarias e fermento não escalam linearmente — prove e ajuste.", "w_rest_included": "O descanso está dentro do total: deixe visível na ficha."}, "es": {"title": "Recipe Writing Studio", "subtitle": "Recetas claras: rendimiento, tiempos y pasos bien escritos", "hero": "La máquina de escribir de fichas, una ficha limpia por vez", "run": "Revisar la ficha", "demo": "Cargar demo", "result": "Informe de la ficha", "note": "Escribe para quien cocina cansado: rendimiento primero, tiempos honestos, una acción por paso.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "f_servings": "Rendimiento (porciones)", "f_scale_to": "Escalar a (porciones)", "f_prep_min": "Preparación (min)", "f_cook_min": "Cocción (min)", "f_rest_min": "Reposo (min)", "f_ingredients": "Ingredientes (cantidad)", "f_steps": "Pasos (cantidad)", "f_difficulty": "Dificultad", "opt_easy": "Fácil", "opt_medium": "Media", "opt_hard": "Difícil", "r_difficulty": "Dificultad", "r_servings": "Rendimiento (porciones)", "r_scaled_servings": "Rendimiento escalado", "r_scale_factor": "Factor de escala", "r_total_min": "Tiempo total (min)", "r_active_min": "Tiempo activo (min)", "r_ingredients": "Ingredientes", "r_steps": "Pasos", "r_ingredients_per_step": "Ingredientes por paso", "r_clarity_score": "Puntuación de claridad (/100)", "r_reading_min": "Tiempo de lectura (min)", "r_warnings": "Avisos", "w_crowded_steps": "Pasos saturados: divide para que cada paso añada como máximo ~2 ingredientes nuevos.", "w_few_steps": "Muy pocos pasos para tantos ingredientes: el lector se pierde.", "w_long_recipe": "Tiempo total largo: avísalo al principio para que nadie empiece a las 19 h.", "w_scale_big": "Escala grande: sal, especias y levadura no escalan linealmente — prueba y ajusta.", "w_rest_included": "El reposo está dentro del total: déjalo visible en la ficha."}};
var FIELDS=[{"id": "servings", "type": "number", "options": null, "default": 4}, {"id": "scale_to", "type": "number", "options": null, "default": 8}, {"id": "prep_min", "type": "number", "options": null, "default": 20}, {"id": "cook_min", "type": "number", "options": null, "default": 35}, {"id": "rest_min", "type": "number", "options": null, "default": 10}, {"id": "ingredients", "type": "number", "options": null, "default": 9}, {"id": "steps", "type": "number", "options": null, "default": 6}, {"id": "difficulty", "type": "select", "options": ["easy", "medium", "hard"], "default": "medium"}];

var lang=localStorage.getItem("ara1985-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function code(x){var v=t("c_"+x);return v!==("c_"+x)?v:t("opt_"+x)!==("opt_"+x)?t("opt_"+x):String(x).replace(/_/g," ");}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):code(x);}).join(" · ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return code(k)+": "+v[k];}).join(" · ");
  if(typeof v==="string")return code(v);
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");b.textContent=fmt(data[k]);
      var s=document.createElement("span");s.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(s);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/recipe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1985-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
