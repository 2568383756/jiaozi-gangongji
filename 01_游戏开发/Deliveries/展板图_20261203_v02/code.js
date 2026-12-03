// 《交子赶工记》展板。Figma 原生文字与图层，按源文件的角色和票面素材构图。
const RED='#672723', SEAL='#923325', INK='#3A281C', PAPER='#F5E6CB', CREAM='#FDF4E3', RULE='#CBAE7F', TEAL='#256F6B', GOLD='#DCC196';
const paint=h=>[{type:'SOLID',color:{r:parseInt(h.slice(1,3),16)/255,g:parseInt(h.slice(3,5),16)/255,b:parseInt(h.slice(5,7),16)/255}}];
const W=2960,H=1860;
let font={family:'SJxingkai-C',style:'Regular'};
let gameTitleFont = {family:'蝉羽胡杨体',style:'CYHYT'};
function put(b,n,s,x,y){ b.appendChild(n);n.name=s;n.x=x;n.y=y;return n;}
function box(b,x,y,w,h,fill,stroke=null,r=0,sw=3){const n=figma.createRectangle();n.resize(w,h);n.fills=fill?paint(fill):[];if(stroke){n.strokes=paint(stroke);n.strokeWeight=sw;n.strokeAlign='INSIDE';}n.cornerRadius=r;return put(b,n,'纸形',x,y);}
function txt(b,str,x,y,size,color=INK){const n=figma.createText();n.fontName=font;n.fontSize=size;n.characters=str;n.fills=paint(color);n.textAutoResize='WIDTH_AND_HEIGHT';return put(b,n,str,x,y);}
function line(b,x1,y1,x2,y2,color=RULE,thick=4){const w=x2-x1,h=y2-y1;if(!w&&!h)return;const v=figma.createVector();v.vectorPaths=[{windingRule:'NONZERO',data:'M '+(w<0?-w:0)+' '+(h<0?-h:0)+' L '+(w>0?w:0)+' '+(h>0?h:0)}];v.fills=[];v.strokes=paint(color);v.strokeWeight=thick;return put(b,v,'连线',Math.min(x1,x2),Math.min(y1,y2));}
function dash(b,x1,y1,x2,y2,color=RULE){const l=line(b,x1,y1,x2,y2,color,4);if(l)l.dashPattern=[14,12];return l;}
function arrow(b, x1, y1, x2, y2, color=RED, thick=16) {
  const dx=x2-x1, dy=y2-y1, length=Math.hypot(dx,dy);
  if (!length) return;
  const ux=dx/length, uy=dy/length;
  const head=Math.min(thick*2.5,length*.4), wing=Math.min(thick*1.28,head*.72);
  const p=(d,s)=>[x1+ux*d-uy*s,y1+uy*d+ux*s];
  const points=[p(0,-thick/2),p(length-head,-thick/2),p(length-head,-wing),p(length,0),p(length-head,wing),p(length-head,thick/2),p(0,thick/2)];
  const left=Math.min(...points.map(p=>p[0])), top=Math.min(...points.map(p=>p[1]));
  const data=points.map(([x,y],i)=>(i?'L ':'M ')+(x-left).toFixed(2)+' '+(y-top).toFixed(2)).join(' ')+' Z';
  const shape=figma.createVector();shape.vectorPaths=[{windingRule:'NONZERO',data}];shape.fills=paint(color);shape.strokes=[];
  return put(b,shape,'工序箭头',left,top);
}
async function art(b,id,x,y,w,h){const src=await figma.getNodeByIdAsync(id);if(!src||src.type!=='RECTANGLE')throw Error('缺少原画 '+id);const n=src.clone();b.appendChild(n);n.name='原画 · '+src.name;n.rotation=0;n.visible=true;n.opacity=1;const a=Math.min(w/src.width,h/src.height);n.resize(src.width*a,src.height*a);n.x=x+(w-n.width)/2;n.y=y+(h-n.height)/2;return n;}
function badge(b,label,x,y,size,color){const h=size*1.65,w=label.length*size+size*.85;box(b,x,y,w,h,color,null,8);txt(b,label,x+size*.425,y+size*.12,size,CREAM);}
function board(page,title,idx){const b=figma.createFrame();page.appendChild(b);b.name='展板｜'+title;b.resize(W,H);b.fills=paint(PAPER);b.clipsContent=true;b.x=-800+(idx%2)*3100;b.y=6150+Math.floor(idx/2)*2010;
box(b,24,24,W-48,H-48,null,RED,0,8);box(b,44,44,W-88,H-88,null,RULE,0,2);
box(b,44,44,W-88,286,RED);txt(b,title,112,55,208,CREAM);const a=['壹','贰','叁','肆'];txt(b,'交子赶工记',2225,116,72,PAPER);box(b,2675,103,118,118,null,GOLD,8,4);txt(b,a[idx],2696,105,80,PAPER);
line(b,115,1765,2845,1765,RULE,3);txt(b,'益州交子务',120,1770,44,RED);txt(b,['项目与受众','系统与页面','工坊与工序','印色与字阶'][idx],2420,1770,44,RED);
return b;}


async function overview(b) {
  txt(b, '一张交子，怎样做成？', 127, 377, 108, RED);
  txt(b, '北宋益州的交子务开工了。两位玩家接下同一张订单，', 134, 535, 55, INK);
  txt(b, '用竹帘滤水留浆，把纸晾干，再用雕版印出钱纹、盖上朱印。', 134, 618, 52, INK);
  txt(b, '一张纸在搭档手中流转，交子的制作工序也就走了一遍。', 134, 701, 52, INK);

  // The two artisans and their finished note share one work surface.
  await art(b, '4:13', 150, 839, 485, 576);
  await art(b, '6:40', 600, 825, 446, 590);
  await art(b, '8:226', 1160, 835, 345, 565);
  line(b, 134, 1435, 1595, 1435, RULE, 5);
  txt(b, '水院抄纸', 220, 1455, 58, TEAL);
  txt(b, '印坊刷印', 680, 1455, 58, RED);
  txt(b, '盖印成票', 1210, 1455, 58, RED);
  txt(b, '设计灵感取自蜀地交子、雕版钱纹和票面朱印。', 134, 1606, 49, INK);

  line(b, 1725, 420, 1725, 1660, RULE, 3);
  txt(b, '游戏概况', 1845, 434, 91, RED);
  const facts = [
    ['游戏类型', '双人限时合作'],
    ['运行平台', 'Windows · 同机同屏'],
    ['开发引擎', 'Unity'],
    ['视觉风格', '国风剪纸 · 宣纸册页']
  ];
  facts.forEach(([label, value], i) => {
    const y = 602 + 135 * i;
    txt(b, label, 1852, y + 7, 52, SEAL);
    txt(b, value, 2190, y, 62, INK);
    line(b, 1852, y + 99, 2820, y + 99, RULE, 2);
  });
  txt(b, '目标用户', 1845, 1210, 91, RED);
  txt(b, '想一起闯关的朋友与家人', 1852, 1375, 65, INK);
  txt(b, '对纸币来历、古法手作好奇的玩家', 1852, 1495, 54, INK);
}

async function visual(b) {
  txt(b, '游戏界面用色', 128, 394, 98, RED);
  txt(b, '选角与结算界面取色', 2215, 423, 55, SEAL);
  const tokens = [
    ['深绛', RED, '页框与深底'], ['朱砂', SEAL, '印章与强调'],
    ['纸白', CREAM, '册页底色'], ['墨褐', INK, '主要文字'],
    ['石青', TEAL, '玩家一标识'], ['浅赭', GOLD, '边线与分隔']
  ];
  tokens.forEach(([label, hex, usage], i) => {
    const x = 128 + i * 451;
    box(b, x, 548, 451, 116, hex, hex === CREAM ? RULE : null, 0, 2);
    txt(b, label, x, 685, 65, INK);
    txt(b, hex, x + 153, 703, 43, SEAL);
    txt(b, usage, x, 771, 49, INK);
  });
  line(b, 128, 907, 2834, 907, RULE, 4);
  txt(b, '游戏界面字阶', 128, 960, 96, RED);
  txt(b, '原稿 1228 × 691 px  ·  样字放大 2 倍', 1650, 992, 53, SEAL);
  line(b, 1473, 1130, 1473, 1668, RULE, 3);
  txt(b, '蝉羽胡杨体', 131, 1135, 71, RED);
  txt(b, '三极行楷  SJxingkai-C', 1550, 1135, 71, RED);
  const typeExample = (str, x, y, size) => {
    const node = txt(b, str, x, y, size, INK);
    node.fontName = gameTitleFont;
  };
  typeExample('收工结算', 128, 1265, 128);
  txt(b, '页面标题  64 px', 916, 1313, 51, SEAL);
  line(b, 131, 1465, 1380, 1465, RULE, 2);
  typeExample('再来一局', 134, 1522, 72);
  txt(b, '操作按钮  36 px', 916, 1535, 51, SEAL);
  txt(b, '拿取与递交', 1550, 1312, 64, INK);
  txt(b, '操作说明  32 px', 2385, 1313, 51, SEAL);
  line(b, 1550, 1465, 2825, 1465, RULE, 2);
  txt(b, '空手才能接物', 1552, 1542, 40, INK);
  txt(b, '辅助提示  20 px', 2385, 1535, 51, SEAL);
}


async function architecture(b) {
  // The thick vertical arrows are the playable route. Fine branches carry the
  // pages or actions attached to each stop, as marginalia on a single sheet.
  const paperLeft = 132, paperRight = 2828;
  const routeLeft = 221, routeWidth = 760, routeMid = routeLeft + routeWidth / 2;
  const featureLeft = 1160;
  const rows = [444, 691, 938, 1185, 1432];
  const stopHeight = 147;
  box(b, paperLeft, 385, paperRight - paperLeft, 1334, CREAM, RULE, 8, 3);
  for (let i = 0; i < rows.length - 1; i++) {
    const edge = rows[i] + stopHeight;
    arrow(b, routeMid, edge + 5, routeMid, rows[i + 1] - 7, RED, 18);
    line(b, featureLeft, edge + 53, paperRight - 65, edge + 53, RULE, 3);
  }
  txt(b, '开始游戏', routeMid + 43, 850, 47, SEAL);
  const names = ['开场故事', '交子铺首页', '开工准备', '双人赶工', '收工结算'];
  for (let i = 0; i < rows.length; i++) {
    const y = rows[i], main = i === 1;
    box(b, routeLeft, y, routeWidth, stopHeight, main ? RED : '#F3E3C9', main ? null : RULE, 7, 3);
    const labelLeft = routeMid - names[i].length * 40;
    txt(b, names[i], labelLeft, y + 17, 80, main ? CREAM : RED);
    if (i === 0) box(b, labelLeft - 53, y + 58, 24, 24, '#B49151', null, 12);
    line(b, routeLeft + routeWidth, y + 75, featureLeft - 44, y + 75, RULE, 7);
    box(b, featureLeft - 52, y + 67, 16, 16, '#A78253', null, 8);
  }
  const cols = [featureLeft, 1712, 2250];
  function item(col, row, title, detail, planned = false) {
    const x = cols[col], y = rows[row];
    if (planned) box(b, x, y + 38, 23, 23, '#B49151', null, 12);
    txt(b, title, x + (planned ? 34 : 0), y + 2, 69, RED);
    txt(b, detail, x, y + 92, 47, INK);
  }
  await art(b, '37:1288', featureLeft, 446, 189, 143);
  txt(b, '北宋益州 · 交子务', 1400, 455, 76, INK);
  txt(b, '随钱灵入坊，接下交子订单。', 1404, 551, 49, INK);

  item(0, 1, '继续', '读取已有进度');
  item(1, 1, '交子图鉴', '解锁与收藏');
  item(2, 1, '游戏设置', '声音与画面');

  item(0, 2, '选择关卡', '进入工坊');
  item(1, 2, '选择搭档', '四只钱灵选两位');
  item(2, 2, '操作说明', '双人按键');
  arrow(b, 1505, 989, 1640, 989, SEAL, 13);
  arrow(b, 2052, 989, 2187, 989, SEAL, 13);

  item(0, 3, '入门教学', '练习拿取与加工', true);
  item(1, 3, '正式回合', '订单、倒计时、工位', true);
  item(2, 3, '暂停菜单', '继续、设置或重开');

  item(0, 4, '本局成绩', '得分与交付数');
  item(1, 4, '收藏票面', '收录搭档组合');
  item(2, 4, '再次开工', '选关或再来一局');

  box(b, 171, 1641, 22, 22, '#B49151', null, 11);
  txt(b, '金点表示当前总览待补的画面', 215, 1618, 46, INK);
}

async function workflow(b) {
  txt(b, '从湿纸到成票，看看两人怎么接力。', 139, 389, 78, RED);
  txt(b, '首关 180 秒', 2335, 411, 60, SEAL);
  box(b, 130, 534, 2700, 863, CREAM, RULE, 8, 3);
  // Workstations sit on a single bench. A continuous two-colour rail follows
  // the one sheet, and changes colour precisely where the partners exchange it.
  const centres = [345, 784, 1223, 1662, 2101, 2540];
  line(b, 179, 550, centres[2], 550, TEAL, 12);
  line(b, centres[2], 550, 2780, 550, RED, 12);
  await art(b, '35:1220', 204, 591, 129, 129);
  txt(b, 'P1', 364, 593, 58, TEAL);
  txt(b, '江小贝 · 水院', 479, 586, 72, TEAL);
  await art(b, '35:1216', 1454, 591, 129, 129);
  txt(b, 'P2', 1614, 593, 58, RED);
  txt(b, '熊元宝 · 印坊', 1729, 586, 72, RED);

  const assets = ['10:626', '37:1283', null, '37:1287', '37:1286', '8:226'];
  const titles = ['抄纸', '晾干', '交接干纸', '印刷', '盖印', '交付'];
  const details = ['竹帘捞起纸浆', '放入双槽之一', '递给空手搭档', '着墨拓出钱纹', '票面加盖朱印', '送交完成的票'];
  const railY = 1065;
  for (let i = 0; i < centres.length; i++) {
    const x = centres[i], color = i < 2 ? TEAL : RED;
    if (assets[i]) {
      await art(b, assets[i], x - 160, 755, 320, 259);
    } else {
      // A single blank dry sheet is the handoff object. Offset the warm backing
      // only enough to lift its edge from the pale work surface.
      box(b, x - 89, 789, 190, 218, '#DDC49D', null, 2);
      box(b, x - 100, 774, 190, 218, '#FFF9E9', RULE, 2, 4);
      line(b, x - 75, 804, x - 33, 804, GOLD, 3);
      line(b, x - 75, 804, x - 75, 841, GOLD, 3);
      line(b, x + 63, 965, x + 20, 965, GOLD, 3);
      line(b, x + 63, 965, x + 63, 928, GOLD, 3);
    }
    if (i < centres.length - 1) {
      arrow(b, x + 23, railY, centres[i + 1] - 34, railY, color, 19);
    }
    const radius = i === 2 ? 27 : 21;
    box(b, x - radius, railY - radius, radius * 2, radius * 2, i === 2 ? RED : CREAM, color, radius, 6);
    const size = i === 2 ? 83 : 78;
    txt(b, titles[i], x - titles[i].length * size / 2, 1123, size, color);
    txt(b, details[i], x - details[i].length * 25, 1235, 50, INK);
  }

  // Keep the two rules directly below the process they modify.
  line(b, 150, 1452, 150, 1664, TEAL, 10);
  txt(b, '搭档忙时', 188, 1438, 66, TEAL);
  txt(b, '共享台暂放一件，腾出手就能抄下一张。', 188, 1543, 53, INK);
  txt(b, '一人一次拿一件，两人可随时换工。', 188, 1620, 46, INK);
  line(b, 1464, 1452, 1464, 1664, RED, 10);
  txt(b, '收工留印', 1503, 1438, 66, RED);
  txt(b, '正式回合至少交付一张，结算后收藏组合票面。', 1503, 1543, 53, INK);
  txt(b, '四只钱灵两两搭档，共有六款票面。', 1503, 1620, 46, INK);
}


async function run(){
const source=await figma.getNodeByIdAsync('2:11');const page=await figma.getNodeByIdAsync('0:1');
if(!source||source.type!=='FRAME'||source.name!=='水獭'||!page||page.type!=='PAGE'){throw Error('请在《交子赶工记》原设计文件中运行。');}
await figma.setCurrentPageAsync(page);
const titles=['游戏概述与目标用户','游戏信息架构','玩法与双人协作','游戏 UI 视觉规范'];
const tag='jiaoziExhibition20261203v02';
const existing=page.children.filter(n=>n.getPluginData(tag)==='v02');
if(existing.length===4){figma.currentPage.selection=existing;figma.viewport.scrollAndZoomIntoView(existing);figma.closePlugin('四幅展图已在此页。');return;}
if(existing.length){throw Error('此页已有部分同版本展图。请先核对已有展图。');}
const fonts=await figma.listAvailableFontsAsync();
const preferred=fonts.find(f=>f.fontName.family==='SJxingkai-C'&&f.fontName.style==='Regular');
const familyMatch=fonts.find(f=>/三极行楷简体.?粗|SJxingkai.C/i.test(f.fontName.family));
if(preferred||familyMatch)font=(preferred||familyMatch).fontName;
try{await figma.loadFontAsync(font);}catch(e){throw Error('请在 Figma 桌面端启用已安装的三极行楷简体-粗（SJxingkai-C）后再运行。');}
const originalTitle=await figma.getNodeByIdAsync('13:796');
if(originalTitle && originalTitle.type==='TEXT' && originalTitle.fontName!==figma.mixed) gameTitleFont=originalTitle.fontName;
try{await figma.loadFontAsync(gameTitleFont);}catch(e){throw Error('请在 Figma 桌面端启用蝉羽胡杨体后再运行。');}
const sourceBounds=page.children.filter(n=>n.visible&&Number.isFinite(n.y)&&Number.isFinite(n.height)).map(n=>n.y+n.height);
const y=Math.max(6150,Math.ceil((Math.max(0,...sourceBounds)+450)/50)*50);
const frames=[];
try{
const layouts=[overview,architecture,workflow,visual];
for(let i=0;i<titles.length;i++){const b=board(page,titles[i],i);frames.push(b);b.y=y+Math.floor(i/2)*2010;await layouts[i](b);b.setPluginData(tag,'v02');}
for(const b of frames){const texts=b.findAllWithCriteria({types:['TEXT']});if(!texts.length||texts.some(n=>n.fontName.family!==font.family && n.fontName.family!==gameTitleFont.family))throw Error('字体校验失败');}
page.selection=frames;figma.viewport.scrollAndZoomIntoView(frames);figma.closePlugin('已生成四幅展图，所有图中文字均为可编辑文字层。');
}catch(e){frames.forEach(b=>{if(!b.removed)b.remove()});throw e;}
}
run().catch(e=>figma.closePlugin(String(e.message||e)));
