import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Calendar, Clock, MapPin, Sparkles, Heart, ChevronDown, Image as ImageIcon, Eye, Phone, PhoneCall } from 'lucide-react';
import coupleImg from '../assets/photos/couple.jpg';
import palaCardImg from '../assets/photos/invitation_pala.jpeg';
import dunaCardImg from '../assets/photos/invitation_dunaboyina.jpeg';
import { weddingInfo } from '../data/photoSequence';

/**
 * MainInvitationCard Component
 * Master Wedding Invitation Card in Telugu.
 * Includes complete event schedule, accurate parent details, interactive map navigation, printed cards gallery, and direct phone call buttons.
 */
export default function MainInvitationCard({
  brideName = weddingInfo.brideName,
  groomName = weddingInfo.groomName,
  weddingDate = weddingInfo.weddingDate,
  venue = weddingInfo.venue,
}) {
  const [selectedCard, setSelectedCard] = useState(null);

  // Countdown Timer state to August 30, 2026 11:31 PM (23:31)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("2026-08-30T23:31:00");

    const updateTimer = () => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  // Function to launch live turn-by-turn navigation with real-time GPS tracking
  const handleOpenDirections = (e) => {
    if (e) e.preventDefault();
    const destinationAddress = "Dr. K.S. Raju Function Hall, near Market Yard, Kumudavalli Road, Bhimavaram - 1";
    const destinationQuery = encodeURIComponent(destinationAddress);
    const fallbackUrl = `https://www.google.com/maps/dir/?api=1&destination=${destinationQuery}&travelmode=driving`;

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const directUrl = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destinationQuery}&travelmode=driving`;
          window.open(directUrl, '_blank', 'noopener,noreferrer');
        },
        (error) => {
          alert("దయచేసి location access ఇవ్వండి, function hall కి route చూపించడానికి");
          window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
      );
    } else {
      alert("దయచేసి location access ఇవ్వండి, function hall కి route చూపించడానికి");
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Dr. K.S. Raju Function Hall, near Market Yard, Kumudavalli Road, Bhimavaram - 1")}&travelmode=driving`;

  // Function to launch live navigation to Home / Balepalli Residence
  const handleOpenHomeDirections = (e) => {
    if (e) e.preventDefault();
    const destinationAddress = "Balepalli, Veeravasaram Mandalam";
    const destinationQuery = encodeURIComponent(destinationAddress);
    const fallbackUrl = `https://www.google.com/maps/dir/?api=1&destination=${destinationQuery}&travelmode=driving`;

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const directUrl = `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destinationQuery}&travelmode=driving`;
          window.open(directUrl, '_blank', 'noopener,noreferrer');
        },
        (error) => {
          alert("దయచేసి location access ఇవ్వండి, ఇంటికి route చూపించడానికి");
          window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
      );
    } else {
      alert("దయచేసి location access ఇవ్వండి, ఇంటికి route చూపించడానికి");
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-mandala-pattern py-8 px-4 sm:px-6 flex flex-col items-center animate-fade-in">
      
      {/* Main Glassmorphism Card */}
      <div className="w-full max-w-2xl mx-auto glass-gold-card rounded-[35px] sm:rounded-[45px] p-5 sm:p-10 shadow-2xl border border-[#D4AF37]/50 relative overflow-hidden text-center space-y-7">
        
        {/* Top Sacred Header */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#FBF5B7] p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-[#FAF6F0] rounded-full flex items-center justify-center text-xl text-[#800020]">
              🪷
            </div>
          </div>
          <span className="font-cinzel text-xs sm:text-sm text-[#AA771C] tracking-[0.2em] font-bold">
            ॥ శ్రీరస్తు • శుభమస్తు • అవిఘ్నమస్తు ॥
          </span>
          <h2 className="font-cormorant italic text-sm sm:text-base text-[#7A5831] font-semibold">
            మా ద్వారకా తిరుమల వేంకటేశ్వరస్వామి దివ్య ఆశీస్సులతో...
          </h2>
        </div>

        {/* Real Couple Hero Photo Frame */}
        <div className="relative w-44 h-56 sm:w-52 sm:h-64 mx-auto rounded-[35px] overflow-hidden border-4 border-[#D4AF37] shadow-xl bg-[#FDFBF7] p-1">
          <img src={coupleImg} alt="Mounika & Veerendra" className="w-full h-full object-cover rounded-[30px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Couple Names Section */}
        <div className="space-y-2 py-3 border-y border-[#D4AF37]/30">
          <div className="space-y-0.5">
            <p className="text-xs text-[#AA771C] font-semibold">కళ్యాణ వధువు</p>
            <h1 className="font-cinzel-dec text-3xl sm:text-4xl text-[#800020] font-bold">
              {brideName} <span className="text-base text-[#AA771C] font-sans">B.Tech</span>
            </h1>
          </div>

          <div className="flex items-center justify-center gap-3 my-1">
            <span className="w-16 h-[1px] bg-[#D4AF37]" />
            <span className="font-script text-2xl sm:text-3xl text-[#AA771C] font-bold">
              పరిణయ మహోత్సవం
            </span>
            <span className="w-16 h-[1px] bg-[#D4AF37]" />
          </div>

          <div className="space-y-0.5">
            <p className="text-xs text-[#AA771C] font-semibold">కళ్యాణ వరుడు</p>
            <h1 className="font-cinzel-dec text-3xl sm:text-4xl text-[#800020] font-bold">
              {groomName} <span className="text-base text-[#AA771C] font-sans">B.Tech</span>
            </h1>
          </div>
        </div>

        {/* Parents Details (Accurate as requested) */}
        <div className="bg-[#FAF6F0] p-4 sm:p-5 rounded-2xl border border-[#D4AF37]/40 shadow-sm text-left space-y-3">
          <h3 className="font-cinzel text-center text-xs sm:text-sm text-[#800020] uppercase tracking-widest font-bold border-b border-[#D4AF37]/30 pb-2">
            ✦ వధూవరుల తల్లిదండ్రులు ✦
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm">
            <div className="p-3 bg-[#FFFDF9] rounded-xl border border-[#D4AF37]/30 space-y-1">
              <p className="text-[#AA771C] font-bold text-xs uppercase">వధువు తల్లిదండ్రులు:</p>
              <p className="font-bold text-[#3B2A1A]">శ్రీ పాలా వెంకటాచలం</p>
              <p className="text-[#800020] font-semibold">శ్రీమతి జయలక్ష్మి దంపతులు</p>
            </div>
            <div className="p-3 bg-[#FFFDF9] rounded-xl border border-[#D4AF37]/30 space-y-1">
              <p className="text-[#AA771C] font-bold text-xs uppercase">వరుడి తల్లిదండ్రులు:</p>
              <p className="font-bold text-[#3B2A1A]">శ్రీ దూనబోయిన వెంకటేశ్వరరావు</p>
              <p className="text-[#800020] font-semibold">శ్రీమతి నాగ లీలా వరలక్ష్మి దంపతులు</p>
            </div>
          </div>
        </div>

        {/* Ram Charan's Cute Invitation Callout */}
        <div className="bg-gradient-to-r from-[#FAF6F0] via-[#FFFDF9] to-[#FAF6F0] p-4 rounded-2xl border-2 border-[#D4AF37]/50 shadow-md max-w-lg mx-auto space-y-1">
          <p className="font-cormorant text-lg sm:text-xl text-[#800020] font-bold">
            "మా అక్క బావ పెళ్ళి వేడుకలో సందడి చేద్దాం రండి రారండి!"
          </p>
          <p className="text-xs text-[#AA771C] font-semibold text-right italic">
            — మీ.... రామ్ చరణ్ 💐✨
          </p>
        </div>

        {/* Invitation Message */}
        <div className="max-w-lg mx-auto space-y-2">
          <p className="font-cormorant text-base sm:text-lg text-[#3B2A1A] leading-relaxed font-semibold">
            మా చిరకాల స్వప్నమైన వివాహ మహోత్సవానికి మిమ్మల్ని మరియు మీ కుటుంబాన్ని సాదరంగా ఆహ్వానిస్తున్నాము. మీ శుభాశీస్సులు మా జంటకు ఎల్లవేళలా ఉండాలని కోరుకుంటున్నాము.
          </p>
        </div>

        {/* Countdown Timer Block */}
        <div className="bg-[#FAF6F0] rounded-2xl p-4 sm:p-5 border border-[#D4AF37]/40 shadow-inner">
          <h3 className="font-cinzel text-xs sm:text-sm text-[#800020] uppercase tracking-wider font-bold mb-3">
            ⏳ సుముహూర్తానికి మిగిలి ఉన్న సమయం
          </h3>
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-sm mx-auto">
            <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#D4AF37]/30 shadow-sm">
              <span className="font-cinzel font-bold text-lg sm:text-2xl text-[#800020]">{timeLeft.days}</span>
              <p className="text-[10px] sm:text-xs text-[#AA771C] font-semibold uppercase mt-0.5">రోజులు</p>
            </div>
            <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#D4AF37]/30 shadow-sm">
              <span className="font-cinzel font-bold text-lg sm:text-2xl text-[#800020]">{timeLeft.hours}</span>
              <p className="text-[10px] sm:text-xs text-[#AA771C] font-semibold uppercase mt-0.5">గంటలు</p>
            </div>
            <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#D4AF37]/30 shadow-sm">
              <span className="font-cinzel font-bold text-lg sm:text-2xl text-[#800020]">{timeLeft.minutes}</span>
              <p className="text-[10px] sm:text-xs text-[#AA771C] font-semibold uppercase mt-0.5">నిమిషాలు</p>
            </div>
            <div className="bg-[#FFFDF9] p-2.5 rounded-xl border border-[#D4AF37]/30 shadow-sm">
              <span className="font-cinzel font-bold text-lg sm:text-2xl text-[#800020]">{timeLeft.seconds}</span>
              <p className="text-[10px] sm:text-xs text-[#AA771C] font-semibold uppercase mt-0.5">సెకన్లు</p>
            </div>
          </div>
        </div>

        {/* Wedding Event Schedule Cards */}
        <div className="space-y-4 text-left">
          <h3 className="font-cinzel text-center text-sm sm:text-base text-[#800020] uppercase tracking-widest font-bold">
            ✦ వివాహ మహోత్సవ కార్యక్రమాలు ✦
          </h3>

          {/* Sumuhurtham Card */}
          <div className="bg-[#FAF6F0] p-4 sm:p-5 rounded-2xl border-l-4 border-[#800020] border-y border-r border-[#D4AF37]/30 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="space-y-1">
              <span className="bg-[#800020] text-[#FBF5B7] px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wider inline-block">
                పవిత్ర సుముహూర్తం
              </span>
              <h4 className="font-cinzel font-bold text-base sm:text-lg text-[#3B2A1A]">
                కళ్యాణ మహోత్సవం (Wedding Ceremony)
              </h4>
              <p className="font-cormorant text-xs sm:text-sm text-[#7A5831] flex items-center gap-1.5 font-bold">
                <Clock className="w-4 h-4 text-[#AA771C]" />
                30-08-2026 ఆదివారం రాత్రి గం. 11-31 నిమిషాలకు
              </p>
            </div>
            <a
              href={mapsDirectionsUrl}
              onClick={handleOpenDirections}
              target="_blank"
              rel="noreferrer"
              title="Start Navigation"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#800020] to-[#A01030] text-[#FBF5B7] text-xs font-bold flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all shadow-md border border-[#D4AF37]/50"
            >
              <MapPin className="w-4 h-4 text-[#D4AF37]" /> దారి చూపించు 📍
            </a>
          </div>

          {/* Feast / Dinner Card (Exact as Bride's Invitation Card) */}
          <div className="bg-[#FAF6F0] p-4 sm:p-5 rounded-2xl border-l-4 border-[#AA771C] border-y border-r border-[#D4AF37]/30 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="space-y-1.5">
              <span className="bg-[#AA771C] text-[#FAF6F0] px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wider inline-block">
                శుభ విందు (Wedding Feast)
              </span>
              <h4 className="font-cinzel font-bold text-base sm:text-lg text-[#3B2A1A]">
                విందు శుభాభినందనలు
              </h4>
              <p className="font-cormorant text-xs sm:text-sm text-[#7A5831] flex items-center gap-1.5 font-bold">
                <Clock className="w-4 h-4 text-[#AA771C]" />
                ది. 30-08-2026 ఆదివారం ఉదయం గం. 11.00 ల నుండి
              </p>
              <p className="font-cormorant text-xs sm:text-sm text-[#800020] flex items-center gap-1.5 font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#800020]" />
                స్థలము: మా స్వగృహము నుండి, బాలేపల్లి, వీరవాసరం మండలం.
              </p>
            </div>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Balepalli, Veeravasaram Mandalam")}&travelmode=driving`}
              onClick={handleOpenHomeDirections}
              target="_blank"
              rel="noreferrer"
              title="Start Navigation to Balepalli Residence"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#AA771C] text-[#FAF6F0] text-xs font-bold flex items-center gap-1 hover:opacity-90 shadow-sm whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-4 h-4" /> స్వగృహం దారి 📍
            </a>
          </div>
        </div>

        {/* CLICK TO CALL DIRECT PHONE DIALPAD HELP SECTION */}
        <div className="bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border-2 border-[#D4AF37]/60 shadow-lg text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-[#800020]">
            <PhoneCall className="w-6 h-6 animate-bounce text-[#800020]" />
            <h4 className="font-cinzel font-bold text-base sm:text-lg text-[#800020]">
              చిరునామా లేదా సందేహాల కోసం నేరుగా ఫోన్ చేయండి
            </h4>
          </div>

          <p className="font-cormorant text-xs sm:text-sm text-[#6B5038] font-semibold max-w-md mx-auto">
            ఫంక్షన్ హాల్ దారి తెలియకపోయినా లేదా ఏమైనా సహాయం కావాలన్నా క్రింది నంబర్లపై క్లిక్ చేసి నేరుగా కాల్ చేయవచ్చు:
          </p>

          {/* Clickable Phone Number Dialpad Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-md mx-auto">
            <a
              href="tel:9866131865"
              className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#800020] to-[#A01030] text-[#FBF5B7] font-bold text-sm sm:text-base shadow-md hover:scale-105 active:scale-95 transition-transform border border-[#D4AF37]"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>📞 9866131865</span>
            </a>

            <a
              href="tel:6281256557"
              className="flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-gradient-to-r from-[#AA771C] to-[#D4AF37] text-white font-bold text-sm sm:text-base shadow-md hover:scale-105 active:scale-95 transition-transform border border-[#800020]/30"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>📞 6281256557</span>
            </a>
          </div>
          <p className="text-[11px] text-[#7A5831] italic">
            (నంబర్‌పై క్లిక్ చేస్తే మీ మొబైల్ డయల్‌ప్యాడ్ ఓపెన్ అవుతుంది)
          </p>
        </div>

        {/* Original Printed Telugu Wedding Card Viewer (Bride's Card Only) */}
        <div className="bg-[#FFFDF9] p-4 sm:p-6 rounded-2xl border border-[#D4AF37]/40 shadow-md text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#800020]" />
            <h4 className="font-cinzel font-bold text-base sm:text-lg text-[#3B2A1A]">
              ప్రింటెడ్ వివాహ శుభలేఖ (Original Telugu Card)
            </h4>
          </div>

          <div className="max-w-md mx-auto">
            <div 
              onClick={() => setSelectedCard(palaCardImg)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-[#D4AF37]/60 shadow-sm bg-[#FAF6F0] hover:shadow-md transition-all"
            >
              <img src={palaCardImg} alt="Pala Invitation Card" className="w-full h-52 object-cover object-top group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-90 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2 font-cinzel text-xs font-bold p-3">
                <Eye className="w-6 h-6 text-[#D4AF37] animate-pulse" />
                <span className="bg-[#800020] text-[#FBF5B7] px-3.5 py-1 rounded-full border border-[#D4AF37]">
                  🔍 ఒరిజినల్ శుభలేఖను చూడటానికి క్లిక్ చేయండి
                </span>
              </div>
              <div className="p-2 bg-[#FAF6F0] text-xs font-bold text-[#800020] border-t border-[#D4AF37]/30">
                పాలా వారి వివాహ ఆహ్వాన పత్రిక
              </div>
            </div>
          </div>
        </div>

        {/* Full-screen Crystal Clear Printed Card View Modal Portal */}
        {selectedCard && createPortal(
          <div
            className="fixed inset-0 z-[99999] bg-black/90 flex flex-col items-center justify-center p-2 sm:p-4 select-none animate-fade-in"
            onClick={() => setSelectedCard(null)}
          >
            {/* Top Bar Header with Clear Title & Close Button */}
            <div
              className="w-full max-w-4xl flex items-center justify-between px-3 py-2 text-[#FBF5B7] z-50 bg-[#800020] rounded-t-2xl border-t-2 border-x-2 border-[#D4AF37] shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-cinzel text-xs sm:text-sm font-bold tracking-wider text-[#FBF5B7] flex items-center gap-2">
                <span>📜</span> పాలా వారి వివాహ ఆహ్వాన పత్రిక (Original Printed Card)
              </span>
              <button 
                onClick={() => setSelectedCard(null)}
                type="button"
                className="bg-[#FFFDF9] text-[#800020] hover:bg-[#FBF5B7] rounded-full px-3 py-1 text-xs font-bold shadow-md border border-[#D4AF37] transition-all cursor-pointer"
              >
                ✕ మూసివేయి (Close)
              </button>
            </div>

            {/* Crisp Printed Card Image Container */}
            <div
              className="relative w-full max-w-4xl max-h-[86vh] bg-white rounded-b-2xl overflow-auto p-2 sm:p-3 shadow-2xl border-b-2 border-x-2 border-[#D4AF37] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedCard}
                alt="Original Printed Wedding Invitation Card"
                className="w-full h-auto max-h-[82vh] object-contain rounded-xl shadow-md"
              />
            </div>
          </div>,
          document.body
        )}

        {/* Venue Information & Live Embedded Google Map */}
        <div className="bg-[#FFFDF9] p-4 sm:p-6 rounded-2xl border border-[#D4AF37]/40 shadow-md text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="w-6 h-6 text-[#800020] animate-bounce" />
            <h4 className="font-cinzel font-bold text-base sm:text-lg text-[#3B2A1A]">
              కళ్యాణ వేదిక చిరునామా & మ్యాప్
            </h4>
          </div>
          
          <p className="font-cormorant text-sm sm:text-base text-[#6B5038] font-bold max-w-md mx-auto">
            {venue}
          </p>

          {/* Live Google Map Interactive Frame */}
          <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden border-2 border-[#D4AF37]/60 shadow-inner bg-[#FAF6F0]">
            <iframe
              title="Google Map Venue Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent("Dr. K.S. Raju Function Hall, near Market Yard, Kumudavalli Road, Bhimavaram - 1")}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            />
            {/* Live GPS Badge Overlay */}
            <div className="absolute top-2 left-2 bg-[#800020]/90 text-[#FBF5B7] px-3 py-1 rounded-full text-[10px] font-bold tracking-wider flex items-center gap-1.5 backdrop-blur-sm border border-[#D4AF37]/60 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              📡 లైవ్ GPS లొకేషన్ యాక్టివ్
            </div>
          </div>

          <div className="pt-1 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleOpenDirections}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#800020] via-[#A01030] to-[#800020] text-[#FBF5B7] text-xs sm:text-sm font-bold tracking-widest uppercase shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all border border-[#D4AF37] cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              🚀 లైవ్ గూగుల్ మ్యాప్స్ నేవిగేషన్ స్టార్ట్ చేయండి 📍
            </button>
          </div>
        </div>

        {/* Blessings & Regards */}
        <div className="pt-4 border-t border-[#D4AF37]/30 text-center space-y-2">
          <p className="font-cormorant italic text-sm text-[#7A5831] font-semibold">
            బంధుమిత్రులకు, శ్రేయోభిలాషులకు వినమ్రపూర్వక శుభాభినందనలు.
          </p>
          <p className="font-script text-2xl text-[#800020] font-bold">
            ఆహ్వానించువారు: బంధువులు & శ్రేయోభిలాషులు
          </p>
        </div>

      </div>
    </div>
  );
}


