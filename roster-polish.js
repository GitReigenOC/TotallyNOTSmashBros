(function(){
  var q='',series='ALL';
  function cards(){return Array.prototype.slice.call(document.querySelectorAll('#rosterGrid .ui3-char:not(.ui3-char-random)'));}
  function apply(){
    var n=0,list=cards(),grid0=document.getElementById('rosterGrid');
    // remember how tall a card is while the whole roster is showing, so a filtered grid keeps the same card size instead of stretching it (and its canvas) to fill the space
    var filtering=!!q||series!=='ALL';
    if(grid0&&!list.some(function(c){return c.classList.contains('cs-hide');})){var r0=list.length&&list[0].getBoundingClientRect();if(r0&&r0.height>20)grid0._rowH=r0.height;}
    if(grid0&&!filtering){grid0.style.gridAutoRows='';grid0.style.alignContent='';}
    else if(grid0&&grid0._rowH){grid0.style.gridAutoRows=grid0._rowH+'px';grid0.style.alignContent='start';}
    list.forEach(function(c){
      var id=c.id.replace('charCard_',''),s=(window.ROSTER||{})[id]||{};
      var hay=((s.name||'')+' '+(s.series||'')).toLowerCase();
      var ok=(!q||hay.indexOf(q)>-1)&&(series==='ALL'||s.series===series);
      c.classList.toggle('cs-hide',!ok);if(ok)n++;
    });
    var ct=document.getElementById('csCount');if(ct)ct.textContent=n+' / '+list.length+' FIGHTERS';
  }
  function build(){
    var grid=document.getElementById('rosterGrid');if(!grid||!window.ROSTER)return;
    cards().forEach(function(c,i){c.style.setProperty('--i',Math.min(i,40));c.tabIndex=0;
      if(!c._kb){c._kb=1;c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click();}});}});
    var box=document.getElementById('csSeriesChips');
    if(box&&!box.children.length){
      var set={};Object.values(window.ROSTER).forEach(function(r){set[r.series]=1;});
      ['ALL'].concat(Object.keys(set)).forEach(function(s){
        var b=document.createElement('button');b.type='button';b.className='cs-schip'+(s==='ALL'?' on':'');b.textContent=s;
        b.onclick=function(){series=s;Array.prototype.forEach.call(box.children,function(x){x.classList.toggle('on',x===b);});apply();};
        box.appendChild(b);});
    }
    apply();
  }
  var inp=document.getElementById('csSearch');
  if(inp)inp.addEventListener('input',function(){q=inp.value.trim().toLowerCase();apply();});
  var grid=document.getElementById('rosterGrid');
  if(grid)new MutationObserver(build).observe(grid,{childList:true});
  build();
})();
