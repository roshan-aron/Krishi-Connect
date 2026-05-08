// Comprehensive Indian location database: States → Districts → Villages/Towns
// Format: "Village/Town, District, State"

export const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat",
  "Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh",
  "Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal","Delhi","Chandigarh","Puducherry","Jammu & Kashmir","Ladakh",
  "Andaman & Nicobar Islands","Dadra & Nagar Haveli","Lakshadweep",
];

interface DistrictData { district: string; state: string; places: string[]; }

const DATA: DistrictData[] = [
  // ─── Maharashtra ──────────────────────────────
  { district:"Nashik", state:"Maharashtra", places:["Igatpuri","Sinnar","Dindori","Peth","Trimbakeshwar","Yeola","Niphad","Chandwad","Deola","Surgana","Kalwan","Baglan","Malegaon","Satana","Devgad"] },
  { district:"Pune", state:"Maharashtra", places:["Baramati","Junnar","Shirur","Indapur","Daund","Bhor","Mulshi","Velhe","Maval","Khed","Ambegaon","Haveli","Purandar","Rajgurunagar"] },
  { district:"Ahmednagar", state:"Maharashtra", places:["Shrirampur","Rahata","Sangamner","Kopargaon","Shrigonda","Parner","Pathardi","Newasa","Rahuri","Akole","Jamkhed","Karjat"] },
  { district:"Satara", state:"Maharashtra", places:["Karad","Wai","Mahabaleshwar","Patan","Jawali","Koregaon","Phaltan","Khandala","Man","Khatav"] },
  { district:"Solapur", state:"Maharashtra", places:["Pandharpur","Barshi","Akkalkot","Mangalvedhe","Mohol","Madha","Karmala","Sangola","Malshiras"] },
  { district:"Kolhapur", state:"Maharashtra", places:["Ichalkaranji","Jaysingpur","Kagal","Hatkanangale","Shirol","Panhala","Shahuwadi","Radhanagari","Gadhinglaj","Chandgad","Ajra","Bavda"] },
  { district:"Nagpur", state:"Maharashtra", places:["Kamptee","Hingna","Katol","Narkhed","Savner","Parseoni","Ramtek","Mouda","Umred","Kuhi","Bhiwapur","Mauda"] },
  { district:"Aurangabad", state:"Maharashtra", places:["Paithan","Kannad","Khuldabad","Sillod","Vaijapur","Gangapur","Phulambri"] },
  { district:"Amravati", state:"Maharashtra", places:["Achalpur","Morshi","Warud","Daryapur","Anjangaon","Chandur","Bhatkuli","Nandgaon","Chikhaldara","Dharni"] },
  { district:"Mumbai", state:"Maharashtra", places:["Andheri","Bandra","Borivali","Dadar","Goregaon","Kurla","Malad","Thane","Navi Mumbai","Panvel","Kalyan","Dombivli","Mira Road","Virar","Vasai"] },
  // ─── Punjab ───────────────────────────────────
  { district:"Ludhiana", state:"Punjab", places:["Khanna","Jagraon","Samrala","Raikot","Payal","Doraha","Machhiwara","Sudhar","Mullanpur","Sahnewal"] },
  { district:"Amritsar", state:"Punjab", places:["Tarn Taran","Ajnala","Baba Bakala","Jandiala Guru","Majitha","Rayya","Attari","Lopoke","Chogawan","Verka"] },
  { district:"Jalandhar", state:"Punjab", places:["Phillaur","Nakodar","Shahkot","Adampur","Kartarpur","Nurmahal","Goraya","Bhogpur","Lohian","Mehatpur"] },
  { district:"Patiala", state:"Punjab", places:["Rajpura","Nabha","Samana","Patran","Ghanaur","Sanaur","Shutrana","Banur","Ghagga"] },
  { district:"Bathinda", state:"Punjab", places:["Rampura","Maur","Talwandi Sabo","Goniana","Phul","Sangat","Nathana","Bhucho"] },
  { district:"Sangrur", state:"Punjab", places:["Malerkotla","Barnala","Dhuri","Sunam","Moonak","Lehragaga","Ahmedgarh","Longowal"] },
  // ─── Uttar Pradesh ────────────────────────────
  { district:"Lucknow", state:"Uttar Pradesh", places:["Mohanlalganj","Bakshi Ka Talab","Malihabad","Chinhat","Itaunja","Kakori","Sarojininagar","Gosaiganj"] },
  { district:"Agra", state:"Uttar Pradesh", places:["Fatehpur Sikri","Kiraoli","Etmadpur","Bah","Khandauli","Fatehabad","Shamshabad","Achhnera","Jaitpur Kalan"] },
  { district:"Varanasi", state:"Uttar Pradesh", places:["Ramnagar","Pindra","Chiraigaon","Sewapuri","Kashi Vidyapith","Cholapur","Araziline","Harhua"] },
  { district:"Kanpur", state:"Uttar Pradesh", places:["Bilhaur","Ghatampur","Bhitargaon","Derapur","Akbarpur","Kalyanpur","Sarsaul","Chaubepur"] },
  { district:"Meerut", state:"Uttar Pradesh", places:["Sardhana","Mawana","Daurala","Hastinapur","Parikshitgarh","Jani","Rajpura","Machhra"] },
  { district:"Bareilly", state:"Uttar Pradesh", places:["Aonla","Baheri","Nawabganj","Fatehganj","Mirganj","Ramnagar","Meerganj","Shergarh"] },
  { district:"Allahabad", state:"Uttar Pradesh", places:["Phulpur","Soraon","Handia","Karchana","Meja","Bara","Koraon","Shankargarh"] },
  // ─── Gujarat ──────────────────────────────────
  { district:"Ahmedabad", state:"Gujarat", places:["Dhandhuka","Dholka","Sanand","Bavla","Viramgam","Detroj","Mandal","Ranpur","Barwala","Daskroi"] },
  { district:"Surat", state:"Gujarat", places:["Bardoli","Olpad","Kamrej","Palsana","Mangrol","Umarpada","Mandvi","Mahuva","Chorasi","Choryasi"] },
  { district:"Rajkot", state:"Gujarat", places:["Gondal","Jetpur","Dhoraji","Upleta","Jasdan","Wankaner","Morbi","Paddhari","Vinchhiya","Kotda Sangani"] },
  { district:"Vadodara", state:"Gujarat", places:["Savli","Waghodia","Padra","Dabhoi","Karjan","Sinor","Nasvadi","Sankheda","Chhota Udepur"] },
  { district:"Anand", state:"Gujarat", places:["Petlad","Borsad","Khambhat","Sojitra","Tarapur","Umreth","Anklav"] },
  // ─── Karnataka ────────────────────────────────
  { district:"Bengaluru Rural", state:"Karnataka", places:["Doddaballapura","Devanahalli","Nelamangala","Hoskote","Anekal","Chandapura","Ramanagara","Kanakapura"] },
  { district:"Mysuru", state:"Karnataka", places:["Nanjangud","Hunsur","Periyapatna","Tirumakudalu","Heggadadevankote","Chamundi","Srirangapatna"] },
  { district:"Hubballi-Dharwad", state:"Karnataka", places:["Kundgol","Navalgund","Kalaghatgi","Annigeri","Hubli","Dharwad"] },
  { district:"Belgaum", state:"Karnataka", places:["Gokak","Chikkodi","Athani","Raibag","Saundatti","Ramdurg","Khanapur","Bailhongal","Nippani"] },
  { district:"Shimoga", state:"Karnataka", places:["Bhadravathi","Sagar","Tirthahalli","Hosanagara","Shikaripura","Sorab"] },
  // ─── Tamil Nadu ───────────────────────────────
  { district:"Chennai", state:"Tamil Nadu", places:["Tambaram","Avadi","Ambattur","Porur","Guindy","Sholinganallur","Perungudi","Velachery","Chromepet","Pallavaram"] },
  { district:"Coimbatore", state:"Tamil Nadu", places:["Pollachi","Mettupalayam","Sulur","Annur","Kinathukadavu","Madukkarai","Valparai","Karamadai"] },
  { district:"Madurai", state:"Tamil Nadu", places:["Melur","Usilampatti","Vadipatti","Thirumangalam","Peraiyur","Sedapatti","Kallikudi"] },
  { district:"Salem", state:"Tamil Nadu", places:["Attur","Mettur","Omalur","Edappadi","Yercaud","Vazhapadi","Sangagiri","Mecheri"] },
  { district:"Tirupur", state:"Tamil Nadu", places:["Palladam","Kangeyam","Udumalpet","Dharapuram","Avinashi","Madathukulam","Uthukuli"] },
  // ─── Telangana ────────────────────────────────
  { district:"Hyderabad", state:"Telangana", places:["Secunderabad","Kukatpally","Miyapur","Uppal","LB Nagar","Shamshabad","Medchal","Kompally","Boduppal"] },
  { district:"Warangal", state:"Telangana", places:["Hanamkonda","Jangaon","Mahabubabad","Narsampet","Parkal","Station Ghanpur","Dornakal"] },
  { district:"Nizamabad", state:"Telangana", places:["Bodhan","Armoor","Kamareddy","Banswada","Yellareddy","Bheemgal","Machareddy","Navipet"] },
  { district:"Karimnagar", state:"Telangana", places:["Jagtial","Peddapalli","Sircilla","Koratla","Metpally","Huzurabad","Choppadandi","Sultanabad"] },
  // ─── Andhra Pradesh ───────────────────────────
  { district:"Guntur", state:"Andhra Pradesh", places:["Tenali","Bapatla","Narasaraopet","Macherla","Mangalagiri","Sattenapalli","Vinukonda","Ponnur","Piduguralla"] },
  { district:"Vijayawada", state:"Andhra Pradesh", places:["Nuzvid","Gannavaram","Mylavaram","Nandigama","Gudivada","Kaikalur","Machilipatnam","Tiruvuru"] },
  { district:"Visakhapatnam", state:"Andhra Pradesh", places:["Anakapalli","Narsipatnam","Chodavaram","Yelamanchili","Bheemunipatnam","Pendurthi","Padmanabham"] },
  { district:"Kurnool", state:"Andhra Pradesh", places:["Nandyal","Adoni","Yemmiganur","Dhone","Nandikotkur","Atmakur","Pattikonda","Mantralayam"] },
  // ─── Rajasthan ────────────────────────────────
  { district:"Jaipur", state:"Rajasthan", places:["Amber","Sanganer","Chaksu","Jamwa Ramgarh","Kotputli","Shahpura","Chomu","Bassi","Phulera","Viratnagar"] },
  { district:"Jodhpur", state:"Rajasthan", places:["Bilara","Phalodi","Shergarh","Bhopalgarh","Osian","Pipar","Balesar","Luni","Mandore"] },
  { district:"Udaipur", state:"Rajasthan", places:["Salumbar","Kherwara","Gogunda","Girwa","Mavli","Vallabhnagar","Jhadol","Rishabhdeo","Sarada"] },
  { district:"Kota", state:"Rajasthan", places:["Ramganj Mandi","Sangod","Ladpura","Itawa","Digod","Pipalda","Sultanpur"] },
  // ─── Madhya Pradesh ───────────────────────────
  { district:"Bhopal", state:"Madhya Pradesh", places:["Berasia","Sehore","Huzur","Phanda","Misrod","Kolar","Ratibad"] },
  { district:"Indore", state:"Madhya Pradesh", places:["Mhow","Depalpur","Sanwer","Hatod","Rau","Betma","Manpur","Sawer"] },
  { district:"Gwalior", state:"Madhya Pradesh", places:["Morar","Dabra","Bhitarwar","Pichhore","Ghatigaon","Bilaua"] },
  { district:"Jabalpur", state:"Madhya Pradesh", places:["Sihora","Katni","Patan","Shahpura","Kundam","Barela","Panagar","Majholi"] },
  // ─── Bihar ────────────────────────────────────
  { district:"Patna", state:"Bihar", places:["Danapur","Phulwari","Maner","Bikram","Masaurhi","Barh","Mokama","Fatuha","Bakhtiarpur","Khusrupur"] },
  { district:"Gaya", state:"Bihar", places:["Bodhgaya","Tekari","Sherghati","Atri","Barachatti","Dobhi","Paraiya","Wazirganj"] },
  { district:"Muzaffarpur", state:"Bihar", places:["Saraiya","Motipur","Kanti","Paroo","Sahebganj","Bochahan","Kurhani","Marwan"] },
  { district:"Bhagalpur", state:"Bihar", places:["Naugachhia","Bihpur","Kahalgaon","Sultanganj","Sabour","Jagdishpur","Pirpainti"] },
  // ─── West Bengal ──────────────────────────────
  { district:"Kolkata", state:"West Bengal", places:["Howrah","Baranagar","Salt Lake","Rajarhat","Dum Dum","Behala","Tollygunge","Jadavpur","Baruipur","New Town"] },
  { district:"Siliguri", state:"West Bengal", places:["Jalpaiguri","Mal","Nagrakata","Dhupguri","Maynaguri","Matiali","Rajganj"] },
  { district:"Burdwan", state:"West Bengal", places:["Asansol","Durgapur","Raniganj","Memari","Kalna","Jamalpur","Raina","Galsi","Manteswar"] },
  // ─── Odisha ───────────────────────────────────
  { district:"Bhubaneswar", state:"Odisha", places:["Jatni","Pipili","Khurda","Balianta","Balipatna","Begunia","Tangi","Bolgarh"] },
  { district:"Cuttack", state:"Odisha", places:["Choudwar","Athagarh","Baramba","Banki","Niali","Salepur","Mahanga","Narsinghpur"] },
  // ─── Kerala ───────────────────────────────────
  { district:"Thiruvananthapuram", state:"Kerala", places:["Neyyattinkara","Attingal","Nedumangad","Varkala","Chirayinkeezhu","Kattakada","Pothencode"] },
  { district:"Kochi", state:"Kerala", places:["Aluva","Angamaly","Perumbavoor","Muvattupuzha","Kothamangalam","Thrippunithura","Kalamassery","North Paravur"] },
  { district:"Kozhikode", state:"Kerala", places:["Vatakara","Koyilandy","Feroke","Ramanattukara","Perambra","Koduvally","Thamarassery","Balussery"] },
  // ─── Haryana ──────────────────────────────────
  { district:"Hisar", state:"Haryana", places:["Hansi","Barwala","Adampur","Narnaund","Uklana","Bass","Agroha"] },
  { district:"Karnal", state:"Haryana", places:["Panipat","Assandh","Gharaunda","Indri","Nilokheri","Taraori","Nisang","Kunjpura"] },
  { district:"Rohtak", state:"Haryana", places:["Jhajjar","Meham","Kalanaur","Asthal Bohar","Dighal","Beri","Bahadurgarh"] },
  { district:"Gurugram", state:"Haryana", places:["Manesar","Sohna","Pataudi","Farukhnagar","Badshahpur","Wazirabad","Kadipur"] },
  // ─── Jharkhand ────────────────────────────────
  { district:"Ranchi", state:"Jharkhand", places:["Kanke","Namkum","Bundu","Tamar","Angara","Mandar","Ratu","Chanho","Khelari"] },
  { district:"Jamshedpur", state:"Jharkhand", places:["Gamharia","Jugsalai","Mango","Potka","Patamda","Musabani","Ghatshila","Chakulia"] },
  // ─── Chhattisgarh ─────────────────────────────
  { district:"Raipur", state:"Chhattisgarh", places:["Arang","Abhanpur","Tilda","Simga","Dharsiwa","Ater","Fingeshwar","Gariyaband"] },
  { district:"Bilaspur", state:"Chhattisgarh", places:["Masturi","Kota","Takhatpur","Lormi","Mungeli","Pendra","Marwahi"] },
  // ─── Assam ────────────────────────────────────
  { district:"Guwahati", state:"Assam", places:["Dispur","Nalbari","Barpeta","Rangia","Mirza","Palashbari","Hajo","Boko","Chaygaon"] },
  { district:"Jorhat", state:"Assam", places:["Titabar","Majuli","Mariani","Teok","Selenghat","Dhekiajuli"] },
  // ─── Uttarakhand ──────────────────────────────
  { district:"Dehradun", state:"Uttarakhand", places:["Rishikesh","Doiwala","Vikasnagar","Sahaspur","Mussoorie","Raipur","Herbertpur","Selaqui"] },
  { district:"Haridwar", state:"Uttarakhand", places:["Roorkee","Laksar","Jwalapur","Manglaur","Bhagwanpur","Narsan","Bahadrabad"] },
  // ─── Himachal Pradesh ─────────────────────────
  { district:"Shimla", state:"Himachal Pradesh", places:["Kufri","Theog","Rohru","Rampur","Narkanda","Jubbal","Kotkhai","Chopal"] },
  { district:"Kangra", state:"Himachal Pradesh", places:["Dharamshala","Palampur","Baijnath","Kangra","Nurpur","Jawali","Nagrota Bagwan","Shahpur"] },
  // ─── Goa ──────────────────────────────────────
  { district:"North Goa", state:"Goa", places:["Panaji","Mapusa","Bicholim","Ponda","Pernem","Sattari","Bardez","Tiswadi"] },
  { district:"South Goa", state:"Goa", places:["Margao","Vasco","Quepem","Sanguem","Canacona","Mormugao","Salcete"] },
];

// Build flat searchable list
let _flatList: string[] | null = null;

export function getLocationList(): string[] {
  if (_flatList) return _flatList;
  const list: string[] = [];
  // Add states
  STATES.forEach((s) => list.push(s));
  // Add district, state
  DATA.forEach((d) => {
    list.push(`${d.district}, ${d.state}`);
    // Add village/town, district, state
    d.places.forEach((p) => {
      list.push(`${p}, ${d.district}, ${d.state}`);
    });
  });
  _flatList = list;
  return list;
}

export function searchLocations(query: string, limit = 10): string[] {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  const list = getLocationList();
  const exact: string[] = [];
  const startsWith: string[] = [];
  const contains: string[] = [];
  for (const loc of list) {
    const lower = loc.toLowerCase();
    if (lower === q) { exact.push(loc); continue; }
    // Check if any part starts with query
    const parts = lower.split(",").map((p) => p.trim());
    if (parts.some((p) => p.startsWith(q))) { startsWith.push(loc); continue; }
    if (lower.includes(q)) { contains.push(loc); continue; }
  }
  return [...exact, ...startsWith, ...contains].slice(0, limit);
}
