export const ACCIDENT_MECHANISMS=[
 ['fall_height','Fall from height','Caída desde altura'],
 ['slip_trip','Slip / trip / same-level fall','Resbalón / tropiezo / caída al mismo nivel'],
 ['falling_object','Falling object','Objeto que cae'],
 ['struck_by','Struck by object / equipment','Golpe por objeto / equipo'],
 ['caught_between','Caught in / between','Atrapamiento entre objetos'],
 ['electrical','Electrical contact / arc','Contacto eléctrico / arco'],
 ['lifting','Lifting / overexertion / strain','Levantamiento / sobreesfuerzo'],
 ['cut_puncture','Cut / puncture / sharp edge','Corte / perforación / borde filoso'],
 ['eye_exposure','Eye exposure / foreign object','Exposición ocular / objeto extraño'],
 ['heat','Heat exposure','Exposición al calor'],
 ['chemical','Chemical exposure / spill','Exposición química / derrame'],
 ['dust','Dust / silica / inhalation','Polvo / sílice / inhalación'],
 ['burn_fire','Burn / fire / explosion','Quemadura / incendio / explosión'],
 ['vehicle','Vehicle / traffic / MOT','Vehículo / tráfico / MOT'],
 ['mobile_equipment','Forklift / heavy equipment','Forklift / equipo pesado'],
 ['crane_rigging','Crane / rigging / suspended load','Grúa / rigging / carga suspendida'],
 ['ladder_scaffold','Ladder / scaffold / platform','Escalera / andamio / plataforma'],
 ['structural','Structural / formwork failure','Falla estructural / formaleta'],
 ['excavation','Excavation / trench collapse','Excavación / colapso de zanja'],
 ['tool','Power tool / machinery','Herramienta eléctrica / maquinaria'],
 ['confined_space','Confined space / oxygen deficiency','Espacio confinado / falta de oxígeno'],
 ['weather','Lightning / severe weather','Rayos / clima severo'],
 ['other','Other / describe in narrative','Otro / describir en los hechos'],
 ['custom','Custom / Other — specify','Personalizado / Otro — especificar']
];
export function accidentMechanismLabel(value,tr){const row=ACCIDENT_MECHANISMS.find(x=>x[0]===value);return row?tr(row[1],row[2]):value||tr('Not specified','Sin especificar')}
export function incidentTypeLabel(value,tr){const labels={injury:['Injury / accident','Lesión / accidente'],illness:['Occupational illness','Enfermedad ocupacional'],near_miss:['Near Miss / Close Call','Near Miss / Casi accidente'],property_damage:['Property damage','Daño a propiedad'],environmental:['Environmental incident','Incidente ambiental']};return labels[value]?tr(...labels[value]):value||tr('Not specified','Sin especificar')}
export function attachIncidentOptions(form,tr){
 const type=form.elements.namedItem('incident_type');
 const modeSections=form.querySelectorAll('[data-incident-only]');
 const nearMissPerson=form.querySelector('[data-near-miss-person]');
 const modeTitles=[...form.querySelectorAll('[data-near-miss-title]')].map(el=>[el,el.textContent,el.dataset.nearMissTitle]);
 const shell=form.closest?.('.incident-shell');
 const heading=shell?.querySelector('[data-incident-heading]');
 const defaultHeading=heading?.textContent;
 const intro=shell?.querySelector('[data-incident-intro]');
 const witnesses=form.querySelector('[data-incident-witnesses]');
 let previousMode;
 const update=()=>{const near=type.value==='near_miss';for(const button of form.querySelectorAll('[data-event-mode]'))button.setAttribute('aria-pressed',String(button.dataset.eventMode===type.value));const potential=form.querySelector('[data-near-miss]');if(potential)potential.hidden=!near;const label=form.querySelector('[data-severity-label]');if(label)label.textContent=near?tr('Potential severity','Severidad potencial'):tr('Severity','Severidad');
  if(near===previousMode)return;
  previousMode=near;
  if(form.dataset)form.dataset.nearMissMode=String(near);
  for(const section of modeSections){section.hidden=near;section.disabled=near}
  if(nearMissPerson){nearMissPerson.hidden=!near;nearMissPerson.disabled=!near}
  for(const [el,standard,compact] of modeTitles)el.textContent=near?compact:standard;
  if(heading)heading.textContent=near?tr('Near Miss / Close Call','Near Miss / Casi accidente'):defaultHeading;
  if(intro)intro.hidden=near;
  if(witnesses)witnesses.open=!near;
  for(const name of ['incident_at','exact_location','what_happened']){
   const control=form.elements.namedItem(name);
   if(control)control.required=near;
  }
 };
 for(const button of form.querySelectorAll('[data-event-mode]'))button.onclick=()=>{type.value=button.dataset.eventMode;type.dispatchEvent(new Event('change',{bubbles:true}));};
 form.addEventListener('change',update);update();
}
