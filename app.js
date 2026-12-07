const watches=[
 {id:'open-dial',name:'The open dial',image:'one',type:'Heritage',caption:'An open dial, polished case and stitched leather strap.',note:'The exposed mechanism draws the eye to the lower half of the dial. The warm leather brings the bright case back into balance.'},
 {id:'steel-bracelet',name:'Steel on steel',image:'three',type:'Heritage',caption:'A dark dial framed by a brushed metal bracelet.',note:'A broad bracelet gives this design its weight. The dark dial keeps the hands and hour markers easy to pick out.'},
 {id:'minimal-pair',name:'The minimal pair',image:'two',type:'Contemporary',caption:'Two pale straps and a study in dial contrast.',note:'With the same restrained silhouette, the light and dark faces read quite differently. The contrast is clearest at a glance.'}
];
const stories=[
 {id:'reading-a-dial',title:'Reading a dial',tag:'Design notes',paragraphs:['Start with the hands. Their shape, length and contrast against the dial determine how quickly the time comes into focus. A minute hand that reaches the outer track makes the smallest divisions easy to read.','Then look at the spaces between the elements. Applied markers catch light differently from printed numerals. A date window interrupts the rhythm of the hours. Those choices can make two watches of the same diameter feel entirely different on the wrist.']},
 {id:'condition',title:'What a condition report should tell you',tag:'Buying pre-owned',paragraphs:['Begin with the exact watch on offer. A useful report pairs close photographs with observations about the case edges, crystal, dial, hands and bracelet. Ask for the marks you would see in daylight, including the ones a studio light might hide.','Read the service history separately. A dated invoice can establish what work a watchmaker carried out. An undocumented service leaves a question for the buyer. Water resistance and timekeeping each need their own dated test if a seller makes a claim about them.']}
];
const main=document.querySelector('main'),dialog=document.querySelector('dialog');
let saved=[];try{saved=JSON.parse(localStorage.getItem('sn-saved')||'[]').filter(id=>watches.some(w=>w.id===id))}catch{}
const photo = (watch, priority = false) => `<img src="./assets/watch-${watch.image}.jpg" alt="${watch.caption}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const card = watch => `
  <a class="card" href="#watch/${watch.id}">
    <div class="card-image" data-image="${watch.image}">${photo(watch)}</div>
    <div class="card-caption"><h3>${watch.name}</h3><span class="kicker">${watch.type}</span></div>
  </a>`;

function home() {
  const featured = watches.find(watch => watch.id === 'steel-bracelet');
  return `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-stage">
        <canvas class="liquid" aria-hidden="true"></canvas>
        <div class="hero-content">
          <div class="hero-copy">
            <p class="kicker">Independent watch retailer · Durban</p>
            <h1 id="hero-title">Vintage &amp; modern watches.</h1>
            <p class="hero-description">Preview our first collection or get help finding a specific watch.</p>
            <div class="hero-actions">
              <a class="btn hero-primary" href="#collection">Explore Edition 001</a>
              <a class="text-link" href="#services">Request sourcing</a>
            </div>
          </div>
          <a class="hero-feature" href="#watch/${featured.id}" aria-labelledby="hero-watch-name">
            <div class="hero-feature-media">${photo(featured, true)}</div>
            <div class="hero-feature-caption">
              <span class="kicker">From Edition 001</span>
              <span id="hero-watch-name">${featured.name}</span>
            </div>
          </a>
        </div>
      </div>
    </section>
    <section class="wrap edition">
      <div class="edition-label kicker" data-reveal>Edition 001 · Collection preview</div>
      <div data-reveal>
        <h2>Past &amp; Present</h2>
        <p class="intro">Three studies in dial, case and bracelet design.</p>
        <a class="btn" href="#collection">Explore the collection</a>
      </div>
    </section>
    <section class="band watch-gallery" aria-label="Edition 001 watch studies">
      <div class="wrap">
        ${watches.map(watch => `
          <a class="watch-study" href="#watch/${watch.id}" data-reveal>
            <div class="card-image" data-image="${watch.image}" data-drift>${photo(watch)}</div>
            <div class="card-caption"><h3>${watch.name}</h3><span class="kicker">${watch.type}</span></div>
          </a>`).join('')}
      </div>
    </section>
    <section class="wrap journal-preview">
      <div class="section-heading" data-reveal><h2>Journal</h2><a class="text-link" href="#journal">All articles</a></div>
      <div data-reveal>${storyLinks()}</div>
    </section>
    <section class="band">
      <div class="wrap service-band" data-reveal>
        <div><p class="kicker">Sourcing &amp; consignment</p><h2>A watch in mind?</h2></div>
        <div><p>Tell us about a watch you’re looking for or one you’d like to pass on.</p>
          <div class="actions"><a class="btn" href="#services">Find a watch</a><a class="btn" href="#services/consign">Consign a watch</a></div>
        </div>
      </div>
    </section>`;
}

function collection(filter = 'All') {
  const visible = watches.filter(watch => filter === 'All' || watch.type === filter);
  return `
    <section class="wrap">
      <p class="kicker">Edition 001 · Collection preview</p>
      <h1 class="page">Past &amp; Present</h1>
      <p class="intro">Three design studies introduce the collection. Launch inventory and rand prices will follow.</p>
      <div class="tabs" role="group" aria-label="Filter collection">
        ${['All', 'Heritage', 'Contemporary'].map(value => `<button data-filter="${value}" aria-pressed="${value === filter}">${value}</button>`).join('')}
      </div>
      <div class="gallery">${visible.map(card).join('')}</div>
    </section>`;
}

function storyLinks() {
  return stories.map(story => `
    <a class="entry" href="#journal/${story.id}">
      <span class="kicker">${story.tag}</span>
      <h3>${story.title}</h3>
    </a>`).join('');
}
function detail(w){return '<article class="wrap detail"><div class="product-photo" data-image="'+w.image+'">'+photo(w,true)+'</div><div class="detail-copy"><a class="back" href="#collection">Collection</a><p class="kicker">'+w.type+' · Edition 001</p><h1 class="page">'+w.name+'</h1><p>'+w.note+'</p><div class="actions"><a class="btn" href="#services/'+w.id+'">Source a similar watch</a><button class="secondary" data-save="'+w.id+'">'+(saved.includes(w.id)?'Remove from saved':'Save watch')+'</button></div><div class="report"><strong>Collection study</strong><small>Editorial photograph. Availability and pricing pending.</small></div><details><summary>Condition &amp; authenticity</summary><p>This design study has no inspected sale piece. Each sale listing will identify the reference, document visible wear, disclose replaced parts where known and give the basis for authentication.</p></details></div></article>'}
function journal(id){let s=stories.find(x=>x.id===id);if(s)return '<article class="wrap story"><a class="back" href="#journal">Journal</a><p class="kicker">'+s.tag+'</p><h1 class="page">'+s.title+'</h1>'+s.paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</article>';return '<section class="wrap"><span class="kicker">Second Nature</span><h1 class="page">Journal</h1>'+storyLinks()+'</section>'}
function services(id){const w=watches.find(w=>w.id===id);return '<section class="wrap"><span class="kicker">Personal service</span><h1 class="page">Sourcing &amp; consignment</h1><form class="form"><p class="preview-note">Enquiry submissions open at launch.</p><fieldset disabled><label>How can we help?<select name="service"><option>Find a watch</option><option'+(id==='consign'?' selected':'')+'>Consign a watch</option></select></label><label>Your name<input name="name" autocomplete="name" maxlength="100" required></label><label>Email address<input type="email" name="email" autocomplete="email" required maxlength="200"></label><label>About the watch<textarea name="message" required maxlength="4000" placeholder="Include the maker, reference or details you have in mind.">'+(w?'I am looking for a watch similar to '+w.name+'.':'')+'</textarea></label><button class="btn">Submit enquiry</button></fieldset></form></section>'}
function render(){const [page,id]=location.hash.slice(1).split('/');const w=watches.find(x=>x.id===id);main.innerHTML=page==='collection'?collection():page==='watch'&&w?detail(w):page==='services'?services(id):page==='journal'?journal(id):page==='archive'?'<section class="wrap"><span class="kicker">Sold watches</span><h1 class="page">The archive</h1><p>After each sale, the watch and its condition report will stay in this collection. The archive begins with our first sale.</p><a class="text-link" href="#collection">Explore Edition 001</a></section>':home();const activePage = page === 'watch' ? 'collection' : page;
document.querySelectorAll('header nav a').forEach(link => {
  if (link.hash === '#' + activePage) link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
});
document.body.classList.toggle('home-page', Boolean(main.querySelector('.hero')));
document.title=(main.querySelector('h1')?.textContent.replace(/\s+/g,' ').trim()||'Collection')+' | Second Nature';window.scrollTo(0,0);
window.setupHomeMotion(main);
}
function refreshSaved(){document.querySelector('#count').textContent=saved.length;document.querySelector('#saved').innerHTML=saved.length?saved.map(id=>{const w=watches.find(x=>x.id===id);return '<div class="entry"><a class="text-link" href="#watch/'+id+'">'+w.name+'</a> <button data-save="'+id+'">Remove</button></div>'}).join(''):'<p class="empty">Save a collection study to revisit it here.</p>'}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(dialog.open&&e.target.closest('a'))dialog.close();if(!b)return;if(b.id==='bag'){refreshSaved();dialog.showModal()}if(b.id==='close')dialog.close();if(b.dataset.filter){main.innerHTML=collection(b.dataset.filter);main.querySelector('[aria-pressed=true]').focus()}if(b.dataset.save){const id=b.dataset.save;saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];try{localStorage.setItem('sn-saved',JSON.stringify(saved))}catch{}refreshSaved();if(!dialog.open)b.textContent=saved.includes(id)?'Remove from saved':'Save watch'}});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
window.addEventListener('hashchange',render);refreshSaved();render();
