// key: [English, Sinhala]
const text = {
    signIn: ["Sign in", "පිවිසෙන්න"], signOut: ["Sign out", "ඉවත් වන්න"], email: ["Email", "විද්‍යුත් තැපෑල"],
    password: ["Password", "මුරපදය"], name: ["Name", "නම"], role: ["Role", "භූමිකාව"], type: ["Type", "වර්ගය"],
    category: ["Category", "ප්‍රවර්ගය"], unit: ["Unit", "ඒකකය"], building: ["Building", "ගොඩනැගිල්ල"],
    location: ["Location", "ස්ථානය"], item: ["Item", "භාණ්ඩය"], quantity: ["Quantity", "ප්‍රමාණය"],
    from: ["From", "සිට"], to: ["To", "වෙත"], user: ["Location manager", "ස්ථාන කළමනාකරු"],
    inventory: ["Inventory", "තොග"], totals: ["Totals", "මුළු එකතුව"], receipts: ["Receive stock", "තොග ලබා ගැනීම"],
    transfers: ["Transfer stock", "තොග මාරු කිරීම"], buildings: ["Add building", "ගොඩනැගිල්ලක් එක් කරන්න"],
    locations: ["Add location", "ස්ථානයක් එක් කරන්න"], items: ["Add item", "භාණ්ඩයක් එක් කරන්න"],
    users: ["Add user", "පරිශීලකයෙක් එක් කරන්න"], assignments: ["Assign manager", "කළමනාකරුවෙකු පත් කරන්න"],
    save: ["Save", "සුරකින්න"], saved: ["Saved", "සුරකින ලදී"], empty: ["No stock recorded yet.", "තවම තොග සටහන් කර නැත."],
    ADMIN: ["Administrator", "පරිපාලක"], PRINCIPAL: ["Principal", "විදුහල්පති"],
    LOCATION_MANAGER: ["Location manager", "ස්ථාන කළමනාකරු"], STAFF: ["Staff member", "කාර්ය මණ්ඩල සාමාජික"],
    badLogin: ["Wrong email or password.", "විද්‍යුත් තැපෑල හෝ මුරපදය වැරදියි."],
    invalid: ["Check the values and try again.", "ඇතුළත් කළ අගයන් පරීක්ෂා කර නැවත උත්සාහ කරන්න."],
    duplicate: ["This record already exists.", "මෙම වාර්තාව දැනටමත් පවතී."],
    noStock: ["Not enough stock at the source.", "මූල ස්ථානයේ ප්‍රමාණවත් තොග නැත."],
    forbidden: ["You do not have permission.", "ඔබට අවසර නැත."],
    server: ["Something went wrong. Try again.", "දෝෂයක් ඇති විය. නැවත උත්සාහ කරන්න."],
};
export const translator = (lang) => (key) => text[key]?.[lang === "si" ? 1 : 0] ?? key;
