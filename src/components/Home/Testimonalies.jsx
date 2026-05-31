import { useState, useEffect, useRef } from "react";
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import axios from "axios";
import API from "../../config/api";

const staticFallback = [
  { _id: "1", name: "Ethan Walker",   rating: 5, message: "The Raj Mudra Travelers provided an exceptional travel experience. The bus was clean and comfortable, the staff were friendly and professional." },
  { _id: "2", name: "Liam Anderson",  rating: 5, message: "Exceptional service! The punctuality of Raj Mudra is what keeps me coming back. Best premium bus service in the city by far." },
  { _id: "3", name: "Noah Thompson",  rating: 4, message: "Cleanliness and comfort are my top priorities, and Raj Mudra delivers both perfectly. The staff goes above and beyond for passengers." },
  { _id: "4", name: "Oliver Harris",  rating: 5, message: "A truly hassle-free experience. From booking to drop-off, everything was seamless. Highly recommended for long distance travel." },
  { _id: "5", name: "Priya Sharma",   rating: 5, message: "Loved the journey! Very comfortable seats and on-time departure. Will definitely book again with Raj Mudra Travels." },
  { _id: "6", name: "Rahul Mehta",    rating: 4, message: "Good service overall. The staff was helpful and the bus was clean. Minor delay but handled professionally." },
  { _id: "7", name: "Sneha Patil",    rating: 5, message: "Amazing experience! The sleeper bus was super comfortable for the overnight journey. Highly recommended." },
  { _id: "8", name: "Arjun Desai",    rating: 5, message: "Best bus service I have used. Punctual, clean, and friendly staff. Will always choose Raj Mudra for my travels." },
];

const styles = `
@keyframes gradientShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes shimmer {
  0%   { left: -100%; }
  100% { left: 200%; }
}
@keyframes slideInLeft {
  from { transform: translateX(100%); opacity: 0; }
  to   { transform: translateX(0);    opacity: 1; }
}
@keyframes slideInRight {
  from { transform: translateX(-100%); opacity: 0; }
  to   { transform: translateX(0);     opacity: 1; }
}
.slide-left  { animation: slideInLeft  0.5s ease both; }
.slide-right { animation: slideInRight 0.5s ease both; }
`;

const getInitials = (name) =>
  name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";

const avatarColors = ["#f97316","#dc2626","#7c3aed","#0891b2","#16a34a","#db2777"];
const getAvatarColor = (name) => avatarColors[(name?.charCodeAt(0) || 0) % avatarColors.length];

const TestimonialCard = ({ test }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{ flex: "1 1 0", minWidth: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        padding: "2px",
        borderRadius: "1.5rem",
        height: "100%",
        background: hovered
          ? "linear-gradient(135deg,#f97316,#dc2626,#7c3aed,#f97316)"
          : "linear-gradient(135deg,#fed7aa,#fecaca)",
        backgroundSize: "300% 300%",
        animation: hovered ? "gradientShift 2s ease infinite" : "none",
        boxShadow: hovered ? "0 20px 60px rgba(249,115,22,0.35)" : "0 4px 24px rgba(0,0,0,0.07)",
        transition: "box-shadow 0.4s ease",
      }}>
        <div
          className="relative overflow-hidden flex flex-col"
          style={{
            background: hovered ? "linear-gradient(145deg,#1e1b4b,#1f2937 60%,#111827)" : "#ffffff",
            borderRadius: "calc(1.5rem - 2px)",
            padding: "1.5rem",
            height: "280px",
            transition: "background 0.4s ease",
          }}
        >
          {hovered && (
            <div style={{
              position: "absolute", top: 0, width: "60%", height: "100%",
              background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.05),transparent)",
              animation: "shimmer 1.4s ease infinite", pointerEvents: "none",
            }} />
          )}

          {/* Top accent bar */}
          <div style={{
            position: "absolute", top: 0, left: "10%", width: "80%", height: "3px",
            borderRadius: "0 0 4px 4px",
            background: hovered ? "linear-gradient(90deg,#f97316,#dc2626)" : "linear-gradient(90deg,#fed7aa,#fecaca)",
            transition: "background 0.4s ease",
          }} />

          <FaQuoteLeft style={{
            fontSize: "1.5rem", marginBottom: "0.6rem",
            color: hovered ? "#f97316" : "#fed7aa",
            transition: "color 0.3s ease",
            flexShrink: 0,
          }} />

          {/* Stars */}
          <div className="flex gap-1 mb-2" style={{ flexShrink: 0 }}>
            {[...Array(5)].map((_, s) => (
              <FaStar key={s} style={{
                fontSize: "0.7rem",
                color: s < (test.rating || 5) ? "#f97316" : hovered ? "#374151" : "#e2e8f0",
                transition: `color 0.2s ease ${s * 0.05}s`,
              }} />
            ))}
          </div>

          {/* Message — fixed height, clipped */}
          <p style={{
            color: hovered ? "#d1d5db" : "#475569",
            fontSize: "0.8rem", lineHeight: "1.6",
            fontStyle: "italic",
            marginBottom: "0.75rem",
            transition: "color 0.4s ease",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            flexShrink: 0,
          }}>
            "{test.message}"
          </p>

          {/* Spacer */}
          <div style={{ flexGrow: 1 }} />

          <div style={{
            height: "1px", marginBottom: "0.75rem",
            background: hovered
              ? "linear-gradient(90deg,transparent,rgba(249,115,22,0.4),transparent)"
              : "linear-gradient(90deg,transparent,#e2e8f0,transparent)",
            transition: "background 0.4s ease",
            flexShrink: 0,
          }} />

          <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
            <div style={{
              padding: "2px", borderRadius: "50%", flexShrink: 0,
              background: hovered ? "linear-gradient(135deg,#f97316,#dc2626)" : "linear-gradient(135deg,#fed7aa,#fecaca)",
              transition: "background 0.4s ease",
            }}>
              <div style={{
                width: "38px", height: "38px", borderRadius: "50%",
                background: getAvatarColor(test.name),
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#fff", fontWeight: 800, fontSize: "0.8rem",
              }}>
                {getInitials(test.name)}
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <h3 style={{
                fontSize: "0.8rem", fontWeight: 800, lineHeight: 1,
                color: hovered ? "#f9fafb" : "#0f172a",
                transition: "color 0.4s ease",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>{test.name}</h3>
              <p style={{
                fontSize: "0.65rem", marginTop: "2px", fontWeight: 600,
                color: hovered ? "#f97316" : "#94a3b8",
                transition: "color 0.4s ease",
              }}>Verified Traveler</p>
            </div>

            <div style={{
              marginLeft: "auto", fontSize: "0.55rem", fontWeight: 700,
              padding: "2px 7px", borderRadius: "999px", flexShrink: 0,
              background: hovered ? "rgba(249,115,22,0.2)" : "rgba(249,115,22,0.08)",
              color: "#f97316", border: "1px solid rgba(249,115,22,0.3)",
              letterSpacing: "0.05em", transition: "background 0.4s ease",
              whiteSpace: "nowrap",
            }}>✓ Verified</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CARDS_PER_PAGE = 4;

const Testimonalies = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [page, setPage]                 = useState(0);
  const [direction, setDirection]       = useState("left");
  const timerRef                        = useRef(null);

  useEffect(() => {
    axios.get(`${API}/api/contact/testimonials`)
      .then(res => {
        const data = res.data.data || [];
        setTestimonials(data.length >= 2 ? data : staticFallback);
      })
      .catch(() => setTestimonials(staticFallback))
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(testimonials.length / CARDS_PER_PAGE);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection("left");
      setPage(p => (p + 1) % totalPages);
    }, 6000);
  };

  useEffect(() => {
    if (!totalPages) return;
    startTimer();
    return () => clearInterval(timerRef.current);
  }, [totalPages]);

  const goTo = (p) => {
    setDirection(p > page ? "left" : "right");
    setPage(p);
    startTimer();
  };

  const prev = () => { setDirection("right"); goTo((page - 1 + totalPages) % totalPages); };
  const next = () => { setDirection("left");  goTo((page + 1) % totalPages); };

  const currentCards = testimonials.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

  const avgRating = testimonials.length
    ? (testimonials.reduce((s, t) => s + (t.rating || 5), 0) / testimonials.length).toFixed(1)
    : "4.8";

  return (
    <>
      <style>{styles}</style>
      <section
        className="relative overflow-hidden py-24 px-4 md:px-10 lg:px-20"
        style={{ background: "radial-gradient(ellipse at top right,#fff7ed 0%,#f8fafc 45%,#eff6ff 100%)" }}
      >
        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: "radial-gradient(circle,#f97316 1px,transparent 1px)",
          backgroundSize: "30px 30px", opacity: 0.04,
        }} />

        {/* Blobs */}
        <div className="absolute pointer-events-none" style={{
          top: "-80px", right: "-80px", width: "320px", height: "320px", borderRadius: "50%",
          background: "radial-gradient(circle,rgba(249,115,22,0.12),transparent 70%)", filter: "blur(40px)",
        }} />
        <div className="absolute pointer-events-none" style={{
          bottom: "-60px", left: "-60px", width: "260px", height: "260px", borderRadius: "50%",
          background: "radial-gradient(circle,rgba(124,58,237,0.08),transparent 70%)", filter: "blur(40px)",
        }} />

        <div className="relative z-10 max-w-7xl mx-auto">

          {/* Header */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
            <div className="text-center md:text-left">
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                fontSize: "0.7rem", fontWeight: 900, letterSpacing: "0.25em",
                textTransform: "uppercase", color: "#f97316",
                background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.2)",
                padding: "4px 14px", borderRadius: "999px", marginBottom: "12px",
              }}>✦ Passenger Stories</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                Voices of Our{" "}
                <span style={{
                  background: "linear-gradient(90deg,#f97316,#dc2626)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>Passengers</span>
              </h2>
              <p className="text-slate-500 mt-3 text-base italic">
                Real stories from real travelers who choose Raj Mudra.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-3" style={{
              background: "white", padding: "14px 24px", borderRadius: "1.25rem",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid rgba(249,115,22,0.15)",
            }}>
              <div>
                <span style={{ fontSize: "2rem", fontWeight: 900, color: "#0f172a" }}>{avgRating}</span>
                <span style={{ fontSize: "0.75rem", color: "#94a3b8", marginLeft: "4px" }}>/5</span>
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <FaStar key={i} style={{ color: "#f97316", fontSize: "0.9rem" }} />)}
                </div>
                <p style={{ fontSize: "0.7rem", color: "#94a3b8", fontWeight: 700, marginTop: "2px" }}>Average Rating</p>
              </div>
            </div>
          </div>

          {/* Cards */}
          {loading ? (
            <div className="grid grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} style={{ height: "280px" }} className="bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="relative">
              {/* Prev */}
              {totalPages > 1 && (
                <button
                  onClick={prev}
                  className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-50 transition border border-orange-100"
                >
                  <FaChevronLeft className="text-orange-500" />
                </button>
              )}

              {/* 4 cards grid */}
              <div
                key={page}
                className={`grid grid-cols-2 md:grid-cols-4 gap-6 overflow-hidden ${direction === "left" ? "slide-left" : "slide-right"}`}
                style={{ minHeight: "300px" }}
              >
                {currentCards.map((test, i) => (
                  <TestimonialCard key={test._id || i} test={test} />
                ))}
                {currentCards.length < CARDS_PER_PAGE && [...Array(CARDS_PER_PAGE - currentCards.length)].map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
              </div>

              {/* Next */}
              {totalPages > 1 && (
                <button
                  onClick={next}
                  className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-50 transition border border-orange-100"
                >
                  <FaChevronRight className="text-orange-500" />
                </button>
              )}
            </div>
          )}

          {/* Dot indicators */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  style={{
                    width: i === page ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "999px",
                    background: i === page ? "#f97316" : "#fed7aa",
                    transition: "all 0.3s ease",
                    border: "none", cursor: "pointer",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Testimonalies;
