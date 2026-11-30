const appState={page:'control'};
let shiftState={started:false,step:0,outcomes:{},scanWarnings:{},security:{operator:'',approver:''},lotOverride:false};
const appScreen=document.getElementById('screen');
const appTitles={control:'Điều hành ca',operations:'Vận hành kho',report:'Báo cáo ca'};
function appIcon(name){return `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||icons.grid}</svg>`}
function appHeader(kicker,title,subtitle){return `<div class="workspace-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${subtitle}</p></div><span class="shift-badge"><i></i> CA 048 · PEAK SALE</span></div>`}
function appToast(text){let el=document.getElementById('app-toast');if(!el){el=document.createElement('div');el.id='app-toast';el.className='app-toast';document.body.appendChild(el)}el.textContent=text;el.classList.add('show');clearTimeout(appToast.timer);appToast.timer=setTimeout(()=>el.classList.remove('show'),2000)}
function setPage(page){if(page==='operations'&&!shiftState.started){startShift();return}appState.page=page;renderApp()}
function startShift(){shiftState={started:true,step:0,outcomes:{},scanWarnings:{},security:{operator:'',approver:''},lotOverride:false};appState.page='operations';renderApp()}
function resetShift(){startShift()}
function completeStep(status,details,extra={}){const s=workflowSteps[shiftState.step];shiftState.outcomes[s.id]={code:s.code,status,details,scores:s.scores,rpn:s.rpn,...extra};if(shiftState.step<workflowSteps.length-1){shiftState.step+=1;appToast('Đã ghi nhận '+s.code+' · chuyển công đoạn tiếp theo')}else{appState.page='report';appToast('Đã hoàn tất ca vận hành')}renderApp()}
function renderApp(){document.title=`${appTitles[appState.page]} · FMEA Risk Explorer`;document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('active',el.dataset.page===appState.page));document.getElementById('crumb-title').textContent=appTitles[appState.page];if(appState.page==='control')appScreen.innerHTML=renderControlRoom();if(appState.page==='operations')appScreen.innerHTML=renderOperations();if(appState.page==='report')appScreen.innerHTML=renderShiftReport()}
document.addEventListener('click',e=>{
 const page=e.target.closest('[data-page]');if(page){setPage(page.dataset.page);return}
 const start=e.target.closest('[data-start-shift]');if(start){startShift();return}
 const act=e.target.closest('[data-op]');if(act){handleWarehouseAction(act.dataset.op,act);return}
 const next=e.target.closest('[data-next]');if(next){if(shiftState.step<workflowSteps.length-1){shiftState.step+=1;renderApp()}else{appState.page='report';renderApp()}return}
 const restart=e.target.closest('[data-restart]');if(restart){resetShift();return}
 const report=e.target.closest('[data-open-report]');if(report){appState.page='report';renderApp();return}
 const dismiss=e.target.closest('[data-dismiss]');if(dismiss){const el=document.getElementById(dismiss.dataset.dismiss);if(el)el.remove();return}
});
document.addEventListener('change',e=>{
 if(e.target.matches('[data-security-role]')){shiftState.security[e.target.dataset.securityRole]=e.target.value;renderApp()}
});
function renderAppError(message){appToast(message)}
renderApp();
