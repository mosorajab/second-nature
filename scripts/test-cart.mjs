import { readFile } from 'node:fs/promises';

// Offline tests: no genuine customer emails or Web3Forms calls.
async function runCartTests(source) {
  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const storage=new Map(),listeners={},feedback={textContent:''},headerCount={},headerLink={setAttribute(){}},notice={};
  const mock={addEventListener(){},querySelectorAll(){return [];}};
  const document={
    querySelector(selector){return ({main:mock,dialog:mock,'.skip':mock,'#cart-feedback':feedback,'#cart-count':headerCount,'#cart-link':headerLink,'#cart-notice':notice})[selector]||null;},
    querySelectorAll(){return [];},addEventListener(type,fn){(listeners[type]??=[]).push(fn);},dispatchEvent(){}
  };
  const session={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  let nextResponse='success',sent=[],route='',resolvePending;
  const fetchMock=async (url,options)=>{
    sent.push({url,method:options.method,fields:Object.fromEntries(options.body)});
    if(nextResponse==='network')throw new Error('Mock network failure');
    if(nextResponse==='pending')await new Promise(resolve=>resolvePending=resolve);
    return {ok:nextResponse!=='http-error',json:async()=>({success:nextResponse!=='api-error'})};
  };
  class FakeFormData extends Map { constructor(form){super(Object.entries(form.values));} }
  class FakeEvent {constructor(type,options){this.type=type;this.detail=options.detail;}}
  const script=source.slice(0,source.lastIndexOf('\nstartPage();'));
  const api=new Function('window','document','localStorage','sessionStorage','location','fetch','FormData','AbortSignal','CustomEvent',script+'\nreturn {watches,cartItems,saveCart,readCart,cartMoney,renderPage,cartSummary};')(mock,document,{getItem:()=>null},session,{pathname:'/cart/',assign(v){route=v;}},fetchMock,FakeFormData,{timeout:()=>undefined},FakeEvent);
  const items=api.watches.filter(w=>!w.sold),[first,second]=items,sold=api.watches.find(w=>w.sold);
  const makeForm=(delivery='Door delivery')=>{
    const values={access_key:'mock-access-key',service:'Buy',subject:'Original subject',name:'Test Customer',email:'cart-test@example.invalid',phone:'0123456789',delivery_method:delivery,message:'Test order'};
    if(delivery==='Door delivery')Object.assign(values,{street_address:'Test address',delivery_city:'Test city',postal_code:'4000',province:'KwaZulu-Natal'});
    else Object.assign(values,{locker_location:'Test locker',locker_city:'Test city'});
    const button={disabled:false},status={textContent:''},phone={value:values.phone,setCustomValidity(v){this.error=v;},reportValidity(){}};
    return {values,button,status,resetCount:0,elements:{service:{value:'Buy'},phone},action:'https://api.web3forms.com/submit',matches:s=>s==='.form',hasAttribute:s=>s==='data-cart-checkout',querySelector(s){return s==='button[type="submit"]'?button:s==='#status'?status:null;},reset(){this.resetCount++;}};
  };
  const submit=async form=>{await listeners.submit[0]({target:form,preventDefault(){}});};
  assert(api.saveCart([first.id,first.id,second.id,sold.id,'unknown']),'Session write failed');
  assert(api.readCart().join('|')===[first.id,second.id].join('|'),'Duplicate or unavailable watch survived');
  assert(api.cartMoney(api.cartItems())===first.price+second.price,'Incorrect subtotal');
  for (const watch of items) {
    const cover = api.renderPage('available').match(new RegExp('<div class="card-image watch-photo" data-display="'+watch.id+'"[^>]*>[\\s\\S]*?<\\/div>\\s*<\\/div>'));
    // The catalogue prioritises the first row, while cart covers load lazily.
    const withoutPriority = html => html.replace(/ (?:loading|decoding|fetchpriority)="[^"]*"/g, '');
    assert(cover && withoutPriority(api.cartSummary([watch])).includes(withoutPriority(cover[0])), 'Cart cover differs from catalogue: '+watch.id);
  }
  assert(items.every(w=>api.renderPage('watch',w.id).includes('data-cart-add="'+w.id+'"')),'Missing product cart button');
  assert(!api.renderPage('watch',sold.id).includes('data-cart-add'),'Sold watch can be added');
  assert((api.renderPage('available').match(/data-cart-add="/g)||[]).length===items.length,'Available catalogue missing buttons');
  assert(api.renderPage('cart').includes('name="locker_location"')&&api.renderPage('cart').includes('name="street_address"'),'Delivery controls missing');
  for(const response of ['api-error','http-error','network']){
    nextResponse=response;const form=makeForm('Locker pickup');await submit(form);
    assert(api.readCart().length===2&&form.resetCount===0&&!form.button.disabled&&form.status.textContent.includes('couldn’t confirm'),'Failed request lost cart or form');
    assert(sent.at(-1).fields.watch.includes(first.name)&&sent.at(-1).fields.watch.includes(second.name),'Incomplete multi-watch email');
    assert(sent.at(-1).fields.locker_location==='Test locker'&&!('street_address' in sent.at(-1).fields),'Incorrect locker details');
  }
  nextResponse='pending';const pending=makeForm();const inFlight=submit(pending);await Promise.resolve();const sentCount=sent.length;await submit(pending);assert(sent.length===sentCount,'Double submission not prevented');nextResponse='success';resolvePending();await inFlight;
  const multiple=sent.at(-1);assert(multiple.url==='https://api.web3forms.com/submit'&&multiple.method==='POST','Wrong checkout endpoint');
  assert(multiple.fields.watch_count==='2'&&multiple.fields.watch.includes(first.reference)&&multiple.fields.watch.includes(second.reference)&&multiple.fields.subtotal_zar===(first.price+second.price).toFixed(2)&&multiple.fields.email==='cart-test@example.invalid'&&multiple.fields.street_address==='Test address'&&!('locker_location' in multiple.fields),'Incorrect order data');
  assert(api.readCart().length===0&&pending.resetCount===1&&feedback.textContent.includes('2 watches'),'Successful order did not clear cart');
  api.saveCart([first.id]);const single=makeForm();await submit(single);assert(sent.at(-1).fields.watch_count==='1'&&sent.at(-1).fields.subtotal_zar===first.price.toFixed(2)&&api.readCart().length===0,'Single cart checkout failed');
  const count=sent.length;await submit(makeForm());assert(sent.length===count,'Empty cart submission allowed');
  api.saveCart([first.id]);const invalid=makeForm();invalid.elements.phone.value='invalid';await submit(invalid);assert(sent.length===count&&invalid.elements.phone.error&&api.readCart().length===1,'Invalid phone submitted');
  const addBtn={dataset:{cartAdd:first.id},id:'',hasAttribute:s=>s==='data-cart-add'};listeners.click[0]({target:{closest:()=>addBtn}});assert(route==='/cart/'&&api.readCart().length===1,'Already-added watch duplicated');
  return {checks:'session persistence, duplicate/invalid/sold filtering, pricing, all product buttons, both delivery modes, rejected and network responses retain data, repeat click protection, single and multi-watch checkout, success-only clearing, empty and invalid checkout blocked',mockRequests:sent.length};
}

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
console.log(await runCartTests(source));
