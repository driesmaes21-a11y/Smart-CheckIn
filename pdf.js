/* Builds the technical inspection report as a PDF with jsPDF + autotable.
   buildReportPDF(data, fonts, logo) -> jsPDF document. fonts: {regular, semi, cond} base64 TTF or null. */
(function(g){
  const DG=[0,88,52],LIME=[167,213,0],INK=[26,26,26],MUT=[107,107,107],LINE=[220,220,220],GREY=[242,242,242],
        RED=[200,16,46],REDBG=[253,234,236],ORA=[194,94,0],ORABG=[255,241,223],OK=[63,143,18],OKBG=[238,247,220],TOP=[246,250,232];
  const COL={ok:OK,nok:RED,cant:ORA,mech:ORA};
  const RISK={red:[RED,REDBG],orange:[ORA,ORABG],green:[OK,OKBG]};
  const CATC={safety:RED,technical:ORA,cosmetic:MUT,info:DG};

  g.buildReportPDF=function(d,fonts,logo){
    const {jsPDF}=g.jspdf;const L=d.L;
    const doc=new jsPDF({unit:'mm',format:'a4'});
    let F='helvetica',FC='helvetica',SEMI='bold',CST='bolditalic';
    if(fonts){
      doc.addFileToVFS('Barlow-Regular.ttf',fonts.regular);doc.addFont('Barlow-Regular.ttf','Barlow','normal');
      doc.addFileToVFS('Barlow-SemiBold.ttf',fonts.semi);doc.addFont('Barlow-SemiBold.ttf','Barlow','bold');
      doc.addFileToVFS('BarlowC.ttf',fonts.cond);doc.addFont('BarlowC.ttf','BarlowC','bolditalic');
      F='Barlow';FC='BarlowC';
    }
    const W=210,M=16,CW=W-2*M,BOTTOM=280;
    const font=(st,sz,c)=>{doc.setFont(st==='c'?FC:F,st==='c'?CST:st==='b'?SEMI:'normal');doc.setFontSize(sz);doc.setTextColor(...(c||INK))};
    let y=0;
    const need=h=>{if(y+h>BOTTOM){doc.addPage();y=18}};
    const h2=t=>{need(16);y+=6;font('c',13,DG);doc.text(t.toUpperCase(),M,y);y+=4};
    const small=(t,yy)=>{font('n',7.5,MUT);const L=doc.splitTextToSize(t,CW);doc.text(L,M,yy);return L.length*3.3};
    const table=(opt)=>{
      doc.autoTable(Object.assign({startY:y,margin:{left:M,right:M,bottom:20},theme:'plain',
        styles:{font:F,fontSize:8.5,cellPadding:{top:1.8,bottom:1.8,left:1.5,right:1.5},textColor:INK,valign:'top',overflow:'linebreak'},
        headStyles:{font:F,fontStyle:'normal',fontSize:7.5,textColor:MUT},
        didDrawCell:c=>{doc.setDrawColor(...(c.section==='head'?DG:LINE));doc.setLineWidth(c.section==='head'?0.5:0.2);doc.line(c.cell.x,c.cell.y+c.cell.height,c.cell.x+c.cell.width,c.cell.y+c.cell.height)}
      },opt));
      y=doc.lastAutoTable.finalY+2;
    };

    const PHOTOS=()=>{
      /* 2 photos per page, each about half a page, so they are clear on paper */
      const cw=CW,ch=112,have=d.photos.filter(x=>x.src),miss=d.photos.filter(x=>!x.src).map(x=>x.label);
      if(!have.length){h2(L.photos);font('n',9,MUT);const t=doc.splitTextToSize(L.missing+': '+miss.join(', '),CW);doc.text(t,M,y+4);y+=t.length*4+4;return}
      have.forEach((p,i)=>{
        if(i%2===0){doc.addPage();y=18;if(i===0){h2(L.photos);if(miss.length){font('n',8.5,ORA);const t=doc.splitTextToSize(L.missing+': '+miss.join(', '),CW);doc.text(t,M,y+3);y+=t.length*4}y+=2}}
        doc.setFillColor(...GREY);doc.rect(M,y,cw,ch,'F');
        if(p.src){try{const k=Math.min(cw/p.w,ch/p.h),iw=p.w*k,ih=p.h*k;doc.addImage(p.src,'JPEG',M+(cw-iw)/2,y+(ch-ih)/2,iw,ih)}catch(e){}}
        font('b',10,INK);doc.text(p.label,M,y+ch+5);
        /* what the photo shows: OK evidence, a fault, or not fully checked */
        if(p.note){font('n',9,p.tone==='nok'?RED:p.tone==='ok'?OK:ORA);doc.text(doc.splitTextToSize(p.note,CW)[0],M,y+ch+10);y+=5}
        y+=ch+12;
      });
    };
    /* header band */
    doc.setFillColor(...DG);doc.rect(0,0,W,34,'F');doc.setFillColor(...LIME);doc.rect(0,34,W,1.5,'F');
    if(logo){try{doc.addImage(logo,'PNG',M,11,44,44*82/480)}catch(e){}}
    font('c',20,[255,255,255]);doc.text(L.title,W-M,16,{align:'right'});
    font('b',8.5,LIME);doc.text(`${L.trade_in}  ·  ${L.no} ${d.no}  ·  ${d.date}, ${d.time}`,W-M,23,{align:'right'});

    /* vehicle + inspected by */
    y=48;font('c',22,INK);doc.text(d.car.plate,M,y);
    font('b',12);doc.text(d.car.name,M,y+7);
    const kv=(x,yy,w,rows)=>{rows.forEach(([k,v],i)=>{const ry=yy+i*6.2;font('n',7.5,MUT);doc.text(k,x,ry);font('b',8.8);doc.text(String(v),x+26,ry);
      if(i<rows.length-1){doc.setDrawColor(...LINE);doc.setLineWidth(.2);doc.line(x,ry+2.4,x+w,ry+2.4)}})};
    kv(M,y+15,CW*.55-6,d.carRows);
    const bx=M+CW*.56,bw=CW*.44;
    const boxH=12+d.userRows.length*6.2;doc.setFillColor(...GREY);doc.rect(bx,y-7,bw,boxH,'F');
    font('c',10.5,DG);doc.text(L.inspected_by,bx+4,y-1);
    kv(bx+4,y+5,bw-8,d.userRows);
    y=Math.max(y+15+d.carRows.length*6.2,y-7+boxH)+6;

    /* risk */
    const [rc,rbg]=RISK[d.risk.level];
    doc.setFillColor(...rbg);doc.rect(M,y,52,28,'F');doc.setDrawColor(...rc);doc.setLineWidth(.8);doc.rect(M,y,CW,28);
    font('c',22,rc);doc.text(d.risk.label.toUpperCase(),M+4,y+11);
    font('n',8,rc);doc.text(doc.splitTextToSize(d.risk.why,44),M+4,y+17);
    font('b',10.5);doc.text(L.next_action+' ',M+57,y+8);const nw=doc.getTextWidth(L.next_action+' ');font('n',10.5);doc.text(doc.splitTextToSize(d.risk.action,CW-62-nw),M+57+nw,y+8);
    font('n',7.5,MUT);doc.text(L.est_cost,M+57,y+17);doc.text(L.checked,M+112,y+17);
    font('c',15);doc.text(d.risk.cost,M+57,y+24);doc.text(d.risk.checked,M+112,y+24);
    y+=34;

    /* findings */
    h2(L.findings);
    if(d.findings.length){
      table({head:[['#',L.type,L.finding,L.origin,L.est]],
        body:d.findings.map((f,i)=>[String(i+1),f.cat.toUpperCase(),f.title+(f.note?'\n"'+f.note+'"':''),f.origin,f.cost]).concat([['','',L.total,'',d.risk.cost]]),
        columnStyles:{0:{cellWidth:8,font:FC,fontStyle:CST,fontSize:12,textColor:DG},1:{cellWidth:22,fontStyle:SEMI,fontSize:7.5},2:{cellWidth:CW-8-22-46-30},3:{cellWidth:46,textColor:MUT,fontSize:7.8},4:{cellWidth:30,halign:'right',fontStyle:SEMI}},
        didParseCell:c=>{if(c.section!=='body')return;if(c.row.index===d.findings.length){c.cell.styles.fillColor=GREY;c.cell.styles.fontStyle=SEMI}
          else if(c.column.index===1)c.cell.styles.textColor=CATC[d.findings[c.row.index].catk]||MUT}});
    } else {font('n',9,MUT);doc.text(L.no_findings,M,y+4);y+=8}
    y+=small(L.cost_note,y+2)+2;

    /* common problems */
    h2(L.common+' · '+d.car.name);
    y+=small(d.commonNote,y+2)+1;
    table({head:[[L.problem,L.notices,L.who,L.typ_cost,L.result]],
      body:d.common.map(p=>[p.p,p.sym,p.who,p.cost,p.res+(p.ref?'\n'+p.ref:'')]),
      columnStyles:{0:{cellWidth:46,fontStyle:SEMI},2:{cellWidth:22,fontStyle:SEMI},3:{cellWidth:26},4:{cellWidth:30}},
      didParseCell:c=>{if(c.section!=='body')return;const p=d.common[c.row.index];if(p.top)c.cell.styles.fillColor=TOP;
        if(c.column.index===4){c.cell.styles.textColor=COL[p.cls];c.cell.styles.fontStyle=SEMI}}});

    /* checklist */
    h2(L.checklist);
    let last='';
    table({head:[[L.section,L.check,L.result_s,L.note]],
      body:d.checklist.map(r=>{const s=r.sec===last?'':r.sec;last=r.sec;return [s,r.t+(r.mark?' '+r.mark:''),r.res,r.note]}),
      columnStyles:{0:{cellWidth:24,fontStyle:SEMI},2:{cellWidth:28,fontStyle:SEMI},3:{cellWidth:24,textColor:MUT,fontSize:7.8}},
      didParseCell:c=>{if(c.section==='body'&&c.column.index===2)c.cell.styles.textColor=COL[d.checklist[c.row.index].cls]}});
    y+=small(L.legend,y+2)+1;

    /* OBD */
    h2(L.obd);
    if(d.obd.done){
      if(d.obd.codes.length)table({head:[[L.obd_code,L.obd_desc,L.est]],body:d.obd.codes.map(c=>[c.code,c.desc,c.cost]),columnStyles:{0:{cellWidth:22,fontStyle:SEMI},2:{cellWidth:30,halign:'right'}}});
      else{font('n',9);doc.text(L.obd_none,M,y+4);y+=7}
      if(d.obd.ready){font('n',9);doc.text(L.obd_ready+': '+d.obd.ready,M,y+4);y+=6}
      if(d.obd.warn){font('b',8.5,ORA);const w=doc.splitTextToSize(d.obd.warn,CW);doc.text(w,M,y+3);y+=w.length*4+2}
    } else {font('n',9,MUT);doc.text(L.noscan,M,y+4);y+=8}

    /* photos */

    /* voice notes */
    if(d.voice.length){
      h2(L.voice_notes);
      d.voice.forEach((v,i)=>{
        font('n',9.5);const TL=doc.splitTextToSize('"'+v.text+'"',CW-10);
        const mp=L.mapped+' '+v.mapped.map(m=>m.label+' ('+(m.ok?L.ok:L.nok)+')').join('  ·  ');
        font('n',8);const L2=doc.splitTextToSize(mp,CW-10);
        const h=8+TL.length*4.4+L2.length*3.6+6;need(h);
        doc.setFillColor(...GREY);doc.rect(M,y,CW,h,'F');doc.setFillColor(...LIME);doc.rect(M,y,1.4,h,'F');
        font('b',8.5);doc.text(`${L.voice_note} ${i+1}  ·  ${v.time}`,M+5,y+5);
        doc.setFont(F,'normal');doc.setFontSize(9.5);doc.setTextColor(...INK);doc.text(TL,M+5,y+10);
        font('n',8,DG);doc.text(L2,M+5,y+10+TL.length*4.4+1);
        font('n',7.5,MUT);doc.text(v.conf,M+5,y+h-2.5);
        y+=h+3;
      });
    }

    /* not checked */
    need(14+d.notChecked.length*8);h2(L.not_checked);
    table({head:[[L.check,L.reason,'']],body:d.notChecked.map(([t,w])=>[t,w,L.mech_check]),columnStyles:{1:{cellWidth:48,textColor:ORA,fontStyle:SEMI},2:{cellWidth:30,textColor:MUT}}});
    y+=small(L.disclaimer,y+2)+1;

    /* sign-off */
    need(34);h2(L.signoff);
    const hw=CW/2-1;doc.setFillColor(...GREY);doc.rect(M,y,hw,24,'F');doc.rect(M+hw+2,y,hw,24,'F');
    font('n',7.5,MUT);doc.text(L.salesperson,M+4,y+5);doc.text(L.mech_review,M+hw+6,y+5);
    font('b',9);doc.text(`${d.user.name}  ·  ${d.user.id}`,M+4,y+11);
    font('n',8.5);doc.text(L.signed_dig,M+4,y+15.5);doc.text(`${d.date}, ${d.time}`,M+4,y+20);
    doc.text(L.name+': ______________________',M+hw+6,y+12);doc.text(L.date+': ______________________',M+hw+6,y+19);

    /* photos last: 2 per page */
    PHOTOS();

    /* footers */
    const n=doc.getNumberOfPages();
    for(let i=1;i<=n;i++){doc.setPage(i);font('n',7,MUT);
      doc.text(L.student,M,290);
      doc.text(`${L.page} ${i} / ${n}`,W-M,290,{align:'right'})}
    return doc;
  };
})(typeof window!=='undefined'?window:globalThis);
