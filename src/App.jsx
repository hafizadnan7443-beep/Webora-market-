import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, ArrowRight, ChevronDown, SlidersHorizontal, Star, UserRound, Check, Plus, Minus, Trash2, Sparkles } from 'lucide-react';

const categories = [
  {id:'all',en:'All pieces',ru:'Все товары',image:'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=85'},
  {id:'watches',en:'Watches',ru:'Часы',image:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700&q=85'},
  {id:'bags',en:'Handbags',ru:'Сумки',image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700&q=85'},
  {id:'jewellery',en:'Jewellery',ru:'Украшения',image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700&q=85'},
  {id:'eyewear',en:'Eyewear',ru:'Очки',image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700&q=85'},
  {id:'fragrance',en:'Fragrance',ru:'Парфюмерия',image:'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700&q=85'},
  {id:'accessories',en:'Accessories',ru:'Аксессуары',image:'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=700&q=85'},
  {id:'shoes',en:'Shoes',ru:'Обувь',image:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700&q=85'}
];
const products = [
 {id:1,category:'watches',brand:'NORTH & HOUR',name:'The Heritage Watch',price:12900,old:15900,image:'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&q=90',tag:'Bestseller'},
 {id:2,category:'bags',brand:'ATELIER NOIR',name:'The Everyday Tote',price:8900,image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900&q=90',tag:'New'},
 {id:3,category:'jewellery',brand:'ÉLAN STUDIO',name:'Sculpted Gold Hoops',price:4200,image:'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=900&q=90'},
 {id:4,category:'eyewear',brand:'SOLÉA',name:'The Riviera Frames',price:5600,old:6900,image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900&q=90',tag:'Limited'},
 {id:5,category:'fragrance',brand:'MAISON ÉTOILE',name:'No. 08 Eau de Parfum',price:7400,image:'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=900&q=90'},
 {id:6,category:'accessories',brand:'FORME GOODS',name:'Travel Essentials Set',price:3500,image:'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=900&q=90'},
 {id:7,category:'shoes',brand:'CASA MODA',name:'The Modern Heel',price:9800,image:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&q=90'},
 {id:8,category:'bags',brand:'ATELIER NOIR',name:'Mini Evening Bag',price:6900,image:'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=900&q=90'}
];
const copy = {
 en:{announcement:'COMPLIMENTARY DELIVERY ON ORDERS OVER 15,000 KGS',shop:'Shop',new:'New arrivals',story:'Our story',search:'Search pieces, brands…',heroKicker:'THE ART OF EVERYDAY LIVING',heroTitle:'A little more\nbeautiful, every day.',heroText:'Thoughtfully selected pieces for the way you live, move and express yourself.',discover:'Discover the collection',categories:'Explore by category',categoriesSub:'Find the pieces that feel like you.',edit:'THE WEBORA EDIT',editSub:'Objects of desire. Made for everyday moments.',viewAll:'View all pieces',add:'Add to bag',featured:'Curated favourites',newsletter:'A considered note, now and then.',newsletterSub:'Be first to discover new arrivals, stories and private offers.',email:'Your email address',join:'Join us',footer:'A considered collection for modern living.',all:'All pieces',empty:'Your bag is waiting for something lovely.',checkout:'Continue to checkout',subtotal:'Subtotal',remove:'Remove',added:'Added to your bag',sort:'Featured',filter:'Filter',reviews:'4.9 (128 reviews)',welcome:'Welcome to Webora Market'},
 ru:{announcement:'БЕСПЛАТНАЯ ДОСТАВКА ПРИ ЗАКАЗЕ ОТ 15 000 СОМ',shop:'Каталог',new:'Новинки',story:'О нас',search:'Поиск товаров и брендов…',heroKicker:'ИСКУССТВО КАЖДОГО ДНЯ',heroTitle:'Больше красоты\nв каждом дне.',heroText:'Тщательно подобранные вещи для вашего стиля, движения и самовыражения.',discover:'Открыть коллекцию',categories:'Покупки по категориям',categoriesSub:'Найдите то, что отражает вас.',edit:'ВЫБОР WEBORA',editSub:'Желанные вещи для каждого дня.',viewAll:'Смотреть всё',add:'В корзину',featured:'Избранное редакции',empty:'Ваша корзина ждёт прекрасных находок.',checkout:'Перейти к оформлению',subtotal:'Итого',remove:'Удалить',added:'Добавлено в корзину',sort:'Рекомендуем',filter:'Фильтр',reviews:'4.9 (128 отзывов)',welcome:'Добро пожаловать в Webora Market',newsletter:'Письмо с особым настроением.',newsletterSub:'Узнавайте первыми о новинках и специальных предложениях.',email:'Ваш email',join:'Подписаться',footer:'Коллекция для современной жизни.',all:'Все товары'}
};
function App(){
 const [lang,setLang]=useState('en'),[currency,setCurrency]=useState('KGS'),[category,setCategory]=useState('all'),[query,setQuery]=useState(''),[cart,setCart]=useState([]),[wish,setWish]=useState([]),[cartOpen,setCartOpen]=useState(false),[mobileOpen,setMobileOpen]=useState(false),[notice,setNotice]=useState('');
 const t=copy[lang]; const rate=1/89;
 const money=n=>currency==='USD'?'$'+(n*rate).toFixed(2):new Intl.NumberFormat('ru-RU').format(n)+' сом';
 const filtered=useMemo(()=>products.filter(p=>(category==='all'||p.category===category)&&[p.name,p.brand,p.category].join(' ').toLowerCase().includes(query.toLowerCase())),[category,query]);
 const add=p=>{setCart(c=>[...c,p]);setNotice(t.added);setTimeout(()=>setNotice(''),2200)};
 const count=cart.length; const total=cart.reduce((s,p)=>s+p.price,0);
 const toggleWish=id=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
 return <div className="site-shell">
  <div className="announcement">{t.announcement}<span>✦</span> WEBORA MARKET</div>
  <header className="header">
   <button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
   <a className="wordmark" href="#"><span>WEBORA</span><small>MARKET</small></a>
   <nav className={mobileOpen?'nav open':'nav'}><a href="#shop" onClick={()=>setMobileOpen(false)}>{t.shop}</a><a href="#new" onClick={()=>setMobileOpen(false)}>{t.new}</a><a href="#story" onClick={()=>setMobileOpen(false)}>{t.story}</a></nav>
   <div className="header-actions">
    <label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/></label>
    <select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)}><option value="en">EN</option><option value="ru">RU</option></select>
    <select aria-label="Currency" value={currency} onChange={e=>setCurrency(e.target.value)}><option value="KGS">KGS</option><option value="USD">USD</option></select>
    <button className="icon-btn" aria-label="Wishlist" onClick={()=>document.getElementById('new').scrollIntoView({behavior:'smooth'})}><Heart/><span className="count-dot">{wish.length||''}</span></button>
    <button className="icon-btn bag-button" aria-label="Shopping bag" onClick={()=>setCartOpen(true)}><ShoppingBag/><span className="count-dot">{count}</span></button>
   </div>
  </header>
  <main>
   <section className="hero">
    <div className="hero-copy"><div className="eyebrow"><span></span>{t.heroKicker}</div><h1>{t.heroTitle.split('\n').map((s,i)=><React.Fragment key={i}>{i>0&&<br/>}{s}</React.Fragment>)}</h1><p>{t.heroText}</p><a className="primary-btn" href="#new">{t.discover}<ArrowRight size={17}/></a><div className="hero-note"><Sparkles size={15}/> {t.welcome}</div></div>
    <div className="hero-visual"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1500&q=90" alt="Curated fashion collection"/><div className="hero-stamp">THE<br/>WEBORA<br/>COLLECTION</div><div className="image-caption">TIMELESS PIECES · THOUGHTFUL DETAILS</div></div>
   </section>
   <section className="category-section section-wrap" id="shop"><div className="section-heading"><div><div className="eyebrow">01 — THE COLLECTION</div><h2>{t.categories}</h2><p>{t.categoriesSub}</p></div><a className="text-link" href="#new">{t.viewAll}<ArrowRight size={16}/></a></div>
    <div className="category-grid">{categories.map(c=><button key={c.id} className={'category-card '+(category===c.id?'selected':'')} onClick={()=>{setCategory(c.id);document.getElementById('new').scrollIntoView({behavior:'smooth'});}}><img src={c.image} alt={c.en}/><span>{lang==='en'?c.en:c.ru}</span><ArrowRight size={15}/></button>)}</div>
   </section>
   <section className="products-section" id="new"><div className="section-wrap"><div className="section-heading"><div><div className="eyebrow">02 — {t.edit}</div><h2>{category==='all'?t.featured:(lang==='en'?categories.find(c=>c.id===category)?.en:categories.find(c=>c.id===category)?.ru)}</h2><p>{t.editSub}</p></div><div className="product-tools"><span><SlidersHorizontal size={15}/>{t.filter}</span><select aria-label="Sort"><option>{t.sort}</option><option>Price: low to high</option><option>Price: high to low</option></select></div></div>
    <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={'wish-btn '+(wish.includes(p.id)?'active':'')} onClick={()=>toggleWish(p.id)} aria-label="Add to wishlist"><Heart size={18} fill={wish.includes(p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>add(p)}><Plus size={16}/>{t.add}</button></div><div className="product-info"><div className="brand">{p.brand}</div><h3>{p.name}</h3><div className="price-row"><strong>{money(p.price)}</strong>{p.old&&<del>{money(p.old)}</del>}</div></div></article>)}</div>
    {filtered.length===0&&<div className="no-results">No pieces found. Try another search.</div>}
   </div></section>
   <section className="story-section section-wrap" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=85" alt="Boutique interior"/></div><div className="story-copy"><div className="eyebrow">03 — A DIFFERENT KIND OF STORE</div><h2>Less, but<br/><em>exceptional.</em></h2><p>We believe the things you choose should feel considered. Webora Market brings together thoughtful design, everyday function and timeless style — all in one place.</p><a href="#shop" className="text-link">{t.discover}<ArrowRight size={16}/></a></div></section>
   <section className="newsletter"><div className="eyebrow">A NOTE FROM WEBORA</div><h2>{t.newsletter}</h2><p>{t.newsletterSub}</p><form onSubmit={e=>{e.preventDefault();setNotice('Thank you for joining Webora.');e.target.reset();setTimeout(()=>setNotice(''),2500)}}><input type="email" required placeholder={t.email}/><button>{t.join}<ArrowRight size={16}/></button></form></section>
  </main>
  <footer><div className="footer-main"><div><a className="wordmark footer-logo" href="#"><span>WEBORA</span><small>MARKET</small></a><p>{t.footer}</p></div><div className="footer-links"><a href="#shop">{t.shop}</a><a href="#new">{t.new}</a><a href="#story">{t.story}</a></div><div className="socials"><span aria-label="Instagram">ig</span><span aria-label="Facebook">f</span></div></div><div className="footer-bottom"><span>© 2026 WEBORA MARKET</span><span>CURATED WITH CARE · KYRGYZSTAN</span><span>EN / RU · KGS / USD</span></div></footer>
  {notice&&<div className="toast"><Check size={17}/>{notice}</div>}
  {cartOpen&&<div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>Shopping bag <span>({count})</span></h2><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="empty-cart"><ShoppingBag size={35}/><p>{t.empty}</p><button className="primary-btn" onClick={()=>setCartOpen(false)}>{t.shop}<ArrowRight size={16}/></button></div>:<><div className="cart-items">{cart.map((p,i)=><div className="cart-item" key={i}><img src={p.image} alt={p.name}/><div><small>{p.brand}</small><h3>{p.name}</h3><strong>{money(p.price)}</strong><button className="remove-btn" onClick={()=>setCart(c=>c.filter((_,j)=>j!==i))}><Trash2 size={13}/>{t.remove}</button></div></div>)}</div><div className="cart-summary"><div><span>{t.subtotal}</span><strong>{money(total)}</strong></div><button className="primary-btn full" onClick={()=>{setNotice('Checkout demo — payment setup will be connected next.');setCartOpen(false);setTimeout(()=>setNotice(''),3000)}}>{t.checkout}<ArrowRight size={16}/></button><small>Secure checkout · Demo store</small></div></>}</aside></div>}
 </div>
}
export default App;