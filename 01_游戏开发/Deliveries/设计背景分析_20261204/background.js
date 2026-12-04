// Add a single editable analysis diagram to the left column of the main poster.
async function addBackgroundAnalysis(poster) {
  const title = '设计背景分析';
  const found = poster.children.find(n => n.type === 'FRAME' && n.name === title);
  const versionKey = 'jiaoziBackgroundLayout';
  const version = 'culture-and-play-20261204';
  const branchNames = ['取材 · 交子文化','取材 · 四川文化','取材 · 游戏化设计'];
  if (found && found.getPluginData(versionKey) === version &&
      branchNames.every(name => found.findOne(n => n.name === name))) return found;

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
  for (const n of (found ? [] : obstacles).slice().sort((a,b)=>a.y-b.y)) {
    if(n.y+n.height+30>baseY && n.y<baseY+height+30) baseY=Math.ceil(n.y+n.height+95);
  }
  if(!found && baseY+height>poster.height) throw Error('主展板左栏的留白不足，请腾出 2450 × 1360 px 后再运行。');
  const b=figma.createFrame();poster.appendChild(b);b.name=title+' · 排版中';b.resize(width,height);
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
    const cols=[[56,'游戏主题'],[483,'取材方向'],[882,'代表元素'],[1192,'游戏中的呈现']];
    cols.forEach(([x,txt])=>label(b,txt,x,329,48,seal));
    rect(b,'表头分隔',53,407,2340,3,straw);

    const rows=[487,629,771,913,1055,1197];
    const middle=(rows[2]+rows[3])/2;
    const branchX=481, leafX=881, branchSize=212, leafSize=126, answerX=1192;
    const lanes=[
      {name:'交子文化', upper:'交子', lower:'文化', tint:tintRed, ink:red, line:seal, edge:tan},
      {name:'四川文化', upper:'四川', lower:'文化', tint:'#EFE2C4', ink:'#79502D', line:'#9A693D', edge:'#B99A6D'},
      {name:'游戏化设计', upper:'游戏化', lower:'设计', tint:tintTeal, ink:teal, line:teal, edge:'#8CA89B'}
    ];
    const answers=[
      ['票面','钱纹','交子图鉴','从钱纹、面额和朱印读懂票面'],
      ['雕版','刷印','印制作坊','在雕版上刷墨，印出交子钱纹'],
      ['市井','商贸','益州街市','开场长卷铺开北宋蜀地市街'],
      ['益州','交子务','交子工坊','以益州交子务为游戏场景原型'],
      ['限时','挑战','订单赶工','三分钟内完成交子订单'],
      ['双人','协作','干纸交接','水院与印坊接力传纸、制票']
    ];

    lanes.forEach((lane,i)=>{
      const a=i*2,cy=(rows[a]+rows[a+1])/2;
      fork(365,middle,branchX,cy,lane.line,9);
      fork(branchX+branchSize,cy,leafX,rows[a],lane.line,6);
      fork(branchX+branchSize,cy,leafX,rows[a+1],lane.line,6);
      square('取材 · '+lane.name,branchX,cy,branchSize,lane.upper,lane.lower,i===2?61:68,lane.tint,lane.ink,lane.edge);
      if(i<2) rect(b,'领域分隔',leafX,rows[a+1]+71,1512,3,straw);
    });
    const root=square('主题 · 交子赶工记',56,middle,309,'交子','赶工记',83,red,paper,null);
    rect(root,'印边',13,13,283,283,null,straw,3);
    answers.forEach(([upper,lower,heading,caption],i)=>{
      const cy=rows[i],lane=lanes[Math.floor(i/2)];
      square('元素 · '+upper+lower,leafX,cy,leafSize,upper,lower,lower.length>2?37:47,paper,lane.ink,lane.edge);
      rect(b,'游戏设计连线',leafX+leafSize,cy-3,131,6,lane.line);
      path(b,'游戏设计箭头',1131,cy-13,'M 0 0 L 25 13 L 0 26 Z',null,0,lane.line);
      label(b,heading,answerX,cy-62,63,lane.ink);
      label(b,caption,answerX+3,cy+16,41,ink);
    });

    // Use illustrations already present in the game poster, one example per leaf.
    await art(b,'8:226','交子票面',1966,rows[0]-61,365,122);
    await art(b,'37:1287','钱纹雕版',2020,rows[1]-56,138,112);
    await art(b,'37:1286','盖印工位',2171,rows[1]-56,156,112);
    await art(b,'83:391','益州街市原画',1941,rows[2]-61,417,122);
    await art(b,'37:1288','交子铺原画',2021,rows[3]-60,261,120);

    rect(b,'订单签',1976,rows[4]-44,345,88,tintTeal,'#8CA89B',3);
    const timing=label(b,'首关 180 秒',0,rows[4]-35,49,teal);
    timing.x=1976+(345-timing.width)/2;

    await art(b,'35:1220','水院搭档',1955,rows[5]-50,100,100);
    rect(b,'干纸样张',2091,rows[5]-39,65,78,paper,tan,3);
    rect(b,'交接方向',2159,rows[5]-3,56,6,teal);
    path(b,'递纸箭头',2202,rows[5]-11,'M 0 0 L 20 11 L 0 22 Z',null,0,teal);
    await art(b,'35:1216','印坊搭档',2241,rows[5]-50,100,100);

    if(!found){
      b.setPluginData(versionKey,version);
      b.name=title;
      return b;
    }
    // Build the replacement completely before touching the live frame. Its ID,
    // position and size survive the update, including user scaling and placement.
    const oldLayers=found.children.slice();
    const oldPositions=oldLayers.map(n=>({x:n.x,y:n.y}));
    const previousVersion=found.getPluginData(versionKey);
    const backup=figma.createFrame();
    poster.appendChild(backup);
    backup.visible=false;
    try{
      const scale=Math.min(found.width/width,found.height/height);
      if(Math.abs(scale-1)>0.0001) b.rescale(scale);
      found.appendChild(b);
      b.name='文化与游戏取材';
      b.x=(found.width-b.width)/2;
      b.y=(found.height-b.height)/2;
      oldLayers.forEach(n=>backup.appendChild(n));
      found.setPluginData(versionKey,version);
      backup.remove();
      return found;
    } catch(error) {
      oldLayers.forEach((n,index)=>{
        if(n.parent===backup){
          found.insertChild(index,n);
          n.x=oldPositions[index].x;
          n.y=oldPositions[index].y;
        }
      });
      if(!backup.removed)backup.remove();
      found.setPluginData(versionKey,previousVersion);
      throw error;
    }
  } catch(e) {
    if(!b.removed)b.remove();
    throw e;
  }
}
