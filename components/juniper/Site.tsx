'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SmoothScroll } from './SmoothScroll'
import { createContext,useContext,useEffect,useRef,useState,type ReactNode } from 'react'
import { ArrowUpRight, ArrowRight, ArrowLeft, Menu as MenuIcon, X, Check, CalendarDays, MessageCircle, ChevronDown } from 'lucide-react'

const photos = {
  room:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0',
  table:'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7',
  food:'https://images.unsplash.com/photo-1559847844-5315695dadae',
  pasta:'https://images.unsplash.com/photo-1645112411341-6c4fd023714a',
  burrata:'https://images.unsplash.com/photo-1608897013039-887f21d8c804',
  dessert:'https://images.unsplash.com/photo-1624353365286-3f8d62daad51',
  bar:'https://images.unsplash.com/photo-1572116469696-31de0f17cc34',
}
type Lang='en'|'bg'
const Locale=createContext<{lang:Lang;setLang:(v:Lang)=>void}>({lang:'en',setLang:()=>{}})
function useText(){const {lang}=useContext(Locale);return (en:string,bg:string)=>lang==='bg'?bg:en}
function Photo({src,alt,priority=false,sizes='(max-width: 760px) 100vw, 55vw'}:{src:string;alt:string;priority?:boolean;sizes?:string}){
 const [failed,setFailed]=useState(false)
 useEffect(()=>setFailed(false),[src])
 return <Image src={(failed?photos.room:src)+'?auto=format&fit=crop&w=1600&q=85'} alt={failed?'Illustrative restaurant dining room':alt} fill sizes={sizes} priority={priority} className="photo-image" onError={()=>{if(!failed&&src!==photos.room)setFailed(true)}}/>
}
function Mark(){return <svg viewBox="0 0 42 46" width="32" height="36" fill="none" aria-hidden="true"><path d="M21 43V4M21 31 8 19M21 25 34 13M21 16 12 7M21 37 35 26" stroke="currentColor" strokeWidth="1.3"/><path d="M8 19c-6-2-7-8-6-12 6 1 11 5 6 12ZM34 13c6-1 7-6 6-10-6 1-10 5-6 10ZM12 7C7 8 5 3 6 1c5 0 7 3 6 6ZM35 26c6-1 6-6 5-9-6 2-9 5-5 9Z" stroke="currentColor" strokeWidth="1.1"/></svg>}
export function SiteShell({children}:{children:ReactNode}){
 const [lang,setLang]=useState<Lang>('en'),[open,setOpen]=useState(false)
 const path=usePathname()
 useEffect(()=>{const l=localStorage.getItem('juniper-language');if(l==='bg')setLang('bg')},[])
 useEffect(()=>{document.documentElement.lang=lang;localStorage.setItem('juniper-language',lang)},[lang])
 useEffect(()=>{setOpen(false)},[path])
 const t=(en:string,bg:string)=>lang==='bg'?bg:en
 const nav=[['/menu',t('Menu','Меню')],['/gallery',t('Our space','Нашето място')],['/contact',t('Contact','Контакт')]]
 return <Locale.Provider value={{lang,setLang}}>
  <SmoothScroll>
  <a className="skip" href="#main">{t('Skip to content','Към съдържанието')}</a>
  <div className="demo-strip">{t('JUNIPER KITCHEN · A FICTIONAL RESTAURANT CONCEPT BY NRG','JUNIPER KITCHEN · ДЕМОНСТРАЦИОННА КОНЦЕПЦИЯ НА NRG')}</div>
  <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" aria-label="Juniper Kitchen home"><Mark/><span>JUNIPER<small>K I T C H E N</small></span></Link>
    <nav aria-label={t('Main navigation','Основна навигация')} className={open?'nav-links open':'nav-links'}>
      {nav.map(([href,label])=><Link key={href} href={href} aria-current={path===href?'page':undefined}>{label}</Link>)}
    </nav>
    <div className="nav-actions"><button className="language" onClick={()=>setLang(lang==='en'?'bg':'en')} aria-label={t('Switch to Bulgarian','Switch to English')}>{lang==='en'?'BG':'EN'}</button>
    <Link href="/reservation" className="button nav-reserve">{t('Reserve','Резервация')}<ArrowUpRight size={15}/></Link>
    <button className="mobile-toggle" aria-label={t('Toggle navigation','Меню за навигация')} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<MenuIcon/>}</button></div>
  </div></header>
  <main id="main">{children}</main>
  <footer className="footer"><div className="footer-grid wrap"><div><Link href="/" className="brand footer-brand"><Mark/><span>JUNIPER<small>K I T C H E N</small></span></Link><p>{t('Good food. Unhurried evenings. A place to belong.','Добра храна. Спокойни вечери. Място за споделени моменти.')}</p></div><div><span className="eyebrow">{t('Explore','Открийте')}</span>{nav.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}<Link href="/reservation">{t('Reservations','Резервации')}</Link></div><div><span className="eyebrow">{t('A digital experience by','Дигитално изживяване от')}</span><a href="https://nrgtrw.com">NRG <ArrowUpRight size={14}/></a><p>{t('Illustrative menu, photography and restaurant concept. No real venue or public bookings.','Примерно меню, фотография и ресторантска концепция. Не се приемат реални резервации.')}</p></div></div></footer>
  </SmoothScroll>
 </Locale.Provider>
}

const dishes=[
 {category:0,en:'Burrata & heirloom tomatoes',bg:'Бурата и сезонни домати',desc:'Basil, extra virgin olive oil, aged balsamic',descBg:'Босилек, зехтин, балсамов оцет',price:14,photo:photos.burrata},
 {category:0,en:'Seared scallops',bg:'Запечени миди Сен Жак',desc:'Cauliflower purée, herbs, brown butter',descBg:'Пюре от карфиол, билки, масло',price:18,photo:photos.food},
 {category:1,en:'Handmade tagliatelle',bg:'Домашни талиатели',desc:'Wild mushrooms, aged parmesan, thyme',descBg:'Диви гъби, пармезан, мащерка',price:22,photo:photos.pasta},
 {category:1,en:'Seasonal chef’s plate',bg:'Сезонно предложение на шефа',desc:'A changing selection of seasonal ingredients',descBg:'Подбрани сезонни продукти',price:28,photo:photos.food},
 {category:2,en:'Dark chocolate crémeux',bg:'Кремьо от черен шоколад',desc:'Sea salt, cocoa crumble, vanilla',descBg:'Морска сол, какао, ванилия',price:10,photo:photos.dessert},
 {category:2,en:'A little something sweet',bg:'Нещо сладко',desc:'Seasonal dessert selection',descBg:'Сезонна селекция десерти',price:9,photo:photos.dessert},
]
export function Home(){
 const t=useText()
 return <>
 <section className="hero wrap"><div className="hero-copy"><div className="eyebrow"><span className="rule"/>{t('CONTEMPORARY DINING','СЪВРЕМЕННА КУХНЯ')}</div>
 <h1>{t('A table worth','Маса за')}<br/><em>{t('gathering around.','споделени моменти.')}</em></h1>
 <p>{t('Seasonal ingredients. Thoughtful cooking. The simple pleasure of being together.','Сезонни продукти. Внимание към всеки детайл. Простото удоволствие да сме заедно.')}</p>
 <div className="actions"><Link className="button" href="/reservation">{t('Reserve your table','Резервирайте маса')}<ArrowUpRight size={18}/></Link><Link className="text-link" href="/menu">{t('Explore the menu','Разгледайте менюто')}<ArrowRight size={17}/></Link></div>
 <span className="hero-note">{t('01 / A slower kind of evening','01 / Вечер без бързане')}</span></div>
 <div className="hero-photo photo"><Photo src={photos.room} alt={t('Warm, elegant dining room','Уютна елегантна ресторантска зала')} priority/><span className="photo-index">01 — JUNIPER</span></div></section>
 <div className="ticker"><span>{t('MADE WITH INTENTION','СЪЗДАДЕНО С ВНИМАНИЕ')}</span><span className="ticker-star">✳</span><span>{t('ROOTED IN THE SEASON','ВДЪХНОВЕНО ОТ СЕЗОНА')}</span><span className="ticker-star">✳</span><span>{t('MEANT TO BE SHARED','ЗА СПОДЕЛЕНИ МОМЕНТИ')}</span></div>
 <section className="story wrap"><div className="photo story-photo"><Photo src={photos.food} alt={t('A carefully plated seasonal dish','Сезонно ястие')} /></div><div className="story-copy"><div className="eyebrow"><span className="rule"/>{t('OUR PHILOSOPHY','НАШАТА ФИЛОСОФИЯ')}</div><h2>{t('Less noise.','По-малко шум.')}<br/><em>{t('More flavour.','Повече вкус.')}</em></h2><p>{t('At Juniper, the good things take their time. Our kitchen is inspired by the seasons, familiar flavours and the unexpected details that make a meal memorable.','В Juniper хубавите неща изискват време. Кухнята ни е вдъхновена от сезоните, познатите вкусове и неочакваните детайли.')}</p><Link className="text-link" href="/gallery">{t('Discover our space','Открийте нашето място')}<ArrowRight size={16}/></Link></div></section>
 <section className="signature"><div className="wrap"><div className="section-head"><div><div className="eyebrow">{t('FROM THE KITCHEN','ОТ КУХНЯТА')}</div><h2>{t('A taste of Juniper.','Вкусът на Juniper.')}</h2></div><Link className="text-link" href="/menu">{t('Full menu','Цялото меню')}<ArrowRight size={18}/></Link></div><div className="dish-grid">{[dishes[0],dishes[2],dishes[4]].map(d=><article key={d.en}><div className="photo dish-photo"><Photo src={d.photo} alt={t(d.en,d.bg)} sizes="(max-width: 760px) 100vw, 33vw"/></div><div className="dish-title"><h3>{t(d.en,d.bg)}</h3><span>€{d.price}</span></div><p>{t(d.desc,d.descBg)}</p></article>)}</div></div></section>
 <section className="invite wrap"><div><div className="eyebrow">{t('YOUR EVENING AWAITS','ВАШАТА ВЕЧЕР ВИ ОЧАКВА')}</div><h2>{t('Make time for','Отделете време за')} <em>{t('something good.','нещо хубаво.')}</em></h2></div><Link href="/reservation" className="button">{t('Find your table','Изберете маса')}<ArrowUpRight size={18}/></Link></section>
 </>
}
export function Menu(){
 const t=useText(),[filter,setFilter]=useState(-1)
 const categories=[t('To begin','Предястия'),t('From the kitchen','Основни'),t('To finish','Десерти')]
 return <section className="wrap inside"><div className="page-intro"><span className="eyebrow">{t('SEASONAL · SAMPLE MENU','СЕЗОННО · ПРИМЕРНО МЕНЮ')}</span><h1>{t('From our','От нашата')} <em>{t('kitchen.','кухня.')}</em></h1><p>{t('A thoughtful selection, designed to be shared. Illustrative dishes and prices for the NRG demo.','Подбрани вкусове за споделяне. Примерни ястия и цени за демонстрацията на NRG.')}</p></div><div className="menu-layout"><div className="menu-list"><div className="tabs" aria-label={t('Menu categories','Категории в менюто')}>{[t('All','Всички'),...categories].map((c,i)=><button type="button" className={filter===i-1?'active':''} aria-pressed={filter===i-1} key={c} onClick={()=>setFilter(i-1)}>{c}</button>)}</div>{categories.map((c,i)=>(filter===-1||filter===i)&&<section className="menu-category" key={i}><h2>{c}</h2>{dishes.filter(d=>d.category===i).map(d=><article className="menu-row" key={d.en}><div><h3>{t(d.en,d.bg)}</h3><p>{t(d.desc,d.descBg)}</p></div><strong>€{d.price}</strong></article>)}</section>)}<p className="fine">{t('Please discuss dietary needs and allergies with the team. Sample menu only.','Моля, обсъдете хранителните си изисквания и алергии с екипа. Примерно меню.')}</p><Link href="/reservation" className="button">{t('Reserve a table','Резервирайте маса')}<ArrowUpRight size={16}/></Link></div><div className="photo menu-photo"><Photo src={photos.pasta} alt={t('Fresh handmade pasta','Прясна домашна паста')}/></div></div></section>
}
export function Gallery(){const t=useText();return <section className="wrap inside"><div className="page-intro"><span className="eyebrow">{t('THE JUNIPER EXPERIENCE','ИЗЖИВЯВАНЕТО JUNIPER')}</span><h1>{t('Room to','Място да')} <em>{t('slow down.','забавим темпото.')}</em></h1><p>{t('A little atmosphere, a little detail, and a great deal of care.','Атмосфера, детайли и много внимание.')}</p></div><div className="gallery-grid">{[[photos.room,t('The dining room','Ресторантската зала')],[photos.food,t('From the kitchen','От кухнята')],[photos.bar,t('The bar','Барът')],[photos.table,t('Gather together','Заедно на масата')]].map(([src,label],i)=><figure key={src}><div className="photo gallery-photo"><Photo src={src} alt={label}/></div><figcaption><span>0{i+1}</span>{label}</figcaption></figure>)}</div></section>}

function Flow({kind}:{kind:'reservation'|'contact'}){
 const t=useText(),{lang}=useContext(Locale)
 const reserve=kind==='reservation'
 const steps=reserve?[t('Guests','Гости'),t('Date','Дата'),t('Time','Час'),t('Name','Име'),t('Phone','Телефон'),t('Review','Преглед')]:[t('Topic','Тема'),t('Message','Съобщение'),t('Name','Име'),t('Email','Имейл'),t('Review','Преглед')]
 const [step,setStep]=useState(0),[party,setParty]=useState(2),[date,setDate]=useState(''),[time,setTime]=useState(''),[name,setName]=useState(''),[phone,setPhone]=useState(''),[email,setEmail]=useState(''),[topic,setTopic]=useState(''),[message,setMessage]=useState(''),[status,setStatus]=useState<'idle'|'sending'|'sample'|'pending'|'error'>('idle'),[error,setError]=useState('')
 const [local,setLocal]=useState(false)
 const requestId=useRef(''),guestSession=useRef(''),heading=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{if(location.hostname==='localhost'||location.hostname==='127.0.0.1')fetch('/api/demo-booking',{cache:'no-store'}).then(r=>r.json()).then(d=>setLocal(d.enabled===true)).catch(()=>{})},[])
 useEffect(()=>{if(step>0)heading.current?.focus()},[step])
 const today=new Date();const min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-')
 const times=['12:00','12:30','13:00','13:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00']
 const titles=reserve?[t('How many will be joining us?','Колко гости ще бъдете?'),t('When shall we welcome you?','Кога да ви очакваме?'),t('What time suits you?','Кой час ви е удобен?'),t('Who are we expecting?','На чие име?'),t('How can we reach you?','Как да се свържем с вас?'),t('A moment to check.','Последен преглед.')]:[t('What brings you here?','За какво ни пишете?'),t('Tell us a little more.','Разкажете ни повече.'),t('What is your name?','Как се казвате?'),t('Where can we reply?','Къде да ви отговорим?'),t('A moment to check.','Последен преглед.')]
 const valid=reserve?[party>=1&&party<=12,date>=min,!!time&&new Date(date+'T'+time)>new Date(),!!name.trim(),/^\+[1-9][0-9]{6,14}$/.test(phone.trim()),true]:[!!topic,!!message.trim(),!!name.trim(),/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),true]
 function reset(){setStep(0);setStatus('idle');setName('');setPhone('');setEmail('');setDate('');setTime('');setTopic('');setMessage('');setError('');requestId.current='';guestSession.current=''}
 async function submit(){
  if(!valid.every(Boolean))return
  if(!reserve||!local){setStatus('sample');return}
  if(!requestId.current)requestId.current=crypto.randomUUID()
  if(!guestSession.current)guestSession.current=crypto.randomUUID()
  setStatus('sending');setError('')
  try{
   const r=await fetch('/api/demo-booking',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({guestSession:guestSession.current,requestId:requestId.current,locale:lang,partySize:party,localStart:date+'T'+time,guestName:name.trim(),guestPhone:phone.trim()})})
   if(r.status!==202)throw Error('Request unavailable')
   setStatus('pending')
  }catch{setStatus('error');setError(t('The isolated booking service did not accept the request. Retry the same request or use the local guest assistant.','Услугата за тестови резервации не прие заявката. Опитайте отново или използвайте локалния асистент.'))}
 }
 const done=status==='sample'||status==='pending'
 return <section className="wrap flow-layout inside"><aside className="flow-aside"><div className="eyebrow"><span className="rule"/>{reserve?t('THE ART OF GATHERING','ИЗКУСТВОТО ДА СМЕ ЗАЕДНО'):t('A CONVERSATION','РАЗГОВОР')}</div><h1>{reserve?<>{t('Your table','Вашата маса')}<br/><em>{t('awaits.','ви очаква.')}</em></>:<>{t('Let’s','Нека')}<br/><em>{t('talk.','поговорим.')}</em></>}</h1><p>{reserve?t('An evening for two, a table of friends, or simply a moment for yourself.','Вечер за двама, маса с приятели или момент за вас.'):t('For special occasions, dining questions or a little more information.','За специални поводи, въпроси или повече информация.')}</p><div className="photo flow-photo"><Photo src={reserve?photos.room:photos.bar} alt={t('Juniper restaurant atmosphere','Атмосферата на Juniper')} sizes="(max-width: 760px) 100vw, 35vw"/></div></aside>
 <div className="flow-panel"><div className="flow-top"><span className="eyebrow">{reserve?t('RESERVATION','РЕЗЕРВАЦИЯ'):t('CONTACT','КОНТАКТ')}</span><span className="mode">{reserve&&local?t('ISOLATED CRM','ИЗОЛИРАН CRM'):t('DEMO MODE','ДЕМО РЕЖИМ')}</span></div>
 {!done&&<><div className="progress" role="progressbar" aria-valuenow={step+1} aria-valuemin={1} aria-valuemax={steps.length} aria-label={t('Form progress','Напредък')}>{steps.map((s,i)=><span key={s} className={i<=step?'filled':''}/>)}</div><div className="step-count">0{step+1} / 0{steps.length} — {steps[step]}</div></>}
 {done?<div className="flow-done" role="status"><div className="check-mark"><Check size={26}/></div><h2>{status==='pending'?t('Request received.','Заявката е приета.'):t('Preview complete.','Прегледът е завършен.')}</h2><p>{status==='pending'?t('The isolated NRG booking service accepted your request for processing. This is not a confirmed table. Check the CRM Inbox and Reservations for the result.','Изолираната услуга на NRG прие заявката за обработка. Това не е потвърдена резервация. Проверете входящите съобщения и резервациите в CRM.'):t('You have explored the complete guest experience. No booking or message was sent.','Разгледахте цялото изживяване за гости. Не е изпратена резервация или съобщение.')}</p>{status==='pending'&&<p className="fine">{t('Request reference','Номер на заявка')}: {requestId.current}</p>}<button className="button" onClick={reset}>{t('Start again','Започнете отново')}<ArrowRight size={16}/></button></div>:<form onSubmit={e=>{e.preventDefault();if(!valid[step]||status==='sending')return;if(step===steps.length-1)void submit();else setStep(step+1)}}>
 <h2 tabIndex={-1} ref={heading}>{titles[step]}</h2><div className="step-body">
 {reserve&&step===0&&<div className="choice-grid parties">{Array.from({length:12},(_,i)=>i+1).map(n=><button type="button" aria-pressed={n===party} className={n===party?'choice selected':'choice'} key={n} onClick={()=>setParty(n)}>{n}</button>)}</div>}
 {reserve&&step===1&&<label className="field">{t('Your preferred date','Предпочитана дата')}<input type="date" min={min} required value={date} onChange={e=>{setDate(e.target.value);setTime('')}}/></label>}
 {reserve&&step===2&&<><div className="choice-grid">{times.map(v=><button type="button" key={v} disabled={new Date(date+'T'+v)<=new Date()} aria-pressed={time===v} className={time===v?'choice selected':'choice'} onClick={()=>setTime(v)}>{v}</button>)}</div><p className="fine">{t('Preferred times only. Availability is checked by the restaurant after a request.','Предпочитани часове. Свободните места се проверяват след заявка.')}</p></>}
 {(!reserve&&step===0)&&<div className="topic-list">{[[t('Private dining','Частно събитие'),'private'],[t('Menu & dietary questions','Меню и хранителни въпроси'),'menu'],[t('Something else','Друг въпрос'),'other']].map(([label,v])=><button type="button" key={v} aria-pressed={topic===v} className={topic===v?'choice selected':'choice'} onClick={()=>setTopic(v)}>{label}</button>)}</div>}
 {!reserve&&step===1&&<label className="field">{t('Your message','Вашето съобщение')}<textarea required maxLength={1000} rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder={t('How can we help?','Как можем да помогнем?')}/></label>}
 {((reserve&&step===3)||(!reserve&&step===2))&&<label className="field">{t('Full name','Име и фамилия')}<input required maxLength={120} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder={t('Your name','Вашето име')}/></label>}
 {reserve&&step===4&&<label className="field">{t('Phone with country code','Телефон с код на държавата')}<input type="tel" required autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+12025550123"/><small>{t('Use fictional contact information for this demonstration.','Използвайте измислени данни за демонстрацията.')}</small></label>}
 {!reserve&&step===3&&<label className="field">{t('Email address','Имейл адрес')}<input type="email" required autoComplete="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)} placeholder="guest@example.com"/></label>}
 {step===steps.length-1&&<><dl className="review">{(reserve?[[t('Guests','Гости'),String(party)],[t('Date','Дата'),date],[t('Preferred time','Предпочитан час'),time],[t('Name','Име'),name],[t('Phone','Телефон'),phone]]:[[t('Topic','Тема'),topic],[t('Message','Съобщение'),message],[t('Name','Име'),name],[t('Email','Имейл'),email]]).map(([label,val])=><div key={label}><dt>{label}</dt><dd>{val}</dd></div>)}</dl><p className="fine">{reserve&&local?t('This sends a request only to the isolated Juniper CRM. No real reservation or marketing subscription.','Заявката се изпраща само до изолирания CRM на Juniper. Без реална резервация или маркетингов абонамент.'):t('This demonstration does not transmit or store your information.','Демонстрацията не изпраща и не съхранява вашите данни.')}</p></>}
 </div>{error&&<p role="alert" className="error">{error}</p>}<div className="flow-actions">{step>0?<button type="button" className="back" disabled={status==='sending'||status==='error'} onClick={()=>{setStep(step-1);setStatus('idle')}}><ArrowLeft size={17}/>{t('Back','Назад')}</button>:<Link href="/" className="back"><ArrowLeft size={17}/>{t('Home','Начало')}</Link>}<button className="button" type="submit" disabled={!valid[step]||status==='sending'}>{status==='sending'?t('Sending…','Изпращане…'):step===steps.length-1?(reserve&&local?t('Send test request','Изпрати тестова заявка'):t('Complete preview','Завърши прегледа')):t('Continue','Продължи')}<ArrowRight size={17}/></button></div>
 </form>}<div className="flow-bottom">{t('A considered experience, from the very first hello.','С внимание, още от първото здравей.')}</div></div></section>
}
export function Reservation(){return <Flow kind="reservation"/>}
export function Contact(){return <Flow kind="contact"/>}
