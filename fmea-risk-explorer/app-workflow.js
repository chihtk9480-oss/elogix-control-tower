const workflowSteps=[
 {id:'inventory',code:'I1',stage:'INVENTORY CONTROL',title:'Đối soát tồn kho trước khi release đơn',order:'DH-2408',scores:{s:8,o:6,d:7},rpn:336},
 {id:'fefo',code:'I4',stage:'INVENTORY CONTROL',title:'Xuất đúng lô theo hạn sử dụng',order:'DH-2412',scores:{s:8,o:4,d:8},rpn:256},
 {id:'security',code:'I3',stage:'SECURITY CONTROL',title:'Kiểm soát truy cập khu hàng giá trị cao',order:'DH-2408',scores:{s:9,o:3,d:9},rpn:243},
 {id:'picking',code:'P1',stage:'PICKING',title:'Quét đúng SKU vào tote',order:'DH-2408',scores:{s:8,o:6,d:6},rpn:288},
 {id:'packing',code:'K2',stage:'PACKING',title:'Đối chiếu nhãn với kiện hàng',order:'DH-2408',scores:{s:9,o:4,d:8},rpn:288},
 {id:'outbound',code:'P4',stage:'OUTBOUND / SLA',title:'Ưu tiên đơn trước giờ xe lấy hàng',order:'DH-2408',scores:{s:7,o:6,d:6},rpn:252}
];
const stepLabels=['Đối soát tồn','FEFO','Truy cập','Picking','Packing','Outbound'];
function renderControlRoom(){
 const done=Object.keys(shiftState.outcomes).length;
 return `${appHeader('WAREHOUSE CONTROL ROOM','Điều hành ca kho','Theo dõi đơn hàng, tồn kho và các điểm kiểm soát trong ca Peak Sale.')}
 <section class="control-hero">
  <div class="control-hero-copy"><span class="hero-live"><i></i> SHIFT 048 · ĐANG CHỜ KHỞI ĐỘNG</span><h2>Peak Sale<br><em>Fulfillment Center</em></h2><p>Ba đơn hàng đang chờ xử lý. Một số vị trí tồn kho và điểm bàn giao cần được xác minh trước giờ xe lấy hàng.</p><button class="primary-action control-start" data-start-shift>Mở ca vận hành <span>↗</span></button></div>
  <div class="control-hero-panel"><div class="hero-panel-top"><span>SHIFT OVERVIEW</span><b>30 NOV 2026</b></div><div class="hero-time">20:53<span>PM</span></div><div class="hero-cutoff"><span>XE LẤY HÀNG</span><strong>21:00</strong><b>07 phút còn lại</b></div><div class="hero-panel-footer"><span>3 đơn chờ</span><span>6 điểm kiểm soát</span></div></div>
 </section>
 <section class="control-kpis">
  <article><div class="kpi-label">ĐƠN CHỜ XỬ LÝ</div><strong>03</strong><span>DH-2408 · 2412 · 2415</span></article>
  <article><div class="kpi-label">SKU TRONG CA</div><strong>04</strong><span>4 dòng hàng cần xử lý</span></article>
  <article class="kpi-alert"><div class="kpi-label">CẢNH BÁO TỒN KHO</div><strong>01</strong><span>CF-250 · lệch vị trí</span></article>
  <article class="kpi-urgent"><div class="kpi-label">ĐƠN GẦN CUT-OFF</div><strong>01</strong><span>DH-2408 · 21:00</span></article>
 </section>
 <div class="control-columns">
  <section class="workspace-card order-queue"><div class="workspace-card-head"><div><h3>Order queue</h3><span>Đơn hàng đang xử lý trong ca</span></div><b>03 ORDERS</b></div>
   <div class="queue-row"><div class="queue-order-code">DH-2408</div><div class="queue-order-main"><strong>Coffee Blend + Bluetooth Headset</strong><small>2 sản phẩm · 1 đơn ưu tiên</small></div><span class="queue-status urgent">GẦN CUT-OFF</span></div>
   <div class="queue-row"><div class="queue-order-code">DH-2412</div><div class="queue-order-main"><strong>Granola 500g</strong><small>1 sản phẩm · cần chọn đúng lô FEFO</small></div><span class="queue-status pending">PICKING</span></div>
   <div class="queue-row"><div class="queue-order-code">DH-2415</div><div class="queue-order-main"><strong>Trà xanh 100g</strong><small>1 sản phẩm · chờ đóng gói</small></div><span class="queue-status pending">RELEASED</span></div>
  </section>
  <section class="workspace-card exceptions-card"><div class="workspace-card-head"><div><h3>Exception monitor</h3><span>Điểm cần chú ý trong ca</span></div><span class="exception-live">LIVE</span></div>
   <div class="exception-row"><span class="exception-code red">I1</span><div><strong>Inventory mismatch</strong><small>CF-250 · WMS 6 / vị trí 0</small></div><b>HIGH</b></div>
   <div class="exception-row"><span class="exception-code amber">I4</span><div><strong>FEFO lot selection</strong><small>Granola · 2 lô khác hạn sử dụng</small></div><b>MED</b></div>
   <div class="exception-row"><span class="exception-code red">K2</span><div><strong>Label verification</strong><small>2 nhãn vận đơn tại Packing</small></div><b>HIGH</b></div>
  </section>
 </div>
 <section class="workspace-card process-board"><div class="workspace-card-head"><div><h3>Warehouse workflow</h3><span>Luồng đơn hàng qua các khu vực vận hành</span></div><span class="section-quiet">MULTI-SKU FULFILLMENT</span></div>
  <div class="warehouse-flow">
   <div class="warehouse-node done"><span>01</span>${appIcon('inbox')}<b>Inbound</b><small>Nhận hàng</small></div><i></i>
   <div class="warehouse-node active"><span>02</span>${appIcon('archive')}<b>Inventory</b><small>Tồn kho / Put-away</small></div><i></i>
   <div class="warehouse-node"><span>03</span>${appIcon('package')}<b>Picking</b><small>Nhặt hàng</small></div><i></i>
   <div class="warehouse-node"><span>04</span>${appIcon('box')}<b>Packing</b><small>Đóng gói</small></div><i></i>
   <div class="warehouse-node"><span>05</span>${appIcon('truck')}<b>Outbound</b><small>Bàn giao</small></div>
  </div>
 </section>
 <div class="control-bottom"><div><strong>Ca này có 6 điểm cần xác minh.</strong><span>Thao tác trực tiếp trên từng trạm; hệ thống sẽ ghi lại lỗi được chặn hoặc lọt qua kiểm soát.</span></div><button class="primary-action" data-start-shift>Vào khu vực vận hành <span>→</span></button></div>`;
}
function renderOpsProgress(){
 return `<div class="ops-progress">${workflowSteps.map((s,i)=>{const out=shiftState.outcomes[s.id],current=i===shiftState.step;return `<div class="ops-progress-item ${current?'current':''} ${out?'complete':''} ${out?.status==='escaped'?'escaped':''}"><span>${out?'✓':String(i+1).padStart(2,'0')}</span><b>${stepLabels[i]}</b></div>`}).join('')}</div>`;
}
function operationLayout(step,main,side){
 return `${appHeader(step.stage,step.title,'Đơn liên quan: '+step.order+' · Thực hiện thao tác tại trạm vận hành.') }
 <div class="ops-topline"><span>CA 048</span><span>TRẠM ${String(shiftState.step+1).padStart(2,'0')} / 06</span><button data-page="control">← Bảng điều hành</button></div>
 ${renderOpsProgress()}
 <div class="ops-layout"><section class="ops-main">${main}</section><aside class="ops-side">${side}</aside></div>`;
}
function renderInventoryTask(){
 const x=shiftState.scanWarnings.inventory||{};
 const main=`<div class="station-card"><div class="station-header"><div><span class="station-kicker">WMS · BIN INQUIRY</span><h2>Kiểm tra vị trí CF-250</h2></div><span class="station-tag">SKU CF-250</span></div>
 <div class="data-table"><div class="data-table-head"><span>VỊ TRÍ</span><span>WMS</span><span>THỰC TẾ</span><span>TRẠNG THÁI</span></div>
 <div class="data-table-row"><b>A-03-02</b><span>6 units</span><strong>${x.main?'0 units':'—'}</strong><em class="${x.main?'state-bad':'state-wait'}">${x.main?'MISMATCH':'CHƯA QUÉT'}</em></div>
 <div class="data-table-row"><b>B-01-04</b><span>0 units</span><strong>${x.overflow?'6 units':'—'}</strong><em class="${x.overflow?'state-good':'state-wait'}">${x.overflow?'FOUND':'CHƯA QUÉT'}</em></div></div>
 <div class="station-action-row"><button class="secondary-action" data-op="scan-main">${x.main?'✓ Đã quét A-03-02':'Quét vị trí A-03-02'}</button><button class="secondary-action" data-op="scan-overflow" ${!x.main?'disabled':''}>${x.overflow?'✓ Đã quét B-01-04':'Kiểm tra khu overflow'}</button></div>
 ${x.main&&!x.overflow?'<div class="system-alert danger"><b>WMS DISCREPANCY</b><span>Vị trí đang báo 6 đơn vị nhưng thực tế không có hàng. Cần kiểm tra khu vực lưu trữ khác trước khi release.</span></div>':''}
 ${x.overflow?'<div class="system-alert success"><b>ĐÃ TÌM THẤY HÀNG</b><span>6 đơn vị CF-250 đang ở B-01-04. Xác nhận vị trí mới để cập nhật WMS.</span></div>':''}
 <div class="station-footer"><button class="primary-action" data-op="inventory-update" ${!(x.main&&x.overflow)?'disabled':''}>Xác nhận số lượng & vị trí <span>↗</span></button><button class="danger-text-button" data-op="inventory-release">Release đơn với dữ liệu hiện tại</button></div>
 </div>`;
 const side=`<div class="side-card"><span class="side-kicker">ORDER RESERVATION</span><h3>DH-2408</h3><div class="side-product"><div class="product-thumb coffee">CF</div><div><b>Coffee Blend 250g</b><small>Yêu cầu: 1 đơn vị</small></div></div><div class="side-metric"><span>WMS available</span><b>6 units</b></div><div class="side-metric"><span>Physical confirmed</span><b>${x.overflow?'6 units':x.main?'0 units':'Chưa kiểm tra'}</b></div><div class="side-divider"></div><div class="risk-context"><span>I1 · GHOST INVENTORY</span><strong>336 RPN</strong><small>S 8 · O 6 · D 7</small></div></div>
 <div class="side-card compact"><span class="side-kicker">CONTROL POINT</span><p>Không release đơn dựa trên số tồn hệ thống khi vị trí thực tế chưa được xác minh.</p></div>`;
 return operationLayout(workflowSteps[0],main,side);
}
function renderFefoTask(){
 const selected=shiftState.scanWarnings.fefo||'';
 const main=`<div class="station-card"><div class="station-header"><div><span class="station-kicker">WMS · LOT ALLOCATION</span><h2>Chọn lô Granola 500g</h2></div><span class="station-tag">DH-2412</span></div>
 <div class="lot-grid">
  <article class="lot-card ${selected==='old'?'selected safe':''}"><div class="lot-top"><span class="lot-id">LOT G-2409</span><span class="lot-expiry urgent">HSD SỚM HƠN</span></div><strong>12 hộp</strong><span>Hạn sử dụng: 15/12/2026</span><button class="secondary-action" data-op="lot-old">Chọn lô G-2409</button></article>
  <article class="lot-card ${selected==='new'?'selected warning':''}"><div class="lot-top"><span class="lot-id">LOT G-2411</span><span class="lot-expiry">HẠN XA HƠN</span></div><strong>18 hộp</strong><span>Hạn sử dụng: 30/03/2027</span><button class="secondary-action" data-op="lot-new">Chọn lô G-2411</button></article>
 </div>
 ${selected==='new'?'<div class="system-alert danger"><b>FEFO OVERRIDE WARNING</b><span>WMS đề xuất G-2409 vì có hạn sử dụng sớm hơn. Nếu tiếp tục chọn G-2411, lô gần hết hạn sẽ tiếp tục nằm trong kho.</span><div class="alert-actions"><button class="primary-action" data-op="fefo-apply">Áp dụng đề xuất G-2409</button><button class="danger-text-button" data-op="fefo-override">Duyệt override G-2411</button></div></div>':''}
 <div class="station-footer"><span class="inline-hint">Đơn cần lấy: 1 hộp · Rule: FEFO</span></div></div>`;
 const side=`<div class="side-card"><span class="side-kicker">ORDER LINE</span><h3>DH-2412</h3><div class="side-product"><div class="product-thumb granola">G</div><div><b>Granola 500g</b><small>1 hộp · có quản lý hạn dùng</small></div></div><div class="side-metric"><span>Lô gần hết hạn</span><b>15/12/2026</b></div><div class="side-metric"><span>Lô còn lại</span><b>30/03/2027</b></div><div class="side-divider"></div><div class="risk-context"><span>I4 · FIFO / FEFO FAILURE</span><strong>256 RPN</strong><small>S 8 · O 4 · D 8</small></div></div><div class="side-card compact"><span class="side-kicker">CONTROL POINT</span><p>WMS ưu tiên lô có hạn sử dụng sớm hơn; nhân viên chỉ override khi có lý do được ghi nhận.</p></div>`;
 return operationLayout(workflowSteps[1],main,side);
}
function renderSecurityTask(){
 const sec=shiftState.security;
 const main=`<div class="station-card"><div class="station-header"><div><span class="station-kicker">ACCESS CONTROL · CAGE H-01</span><h2>Truy cập khu hàng giá trị cao</h2></div><span class="locked-pill">${sec.operator&&sec.approver&&sec.operator!==sec.approver?'READY TO VERIFY':'LOCKED'}</span></div>
 <div class="secure-zone"><div class="secure-graphic">${appIcon('warehouse')}<span>H-01</span></div><div><strong>High-value storage</strong><small>Tai nghe Bluetooth · 1 đơn vị cần lấy cho DH-2408</small></div></div>
 <div class="access-grid"><label>Người thao tác<select data-security-role="operator"><option value="">Chọn nhân viên</option><option value="An">Nguyễn Minh An</option><option value="Binh">Trần Quốc Bình</option><option value="Chau">Lê Thị Châu</option></select></label><label>Người xác nhận thứ hai<select data-security-role="approver"><option value="">Chọn người xác nhận</option><option value="An">Nguyễn Minh An</option><option value="Binh">Trần Quốc Bình</option><option value="Chau">Lê Thị Châu</option></select></label></div>
 <div class="station-footer"><button class="primary-action" data-op="security-verify">Xác thực & mở khu vực <span>↗</span></button><button class="danger-text-button" data-op="security-bypass">Mở trực tiếp không ghi nhận</button></div></div>`;
 const side=`<div class="side-card"><span class="side-kicker">SECURITY LOG</span><h3>H-01 Access</h3><div class="access-log"><span class="log-dot"></span><div><b>Yêu cầu truy cập</b><small>DH-2408 · 1 Bluetooth Headset</small></div><em>WAITING</em></div><div class="access-log"><span class="log-dot ${sec.operator?'active':''}"></span><div><b>Operator</b><small>${sec.operator||'Chưa xác thực'}</small></div></div><div class="access-log"><span class="log-dot ${sec.approver?'active':''}"></span><div><b>Second approval</b><small>${sec.approver||'Chưa xác thực'}</small></div></div><div class="side-divider"></div><div class="risk-context"><span>I3 · INTERNAL SHRINKAGE</span><strong>243 RPN</strong><small>S 9 · O 3 · D 9</small></div></div><div class="side-card compact"><span class="side-kicker">CONTROL POINT</span><p>Hàng giá trị cao cần hai lớp xác nhận và lịch sử truy cập có thể truy xuất.</p></div>`;
 return operationLayout(workflowSteps[2],main,side);
}
function renderPickingTask(){
 const warning=shiftState.scanWarnings.picking;
 const main=`<div class="station-card"><div class="station-header"><div><span class="station-kicker">PDA · PICKING TASK</span><h2>Pick list · DH-2408</h2></div><span class="station-tag">TOTE T-008</span></div>
 <div class="pick-request"><div><span>SKU CẦN LẤY</span><strong>CF-250</strong><small>Coffee Blend · 250g · Qty 1</small></div><div class="pick-request-qty"><b>01</b><small>UNIT</small></div></div>
 <div class="shelf-heading"><b>BIN A-03-02 · SẢN PHẨM TRÊN KỆ</b><span>Chọn sản phẩm để quét</span></div>
 <div class="sku-shelf">
  <article class="sku-item"><div class="sku-visual coffee">CF<span>250g</span></div><div class="sku-info"><strong>CF-250</strong><small>Coffee Blend 250g</small><em class="sku-match">MATCH SKU</em></div><button class="scan-button" data-op="scan-cf250">Quét mã</button></article>
  <article class="sku-item"><div class="sku-visual coffee alt">CF<span>500g</span></div><div class="sku-info"><strong>CF-500</strong><small>Coffee Blend 500g</small><em class="sku-mismatch">SIMILAR SKU</em></div><button class="scan-button" data-op="scan-cf500">Quét mã</button></article>
 </div>
 ${warning?'<div class="system-alert danger"><b>BARCODE MISMATCH · PICK BLOCKED</b><span>PDA nhận CF-500 nhưng đơn yêu cầu CF-250. Sản phẩm chưa được đưa vào tote. Hãy quét đúng SKU hoặc thử override thủ công.</span></div>':''}
 <div class="station-footer"><button class="danger-text-button" data-op="pick-bypass">Bỏ qua bước quét & xác nhận CF-500</button></div></div>`;
 const side=`<div class="side-card"><span class="side-kicker">PICKING TOTE</span><h3>T-008</h3><div class="tote-visual">${appIcon('package')}<strong>0 / 1</strong><small>Chưa có sản phẩm được xác nhận</small></div><div class="side-metric"><span>SKU yêu cầu</span><b>CF-250</b></div><div class="side-metric"><span>Vị trí</span><b>A-03-02</b></div><div class="side-divider"></div><div class="risk-context"><span>P1 · WRONG SKU</span><strong>288 RPN</strong><small>S 8 · O 6 · D 6</small></div></div><div class="side-card compact"><span class="side-kicker">POKA-YOKE</span><p>PDA đối chiếu SKU theo đơn và chặn mã không khớp trước khi xác nhận Picking.</p></div>`;
 return operationLayout(workflowSteps[3],main,side);
}
function renderPackingTask(){
 const warning=shiftState.scanWarnings.packing;
 const main=`<div class="station-card"><div class="station-header"><div><span class="station-kicker">PACKING STATION · P-04</span><h2>Đóng gói & xác nhận nhãn</h2></div><span class="station-tag">BENCH 04</span></div>
 <div class="packing-order"><div><span>ĐƠN ĐANG ĐÓNG GÓI</span><strong>DH-2408</strong></div><div><span>KIỆN</span><strong>PKG-2408-01</strong></div><div><span>THÀNH PHẦN</span><strong>02 sản phẩm</strong></div></div>
 <div class="label-heading"><b>NHÃN VẬN ĐƠN TRONG KHAY</b><span>Quét đúng nhãn cho kiện hiện tại</span></div>
 <div class="label-list"><button class="label-ticket expected" data-op="label-right"><span class="label-icon">${appIcon('truck')}</span><span><b>VẬN ĐƠN DH-2408</b><small>Carrier · Standard Express</small></span><em>ĐÚNG ĐƠN</em></button><button class="label-ticket" data-op="label-wrong"><span class="label-icon">${appIcon('truck')}</span><span><b>VẬN ĐƠN DH-2415</b><small>Carrier · Standard Express</small></span><em>ĐƠN KHÁC</em></button></div>
 ${warning?'<div class="system-alert danger"><b>LABEL MISMATCH · SHIPMENT BLOCKED</b><span>Nhãn DH-2415 không khớp với kiện DH-2408. Không được bàn giao kiện khi mã đơn và nhãn chưa trùng khớp.</span></div>':''}
 <div class="station-footer"><button class="danger-text-button" data-op="label-bypass">Dán nhãn đang chọn không đối chiếu</button></div></div>`;
 const side=`<div class="side-card"><span class="side-kicker">PACKING CHECKLIST</span><h3>DH-2408</h3><div class="check-row"><span class="check-mark">✓</span><div><b>SKU & số lượng</b><small>2 sản phẩm đã xác nhận</small></div></div><div class="check-row"><span class="check-mark">✓</span><div><b>Quy cách đóng gói</b><small>Đã kiểm tra</small></div></div><div class="check-row ${warning?'check-error':''}"><span class="check-mark">${warning?'!':'○'}</span><div><b>Mã vận đơn</b><small>${warning?'Có nhãn không khớp':'Chờ quét xác nhận'}</small></div></div><div class="side-divider"></div><div class="risk-context"><span>K2 · WRONG SHIPPING LABEL</span><strong>288 RPN</strong><small>S 9 · O 4 · D 8</small></div></div><div class="side-card compact"><span class="side-kicker">CONTROL POINT</span><p>Một bàn – một đơn; quét đối chiếu mã đơn và mã vận đơn trước Outbound.</p></div>`;
 return operationLayout(workflowSteps[4],main,side);
}
function renderOutboundTask(){
 const main=`<div class="station-card"><div class="station-header"><div><span class="station-kicker">OUTBOUND · DISPATCH QUEUE</span><h2>Điều phối trước giờ xe lấy hàng</h2></div><span class="station-tag cutoff">CUT-OFF 21:00</span></div>
 <div class="dispatch-alert"><div>${appIcon('alert')}</div><section><b>DH-2408 còn 7 phút đến cut-off</b><span>Đơn cần ưu tiên hoàn tất Manifest và bàn giao trước 21:00.</span></section><strong>07:00</strong></div>
 <div class="dispatch-table"><div class="dispatch-table-head"><span>ĐƠN HÀNG</span><span>SLA</span><span>TRẠNG THÁI</span></div>
 <div class="dispatch-row urgent-row"><b>DH-2408</b><span class="sla-time">21:00 · GẦN HẠN</span><em>ƯU TIÊN</em></div>
 <div class="dispatch-row"><b>DH-2412</b><span>21:30</span><em>ĐANG CHỜ</em></div>
 <div class="dispatch-row"><b>DH-2415</b><span>22:00</span><em>ĐANG CHỜ</em></div></div>
 <div class="station-footer"><button class="primary-action" data-op="dispatch-priority">Ưu tiên DH-2408 lên chuyến 21:00 <span>↗</span></button><button class="danger-text-button" data-op="dispatch-fifo">Giữ hàng đợi FIFO hiện tại</button></div></div>`;
 const side=`<div class="side-card"><span class="side-kicker">DISPATCH BAY</span><h3>DOCK 02</h3><div class="dock-visual"><div class="dock-truck">${appIcon('truck')}</div><div><b>Xe lấy hàng</b><small>Standard Express · 21:00</small></div></div><div class="side-metric"><span>Manifest</span><b>2 / 3 đơn</b></div><div class="side-metric"><span>Đơn cần ưu tiên</span><b class="urgent-text">DH-2408</b></div><div class="side-divider"></div><div class="risk-context"><span>P4 · SLA BREACH</span><strong>252 RPN</strong><small>S 7 · O 6 · D 6</small></div></div><div class="side-card compact"><span class="side-kicker">CONTROL POINT</span><p>WMS cảnh báo gần cut-off và điều phối đơn theo cam kết SLA, không chỉ theo thứ tự hàng đợi.</p></div>`;
 return operationLayout(workflowSteps[5],main,side);
}
function renderOperations(){
 if(shiftState.step>=workflowSteps.length)return renderShiftReport();
 const views=[renderInventoryTask,renderFefoTask,renderSecurityTask,renderPickingTask,renderPackingTask,renderOutboundTask];
 return views[shiftState.step]();
}
function handleWarehouseAction(op,el){
 const warn=shiftState.scanWarnings;
 switch(op){
  case 'scan-main':warn.inventory={...(warn.inventory||{}),main:true};appToast('A-03-02: thực tế không có hàng');renderApp();break;
  case 'scan-overflow':warn.inventory={...(warn.inventory||{}),overflow:true};appToast('Đã tìm thấy 6 đơn vị ở B-01-04');renderApp();break;
  case 'inventory-update':if(warn.inventory?.main&&warn.inventory?.overflow)completeStep('controlled','Đã kiểm kê khu overflow, tìm thấy 6 đơn vị và cập nhật vị trí B-01-04 trên WMS.',{detected:true});break;
  case 'inventory-release':completeStep('escaped','Release đơn theo WMS khi chưa xác minh vị trí; nhân viên đến kệ trống, đơn bị treo và dữ liệu tồn kho tiếp tục sai lệch.');break;
  case 'lot-old':completeStep('controlled','Đã phân bổ lô G-2409 có hạn sử dụng sớm hơn theo FEFO.');break;
  case 'lot-new':warn.fefo='new';renderApp();break;
  case 'fefo-apply':completeStep('controlled','WMS đề xuất và nhân viên xác nhận xuất lô G-2409 trước; lô gần hạn được luân chuyển đúng thứ tự.',{detected:true});break;
  case 'fefo-override':completeStep('escaped','Override chọn lô G-2411 dù G-2409 có hạn sớm hơn; lô gần hết hạn tiếp tục lưu kho.');break;
  case 'security-verify':{const {operator,approver}=shiftState.security;if(!operator||!approver){appToast('Cần chọn đủ người thao tác và người xác nhận');return}if(operator===approver){appToast('Không thể dùng cùng một người cho hai lớp xác nhận');return}completeStep('controlled','Đã xác thực hai nhân sự khác nhau, mở Cage H-01 và ghi lại lượt truy cập.');break}
  case 'security-bypass':completeStep('escaped','Khu H-01 được mở không có xác thực kép và không có log đầy đủ; khi thiếu hàng, khó truy nguyên người và thời điểm tiếp cận.');break;
  case 'scan-cf500':warn.picking=true;appToast('PDA chặn CF-500: sai SKU theo đơn');renderApp();break;
  case 'scan-cf250':completeStep('controlled',warn.picking?'PDA đã chặn lần quét nhầm CF-500; sau đó nhân viên quét đúng CF-250 và xác nhận vào tote.':'Nhân viên quét đúng CF-250 và xác nhận số lượng 1 vào tote.',{detected:Boolean(warn.picking)});break;
  case 'pick-bypass':completeStep('escaped','Bỏ qua đối chiếu Barcode và đưa CF-500 vào tote cho đơn yêu cầu CF-250; lỗi nhặt sai SKU đi tiếp sang Sorting.');break;
  case 'label-wrong':warn.packing=true;appToast('PDA chặn nhãn DH-2415 cho kiện DH-2408');renderApp();break;
  case 'label-right':completeStep('controlled',warn.packing?'Hệ thống đã chặn nhãn DH-2415 không khớp; nhân viên quét nhãn DH-2408 đúng với kiện.':'Mã vận đơn DH-2408 được quét và đối chiếu khớp với kiện PKG-2408-01.',{detected:Boolean(warn.packing)});break;
  case 'label-bypass':completeStep('escaped','Dán nhãn không đối chiếu; nhãn của đơn khác có thể đi cùng kiện DH-2408 sang Outbound.');break;
  case 'dispatch-priority':completeStep('controlled','WMS đánh dấu đơn gần cut-off, DH-2408 được ưu tiên lên Manifest và bàn giao trước 21:00.');break;
  case 'dispatch-fifo':completeStep('escaped','Giữ nguyên thứ tự hàng đợi dù DH-2408 còn 7 phút đến cut-off; đơn có nguy cơ trễ SLA và lỡ chuyến xe.');break;
 }
}
function renderShiftReport(){
 if(workflowSteps.some(s=>!shiftState.outcomes[s.id]))return '<div class="workspace-heading"><div><div class="eyebrow">SHIFT PERFORMANCE REPORT</div><h1>Báo cáo ca</h1><p>Hoàn tất các tác vụ vận hành để xem kết quả kiểm soát.</p></div></div><section class="workspace-card empty-report"><div class="empty-report-mark">'+appIcon('clipboard')+'</div><h2>Ca vận hành chưa hoàn tất</h2><p>Báo cáo sẽ tổng hợp các lỗi đã phát sinh, lỗi được phát hiện và điểm kiểm soát đã hoạt động.</p><button class="primary-action" data-page="operations">Tiếp tục vận hành <span>→</span></button></section>';
 const rows=workflowSteps.map(s=>({step:s,out:shiftState.outcomes[s.id]}));
 const escaped=rows.filter(x=>x.out?.status==='escaped'),detected=rows.filter(x=>x.out?.status==='controlled'&&x.out?.detected),controlled=rows.filter(x=>x.out?.status==='controlled'&&!x.out?.detected);
 return `${appHeader('SHIFT PERFORMANCE REPORT','Báo cáo ca vận hành','Kết quả xử lý theo từng điểm kiểm soát trong kho.')}
 <section class="report-hero"><div><span>SHIFT 048 · PEAK SALE</span><h2>${escaped.length===0?'Không có lỗi nào lọt qua.':escaped.length+' lỗi đã lọt qua kiểm soát.'}</h2><p>${controlled.length} tác vụ hoàn tất · ${detected.length} lỗi được phát hiện và chặn · ${escaped.length} lỗi lọt qua.</p></div><div class="report-score"><strong>${controlled.length+detected.length}/6</strong><span>ĐIỂM KIỂM SOÁT ĐẠT</span></div></section>
 <div class="report-kpis"><article><b>${controlled.length+detected.length}</b><span>Kiểm soát thành công</span></article><article><b>${detected.length}</b><span>Lỗi được phát hiện</span></article><article><b>${escaped.length}</b><span>Lỗi lọt qua</span></article></div>
 <section class="workspace-card report-table"><div class="workspace-card-head"><div><h3>Failure mode review</h3><span>Đối chiếu diễn biến thực tế trong ca với FMEA</span></div><b>06 FAILURE MODES</b></div>
 ${rows.map(x=>{const o=x.out,st=o.status;return `<article class="report-row ${st}"><div class="report-row-top"><span class="report-code">${x.step.code}</span><b>${x.step.title}</b><span class="report-state ${st}">${st==='escaped'?'LỌT QUA':o.detected?'ĐÃ PHÁT HIỆN & CHẶN':'ĐÃ KIỂM SOÁT'}</span></div><p>${o.details}</p><div class="report-row-bottom"><span>S ${x.step.scores.s} · O ${x.step.scores.o} · D ${x.step.scores.d}</span><strong>RPN ${x.step.rpn}</strong></div></article>`}).join('')}
 </section>
 <section class="report-takeaway"><div>${appIcon('chart')}</div><div><strong>Điểm mấu chốt của ca này</strong><p>${escaped.length?'Một lỗi có thể đi qua nhiều công đoạn nếu điểm kiểm soát bị bỏ qua. FMEA giúp gắn từng Failure Mode với hậu quả, mức ưu tiên và biện pháp chặn cụ thể.':'Các chốt kiểm soát được đặt đúng điểm phát sinh có thể phát hiện hoặc ngăn lỗi trước khi đơn hàng rời kho.'}</p></div></section>
 <div class="report-actions"><button class="primary-action" data-restart>Chạy ca mới <span>↻</span></button><button class="secondary-action" data-page="control">Về bảng điều hành</button></div>`;
}
