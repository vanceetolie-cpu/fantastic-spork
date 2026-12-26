"use strict";
const el=(id)=>document.getElementById(id);
const html=(value)=>String(value??"—").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const normalize=(value)=>String(value??"").normalize("NFKC").toLowerCase().replace(/[\s‐‑‒–—−-]/g,"");
const normalizeSearch=value=>normalize(String(value??"").normalize("NFKC").toLowerCase().replace(/[µμ]/g,"u").replace(/[×*]/g,"x").replace(/ω/g,"ohm").normalize("NFD").replace(/\p{M}/gu,"").replace(/[đ]/g,"d").replace(/[,，;；]/g,""));
function matchesSearch(row,terms,mode){
  return terms.every(raw=>{
    const term=normalizeSearch(raw);
    const code=normalize(raw);
    const partMatch=row.kind!=="personal"&&/^\d{10}$/.test(code)?row.partKey===code:row.partKey.startsWith(code);
    if(mode==="part")return partMatch;
    if(mode==="spec")return row.specSearch.includes(term);
    if(mode==="maker")return row.makerSearch.includes(term);
    if(numeric.test(raw)&&code.length===10)return partMatch||row.makerSearch.includes(term);
    return partMatch||row.search.includes(term)||row.specSearch.includes(term)||row.makerSearch.includes(term);
  });
}
const numeric=/^\d+(?:[-‐‑‒–—−]\d*)*$/;
const pageSize=14;
const locales=["zh-CN","en","vi"];
const text={
  catalogPhoto:["供应商参考图","Supplier reference image","Ảnh tham khảo từ nhà cung cấp"],
  addPhoto:["补拍实物照片","Add material photo","Bổ sung ảnh thực tế"],
  replacePhoto:["更换照片","Replace photo","Thay ảnh"],
  appendPhoto:["添加照片","Add another photo","Thêm ảnh"],
  prevPhoto:["上一张","Previous photo","Ảnh trước"],
  nextPhoto:["下一张","Next photo","Ảnh sau"],
  photoCount:["共 {n} 张照片","{n} photos","{n} ảnh"],
  photo_changed:["照片已更新，请刷新后再更换。","The photo has changed. Refresh before replacing it.","Ảnh đã thay đổi. Hãy tải lại trang trước khi thay ảnh."],
  makerChoice:["厂家料号","Manufacturer part number","Mã linh kiện của nhà sản xuất"],
  takePhoto:["拍照","Take photo","Chụp ảnh"],
  choosePhoto:["从相册选择","Choose from gallery","Chọn từ thư viện ảnh"],
  photoPreview:["照片预览","Photo preview","Xem trước ảnh"],
  savePhoto:["保存照片","Save photo","Lưu ảnh"],
  showCode:["显示手机上传码","Show mobile upload code","Hiện mã tải ảnh"],
  hideCode:["隐藏上传码","Hide code","Ẩn mã"],
  codeUnavailable:["无法获取上传码，请查看电脑上的查询服务窗口。","Check the query server window on this computer for the code.","Hãy xem mã trong cửa sổ máy chủ tra cứu trên máy tính này."],
  uploadCode:["手机上传码","Mobile upload code","Mã tải ảnh"],
  codeHint:["请向主机管理员获取 8 位上传码。保存成功后，本标签页会记住上传码。","Ask the host administrator for the 8-digit code. This tab remembers it after a successful upload.","Xin quản trị viên máy chủ mã gồm 8 chữ số. Thẻ này sẽ nhớ mã sau khi tải ảnh thành công."],
  enterCode:["请输入 8 位上传码。","Enter the 8-digit upload code.","Hãy nhập mã tải ảnh gồm 8 chữ số."],
  photo_code:["上传码有误或已更换，请向主机管理员确认。","The code is incorrect or has changed. Check with the host administrator.","Mã không đúng hoặc đã thay đổi. Hãy hỏi quản trị viên máy chủ."],
  photo_limited:["尝试次数过多，请 1 分钟后重试。","Too many attempts. Try again in one minute.","Bạn đã thử quá nhiều lần. Hãy thử lại sau một phút."],
  photo_denied:["请从电脑显示的局域网地址重新打开查询页。","Reopen the query page using the LAN address shown on the host computer.","Mở lại trang tra cứu bằng địa chỉ mạng nội bộ hiển thị trên máy chủ."],
  preparingPhoto:["正在处理照片…","Preparing photo…","Đang xử lý ảnh…"],
  savingPhoto:["正在保存…","Saving…","Đang lưu…"],
  photoSaved:["已保存到电脑：{file}","Saved to the computer: {file}","Đã lưu vào máy tính: {file}"],
  photo_exists:["已有同事补图，请刷新查看。","A photo has already been added. Refresh to see it.","Ảnh đã được bổ sung. Hãy tải lại trang để xem."],
  photo_size:["照片需小于 1.5 MB。","The photo must be under 1.5 MB.","Ảnh phải nhỏ hơn 1,5 MB."],
  photo_part:["物料规格已变更，请刷新后重试。","The material specification changed. Refresh and try again.","Quy cách vật liệu đã thay đổi. Hãy tải lại và thử lại."],
  photo_format:["无法读取这张照片，请重拍或从相册选择另一张。","Could not read this photo. Retake it or choose another image.","Không đọc được ảnh. Hãy chụp lại hoặc chọn ảnh khác."],
  photo_maker:["请检查厂家料号。","Check the manufacturer part number.","Hãy kiểm tra mã linh kiện của nhà sản xuất."],
  photo_failed:["保存失败，请检查电脑连接后重试。","Could not save. Check the connection to the computer and try again.","Không lưu được. Hãy kiểm tra kết nối với máy tính và thử lại."],
  brand:["桦力科技","Huali Technology","Công nghệ Huali"],
  title:["桦力 BOM","Huali BOM","BOM Huali"],
  language:["语言","Language","Ngôn ngữ"],
  stats:["目录统计","Catalog totals","Thống kê danh mục"],
  models:["机型","Models","Dòng máy"],
  list:["物料清单","Materials","Danh sách vật tư"],
  modelCount:["机型 BOM","Model BOMs","BOM theo dòng máy"],
  partCount:["工程料号","Engineering part numbers","Mã vật tư kỹ thuật"],
  all:["全部工程 BOM","All engineering BOMs","Tất cả BOM kỹ thuật"],
  personal:["自用物料","Supplementary materials","Vật tư bổ sung"],
  smtIssue:["SMT 发料单","SMT issue list","Phiếu xuất vật tư SMT"],
  issue:["生产发料单","Production issue list","Phiếu xuất vật tư sản xuất"],
  component:["组件","Assembly","Cụm lắp ráp"],
  components:["全部组件","All assemblies","Tất cả cụm lắp ráp"],
  componentFilter:["筛选组件","Filter by assembly","Lọc theo cụm lắp ráp"],
  finished:["成品","Finished unit","Thành phẩm"],
  system:["整机","System assembly","Cụm máy hoàn chỉnh"],
  modelNumber:["机种号","Model number","Mã dòng máy"],
  searchMode:["搜索范围","Search field","Phạm vi tìm kiếm"],
  searchModeAll:["全部字段","All fields","Tất cả"],
  searchModePart:["料号","Part number","Mã vật tư"],
  searchModeSpec:["规格 / 描述","Specification / description","Quy cách / mô tả"],
  searchModeMaker:["厂家 / 厂家型号","Manufacturer / MPN","Hãng / mã hãng"],
  searchLabel:["搜索物料","Search materials","Tìm vật tư"],
  search:["搜索料号、规格、厂家或厂家型号","Part number, specification, manufacturer or MPN","Mã vật tư, quy cách, hãng hoặc mã hãng"],
  searchAll:["搜索料号、规格、厂家、厂家型号或文件名","Part number, specification, manufacturer, MPN or filename","Mã vật tư, quy cách, hãng, mã hãng hoặc tên tệp"],
  searchPersonal:["搜索文件名或备注","Filename or note","Tên tệp hoặc ghi chú"],
  part:["料号与描述","Part number and description","Mã và mô tả vật tư"],
  file:["文件名与备注","Filename and note","Tên tệp và ghi chú"],
  photo:["照片","Photo","Ảnh"],
  rev:["REV","Rev.","Phiên bản"],
  quantity:["用量","Quantity","Định mức"],
  requested:["要求数量","Requested quantity","Số lượng yêu cầu"],
  actual:["实际数量","Actual quantity","Số lượng thực tế"],
  level:["层级","Level","Cấp BOM"],
  parent:["父件","Parent assembly","Cụm cha"],
  reference:["位号","Ref. designator","Vị trí linh kiện"],
  note:["备注","Note","Ghi chú"],
  previous:["上一页","Previous","Trang trước"],
  next:["下一页","Next","Trang sau"],
  range:["第 {from}–{to} 条，共 {total} 条","{from}–{to} of {total} results","{from}–{to} trên {total} kết quả"],
  zero:["共 0 条","0 results","0 kết quả"],
  empty:["没有符合条件的物料。","No matching materials.","Không tìm thấy vật tư phù hợp."],
  detail:["物料详情","Material details","Chi tiết vật tư"],
  select:["请选择物料。","Select a material.","Chọn một vật tư."],
  realPhoto:["实物照片","Material photo","Ảnh thực tế"],
  noPhoto:["暂无实物照片","No photo available","Chưa có ảnh thực tế"],
  zoom:["放大照片","Enlarge photo","Phóng to ảnh"],
  close:["关闭","Close","Đóng"],
  manufacturers:["制造商与厂家料号","Manufacturers and part numbers","Nhà sản xuất và mã linh kiện"],
  whereUsed:["查同料号的机型","Find models using this part","Xem dòng máy dùng mã này"],
  loadError:["暂时无法读取物料，请刷新重试。","Materials could not load. Refresh to try again.","Chưa thể tải dữ liệu vật tư. Hãy tải lại trang."],
  黑色:["黑色","Black","Đen"],
  白色:["白色","White","Trắng"],
  粉色:["粉色","Pink","Hồng"],
  紫色:["紫色","Purple","Tím"],
  绿色:["绿色","Green","Xanh lá"]
};
const languageKey="huali-bom-language";
let language=locales[0];
try{
  const saved=localStorage.getItem(languageKey);
  if(locales.includes(saved))language=saved;
}catch{}
const t=(key)=>text[key][locales.indexOf(language)];
const vietnameseRemarks={
  "成品装箱":"Đóng thùng thành phẩm",
  "成品机":"Máy thành phẩm",
  "黑色充电器":"Bộ nguồn màu đen",
  "黑色网线":"Cáp mạng màu đen",
  "外箱贴纸":"Tem thùng ngoài",
  "栈板贴纸":"Tem pallet",
  "白色方形贴纸":"Tem vuông màu trắng",
  "外箱":"Thùng carton ngoài",
  "隔板":"Tấm ngăn",
  "卡板":"Tấm chia ngăn",
  "栈板":"Pallet",
  "保护围膜":"Màng quấn bảo vệ",
  "天地盖":"Nắp trên và nắp đáy",
  "上盖黑色":"Nắp trên màu đen",
  "底壳黑色":"Vỏ đáy màu đen",
  "Telo黑色功能按键":"Phím chức năng Telo màu đen",
  "下盖黑色翻页按键":"Nút chuyển trang màu đen ở nắp dưới",
  "Telo黑色硅胶圈":"Vòng silicone Telo màu đen",
  "保护膜贴纸":"Tem dán màng bảo vệ",
  "保护膜":"Màng bảo vệ",
  "喇叭":"Loa",
  "FCC贴纸":"Tem FCC",
  "喇叭插口":"Cổng kết nối loa",
  "电话插口":"Cổng điện thoại",
  "USB插口":"Cổng USB",
  "网线插口":"Cổng mạng",
  "电源插口":"Cổng nguồn",
  "侧面按键":"Nút bên hông",
  "正面按键":"Nút mặt trước",
  "晶振":"Thạch anh dao động",
  "电容":"Tụ điện",
  "电阻":"Điện trở",
  "电感":"Cuộn cảm",
  "共模滤波器":"Bộ lọc nhiễu đồng pha",
  "磁珠":"Hạt ferrite",
  "变压器":"Biến áp",
  "滤波器":"Bộ lọc",
  "晶体管":"Transistor",
  "二极管":"Điốt",
  "发光二极管":"Điốt phát quang (LED)",
  "集成电路":"Mạch tích hợp (IC)",
  "屏蔽框":"Khung chắn nhiễu",
  "P/N贴纸":"Tem mã linh kiện (P/N)",
  "MAC贴纸":"Tem MAC",
  "DECT贴纸":"Tem DECT",
  "PCB板":"Bảng mạch in (PCB)",
  "保险丝":"Cầu chì",
  "成品箱":"Thùng thành phẩm",
  "白色充电器":"Bộ nguồn màu trắng",
  "白色网线":"Cáp mạng màu trắng",
  "上盖白色":"Nắp trên màu trắng",
  "下盖白色":"Nắp dưới màu trắng",
  "Telo白色功能按键":"Phím chức năng Telo màu trắng",
  "Telo白色硅胶圈":"Vòng silicone Telo màu trắng",
  "警示贴纸":"Tem cảnh báo",
  "WiFi 天线":"Ăng-ten Wi-Fi",
  "Telo FCC贴纸":"Tem FCC của Telo",
  "连接器":"Đầu nối",
  "螺丝":"Vít",
  "贴纸":"Tem dán",
  "HANDSET":"Tay nghe",
  "Screws and Anchors assemble into a labeled PE bag":"Đóng vít và tắc kê vào túi PE có dán nhãn",
  "Top Enclosure top right corner":"Góc trên bên phải của vỏ trên",
  "Top Enclosure bottom left corner":"Góc dưới bên trái của vỏ trên",
  "Top Enclosure top left corner":"Góc trên bên trái của vỏ trên",
  "-Qty 6 for bracket assembly -Qty 4 for Cheep PCBA":"6 chiếc cho cụm giá đỡ, 4 chiếc cho PCBA Cheep",
  "-Qty 6 for enclosure assembly - Qty 1 for battery door":"6 chiếc cho cụm vỏ, 1 chiếc cho nắp ngăn pin",
  "For Cello PCBA":"Dùng cho PCBA Cello",
  "Load to J1200 M.2 Key B Connector":"Lắp vào đầu nối J1200 M.2 Key B",
  "1 - to Pisces U.FL Coaxial (J201) 2 - to SunDial U.FL Coaxial ( J1004)":"1 – nối với đầu nối đồng trục U.FL của Pisces (J201); 2 – nối với đầu nối đồng trục U.FL của SunDial (J1004)",
  "6 screws for enclosure and 4 for Cheep":"6 vít cho vỏ, 4 vít cho Cheep",
  "6 screw for battery bracket and 1 for battery blocker":"6 vít cho giá đỡ pin và 1 vít cho chốt chặn pin",
  "Screws Cello and Pisces":"Vít dùng cho Cello và Pisces",
  "SunDial U.FL Coaxial (J1004)":"Đầu nối đồng trục U.FL của SunDial (J1004)",
  "RG255G Diversity MF4 Flex Antenna":"Ăng-ten dẻo MF4 cho nhánh Diversity của RG255G",
  "RG255G Main MF4 to SMA":"Đường chính (Main) của RG255G, từ MF4 đến SMA"
};
function vietnameseRemark(value){
  if(!value)return value;
  const normalized=value.trim().replace(/\s+/g," ");
  if(Object.hasOwn(vietnameseRemarks,normalized))return vietnameseRemarks[normalized];
  const ratio=normalized.match(/^(\d+)\s*(set\s+)?per\s+(\d+)(?:\s+(units?|handsets?|linx))?(?:\s*\(length:\s*([\d.]+)\s*m\s*\))?$/i);
  if(!ratio)return value;
  const [,count,set,total,unit,length]=ratio;
  const unitName=/^handset/i.test(unit)?" tay nghe":/^linx$/i.test(unit)?" thiết bị LINX":unit?" đơn vị":"";
  return count+(set?" bộ":"")+" trên mỗi "+total+unitName+
    (length?" (chiều dài: "+length.replace(".",",")+" m)":"");
}
const displayRemark=(value)=>language==="vi"?vietnameseRemark(value):value;
let state;
let rows=[];
let selectedModel="all";
let selectedSection="";
let selectedPart="";
let page=0;
let loadFailed=false;
function drawLanguage(){
  document.documentElement.lang=language;
  document.title=t("title");
  el("language").value=language;
  for(const button of el("mobile-languages").children){
    button.setAttribute("aria-pressed",String(button.lang===language));
  }
  for(const node of document.querySelectorAll("[data-text]"))node.textContent=t(node.dataset.text);
  for(const node of document.querySelectorAll("[data-label]"))node.setAttribute("aria-label",t(node.dataset.label));
  for(const node of document.querySelectorAll("[data-alt]"))node.alt=t(node.dataset.alt);
  if(loadFailed)message(t("loadError"),true);
}
function modelTitle(book){
  if(book.kind==="issue"){
    if(book.model==="smt-issue")return t("smtIssue");
    return book.model==="issue"?t("issue"):book.title;
  }
  return book.title.replace(/ (黑色|白色|粉色|紫色|绿色)$/,(_,color)=>" "+t(color));
}
function message(text,error=false){
  el("message").textContent=text;
  el("message").hidden=!text;
  el("message").classList.toggle("error",error);
}
function componentLabel(group){
  if(group.type==="issue")return group.id;
  return (group.id.startsWith("850-")?t("finished"):group.id.startsWith("110-")?t("system"):"PCBA")+" "+group.id;
}
function scope(model,section=""){
  selectedModel=model;selectedSection=section;selectedPart="";page=0;
  el("search").value="";el("search-mode").value="all";
  drawModels();drawRows();
}
function drawModels(){
  const openFamilies=new Set(Array.from(el("models").querySelectorAll("details[open]"),node=>node.dataset.family));
  const modelButton=book=>'<button type="button" data-model="'+html(book.model)+
    '" aria-current="'+(book.model===selectedModel)+'">'+html(book.title)+
    (book.root?'<small class="mono">'+html(book.root)+'</small>':"")+'</button>';
  const familyNames=[...new Set(state.books.filter(book=>book.kind==="bom").map(book=>book.family))];
  const view=familyNames.map((family,index)=>{
    const books=state.books.filter(book=>book.family===family);
    const open=openFamilies.has(family)||books.some(book=>book.model===selectedModel)||(!el("models").children.length&&index===0);
    return '<details class="family" data-family="'+html(family)+'"'+(open?" open":"")+
      '><summary>'+html(family)+'</summary>'+books.map(book=>modelButton({...book,title:modelTitle(book)})).join("")+'</details>';
  });
  const issues=state.books.filter(item=>item.kind==="issue");
  const personal={model:"personal",title:t("personal")};
  el("models").innerHTML=modelButton({model:"all",title:t("all")})+
    (state.personal?.length?modelButton(personal):"")+view.join("")+issues.map(issue=>modelButton({...issue,title:modelTitle(issue)})).join("");
  const book=state.books.find(item=>item.model===selectedModel);
  const personalView=selectedModel===personal.model;
  el("list-title").textContent=personalView?personal.title:book?modelTitle(book):t("all");
  el("search").placeholder=t(personalView?"searchPersonal":selectedModel==="all"?"searchAll":"search");
  el("rev-heading").textContent=t(book?.kind==="issue"?"modelNumber":"rev");
  el("component-heading").textContent=t(book?.kind==="issue"?"issue":"component");
  el("sections").innerHTML='<option value="">'+html(t("components"))+'</option>'+(book?.groups??[]).map(group=>
    '<option value="'+html(group.id)+'">'+html(componentLabel(group))+'</option>').join("");
  el("sections").value=selectedSection;
  el("sections").hidden=!book;
}

function drawCatalog(){
  el("metrics").innerHTML=[[state.stats.models,t("modelCount")],[state.stats.parts,t("partCount")]]
    .map(([v,label])=>"<div><dd>"+html(v)+"</dd><dt>"+html(label)+"</dt></div>").join("");
  drawModels();
  drawRows();
}

async function refresh(){
  const response=await fetch("./materials.json",{cache:"no-cache"});
  if(!response.ok)throw new Error(t("loadError"));
  uploadsAvailable=location.protocol==="http:"&&location.pathname==="/"&&response.headers.get("X-BOM-Photo-Upload")==="1";
  el("upload-access").hidden=!uploadsAvailable||location.hostname!=="127.0.0.1";
  state=await response.json();
  rows=state.books.flatMap(book=>book.groups.flatMap(group=>group.rows.map(row=>({
    ...row,uid:book.model+"|"+group.id+"|"+row.key, model:book.model, modelTitle:book.title,
    section:group.id, partKey:normalize(row.part), kind:group.type,
    specSearch:normalizeSearch([row.desc,row.label,row.note].join(" ")),
    makerSearch:normalizeSearch((row.mfr??[]).flatMap(x=>x.slice(0,2)).join(" ")),
    search:normalizeSearch([row.part,row.label,vietnameseRemark(row.label),row.note,vietnameseRemark(row.note),row.desc,
      row.ref,row.issue_model,group.id,...row.mfr.flatMap(x=>x.slice(0,3))].join(" ")),
  }))));
  rows.push(...(state.personal??[]).map(item=>({
    uid:"personal|"+item.name,model:"personal",kind:"personal",part:item.name,label:item.label,partKey:normalize(item.name),
    specSearch:normalizeSearch(item.label),makerSearch:"",search:normalizeSearch([item.name,item.label,vietnameseRemark(item.label)].join(" ")),photo:{url:item.url}
  })));
  drawCatalog();
}
const bomIconLabels = {
  "020": ["电路原理图图纸","Circuit schematic drawing","Bản vẽ sơ đồ nguyên lý"],
  "021": ["PCBA 装配资料包","PCBA assembly files","Bộ tài liệu lắp ráp PCBA"],
  "025": ["原理图设计源档","Schematic design source","Tệp nguồn thiết kế sơ đồ nguyên lý"],
  "080": ["安规认证资料","Safety and compliance documents","Tài liệu chứng nhận an toàn và tuân thủ"],
  "700": ["说明书与快速入门指南","Manual and quick start guide","Sách hướng dẫn và hướng dẫn nhanh"]
};

function bomIcon(row, detail=false) {
  const prefix = /^\d{3}(?=-)/.exec(row.kind==="personal"?"":row.part)?.[0];
  const labels = bomIconLabels[prefix];
  if (!labels) return "";
  const label = html(labels[locales.indexOf(language)]);
  const image = '<img src="./bom-icons/'+prefix+'.png" alt="'+(detail?"":label)+'">';
  return detail?'<div class="photo bom-doc">'+image+'<span>'+label+'</span></div>':
    '<span class="tn bom-doc">'+image+'</span>';
}

function drawRows(){
  const terms=el("search").value.normalize("NFKC").trim().split(/\s+/)
    .filter(raw=>normalizeSearch(raw));
  const mode=el("search-mode").value;
  const includePersonal=selectedModel==="all"&&terms.length>0;
  const filtered=rows.filter(row=>(selectedModel==="all"?
    row.kind==="bom"||(includePersonal&&row.kind==="personal"):row.model===selectedModel)&&
    (!selectedSection||row.section===selectedSection)&&
    matchesSearch(row,terms,mode));
  const personalColumns=selectedModel==="personal"||
    (filtered.length>0&&filtered.every(row=>row.kind==="personal"));
  el("part-heading").textContent=t(personalColumns?"file":"part");
  for(const id of ["rev-heading","qty-heading","component-heading"])el(id).hidden=personalColumns;
  el("rows").closest("table").classList.toggle("personal-list",personalColumns);
  const last=Math.max(0,Math.ceil(filtered.length/pageSize)-1);
  page=Math.min(last,page);
  const offset=page*pageSize;
  const visible=filtered.slice(offset,offset+pageSize);
  el("rows").innerHTML=visible.map(row=>'<tr data-row="'+html(row.uid)+'"><td>'+
    ((row.photo||row.catalogPhoto)?'<button type="button" class="tn" data-zoom aria-label="'+html(t(row.photo?"zoom":"catalogPhoto")+' · '+row.part)+'"><img src="'+html((row.photo??row.catalogPhoto).url)+'" alt=""></button>':bomIcon(row)||'<span class="none">—</span>')+
    '</td><td'+(row.kind==="personal"&&!personalColumns?' colspan="4"':"")+'><button class="part" type="button">'+html(row.part)+'</button>'+
    (row.kind==="personal"?(row.label?'<span class="describe">'+html(displayRemark(row.label))+'</span>':"")+'</td>':
    (row.label?' <span class="row-label">'+html(displayRemark(row.label))+'</span>':"")+'<span class="describe">'+html(row.desc)+'</span></td>'+
    '<td class="mono">'+html(row.kind==="issue"?row.issue_model:row.rev||"—")+'</td><td class="mono row-qty">'+html(row.qty)+'</td><td class="'+(row.kind==="issue"?"":"mono")+'">'+html(row.section)+
    (selectedModel==="all"?'<span class="describe">'+html(modelTitle({kind:row.kind,title:row.modelTitle}))+'</span>':"")+'</td>')+'</tr>').join("")
    ||'<tr><td class="empty muted" colspan="'+(personalColumns?2:5)+'">'+html(t("empty"))+'</td></tr>';
  el("page-status").textContent=visible.length?t("range").replace("{from}",offset+1)
    .replace("{to}",offset+visible.length).replace("{total}",filtered.length):t("zero");
  el("previous").disabled=page===0;
  el("next").disabled=page>=last;
  showDetail(visible.find(row=>row.uid===selectedPart)??visible[0]);
}

function showDetail(row,scroll=false){
  selectedPart=row?.uid??"";
  for(const element of el("rows").querySelectorAll("[data-row]"))element.classList.toggle("selected",element.dataset.row===selectedPart);
  const heading='<h2>'+html(t("detail"))+'</h2>';
  if(!row){el("detail").innerHTML=heading+'<p class="muted">'+html(t("select"))+'</p>';return;}
  const photo=row.photo??row.catalogPhoto;
  const photoButton=photo?'<button type="button" class="photo" id="enlarge" aria-label="'+html(t(row.photo?"zoom":"catalogPhoto"))+
    '"><img src="'+html(photo.url)+'" alt=""></button>':bomIcon(row,true)||'<div class="photo">'+html(t("noPhoto"))+'</div>';
  const name='<p class="mono part-id">'+html(row.part)+'</p>'+(row.label?'<h3>'+html(displayRemark(row.label))+'</h3>':"");
  if(row.kind==="personal"){
    el("detail").innerHTML=heading+photoButton+name;
    el("enlarge").addEventListener("click",()=>zoom(row));
    if(scroll&&matchMedia("(max-width:1120px)").matches)el("detail").scrollIntoView({block:"start"});
    return;
  }
  const fields=[["quantity",row.qty],["requested",row.request_qty],["actual",row.actual_qty],["modelNumber",row.issue_model],
    ["rev",row.rev],["level",row.level],["parent",row.parent],["reference",row.ref],["note",displayRemark(row.note)]];
  el("detail").innerHTML=heading+photoButton+
    (row.photo?.gallery?.length?'<p class="caption">'+html(t("photoCount").replace("{n}",row.photo.gallery.length+1))+'</p>':"")+
    (!row.photo&&row.catalogPhoto?'<p class="caption">'+html(t("catalogPhoto"))+' · <a target="_blank" rel="noopener noreferrer" href="'+
      html(photo.product_url)+'">'+html(photo.source)+'</a> · '+html(photo.mpn)+'</p>':"")+
    (row.photo?.mpn?'<p class="caption">'+html(row.photo.mpn)+'</p>':"")+
    name+'<p class="describe">'+html(row.desc)+'</p>'+
    '<dl class="kv">'+fields.filter(([,v])=>v!==""&&v!=null).map(([k,v])=>"<dt>"+html(t(k))+"</dt><dd>"+html(v)+"</dd>").join("")+"</dl>"+
    (row.mfr.length?'<h3>'+html(t("manufacturers"))+'</h3><ul>'+row.mfr.map(([maker,mpn,status,,ref,note])=>
      "<li>"+[maker,mpn,status,ref,displayRemark(note)].filter(Boolean).map(html).join(" · ")+"</li>").join("")+"</ul>":"")+
    '<div class="actions">'+
    (uploadsAvailable&&(row.kind==="bom"||!row.photo)&&/^\d{3}-\d{4}-\d{3}$/.test(row.part)?
      '<button type="button" id="add-mobile-photo" class="primary">'+html(t(row.photo?"replacePhoto":"addPhoto"))+'</button>':"")+
    (uploadsAvailable&&row.kind==="bom"&&row.photo&&/^\d{3}-\d{4}-\d{3}$/.test(row.part)?
      '<button type="button" id="append-mobile-photo">'+html(t("appendPhoto"))+'</button>':"")+
    (numeric.test(row.part)?'<button type="button" id="find-part">'+html(t("whereUsed"))+'</button>':"")+'</div>';
  el("enlarge")?.addEventListener("click",()=>zoom(row));
  el("add-mobile-photo")?.addEventListener("click",()=>openMobilePhoto(row));
  el("append-mobile-photo")?.addEventListener("click",()=>openMobilePhoto(row,true));
  el("find-part")?.addEventListener("click",()=>{
    scope("all");
    el("search").value=row.part;
    drawRows();
  });
  if(scroll&&matchMedia("(max-width:1120px)").matches)el("detail").scrollIntoView({block:"start"});
}

let galleryUrls=[],galleryIndex=0;
function displayGallery(){
  el("large-image").src=galleryUrls[galleryIndex];
  el("gallery-controls").hidden=galleryUrls.length<2;
  el("gallery-position").textContent=(galleryIndex+1)+" / "+galleryUrls.length;
  el("gallery-prev").disabled=galleryIndex===0;
  el("gallery-next").disabled=galleryIndex===galleryUrls.length-1;
}
el("gallery-prev").addEventListener("click",()=>{if(galleryIndex>0){galleryIndex--;displayGallery();}});
el("gallery-next").addEventListener("click",()=>{if(galleryIndex+1<galleryUrls.length){galleryIndex++;displayGallery();}});
function zoom(row){
  el("image-title").textContent=row.part+" · "+t(row.photo?"realPhoto":"catalogPhoto");
  const photo=row.photo??row.catalogPhoto;
  galleryUrls=[photo.url,...(photo.gallery??[])];
  galleryIndex=0;
  displayGallery();
  el("image-dialog").showModal();
}

let uploadsAvailable=false;
let uploadRow;
let uploadMakers=[];
let previewUrl;
let previewBlob;
let photoBusy=false;
let photoSaved=false;

const codeKey="huali-bom-upload-code";
const codePattern=/^[0-9]{8}$/;
// Keep POSTs on this local origin, including when the page uses no-referrer.
const localPost={method:"POST",mode:"same-origin",referrerPolicy:"same-origin",redirect:"error",cache:"no-store"};
let codeTimer;
function hideUploadCode(){
  clearTimeout(codeTimer);
  el("upload-code").textContent="";
  el("show-upload-code").dataset.text="showCode";
  el("show-upload-code").textContent=t("showCode");
}
el("show-upload-code").addEventListener("click",async()=>{
  if(!uploadsAvailable||location.hostname!=="127.0.0.1")return;
  if(el("upload-code").textContent){hideUploadCode();return;}
  const button=el("show-upload-code");
  button.disabled=true;
  try{
    const response=await fetch("/api/mobile-code",{...localPost,headers:{"X-BOM-Local-Request":"1"}});
    const result=await response.json();
    if(!response.ok||!codePattern.test(result.code))throw new Error();
    if(document.hidden)return;
    el("upload-code").textContent=result.code;
    button.dataset.text="hideCode";
    button.textContent=t("hideCode");
    codeTimer=setTimeout(hideUploadCode,30000);
    message("");
  }catch{message(t("codeUnavailable"),true);}
  finally{button.disabled=false;}
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)hideUploadCode();});
window.addEventListener("pagehide",hideUploadCode);

function photoStatus(key, filename=""){
  const status=el("mobile-photo-status");
  status.hidden=!key;
  status.textContent=key?t(key).replace("{file}",()=>filename):"";
}

function clearPreview(){
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  previewUrl=undefined;
  previewBlob=undefined;
  el("mobile-preview").removeAttribute("src");
  el("mobile-preview").hidden=true;
}

function photoControls(){
  el("mobile-photo-submit").disabled=photoBusy||photoSaved||!previewUrl;
  el("mobile-camera-button").disabled=photoBusy||photoSaved;
  el("mobile-gallery-button").disabled=photoBusy||photoSaved;
  el("mobile-maker").disabled=photoBusy||photoSaved;
  el("mobile-code").disabled=photoBusy||photoSaved;
  el("mobile-photo-dialog").querySelector(".close").disabled=photoBusy;
}

let appendingPhoto=false;
function openMobilePhoto(row, append=false){
  if(!uploadsAvailable)return;
  const code=el("mobile-code");
  code.value="";
  try{
    const saved=sessionStorage.getItem(codeKey);
    if(codePattern.test(saved))code.value=saved;
  }catch{}
  uploadRow=row;
  appendingPhoto=append;
  photoSaved=false;
  const specification=value=>value.toUpperCase().trim().replace(/\s+/g," ");
  uploadMakers=[...new Map(rows.filter(item=>item.part===row.part&&item.rev===row.rev&&
    specification(item.desc??"")===specification(row.desc))
    .flatMap(item=>item.mfr??[]).filter(([brand,mpn,status])=>brand&&mpn&&
      !["eol","do not use"].includes(status.toLowerCase()))
    .map(([brand,mpn])=>[JSON.stringify([brand,mpn]),[brand,mpn]])).values()];
  el("mobile-photo-title").textContent=t(append?"appendPhoto":row.photo?"replacePhoto":"addPhoto")+" · "+row.part;
  el("mobile-maker-field").hidden=append||uploadMakers.length<2;
  el("mobile-maker").replaceChildren(...uploadMakers.map(([brand,mpn],index)=>new Option(brand+" · "+mpn,index)));
  const currentMaker=uploadMakers.findIndex(([,mpn])=>mpn===row.photo?.mpn);
  if(currentMaker>=0)el("mobile-maker").value=String(currentMaker);
  clearPreview();
  photoStatus();
  photoControls();
  el("mobile-photo-dialog").showModal();
}

async function compressPhoto(file){
  const source=URL.createObjectURL(file);
  try{
    const image=new Image();
    image.src=source;
    await image.decode();
    const canvas=document.createElement("canvas");
    const context=canvas.getContext("2d",{alpha:false});
    let edge=Math.min(1800,Math.max(image.naturalWidth,image.naturalHeight));
    for(let attempt=0;attempt<8;attempt++){
      const scale=edge/Math.max(image.naturalWidth,image.naturalHeight);
      canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
      canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
      context.fillStyle="#ffffff";
      context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(image,0,0,canvas.width,canvas.height);
      const jpeg=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.85));
      if(jpeg?.size>0&&jpeg.size<1_500_000)return jpeg;
      edge*=0.8;
    }
    throw new Error("photo_size");
  }finally{
    URL.revokeObjectURL(source);
  }
}

for(const type of ["camera","gallery"]){
  const input=el("mobile-"+type);
  el("mobile-"+type+"-button").addEventListener("click",()=>input.click());
  input.addEventListener("change",async ()=>{
    const file=input.files[0];
    input.value="";
    if(!file||photoBusy)return;
    photoBusy=true;
    clearPreview();
    photoStatus("preparingPhoto");
    photoControls();
    try{
      previewBlob=await compressPhoto(file);
      previewUrl=URL.createObjectURL(previewBlob);
      el("mobile-preview").src=previewUrl;
      el("mobile-preview").hidden=false;
      photoStatus();
    }catch(error){
      photoStatus(error.message==="photo_size"?"photo_size":"photo_format");
    }finally{
      photoBusy=false;
      photoControls();
    }
  });
}

function encodedPreview(){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(reader.error);
    reader.onload=()=>resolve(reader.result.split(",")[1]);
    reader.readAsDataURL(previewBlob);
  });
}

el("mobile-photo-submit").addEventListener("click",async ()=>{
  if(!uploadsAvailable||photoBusy||photoSaved||!previewUrl)return;
  const field=el("mobile-code");
  const code=field.value;
  if(!codePattern.test(code)){
    photoStatus("enterCode");
    field.focus();
    return;
  }
  photoBusy=true;
  photoControls();
  photoStatus("savingPhoto");
  try{
    const {part,rev,desc}=uploadRow;
    const [brand,mpn]=uploadMakers[Number(el("mobile-maker").value)]??["",""];
    const image=await encodedPreview();
    const response=await fetch("/api/mobile-photo",{...localPost,headers:{"Content-Type":"application/json","X-BOM-Upload-Code":code},
      body:JSON.stringify({part,rev,desc,brand,mpn,image,replace_photo_url:uploadRow.photo?.url,append_photo:appendingPhoto})});
    const result=await response.json();
    if(!response.ok){
      if(response.status===403||response.status===429){
        try{sessionStorage.removeItem(codeKey);}catch{}
        field.value="";
      }
      photoStatus(Object.hasOwn(text,result.error)?result.error:"photo_failed");
      return;
    }
    try{sessionStorage.setItem(codeKey,code);}catch{}
    field.value="";
    photoSaved=true;
    photoStatus("photoSaved",result.filename);
    await refresh().catch(()=>{});
  }catch{
    photoStatus("photo_failed");
  }finally{
    photoBusy=false;
    photoControls();
  }
});
el("mobile-photo-dialog").addEventListener("close",()=>{
  el("mobile-code").value="";
  clearPreview();
});
el("mobile-photo-dialog").addEventListener("cancel",event=>{if(photoBusy)event.preventDefault();});
el("models").addEventListener("click",event=>{
  const button=event.target.closest("[data-model]");
  if(button)scope(button.dataset.model);
});
el("sections").addEventListener("change",()=>{selectedSection=el("sections").value;page=0;drawRows();});
el("search").addEventListener("input",()=>{page=0;drawRows();});
el("search-mode").addEventListener("change",()=>{page=0;drawRows();});
el("previous").addEventListener("click",()=>{page--;drawRows();});
el("next").addEventListener("click",()=>{page++;drawRows();});
let lastRowClick=null;
el("rows").addEventListener("click",event=>{
  const tr=event.target.closest("[data-row]");
  if(!tr)return;
  const row=rows.find(item=>item.uid===tr.dataset.row);
  if(event.target.closest("[data-zoom]")){
    lastRowClick=null;
    zoom(row);
    return;
  }
  const doubleTap=lastRowClick?.element===tr && event.timeStamp-lastRowClick.time<400;
  lastRowClick=doubleTap?null:{element:tr,time:event.timeStamp};
  showDetail(row,doubleTap);
});
for(const button of document.querySelectorAll("dialog .close")){
  button.addEventListener("click",()=>button.closest("dialog").close());
}
el("mobile-languages").addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button||button.lang===language)return;
  el("language").value=button.lang;
  el("language").dispatchEvent(new Event("change"));
});
el("language").addEventListener("change",event=>{
  if(!locales.includes(event.target.value))return;
  language=event.target.value;
  try{localStorage.setItem(languageKey,language);}catch{}
  drawLanguage();
  if(state)drawCatalog();
});
drawLanguage();
refresh().catch(()=>{
  loadFailed=true;
  message(t("loadError"),true);
});
