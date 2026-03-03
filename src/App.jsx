import { useState } from 'react'

const MOCK = [
  {id:1,title:'Study Room Booking \u2014 How It Works',platform:'Instagram',status:'In Edit',due:'Mar 4'},
  {id:2,title:'Meet Our Research Librarians',platform:'YouTube',status:'Scheduled',due:'Mar 6'},
  {id:3,title:'Spring Hours Update',platform:'Facebook',status:'Needs Shoot',due:'Mar 7'},
  {id:4,title:'3D Printing in the Makerspace',platform:'Instagram',status:'Needs Shoot',due:'Mar 9'},
]
const PLAT = {YouTube:'pill-yt',Instagram:'pill-ig',Facebook:'pill-fb'}
const STAT = {'In Edit':'pill-edit',Scheduled:'pill-sched','Needs Shoot':'pill-shoot',Published:'pill-pub'}
const PAGE = [
  {kicker:'Production \xb7 Brief',   hed:<>Script &amp; <em>Shot List</em></>,   },
  {kicker:'Production \xb7 Calendar',hed:<>Filming <em>Schedule</em></>,          },
  {kicker:'Production \xb7 Pipeline',hed:<>Content <em>Queue</em></>,             },
]

function BriefForm({onGenerate, loading}) {
  const [f,setF] = useState({topic:'',service:'',platform:'Instagram',duration:'60',tone:'Friendly & approachable',notes:''})
  const s = k => e => setF(p=>({...p,[k]:e.target.value}))
  return (
    <div className="form-wrap">
      <div className="field-b"><label className="f-lbl">Video Topic / Title</label><input placeholder="e.g. How to book a study room in 3 easy steps" value={f.topic} onChange={s('topic')}/></div>
      <div className="field-row">
        <div><label className="f-lbl">Library Service / Space</label><input placeholder="e.g. Makerspace, Research Desk" value={f.service} onChange={s('service')}/></div>
        <div><label className="f-lbl">Primary Platform</label><select value={f.platform} onChange={s('platform')}><option>Instagram</option><option>Facebook</option><option>YouTube</option></select></div>
      </div>
      <div className="field-row">
        <div><label className="f-lbl">Target Duration</label><select value={f.duration} onChange={s('duration')}><option value="30">30s \u2014 Reel / Short</option><option value="60">60s \u2014 Standard Reel</option><option value="90">90s \u2014 Extended Reel</option><option value="300">5 min \u2014 YouTube Short</option><option value="600">10+ min \u2014 YouTube Feature</option></select></div>
        <div><label className="f-lbl">Tone</label><select value={f.tone} onChange={s('tone')}><option>Friendly &amp; approachable</option><option>Professional &amp; informative</option><option>Energetic &amp; fun</option><option>Calm &amp; reassuring</option></select></div>
      </div>
      <div className="field-b"><label className="f-lbl">Additional Notes</label><textarea rows="3" placeholder="Key messages, specific staff, upcoming dates\u2026" value={f.notes} onChange={s('notes')}/></div>
      <button className="btn-gen" onClick={()=>onGenerate(f)} disabled={!f.topic||loading}>
        {loading?<><span className="spin"/>&nbsp;Generating\u2026</>:<><span style={{fontStyle:'normal',fontSize:18}}>\u2192</span>&nbsp;Generate Script &amp; Shot List</>}
      </button>
    </div>
  )
}

function AIOutput({result, onReset, isError}) {
  const [copied,setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(()=>setCopied(false),2200) }
  return (
    <div style={{maxWidth:700}}>
      <div className="out-flag">
        <span className={'out-flag-txt'+(isError?' err':'')}>{isError?'Error':'Script ready'}</span>
        <div className="out-acts">{!isError&&<button className="btn-sm" onClick={copy}>{copied?'\u2713 Copied':'Copy'}</button>}<button className="btn-sm" onClick={onReset}>New brief</button></div>
      </div>
      <div className={'out-body'+(isError?' err':'')}>{result}</div>
    </div>
  )
}

function ScheduleTab() {
  const [slots,setSlots] = useState([
    {id:1,name:'Jordan M.',topic:'Study room tour',time:'Tue Mar 4 \xb7 2:00 PM',confirmed:true},
    {id:2,name:'Priya K.',topic:'Research help desk intro',time:'Wed Mar 5 \xb7 11:00 AM',confirmed:false},
    {id:3,name:'Open Slot',topic:'',time:'Thu Mar 6 \xb7 3:00 PM',confirmed:false},
  ])
  const [showAdd,setShowAdd] = useState(false)
  const [nw,setNw] = useState({name:'',topic:'',time:''})
  const add = () => { if(!nw.name||!nw.time)return; setSlots(p=>[...p,{...nw,id:Date.now(),confirmed:false}]); setNw({name:'',topic:'',time:''}); setShowAdd(false) }
  const confirm = id => setSlots(p=>p.map(s=>s.id===id?{...s,confirmed:true}:s))
  const remove = id => setSlots(p=>p.filter(s=>s.id!==id))
  return (
    <div style={{maxWidth:660}}>
      <div className="sch-hdr"><span className="sch-cnt">{slots.length} slot{slots.length!==1?'s':''} this week</span><button className="btn-gold" onClick={()=>setShowAdd(v=>!v)}>{showAdd?'\u2715 Cancel':'+ Add slot'}</button></div>
      {showAdd&&<div className="add-panel"><div className="add-ttl">New Filming Slot</div>
        <input placeholder="Student name" value={nw.name} onChange={e=>setNw(p=>({...p,name:e.target.value}))}/>
        <input placeholder="Video topic (optional)" value={nw.topic} onChange={e=>setNw(p=>({...p,topic:e.target.value}))}/>
        <input placeholder="Date & time \u2014 e.g. Fri Mar 7 \xb7 1:00 PM" value={nw.time} onChange={e=>setNw(p=>({...p,time:e.target.value}))} style={{marginBottom:16}}/>
        <button className="btn-gen" style={{fontSize:13}} onClick={add} disabled={!nw.name||!nw.time}>Save slot</button>
      </div>}
      {slots.map(sl=>(
        <div className={'slot-card'+(sl.confirmed?' confirmed':'')} key={sl.id}>
          <div style={{flex:1,minWidth:0}}>
            <div className="slot-nm">{sl.name}{sl.confirmed&&<span className="pill pill-confirmed">Confirmed</span>}</div>
            {sl.topic&&<div className="slot-tp">{sl.topic}</div>}
            <div className="slot-tm">{sl.time}</div>
          </div>
          <div style={{display:'flex',gap:8,flexShrink:0,marginLeft:12}}>
            {!sl.confirmed&&sl.name!=='Open Slot'&&<button className="btn-sm" onClick={()=>confirm(sl.id)}>Confirm \u2192</button>}
            <button className="btn-sm" style={{opacity:0.45}} onClick={()=>remove(sl.id)}>\u2715</button>
          </div>
        </div>
      ))}
      {slots.length===0&&<div style={{textAlign:'center',padding:'40px 0',color:'var(--ink-dim)',fontFamily:"'IBM Plex Mono',monospace",fontSize:11}}>No slots yet</div>}
      <div className="tip-bar"><strong>Pro tip:</strong> Connect Calendly to let students self-book into open slots.</div>
    </div>
  )
}

function QueueTab() {
  const [items,setItems] = useState(MOCK)
  const [showAdd,setShowAdd] = useState(false)
  const [nw,setNw] = useState({title:'',platform:'Instagram',due:''})
  const ORD = ['Needs Shoot','In Edit','Scheduled','Published']
  const advance = id => setItems(q=>q.map(it=>it.id!==id?it:{...it,status:ORD[Math.min(ORD.indexOf(it.status)+1,ORD.length-1)]}))
  const addItem = () => { if(!nw.title)return; setItems(p=>[...p,{...nw,id:Date.now(),status:'Needs Shoot'}]); setNw({title:'',platform:'Instagram',due:''}); setShowAdd(false) }
  return (
    <div style={{maxWidth:680}}>
      <div className="stats-strip">
        {['Needs Shoot','In Edit','Scheduled'].map(s=>{const n=items.filter(i=>i.status===s).length;return <div className={'stat-blk'+(n>0?' live':'')} key={s}><div className="stat-n">{n}</div><div className="stat-l">{s}</div></div>})}
      </div>
      <div style={{display:'flex',justifyContent:'flex-end',marginBottom:14}}><button className="btn-gold" onClick={()=>setShowAdd(v=>!v)}>{showAdd?'\u2715 Cancel':'+ Add video'}</button></div>
      {showAdd&&<div className="add-panel" style={{marginBottom:16}}><div className="add-ttl">Add to Queue</div>
        <input placeholder="Video title" value={nw.title} onChange={e=>setNw(p=>({...p,title:e.target.value}))}/>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:16}}>
          <select value={nw.platform} onChange={e=>setNw(p=>({...p,platform:e.target.value}))}><option>Instagram</option><option>Facebook</option><option>YouTube</option></select>
          <input placeholder="Due date \u2014 e.g. Mar 12" value={nw.due} onChange={e=>setNw(p=>({...p,due:e.target.value}))}/>
        </div>
        <button className="btn-gen" style={{fontSize:13}} onClick={addItem} disabled={!nw.title}>Add to queue</button>
      </div>}
      {items.map(it=>(
        <div className="q-item" key={it.id}>
          <div style={{flex:1,minWidth:0,marginRight:16}}>
            <div className="q-ttl">{it.title}</div>
            <div className="q-meta"><span className={'pill '+PLAT[it.platform]}>{it.platform}</span><span className={'pill '+STAT[it.status]}>{it.status}</span>{it.due&&<span className="q-due">Due {it.due}</span>}</div>
          </div>
          {it.status!=='Published'?<button className="btn-sm" onClick={()=>advance(it.id)}>Advance \u2192</button>:<span style={{fontFamily:"'IBM Plex Mono',monospace",fontSize:9,color:'var(--green)',letterSpacing:'0.08em'}}>\u2713 LIVE</span>}
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [tab,setTab] = useState(0)
  const [loading,setLoading] = useState(false)
  const [result,setResult] = useState(null)
  const [isError,setIsError] = useState(false)

  const generate = async form => {
    setLoading(true); setResult(null); setIsError(false)
    const prompt = `You are a video production assistant for BYU Library Social Media Studio. Generate a production-ready script and shot list.\n\nBRIEF:\n- Topic: ${form.topic}\n- Service/Space: ${form.service||'General library'}\n- Platform: ${form.platform}\n- Duration: ${form.duration} seconds\n- Tone: ${form.tone}\n- Notes: ${form.notes||'None'}\n\nOutput these clearly labeled sections:\n1. HOOK (first 3-5 seconds)\n2. SCRIPT (with [PAUSE] and [B-ROLL CUE] markers)\n3. SHOT LIST (numbered \u2014 Setup Type | Subject | Action | Duration)\n4. MINIMUM VIABLE SHOOT (max 5 shots)\n5. CAPTION (platform-optimized with hashtags for ${form.platform})\n6. STUDENT TALKING POINTS (3-4 bullets)\n\nKeep it tight and natural \u2014 written for how people actually speak.`
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ messages: [{role:'user', content: prompt}] })
      })
      const d = await res.json()
      if (d.error) { setIsError(true); setResult('Error: ' + d.error) }
      else setResult(d.content?.map(b=>b.text||'').join('') || 'No response.')
    } catch(e) {
      setIsError(true); setResult('Network error: ' + e.message)
    }
    setLoading(false)
  }

  const meta = PAGE[tab]
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="sb-head">
          <img className="byu-logo" src="/byu-logo.png" alt="BYU Library"/>
          <div className="brand-sub">Social Media<br/><em>Studio</em></div>
        </div>
        <nav className="sb-nav">
          <div className="nav-lbl">Workflow</div>
          {['Brief & Script','Schedule','Content Queue'].map((lbl,i)=>(
            <button key={i} className={'nav-btn'+(tab===i?' act':'')} onClick={()=>{setTab(i);if(i!==0){setResult(null);setIsError(false)}}}>
              <span className="nav-num">0{i+1}</span>{lbl}
            </button>
          ))}
        </nav>
        <div className="sb-foot">
          <div className="pulse-row"><span className="pulse"/><span className="pulse-txt">Claude API active</span></div>
        </div>
      </aside>
      <div className="main">
        <header className="masthead">
          <div><div className="page-kicker">{meta.kicker}</div><h1 className="page-hed">{meta.hed}</h1></div>
          <div className="page-meta">BYU Library<br/>Social Media Studio<br/>AI-Assisted</div>
        </header>
        <div className="content">
          {tab===0&&(result?<AIOutput result={result} isError={isError} onReset={()=>{setResult(null);setIsError(false)}}/>:<BriefForm onGenerate={generate} loading={loading}/>)}
          {tab===1&&<ScheduleTab/>}
          {tab===2&&<QueueTab/>}
        </div>
      </div>
    </div>
  )
}
