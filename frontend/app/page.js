import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ fontFamily: "'DM Sans', sans-serif", background: "#fff", color: "#1A1A1A", overflowX: "hidden" }}>

      {/* ── HERO ── */}
      <section style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px",
        alignItems: "center", padding: "72px 48px 64px",
        background: "linear-gradient(135deg,#FDF9F5 0%,#fff 60%)",
        minHeight: "520px", position: "relative", overflow: "hidden"
      }}>
        {/* glow blob */}
        <div style={{
          position: "absolute", right: "-60px", top: "-80px",
          width: "420px", height: "420px",
          background: "radial-gradient(circle,#FFD9BA 0%,transparent 70%)",
          borderRadius: "50%", zIndex: 0
        }} />

        {/* Left */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            background: "#FFF3E8", color: "#FF6B00",
            border: "1px solid #FFD9BA", borderRadius: "20px",
            padding: "5px 14px", fontSize: "12px", fontWeight: 500, marginBottom: "20px"
          }}>
            ⭐ India&apos;s #1 Student Marketplace
          </div>
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontSize: "48px",
            fontWeight: 800, lineHeight: 1.1, marginBottom: "18px"
          }}>
            Buy, Sell &amp; Rent<br />
            <span style={{ color: "#FF6B00" }}>Like a Smart</span><br />
            Student
          </h1>
          <p style={{ fontSize: "16px", color: "#6B6B6B", lineHeight: 1.7, maxWidth: "420px", marginBottom: "32px" }}>
            TechnoKart connects students to buy affordable study materials, sell what you no longer need,
            rent textbooks — and clear doubts with seniors.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <Link href="/sell" style={{
              padding: "14px 28px", background: "#FF6B00", color: "#fff",
              borderRadius: "10px", fontSize: "15px", fontWeight: 500,
              textDecoration: "none", display: "inline-block"
            }}>Start Selling →</Link>
            <Link href="/marketplace" style={{
              padding: "14px 28px", background: "#fff", color: "#1A1A1A",
              border: "1.5px solid #DDD", borderRadius: "10px", fontSize: "15px",
              fontWeight: 500, textDecoration: "none", display: "inline-block"
            }}>Browse Marketplace</Link>
          </div>
          <div style={{ display: "flex", gap: "32px", marginTop: "36px" }}>
            {[["12K+", "Students"], ["8K+", "Listings"], ["500+", "Mentors"]].map(([num, label]) => (
              <div key={label} style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "22px", fontWeight: 700, color: "#FF6B00" }}>{num}</span>
                <span style={{ fontSize: "12px", color: "#6B6B6B", marginTop: "2px" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — mock cards */}
        <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: "14px" }}>
          {[
            { emoji: "📚", bg: "#FF6B00", title: "Engineering Mathematics Vol. 2", sub: "Like new · 2nd year · Mumbai Uni", price: "₹180", tag: "For Sale", tagBg: "#FF6B00" },
            { emoji: "💻", bg: "#E8F0FE", title: "HP Scientific Calculator", sub: "Good condition · ₹50/week", price: "₹50/wk", tag: "Rent", tagBg: "#1D9E75" },
            { emoji: "🎓", bg: "#E6F4EA", title: "Senior Mentor — GATE Prep", sub: "Ravi S. · ECE 4th year · 98 helped", price: "Ask Doubt →", tag: null },
          ].map((item) => (
            <div key={item.title} style={{
              background: "#fff", border: `1.5px solid ${item.tag === "For Sale" && item.bg === "#FF6B00" ? "#FF6B00" : "#FFD9BA"}`,
              borderRadius: "14px", padding: "16px",
              display: "flex", alignItems: "center", gap: "14px",
              boxShadow: "0 4px 24px rgba(255,107,0,0.08)"
            }}>
              <div style={{ width: "56px", height: "56px", borderRadius: "10px", background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>
                {item.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "3px" }}>{item.title}</div>
                <div style={{ fontSize: "12px", color: "#6B6B6B" }}>{item.sub}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" }}>
                <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "15px", fontWeight: 700, color: "#FF6B00" }}>{item.price}</span>
                {item.tag && (
                  <span style={{ fontSize: "10px", background: item.tagBg, color: "#fff", borderRadius: "4px", padding: "2px 7px" }}>{item.tag}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
        {/* ── TRENDING LISTINGS ── */}
      <section style={{ padding: "64px 48px" }}>
        <div style={{ fontSize: "12px", fontWeight: 500, color: "#FF6B00", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>Fresh Listings</div>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "32px", fontWeight: 800, marginBottom: "12px" }}>Trending right now</h2>
        <p style={{ fontSize: "15px", color: "#6B6B6B", maxWidth: "480px", lineHeight: 1.7, marginBottom: "40px" }}>Handpicked items from students near you.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px" }}>
          {[
            { emoji: "📘", bg: "#FFF3E8", tag: "For Sale", tagColor: "#FF6B00", tagBg: "#FFF3E8", name: "Data Structures by Cormen", price: "₹220", seller: "Priya M. · CSE 3rd yr" },
            { emoji: "🔬", bg: "#E8F4FE", tag: "Rent", tagColor: "#0F6E56", tagBg: "#E1F5EE", name: "Lab Coat (M size)", price: "₹30/wk", seller: "Arjun K. · Chem 2nd yr" },
            { emoji: "🖩", bg: "#E8FEF0", tag: "For Sale", tagColor: "#FF6B00", tagBg: "#FFF3E8", name: "Casio FX-991EX Classwiz", price: "₹650", seller: "Sneha R. · Mech 4th yr" },
            { emoji: "📓", bg: "#FEF0E8", tag: "Rent", tagColor: "#0F6E56", tagBg: "#E1F5EE", name: "GATE 2024 Study Pack", price: "₹100/mo", seller: "Rahul T. · ECE 4th yr" },
          ].map((item) => (
            <div key={item.name} style={{ background: "#fff", border: "1px solid #EEE", borderRadius: "14px", overflow: "hidden", cursor: "pointer" }}>
              <div style={{ height: "140px", background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px" }}>{item.emoji}</div>
              <div style={{ padding: "14px" }}>
                <span style={{ fontSize: "10px", background: item.tagBg, color: item.tagColor, borderRadius: "4px", padding: "2px 8px", display: "inline-block", marginBottom: "8px", fontWeight: 500 }}>{item.tag}</span>
                <div style={{ fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>{item.name}</div>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "16px", fontWeight: 700, color: "#FF6B00" }}>{item.price}</div>
                <div style={{ fontSize: "11px", color: "#6B6B6B", marginTop: "4px" }}>by {item.seller}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "28px" }}>
          <Link href="/marketplace" style={{
            padding: "10px 22px", border: "1.5px solid #FF6B00", color: "#FF6B00",
            borderRadius: "8px", textDecoration: "none", fontSize: "14px", fontWeight: 500
          }}>View all listings →</Link>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: "64px 48px", background: "#FDF9F5" }}>
        <div style={{ fontSize: "12px", fontWeight: 500, color: "#FF6B00", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>What you can do</div>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "32px", fontWeight: 800, marginBottom: "12px" }}>Everything a student needs</h2>
        <p style={{ fontSize: "15px", color: "#6B6B6B", maxWidth: "480px", lineHeight: 1.7, marginBottom: "40px" }}>
          One platform for all your academic buying, selling, renting, and learning needs.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px" }}>
          {[
            { icon: "🛍️", title: "Buy Affordable", desc: "Find textbooks, notes, lab equipment at student-friendly prices." },
            { icon: "🏷️", title: "Sell Easily", desc: "List your old books in minutes. Turn unused items into money." },
            { icon: "🔄", title: "Rent Smart", desc: "Need something for one semester? Rent calculators, books, and more." },
            { icon: "💬", title: "Ask Doubts", desc: "Stuck on a concept? Ask seniors who've already aced those exams." },
            { icon: "🛡️", title: "Verified Students", desc: "Every account is college-verified. Trade safely within your community." },
            { icon: "👥", title: "Community Forum", desc: "Connect with students from your branch and exchange tips." },
          ].map((f) => (
            <div key={f.title} style={{
              background: "#fff", border: "1px solid #FFD9BA",
              borderRadius: "14px", padding: "28px 24px",
              transition: "border-color .2s"
            }}>
              <div style={{ width: "44px", height: "44px", background: "#FFF3E8", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px", fontSize: "20px" }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "16px", fontWeight: 700, marginBottom: "8px" }}>{f.title}</h3>
              <p style={{ fontSize: "13px", color: "#6B6B6B", lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

    

      {/* ── DOUBTS CTA ── */}
      <section style={{ padding: "0 48px 64px" }}>
        <div style={{
          background: "#FF6B00", color: "#fff", borderRadius: "20px",
          padding: "48px 56px", display: "grid",
          gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center"
        }}>
          <div>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "32px", fontWeight: 800, lineHeight: 1.2, marginBottom: "12px" }}>
              Got a doubt? Ask a senior who&apos;s been there.
            </h2>
            <p style={{ opacity: 0.85, fontSize: "15px", lineHeight: 1.7, marginBottom: "24px" }}>
              Connect with verified seniors and mentors who understand your syllabus. Get clear, no-nonsense answers.
            </p>
            <Link href="/community" style={{
              padding: "13px 26px", background: "#fff", color: "#FF6B00",
              borderRadius: "10px", fontSize: "14px", fontWeight: 500,
              textDecoration: "none", display: "inline-block"
            }}>Ask your first doubt free →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              { q: "Can someone explain Laplace transforms with examples?", meta: "Posted by Amaan · Maths-3", replies: "3 replies" },
              { q: "Best books for DBMS exam prep?", meta: "Posted by Kavya · CSE 2nd yr", replies: "7 replies" },
              { q: "How to solve RC circuit problems fast?", meta: "Posted by Harsh · ECE 1st yr", replies: "5 replies" },
            ].map((b) => (
              <div key={b.q} style={{ background: "rgba(255,255,255,0.15)", borderRadius: "12px", padding: "14px 18px", border: "1px solid rgba(255,255,255,0.25)" }}>
                <div style={{ fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>{b.q}</div>
                <div style={{ fontSize: "11px", opacity: 0.7 }}>{b.meta}</div>
                <div style={{ display: "inline-block", background: "rgba(255,255,255,0.25)", borderRadius: "4px", fontSize: "10px", padding: "2px 8px", marginTop: "6px" }}>{b.replies}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: "64px 48px", background: "#FDF9F5" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div style={{ fontSize: "12px", fontWeight: 500, color: "#FF6B00", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "10px" }}>How it works</div>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "32px", fontWeight: 800 }}>Up and running in 4 steps</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0", position: "relative" }}>
          <div style={{ position: "absolute", top: "28px", left: "12.5%", right: "12.5%", height: "1.5px", background: "repeating-linear-gradient(90deg,#FF6B00 0,#FF6B00 8px,transparent 8px,transparent 16px)", zIndex: 0 }} />
          {[
            { n: "1", title: "Sign up free", desc: "Create your account with your college email in under a minute." },
            { n: "2", title: "Browse or list", desc: "Search for what you need, or post your items with photos and price." },
            { n: "3", title: "Connect & chat", desc: "Message the seller or buyer directly inside TechnoKart." },
            { n: "4", title: "Deal done!", desc: "Meet on campus, exchange safely, and leave a review." },
          ].map((s) => (
            <div key={s.n} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "0 12px", position: "relative", zIndex: 1 }}>
              <div style={{ width: "56px", height: "56px", background: "#FF6B00", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontSize: "18px", fontWeight: 800, marginBottom: "16px", boxShadow: "0 0 0 6px #FFF3E8" }}>{s.n}</div>
              <h4 style={{ fontFamily: "'Syne',sans-serif", fontSize: "14px", fontWeight: 700, marginBottom: "6px" }}>{s.title}</h4>
              <p style={{ fontSize: "12px", color: "#6B6B6B", lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

    
    </main>
  );
}