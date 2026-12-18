/* BTG! Life in Upper Cockup — independent, data-only entertainment feed. */
'use strict';
window.BTG_ENTERTAINMENT=(()=>{
  const FEED='entertainment/feed.json';
  const KEY='btg:upper-cockup:entertainment:v1';
  const CATEGORIES={
    news:{icon:'📰',title:'The Daily Cock-Up',desc:'Village news and newspaper clippings'},
    story:{icon:'📖',title:'Village Stories',desc:'Stories, comedy episodes and continuing adventures'},
    camera:{icon:'📷',title:'Caught on Camera',desc:'Photos, captions and unfortunate evidence'},
    radio:{icon:'📻',title:'Cock-Up FM',desc:'Broadcasts and radio transcripts'},
    special:{icon:'🎉',title:'Special Features',desc:'Seasonal events and one-off features'},
    incident:{icon:'📁',title:'Incident Archive',desc:'Disasters and other inconveniences'}
  };
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const str=(s,max=5000)=>typeof s==='string'&&s.length>0&&s.length<=max;
  const asset=s=>typeof s==='string'&&/^(?:art|entertainment\/assets)\/[a-zA-Z0-9_-]+\.(?:webp|png|jpe?g)$/i.test(s);
  const cleanDate=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
  const validBlock=b=>{
    if(!b||typeof b!=='object')return false;
    if(['paragraph','heading','quote','direction'].includes(b.type))return str(b.text,20000);
    if(b.type==='dialogue')return str(b.speaker,120)&&str(b.text,20000);
    if(b.type==='image')return asset(b.src)&&str(b.alt,300)&&(b.caption===undefined||str(b.caption,2000));
    return false;
  };
  function validate(data){
    if(!data||data.schema!==1||!Number.isSafeInteger(data.revision)||data.revision<1||!Array.isArray(data.entries)||data.entries.length>5000)throw Error('Unsupported entertainment feed.');
    const ids=new Set();
    for(const e of data.entries){
      if(!e||!str(e.id,64)||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.id)||ids.has(e.id)||!Object.hasOwn(CATEGORIES,e.category)||!cleanDate(e.date)||!str(e.title,200)||!str(e.summary,1200)||!Array.isArray(e.blocks)||!e.blocks.length||e.blocks.length>300||!e.blocks.every(validBlock)||(e.cover!==undefined&&(!e.cover||!asset(e.cover.src)||!str(e.cover.alt,300)))||(e.test!==undefined&&typeof e.test!=='boolean'))throw Error('Invalid or duplicate entertainment release.');
      ids.add(e.id);
    }
    return {schema:1,revision:data.revision,entries:[...data.entries].sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id))};
  }
  let current=null,loading=null,checked=false,notice='',archiveQuery='';
  try{const raw=localStorage.getItem(KEY);if(raw)current=validate(JSON.parse(raw));}catch(e){}
  const entries=()=>current?.entries||[];
  const date=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  function countHome(){
    const el=document.getElementById('entertainmentCount');
    if(el)el.textContent=current?String(entries().length):'—';
  }
  async function refresh(){
    if(loading)return loading;
    loading=(async()=>{
      try{
        const response=await fetch(FEED,{cache:'no-store'});
        if(!response.ok)throw Error('Release feed unavailable.');
        const data=validate(await response.json());
        if(current&&data.revision<current.revision)throw Error('Older feed ignored.');
        current=data;checked=true;
        notice=(!navigator.onLine||response.headers.get('X-BTG-Offline')==='1')?'Offline — showing the last saved releases.':'Entertainment is up to date.';
        try{localStorage.setItem(KEY,JSON.stringify(current));}catch(e){notice+=' Local text backup unavailable; offline access depends on the browser cache.';}
      }catch(e){
        checked=true;notice=current?'Could not check for new releases. Showing the last saved edition.':'No release feed available yet. Connect to the internet and try again.';
      }finally{loading=null;countHome();}
    })();
    return loading;
  }
  const route=()=>location.hash.slice(1)||'home';
  const listURL=(category='all')=>'#entertainment/'+category;
  const isRoute=k=>k==='entertainment'||k.startsWith('entertainment/');
  const label=e=>CATEGORIES[e.category].title;
  const badge=e=>e.test?'<span class="weekly-test">TEST · NON-CANON</span>':'';
  const meta=e=>'<div class="weekly-meta">'+esc(label(e))+' <span aria-hidden="true">·</span> '+esc(date(e.date))+'</div>';
  function image(src,alt,cls='weekly-photo'){return '<img class="'+cls+'" src="'+esc(src)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">';}
  function entryCard(e,latest=false){
    return '<a class="weekly-card '+(latest?'weekly-latest':'')+'" href="#entertainment/read/'+esc(e.id)+'">'+(e.cover?image(e.cover.src,e.cover.alt,'weekly-cover'):'')+'<div class="weekly-card-body">'+badge(e)+meta(e)+'<h2>'+esc(e.title)+'</h2><p>'+esc(e.summary)+'</p><span class="weekly-read">Read release ›</span></div></a>';
  }
  const cats=()=>Object.entries(CATEGORIES).map(([id,c])=>'<a class="tile weekly-category" href="'+listURL(id)+'"><span class="symbol" aria-hidden="true">'+c.icon+'</span><strong>'+esc(c.title)+'</strong><small>'+esc(c.desc)+'</small><span class="weekly-category-count">'+entries().filter(e=>e.category===id).length+' releases</span></a>').join('');
  function header(title,desc,back='#home',backLabel='Town centre'){
    return '<a class="back" href="'+back+'">‹ '+esc(backLabel)+'</a><h1>'+esc(title)+'</h1><p class="muted">'+esc(desc)+'</p>';
  }
  const status=()=>'<div class="weekly-toolbar"><p id="weeklyStatus" class="muted" role="status">'+esc(notice||'Checking for releases…')+'</p><button class="btn alt" id="weeklyRefresh">Check for new content</button></div>';
  const noContent=msg=>'<section class="panel weekly-empty"><h2>'+esc(msg)+'</h2><p class="muted">New approved releases will appear here.</p></section>';
  function hub(){
    const latest=entries()[0];
    return header('Life in Upper Cockup','The village in all its questionable glory.')+status()+
      '<p class="sectionlabel weekly-section">Latest release</p>'+(latest?entryCard(latest,true):noContent(checked?'Nothing published yet':'Checking for the latest release'))+
      '<p class="sectionlabel weekly-section">Browse entertainment</p><nav class="tiles" aria-label="Entertainment categories">'+cats()+'</nav>'+
      '<a class="weekly-archive-link" href="'+listURL()+'"><span aria-hidden="true">📚</span><span><strong>Complete Archive</strong><small>Search all '+entries().length+' releases</small></span><b aria-hidden="true">›</b></a>';
  }
  function archive(category){
    const all=category==='all';
    const group=all?null:CATEGORIES[category];
    if(!all&&!group)return header('Entertainment','Category not found.','#entertainment','Life in Upper Cockup');
    return header(all?'Complete Archive':group.title,all?'Every published release, newest first.':group.desc,'#entertainment','Life in Upper Cockup')+status()+
      '<section class="panel weekly-filter"><label for="weeklySearch">Search titles, dates and story text</label><input class="search" id="weeklySearch" type="search" placeholder="Search releases…" value="'+esc(archiveQuery)+'"><p class="muted" id="weeklyCount" role="status"></p></section><div id="weeklyResults" class="weekly-results"></div>';
  }
  function archiveResults(category){
    const results=document.getElementById('weeklyResults'),count=document.getElementById('weeklyCount');
    if(!results||!count)return;
    const q=archiveQuery.trim().toLowerCase();
    const found=entries().filter(e=>(category==='all'||e.category===category)&&[e.title,e.summary,e.date,label(e),...e.blocks.flatMap(b=>[b.text,b.speaker,b.caption,b.alt])].join(' ').toLowerCase().includes(q));
    count.textContent=found.length+' '+(found.length===1?'release':'releases');
    results.innerHTML=found.length?found.map(e=>entryCard(e)).join(''):noContent(q?'No matching releases':checked?'No releases here yet':'Checking for releases');
  }
  function block(b){
    if(b.type==='image')return '<figure class="weekly-figure"><a href="'+esc(b.src)+'" target="_blank" rel="noopener">'+image(b.src,b.alt)+'</a>'+(b.caption?'<figcaption>'+esc(b.caption)+'</figcaption>':'')+'</figure>';
    if(b.type==='heading')return '<h2>'+esc(b.text)+'</h2>';
    if(b.type==='quote')return '<blockquote>'+esc(b.text)+'</blockquote>';
    if(b.type==='direction')return '<p class="weekly-direction">'+esc(b.text)+'</p>';
    if(b.type==='dialogue')return '<p class="weekly-dialogue"><strong>'+esc(b.speaker)+':</strong> '+esc(b.text)+'</p>';
    return '<p>'+esc(b.text)+'</p>';
  }
  function detail(e){
    if(!e)return header('Release not available','This release is not in the current edition.','#entertainment','Life in Upper Cockup')+status();
    return header(e.title,e.summary,'#entertainment/'+e.category,label(e))+
      '<article class="panel weekly-article weekly-'+e.category+'">'+badge(e)+meta(e)+
      (e.cover&&!e.blocks.some(b=>b.type==='image'&&b.src===e.cover.src)?image(e.cover.src,e.cover.alt):'')+
      e.blocks.map(block).join('')+'</article><section class="panel weekly-offline"><button class="btn alt" id="weeklyDownload">Save release for offline reading</button><p class="muted" id="weeklyDownloadStatus" role="status">Text is stored when available. Save to keep this release’s images as well.</p></section>';
  }
  async function download(e,button,out){
    button.disabled=true;out.textContent='Saving release…';
    try{
      if(!('caches' in window))throw Error('Offline cache is not available in this browser.');
      const base=new URL('./',location.href);
      const cacheName='btg-upper-cockup-'+base.pathname+'-entertainment-v1';
      const cache=await caches.open(cacheName);
      // Save a validated feed, plus every picture used by this release.
      const paths=[...new Set([e.cover?.src,...e.blocks.filter(b=>b.type==='image').map(b=>b.src)].filter(Boolean))];
      const data=JSON.stringify(current);
      if(!data)throw Error('Release unavailable.');
      await cache.put(new URL(FEED,base),new Response(data,{headers:{'Content-Type':'application/json'}}));
      for(const path of paths){
        const url=new URL(path,base);
        const existing=await cache.match(url);
        if(existing)continue;
        const response=await fetch(url);
        if(!response.ok)throw Error('An image could not be downloaded.');
        await cache.put(url,response.clone());
      }
      out.textContent='Saved for offline reading on this device.';
    }catch(e){out.textContent='Could not save the complete release: '+e.message;}
    finally{button.disabled=false;}
  }
  function draw(app,k){
    const detailRoute=k.startsWith('entertainment/read/');
    const category=k.split('/')[1]||'';
    const entry=detailRoute?entries().find(e=>e.id===k.split('/')[2]):null;
    app.innerHTML=detailRoute?detail(entry):category?archive(category):hub();
    document.title=(entry?.title||(category==='all'?'Complete Archive':CATEGORIES[category]?.title)||'Life in Upper Cockup')+' | BTG!';
    const check=document.getElementById('weeklyRefresh');
    if(check)check.onclick=async()=>{check.disabled=true;document.getElementById('weeklyStatus').textContent='Checking for releases…';await refresh();if(route()===k){const active=document.activeElement;draw(app,k);if(active===check)document.getElementById('weeklyRefresh')?.focus();}};
    const input=document.getElementById('weeklySearch');
    if(input){input.oninput=()=>{archiveQuery=input.value;archiveResults(category);};archiveResults(category);}
    const saveButton=document.getElementById('weeklyDownload');
    if(saveButton&&entry)saveButton.onclick=()=>download(entry,saveButton,document.getElementById('weeklyDownloadStatus'));
  }
  function render(app,k){
    draw(app,k);
    const before=current?.revision;
    refresh().then(()=>{
      if(route()!==k)return;
      if(before!==current?.revision){const focused=document.activeElement?.id;const input=document.getElementById('weeklySearch');const selection=input&&[input.selectionStart,input.selectionEnd];draw(app,k);if(focused==='weeklySearch'){const replacement=document.getElementById(focused);replacement?.focus();try{if(selection)replacement.setSelectionRange(...selection);}catch(e){}}}
      else {const el=document.getElementById('weeklyStatus');if(el)el.textContent=notice;if(!current&&k==='entertainment')draw(app,k);else if(!current&&document.getElementById('weeklyResults'))archiveResults(k.split('/')[1]);}
    });
  }
  return {isRoute,render,refresh,countHome,validate};
})();
