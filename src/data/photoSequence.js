import coupleImg from '../assets/photos/couple.jpg';
import brideImg from '../assets/photos/bride.jpg';
import groomImg from '../assets/photos/groom.jpg';
import proposalImg from '../assets/photos/proposal.jpg';
import romanticImg from '../assets/photos/couple_romantic.jpg';
import engagementImg from '../assets/photos/engagement.jpg';

/**
 * photoSequence.js
 * 
 * Cinematic wedding introduction sequence with real photos & Telugu invitation details.
 */
export const photoSequence = [
  {
    id: 1,
    image: coupleImg,
    caption: "శ్రీరస్తు • శుభమస్తు • పెద్దల దివ్య ఆశీస్సులతో...",
    duration: 4200,
    transition: "fade-zoom-in"
  },
  {
    id: 2,
    image: brideImg,
    caption: "కళ్యాణ వధువు - చి||ల||సౌ|| మౌనిక B.Tech",
    duration: 3800,
    transition: "blur-reveal"
  },
  {
    id: 3,
    image: groomImg,
    caption: "కళ్యాణ వరుడు - చి|| వీరేంద్ర కుమార్ B.Tech",
    duration: 3800,
    transition: "slide-up"
  },
  {
    id: 4,
    image: proposalImg,
    caption: "రెండు మనసుల అనురాగబంధం... ఏడు అడుగుల పవిత్ర బంధం",
    duration: 4000,
    transition: "fade-zoom-in"
  },
  {
    id: 5,
    image: engagementImg,
    caption: "రెండు కుటుంబాల మధురమైన వేడుక",
    duration: 3800,
    transition: "zoom-out"
  },
  {
    id: 6,
    image: romanticImg,
    caption: "రెండు మనసులు, రెండు కుటుంబాల పవిత్రమైన బంధానికి శుభారంభం",
    duration: 4200,
    transition: "fade-zoom-in"
  }
];

// Configurable Couple & Wedding Event Information in Telugu
export const weddingInfo = {
  brideName: "చి||ల||సౌ|| మౌనిక",
  brideTitle: "B.Tech",
  groomName: "చి|| వీరేంద్ర కుమార్",
  groomTitle: "B.Tech",
  brotherGreeting: "మా అక్క బావ పెళ్ళి వేడుకలో సందడి చేద్దాం రండి రారండి! - మీ.... రామ్ చరణ్ 💐",
  weddingDate: "30 • ఆగస్టు • 2026 (ఆదివారం)",
  blessingText: "మా ద్వారకా తిరుమల వేంకటేశ్వరస్వామి దివ్య ఆశీస్సులతో...",
  emotionalLine: "రెండు మనసులు, రెండు కుటుంబాల పవిత్రమైన బంధానికి మధురమైన శుభారంభం.",
  venue: "డా|| కె.యస్.రాజు ఫంక్షన్ హాల్ నందు, మార్కెట్ యార్డ్ దగ్గర, కుముదవల్లి రోడ్, భీమవరం - 1",
  muhurthamTime: "30-08-2026 ఆదివారం రాత్రి గం. 11-31 నిమిషాలకు (సుముహూర్తం)",
  dinnerTime: "30-08-2026 ఆదివారం ఉదయం గం. 11-00 ల నుండి (శుభ విందు)",
  dinnerVenue: "మా స్వగృహము నుండి, బాలేపల్లి, వీరవాసరం మండలం",
  brideParents: "శ్రీ పాలా వెంకటాచలం - శ్రీమతి జయలక్ష్మి",
  groomParents: "శ్రీ దూనబోయిన వెంకటేశ్వరరావు - శ్రీమతి నాగ లీలా వరలక్ష్మి",
  contactPhone1: "9866131865",
  contactPhone2: "6281256557",
};



