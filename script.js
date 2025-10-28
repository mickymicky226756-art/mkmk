// Firebase ውቅር እና ማስጀመሪያ ኮድ (ከindex.html ስክሪፕት መለያዎች ጋር የሚጣጣም)

// የእርስዎ የድር መተግበሪያ Firebase ውቅር
const firebaseConfig = {
    apiKey: "AIzaSyCa9NqS9LdL0FvdYoCWuSbCzvrmgPJ_fHs",
    authDomain: "agrochem-investment.firebaseapp.com",
    projectId: "agrochem-investment",
    storageBucket: "agrochem-investment.firebasestorage.app",
    messagingSenderId: "936499881703",
    appId: "1:936499881703:web:26c11be122d7c19c962442",
    measurementId: "G-R3S0ZZ9SPE"
};

// Firebase App ማስጀመር
// የ`firebase` ዓለም አቀፍ ነገር (global object) የሚገኘው በ`index.html` ውስጥ ባሉ የስክሪፕት መለያዎች ምክንያት ነው።
const app = firebase.initializeApp(firebaseConfig);

// Firestore (የመረጃ ቋት) እና Auth (የተጠቃሚ ማረጋገጫ) ማስጀመር
const db = app.firestore();
const auth = app.auth(); 
// ለAnalytics (ምርመራ) የ`getAnalytics` ጥሪ በv8 SDK ውስጥ `firebase.analytics()` በመጠቀም ተተካ።
// የanalytics አብዛኛውን ጊዜ በምርት ላይ ብቻ ስለሚያስፈልግ ለጊዜው አስወግጄዋለሁ።


// =======================================================================
// እዚህ ላይ የእርስዎ የአፕሊኬሽን ስራዎች ይቀጥላሉ።
// =======================================================================

// ለምሳሌ፣ የFirestore ማጣቀሻዎችን ለመጠቀም የሚያስችሉ ተግባራት እዚህ ይገባሉ፡
// function getUserRef(userId) {
//     return db.collection('users').doc(userId);
// }

console.log("Firebase በተሳካ ሁኔታ ተጀምሯል! የFirestore እና Auth አገልግሎቶች ዝግጁ ናቸው።");


// የቀሩት የአፕሊኬሽን ስራዎች (እንደ login/register, dashboard management, 
// deposit/withdraw functions, admin logic, ወዘተ) ከ`index.html` ወደዚህ ፋይል 
// መዛወር አለባቸው።

