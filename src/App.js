import { useState, useEffect, useRef } from "react";

const C = {
  cream: "#FAF6F0",
  blush: "#F2D4C8",
  rose: "#C8687A",
  mauve: "#9B5F6B",
  plum: "#3D1F2E",
  deepPlum: "#20101A",
  gold: "#C9965A",
  lightGold: "#E8C98A",
  warmWhite: "#FFFBF7",
  text: "#2A1018",
  muted: "#8A6A72",
};

const services = [
  { name: "Bridal Glam", duration: "3 hrs", price: "₹8,000", desc: "Complete bridal transformation with airbrush HD finish", icon: "👰", popular: true },
  { name: "Party Makeup", duration: "1.5 hrs", price: "₹3,500", desc: "Bold & beautiful for your special night out", icon: "✨", popular: false },
  { name: "Editorial Look", duration: "2 hrs", price: "₹5,000", desc: "High-fashion avant-garde looks for shoots", icon: "📸", popular: false },
  { name: "Natural Glow", duration: "1 hr", price: "₹2,000", desc: "Soft dewy effortless — let your skin breathe", icon: "🌿", popular: false },
  { name: "Engagement Look", duration: "2 hrs", price: "₹5,500", desc: "Picture-perfect camera-ready for your moments", icon: "💍", popular: false },
  { name: "Mehendi Makeup", duration: "1.5 hrs", price: "₹3,000", desc: "Vibrant festive traditional with modern twist", icon: "🪷", popular: false },
];

const portfolio = [
  { img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&h=600&fit=crop&crop=face", label: "Bridal Glam", cat: "Bridal" },
  { img: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?w=500&h=600&fit=crop&crop=face", label: "Editorial", cat: "Editorial" },
  { img: "https://images.unsplash.com/photo-1512207736890-6ffed8a84e8d?w=500&h=600&fit=crop&crop=face", label: "Party Glam", cat: "Party" },
  { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=600&fit=crop&crop=face", label: "Natural Glow", cat: "Natural" },
  { img: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=500&h=600&fit=crop&crop=face", label: "Engagement", cat: "Bridal" },
  { img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=500&h=600&fit=crop&crop=face", label: "Festive Look", cat: "Party" },
];

const reviews = [
  { name: "Ananya Sharma", rating: 5, look: "Bridal Glam", text: "Priya made me feel like an absolute queen on my wedding day. Everyone couldn't stop complimenting!", avatar: "AS", date: "March 2025" },
  { name: "Riya Kapoor", rating: 5, look: "Editorial", text: "My portfolio shoot turned out stunning. Priya understands light, camera angles, and skin like no one else.", avatar: "RK", date: "April 2025" },
  { name: "Meera Joshi", rating: 5, look: "Party Makeup", text: "I've never felt more confident. The look lasted the entire night without a single touch-up!", avatar: "MJ", date: "May 2025" },
  { name: "Pooja Nair", rating: 5, look: "Natural Glow", text: "Asked for no-makeup makeup and got absolute perfection. My skin looked like glass!", avatar: "PN", date: "May 2025" },
];

const navItems = ["Home", "Services", "Portfolio", "About", "Booking", "Reviews"];
const timeSlots = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];
const cats = ["All", "Bridal", "Editorial", "Party", "Natural"];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimSection({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(50px)", transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`, ...style }}>
      {children}
    </div>
  );
}

export default function MakeupArtist() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingStep, setBookingStep] = useState(1);
  const [bookingForm, setBookingForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [bookingDone, setBookingDone] = useState(false);
  const [feedback, setFeedback] = useState({ name: "", look: "", rating: 5, text: "" });
  const [feedbackDone, setFeedbackDone] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveReview(p => (p + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
    setMenuOpen(false);
  };

  const filtered = activeFilter === "All" ? portfolio : portfolio.filter(p => p.cat === activeFilter);
  const navSolid = scrollY > 80;

  const parallaxX = (mousePos.x / window.innerWidth - 0.5) * 20;
  const parallaxY = (mousePos.y / window.innerHeight - 0.5) * 20;

  return (
    <div style={{ background: C.warmWhite, color: C.text, fontFamily: "'Playfair Display', Georgia, serif", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;0,900;1,400;1,700&family=Outfit:wght@200;300;400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${C.cream}; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(${C.rose}, ${C.gold}); border-radius: 4px; }

        @keyframes fadeUp { from { opacity:0; transform:translateY(40px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes float { 0%,100% { transform:translateY(0) rotate(0deg); } 50% { transform:translateY(-14px) rotate(2deg); } }
        @keyframes floatR { 0%,100% { transform:translateY(0) rotate(0deg); } 50% { transform:translateY(-10px) rotate(-2deg); } }
        @keyframes shimmer { 0% { background-position:200% center; } 100% { background-position:-200% center; } }
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes pulse { 0%,100% { transform:scale(1); opacity:0.6; } 50% { transform:scale(1.15); opacity:1; } }
        @keyframes slideUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes marquee { from { transform:translateX(0); } to { transform:translateX(-50%); } }
        @keyframes ripple3d { 0% { transform:scale(0.95) perspective(400px) rotateX(5deg); opacity:0.5; } 50% { transform:scale(1.05) perspective(400px) rotateX(-3deg); opacity:1; } 100% { transform:scale(0.95) perspective(400px) rotateX(5deg); opacity:0.5; } }

        .nav-link { background:none; border:none; font-family:'Outfit',sans-serif; font-size:13px; font-weight:600; letter-spacing:2.5px; text-transform:uppercase; color:${C.plum}; cursor:pointer; padding:8px 0; transition:all 0.3s; position:relative; }
        .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:2px; background:linear-gradient(90deg,${C.rose},${C.gold}); transition:width 0.3s; }
        .nav-link:hover::after, .nav-link.active::after { width:100%; }
        .nav-link:hover, .nav-link.active { color:${C.rose}; }

        .btn-primary { background:linear-gradient(135deg,${C.plum},${C.mauve}); color:${C.cream}; border:none; padding:17px 46px; font-family:'Outfit',sans-serif; font-size:13px; font-weight:700; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.4s; position:relative; overflow:hidden; }
        .btn-primary::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,${C.rose},${C.mauve}); opacity:0; transition:opacity 0.4s; }
        .btn-primary:hover::before { opacity:1; }
        .btn-primary:hover { transform:translateY(-3px); box-shadow:0 16px 40px rgba(61,31,46,0.35); }
        .btn-primary span { position:relative; z-index:1; }

        .btn-outline { background:transparent; color:${C.plum}; border:2px solid ${C.rose}; padding:15px 42px; font-family:'Outfit',sans-serif; font-size:13px; font-weight:700; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.4s; }
        .btn-outline:hover { background:${C.rose}; color:white; transform:translateY(-3px); box-shadow:0 12px 32px rgba(200,104,122,0.3); }

        .btn-gold { background:linear-gradient(135deg,${C.gold},${C.lightGold},${C.gold}); background-size:200%; color:${C.plum}; border:none; padding:17px 46px; font-family:'Outfit',sans-serif; font-size:13px; font-weight:700; letter-spacing:3px; text-transform:uppercase; cursor:pointer; transition:all 0.4s; animation:shimmer 3s linear infinite; }
        .btn-gold:hover { transform:translateY(-3px); box-shadow:0 16px 40px rgba(201,150,90,0.5); }

        .section-tag { font-family:'Outfit',sans-serif; font-size:12px; font-weight:700; letter-spacing:5px; text-transform:uppercase; color:${C.rose}; margin-bottom:12px; display:block; }
        .section-title { font-size:clamp(40px,5.5vw,72px); font-weight:700; line-height:1.05; color:${C.plum}; }
        .gold-line { display:block; width:60px; height:3px; background:linear-gradient(90deg,${C.rose},${C.gold}); margin:18px 0 32px; border-radius:2px; }

        .service-card { background:white; border:1px solid rgba(200,104,122,0.15); padding:36px 28px; transition:all 0.5s; cursor:pointer; position:relative; overflow:hidden; transform-style:preserve-3d; }
        .service-card::before { content:''; position:absolute; inset:0; background:linear-gradient(135deg,${C.plum},${C.deepPlum}); opacity:0; transition:opacity 0.5s; }
        .service-card:hover { transform:translateY(-12px) rotateX(5deg) rotateY(-3deg); box-shadow:0 30px 60px rgba(61,31,46,0.25), 0 0 0 1px ${C.rose}; }
        .service-card:hover::before { opacity:1; }
        .service-card .inner { position:relative; z-index:1; }

        .portfolio-item { position:relative; overflow:hidden; cursor:pointer; }
        .portfolio-item img { width:100%; height:100%; object-fit:cover; transition:transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94); }
        .portfolio-item:hover img { transform:scale(1.12); }
        .portfolio-item .overlay { position:absolute; inset:0; background:linear-gradient(transparent 40%, rgba(32,16,26,0.9)); opacity:0; transition:opacity 0.4s; display:flex; align-items:flex-end; padding:24px; }
        .portfolio-item:hover .overlay { opacity:1; }

        .input { width:100%; background:${C.cream}; border:1.5px solid rgba(200,104,122,0.25); color:${C.text}; padding:15px 20px; font-family:'Outfit',sans-serif; font-size:15px; font-weight:400; outline:none; transition:all 0.3s; border-radius:0; }
        .input:focus { border-color:${C.rose}; background:white; box-shadow:0 0 0 4px rgba(200,104,122,0.08); }
        .input::placeholder { color:${C.muted}; font-weight:300; }

        .slot-btn { background:white; border:1.5px solid rgba(200,104,122,0.25); color:${C.mauve}; padding:11px 16px; font-family:'Outfit',sans-serif; font-size:13px; font-weight:500; cursor:pointer; transition:all 0.3s; letter-spacing:0.5px; }
        .slot-btn:hover { border-color:${C.rose}; color:${C.plum}; transform:translateY(-2px); }
        .slot-btn.selected { background:linear-gradient(135deg,${C.rose},${C.mauve}); color:white; border-color:${C.rose}; box-shadow:0 6px 20px rgba(200,104,122,0.35); }

        .filter-btn { background:transparent; border:2px solid rgba(200,104,122,0.25); color:${C.mauve}; padding:10px 24px; font-family:'Outfit',sans-serif; font-size:12px; font-weight:600; letter-spacing:2.5px; text-transform:uppercase; cursor:pointer; transition:all 0.3s; border-radius:100px; }
        .filter-btn:hover { border-color:${C.rose}; color:${C.plum}; }
        .filter-btn.active { background:linear-gradient(135deg,${C.plum},${C.rose}); color:white; border-color:transparent; box-shadow:0 8px 24px rgba(61,31,46,0.25); }

        .review-card { background:white; padding:44px; border:1px solid rgba(200,104,122,0.15); border-top:4px solid ${C.rose}; box-shadow:0 20px 60px rgba(61,31,46,0.08); animation:slideUp 0.5s ease; }

        /* MARQUEE */
        .marquee-track { display:flex; gap:0; overflow:hidden; }
        .marquee-inner { display:flex; gap:0; animation:marquee 20s linear infinite; white-space:nowrap; }

        /* RESPONSIVE */
        @media (max-width:900px) {
          .desktop-nav { display:none !important; }
          .mob-btn { display:flex !important; }
          .hero-grid { grid-template-columns:1fr !important; min-height:auto !important; }
          .hero-right { display:none !important; }
          .hero-left { padding:100px 6% 60px !important; }
          .about-grid { grid-template-columns:1fr !important; gap:40px !important; }
          .about-img { height:400px !important; }
          .booking-grid { grid-template-columns:1fr !important; gap:40px !important; }
          .services-grid { grid-template-columns:1fr 1fr !important; }
          .portfolio-grid { grid-template-columns:1fr 1fr !important; }
          .footer-grid { grid-template-columns:1fr 1fr !important; gap:32px !important; }
          .footer-brand { grid-column:1 / -1; }
          .footer-bottom { flex-direction:column !important; text-align:center !important; gap:16px !important; }
          .stats-row { gap:24px !important; }
          .hero-title { font-size:clamp(48px,10vw,72px) !important; }
        }
        @media (max-width:600px) {
          .services-grid { grid-template-columns:1fr !important; }
          .portfolio-grid { grid-template-columns:1fr !important; }
          .footer-grid { grid-template-columns:1fr !important; }
          .slot-grid { grid-template-columns:1fr 1fr !important; }
          .section-title { font-size:36px !important; }
          .booking-steps { flex-direction:column !important; gap:8px !important; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, background: navSolid ? "rgba(255,251,247,0.97)" : "transparent", backdropFilter: navSolid ? "blur(20px)" : "none", borderBottom: navSolid ? `1px solid rgba(200,104,122,0.15)` : "none", transition:"all 0.5s", padding:"0 5%" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", height:80 }}>

          {/* Logo */}
          <div onClick={() => scrollTo("Home")} style={{ cursor:"pointer" }}>
            <div style={{ fontFamily:"'Playfair Display'", fontSize:26, fontWeight:700, fontStyle:"italic", color:C.plum, lineHeight:1, letterSpacing:1 }}>Priya Malhotra</div>
            <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:600, letterSpacing:5, color:C.rose, textTransform:"uppercase", marginTop:2 }}>Makeup Artist · Pune</div>
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display:"flex", gap:36, alignItems:"center" }}>
            {navItems.map(n => (
              <button key={n} className={`nav-link ${activeNav === n ? "active" : ""}`} onClick={() => scrollTo(n)}>{n}</button>
            ))}
            <button className="btn-primary" style={{ padding:"12px 28px", fontSize:12 }} onClick={() => scrollTo("Booking")}>
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile btn */}
          <button className="mob-btn" style={{ display:"none", alignItems:"center", justifyContent:"center", width:44, height:44, background:"none", border:`2px solid rgba(200,104,122,0.3)`, color:C.plum, fontSize:20, cursor:"pointer" }} onClick={() => setMenuOpen(p => !p)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ background:"rgba(255,251,247,0.98)", backdropFilter:"blur(20px)", borderTop:`1px solid rgba(200,104,122,0.15)`, padding:"24px 0 32px" }}>
            {navItems.map((n, i) => (
              <button key={n} className="nav-link" style={{ display:"block", padding:"14px 5%", width:"100%", textAlign:"left", fontSize:16, borderBottom:`1px solid rgba(200,104,122,0.08)`, animation:`fadeUp 0.3s ease ${i * 0.06}s both` }} onClick={() => scrollTo(n)}>{n}</button>
            ))}
            <div style={{ padding:"20px 5% 0" }}>
              <button className="btn-primary" style={{ width:"100%" }} onClick={() => scrollTo("Booking")}><span>Book Now ✨</span></button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="Home" ref={heroRef} className="hero-grid" style={{ minHeight:"100vh", display:"grid", gridTemplateColumns:"1fr 1fr", position:"relative", overflow:"hidden" }}>
        {/* BG blobs */}
        <div style={{ position:"absolute", top:"-10%", right:"-5%", width:500, height:500, borderRadius:"50%", background:`radial-gradient(circle, rgba(200,104,122,0.12), transparent 70%)`, pointerEvents:"none", transform:`translate(${parallaxX * 0.5}px, ${parallaxY * 0.5}px)`, transition:"transform 0.1s" }} />
        <div style={{ position:"absolute", bottom:"5%", left:"-10%", width:400, height:400, borderRadius:"50%", background:`radial-gradient(circle, rgba(201,150,90,0.1), transparent 70%)`, pointerEvents:"none", transform:`translate(${-parallaxX * 0.3}px, ${-parallaxY * 0.3}px)`, transition:"transform 0.1s" }} />

        {/* Left */}
        <div className="hero-left" style={{ display:"flex", flexDirection:"column", justifyContent:"center", padding:"130px 6% 80px", position:"relative", zIndex:1 }}>
          <div style={{ animation:"fadeUp 0.6s ease both" }}>
            <span className="section-tag">✦ Welcome to my world of beauty ✦</span>
          </div>

          <h1 className="hero-title" style={{ fontFamily:"'Playfair Display'", fontSize:"clamp(52px,7vw,88px)", fontWeight:900, lineHeight:1.02, color:C.plum, animation:"fadeUp 0.7s ease 0.15s both" }}>
            Art that<br />
            <em style={{ background:`linear-gradient(135deg,${C.rose},${C.gold})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>blooms</em><br />
            on your skin
          </h1>

          <div style={{ display:"flex", alignItems:"center", gap:16, margin:"28px 0 20px", animation:"fadeUp 0.7s ease 0.25s both" }}>
            <div style={{ height:2, width:50, background:`linear-gradient(90deg,${C.rose},${C.gold})`, borderRadius:2 }} />
            <p style={{ fontFamily:"'Outfit'", color:C.mauve, fontSize:16, fontWeight:400, letterSpacing:0.5 }}>Luxury bridal & editorial makeup · Pune</p>
          </div>

          <p style={{ fontFamily:"'Outfit'", color:C.muted, fontSize:17, lineHeight:1.9, maxWidth:420, marginBottom:44, fontWeight:300, animation:"fadeUp 0.7s ease 0.35s both" }}>
            Every face tells a story. I'm here to make yours <strong style={{ color:C.mauve, fontWeight:600 }}>unforgettable</strong> — with precision, passion, and artistry that lasts.
          </p>

          <div style={{ display:"flex", gap:16, flexWrap:"wrap", animation:"fadeUp 0.7s ease 0.45s both" }}>
            <button className="btn-primary" onClick={() => scrollTo("Booking")}><span>Book a Session ✨</span></button>
            <button className="btn-outline" onClick={() => scrollTo("Portfolio")}>View Portfolio</button>
          </div>

          {/* Stats */}
          <div className="stats-row" style={{ display:"flex", gap:40, marginTop:64, flexWrap:"wrap", animation:"fadeUp 0.7s ease 0.55s both" }}>
            {[["500+","Brides"],["8 Yrs","Experience"],["4.9★","Google Rating"]].map(([v,l]) => (
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'Playfair Display'", fontSize:36, fontWeight:700, fontStyle:"italic", background:`linear-gradient(135deg,${C.plum},${C.rose})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", lineHeight:1 }}>{v}</div>
                <div style={{ fontFamily:"'Outfit'", fontSize:12, fontWeight:600, letterSpacing:3, color:C.muted, textTransform:"uppercase", marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Hero Image */}
        <div className="hero-right" style={{ position:"relative", overflow:"hidden" }}>
          <img src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&h=1100&fit=crop&crop=face" alt="Makeup" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top", transform:`translate(${parallaxX * 0.15}px, ${parallaxY * 0.1}px)`, transition:"transform 0.1s" }} />
          <div style={{ position:"absolute", inset:0, background:`linear-gradient(90deg, ${C.warmWhite}30, transparent 30%, rgba(61,31,46,0.05))` }} />

          {/* Floating cards */}
          <div style={{ position:"absolute", bottom:80, left:-24, background:"white", padding:"18px 24px", boxShadow:"0 24px 60px rgba(61,31,46,0.2)", borderLeft:`4px solid ${C.gold}`, animation:"float 5s ease infinite", borderRadius:2 }}>
            <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:3, color:C.rose, textTransform:"uppercase", marginBottom:5 }}>Next Available</div>
            <div style={{ fontFamily:"'Playfair Display'", fontSize:20, color:C.plum, fontWeight:600 }}>Tomorrow · 10 AM</div>
          </div>

          <div style={{ position:"absolute", top:120, right:24, background:"white", padding:"16px 20px", boxShadow:"0 20px 50px rgba(61,31,46,0.15)", animation:"floatR 4s ease 1s infinite", borderRadius:2, textAlign:"center" }}>
            <div style={{ fontSize:28 }}>🌸</div>
            <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:2, color:C.rose, textTransform:"uppercase", marginTop:4 }}>Trusted by</div>
            <div style={{ fontFamily:"'Playfair Display'", fontSize:22, color:C.plum, fontWeight:700 }}>500+ Brides</div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div style={{ background:C.plum, padding:"16px 0", overflow:"hidden" }}>
        <div className="marquee-track">
          <div className="marquee-inner">
            {[...Array(3)].map((_, k) =>
              ["✦ Bridal Makeup","✦ Editorial Looks","✦ Party Glam","✦ Natural Glow","✦ Engagement Looks","✦ Mehendi Makeup","✦ Celebrity Makeup"].map((t, i) => (
                <span key={`${k}-${i}`} style={{ fontFamily:"'Outfit'", fontSize:13, fontWeight:600, letterSpacing:3, color:C.blush, textTransform:"uppercase", padding:"0 32px" }}>{t}</span>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ── SERVICES ── */}
      <section id="Services" style={{ padding:"110px 5%", background:C.cream }}>
        <AnimSection>
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <span className="section-tag">✦ What I Offer ✦</span>
            <h2 className="section-title">My <em>Services</em></h2>
            <span className="gold-line" style={{ margin:"18px auto" }} />
          </div>
        </AnimSection>

        <div className="services-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
          {services.map((s, i) => (
            <AnimSection key={i} delay={i * 0.08}>
              <div className="service-card" style={{ height:"100%" }} onMouseEnter={() => setHoveredCard(i)} onMouseLeave={() => setHoveredCard(null)}>
                {s.popular && <div style={{ position:"absolute", top:-1, right:24, background:`linear-gradient(135deg,${C.gold},${C.lightGold})`, color:C.plum, fontSize:10, fontWeight:800, letterSpacing:2.5, padding:"6px 18px", fontFamily:"'Outfit'", zIndex:2 }}>★ POPULAR</div>}
                <div className="inner">
                  <div style={{ fontSize:40, marginBottom:18, display:"block", animation:"pulse 3s ease infinite", animationDelay:`${i * 0.3}s` }}>{s.icon}</div>
                  <h3 style={{ fontFamily:"'Playfair Display'", fontSize:22, fontWeight:700, color: hoveredCard === i ? C.blush : C.plum, marginBottom:10, transition:"color 0.5s", lineHeight:1.2 }}>{s.name}</h3>
                  <div style={{ display:"flex", gap:14, marginBottom:14, alignItems:"center" }}>
                    <span style={{ fontFamily:"'Outfit'", fontSize:13, fontWeight:600, color: hoveredCard === i ? `rgba(242,212,200,0.8)` : C.rose, letterSpacing:1 }}>⏱ {s.duration}</span>
                    <span style={{ fontFamily:"'Playfair Display'", fontSize:20, fontStyle:"italic", color: hoveredCard === i ? C.lightGold : C.gold, fontWeight:700 }}>{s.price}</span>
                  </div>
                  <p style={{ fontFamily:"'Outfit'", color: hoveredCard === i ? "rgba(242,212,200,0.7)" : C.muted, fontSize:14, lineHeight:1.75, marginBottom:28, fontWeight:300, transition:"color 0.5s" }}>{s.desc}</p>
                  <button onClick={() => { setSelectedService(s.name); scrollTo("Booking"); }}
                    style={{ background:"transparent", border:`1.5px solid ${hoveredCard === i ? C.blush : C.rose}`, color: hoveredCard === i ? C.blush : C.plum, padding:"11px 26px", fontFamily:"'Outfit'", fontSize:12, fontWeight:700, letterSpacing:2.5, textTransform:"uppercase", cursor:"pointer", transition:"all 0.4s" }}>
                    Book This →
                  </button>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ── PORTFOLIO ── */}
      <section id="Portfolio" style={{ padding:"110px 5%", background:C.warmWhite }}>
        <AnimSection>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <span className="section-tag">✦ My Work ✦</span>
            <h2 className="section-title">The <em>Portfolio</em></h2>
            <span className="gold-line" style={{ margin:"18px auto" }} />
            <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
              {cats.map(c => <button key={c} className={`filter-btn ${activeFilter === c ? "active" : ""}`} onClick={() => setActiveFilter(c)}>{c}</button>)}
            </div>
          </div>
        </AnimSection>

        <div className="portfolio-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {filtered.map((p, i) => (
            <AnimSection key={i} delay={i * 0.07}>
              <div className="portfolio-item" style={{ aspectRatio:"4/5" }}>
                <img src={p.img} alt={p.label} />
                <div className="overlay">
                  <div>
                    <div style={{ fontFamily:"'Playfair Display'", fontSize:20, fontWeight:700, color:"white", fontStyle:"italic" }}>{p.label}</div>
                    <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:600, color:C.blush, letterSpacing:3, textTransform:"uppercase", marginTop:4 }}>{p.cat}</div>
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section style={{ padding:"110px 5%", background:C.plum, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"-20%", right:"-10%", width:600, height:600, borderRadius:"50%", background:`radial-gradient(circle, rgba(200,104,122,0.08), transparent 70%)`, pointerEvents:"none" }} />

        <div className="about-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          <AnimSection>
            <div style={{ position:"relative" }}>
              <img className="about-img" src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=700&fit=crop&crop=face" alt="Artist" style={{ width:"100%", height:560, objectFit:"cover", display:"block" }} />
              <div style={{ position:"absolute", top:-16, left:-16, right:16, bottom:16, border:`1px solid rgba(201,150,90,0.25)`, pointerEvents:"none" }} />
              <div style={{ position:"absolute", bottom:-24, right:-24, background:`linear-gradient(135deg,${C.gold},${C.lightGold})`, padding:"24px 32px", boxShadow:"0 20px 50px rgba(61,31,46,0.3)" }}>
                <div style={{ fontFamily:"'Playfair Display'", fontSize:48, fontWeight:900, color:C.plum, lineHeight:1, fontStyle:"italic" }}>500+</div>
                <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:3, color:C.deepPlum, textTransform:"uppercase", marginTop:4 }}>Happy Brides</div>
              </div>
            </div>
          </AnimSection>

          <AnimSection delay={0.2}>
            <span className="section-tag" style={{ color:C.lightGold }}>✦ About Me ✦</span>
            <h2 style={{ fontFamily:"'Playfair Display'", fontSize:"clamp(36px,4vw,60px)", fontWeight:700, color:C.cream, fontStyle:"italic", lineHeight:1.1 }}>The artist behind<br /><em style={{ color:C.gold }}>the brush</em></h2>
            <div style={{ height:3, width:60, background:`linear-gradient(90deg,${C.gold},${C.lightGold})`, margin:"20px 0 28px", borderRadius:2 }} />
            <p style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.75)", fontSize:16, lineHeight:1.9, fontWeight:300, marginBottom:22 }}>
              Hi, I'm <strong style={{ color:C.blush, fontWeight:700 }}>Priya Malhotra</strong> — a certified makeup artist with 8 years of experience transforming faces into living art. Based in Pune, I specialize in bridal, editorial, and luxury event makeup.
            </p>
            <p style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.6)", fontSize:15, lineHeight:1.9, fontWeight:300, marginBottom:36 }}>
              Trained at Academy of Professional Makeup, Mumbai. Worked with top designers, photographers & celebrities across India. Your face is my canvas.
            </p>
            {[["🎓","Certified from APM Mumbai"],["🏆","Best Bridal MUA — Pune 2024"],["📍","Available Pan-India for Destination Weddings"]].map(([icon,text]) => (
              <div key={text} style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14, padding:"12px 16px", background:"rgba(255,255,255,0.05)", borderLeft:`3px solid ${C.gold}` }}>
                <span style={{ fontSize:20 }}>{icon}</span>
                <span style={{ fontFamily:"'Outfit'", color:C.blush, fontSize:15, fontWeight:400 }}>{text}</span>
              </div>
            ))}
          </AnimSection>
        </div>
      </section>

      {/* ── BOOKING ── */}
      <section id="Booking" style={{ padding:"110px 5%", background:C.cream }}>
        <AnimSection>
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <span className="section-tag">✦ Reserve Your Spot ✦</span>
            <h2 className="section-title">Book a <em>Session</em></h2>
            <span className="gold-line" style={{ margin:"18px auto" }} />
          </div>
        </AnimSection>

        <div className="booking-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:60, maxWidth:1100, margin:"0 auto" }}>
          <AnimSection>
            <h3 style={{ fontFamily:"'Playfair Display'", fontSize:30, fontWeight:700, color:C.plum, marginBottom:8, fontStyle:"italic" }}>How it works</h3>
            <span className="gold-line" />
            {[["01","Choose Service","Pick the look from my service menu"],["02","Pick Date & Time","Select from available slots"],["03","Confirm Details","Fill your info — I confirm in 2 hrs"],["04","Get Gorgeous ✨","Show up, relax, let me work magic"]].map(([step,title,desc]) => (
              <div key={step} style={{ display:"flex", gap:20, marginBottom:28, padding:"18px 20px", background:"white", border:`1px solid rgba(200,104,122,0.12)`, transition:"all 0.3s" }}>
                <div style={{ fontFamily:"'Playfair Display'", fontSize:40, color:C.blush, fontWeight:700, lineHeight:1, flexShrink:0, width:54, fontStyle:"italic" }}>{step}</div>
                <div>
                  <div style={{ fontFamily:"'Outfit'", fontWeight:700, fontSize:16, color:C.plum, marginBottom:5 }}>{title}</div>
                  <div style={{ fontFamily:"'Outfit'", color:C.muted, fontSize:14, fontWeight:300 }}>{desc}</div>
                </div>
              </div>
            ))}
            <div style={{ background:C.plum, padding:"24px 28px", marginTop:8 }}>
              <div style={{ fontFamily:"'Outfit'", fontSize:11, fontWeight:700, letterSpacing:3, color:C.gold, textTransform:"uppercase", marginBottom:8 }}>Studio Location</div>
              <div style={{ fontFamily:"'Playfair Display'", fontSize:20, color:C.cream, fontStyle:"italic" }}>Koregaon Park, Pune 411001</div>
              <div style={{ fontFamily:"'Outfit'", fontSize:13, color:"rgba(250,246,240,0.55)", marginTop:4, fontWeight:300 }}>Home visits available · Extra charges apply</div>
            </div>
          </AnimSection>

          <AnimSection delay={0.15}>
            <div style={{ background:"white", padding:"48px 40px", border:`1px solid rgba(200,104,122,0.15)`, boxShadow:"0 24px 80px rgba(61,31,46,0.08)" }}>

              {bookingDone ? (
                <div style={{ textAlign:"center", padding:"48px 0" }}>
                  <div style={{ fontSize:72, marginBottom:16, animation:"float 3s ease infinite" }}>🌸</div>
                  <h3 style={{ fontFamily:"'Playfair Display'", fontSize:36, color:C.plum, fontStyle:"italic", marginBottom:12 }}>You're booked!</h3>
                  <p style={{ fontFamily:"'Outfit'", color:C.muted, fontSize:15, lineHeight:1.8, marginBottom:32 }}>Thank you <strong style={{ color:C.plum }}>{bookingForm.name}</strong>! I'll confirm within 2 hours. Can't wait to create something beautiful! ✨</p>
                  <button className="btn-primary" onClick={() => { setBookingDone(false); setBookingStep(1); setBookingForm({ name:"",email:"",phone:"",notes:"" }); setSelectedService(""); setSelectedDate(""); setSelectedTime(""); }}><span>Book Another Session</span></button>
                </div>
              ) : (
                <>
                  {/* Steps indicator */}
                  <div style={{ display:"flex", gap:8, marginBottom:36, alignItems:"center" }} className="booking-steps">
                    {[1,2,3].map(s => (
                      <div key={s} style={{ display:"flex", alignItems:"center", gap:8, flex:1 }}>
                        <div style={{ width:32, height:32, borderRadius:"50%", background: bookingStep >= s ? `linear-gradient(135deg,${C.rose},${C.mauve})` : C.cream, border:`2px solid ${bookingStep >= s ? C.rose : "rgba(200,104,122,0.25)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Outfit'", fontWeight:700, fontSize:13, color: bookingStep >= s ? "white" : C.muted, flexShrink:0, transition:"all 0.4s" }}>{s}</div>
                        {s < 3 && <div style={{ flex:1, height:2, background: bookingStep > s ? `linear-gradient(90deg,${C.rose},${C.gold})` : "rgba(200,104,122,0.15)", borderRadius:2, transition:"background 0.4s" }} />}
                      </div>
                    ))}
                  </div>

                  {bookingStep === 1 && (
                    <div style={{ animation:"fadeIn 0.4s ease" }}>
                      <h3 style={{ fontFamily:"'Playfair Display'", fontSize:26, color:C.plum, marginBottom:24, fontStyle:"italic" }}>Choose Your Service</h3>
                      <div style={{ display:"grid", gap:10, marginBottom:28 }}>
                        {services.map(s => (
                          <div key={s.name} onClick={() => setSelectedService(s.name)} style={{ padding:"15px 18px", border:`1.5px solid ${selectedService === s.name ? C.rose : "rgba(200,104,122,0.18)"}`, background: selectedService === s.name ? `linear-gradient(135deg,rgba(200,104,122,0.08),rgba(242,212,200,0.2))` : "transparent", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", transition:"all 0.3s" }}>
                            <div>
                              <span style={{ fontFamily:"'Outfit'", fontSize:15, fontWeight:600, color:C.plum }}>{s.icon} {s.name}</span>
                              <span style={{ fontFamily:"'Outfit'", fontSize:12, color:C.muted, display:"block", marginTop:2 }}>{s.duration}</span>
                            </div>
                            <span style={{ fontFamily:"'Playfair Display'", fontSize:20, fontWeight:700, color:C.gold, fontStyle:"italic" }}>{s.price}</span>
                          </div>
                        ))}
                      </div>
                      <button className="btn-primary" style={{ width:"100%" }} onClick={() => selectedService && setBookingStep(2)}><span>Next Step →</span></button>
                    </div>
                  )}

                  {bookingStep === 2 && (
                    <div style={{ animation:"fadeIn 0.4s ease" }}>
                      <h3 style={{ fontFamily:"'Playfair Display'", fontSize:26, color:C.plum, marginBottom:24, fontStyle:"italic" }}>Pick Date & Time</h3>
                      <div style={{ marginBottom:24 }}>
                        <label style={{ fontFamily:"'Outfit'", fontSize:12, fontWeight:700, letterSpacing:2.5, color:C.muted, textTransform:"uppercase", display:"block", marginBottom:10 }}>Select Date</label>
                        <input type="date" className="input" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} min={new Date().toISOString().split("T")[0]} />
                      </div>
                      <div style={{ marginBottom:32 }}>
                        <label style={{ fontFamily:"'Outfit'", fontSize:12, fontWeight:700, letterSpacing:2.5, color:C.muted, textTransform:"uppercase", display:"block", marginBottom:12 }}>Available Time Slots</label>
                        <div className="slot-grid" style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
                          {timeSlots.map(t => (
                            <button key={t} className={`slot-btn ${selectedTime === t ? "selected" : ""}`} onClick={() => setSelectedTime(t)}>{t}</button>
                          ))}
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:12 }}>
                        <button className="btn-outline" style={{ flex:1, padding:"14px" }} onClick={() => setBookingStep(1)}>← Back</button>
                        <button className="btn-primary" style={{ flex:2 }} onClick={() => selectedDate && selectedTime && setBookingStep(3)}><span>Next Step →</span></button>
                      </div>
                    </div>
                  )}

                  {bookingStep === 3 && (
                    <div style={{ animation:"fadeIn 0.4s ease" }}>
                      <h3 style={{ fontFamily:"'Playfair Display'", fontSize:26, color:C.plum, marginBottom:10, fontStyle:"italic" }}>Your Details</h3>
                      <div style={{ background:C.cream, padding:"14px 18px", marginBottom:24, borderLeft:`4px solid ${C.rose}` }}>
                        <div style={{ fontFamily:"'Outfit'", fontSize:13, color:C.muted }}><strong style={{ color:C.plum, fontWeight:700 }}>{selectedService}</strong> · {selectedDate} · {selectedTime}</div>
                      </div>
                      <div style={{ display:"grid", gap:14, marginBottom:24 }}>
                        <input className="input" placeholder="Full Name *" value={bookingForm.name} onChange={e => setBookingForm(p => ({ ...p, name:e.target.value }))} />
                        <input className="input" type="email" placeholder="Email Address *" value={bookingForm.email} onChange={e => setBookingForm(p => ({ ...p, email:e.target.value }))} />
                        <input className="input" placeholder="Phone Number *" value={bookingForm.phone} onChange={e => setBookingForm(p => ({ ...p, phone:e.target.value }))} />
                        <textarea className="input" placeholder="Special requests or notes..." value={bookingForm.notes} onChange={e => setBookingForm(p => ({ ...p, notes:e.target.value }))} rows={3} style={{ resize:"none" }} />
                      </div>
                      <div style={{ display:"flex", gap:12 }}>
                        <button className="btn-outline" style={{ flex:1, padding:"14px" }} onClick={() => setBookingStep(2)}>← Back</button>
                        <button className="btn-gold" style={{ flex:2 }} onClick={() => bookingForm.name && bookingForm.email && bookingForm.phone && setBookingDone(true)}>Confirm Booking 🌸</button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="Reviews" style={{ padding:"110px 5%", background:C.warmWhite }}>
        <AnimSection>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <span className="section-tag">✦ Kind Words ✦</span>
            <h2 className="section-title">Client <em>Reviews</em></h2>
            <span className="gold-line" style={{ margin:"18px auto" }} />
          </div>
        </AnimSection>

        <div style={{ maxWidth:760, margin:"0 auto 64px" }}>
          {reviews.map((r,i) => (
            <div key={i} style={{ display: i === activeReview ? "block" : "none" }}>
              <div className="review-card">
                <div style={{ marginBottom:18 }}>
                  {"★".repeat(r.rating).split("").map((s,j) => <span key={j} style={{ color:C.gold, fontSize:20 }}>{s}</span>)}
                </div>
                <p style={{ fontFamily:"'Playfair Display'", fontSize:22, color:C.text, lineHeight:1.8, fontStyle:"italic", marginBottom:32 }}>"{r.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:18 }}>
                  <div style={{ width:56, height:56, background:`linear-gradient(135deg,${C.blush},${C.rose})`, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Outfit'", fontWeight:800, fontSize:16, color:"white", flexShrink:0 }}>{r.avatar}</div>
                  <div>
                    <div style={{ fontFamily:"'Outfit'", fontWeight:700, fontSize:17, color:C.plum }}>{r.name}</div>
                    <div style={{ fontFamily:"'Outfit'", fontSize:13, color:C.muted, fontWeight:300 }}>{r.look} · {r.date}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:24 }}>
            {reviews.map((_,i) => (
              <button key={i} onClick={() => setActiveReview(i)} style={{ width: i === activeReview ? 32 : 10, height:10, background: i === activeReview ? C.rose : C.blush, border:"none", cursor:"pointer", borderRadius:5, transition:"all 0.3s" }} />
            ))}
          </div>
        </div>

        {/* Feedback Form */}
        <AnimSection>
          <div style={{ maxWidth:660, margin:"0 auto", background:C.plum, padding:"56px 48px", boxShadow:"0 32px 80px rgba(61,31,46,0.2)" }}>
            {feedbackDone ? (
              <div style={{ textAlign:"center", padding:"20px 0" }}>
                <div style={{ fontSize:60, marginBottom:16 }}>🌹</div>
                <h3 style={{ fontFamily:"'Playfair Display'", fontSize:34, color:C.cream, fontStyle:"italic", marginBottom:10 }}>Thank you!</h3>
                <p style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.6)", fontSize:16 }}>Your feedback means the world to me 💕</p>
              </div>
            ) : (
              <>
                <span className="section-tag" style={{ color:C.lightGold, textAlign:"center", display:"block" }}>✦ Share Your Experience ✦</span>
                <h3 style={{ fontFamily:"'Playfair Display'", fontSize:32, color:C.cream, fontStyle:"italic", marginBottom:8, textAlign:"center" }}>Leave a Review</h3>
                <p style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.45)", fontSize:14, textAlign:"center", marginBottom:36, fontWeight:300, letterSpacing:0.5 }}>Your kind words inspire me every single day</p>
                <div style={{ display:"grid", gap:16 }}>
                  <input className="input" placeholder="Your Name" value={feedback.name} onChange={e => setFeedback(p => ({ ...p, name:e.target.value }))} style={{ background:"rgba(250,246,240,0.07)", borderColor:"rgba(242,212,200,0.2)", color:C.cream }} />
                  <select className="input" value={feedback.look} onChange={e => setFeedback(p => ({ ...p, look:e.target.value }))} style={{ background:"rgba(250,246,240,0.07)", borderColor:"rgba(242,212,200,0.2)", color: feedback.look ? C.cream : C.muted }}>
                    <option value="" style={{ background:C.plum }}>Which service did you get?</option>
                    {services.map(s => <option key={s.name} value={s.name} style={{ background:C.plum }}>{s.name}</option>)}
                  </select>
                  <div>
                    <label style={{ fontFamily:"'Outfit'", fontSize:12, fontWeight:700, color:"rgba(250,246,240,0.45)", letterSpacing:3, textTransform:"uppercase", display:"block", marginBottom:12 }}>Your Rating</label>
                    <div style={{ display:"flex", gap:6 }}>
                      {[1,2,3,4,5].map(n => (
                        <button key={n} onClick={() => setFeedback(p => ({ ...p, rating:n }))} style={{ background:"none", border:"none", fontSize:32, cursor:"pointer", color: feedback.rating >= n ? C.gold : "rgba(201,150,90,0.25)", transition:"all 0.2s", transform: feedback.rating >= n ? "scale(1.1)" : "scale(1)" }}>★</button>
                      ))}
                    </div>
                  </div>
                  <textarea className="input" placeholder="Tell me about your experience..." value={feedback.text} onChange={e => setFeedback(p => ({ ...p, text:e.target.value }))} rows={4} style={{ resize:"none", background:"rgba(250,246,240,0.07)", borderColor:"rgba(242,212,200,0.2)", color:C.cream }} />
                  <button className="btn-gold" onClick={() => feedback.name && feedback.text && setFeedbackDone(true)}>Submit Feedback 💌</button>
                </div>
              </>
            )}
          </div>
        </AnimSection>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background:C.deepPlum, borderTop:`1px solid rgba(201,150,90,0.12)`, padding:"72px 5% 36px" }}>
        <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:48, marginBottom:56 }}>
          <div className="footer-brand">
            <div style={{ fontFamily:"'Playfair Display'", fontSize:32, color:C.cream, fontStyle:"italic", fontWeight:700, marginBottom:6 }}>Priya Malhotra</div>
            <div style={{ fontFamily:"'Outfit'", fontSize:10, fontWeight:700, letterSpacing:5, color:C.rose, textTransform:"uppercase", marginBottom:18 }}>Makeup Artist · Pune</div>
            <p style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.35)", fontSize:14, lineHeight:1.9, maxWidth:300, fontWeight:300, marginBottom:24 }}>Transforming faces into art, one brushstroke at a time. Available pan-India for destination events.</p>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              {["📸 Instagram","▶️ YouTube","📱 WhatsApp","💌 Email"].map((s,i) => (
                <div key={i} style={{ border:`1px solid rgba(201,150,90,0.2)`, padding:"8px 16px", fontFamily:"'Outfit'", fontSize:12, fontWeight:500, color:"rgba(250,246,240,0.45)", cursor:"pointer", transition:"all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=C.gold; e.currentTarget.style.color=C.gold; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="rgba(201,150,90,0.2)"; e.currentTarget.style.color="rgba(250,246,240,0.45)"; }}>{s}</div>
              ))}
            </div>
          </div>

          {[
            { title:"Quick Links", links:["Home","Services","Portfolio","About","Booking","Reviews"] },
            { title:"Contact", links:["Koregaon Park, Pune 411001","+91 98765 43210","priya@makeupbyme.in","Mon–Sun: 9am–7pm","Home visits available"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily:"'Outfit'", fontSize:12, fontWeight:700, letterSpacing:4, color:C.gold, textTransform:"uppercase", marginBottom:22 }}>{col.title}</div>
              {col.links.map(link => (
                <div key={link} style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.35)", fontSize:14, marginBottom:12, cursor:"pointer", transition:"color 0.3s", fontWeight:300, lineHeight:1.4 }}
                  onMouseEnter={e => e.target.style.color=C.blush} onMouseLeave={e => e.target.style.color="rgba(250,246,240,0.35)"}>{link}</div>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-bottom" style={{ borderTop:`1px solid rgba(201,150,90,0.08)`, paddingTop:28, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:20 }}>
          <div style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.25)", fontSize:13 }}>© 2025 Priya Malhotra. All rights reserved.</div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.25)", fontSize:10, fontWeight:600, letterSpacing:3, textTransform:"uppercase" }}>Designed & Developed by</div>
            <div style={{ fontFamily:"'Playfair Display'", fontSize:22, fontStyle:"italic", fontWeight:700, color:C.gold }}>Takshak Ghagi</div>
            <div style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.25)", fontSize:10, fontWeight:600, letterSpacing:3, textTransform:"uppercase" }}>TG Tech Solution</div>
          </div>
          <div style={{ fontFamily:"'Outfit'", color:"rgba(250,246,240,0.25)", fontSize:13 }}>Made with 💕 in Pune</div>
        </div>
      </footer>
    </div>
  );
}