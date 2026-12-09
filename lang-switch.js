/* Serdar Tennis – gemeinsamer Sprachumschalter für alle Embeds (eine Quelle für Sprachliste, Aussehen und Verhalten).
   Sprachen: Deutsch (Standard), English, Türkçe, 日本語, 中文, Українська, Русский.
   Auswahl: ?lang= > gespeicherte Wahl (localStorage serdartennis_lang_v2) > Deutsch. Andere offene Embeds folgen über das storage-Event.
   Nutzung: stLangSwitcher(host,{get:fn()->lang, set:fn(lang,persist), label:fn()->aria-label}) */
(function(){
  var LIST=['de','en','tr','ja','zh','uk','ru'];
  var META={
    de:{locale:'de-DE',html:'de',label:'DE',name:'Deutsch'},
    en:{locale:'en-GB',html:'en',label:'EN',name:'English'},
    tr:{locale:'tr-TR',html:'tr',label:'TR',name:'Türkçe'},
    ja:{locale:'ja-JP',html:'ja',label:'日本語',name:'日本語'},
    zh:{locale:'zh-CN',html:'zh-CN',label:'中文',name:'简体中文'},
    uk:{locale:'uk-UA',html:'uk',label:'УКР',name:'Українська'},
    ru:{locale:'ru-RU',html:'ru',label:'РУС',name:'Русский'}
  };
  var ARIA={de:'Sprache wählen',en:'Choose language',tr:'Dil seçin',ja:'言語を選択',zh:'选择语言',uk:'Обрати мову',ru:'Выбрать язык'};
  var KEY='serdartennis_lang_v2';
  var CSS=''+
  '.langsw{position:relative;display:flex;justify-content:flex-end;margin:0 0 10px;z-index:40}'+
  '.langbtn{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--sand,#D9CDB8);border-radius:20px;padding:5px 10px 5px 8px;cursor:pointer;font-family:Poppins,"Avenir Next",Avenir,Montserrat,Helvetica,Arial,sans-serif;font-weight:600;font-size:12px;line-height:1.2;color:var(--dark,#3D3A36);box-shadow:0 2px 8px rgba(61,58,54,.05);white-space:nowrap}'+
  '.langbtn:hover,.langbtn[aria-expanded="true"]{border-color:var(--olive,#5E6D55)}'+
  '.langbtn svg{width:15px;height:15px;stroke:var(--olive,#5E6D55);fill:none;stroke-width:1.7;flex:0 0 auto}'+
  '.langmenu{position:absolute;right:0;top:calc(100% + 6px);background:#fff;border:1px solid var(--sand,#D9CDB8);border-radius:14px;box-shadow:0 10px 28px rgba(61,58,54,.14);padding:6px;min-width:188px;max-width:calc(100vw - 16px);box-sizing:border-box}'+
  '.langmenu[hidden]{display:none}'+
  '.langmenu button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;background:none;border:0;border-radius:10px;padding:7px 10px;min-height:34px;cursor:pointer;font-family:Poppins,"Avenir Next",Avenir,Montserrat,Helvetica,Arial,sans-serif;font-size:13.5px;font-weight:500;color:var(--dark,#3D3A36);text-align:left}'+
  '.langmenu button .ln{color:#1A1A1A;font-weight:400;font-size:12.5px}'+
  '.langmenu button.on{background:var(--cream,#F3E8D8);color:var(--olive,#5E6D55)}'+
  '.langmenu button:hover,.langmenu button:focus-visible{background:var(--cream,#F3E8D8);outline:none}'+
  '@media (max-width:640px){.langbtn{font-size:11.5px;padding:4px 9px 4px 7px}}';
  function css(){ if(document.getElementById('st-langsw-css')) return; var s=document.createElement('style'); s.id='st-langsw-css'; s.textContent=CSS;
    var h=document.head||document.documentElement; h.insertBefore(s,h.firstChild); /* zuerst: seiteneigene Regeln können ergänzen */ }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  var GLOBE='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>';
  function mount(host,o){
    css();
    var w=document.createElement('div'); w.className='langsw';
    function cur(){ var l=o.get(); return META[l]?l:'de'; }
    function label(){ var l=cur(); return (o.label&&o.label())||ARIA[l]||ARIA.de; }
    function build(){
      var l=cur(), m=META[l];
      w.innerHTML='<button type="button" class="langbtn" aria-haspopup="listbox" aria-expanded="false" aria-label="'+esc(label())+'">'+GLOBE+'<span>'+m.label+'</span></button>'+
        '<div class="langmenu" hidden role="listbox" aria-label="'+esc(label())+'">'+LIST.map(function(k){ var x=META[k];
          return '<button type="button" role="option" class="'+(k===l?'on':'')+'" data-lang="'+k+'" aria-selected="'+(k===l)+'" lang="'+x.html+'"><span>'+x.label+'</span><span class="ln">'+x.name+'</span></button>'; }).join('')+'</div>';
    }
    function menu(){ return w.querySelector('.langmenu'); }
    function close(){ var mn=menu(), b=w.querySelector('.langbtn'); if(mn&&!mn.hidden){ mn.hidden=true; b.setAttribute('aria-expanded','false'); } }
    function pick(l){ close(); if(META[l]&&l!==cur()){ o.set(l,true); build(); } }
    w.addEventListener('click',function(e){
      e.stopPropagation();
      var opt=e.target.closest('[data-lang]'); if(opt){ pick(opt.getAttribute('data-lang')); return; }
      if(e.target.closest('.langbtn')){ var mn=menu(), b=w.querySelector('.langbtn'); mn.hidden=!mn.hidden; b.setAttribute('aria-expanded',String(!mn.hidden));
        if(!mn.hidden){ var on=mn.querySelector('.on')||mn.querySelector('button'); if(on) try{ on.focus({preventScroll:true}); }catch(x){} } }
    });
    w.addEventListener('keydown',function(e){ var mn=menu(); if(!mn||mn.hidden) return; var bs=[].slice.call(mn.querySelectorAll('button')), i=bs.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){ e.preventDefault(); bs[(i+1)%bs.length].focus(); } else if(e.key==='ArrowUp'){ e.preventDefault(); bs[(i-1+bs.length)%bs.length].focus(); } });
    document.addEventListener('click',close);
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
    window.addEventListener('storage',function(e){ if(e.key===KEY&&META[e.newValue]&&e.newValue!==cur()){ o.set(e.newValue,false); build(); } });
    build(); host.insertBefore(w,host.firstChild);
    return {rebuild:build,el:w};
  }
  window.ST_LANG_LIST=LIST; window.ST_LANG_META=META; window.ST_LANG_KEY=KEY; window.stLangSwitcher=mount;
})();
