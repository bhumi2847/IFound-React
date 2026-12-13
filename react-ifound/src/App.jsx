import { useEffect, useState } from 'react';
import { Link, Routes, Route, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';

const img = (name) => `/assets/images/${name}`;
const categories = ['Electronics', 'Documents', 'Accessories', 'Books', 'Clothing', 'Other'];

const demoLost = [
  {id:10,type:'lost',name:'Water Bottle',category:'Other',date:'2026-09-04',location:'Lecture Hall',description:'Dark reusable water bottle left in a lecture hall.',contact:'9876543215',image:img('water-bottle.svg'),user:'demo'},
  {id:1,type:'lost',name:'Backpack',category:'Clothing',date:'2026-09-05',location:'Cafeteria',description:'Blue and black backpack reported missing near the cafeteria.',contact:'9876543210',image:img('backpack-ref.jpg'),user:'demo'},
  {id:2,type:'lost',name:'Notebook',category:'Books',date:'2026-09-07',location:'Library',description:'Spiral notebook with a black pen.',contact:'9876543211',image:img('notebook-user.jpg'),user:'demo'},
  {id:3,type:'lost',name:'Laptop',category:'Electronics',date:'2026-09-09',location:'Block A',description:'Silver laptop reported missing from campus.',contact:'9876543212',image:img('laptop-ref.jpg'),user:'demo'},
  {id:4,type:'lost',name:'Student ID',category:'Documents',date:'2026-09-10',location:'Academic Block',description:'College student ID card reported missing.',contact:'9876543213',image:img('student-id-ref.jpg'),user:'demo'},
  {id:5,type:'lost',name:'Glasses',category:'Accessories',date:'2026-09-11',location:'Sports Complex',description:'Black framed glasses reported missing.',contact:'9876543214',image:img('glasses-ref.jpg'),user:'demo'},
  {id:11,type:'lost',name:'Scientific Calculator',category:'Electronics',date:'2026-09-12',location:'Lab 2',description:'Black scientific calculator reported missing from the lab.',contact:'9876543216',image:img('calculator-user.jpg'),user:'demo'}
];
const demoFound = [
  {id:6,type:'found',name:'Watch',category:'Accessories',date:'2026-09-06',location:'Library',description:'Black wrist watch found on campus.',contact:'9876543220',image:img('watch-ref.jpg'),user:'demo'},
  {id:7,type:'found',name:'Keys',category:'Other',date:'2026-09-08',location:'Main Gate',description:'A set of keys found near the main gate.',contact:'9876543221',image:img('keys-user.jpg'),user:'demo'},
  {id:8,type:'found',name:'Calculator',category:'Electronics',date:'2026-09-10',location:'Lab 2',description:'Scientific calculator found in the lab.',contact:'9876543222',image:img('calculator-user.jpg'),user:'demo'},
  {id:9,type:'found',name:'Earphones',category:'Electronics',date:'2026-09-11',location:'Library',description:'White wired earphones found near the library.',contact:'9876543223',image:img('earphones-user.jpg'),user:'demo'},
  {id:12,type:'found',name:'USB Drive',category:'Electronics',date:'2026-09-12',location:'Computer Lab',description:'Silver and black USB flash drive found in the computer lab.',contact:'9876543224',image:img('usb-drive-user.jpg'),user:'demo'}
];

function readItems(type) { return JSON.parse(localStorage.getItem(`${type}Items`) || '[]'); }
function saveItems(type, items) { localStorage.setItem(`${type}Items`, JSON.stringify(items)); }
function seedDemoItems() {
  [['lost', demoLost], ['found', demoFound]].forEach(([type, demos]) => {
    const items = readItems(type);
    demos.forEach(demo => {
      const index = items.findIndex(item => item.id === demo.id);
      if (index === -1) items.push(demo);
      else if (items[index].user === 'demo') items[index] = demo;
    });
    saveItems(type, items);
  });
}
function makeItemImage(name, category) {
  const text = (name || category || 'Item').replace(/[&<>]/g, '').slice(0, 24).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 450"><rect width="700" height="450" fill="#e8f8c9"/><rect x="195" y="105" width="310" height="215" rx="20" fill="#fff" stroke="#228b22" stroke-width="8"/><circle cx="350" cy="205" r="50" fill="none" stroke="#228b22" stroke-width="14"/><path d="M388 243l45 45" stroke="#228b22" stroke-width="14" stroke-linecap="round"/><text x="350" y="415" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="30" fill="#176b45">${text}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function Header() {
  const [open, setOpen] = useState(false);
  const username = localStorage.getItem('username');
  const navigate = useNavigate();
  function signOut() { localStorage.removeItem('loggedIn'); localStorage.removeItem('username'); navigate('/'); }
  return <header className="header home-header">
    <div className="brand"><Link className="logo" to="/">i<span>FOUND</span> 🔎</Link><div className="tagline">Never Lose Hope</div></div>
    <button className="menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>☰</button>
    <nav className={`nav ${open ? 'open' : ''}`}>
      <Link to="/">Home</Link><Link to="/lost">Lost items</Link><Link to="/found">Found items</Link>
      <Link to="/report-lost">Report lost</Link><Link to="/report-found">Report found</Link>
      {username ? <><Link to="/profile">My profile</Link><a href="#signout" onClick={e => {e.preventDefault(); signOut();}}>Sign out</a></> : <><Link to="/login">Sign in</Link><Link className="nav-cta" to="/signup">Create account</Link></>}
    </nav>
  </header>;
}
function Footer() {
  return <footer className="footer modern-footer">
    <div className="footer-brand"><Link className="logo" to="/">i<span>FOUND</span> 🔎</Link><p>Never lose hope. Find it, return it, reunite.</p></div>
    <div><h3>Explore</h3><Link to="/lost">Lost items</Link><Link to="/found">Found items</Link><Link to="/report-lost">Report lost</Link><Link to="/report-found">Report found</Link></div>
    <div><h3>Your account</h3><Link to="/login">Sign in</Link><Link to="/signup">Create account</Link><Link to="/profile">My profile</Link></div>
    <div><h3>About iFOUND</h3><a href="#how-it-works" onClick={e => {e.preventDefault();document.querySelector('.how-section')?.scrollIntoView({behavior:'smooth'});}}>How it works</a><a href="mailto:support@ifound.example">Contact support</a><p className="footer-note">Demo project · Please don't post sensitive personal details.</p></div>
    <div className="copy">© 2026 iFOUND · Built to help campus communities reconnect with their belongings.</div>
  </footer>;
}
function Home() {
  const [stats, setStats] = useState({lost:5, found:4});
  useEffect(() => { seedDemoItems(); setStats({lost:readItems('lost').length,found:readItems('found').length}); }, []);
  return <><Header/><main>
    <section className="hero hero-react"><div className="hero-copy">
      <span className="eyebrow"><span className="eyebrow-dot"></span>A smarter campus community</span>
      <h1>Lost something?<br/><span className="green">Let's bring it home.</span></h1>
      <p className="hero-description">A notebook, keys, or something important — report it, search campus listings, and help belongings find their way back.</p>
      <div className="hero-actions"><Link className="action lost-btn" to="/lost">Find a lost item <span>↗</span></Link><Link className="action found-btn" to="/report-found">I found something <span>＋</span></Link></div>
      <div className="hero-trust"><span className="trust-icon">✓</span><span>Made for students, powered by community</span></div>
    </div><div className="hero-visual"><div className="hero-photo-main"><img src={img('backpack-ref.jpg')} alt="Backpack reported as a lost item"/><span className="photo-label">Lost item spotlight</span></div>
      <div className="floating-item floating-watch"><img src={img('watch-ref.jpg')} alt="Watch"/><span><b>Watch</b><small>Found · Library</small></span><i>✓</i></div>
      <div className="floating-item floating-keys"><img src={img('keys-ref.jpg')} alt="Keys"/><span><b>Set of keys</b><small>Found · Main gate</small></span><i>✓</i></div><div className="hero-orbit"></div>
    </div></section>
    <section className="quick-stats"><div><strong>{stats.lost}</strong><span>Lost listings</span></div><div><strong>{stats.found}</strong><span>Found listings</span></div><div><strong>3</strong><span>Simple steps</span></div><div className="stat-message"><span className="stat-heart">♥</span><span>Every return makes<br/>campus a little kinder.</span></div></section>
    <section className="home-section"><div className="section-heading"><div><span className="eyebrow">START HERE</span><h2>What brings you here today?</h2></div><p>Choose a path and take the next step.</p></div>
      <div className="choice-grid"><Link className="choice-card lost-choice" to="/lost"><div className="choice-icon">⌕</div><span className="choice-kicker">CAN'T FIND IT?</span><h3>I've lost something</h3><p>Browse recent reports and see if someone has found your item.</p><span className="choice-link">Browse lost items <b>→</b></span></Link>
      <Link className="choice-card found-choice" to="/found"><div className="choice-icon">✓</div><span className="choice-kicker">HELP IT GET HOME</span><h3>I've found something</h3><p>Check existing reports or share details about an item you found.</p><span className="choice-link">Browse found items <b>→</b></span></Link>
      <Link className="choice-card report-choice" to="/report-lost"><div className="choice-icon">＋</div><span className="choice-kicker">MAKE A REPORT</span><h3>Post a listing</h3><p>Add a description, location, date and photo to help others identify it.</p><span className="choice-link">Create a report <b>→</b></span></Link></div>
    </section>
    <section className="how-section" id="how-it-works"><div className="how-visual"><img src={img('notebook-ref.jpg')} alt="Notebook on a desk"/><div className="how-sticker"><span>✦</span><b>Small actions.<br/>Happy reunions.</b></div></div>
      <div className="how-copy"><span className="eyebrow">SIMPLE BY DESIGN</span><h2>Three steps.<br/><span className="green">One less worry.</span></h2><div className="how-step"><span>01</span><div><h3>Report it</h3><p>Share the key details and a photo if you have one.</p></div></div><div className="how-step"><span>02</span><div><h3>Search listings</h3><p>Use search and categories to narrow down matching items.</p></div></div><div className="how-step"><span>03</span><div><h3>Reconnect</h3><p>Open an item listing and contact the reporter to coordinate a safe return.</p></div></div><Link className="text-link" to="/report-lost">Make your first report <b>→</b></Link></div>
    </section>
    <section className="community-banner"><div><span className="eyebrow">LOOKING OUT FOR EACH OTHER</span><h2>That lost item might be<br/>one search away.</h2><p>Start with the listings. If you don't see it, create a report so the community can help.</p></div><div className="banner-actions"><Link className="action banner-light" to="/lost">Explore listings ↗</Link><Link className="banner-secondary" to="/signup">Join iFOUND</Link></div></section>
  </main><Footer/></>;
}
function Protected({children}) { return localStorage.getItem('loggedIn') === 'true' ? children : <Navigate to="/login" replace/>; }
function Listing({type}) {
  const [query, setQuery] = useState(''); const [category, setCategory] = useState('All'); const [sort, setSort] = useState('newest');
  const [items, setItems] = useState([]);
  useEffect(() => { seedDemoItems(); setItems(readItems(type)); }, [type]);
  const filtered = items.filter(x => `${x.name} ${x.category} ${x.location} ${x.description}`.toLowerCase().includes(query.toLowerCase()) && (category === 'All' || x.category === category)).sort((a,b) => sort === 'name' ? a.name.localeCompare(b.name) : sort === 'oldest' ? new Date(a.date)-new Date(b.date) : new Date(b.date)-new Date(a.date));
  return <main className="page"><h1 className="page-title">{type === 'lost' ? 'Lost Items' : 'Found Items'}</h1>
    <div className="controls"><input className="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search ${type} items...`}/><select className="search" value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{categories.map(c => <option key={c}>{c}</option>)}</select><select className="search" aria-label="Sort items" value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="name">Name A-Z</option></select><button className="primary" onClick={() => {setQuery(query.trim());}}>Search</button></div>
    <p className="listing-count">Showing {filtered.length} item(s)</p><div className="items">{filtered.length ? filtered.map(x => <article className="card" key={x.id}><img src={x.image} alt={x.name} loading="lazy" onError={e => {e.currentTarget.onerror=null;e.currentTarget.src=makeItemImage(x.name,x.category);}}/><div className="card-body"><h3>{x.name}</h3><p>{x.category}</p><p>{x.location}</p><p>{x.date}</p><span className={`status ${x.type === 'found' ? 'found' : ''}`}>{x.type}</span><Link className="details-btn" to={`/item-details?id=${x.id}&type=${x.type}`}>View Details</Link></div></article>) : <div className="empty">No matching items found.</div>}</div>
  </main>;
}
function Report({type}) {
  const [form, setForm] = useState({name:'',category:'Electronics',date:'',location:'',description:'',contact:'',extra:''});
  const [preview, setPreview] = useState(''); const [message, setMessage] = useState(''); const navigate = useNavigate();
  function update(key, value) { setForm(old => ({...old,[key]:value})); }
  function handleFile(e) { const file=e.target.files[0]; if(file) {const reader=new FileReader();reader.onload=()=>setPreview(reader.result);reader.readAsDataURL(file);} }
  function submit(e) { e.preventDefault(); const item={id:Date.now(),type,name:form.name.trim(),category:form.category,date:form.date,location:form.location.trim(),description:`${form.description.trim()} ${form.extra.trim()}`.trim(),contact:form.contact.trim(),image:preview || makeItemImage(form.name,form.category),user:localStorage.getItem('username')}; const list=readItems(type);list.push(item);saveItems(type,list);setMessage(`${type === 'lost' ? 'Lost' : 'Found'} item reported successfully!`);setTimeout(()=>navigate(`/${type}`),700); }
  return <main className="report"><h1 className="page-title">Report {type === 'lost' ? 'Lost' : 'Found'} Item</h1><div className="report-image"><img src={preview || makeItemImage(form.name || 'Your item',form.category)} alt={`${type} item preview`}/><p>Type the item name and its picture appears here (e.g. wallet, keys, calculator).</p></div>
    <form className="report-box" onSubmit={submit}><div className="field"><label>Item Name</label><input required value={form.name} onChange={e=>update('name',e.target.value)}/></div>
    <div className="field"><label>Category</label><select value={form.category} onChange={e=>update('category',e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
    <div className="field"><label>Date {type === 'lost' ? 'Lost' : 'Found'}</label><input required type="date" value={form.date} onChange={e=>update('date',e.target.value)}/></div>
    <div className="field"><label>Location {type === 'lost' ? 'Lost' : 'Found'}</label><input required value={form.location} onChange={e=>update('location',e.target.value)}/></div>
    <div className="field"><label>Description</label><textarea required value={form.description} onChange={e=>update('description',e.target.value)}/></div>
    <div className="field"><label>Your Contact Number</label><input required value={form.contact} onChange={e=>update('contact',e.target.value)}/></div>
    <div className="field"><label>Additional Information</label><textarea value={form.extra} onChange={e=>update('extra',e.target.value)}/></div>
    <div className="field"><label>Upload Image</label><input accept="image/*" type="file" onChange={handleFile}/></div><p className="success">{message}</p><button className="primary">Report {type === 'lost' ? 'Lost' : 'Found'} Item</button></form>
  </main>;
}
function Login() {
  const [username,setUsername]=useState('');const [password,setPassword]=useState('');const [show,setShow]=useState(false);const [error,setError]=useState('');const navigate=useNavigate();
  function submit(e) {e.preventDefault();const users=JSON.parse(localStorage.getItem('users')||'[]');const legacy=JSON.parse(localStorage.getItem('user')||'null');const all=legacy&&!users.some(x=>x.username===legacy.username)?[...users,legacy]:users;const match=all.find(x=>x.username.toLowerCase()===username.trim().toLowerCase()&&x.password===password);if(!username.trim()||!password){setError('Enter your username and password.');return;}if(!match){setError('Account not found or password is incorrect. Please sign up if you are new.');return;}localStorage.setItem('loggedIn','true');localStorage.setItem('username',match.username);localStorage.setItem('user',JSON.stringify(match));navigate('/');}
  function forgot() {const user=prompt('Enter the username for the account you want to reset:');if(!user)return;const users=JSON.parse(localStorage.getItem('users')||'[]');const index=users.findIndex(x=>x.username.toLowerCase()===user.trim().toLowerCase());if(index<0){alert('No registered account found with that username.');return;}const next=prompt('Demo reset: enter a new password (at least 6 characters).');if(!next||next.length<6){alert('Password was not changed. Use at least 6 characters.');return;}users[index].password=next;localStorage.setItem('users',JSON.stringify(users));alert('Password updated on this browser. Please sign in again.');}
  return <main className="auth"><div className="auth-image"><div className="overlay"><h2>Welcome to Our Lost and Found Website!</h2><p>We're here to help you find and recover lost items. Report belongings, search found items and connect with others.</p></div></div><form className="form-box" onSubmit={submit}><h2>Login</h2><div className="field"><label>User Name</label><input required autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)}/></div><div className="field"><label>Password</label><input required autoComplete="current-password" type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)}/><button className="eye" type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button><small className="error">{error}</small></div><button className="primary">Sign In</button><Link className="secondary" to="/signup">Sign Up</Link><button className="forgot-link" type="button" onClick={forgot}>Forgot password?</button></form></main>;
}
function Signup() {
  const [form,setForm]=useState({name:'',gender:'Male',reg:'',faculty:'CSE',phone:'',username:'',password:''});const [message,setMessage]=useState('');const [success,setSuccess]=useState(false);const navigate=useNavigate();
  function update(k,v){setForm(old=>({...old,[k]:v}));}
  function submit(e){e.preventDefault();const user={...form,name:form.name.trim(),reg:form.reg.trim(),phone:form.phone.trim(),username:form.username.trim()};const users=JSON.parse(localStorage.getItem('users')||'[]');if(!user.name||!user.reg||!user.phone||!user.username||!user.password){setMessage('Please fill in every required field.');return;}if(!/^\d{10}$/.test(user.phone)){setMessage('Enter a valid 10-digit phone number.');return;}if(user.username.length<3){setMessage('Username must contain at least 3 characters.');return;}if(user.password.length<6){setMessage('Password must be at least 6 characters.');return;}if(users.some(x=>x.username.toLowerCase()===user.username.toLowerCase())){setMessage('That username is already registered. Please sign in.');return;}users.push(user);localStorage.setItem('users',JSON.stringify(users));localStorage.setItem('user',JSON.stringify(user));setSuccess(true);setMessage('Account created! Taking you to sign in…');setTimeout(()=>navigate('/login'),900);}
  return <main className="auth"><form className="form-box" onSubmit={submit}><h2>Create Account</h2><div className="field"><label>Name</label><input required value={form.name} onChange={e=>update('name',e.target.value)}/></div><div className="field"><label>Gender</label><select value={form.gender} onChange={e=>update('gender',e.target.value)}>{['Male','Female','Other'].map(x=><option key={x}>{x}</option>)}</select></div><div className="field"><label>Register Number</label><input required value={form.reg} onChange={e=>update('reg',e.target.value)}/></div><div className="field"><label>Faculty</label><select value={form.faculty} onChange={e=>update('faculty',e.target.value)}>{['CSE','ECE','CSE-AIML','Mechanical','Civil','Electrical','Other'].map(x=><option key={x}>{x}</option>)}</select></div><div className="field"><label>Phone Number</label><input required pattern="[0-9]{10}" maxLength="10" inputMode="numeric" value={form.phone} onChange={e=>update('phone',e.target.value)}/></div><div className="field"><label>User Name</label><input required value={form.username} onChange={e=>update('username',e.target.value)}/></div><div className="field"><label>Password</label><input required minLength="6" autoComplete="new-password" type="password" value={form.password} onChange={e=>update('password',e.target.value)}/></div><p className={success?'success':'error'}>{message}</p><button className="primary">Submit</button><Link className="secondary" to="/login">Already have an account? Sign in</Link></form><div className="auth-image"><div className="overlay"><h2>Join iFOUND</h2><p>Report, search and help return belongings to their owners.</p></div></div></main>;
}
function Profile() {
  const user=JSON.parse(localStorage.getItem('user')||'{}');const name=user.name||localStorage.getItem('username')||'Student';const initials=name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase();const items=[...readItems('lost'),...readItems('found')].filter(x=>x.user===localStorage.getItem('username'));
  function deleteAccount(){if(confirm('Delete your account?')){localStorage.removeItem('user');localStorage.removeItem('loggedIn');localStorage.removeItem('username');window.location.href='/login';}}
  return <main className="profile-page"><div className="profile-heading"><p className="profile-label">MY ACCOUNT</p><h1>My Profile</h1><p>Keep track of your details and the items you have reported.</p></div><section className="profile-top"><div className="profile-card"><div className="profile-avatar">{initials}</div><h2>{name}</h2><div className="profile-details">{[['Gender',user.gender],['Register Number',user.reg],['Faculty',user.faculty],['Phone',user.phone],['Username',user.username||localStorage.getItem('username')]].map(([label,value])=><div className="profile-detail" key={label}><small>{label}</small><b>{value||'Not available'}</b></div>)}</div><button className="primary" onClick={deleteAccount}>Delete Account</button></div><div className="profile-welcome"><div className="welcome-icon">🔎</div><h2>Welcome to iFOUND!</h2><p>Your profile keeps all your lost and found reports together in one simple place.</p><div className="quick-links"><Link to="/report-lost">＋ Report Lost</Link><Link to="/report-found">＋ Report Found</Link></div></div></section><section className="reports-section"><div className="reports-heading"><div><p className="profile-label">YOUR ACTIVITY</p><h2>My Reported Items</h2></div><span className="report-note">Your reports</span></div><div className="profile-items">{items.length?items.map(x=><div className="mini" key={x.id}><b>{x.name}</b><p>📍 {x.location} · {x.date}</p><span className={`report-type ${x.type==='found'?'found':''}`}>{x.type}</span></div>):<div className="empty">No reports yet. Start by reporting a lost or found item.</div>}</div></section></main>;
}
function ItemDetails(){const [params]=useSearchParams();const id=params.get('id');const type=params.get('type');const item=readItems(type||'lost').find(x=>String(x.id)===id);if(!item)return <main className="detail"><div className="detail-box"><h2>Item not found.</h2></div></main>;return <main className="detail"><div className="detail-box"><img src={item.image} alt={item.name} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=makeItemImage(item.name,item.category);}}/><div className="detail-info"><h1>{item.name}</h1><p><b>Category:</b> {item.category}</p><p><b>Date:</b> {item.date}</p><p><b>Location:</b> {item.location}</p><p><b>Description:</b> {item.description}</p><p><b>Status:</b> {item.type}</p><p><b>Reported by:</b> {item.user}</p><p><b>Contact:</b> {item.contact}</p><a className="details-btn" href={`tel:${item.contact}`}>{item.type==='lost'?'Contact Owner':'Contact Reporter'}</a></div></div></main>;}
function PageLayout({children}){const location=useLocation();useEffect(()=>{window.scrollTo(0,0);},[location.pathname]);return <><Header/>{children}</>;}
export default function App(){
  useEffect(()=>{seedDemoItems();},[]);
  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<PageLayout><Login/></PageLayout>}/>
    <Route path="/signup" element={<PageLayout><Signup/></PageLayout>}/>
    <Route path="/lost" element={<PageLayout><Protected><Listing type="lost"/></Protected></PageLayout>}/>
    <Route path="/found" element={<PageLayout><Protected><Listing type="found"/></Protected></PageLayout>}/>
    <Route path="/report-lost" element={<PageLayout><Protected><Report type="lost"/></Protected></PageLayout>}/>
    <Route path="/report-found" element={<PageLayout><Protected><Report type="found"/></Protected></PageLayout>}/>
    <Route path="/profile" element={<PageLayout><Protected><Profile/></Protected></PageLayout>}/>
    <Route path="/item-details" element={<PageLayout><Protected><ItemDetails/></Protected></PageLayout>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
