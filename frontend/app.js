const API = 'http://127.0.0.1:5000';
let store = {};
let sortState = {};
let currentPage = 'dashboard';

// Table configs: key -> {label, icon, pk, columns:[{key,label,type}]}
const TABLES = {
  customer: { label:'Customers', icon:'lucide:users', pk:'customer_id', cols:[
    {key:'customer_id',label:'ID'},{key:'name',label:'Name'},{key:'phone_number',label:'Phone'},{key:'email',label:'Email'},{key:'address',label:'Address'},{key:'registration_date',label:'Reg Date',type:'date'}
  ]},
  vehicle: { label:'Vehicles', icon:'lucide:truck', pk:'vehicle_id', cols:[
    {key:'vehicle_id',label:'ID'},{key:'vehicle_number',label:'Number'},{key:'model',label:'Model'},{key:'manufacture_year',label:'Year',type:'number'},{key:'customer_id',label:'Cust ID',type:'number'},{key:'vehicle_type_id',label:'Type ID',type:'number'}
  ]},
  vehicle_type: { label:'Vehicle Types', icon:'lucide:car', pk:'vehicle_type_id', cols:[
    {key:'vehicle_type_id',label:'ID'},{key:'type_name',label:'Type'},{key:'fuel_type',label:'Fuel'},{key:'engine_capacity',label:'Engine'},{key:'description',label:'Desc'},{key:'is_active',label:'Active'}
  ]},
  service: { label:'Services', icon:'lucide:wrench', pk:'service_id', cols:[
    {key:'service_id',label:'ID'},{key:'service_name',label:'Name'},{key:'service_cost',label:'Cost',type:'number'},{key:'estimated_time',label:'Est Time'},{key:'service_category_id',label:'Cat ID',type:'number'},{key:'is_active',label:'Active'}
  ]},
  service_category: { label:'Service Categories', icon:'lucide:layers', pk:'service_category_id', cols:[
    {key:'service_category_id',label:'ID'},{key:'category_name',label:'Category'},{key:'description',label:'Desc'},{key:'labor_charge',label:'Labor',type:'number'},{key:'priority_level',label:'Priority'},{key:'is_active',label:'Active'}
  ]},
  service_request: { label:'Service Requests', icon:'lucide:file-text', pk:'request_id', cols:[
    {key:'request_id',label:'ID'},{key:'request_date',label:'Date',type:'date'},{key:'problem_description',label:'Problem'},{key:'priority_level',label:'Priority'},{key:'vehicle_id',label:'Vehicle ID',type:'number'},{key:'status_id',label:'Status ID',type:'number'}
  ]},
  service_record: { label:'Service Records', icon:'lucide:clipboard-list', pk:'record_id', cols:[
    {key:'record_id',label:'ID'},{key:'service_date',label:'Date',type:'date'},{key:'remarks',label:'Remarks'},{key:'completion_status',label:'Status'},{key:'request_id',label:'Req ID',type:'number'},{key:'service_id',label:'Svc ID',type:'number'}
  ]},
  service_status: { label:'Service Status', icon:'lucide:activity', pk:'status_id', cols:[
    {key:'status_id',label:'ID'},{key:'status_name',label:'Status'},{key:'description',label:'Desc'},{key:'last_updated',label:'Updated',type:'date'},{key:'is_final',label:'Final'},{key:'is_active',label:'Active'}
  ]},
  mechanic: { label:'Mechanics', icon:'lucide:hard-hat', pk:'mechanic_id', cols:[
    {key:'mechanic_id',label:'ID'},{key:'name',label:'Name'},{key:'specialization',label:'Specialization'},{key:'phone_number',label:'Phone'},{key:'experience_years',label:'Exp (yrs)',type:'number'},{key:'is_available',label:'Available'}
  ]},
  mechanic_assignment: { label:'Assignments', icon:'lucide:user-check', pk:'assignment_id', cols:[
    {key:'assignment_id',label:'ID'},{key:'assigned_date',label:'Date',type:'date'},{key:'work_status',label:'Status'},{key:'hours_worked',label:'Hours',type:'number'},{key:'mechanic_id',label:'Mech ID',type:'number'},{key:'request_id',label:'Req ID',type:'number'}
  ]},
  feedback: { label:'Feedback', icon:'lucide:message-square', pk:'feedback_id', cols:[
    {key:'feedback_id',label:'ID'},{key:'service_rating',label:'Rating',type:'number'},{key:'comments',label:'Comments'},{key:'feedback_date',label:'Date',type:'date'},{key:'customer_id',label:'Cust ID',type:'number'},{key:'request_id',label:'Req ID',type:'number'}
  ]},
  invoice: { label:'Invoices', icon:'lucide:receipt', pk:'invoice_id', cols:[
    {key:'invoice_id',label:'ID'},{key:'invoice_date',label:'Date',type:'date'},{key:'total_amount',label:'Total',type:'number'},{key:'tax_amount',label:'Tax',type:'number'},{key:'invoice_status',label:'Status'},{key:'request_id',label:'Req ID',type:'number'}
  ]},
  invoice_item: { label:'Invoice Items', icon:'lucide:list', pk:'item_id', cols:[
    {key:'item_id',label:'ID'},{key:'item_type',label:'Type'},{key:'quantity',label:'Qty',type:'number'},{key:'item_cost',label:'Cost',type:'number'},{key:'reference_id',label:'Ref ID',type:'number'},{key:'invoice_id',label:'Inv ID',type:'number'}
  ]},
  payment: { label:'Payments', icon:'lucide:credit-card', pk:'payment_id', cols:[
    {key:'payment_id',label:'ID'},{key:'payment_date',label:'Date',type:'date'},{key:'amount_paid',label:'Amount',type:'number'},{key:'transaction_id',label:'Txn ID'},{key:'invoice_id',label:'Inv ID',type:'number'},{key:'payment_mode_id',label:'Mode ID',type:'number'}
  ]},
  payment_mode: { label:'Payment Modes', icon:'lucide:wallet', pk:'payment_mode_id', cols:[
    {key:'payment_mode_id',label:'ID'},{key:'mode_name',label:'Mode'},{key:'provider',label:'Provider'},{key:'transaction_fee',label:'Fee',type:'number'},{key:'supported_currency',label:'Currency'},{key:'is_active',label:'Active'}
  ]},
  spare_part: { label:'Spare Parts', icon:'lucide:cog', pk:'part_id', cols:[
    {key:'part_id',label:'ID'},{key:'part_name',label:'Part'},{key:'part_price',label:'Price',type:'number'},{key:'part_category_id',label:'Cat ID',type:'number'}
  ]},
  supplier: { label:'Suppliers', icon:'lucide:building', pk:'supplier_id', cols:[
    {key:'supplier_id',label:'ID'},{key:'supplier_name',label:'Name'},{key:'contact_number',label:'Phone'},{key:'email',label:'Email'},{key:'address',label:'Address'},{key:'rating',label:'Rating',type:'number'}
  ]},
  purchase_order: { label:'Purchase Orders', icon:'lucide:shopping-cart', pk:'purchase_order_id', cols:[
    {key:'order_id',label:'ID'},{key:'order_date',label:'Date',type:'date'},{key:'total_amount',label:'Total',type:'number'},{key:'order_status',label:'Status'},{key:'expected_delivery',label:'Delivery',type:'date'},{key:'supplier_id',label:'Supp ID',type:'number'}
  ]},
};

// ── Nav ──────────────────────────────────────
function switchPage(page) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.add('hidden'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active-nav'));
  const el = document.getElementById('page-' + page);
  if (el) { el.classList.remove('hidden'); }
  const nav = document.getElementById('nav-' + page);
  if (nav) nav.classList.add('active-nav');
  currentPage = page;
  if (page === 'dashboard') loadStats();
  else if (page === 'fulldata') loadFullData();
  else if (TABLES[page]) loadData(page);
}

// ── Toast ────────────────────────────────────
function showToast(msg, err=false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.background = err ? '#dc2626' : '#0f172a';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Stats ────────────────────────────────────
async function loadStats() {
  try {
    const r = await fetch(API+'/stats');
    const d = await r.json();
    document.getElementById('stat-customers').textContent = d.customer ?? '—';
    document.getElementById('stat-vehicles').textContent = d.vehicle ?? '—';
    document.getElementById('stat-services').textContent = d.service ?? '—';
    document.getElementById('stat-mechanics').textContent = d.mechanic ?? '—';
    document.getElementById('stat-invoices').textContent = d.invoice ?? '—';
    document.getElementById('stat-payments').textContent = d.payment ?? '—';
  } catch(e) { showToast('Backend not running!', true); }
}

// ── Load table data ──────────────────────────
async function loadData(table) {
  try {
    const r = await fetch(API+'/'+table);
    store[table] = await r.json();
    renderTable(table);
  } catch(e) { store[table]=[]; renderTable(table); showToast('Load failed',true); }
}

async function loadFullData() {
  try {
    const r = await fetch(API+'/full_data');
    store.fulldata = await r.json();
    renderFullData();
  } catch(e) { store.fulldata=[]; renderFullData(); }
}

// ── Sort ─────────────────────────────────────
function sortData(table, key) {
  const dir = sortState[table+key]==='asc'?'desc':'asc';
  sortState[table+key]=dir;
  store[table].sort((a,b)=>{
    let va=a[key]??'',vb=b[key]??'';
    if(typeof va==='number') return dir==='asc'?va-vb:vb-va;
    return dir==='asc'?String(va).localeCompare(String(vb)):String(vb).localeCompare(String(va));
  });
  renderTable(table);
}

// ── Filter ───────────────────────────────────
function getFiltered(table) {
  const q=(document.getElementById('search-'+table)?.value||'').toLowerCase();
  if(!q) return store[table]||[];
  return (store[table]||[]).filter(r=>Object.values(r).some(v=>String(v).toLowerCase().includes(q)));
}

// ── Render Table ─────────────────────────────
function renderTable(table) {
  const cfg = TABLES[table];
  if(!cfg) return;
  const body = document.getElementById('tbody-'+table);
  if(!body) return;
  const data = getFiltered(table);
  if(!data.length) {
    body.innerHTML=`<tr class="empty-row"><td colspan="${cfg.cols.length+1}">No data found.</td></tr>`;
    return;
  }
  body.innerHTML = data.map(row => {
    const cells = cfg.cols.map(c => {
      let v = row[c.key] ?? '—';
      if(c.type==='number' && c.label.match(/cost|price|total|tax|amount|fee|labor|charge/i)) v='Rs.'+v;
      return `<td class="px-4 py-3 text-sm text-slate-700">${v}</td>`;
    }).join('');
    const pk = row[cfg.pk];
    return `<tr>${cells}<td class="px-4 py-3 text-right whitespace-nowrap">
      <button class="action-btn" onclick="openEditModal('${table}',${pk})" title="Edit"><iconify-icon icon="lucide:pencil"></iconify-icon></button>
      <button class="action-btn danger" onclick="deleteRecord('${table}',${pk})" title="Delete"><iconify-icon icon="lucide:trash-2"></iconify-icon></button>
    </td></tr>`;
  }).join('');
}

function renderFullData() {
  const body = document.getElementById('tbody-fulldata');
  if(!body) return;
  const data = store.fulldata || [];
  if(!data.length) { body.innerHTML='<tr class="empty-row"><td colspan="7">No data.</td></tr>'; return; }
  body.innerHTML = data.map(r=>`<tr>
    <td class="px-4 py-3 text-sm text-slate-900">${r.customer_name||''}</td>
    <td class="px-4 py-3 text-sm">${r.vehicle_number||''}</td>
    <td class="px-4 py-3 text-sm">${r.model||''}</td>
    <td class="px-4 py-3 text-sm">${r.service_name||''}</td>
    <td class="px-4 py-3 text-sm">Rs.${r.service_cost||0}</td>
    <td class="px-4 py-3 text-sm">${r.completion_status||''}</td>
    <td class="px-4 py-3 text-sm">${r.mechanic_name||'—'}</td>
  </tr>`).join('');
}

// ── Generic Modal ────────────────────────────
function openAddModal(table) {
  const cfg = TABLES[table];
  document.getElementById('modal-title').textContent = 'Add '+cfg.label.replace(/s$/,'');
  document.getElementById('modal-table').value = table;
  document.getElementById('modal-edit-id').value = '';
  const container = document.getElementById('modal-fields');
  container.innerHTML = cfg.cols.filter(c=>c.key!==cfg.pk).map(c=>{
    const t = c.type==='date'?'date':c.type==='number'?'number':'text';
    return `<div><label class="form-label">${c.label}</label><input name="${c.key}" type="${t}" ${t==='number'?'step="0.01"':''} class="form-input" placeholder="${c.label}"></div>`;
  }).join('');
  document.getElementById('generic-modal').classList.remove('hidden');
}

function openEditModal(table, id) {
  const cfg = TABLES[table];
  const row = (store[table]||[]).find(r=>r[cfg.pk]===id);
  if(!row) return;
  document.getElementById('modal-title').textContent = 'Edit '+cfg.label.replace(/s$/,'');
  document.getElementById('modal-table').value = table;
  document.getElementById('modal-edit-id').value = id;
  const container = document.getElementById('modal-fields');
  container.innerHTML = cfg.cols.filter(c=>c.key!==cfg.pk).map(c=>{
    const t = c.type==='date'?'date':c.type==='number'?'number':'text';
    const v = row[c.key]??'';
    return `<div><label class="form-label">${c.label}</label><input name="${c.key}" type="${t}" ${t==='number'?'step="0.01"':''} class="form-input" value="${v}" placeholder="${c.label}"></div>`;
  }).join('');
  document.getElementById('generic-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('generic-modal').classList.add('hidden');
}

// ── Submit (Add/Edit) ────────────────────────
async function submitForm(e) {
  e.preventDefault();
  const table = document.getElementById('modal-table').value;
  const editId = document.getElementById('modal-edit-id').value;
  const data = Object.fromEntries(new FormData(e.target));
  delete data.table; delete data.edit_id;
  try {
    let r;
    if(editId) r = await fetch(`${API}/${table}/${editId}`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    else r = await fetch(`${API}/${table}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const res = await r.json();
    if(r.ok) { showToast(editId?'Updated!':'Added!'); closeModal(); loadData(table); }
    else showToast(res.error||'Failed',true);
  } catch(err) { showToast('Network error',true); }
}

// ── Delete ───────────────────────────────────
async function deleteRecord(table, id) {
  if(!confirm('Delete this record?')) return;
  try {
    const r = await fetch(`${API}/${table}/${id}`,{method:'DELETE'});
    const res = await r.json();
    if(r.ok) { showToast('Deleted!'); loadData(table); }
    else showToast(res.error||'Failed',true);
  } catch(err) { showToast('Network error',true); }
}

// ── Init ─────────────────────────────────────
loadStats();
