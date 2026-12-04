// Add a single editable analysis diagram to the left column of the main poster.
async function addBackgroundAnalysis(poster) {
  const title = '设计背景分析';
  const found = poster.children.find(n => n.type === 'FRAME' && n.name === title);
  if (found) return found;

  const ink='#3A281C', red='#672723', seal='#923325', teal='#256F6B';
  const paper='#FDF4E3', cream='#FBF1DC', straw='#DCC196', tan='#B99868';
  const tintRed='#F1DFCA', tintTeal='#E3E8DA';
  const color = hex => ({
    r:parseInt(hex.slice(1,3),16)/255, g:parseInt(hex.slice(3,5),16)/255, b:parseInt(hex.slice(5,7),16)/255
  });
  const fill = hex => [{type:'SOLID',color:color(hex)}];
  const refText = await figma.getNodeByIdAsync('84:415');
  const font = refText && refText.type === 'TEXT' && refText.fontName !== figma.mixed
    ? refText.fontName : {family:'SJxingkai-C',style:'Regular'};
  await figma.loadFontAsync(font);

  const width=2450, height=1360, baseX=341;
  const anchors=poster.children.filter(n=>n.type==='TEXT' && n.characters==='概念设计');
  const preferredY=anchors.length ? Math.round(anchors[0].y-33) : 5222;
  // Leave existing work in place if the owner has filled the previously empty bay.
  const obstacles=poster.children.filter(n=>n.visible && n.x<baseX+width && n.x+n.width>baseX && n.width>8 && n.height>8);
  let baseY=preferredY;
  for (const n of obstacles.slice().sort((a,b)=>a.y-b.y)) {
    if(n.y+n.height+30>baseY && n.y<baseY+height+30) baseY=Math.ceil(n.y+n.height+95);
  }
  if(baseY+height>poster.height) throw Error('主展板左栏的留白不足，请腾出 2450 × 1360 px 后再运行。');
  const b=figma.createFrame();poster.appendChild(b);b.name=title;b.resize(width,height);
  b.x=baseX;b.y=baseY;b.fills=[];b.clipsContent=true;
  function place(parent,n,name,x,y){parent.appendChild(n);n.name=name;n.x=x;n.y=y;return n;}
  function rect(parent,name,x,y,w,h,bg,outline,weight=3){
    const n=figma.createRectangle();n.resize(w,h);n.fills=bg?fill(bg):[];
    if(outline){n.strokes=fill(outline);n.strokeWeight=weight;n.strokeAlign='INSIDE';}
    return place(parent,n,name,x,y);
  }
  function label(parent,value,x,y,size,fg=ink) {
    const n=figma.createText();n.fontName=font;n.fontSize=size;n.characters=value;n.fills=fill(fg);
    n.textAutoResize='WIDTH_AND_HEIGHT';return place(parent,n,value,x,y);
  }
  function path(parent,name,x,y,data,stroke,weight,bg){
    const n=figma.createVector();n.vectorPaths=[{windingRule:'NONZERO',data}];n.fills=bg?fill(bg):[];
    if(stroke){n.strokes=fill(stroke);n.strokeWeight=weight;n.strokeCap='ROUND';}
    return place(parent,n,name,x,y);
  }
  // Draw cubic forks with one gently curved stroke per child.
  function fork(x0,y0,x1,y1,col,weight){
    const w=x1-x0,top=Math.min(y0,y1),a=y0-top,c=y1-top;
    return path(b,'分支连线',x0,top,'M 0 '+a+' C '+(w*.46)+' '+a+' '+(w*.54)+' '+c+' '+w+' '+c,col,weight,null);
  }
  function square(name,x,cy,size,upper,lower,fs,bg,fg,edge){
    const n=figma.createFrame();n.resize(size,size);n.fills=fill(bg);n.clipsContent=false;
    if(edge){n.strokes=fill(edge);n.strokeWeight=3;n.strokeAlign='INSIDE';}
    place(b,n,name,x,cy-size/2);
    const step=fs*1.07,start=(size-2*step)/2-fs*.02;
    [upper,lower].forEach((word,i)=>{
      const t=label(n,word,0,start+i*step,fs,fg);t.x=(size-t.width)/2;
    });
    return n;
  }
  async function art(parent,id,name,x,y,w,h){
    const src=await figma.getNodeByIdAsync(id);
    if(!src||src.type!=='RECTANGLE') throw Error('找不到原图 '+name+'（'+id+'）');
    const n=src.clone();parent.appendChild(n);n.name=name;n.rotation=0;n.visible=true;n.opacity=1;
    const s=Math.min(w/src.width,h/src.height);n.resize(src.width*s,src.height*s);
    n.x=x+(w-n.width)/2;n.y=y+(h-n.height)/2;return n;
  }
  try {
    // Match the swallowtail heading and ivory lettering on the existing poster.
    const headline=path(b,'栏头 · 设计背景分析',0,0,'M 0 0 L 1300 0 L 1248 118.5 L 1300 245 L 0 245 Z',null,0,red);
    const template=await figma.getNodeByIdAsync('84:413');
    if(template && template.type==='VECTOR' && Array.isArray(template.fills)) headline.fills=template.fills;
    label(b,title,112,32,150,paper);
    rect(b,'栏头下沿',0,241,2450,5,red);
    rect(b,'图纸',0,309,2450,1000,cream,straw,3);
    const cols=[[66,'游戏主题'],[541,'设计缘起'],[1001,'设计问题'],[1347,'游戏中的回应']];
    cols.forEach(([x,txt])=>label(b,txt,x,330,48,seal));
    rect(b,'表头分隔',53,414,2340,3,straw);

    const rows=[531,737,943,1149], midA=(rows[0]+rows[1])/2, midB=(rows[2]+rows[3])/2, centre=(midA+midB)/2;
    const themeX=552,qX=1004,themeSize=222,qSize=166;
    fork(408,centre,themeX,midA,seal,10);fork(408,centre,themeX,midB,teal,10);
    rows.forEach((y,i)=>{
      const col=i<2?seal:teal;
      fork(themeX+themeSize,i<2?midA:midB,qX,y,col,7);
      rect(b,'落地连线',qX+qSize,y-4,135,8,col);
      path(b,'回应箭头',qX+qSize+124,y-16,'M 0 0 L 28 16 L 0 32 Z',null,0,col);
      if(i<3) rect(b,'图例分隔',1348,y+103,1045,2,straw);
    });

    const root=square('主题 · 交子赶工记',66,centre,342,'交子','赶工记',92,red,paper,null);
    rect(root,'印边',13,13,316,316,null,straw,3);
    square('缘起 · 文化科普',themeX,midA,themeSize,'文化','科普',74,tintRed,red,tan);
    square('缘起 · 双人协作',themeX,midB,themeSize,'双人','协作',74,tintTeal,teal,'#8CA89B');
    const rowData=[
      ['怎样','识票','交子图鉴','辨认钱纹、面额与朱印'],
      ['怎样','成票','工序入关','抄纸、晾干、刷印、盖印'],
      ['如何','接力','干纸交接','在水院与印坊之间传纸'],
      ['如何','留印','搭档合印','两枚头像章记下本局搭档']
    ];
    rowData.forEach(([first,last,name,caption],i)=>{
      const cy=rows[i],c=i<2?red:teal;
      square('问题 · '+first+last,qX,cy,qSize,first,last,52,paper,c,i<2?tan:'#8CA89B');
      label(b,name,1347,cy-75,76,c);
      label(b,caption,1352,cy+22,43,ink);
    });

    // Original design assets illustrate the four answers rather than decorating the page edges.
    await art(b,'8:226','图鉴 · 交子票面',2004,rows[0]-89,335,178);
    await art(b,'10:626','竹帘',1959,rows[1]-72,124,144);
    await art(b,'37:1287','雕版',2090,rows[1]-78,125,156);
    await art(b,'37:1286','朱印台',2221,rows[1]-72,139,144);
    await art(b,'35:1220','水獭头像',1977,rows[2]-59,118,118);
    await art(b,'35:1216','熊猫头像',2250,rows[2]-59,118,118);
    rect(b,'传递的干纸',2120,rows[2]-54,80,108,paper,tan,3);
    rect(b,'交接方向',2198,rows[2]-4,31,8,teal);
    path(b,'交接箭头',2227,rows[2]-12,'M 0 0 L 20 12 L 0 24 Z',null,0,teal);
    await art(b,'15:864','票面印记一',2028,rows[3]-68,143,136);
    await art(b,'15:871','票面印记二',2181,rows[3]-68,143,136);
    return b;
  } catch(e) {
    if(!b.removed)b.remove();
    throw e;
  }
}
