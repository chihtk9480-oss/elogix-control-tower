function renderSolutions(){
 const counts=actionCounts();
 return `${pageHead('MITIGATION TRACKER','Theo dõi hành động<br><span class="accent">kiểm soát rủi ro.</span>','Cập nhật tiến độ xử lý cho từng lỗi vận hành.','13 ACTION ITEMS')}
 <section class="action-summary"><div class="action-summary-main"><div><span>TIẾN ĐỘ TRIỂN KHAI</span><strong>${counts.done}/13</strong></div><div class="action-progress"><span style="width:${counts.done/13*100}%"></span></div></div><div class="action-summary-stats"><div><b>${counts.todo}</b><span>Chưa bắt đầu</span></div><div><b>${counts.doing}</b><span>Đang làm</span></div><div><b>${counts.done}</b><span>Hoàn tất</span></div></div></section>
 <div class="tracker-toolbar"><div class="group-tabs solution-filter-tabs"><button class="filter-tab ${state.solutionFilter==='all'?'active':''}" data-solution-filter="all">Tất cả</button><button class="filter-tab ${state.solutionFilter==='tech'?'active':''}" data-solution-filter="tech">Công nghệ</button><button class="filter-tab ${state.solutionFilter==='process'?'active':''}" data-solution-filter="process">Quy trình</button><button class="filter-tab ${state.solutionFilter==='people'?'active':''}" data-solution-filter="people">Con người</button></div><div class="status-filter"><span>Trạng thái</span><select id="action-filter" data-status-filter-select><option value="all" ${state.solutionStatusFilter==='all'?'selected':''}>Tất cả</option><option value="todo" ${state.solutionStatusFilter==='todo'?'selected':''}>Chưa bắt đầu</option><option value="doing" ${state.solutionStatusFilter==='doing'?'selected':''}>Đang triển khai</option><option value="done" ${state.solutionStatusFilter==='done'?'selected':''}>Hoàn tất</option></select></div></div>
 <div class="action-list" id="solution-grid">${riskData.map(r=>{
 const status=actionStatus(r.code),score=currentScore(r);
 const group=(solutionGroups[r.code]||[]).join(' ');
 return `<article class="action-card" data-solution-groups="${group}" data-action-state="${status}">
  <div class="action-card-main"><div class="action-code ${isPriority(r)?'priority':''}">${r.code}</div><div class="action-body"><div class="action-title-row"><h3>${r.title}</h3>${isPriority(r)?'<span class="priority-chip">Ưu tiên</span>':''}</div><p>${r.solutions.slice(0,2).join(' ')}</p><div class="action-meta"><span>${r.stageLabel}</span><span>${score?'RPN '+currentRpn(r):'Chưa chấm điểm'}</span></div></div></div>
  <div class="action-controls"><label for="action-${r.code}">TIẾN ĐỘ</label><select id="action-${r.code}" data-action-status="${r.code}" class="action-status-select status-${status}"><option value="todo" ${status==='todo'?'selected':''}>Chưa bắt đầu</option><option value="doing" ${status==='doing'?'selected':''}>Đang triển khai</option><option value="done" ${status==='done'?'selected':''}>Hoàn tất</option></select><button class="action-detail" data-risk="${r.code}">Chi tiết ↗</button></div>
 </article>`}).join('')}</div>
 <section class="workstreams"><div class="panel-head"><div><h3 class="panel-title">Nhóm giải pháp</h3><div class="panel-meta">Các chương trình cải tiến chính trong kho</div></div></div><div class="workstream-grid">${solutions.map((s,i)=>`<article class="workstream-card"><span>0${i+1}</span><strong>${s.title}</strong><small>${s.desc}</small></article>`).join('')}</div></section>`;
}
function renderSolutionFilters(){
 document.querySelectorAll('[data-solution-filter]').forEach(b=>b.classList.toggle('active',b.dataset.solutionFilter===state.solutionFilter));
 document.querySelectorAll('[data-status-filter]').forEach(b=>b.classList.toggle('active',b.dataset.statusFilter===state.solutionStatusFilter));
 document.querySelectorAll('[data-solution-groups]').forEach(card=>{
  const groups=(card.dataset.solutionGroups||'').split(' ');
  const categoryOk=state.solutionFilter==='all'||groups.includes(state.solutionFilter);
  const statusOk=state.solutionStatusFilter==='all'||card.dataset.actionState===state.solutionStatusFilter;
  card.hidden=!(categoryOk&&statusOk);
 });
}
