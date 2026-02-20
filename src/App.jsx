import { useState, useEffect, useRef } from "react";

// ── BRAND ──────────────────────────────────────────────────────────────────
const B = {
  blue:   "#2563EB",
  purple: "#7C3AED",
  dark:   "#0F172A",
  mid:    "#1E293B",
  grey:   "#64748B",
  lgrey:  "#E2E8F0",
  xlgrey: "#F1F5F9",
  bg:     "#F8FAFF",
  white:  "#FFFFFF",
  green:  "#059669",
  red:    "#DC2626",
  gold:   "#F59E0B",
};

const grad = `linear-gradient(135deg, ${B.blue} 0%, ${B.purple} 100%)`;
const gradR = `linear-gradient(135deg, ${B.purple} 0%, ${B.blue} 100%)`;

// ── MOCK DATA ───────────────────────────────────────────────────────────────
const CLIENT = {
  name: "Arjun Sharma",
  company: "NexPay Technologies Pvt Ltd",
  email: "arjun@nexpay.in",
  avatar: "AS",
  plan: "Professional Valuation",
};

const ENGAGEMENTS = [
  { id:"ENG-001", title:"Series A Pre-Funding Valuation", type:"Valuation", status:"Completed", date:"12 Jan 2026", amount:"₹65,000", badge:"green" },
  { id:"ENG-002", title:"Fractional CFO — Q1 2026",       type:"CFO",       status:"Active",    date:"01 Feb 2026", amount:"₹50,000/mo", badge:"blue" },
  { id:"ENG-003", title:"ESOP Valuation — Round 2",        type:"Valuation", status:"In Review", date:"18 Feb 2026", amount:"₹45,000", badge:"gold" },
];

const REPORTS = [
  { id:"RPT-001", name:"Series A Valuation Report",          type:"PDF",  size:"2.4 MB", date:"15 Jan 2026", eng:"ENG-001", status:"Final" },
  { id:"RPT-002", name:"DCF Model & Assumptions",            type:"XLSX", size:"890 KB", date:"15 Jan 2026", eng:"ENG-001", status:"Final" },
  { id:"RPT-003", name:"Peer Comparables Analysis",          type:"PDF",  size:"1.1 MB", date:"14 Jan 2026", eng:"ENG-001", status:"Final" },
  { id:"RPT-004", name:"January 2026 MIS Report",            type:"PDF",  size:"640 KB", date:"05 Feb 2026", eng:"ENG-002", status:"Final" },
  { id:"RPT-005", name:"Cash Flow Forecast — Q1 2026",       type:"XLSX", size:"510 KB", date:"05 Feb 2026", eng:"ENG-002", status:"Final" },
  { id:"RPT-006", name:"ESOP Valuation — Draft v1",          type:"PDF",  size:"1.8 MB", date:"19 Feb 2026", eng:"ENG-003", status:"Draft" },
];

const INVOICES = [
  { id:"INV-2026-001", desc:"Series A Valuation — Professional",  amount:"₹65,000", date:"12 Jan 2026", due:"26 Jan 2026", status:"Paid",    eng:"ENG-001" },
  { id:"INV-2026-002", desc:"Fractional CFO — February Retainer", amount:"₹50,000", date:"01 Feb 2026", due:"08 Feb 2026", status:"Paid",    eng:"ENG-002" },
  { id:"INV-2026-003", desc:"Fractional CFO — March Retainer",    amount:"₹50,000", date:"01 Mar 2026", due:"08 Mar 2026", status:"Pending", eng:"ENG-002" },
  { id:"INV-2026-004", desc:"ESOP Valuation — Round 2",           amount:"₹45,000", date:"18 Feb 2026", due:"04 Mar 2026", status:"Pending", eng:"ENG-003" },
];

const MIS_DATA = {
  months: ["Aug","Sep","Oct","Nov","Dec","Jan"],
  revenue:  [42, 48, 51, 47, 63, 71],
  expenses: [31, 33, 35, 38, 42, 44],
  cashflow: [11, 15, 16,  9, 21, 27],
};

const CASHFLOW_FORECAST = [
  { m:"Feb", actual:27, forecast:null },
  { m:"Mar", actual:null, forecast:31 },
  { m:"Apr", actual:null, forecast:38 },
  { m:"May", actual:null, forecast:42 },
  { m:"Jun", actual:null, forecast:47 },
];

const KPIS = [
  { label:"Monthly Revenue",   value:"₹71L",   change:"+12.7%", up:true  },
  { label:"Gross Margin",      value:"38.0%",   change:"+2.1pp", up:true  },
  { label:"Burn Rate",         value:"₹44L",    change:"+4.8%",  up:false },
  { label:"Runway",            value:"14 mo",   change:"-1 mo",  up:false },
  { label:"ARR",               value:"₹8.5 Cr", change:"+31%",   up:true  },
  { label:"Cash Balance",      value:"₹6.1 Cr", change:"+₹27L",  up:true  },
];

// ── HELPERS ─────────────────────────────────────────────────────────────────
const css = (obj) => Object.entries(obj).map(([k,v]) => `${k.replace(/([A-Z])/g,'-$1').toLowerCase()}:${v}`).join(';');

function useAnimatedNumber(target, duration=1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target]);
  return val;
}

// ── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size=18, color="currentColor" }) => {
  const icons = {
    home: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>,
    file: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" fill="none" stroke={color} strokeWidth="1.8"/><polyline points="14 2 14 8 20 8" fill="none" stroke={color} strokeWidth="1.8"/></>,
    chart:<><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></>,
    invoice:<><rect x="2" y="3" width="20" height="18" rx="2" fill="none" stroke={color} strokeWidth="1.8"/><line x1="8" y1="9" x2="16" y2="9" stroke={color} strokeWidth="1.6" strokeLinecap="round"/><line x1="8" y1="13" x2="14" y2="13" stroke={color} strokeWidth="1.6" strokeLinecap="round"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth="2" strokeLinecap="round"/><line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth="2" strokeLinecap="round"/></>,
    download:<><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><polyline points="7 10 12 15 17 10" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="12" y1="15" x2="12" y2="3" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></>,
    check:<polyline points="20 6 9 17 4 12" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>,
    clock:<><circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="1.8"/><polyline points="12 7 12 12 15 14" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" fill="none" stroke={color} strokeWidth="1.8"/><path d="M13.73 21a2 2 0 01-3.46 0" fill="none" stroke={color} strokeWidth="1.8"/></>,
    user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" fill="none" stroke={color} strokeWidth="1.8"/><circle cx="12" cy="7" r="4" fill="none" stroke={color} strokeWidth="1.8"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/></>,
    chevronR: <polyline points="9 18 15 12 9 6" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>,
    shield:<path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round"/>,
    logout:<><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><polyline points="16 17 21 12 16 7" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round"/><line x1="21" y1="12" x2="9" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round"/></>,
    wa:  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill={color}/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{display:"block",flexShrink:0}}>{icons[name]}</svg>;
};

// ── MINI CHART ───────────────────────────────────────────────────────────────
function BarChart({ data, color=B.blue, height=80 }) {
  const max = Math.max(...data);
  return (
    <div style={{display:"flex",alignItems:"flex-end",gap:4,height}}>
      {data.map((v,i) => (
        <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
          <div style={{
            width:"100%", borderRadius:4,
            background: i===data.length-1 ? grad : `${color}22`,
            height: `${(v/max)*100}%`,
            minHeight:4,
            transition:"height 0.8s ease",
          }}/>
        </div>
      ))}
    </div>
  );
}

function LineChart({ lines, months, height=120 }) {
  const allVals = lines.flatMap(l => l.data.filter(v => v !== null));
  const min = Math.min(...allVals) * 0.85;
  const max = Math.max(...allVals) * 1.05;
  const W = 100, H = height;
  const toY = v => H - ((v - min) / (max - min)) * H;
  const toX = (i, total) => (i / (total - 1)) * W;

  return (
    <svg width="100%" height={H} viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" style={{overflow:"visible"}}>
      {lines.map((line, li) => {
        const pts = line.data.map((v,i) => v !== null ? [toX(i, line.data.length), toY(v)] : null).filter(Boolean);
        const d = pts.map((p,i) => `${i===0?'M':'L'}${p[0]},${p[1]}`).join(' ');
        const isDash = line.dash;
        return (
          <g key={li}>
            {line.fill && pts.length > 1 && (
              <path
                d={`${d} L${pts[pts.length-1][0]},${H} L${pts[0][0]},${H} Z`}
                fill={line.color} opacity={0.08}
              />
            )}
            <path d={d} fill="none" stroke={line.color} strokeWidth="0.8"
              strokeDasharray={isDash ? "2,1.5" : undefined}
              strokeLinecap="round" strokeLinejoin="round"/>
            {pts.map((p,i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r="0.9" fill={line.color}/>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

// ── BADGE ────────────────────────────────────────────────────────────────────
function Badge({ type }) {
  const map = {
    green:   { bg:"#F0FDF4", color:B.green,  text:"Completed" },
    blue:    { bg:"#EFF6FF", color:B.blue,   text:"Active" },
    gold:    { bg:"#FFFBEB", color:B.gold,   text:"In Review" },
    Paid:    { bg:"#F0FDF4", color:B.green,  text:"Paid" },
    Pending: { bg:"#FFFBEB", color:B.gold,   text:"Pending" },
    Draft:   { bg:"#F5F3FF", color:B.purple, text:"Draft" },
    Final:   { bg:"#F0FDF4", color:B.green,  text:"Final" },
  };
  const s = map[type] || map.blue;
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:5,
      padding:"3px 9px", borderRadius:100,
      background:s.bg, color:s.color,
      fontSize:11, fontWeight:700, letterSpacing:"0.03em",
    }}>
      <span style={{width:5,height:5,borderRadius:"50%",background:s.color,flexShrink:0}}/>
      {s.text}
    </span>
  );
}

// ── CARD ─────────────────────────────────────────────────────────────────────
function Card({ children, style={}, hover=true }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: B.white,
        border: `1px solid ${hov ? `${B.blue}33` : B.lgrey}`,
        borderRadius: 16,
        padding: 20,
        transition: "all 0.22s",
        boxShadow: hov ? `0 8px 32px ${B.blue}12` : "none",
        ...style,
      }}
    >{children}</div>
  );
}

// ── LOGIN ────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };

  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background: B.dark, fontFamily:"'DM Sans', sans-serif", position:"relative", overflow:"hidden",
    }}>
      {/* Background orbs */}
      <div style={{position:"absolute",top:-100,right:-100,width:400,height:400,borderRadius:"50%",background:`radial-gradient(circle,${B.purple}22 0%,transparent 65%)`,pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:-80,left:-80,width:300,height:300,borderRadius:"50%",background:`radial-gradient(circle,${B.blue}18 0%,transparent 65%)`,pointerEvents:"none"}}/>

      <div style={{width:"100%",maxWidth:420,padding:24,position:"relative",zIndex:2}}>
        {/* Logo */}
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{
            width:56,height:56,borderRadius:16,background:grad,
            display:"flex",alignItems:"center",justifyContent:"center",
            margin:"0 auto 16px", boxShadow:`0 8px 24px ${B.purple}44`,
          }}>
            <Icon name="shield" size={26} color="white"/>
          </div>
          <div style={{fontFamily:"'Fraunces',serif",fontSize:22,color:B.white,fontWeight:400,fontStyle:"italic"}}>Garima Agarwal</div>
          <div style={{fontSize:12,color:"#64748B",marginTop:4}}>CA · CFA · IBBI Registered Valuer</div>
        </div>

        {/* Card */}
        <div style={{background:"#1E293B",borderRadius:20,padding:32,border:`1px solid #334155`}}>
          <div style={{fontSize:20,fontWeight:700,color:B.white,marginBottom:4}}>Welcome back</div>
          <div style={{fontSize:13,color:"#64748B",marginBottom:28}}>Sign in to your client portal</div>

          <div style={{marginBottom:16}}>
            <label style={{display:"block",fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:6}}>Email</label>
            <input value={email} onChange={e=>setEmail(e.target.value)}
              placeholder="arjun@nexpay.in"
              style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"1.5px solid #334155",background:"#0F172A",color:B.white,fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:"inherit"}}/>
          </div>
          <div style={{marginBottom:24}}>
            <label style={{display:"block",fontSize:11,fontWeight:700,color:"#94A3B8",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:6}}>Password</label>
            <input type="password" value={pass} onChange={e=>setPass(e.target.value)}
              placeholder="••••••••"
              style={{width:"100%",padding:"10px 14px",borderRadius:10,border:"1.5px solid #334155",background:"#0F172A",color:B.white,fontSize:14,outline:"none",boxSizing:"border-box",fontFamily:"inherit"}}/>
          </div>

          <button onClick={handle}
            style={{
              width:"100%",padding:"12px",borderRadius:12,border:"none",
              background: loading ? "#334155" : grad,
              color:B.white,fontWeight:700,fontSize:14,cursor:"pointer",
              transition:"all 0.2s", letterSpacing:"0.01em",
              boxShadow: loading ? "none" : `0 6px 20px ${B.purple}44`,
            }}>
            {loading ? "Signing in…" : "Sign In →"}
          </button>

          <div style={{marginTop:20,textAlign:"center",fontSize:12,color:"#475569"}}>
            Need help? <span style={{color:B.blue,cursor:"pointer",fontWeight:600}}>Contact Garima →</span>
          </div>
        </div>

        {/* Demo hint */}
        <div style={{
          marginTop:16,padding:"10px 16px",borderRadius:10,
          background:"rgba(37,99,235,0.1)",border:`1px solid ${B.blue}33`,
          fontSize:12,color:"#94A3B8",textAlign:"center",
        }}>
          Demo mode — click Sign In with any credentials
        </div>
      </div>
    </div>
  );
}

// ── OVERVIEW ──────────────────────────────────────────────────────────────────
function Overview({ setTab }) {
  const rev = useAnimatedNumber(71);
  const arr = useAnimatedNumber(850);
  const cash = useAnimatedNumber(610);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>

      {/* Welcome */}
      <div style={{
        borderRadius:20, padding:28,
        background:grad, position:"relative", overflow:"hidden",
      }}>
        <div style={{position:"absolute",top:-40,right:-40,width:200,height:200,borderRadius:"50%",background:"rgba(255,255,255,0.05)"}}/>
        <div style={{position:"absolute",bottom:-30,right:60,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.04)"}}/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{fontSize:13,color:"rgba(255,255,255,0.7)",marginBottom:4,fontWeight:500}}>Good morning,</div>
          <div style={{fontSize:22,fontWeight:700,color:B.white,marginBottom:2}}>{CLIENT.name}</div>
          <div style={{fontSize:13,color:"rgba(255,255,255,0.65)"}}>{CLIENT.company}</div>
          <div style={{
            display:"inline-flex",alignItems:"center",gap:6,
            marginTop:14,padding:"6px 14px",borderRadius:100,
            background:"rgba(255,255,255,0.15)",
            fontSize:12,fontWeight:600,color:B.white,
          }}>
            <span style={{width:6,height:6,borderRadius:"50%",background:"#4ADE80"}}/>
            Active Engagement · {CLIENT.plan}
          </div>
        </div>
      </div>

      {/* KPI row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
        {[
          { label:"Monthly Revenue", value:`₹${rev}L`, change:"+12.7%", up:true },
          { label:"ARR",             value:`₹${arr}L`, change:"+31%",   up:true },
          { label:"Cash Balance",    value:`₹${cash}L`,change:"+₹27L",  up:true },
        ].map((k,i) => (
          <Card key={i} style={{padding:18}}>
            <div style={{fontSize:11,color:B.grey,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>{k.label}</div>
            <div style={{fontSize:22,fontWeight:700,color:B.dark,marginBottom:4}}>{k.value}</div>
            <div style={{fontSize:12,fontWeight:600,color:k.up?B.green:B.red}}>
              {k.up?"↑":"↓"} {k.change} vs last month
            </div>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:14}}>
        <Card style={{padding:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:B.dark}}>Revenue vs Expenses</div>
              <div style={{fontSize:11,color:B.grey,marginTop:2}}>Last 6 months (₹ Lakhs)</div>
            </div>
            <div style={{display:"flex",gap:12,fontSize:11,color:B.grey}}>
              <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:2,background:B.blue}}/> Revenue</span>
              <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:2,background:B.purple}}/> Expenses</span>
            </div>
          </div>
          <LineChart
            lines={[
              { data: MIS_DATA.revenue,  color:B.blue,   fill:true },
              { data: MIS_DATA.expenses, color:B.purple, fill:true },
            ]}
            months={MIS_DATA.months} height={110}
          />
          <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
            {MIS_DATA.months.map(m => <span key={m} style={{fontSize:10,color:B.grey,flex:1,textAlign:"center"}}>{m}</span>)}
          </div>
        </Card>

        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:4}}>Cash Flow</div>
          <div style={{fontSize:11,color:B.grey,marginBottom:14}}>Monthly net (₹ Lakhs)</div>
          <BarChart data={MIS_DATA.cashflow} height={90}/>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
            {MIS_DATA.months.map(m => <span key={m} style={{fontSize:10,color:B.grey,flex:1,textAlign:"center"}}>{m}</span>)}
          </div>
        </Card>
      </div>

      {/* Engagements + Actions */}
      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:14}}>
        <Card style={{padding:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700,color:B.dark}}>My Engagements</div>
            <button onClick={()=>setTab("inquiry")} style={{fontSize:12,fontWeight:600,color:B.blue,background:"none",border:"none",cursor:"pointer",padding:0}}>+ New</button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {ENGAGEMENTS.map(e => (
              <div key={e.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 12px",borderRadius:10,background:B.bg,cursor:"pointer"}}
                onClick={()=>setTab(e.type==="CFO"?"cfo":"reports")}>
                <div>
                  <div style={{fontSize:12,fontWeight:700,color:B.dark,marginBottom:2}}>{e.title}</div>
                  <div style={{fontSize:11,color:B.grey}}>{e.id} · {e.date}</div>
                </div>
                <Badge type={e.badge}/>
              </div>
            ))}
          </div>
        </Card>

        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          <Card style={{padding:18}}>
            <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:14}}>Quick Actions</div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {[
                { label:"Request Valuation", icon:"plus",     tab:"inquiry", bg:grad,  tc:"white" },
                { label:"View Reports",      icon:"file",     tab:"reports", bg:B.bg,  tc:B.dark  },
                { label:"CFO Dashboard",     icon:"chart",    tab:"cfo",     bg:B.bg,  tc:B.dark  },
                { label:"Pay Invoice",       icon:"invoice",  tab:"invoices",bg:B.bg,  tc:B.dark  },
              ].map((a,i) => (
                <button key={i} onClick={()=>setTab(a.tab)} style={{
                  display:"flex",alignItems:"center",gap:10,padding:"10px 14px",
                  borderRadius:10,border:"none",background:a.bg,color:a.tc,
                  cursor:"pointer",fontWeight:600,fontSize:13,textAlign:"left",
                  boxShadow: a.bg===grad?`0 4px 14px ${B.purple}33`:"none",
                  fontFamily:"inherit",
                }}>
                  <Icon name={a.icon} size={15} color={a.tc}/> {a.label}
                </button>
              ))}
            </div>
          </Card>

          <Card style={{padding:18,background:B.dark,borderColor:B.dark}}>
            <div style={{fontSize:12,fontWeight:700,color:B.white,marginBottom:8}}>Need help?</div>
            <div style={{fontSize:11,color:"#64748B",marginBottom:14,lineHeight:1.6}}>Chat directly with Garima on WhatsApp for quick questions.</div>
            <a href="https://wa.me/966503510581" target="_blank" rel="noopener"
              style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"9px",borderRadius:10,background:"#22C55E",color:B.white,fontWeight:700,fontSize:12,textDecoration:"none"}}>
              <Icon name="wa" size={14} color="white"/> WhatsApp Garima
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ── INQUIRY ───────────────────────────────────────────────────────────────────
function Inquiry() {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ purpose:"", deadline:"", revenue:"", notes:"" });

  const services = [
    { id:"val-starter", name:"Valuation · Starter", price:"₹30,000 onwards", desc:"DCF or NAV, IBBI-signed, 5–7 days", tag:"Compliance" },
    { id:"val-pro",     name:"Valuation · Professional", price:"₹65,000 onwards", desc:"Full IB-quality, peer comps, sensitivity", tag:"Fundraising", hot:true },
    { id:"cfo",         name:"Fractional CFO", price:"₹50,000 / month", desc:"MIS, forecasting, board packs, min. 3 months", tag:"Ongoing" },
    { id:"esop",        name:"ESOP Valuation", price:"₹25,000 onwards", desc:"409A-style, SEBI IPEV compliant", tag:"ESOP" },
    { id:"ppa",         name:"Purchase Price Allocation", price:"₹80,000 onwards", desc:"Ind AS 103, intangible identification", tag:"M&A" },
    { id:"fema",        name:"FEMA / FDI Valuation", price:"₹40,000 onwards", desc:"Inbound & outbound FDI compliance", tag:"Regulatory" },
  ];

  if (submitted) return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:420,gap:18,textAlign:"center"}}>
      <div style={{width:72,height:72,borderRadius:"50%",background:"#F0FDF4",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Icon name="check" size={32} color={B.green}/>
      </div>
      <div style={{fontSize:22,fontWeight:700,color:B.dark}}>Request Submitted!</div>
      <div style={{fontSize:14,color:B.grey,maxWidth:360,lineHeight:1.7}}>
        Garima will review your request and send a scoped proposal to <strong>{CLIENT.email}</strong> within 24 hours.
      </div>
      <div style={{padding:"12px 20px",borderRadius:12,background:B.bg,border:`1px solid ${B.lgrey}`,fontSize:13,color:B.mid}}>
        Reference: <strong>INQ-2026-{String(Math.floor(Math.random()*900)+100)}</strong>
      </div>
      <button onClick={()=>{setSubmitted(false);setStep(1);setService("");}}
        style={{padding:"10px 24px",borderRadius:10,border:"none",background:grad,color:B.white,fontWeight:700,cursor:"pointer",fontFamily:"inherit"}}>
        Submit Another Request
      </button>
    </div>
  );

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div>
        <div style={{fontSize:20,fontWeight:700,color:B.dark}}>Request a Service</div>
        <div style={{fontSize:13,color:B.grey,marginTop:3}}>Get a scoped proposal within 24 hours.</div>
      </div>

      {/* Step indicator */}
      <div style={{display:"flex",alignItems:"center",gap:0}}>
        {["Select Service","Your Details","Confirm"].map((s,i) => (
          <div key={i} style={{display:"flex",alignItems:"center",flex:i<2?1:"auto"}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{
                width:28,height:28,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:12,fontWeight:700,
                background: step>i+1 ? B.green : step===i+1 ? grad : B.lgrey,
                color: step>=i+1 ? B.white : B.grey,
              }}>{step>i+1 ? "✓" : i+1}</div>
              <span style={{fontSize:12,fontWeight:600,color:step===i+1?B.dark:B.grey}}>{s}</span>
            </div>
            {i<2 && <div style={{flex:1,height:2,background:step>i+1?B.green:B.lgrey,margin:"0 12px"}}/>}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {services.map(s => (
              <div key={s.id} onClick={()=>setService(s.id)}
                style={{
                  padding:18,borderRadius:14,cursor:"pointer",position:"relative",
                  border:`2px solid ${service===s.id?B.blue:B.lgrey}`,
                  background: service===s.id?"#EFF6FF":B.white,
                  transition:"all 0.18s",
                }}>
                {s.hot && <div style={{position:"absolute",top:-10,right:12,background:grad,color:B.white,fontSize:10,fontWeight:700,padding:"2px 10px",borderRadius:100}}>Most Popular</div>}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                  <div style={{fontSize:13,fontWeight:700,color:B.dark}}>{s.name}</div>
                  <span style={{fontSize:10,fontWeight:700,color:B.purple,background:"#F5F3FF",padding:"2px 8px",borderRadius:100}}>{s.tag}</span>
                </div>
                <div style={{fontSize:16,fontWeight:700,color:B.blue,marginBottom:4}}>{s.price}</div>
                <div style={{fontSize:11,color:B.grey,lineHeight:1.5}}>{s.desc}</div>
              </div>
            ))}
          </div>
          <button onClick={()=>service&&setStep(2)} style={{
            marginTop:20,padding:"12px 28px",borderRadius:12,border:"none",
            background: service?grad:"#E2E8F0", color:service?B.white:B.grey,
            fontWeight:700,fontSize:14,cursor:service?"pointer":"default",fontFamily:"inherit",
          }}>Continue →</button>
        </div>
      )}

      {step === 2 && (
        <Card style={{padding:24}}>
          <div style={{fontSize:14,fontWeight:700,color:B.dark,marginBottom:18}}>Tell me about your requirement</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
            {[
              { label:"Purpose / Regulatory Need", key:"purpose", placeholder:"e.g. Section 56(2)(viib) for Series A allotment" },
              { label:"Target Deadline", key:"deadline", placeholder:"e.g. 28 Feb 2026" },
              { label:"Last Audited Revenue (₹)", key:"revenue", placeholder:"e.g. ₹4.2 Crore" },
              { label:"Any Special Requirements", key:"notes", placeholder:"e.g. Gulf investors, expedited needed" },
            ].map(f => (
              <div key={f.key}>
                <label style={{display:"block",fontSize:11,fontWeight:700,color:B.dark,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:6}}>{f.label}</label>
                <input value={form[f.key]} onChange={e=>setForm({...form,[f.key]:e.target.value})}
                  placeholder={f.placeholder}
                  style={{width:"100%",padding:"9px 12px",borderRadius:9,border:`1.5px solid ${B.lgrey}`,fontSize:13,background:B.bg,outline:"none",boxSizing:"border-box",fontFamily:"inherit",color:B.dark}}/>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setStep(1)} style={{padding:"10px 20px",borderRadius:10,border:`1.5px solid ${B.lgrey}`,background:B.white,color:B.dark,fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>← Back</button>
            <button onClick={()=>setStep(3)} style={{padding:"10px 24px",borderRadius:10,border:"none",background:grad,color:B.white,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>Review Request →</button>
          </div>
        </Card>
      )}

      {step === 3 && (
        <Card style={{padding:24}}>
          <div style={{fontSize:14,fontWeight:700,color:B.dark,marginBottom:18}}>Confirm Your Request</div>
          <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:22}}>
            {[
              ["Service", services.find(s=>s.id===service)?.name],
              ["Estimated Fee", services.find(s=>s.id===service)?.price],
              ["Purpose", form.purpose || "—"],
              ["Deadline", form.deadline || "—"],
              ["Revenue", form.revenue || "—"],
            ].map(([k,v]) => (
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"9px 12px",borderRadius:9,background:B.bg,fontSize:13}}>
                <span style={{color:B.grey,fontWeight:600}}>{k}</span>
                <span style={{color:B.dark,fontWeight:700}}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{padding:"12px 14px",borderRadius:10,background:"#EFF6FF",border:`1px solid ${B.blue}22`,fontSize:12,color:B.mid,marginBottom:18,lineHeight:1.6}}>
            💳 <strong>No payment required now.</strong> Garima will review and send a scoped proposal to your email within 24 hours. Payment is only requested after you confirm the proposal.
          </div>
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setStep(2)} style={{padding:"10px 20px",borderRadius:10,border:`1.5px solid ${B.lgrey}`,background:B.white,color:B.dark,fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>← Edit</button>
            <button onClick={()=>setSubmitted(true)} style={{
              padding:"10px 28px",borderRadius:10,border:"none",background:grad,
              color:B.white,fontWeight:700,fontSize:13,cursor:"pointer",
              boxShadow:`0 4px 14px ${B.purple}33`,fontFamily:"inherit",
            }}>Submit Request →</button>
          </div>
        </Card>
      )}
    </div>
  );
}

// ── REPORTS ───────────────────────────────────────────────────────────────────
function Reports() {
  const [filter, setFilter] = useState("All");
  const [toast, setToast] = useState(null);

  const tabs = ["All", "ENG-001", "ENG-002", "ENG-003"];
  const filtered = filter === "All" ? REPORTS : REPORTS.filter(r => r.eng === filter);

  const download = (r) => {
    setToast(`Downloading ${r.name}…`);
    setTimeout(() => setToast(null), 2500);
  };

  const typeIcon = (t) => ({
    PDF:  { bg:"#FEF2F2", color:"#DC2626", label:"PDF" },
    XLSX: { bg:"#F0FDF4", color:"#059669", label:"XLS" },
  }[t]);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20,position:"relative"}}>
      {toast && (
        <div style={{
          position:"fixed",bottom:28,right:28,padding:"12px 20px",borderRadius:12,
          background:B.dark,color:B.white,fontSize:13,fontWeight:600,
          boxShadow:"0 8px 24px rgba(0,0,0,0.3)",zIndex:999,
          display:"flex",alignItems:"center",gap:8,
        }}>
          <Icon name="download" size={14} color={B.green}/> {toast}
        </div>
      )}

      <div>
        <div style={{fontSize:20,fontWeight:700,color:B.dark}}>Reports & Documents</div>
        <div style={{fontSize:13,color:B.grey,marginTop:3}}>{REPORTS.length} documents across {ENGAGEMENTS.length} engagements</div>
      </div>

      {/* Filter tabs */}
      <div style={{display:"flex",gap:8}}>
        {tabs.map(t => (
          <button key={t} onClick={()=>setFilter(t)} style={{
            padding:"6px 16px",borderRadius:100,border:"none",fontFamily:"inherit",
            fontSize:12,fontWeight:600,cursor:"pointer",
            background: filter===t ? grad : B.bg,
            color: filter===t ? B.white : B.grey,
            boxShadow: filter===t ? `0 3px 10px ${B.purple}33` : "none",
          }}>{t === "All" ? "All Documents" : t}</button>
        ))}
      </div>

      {/* Engagements summary */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {ENGAGEMENTS.map(e => (
          <Card key={e.id} style={{padding:16,cursor:"pointer"}} onClick={()=>setFilter(e.id)}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div style={{fontSize:11,color:B.grey,fontWeight:600}}>{e.id}</div>
              <Badge type={e.badge}/>
            </div>
            <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:4,lineHeight:1.4}}>{e.title}</div>
            <div style={{fontSize:11,color:B.grey}}>{REPORTS.filter(r=>r.eng===e.id).length} documents · {e.date}</div>
          </Card>
        ))}
      </div>

      {/* Documents list */}
      <Card style={{padding:0,overflow:"hidden"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${B.lgrey}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark}}>Documents</div>
          <div style={{fontSize:12,color:B.grey}}>{filtered.length} files</div>
        </div>
        <div>
          {filtered.map((r,i) => {
            const ti = typeIcon(r.type);
            return (
              <div key={r.id} style={{
                display:"flex",alignItems:"center",justifyContent:"space-between",
                padding:"14px 20px",
                borderBottom: i<filtered.length-1 ? `1px solid ${B.lgrey}` : "none",
                transition:"background 0.18s",
              }} onMouseEnter={e=>e.currentTarget.style.background=B.bg}
                 onMouseLeave={e=>e.currentTarget.style.background=B.white}>
                <div style={{display:"flex",alignItems:"center",gap:14}}>
                  <div style={{width:40,height:40,borderRadius:10,background:ti.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:ti.color,letterSpacing:"0.05em",flexShrink:0}}>
                    {ti.label}
                  </div>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,color:B.dark,marginBottom:2}}>{r.name}</div>
                    <div style={{fontSize:11,color:B.grey}}>{r.eng} · {r.date} · {r.size}</div>
                  </div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <Badge type={r.status}/>
                  <button onClick={()=>download(r)} style={{
                    display:"flex",alignItems:"center",gap:6,padding:"7px 14px",
                    borderRadius:8,border:`1.5px solid ${B.lgrey}`,background:B.white,
                    color:B.dark,fontSize:12,fontWeight:600,cursor:"pointer",
                    transition:"all 0.18s",fontFamily:"inherit",
                  }} onMouseEnter={e=>{e.currentTarget.style.borderColor=B.blue;e.currentTarget.style.color=B.blue;}}
                     onMouseLeave={e=>{e.currentTarget.style.borderColor=B.lgrey;e.currentTarget.style.color=B.dark;}}>
                    <Icon name="download" size={13} color="currentColor"/> Download
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ── CFO DASHBOARD ─────────────────────────────────────────────────────────────
function CFODashboard() {
  const [period, setPeriod] = useState("6M");

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:20,fontWeight:700,color:B.dark}}>CFO Dashboard</div>
          <div style={{fontSize:13,color:B.grey,marginTop:3}}>AI-powered · Updated 05 Feb 2026</div>
        </div>
        <div style={{display:"flex",gap:6}}>
          {["3M","6M","1Y"].map(p => (
            <button key={p} onClick={()=>setPeriod(p)} style={{
              padding:"5px 14px",borderRadius:8,border:"none",fontFamily:"inherit",
              fontSize:12,fontWeight:600,cursor:"pointer",
              background:period===p?grad:B.bg, color:period===p?B.white:B.grey,
            }}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {KPIS.map((k,i) => (
          <Card key={i} style={{padding:16}}>
            <div style={{fontSize:11,color:B.grey,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:8}}>{k.label}</div>
            <div style={{fontSize:22,fontWeight:700,color:B.dark,marginBottom:4}}>{k.value}</div>
            <div style={{display:"flex",alignItems:"center",gap:4,fontSize:12,fontWeight:600,color:k.up?B.green:B.red}}>
              <span>{k.up?"↑":"↓"}</span><span>{k.change}</span>
              <span style={{color:B.grey,fontWeight:400}}>vs last month</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div style={{display:"grid",gridTemplateColumns:"1.3fr 1fr",gap:14}}>
        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:2}}>Revenue, Expenses & Cash Flow</div>
          <div style={{fontSize:11,color:B.grey,marginBottom:16}}>₹ Lakhs · Last 6 months</div>
          <LineChart
            lines={[
              { data:MIS_DATA.revenue,  color:B.blue,   fill:true  },
              { data:MIS_DATA.expenses, color:B.purple, fill:true  },
              { data:MIS_DATA.cashflow, color:B.green,  fill:false },
            ]}
            height={130}
          />
          <div style={{display:"flex",justifyContent:"space-between",marginTop:8}}>
            {MIS_DATA.months.map(m => <span key={m} style={{fontSize:10,color:B.grey,flex:1,textAlign:"center"}}>{m}</span>)}
          </div>
          <div style={{display:"flex",gap:16,marginTop:12}}>
            {[{c:B.blue,l:"Revenue"},{c:B.purple,l:"Expenses"},{c:B.green,l:"Cash Flow"}].map(x => (
              <span key={x.l} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:B.grey}}>
                <span style={{width:10,height:3,borderRadius:2,background:x.c}}/>{x.l}
              </span>
            ))}
          </div>
        </Card>

        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:2}}>Cash Flow Forecast</div>
          <div style={{fontSize:11,color:B.grey,marginBottom:16}}>AI-predicted · Next 5 months</div>

          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {CASHFLOW_FORECAST.map((d,i) => (
              <div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:32,fontSize:11,fontWeight:700,color:B.grey}}>{d.m}</div>
                <div style={{flex:1,height:24,borderRadius:6,background:B.xlgrey,overflow:"hidden",position:"relative"}}>
                  <div style={{
                    height:"100%",borderRadius:6,
                    background: d.actual!=null ? grad : `${B.purple}44`,
                    width:`${((d.actual||d.forecast)/50)*100}%`,
                    transition:"width 1s ease",
                    position:"relative",
                  }}>
                    {d.actual==null && <div style={{position:"absolute",inset:0,backgroundImage:`repeating-linear-gradient(45deg,transparent,transparent 3px,rgba(255,255,255,0.15) 3px,rgba(255,255,255,0.15) 6px)`}}/>}
                  </div>
                </div>
                <div style={{width:48,fontSize:12,fontWeight:700,color:B.dark,textAlign:"right"}}>
                  ₹{d.actual||d.forecast}L
                </div>
                {d.actual==null && <span style={{fontSize:9,color:B.purple,fontWeight:700,background:"#F5F3FF",padding:"1px 6px",borderRadius:100}}>AI</span>}
              </div>
            ))}
          </div>

          <div style={{marginTop:16,padding:"10px 12px",borderRadius:9,background:"#F5F3FF",border:`1px solid ${B.purple}22`,fontSize:11,color:B.mid,lineHeight:1.6}}>
            <strong style={{color:B.purple}}>AI Insight:</strong> Cash flow trending +27% over next quarter. Consider pre-paying vendor contracts for discounts.
          </div>
        </Card>
      </div>

      {/* Board pack + Action items */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:14}}>January 2026 Board Pack</div>
          <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
            {[
              { item:"Executive Summary",        done:true  },
              { item:"P&L vs Budget",            done:true  },
              { item:"Cash Flow Statement",      done:true  },
              { item:"KPI Dashboard",            done:true  },
              { item:"90-Day Forecast",          done:true  },
              { item:"Key Risks & Mitigants",    done:false },
            ].map((x,i) => (
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,fontSize:12,color:x.done?B.dark:B.grey}}>
                <div style={{width:18,height:18,borderRadius:5,background:x.done?"#F0FDF4":B.xlgrey,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {x.done && <span style={{fontSize:9,color:B.green,fontWeight:800}}>✓</span>}
                </div>
                {x.item}
              </div>
            ))}
          </div>
          <button style={{width:"100%",padding:"9px",borderRadius:10,border:"none",background:grad,color:B.white,fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>
            Download Board Pack
          </button>
        </Card>

        <Card style={{padding:20}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:4}}>Action Items</div>
          <div style={{fontSize:11,color:B.grey,marginBottom:14}}>From Garima · February review</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {[
              { text:"Review vendor payment terms — potential 8% saving on early payment", priority:"High",   color:B.red    },
              { text:"Update revenue projections for Q2 based on new contract pipeline",   priority:"Medium", color:B.gold   },
              { text:"Prepare ESOP valuation for next grant cycle",                        priority:"Medium", color:B.gold   },
              { text:"Share audited FY25 financials when available",                       priority:"Low",    color:B.green  },
            ].map((a,i) => (
              <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"9px 10px",borderRadius:9,background:B.bg}}>
                <span style={{fontSize:9,fontWeight:700,color:a.color,background:`${a.color}18`,padding:"2px 7px",borderRadius:100,flexShrink:0,marginTop:1,letterSpacing:"0.04em"}}>{a.priority}</span>
                <span style={{fontSize:12,color:B.mid,lineHeight:1.5}}>{a.text}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── INVOICES ──────────────────────────────────────────────────────────────────
function Invoices() {
  const [paying, setPaying] = useState(null);
  const [paid, setPaid] = useState([]);

  const total = INVOICES.filter(i=>i.status==="Pending"&&!paid.includes(i.id)).reduce((s,i)=>s+parseInt(i.amount.replace(/[^\d]/g,"")),0);

  const handlePay = (inv) => {
    setPaying(inv.id);
    setTimeout(() => {
      setPaid(p=>[...p,inv.id]);
      setPaying(null);
    }, 1800);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div>
        <div style={{fontSize:20,fontWeight:700,color:B.dark}}>Invoices & Payments</div>
        <div style={{fontSize:13,color:B.grey,marginTop:3}}>Secure payments via Razorpay</div>
      </div>

      {/* Summary */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:14}}>
        {[
          { label:"Total Paid",    value:`₹${INVOICES.filter(i=>i.status==="Paid").reduce((s,i)=>s+parseInt(i.amount.replace(/[^\d]/g,"")),0).toLocaleString("en-IN")}`, color:B.green },
          { label:"Pending",       value:`₹${total.toLocaleString("en-IN")}`, color:B.gold  },
          { label:"Total Invoices",value:INVOICES.length,                     color:B.blue  },
        ].map((s,i) => (
          <Card key={i} style={{padding:18}}>
            <div style={{fontSize:11,color:B.grey,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:10}}>{s.label}</div>
            <div style={{fontSize:24,fontWeight:700,color:s.color}}>{s.value}</div>
          </Card>
        ))}
      </div>

      {/* Invoice list */}
      <Card style={{padding:0,overflow:"hidden"}}>
        <div style={{padding:"14px 20px",borderBottom:`1px solid ${B.lgrey}`}}>
          <div style={{fontSize:13,fontWeight:700,color:B.dark}}>All Invoices</div>
        </div>
        {INVOICES.map((inv,i) => {
          const isPaid = inv.status==="Paid" || paid.includes(inv.id);
          const isLoading = paying===inv.id;
          return (
            <div key={inv.id} style={{
              padding:"16px 20px",
              borderBottom: i<INVOICES.length-1?`1px solid ${B.lgrey}`:"none",
              display:"flex",alignItems:"center",justifyContent:"space-between",
              transition:"background 0.18s",
            }} onMouseEnter={e=>e.currentTarget.style.background=B.bg}
               onMouseLeave={e=>e.currentTarget.style.background=B.white}>
              <div style={{display:"flex",alignItems:"center",gap:16}}>
                <div style={{
                  width:42,height:42,borderRadius:11,
                  background: isPaid?"#F0FDF4":"#FFFBEB",
                  display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
                }}>
                  <Icon name="invoice" size={18} color={isPaid?B.green:B.gold}/>
                </div>
                <div>
                  <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:2}}>{inv.desc}</div>
                  <div style={{fontSize:11,color:B.grey}}>{inv.id} · Issued {inv.date} · Due {inv.due}</div>
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:14}}>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:15,fontWeight:700,color:B.dark}}>{inv.amount}</div>
                </div>
                {isPaid ? (
                  <div style={{display:"flex",alignItems:"center",gap:6,padding:"6px 14px",borderRadius:100,background:"#F0FDF4",color:B.green,fontSize:12,fontWeight:700}}>
                    <Icon name="check" size={13} color={B.green}/> Paid
                  </div>
                ) : (
                  <button onClick={()=>handlePay(inv)} disabled={isLoading} style={{
                    padding:"7px 18px",borderRadius:10,border:"none",
                    background: isLoading?"#E2E8F0":grad,
                    color: isLoading?B.grey:B.white,
                    fontWeight:700,fontSize:12,cursor:isLoading?"default":"pointer",
                    boxShadow: isLoading?"none":`0 3px 10px ${B.purple}33`,
                    fontFamily:"inherit",
                  }}>
                    {isLoading ? "Processing…" : "Pay Now"}
                  </button>
                )}
                <button style={{
                  display:"flex",alignItems:"center",gap:5,padding:"7px 12px",
                  borderRadius:9,border:`1.5px solid ${B.lgrey}`,background:B.white,
                  color:B.grey,fontSize:12,cursor:"pointer",fontFamily:"inherit",
                }}>
                  <Icon name="download" size={12} color={B.grey}/>
                </button>
              </div>
            </div>
          );
        })}
      </Card>

      {/* Payment methods */}
      <Card style={{padding:20}}>
        <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:14}}>Payment Methods Accepted</div>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {["UPI / GPay / PhonePe","Net Banking","Debit / Credit Card","NEFT / RTGS","International Wire"].map(m => (
            <div key={m} style={{padding:"7px 14px",borderRadius:9,background:B.bg,border:`1px solid ${B.lgrey}`,fontSize:12,fontWeight:600,color:B.mid}}>
              {m}
            </div>
          ))}
        </div>
        <div style={{marginTop:14,fontSize:12,color:B.grey,lineHeight:1.6}}>
          All payments are processed securely. For NEFT/RTGS bank details or international wire instructions, WhatsApp Garima directly.
        </div>
      </Card>
    </div>
  );
}

// ── PROFILE ────────────────────────────────────────────────────────────────────
function Profile() {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <Card style={{padding:24}}>
        <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:24}}>
          <div style={{width:72,height:72,borderRadius:"50%",background:grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,fontWeight:700,color:B.white,flexShrink:0}}>
            {CLIENT.avatar}
          </div>
          <div>
            <div style={{fontSize:20,fontWeight:700,color:B.dark}}>{CLIENT.name}</div>
            <div style={{fontSize:14,color:B.grey,marginTop:2}}>{CLIENT.company}</div>
            <div style={{fontSize:12,color:B.blue,marginTop:4}}>{CLIENT.email}</div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
          {[["Active Since","January 2026"],["Plan",CLIENT.plan],["Engagements","3"],["Documents","6"]].map(([k,v]) => (
            <div key={k} style={{padding:"12px 14px",borderRadius:10,background:B.bg,border:`1px solid ${B.lgrey}`}}>
              <div style={{fontSize:11,color:B.grey,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:4}}>{k}</div>
              <div style={{fontSize:14,fontWeight:700,color:B.dark}}>{v}</div>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{padding:20}}>
        <div style={{fontSize:13,fontWeight:700,color:B.dark,marginBottom:14}}>Your Advisor</div>
        <div style={{display:"flex",alignItems:"center",gap:16,padding:16,borderRadius:12,background:B.bg,border:`1px solid ${B.lgrey}`}}>
          <div style={{width:52,height:52,borderRadius:"50%",background:grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:B.white,flexShrink:0}}>GA</div>
          <div style={{flex:1}}>
            <div style={{fontSize:14,fontWeight:700,color:B.dark}}>Garima Agarwal</div>
            <div style={{fontSize:12,color:B.grey,marginTop:1}}>CA · CFA · IBBI Registered Valuer · IBBI/RV/14/2022/15038</div>
          </div>
          <a href="https://wa.me/966503510581" target="_blank" rel="noopener"
            style={{display:"flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:9,background:"#22C55E",color:B.white,fontWeight:700,fontSize:12,textDecoration:"none"}}>
            <Icon name="wa" size={13} color="white"/> Chat
          </a>
        </div>
      </Card>
    </div>
  );
}

// ── SHELL / LAYOUT ─────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id:"overview", label:"Overview",  icon:"home"    },
  { id:"inquiry",  label:"New Request",icon:"plus"   },
  { id:"reports",  label:"Reports",   icon:"file"    },
  { id:"cfo",      label:"CFO Dashboard",icon:"chart"},
  { id:"invoices", label:"Invoices",  icon:"invoice" },
];

function AppShell({ onLogout }) {
  const [tab, setTab] = useState("overview");
  const [notif, setNotif] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const pages = { overview:<Overview setTab={setTab}/>, inquiry:<Inquiry/>, reports:<Reports/>, cfo:<CFODashboard/>, invoices:<Invoices/>, profile:<Profile/> };

  const Sidebar = () => (
    <div style={{
      width: mobile?260:240, flexShrink:0,
      background:B.dark, height:"100vh", position:"fixed", left:0, top:0,
      display:"flex", flexDirection:"column",
      zIndex: mobile?200:10,
      transform: mobile&&!menuOpen?"translateX(-100%)":"translateX(0)",
      transition:"transform 0.28s ease",
    }}>
      {/* Logo */}
      <div style={{padding:"24px 20px 20px",borderBottom:"1px solid #1E293B"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <div style={{width:36,height:36,borderRadius:10,background:grad,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Icon name="shield" size={18} color="white"/>
          </div>
          <div>
            <div style={{fontFamily:"'Fraunces',serif",fontStyle:"italic",fontSize:14,color:B.white,fontWeight:400,lineHeight:1}}>Garima Agarwal</div>
            <div style={{fontSize:10,color:"#475569",marginTop:2}}>Client Portal</div>
          </div>
        </div>
      </div>

      {/* Client */}
      <div style={{padding:"14px 20px",borderBottom:"1px solid #1E293B"}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:32,height:32,borderRadius:"50%",background:grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:B.white,flexShrink:0}}>
            {CLIENT.avatar}
          </div>
          <div style={{overflow:"hidden"}}>
            <div style={{fontSize:12,fontWeight:700,color:B.white,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{CLIENT.name}</div>
            <div style={{fontSize:10,color:"#475569",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{CLIENT.company}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{flex:1,padding:"12px 10px",overflowY:"auto"}}>
        {NAV_ITEMS.map(n => {
          const active = tab===n.id;
          return (
            <button key={n.id} onClick={()=>{setTab(n.id);setMenuOpen(false);}} style={{
              width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 12px",
              borderRadius:10,border:"none",background:active?"rgba(37,99,235,0.15)":"transparent",
              color:active?B.white:"#64748B",fontWeight:active?700:500,fontSize:13,
              cursor:"pointer",marginBottom:2,fontFamily:"inherit",textAlign:"left",
              transition:"all 0.18s",
            }} onMouseEnter={e=>!active&&(e.currentTarget.style.background="rgba(255,255,255,0.05)")}
               onMouseLeave={e=>!active&&(e.currentTarget.style.background="transparent")}>
              <div style={{
                width:28,height:28,borderRadius:8,
                background:active?grad:"transparent",
                display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,
              }}>
                <Icon name={n.icon} size={14} color={active?B.white:"#64748B"}/>
              </div>
              {n.label}
              {n.id==="invoices" && <span style={{marginLeft:"auto",background:B.gold,color:B.white,fontSize:10,fontWeight:700,borderRadius:100,padding:"1px 7px"}}>2</span>}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{padding:"10px 10px 20px",borderTop:"1px solid #1E293B"}}>
        <button onClick={()=>setTab("profile")} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,border:"none",background:"transparent",color:"#64748B",fontSize:13,cursor:"pointer",fontFamily:"inherit",marginBottom:4}}
          onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}
          onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
          <Icon name="user" size={15} color="#64748B"/> Profile
        </button>
        <button onClick={onLogout} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,border:"none",background:"transparent",color:"#64748B",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}
          onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.05)"}
          onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
          <Icon name="logout" size={15} color="#64748B"/> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div style={{display:"flex",minHeight:"100vh",background:B.bg,fontFamily:"'DM Sans','Inter',sans-serif"}}>
      <Sidebar/>
      {mobile && menuOpen && <div onClick={()=>setMenuOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:199}}/>}

      {/* Main */}
      <div style={{marginLeft:mobile?0:240,flex:1,minWidth:0}}>
        {/* Topbar */}
        <div style={{
          position:"sticky",top:0,zIndex:10,
          background:"rgba(248,250,255,0.95)",backdropFilter:"blur(16px)",
          borderBottom:`1px solid ${B.lgrey}`,
          padding:"0 24px",height:56,
          display:"flex",alignItems:"center",justifyContent:"space-between",
        }}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            {mobile && (
              <button onClick={()=>setMenuOpen(true)} style={{background:"none",border:"none",cursor:"pointer",padding:4,display:"flex",flexDirection:"column",gap:4}}>
                {[0,1,2].map(i=><div key={i} style={{width:20,height:2,background:B.dark,borderRadius:2}}/>)}
              </button>
            )}
            <div style={{fontSize:14,fontWeight:700,color:B.dark}}>
              {NAV_ITEMS.find(n=>n.id===tab)?.label || "Profile"}
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setNotif(false)} style={{
              position:"relative",width:36,height:36,borderRadius:10,
              border:`1.5px solid ${B.lgrey}`,background:B.white,cursor:"pointer",
              display:"flex",alignItems:"center",justifyContent:"center",
            }}>
              <Icon name="bell" size={16} color={B.grey}/>
              {notif && <span style={{position:"absolute",top:6,right:6,width:7,height:7,borderRadius:"50%",background:B.red,border:`2px solid ${B.bg}`}}/>}
            </button>
            <div style={{width:32,height:32,borderRadius:"50%",background:grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:B.white,cursor:"pointer"}}
              onClick={()=>setTab("profile")}>
              {CLIENT.avatar}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{padding:24, maxWidth:1100, margin:"0 auto"}}>
          {pages[tab] || pages.overview}
        </div>
      </div>
    </div>
  );
}

// ── ROOT ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return loggedIn
    ? <AppShell onLogout={()=>setLoggedIn(false)}/>
    : <LoginScreen onLogin={()=>setLoggedIn(true)}/>;
}
