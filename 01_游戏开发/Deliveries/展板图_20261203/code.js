// 《交子赶工记》展板。Figma 原生文字与图层，按源文件的角色和票面素材构图。
const RED='#672723', SEAL='#923325', INK='#3A281C', PAPER='#F5E6CB', CREAM='#FDF4E3', RULE='#CBAE7F', TEAL='#256F6B', GOLD='#DCC196';
const paint=h=>[{type:'SOLID',color:{r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255}}];
const W=2960,H=1860;
let font={family:'SJxingkai-C',style:'Regular'};
function put(b,n,s,x,y){ b.appendChild(n);n.name=s;n.x=x;n.y=y;return n;}
function box(b,x,y,w,h,fill,stroke=null,r=0,sw=3){const n=figma.createRectangle();n.resize(w,h);n.fills=fill?paint(fill):[];if(stroke){n.strokes=paint(stroke);n.strokeWeight=sw;n.strokeAlign='INSIDE';}n.cornerRadius=r;return put(b,n,'纸形',x,y);}
function txt(b,str,x,y,size,color=INK){const n=figma.createText();n.fontName=font;n.fontSize=size;n.characters=str;n.fills=paint(color);n.textAutoResize='WIDTH_AND_HEIGHT';return put(b,n,str,x,y);}
function line(b,x1,y1,x2,y2,color=RULE,thick=4){const w=x2-x1,h=y2-y1;if(!w&&!h)return;const v=figma.createVector();v.vectorPaths=[{windingRule:'NONZERO',data:'M '+(w<0?-w:0)+' '+(h<0?-h:0)+' L '+(w>0?w:0)+' '+(h>0?h:0)}];v.fills=[];v.strokes=paint(color);v.strokeWeight=thick;return put(b,v,'连线',Math.min(x1,x2),Math.min(y1,y2));}
function dash(b,x1,y1,x2,y2,color=RULE){const l=line(b,x1,y1,x2,y2,color,4);if(l)l.dashPattern=[14,12];return l;}
function arrow(b,x1,y1,x2,y2,color=RED,thick=6){const l=line(b,x1,y1,x2,y2,color,thick);const a=Math.atan2(y2-y1,x2-x1),len=24;for(const sign of [-1,1])line(b,x2,y2,x2-len*Math.cos(a+sign*.55),y2-len*Math.sin(a+sign*.55),color,thick);return l;}
async function art(b,id,x,y,w,h){const src=await figma.getNodeByIdAsync(id);if(!src||src.type!=='RECTANGLE')throw Error('缺少原画 '+id);const n=src.clone();b.appendChild(n);n.name='原画 · '+src.name;n.rotation=0;n.visible=true;n.opacity=1;const a=Math.min(w/src.width,h/src.height);n.resize(src.width*a,src.height*a);n.x=x+(w-n.width)/2;n.y=y+(h-n.height)/2;return n;}
function badge(b,label,x,y,size,color){const h=size*1.65,w=label.length*size+size*.85;box(b,x,y,w,h,color,null,8);txt(b,label,x+size*.425,y+size*.12,size,CREAM);}
function board(page,title,idx){const b=figma.createFrame();page.appendChild(b);b.name='展板｜'+title;b.resize(W,H);b.fills=paint(PAPER);b.clipsContent=true;b.x=-800+(idx%2)*3100;b.y=6150+Math.floor(idx/2)*2010;
box(b,24,24,W-48,H-48,null,RED,0,8);box(b,44,44,W-88,H-88,null,RULE,0,2);
box(b,44,44,W-88,286,RED);txt(b,title,112,55,208,CREAM);const a=['壹','贰','叁','肆'];txt(b,'交子赶工记',2225,116,72,PAPER);box(b,2675,103,118,118,null,GOLD,8,4);txt(b,a[idx],2696,105,80,PAPER);
line(b,115,1765,2845,1765,RULE,3);txt(b,'益州交子务',120,1770,44,RED);txt(b,['项目与受众','系统与页面','工坊与工序','印色与字阶'][idx],2420,1770,44,RED);
return b;}
async function overview(b){
txt(b,'从一帘纸浆，到一张交子',125,380,103,RED);txt(b,'“空白风”吹淡了钱币长卷。两位玩家化身钱灵，',130,558,56);txt(b,'在北宋益州开市前，合力赶出一张合格交子。',130,640,56);
await art(b,'4:13',155,755,535,680);await art(b,'6:40',620,765,480,660);await art(b,'8:226',1100,808,392,570);
line(b,130,1460,1480,1460,RULE,3);txt(b,'灵感取自蜀地交子、雕版印刷与票面朱印。',130,1510,56);
line(b,1550,400,1550,1685,RULE,3);
txt(b,'游戏概况',1640,402,100,RED);
const info=[['开发引擎','Unity'],['运行平台','Windows · 同机同屏'],['游戏类型','双人合作 · 限时工坊'],['视觉风格','国风剪纸 · 宣纸册页']];info.forEach((r,i)=>{const y=565+i*133;txt(b,r[0],1650,y,55,SEAL);txt(b,r[1],2020,y-8,71,INK);line(b,1650,y+94,2815,y+94,RULE,2);});
txt(b,'目标用户',1640,1170,100,RED);txt(b,'喜欢同屏配合的朋友与家人',1650,1340,72);txt(b,'偏爱国风手作、想了解纸币来历的玩家',1650,1465,56);txt(b,'一人先抄纸，一人接手印；搭档随时换工。',1650,1575,50,TEAL);
}
async function visual(b){
txt(b,'交子印色',125,382,108,RED);txt(b,'取自选角与结算册页',2010,435,56,SEAL);
const colors=[['深绛',RED,'主标题 · 版框'],['朱砂',SEAL,'印章 · 主操作'],['纸白',CREAM,'纸面 · 留白'],['墨褐',INK,'正文 · 勾线'],['石青',TEAL,'玩家一标识'],['浅赭',GOLD,'边线 · 分隔']];colors.forEach((r,i)=>{const x=126+i*456;box(b,x,565,418,160,r[1],r[1]===CREAM?RULE:null,4);txt(b,r[0],x,748,70,INK);txt(b,r[1],x+165,769,45,SEAL);txt(b,r[2],x,850,53,INK);});
line(b,126,976,2834,976,RULE,4);txt(b,'展板字阶',126,1015,108,RED);txt(b,'SJxingkai-C',2280,1065,56,RED);
const types=[['交子',208,'主标题','156 pt'],['选择搭档',104,'一级标题','78 pt'],['入坊开工',72,'正文','54 pt'],['票面说明',56,'功能说明','42 pt'],['册页注记',44,'附注','33 pt']];const xs=[125,785,1420,1940,2430];const widths=[600,565,460,435,390];types.forEach((t,i)=>{const x=xs[i];txt(b,t[0],x,1325-t[1]*.62,t[1],i===0?RED:INK);line(b,x,1465,x+widths[i]-25,1465,RULE,3);txt(b,t[2],x,1500,55,SEAL);txt(b,t[3],x,1590,49,INK);});
}


async function architecture(b) {
  const light = '#F2E2C4';
  const marker = (x, y) => box(b, x, y, 26, 26, GOLD, null, 13);
  const tab = (label, y, active) => {
    box(b, 692, y, 350, 128, active ? RED : CREAM, active ? null : RULE, 9);
    txt(b, label, 730, y + 24, 66, active ? CREAM : RED);
  };
  const card = (x, w, title) => {
    box(b, x, 550, w, 372, CREAM, RULE, 8);
    box(b, x, 550, w, 13, RED);
    txt(b, title, x + 30, 588, 82, RED);
  };
  marker(2330, 430);
  txt(b, '金点标出待补画面', 2378, 408, 50, INK);

  // One vertical spine and four branches off the shop's main menu.
  line(b, 572, 851, 625, 851, RED, 7);
  line(b, 625, 654, 625, 1504, RED, 7);
  [654, 1051, 1277, 1504].forEach(y => arrow(b, 625, y, 684, y, RED, 6));
  arrow(b, 355, 629, 355, 704, RED, 7);

  box(b, 134, 491, 440, 139, light, RULE, 9);
  marker(158, 544);
  txt(b, '开场忆境', 211, 510, 74, INK);
  box(b, 134, 711, 440, 328, RED, null, 12);
  await art(b, '37:1288', 177, 725, 352, 202);
  txt(b, '交子铺首页', 179, 933, 70, CREAM);

  tab('开始游戏', 590, true);
  tab('继续', 987, false);
  tab('交子图鉴', 1213, false);
  tab('游戏设置', 1440, false);
  [654, 1051, 1277, 1504].forEach(y => arrow(b, 1043, y, 1106, y, RED, 6));
  arrow(b, 1690, 654, 1760, 654, RED, 6);
  arrow(b, 2256, 654, 2320, 654, RED, 6);

  card(1118, 572, '开工准备');
  txt(b, '选关、搭档总览', 1150, 728, 62, INK);
  txt(b, '双人选角、操作说明', 1150, 823, 54, INK);
  card(1770, 486, '双人赶工');
  marker(1803, 752);
  txt(b, '入门教学', 1851, 727, 60, INK);
  marker(1803, 846);
  txt(b, '正式回合', 1851, 821, 60, INK);
  card(2330, 490, '收工结算');
  txt(b, '得分、交付数', 2362, 725, 62, INK);
  txt(b, '选关或再来一局', 2362, 820, 54, INK);

  txt(b, '读取已有进度', 1125, 1009, 70, INK);
  txt(b, '未解锁／已收藏', 1125, 1237, 66, INK);
  txt(b, '声音、画面', 1125, 1460, 72, INK);

  // Detail tree for in-round information and the pause menu.
  line(b, 2009, 922, 2009, 973, RED, 5);
  line(b, 2009, 973, 2561, 973, RED, 5);
  arrow(b, 2009, 974, 2009, 1016, RED, 5);
  arrow(b, 2561, 974, 2561, 1016, RED, 5);
  box(b, 1770, 1027, 487, 294, light, null, 8);
  box(b, 2330, 1027, 490, 294, light, null, 8);
  marker(1800, 1080);
  txt(b, '局内提示', 1850, 1048, 67, RED);
  txt(b, '订单、倒计时', 1800, 1164, 54, INK);
  txt(b, '持物、工位进度', 1800, 1230, 54, INK);
  txt(b, '暂停菜单', 2360, 1048, 67, RED);
  txt(b, '继续、设置', 2360, 1164, 54, INK);
  txt(b, '重开、返回选关', 2360, 1230, 54, INK);

  // This caption explains why a completed round is also the collection trigger.
  box(b, 1770, 1408, 1050, 190, RED, null, 8);
  txt(b, '结算解锁本局组合', 1810, 1432, 76, CREAM);
  txt(b, '正式回合至少交付一张', 1813, 1530, 47, '#F6D5AC');
}

async function workflow(b) {
  const laneA = '#E3E9DA';
  const laneB = '#F0DFC3';
  const stage = async (cx, y, width, asset, title, subtitle) => {
    await art(b, asset, cx - width / 2, y, width, 144);
    txt(b, title, cx - title.length * 36, y + 149, 72, y < 900 ? TEAL : RED);
    txt(b, subtitle, cx - subtitle.length * 24, y + 243, 48, INK);
  };

  txt(b, '一人持一件，一次做一单。', 145, 403, 62, INK);
  txt(b, '首关 180 秒', 2380, 403, 65, RED);

  box(b, 135, 523, 2685, 370, laneA, null, 9);
  box(b, 135, 918, 2685, 375, laneB, null, 9);
  box(b, 135, 523, 15, 370, TEAL);
  box(b, 135, 918, 15, 375, RED);
  await art(b, '35:1220', 174, 602, 170, 170);
  txt(b, '江小贝', 359, 599, 72, TEAL);
  txt(b, 'P1 · 水院', 362, 704, 49, INK);
  await art(b, '35:1216', 174, 1000, 170, 170);
  txt(b, '熊元宝', 359, 995, 72, RED);
  txt(b, 'P2 · 印坊', 362, 1100, 49, INK);

  await stage(775, 550, 233, '10:626', '抄纸', '捞起一张湿纸');
  await stage(1180, 550, 249, '37:1283', '晾干', '送入双槽之一');
  arrow(b, 910, 690, 1026, 690, TEAL, 7);

  // Route the dry sheet from P1's lane into P2's. The joint is the single physical handoff.
  line(b, 1322, 692, 1485, 692, TEAL, 7);
  arrow(b, 1485, 692, 1485, 776, TEAL, 7);
  box(b, 1395, 784, 430, 235, RED, null, 10);
  txt(b, '干纸交接', 1445, 800, 80, CREAM);
  txt(b, '递给空手搭档', 1462, 920, 49, '#F6D5AC');
  line(b, 1749, 1019, 1749, 1090, RED, 7);
  arrow(b, 1749, 1090, 1836, 1090, RED, 7);
  await stage(1958, 948, 211, '37:1287', '印刷', '拓出票面');
  await stage(2300, 948, 215, '37:1286', '盖印', '落下朱印');
  await stage(2644, 948, 220, '37:1288', '交付', '送交成票');
  arrow(b, 2080, 1090, 2164, 1090, RED, 7);
  arrow(b, 2421, 1090, 2513, 1090, RED, 7);

  txt(b, '搭档在忙？', 683, 1010, 64, RED);
  txt(b, '共享台可暂放一件。', 683, 1115, 53, INK);
  line(b, 1928, 647, 1928, 772, GOLD, 7);
  txt(b, '一张进印坊，下一张下水。', 1965, 637, 58, TEAL);
  txt(b, '分工可随时互换', 1968, 726, 48, INK);

  line(b, 138, 1368, 2820, 1368, RULE, 3);
  await art(b, '8:226', 156, 1404, 175, 253);
  txt(b, '收工收藏', 381, 1393, 96, RED);
  txt(b, '正式交付至少一张，结算后收录本局票面。', 388, 1531, 53, INK);
  const badges = ['35:1220', '35:1216', '35:1218', '35:1214'];
  for (let i = 0; i < badges.length; i++) {
    await art(b, badges[i], 1920 + i * 145, 1415, 125, 125);
  }
  txt(b, '四灵任选二位，共六款组合交子', 1848, 1562, 57, RED);
}
async function run(){
const source=await figma.getNodeByIdAsync('2:11');const page=await figma.getNodeByIdAsync('0:1');
if(!source||source.type!=='FRAME'||source.name!=='水獭'||!page||page.type!=='PAGE'){throw Error('请在《交子赶工记》原设计文件中运行。');}
await figma.setCurrentPageAsync(page);
const titles=['游戏概述与目标用户','游戏信息架构','玩法与双人协作','色彩与字体规范'];
const tag='jiaoziExhibition20261203';
const existing=page.children.filter(n=>n.getPluginData(tag)==='v01');
if(existing.length===4){figma.currentPage.selection=existing;figma.viewport.scrollAndZoomIntoView(existing);figma.closePlugin('四幅展图已在此页。');return;}
if(existing.length){throw Error('此页已有部分同版本展图。请先核对已有展图。');}
const fonts=await figma.listAvailableFontsAsync();
const preferred=fonts.find(f=>f.fontName.family==='SJxingkai-C'&&f.fontName.style==='Regular');
const familyMatch=fonts.find(f=>/三极行楷简体.?粗|SJxingkai.C/i.test(f.fontName.family));
if(preferred||familyMatch)font=(preferred||familyMatch).fontName;
try{await figma.loadFontAsync(font);}catch(e){throw Error('请在 Figma 桌面端启用已安装的三极行楷简体-粗（SJxingkai-C）后再运行。');}
const sourceBounds=page.children.filter(n=>n.visible&&Number.isFinite(n.y)&&Number.isFinite(n.height)).map(n=>n.y+n.height);
const y=Math.max(6150,Math.ceil((Math.max(0,...sourceBounds)+450)/50)*50);
const frames=[];
try{
const layouts=[overview,architecture,workflow,visual];
for(let i=0;i<titles.length;i++){const b=board(page,titles[i],i);frames.push(b);b.y=y+Math.floor(i/2)*2010;await layouts[i](b);b.setPluginData(tag,'v01');}
for(const b of frames){const texts=b.findAllWithCriteria({types:['TEXT']});if(!texts.length||texts.some(n=>n.fontName.family!==font.family))throw Error('字体校验失败');}
page.selection=frames;figma.viewport.scrollAndZoomIntoView(frames);figma.closePlugin('已生成四幅展图，所有图中文字均为可编辑文字层。');
}catch(e){frames.forEach(b=>{if(!b.removed)b.remove()});throw e;}
}
run().catch(e=>figma.closePlugin(String(e.message||e)));
