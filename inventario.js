// Inventário permanente: guarda equipamentos e móveis, preservando nível e visual.
function guardarSelecionado(){
 if(!sel||PEND)return;
 const o=sel;if(isChair(o))return toast('Guarde a mesa para levar as cadeiras juntas.');
 if(isStove(o)&&o.c)return toast('Finalize a receita antes de guardar o aparelho.');
 const item={t:o.t,lv:o.lv||1,r:o.r||0,sk:o.sk||'',sp:o.sp||0};
 if(isTable(o))item.ax=o.ax;
 S.inventory??=[];S.inventory.push(item);
 for(const e of ents)if(e.k==='c'&&e.table===o)e.table=null;
 for(const g of groupOf(o)){kickFrom(g);const idx=S.objs.indexOf(g);if(idx>=0)S.objs.splice(idx,1)}
 sel=null;sellArm=false;save();renderBar();hint();toast('📦 '+DEF[item.t].n+' guardado no inventário!');
}
function mostrarInventario(B){
 $('shT').textContent='📦 Meu Inventário';
 const itens=S.inventory||[],livres=Object.entries(S.free||{}).filter(([k,n])=>n>0&&DEF[k]);
 B.innerHTML='<p class="note">Guarde mesas, fogões, fornos, geladeiras e decorações no modo edição. Eles conservam as melhorias. Toque em Colocar para reutilizar sem pagar.</p>'+
 (itens.map((it,i)=>'<div class="row"><div style="font-size:28px">'+(isTable(it)?'🪑':STATION[it.t]==='forno'?'♨️':STATION[it.t]==='gelo'?'❄️':STATION[it.t]==='fogao'?'🔥':'🪴')+'</div><div><div class="t">'+DEF[it.t].n+'</div><div class="s">Nível '+(it.lv||1)+' · Seu para sempre</div></div><button class="btn b2" data-invplace="'+i+'">Colocar</button></div>').join('')||'<p class="note">Nenhum móvel guardado ainda.</p>')+
 (livres.length?'<h4>Presentes disponíveis</h4>'+livres.map(([k,n])=>'<div class="row"><div>🎁</div><div><b>'+DEF[k].n+'</b><div class="s">'+n+' unidade(s)</div></div><button class="btn" data-buy="'+k+'">Colocar</button></div>').join(''):'');
}
function colocarInventario(i){
 const it=(S.inventory||[])[i];if(!it||!DEF[it.t])return;
 const pos=freeTile(DEF[it.t].k==='mesa'?'pair':false);
 if(!pos)return toast('Sem espaço para colocar. Amplie o café ou guarde outro item.');
 if(PEND)cancelBuy();const o={...it,id:S.uid++,x:pos.x,y:pos.y,pend:1};delete o.c;
 S.objs.push(o);if(isTable(o)){addPair(o);S.objs.filter(c=>c.tb===o.id).forEach(c=>c.pend=1)}
 PEND={o,price:0,fr:true,inv:{...it},invIndex:i,chain:0};
 closeSheet();if(!edit)setEdit(true);sel=o;renderBar();hint();toast('Escolha a posição e confirme para recolocar gratuitamente.');
}
