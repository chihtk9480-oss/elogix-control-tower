function renderOverview(){
 const top=topRisks();
 const extras=[...priorityCodes()].filter(code=>!top.some(r=>r.code===code)).map(findRisk);
 const assessed=scoredCount(), actions=actionCounts();
 const complete=riskData.every(r=>currentScore(r));
 const total=complete?riskData.reduce((sum,r)=>sum+currentRpn(r),0):3068;
 const firstPending=riskData.find(r=>!currentScore(r));
 return `${pageHead('WAREHOUSE RISK CONTROL','Điều hành rủi ro<br><span class="accent">trong một màn hình.</span>','Đánh giá lỗi, theo dõi mức ưu tiên và quản lý tiến độ xử lý.','MULTI-SKU FULFILLMENT CENTER')}
 <section class="hero-panel"><div class="hero-copy"><div class="hero-kicker"><span></span> FMEA · RISK MANAGEMENT</div><h2 class="hero-title">13 điểm rủi ro.<br><em>Một luồng kiểm soát.</em></h2><p class="hero-desc">Quản lý từ đánh giá S–O–D đến theo dõi hành động khắc phục trong cùng một nơi.</p><div class="hero-cta"><button class="hero-button" data-nav="errors">Mở danh sách rủi ro <span>↗</span></button><button class="hero-link" data-nav="solutions">Theo dõi giải pháp</button></div></div><div class="hero-workload"><div class="workload-head"><span>TIẾN ĐỘ ĐÁNH GIÁ</span><strong>${assessed}<small>/13</small></strong></div><div class="progress-track hero-track"><span style="width:${assessed/13*100}%"></span></div><div class="workload-foot"><span>${actions.done}/13 kế hoạch hoàn tất</span><span>${Math.round(assessed/13*100)}%</span></div><div class="workload-divider"></div><div class="workload-mini"><span>Chưa chấm</span><b>${13-assessed}</b></div><div class="workload-mini"><span>Đang xử lý</span><b>${actions.doing}</b></div></div></section>
 <section class="stats-grid">
  <article class="stat-card"><div class="stat-top">RPN toàn mô hình <span class="stat-icon">${icon('chart')}</span></div><div class="stat-value">${total.toLocaleString('vi-VN')}<span>điểm</span></div><div class="stat-foot">${complete?'Tổng RPN theo điểm hiện tại':'Điểm RPN nền'}</div></article>
  <article class="stat-card"><div class="stat-top">Đã đánh giá <span class="stat-icon">${icon('check')}</span></div><div class="stat-value">${assessed}<span>/13</span></div><div class="stat-foot">Sẵn sàng xếp hạng rủi ro</div></article>
  <article class="stat-card"><div class="stat-top">Hành động hoàn tất <span class="stat-icon">${icon('target')}</span></div><div class="stat-value">${actions.done}<span>/13</span></div><div class="stat-foot">${actions.doing} đang triển khai · ${actions.todo} chưa bắt đầu</div></article>
 </section>
 <div class="overview-grid">
  <section class="panel rank-panel"><div class="panel-head"><div><h3 class="panel-title">Rủi ro cần ưu tiên</h3><div class="panel-meta">Xếp hạng theo RPN và mức độ nghiêm trọng</div></div><button class="text-button" data-nav="errors">Mở danh sách ↗</button></div>
  <div class="rank-list">${top.map((r,i)=>`<button class="rank-row" data-risk="${r.code}"><span class="rank-no">${i+1}</span><span class="rank-main"><b class="rank-code">${r.code}</b><span class="rank-name">${r.title}</span></span><span class="rank-track"><span class="rank-fill ${i===0?'':i===1||i===2?'coral':i===3?'amber':''}" style="width:${currentRpn(r)/Math.max(...top.map(x=>currentRpn(x)))*100}%"></span></span><b class="rank-value">${currentRpn(r)}</b></button>`).join('')}</div>
  ${extras.length?`<div class="extra-priority"><span>Ưu tiên bổ sung · Severity ≥ 9</span>${extras.map(r=>`<button data-risk="${r.code}"><b>${r.code}</b><span>${r.title}</span><strong>${currentRpn(r)}</strong></button>`).join('')}</div>`:''}
  <div class="priority-rule"><span>${icon('target')}</span><div><strong>Quy tắc xếp hạng</strong><small>Top 5 RPN và các lỗi có Severity từ 9 trở lên.</small></div></div>
  </section>
  <section class="panel"><div class="panel-head"><div><h3 class="panel-title">Theo công đoạn</h3><div class="panel-meta">Chọn công đoạn để mở danh sách lỗi</div></div></div>
   <div class="stage-summary"><button class="stage-line" data-stage="Picking"><div class="stage-symbol">P</div><div><strong>Picking</strong><small>Nhặt hàng</small></div><b>04 <span>↗</span></b></button><button class="stage-line" data-stage="Packing"><div class="stage-symbol amber">K</div><div><strong>Packing</strong><small>Đóng gói</small></div><b>04 <span>↗</span></b></button><button class="stage-line" data-stage="Inventory"><div class="stage-symbol blue">I</div><div><strong>Inventory Control</strong><small>Kiểm soát tồn kho & Put-away</small></div><b>05 <span>↗</span></b></button></div>
   <div class="quick-actions"><button data-nav="errors"><span class="quick-icon">${icon('layers')}</span><span><strong>Đánh giá lỗi</strong><small>${firstPending?firstPending.code+' · '+firstPending.title:'Tất cả lỗi đã được đánh giá'}</small></span><b>↗</b></button><button data-nav="solutions"><span class="quick-icon">${icon('target')}</span><span><strong>Cập nhật hành động</strong><small>${actions.todo} kế hoạch chưa bắt đầu</small></span><b>↗</b></button></div>
  </section>
 </div>
 <section class="panel process-panel"><div class="panel-head"><div><h3 class="panel-title">Quy trình hoàn tất đơn hàng</h3><div class="panel-meta">Điểm chạm rủi ro trong hoạt động kho</div></div><span class="section-label">FULFILLMENT FLOW</span></div>
  <div class="process-flow">${processes.map((p,i)=>{const stage=({2:'Inventory',3:'Inventory',5:'Picking',7:'Packing'})[i];return stage?`<button class="process-step process-step-scope" data-stage="${stage}">${icon(p[1])}<span>${p[0]}</span></button>`:`<div class="process-step process-step-muted">${icon(p[1])}<span>${p[0]}</span></div>`}).join('')}</div>
  <div class="process-note"><b>Inventory Control</b><span>được kiểm soát xuyên suốt quy trình.</span></div>
  <div class="systems-row"><div class="system-chip"><b>OMS</b><span>Đơn hàng</span></div><div class="system-chip"><b>WMS</b><span>Tồn kho & vị trí</span></div><div class="system-chip"><b>PDA / Barcode</b><span>Quét & xác nhận</span></div><div class="system-chip"><b>Cân / Camera</b><span>Kiểm tra & truy xuất</span></div></div>
 </section>`;
}
