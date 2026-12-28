// Floor plans and marker positions: readyormaps.com. Persons and objectives: readyornot.wiki.gg.
// Fills gaps in ron_maps.js. Superadmin edits and cloud data always win over these values.
export const RON_MAP_INTEL = {
 "ron_23mb": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/2_23_mb/23_mb_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/2_23_mb/23_mb_ground.webp",
    "planBUrl": "https://readyormaps.com/maps/2_23_mb/23_mb_ground.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2264815904170199210/6DFF0096C4DF8AA0AD86BB25F071D29E5AC49453/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2264815904170205094/8083E317B8A45F7FACD4B056BCBF7195AC5A18B1/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/2_23_mb/23_mb_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/2_23_mb/23_mb_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/2_23_mb/23_mb_floor1.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2264815904170244033/61A0F7E27DAE698123E4815202F967AAA06217D1/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2264815904170247693/2039B2AB7D2D46ADBF01285F07F9C3E77C31CC3D/"
    }
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/2_23_mb/23_mb_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/2_23_mb/23_mb_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/2_23_mb/23_mb_floor2.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2264815904170258537/EA24ECBF7FA903FB4445A914721E020F30B28FF2/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2264815904170261634/BCA78FBD84E39709224479625FAE856679962E2F/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 46.72,
    "y": 76.78,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/2_23_mb/23_Megabytes_a_Second_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Arrest Michael Williams",
    "name_de": "Michael Williams festnehmen",
    "desc": "Arrest Michael Williams",
    "floor": 2,
    "x": 42.35,
    "y": 38.38,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report the illegal server farm",
    "name_de": "Illegale Serverfarm melden",
    "desc": "Report the illegal server farm",
    "floor": 1,
    "x": 60.42,
    "y": 64.08,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Report the suspect's PC",
    "name_de": "PC des Verdächtigen melden",
    "desc": "Report the suspect's PC",
    "floor": 2,
    "x": 36.3,
    "y": 61.45,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj4",
    "type": "soft",
    "name": "Report photographic evidence",
    "name_de": "Fotobeweise melden",
    "desc": "Report photographic evidence",
    "floor": 2,
    "x": 41.76,
    "y": 62.61,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest Michael Williams",
   "Report the illegal server farm",
   "Report the suspect's PC",
   "Report photographic evidence"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Cassandra Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Cassandra_Williams.png/200px-Cassandra_Williams.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1980-02-10",
     "desc": "Mother of the suspect.",
     "desc_en": "Mother of the suspect.",
     "desc_de": "Mutter des Verdächtigen."
    },
    {
     "name": "Demarcus Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Demarcus_Williams.png/200px-Demarcus_Williams.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "N/A",
     "desc": "Younger brother of the suspect.",
     "desc_en": "Younger brother of the suspect.",
     "desc_de": "Jüngerer Bruder des Verdächtigen."
    }
   ],
   "suspects": [
    {
     "name": "Michael Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Michael_Williams.png/200px-Michael_Williams.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "2001-10-21",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/23_Megabytes_a_Second.png/300px-23_Megabytes_a_Second.png",
   "https://readyornot.wiki.gg/images/thumb/23mbs_server_room.png/357px-23mbs_server_room.png"
  ],
  "situation_de": "Ein Anrufer gibt an, seine Mutter getötet zu haben und seinen jüngeren Bruder in einer Wohnung festzuhalten. Der Kontakt ist abgebrochen.",
  "suspects_de": "Michael Williams, vermutlich bewaffnet. Er nutzt die Wohnungen 13, 14 und 15."
 },
 "ron_twisted": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/3_213_park/213_park_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/3_213_park/213_park_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639825697325/D4A7C16A304B2267FABACF7D12911D168F9AE64B/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639825725678/FAD938AFDD4A99BF486EBF7A4C8D933377EE83E0/"
    }
   },
   {
    "name": "Underground",
    "name_de": "Untergeschoss",
    "url": "https://readyormaps.com/maps/3_213_park/213_park_underground.webp",
    "planAUrl": "https://readyormaps.com/maps/3_213_park/213_park_underground.webp",
    "planBUrl": "https://readyormaps.com/maps/3_213_park/213_park_underground.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639825693117/39C2DE5C813F8EC874079757ABDFF8D795604F6C/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639825722462/5CB61C0BC5B57E3A8503A4F4961A2B0A00384111/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/3_213_park/213_park_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/3_213_park/213_park_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639825700094/8F53E89A215C7ECFEAF29A5415969669148FD728/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639825727984/29F0EC5A495D10219497A8A9D895E32895829E6B/"
    }
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/3_213_park/213_park_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/3_213_park/213_park_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/3_213_park/213_park_floor2.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639825702324/1747A1902408511D0EB3AB6D4850A2177CFCA849/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639825729878/6EADA3EB610B2AF064C295F2B35BA19985BF01E3/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 40.17,
    "y": 64.15,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/3_213_park/213_Park_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Locate 2 meth laboratories (1)",
    "name_de": "2 Meth-Labore finden (1)",
    "desc": "Locate 2 meth laboratories (1)",
    "floor": 0,
    "x": 61.68,
    "y": 41.15,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Locate 2 meth laboratories (2)",
    "name_de": "2 Meth-Labore finden (2)",
    "desc": "Locate 2 meth laboratories (2)",
    "floor": 0,
    "x": 57.1,
    "y": 32.26,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-3",
    "type": "main",
    "name": "Locate 2 meth laboratories (3)",
    "name_de": "2 Meth-Labore finden (3)",
    "desc": "Locate 2 meth laboratories (3)",
    "floor": 0,
    "x": 57.48,
    "y": 29.5,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-4",
    "type": "main",
    "name": "Locate 2 meth laboratories (4)",
    "name_de": "2 Meth-Labore finden (4)",
    "desc": "Locate 2 meth laboratories (4)",
    "floor": 2,
    "x": 62.98,
    "y": 42.04,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-5",
    "type": "main",
    "name": "Locate 2 meth laboratories (5)",
    "name_de": "2 Meth-Labore finden (5)",
    "desc": "Locate 2 meth laboratories (5)",
    "floor": 2,
    "x": 56.18,
    "y": 45.63,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "main",
    "name": "Locate the meth storage",
    "name_de": "Meth-Lager finden",
    "desc": "Locate the meth storage",
    "floor": 2,
    "x": 41.81,
    "y": 58.78,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Report the hidden money cache",
    "name_de": "Verstecktes Geld melden",
    "desc": "Report the hidden money cache",
    "floor": 2,
    "x": 43.15,
    "y": 52.43,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj4",
    "type": "soft",
    "name": "Find the incapacitated child",
    "name_de": "Handlungsunfähiges Kind finden",
    "desc": "Find the incapacitated child",
    "floor": 2,
    "x": 40.13,
    "y": 49.44,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest 2 suspects",
   "Locate 2 meth laboratories",
   "Locate the meth storage",
   "Report the hidden money cache",
   "Find the incapacitated child"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "John Doe",
     "image": "https://readyornot.wiki.gg/images/thumb/John_Doe.png/200px-John_Doe.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "N/A",
     "desc": "Handles interrogations for the gang.",
     "desc_en": "Handles interrogations for the gang.",
     "desc_de": "Führt Verhöre für die Gang durch."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/213_Park_Homes_location.png",
   "https://readyornot.wiki.gg/images/thumb/Undercover_Photo.png/300px-Undercover_Photo.png",
   "https://readyornot.wiki.gg/images/thumb/Bodycam_Image.png/300px-Bodycam_Image.png"
  ],
  "situation_de": "Ein Zeuge verweist auf eine Meth-Produktion der Los Locos in zwei Häusern, die durch Tunnel verbunden sind.",
  "suspects_de": "Unberechenbare, möglicherweise bewaffnete Verdächtige. Ein nur als John Doe bekannter Vollstrecker könnte vor Ort sein."
 },
 "ron_spider": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/The_Spider_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639831508180/FF503D42F7CAA266B8BA1DE77CAF9A0A688377A5/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639831519765/7D758F906E6980FBFC8D5DDF30C60CFD3061E955/"
    }
   },
   {
    "name": "Roof",
    "name_de": "Dach",
    "url": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_floor1.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639831512057/E9D295591E7981C17921D60045C5D91F4193CC9D/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639831521314/42590A14DED79F1EB292263AA0D9BD284512CA72/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 44.41,
    "y": 32.18,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Apprehend George Brixley",
    "name_de": "George Brixley festnehmen",
    "desc": "Apprehend George Brixley",
    "floor": 0,
    "x": 61.47,
    "y": 57.21,
    "icon": "target",
    "color": "bg-red-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Apprehend George Brixley"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Staff",
     "image": "https://readyornot.wiki.gg/images/thumb/Potential_Civilians.png/200px-Potential_Civilians.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "Usually near the reception.",
     "desc_en": "Usually near the reception.",
     "desc_de": "Meist am Empfang."
    }
   ],
   "suspects": [
    {
     "name": "George Brixley",
     "image": "https://readyornot.wiki.gg/images/thumb/Brixley_Briefing_Photo.png/200px-Brixley_Briefing_Photo.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1984-11-20",
     "desc": "Use less-lethal tools before he can harm himself.",
     "desc_en": "Use less-lethal tools before he can harm himself.",
     "desc_de": "Nichttödliche Mittel einsetzen, bevor er sich selbst verletzt."
    },
    {
     "name": "Hired guards",
     "image": "https://readyornot.wiki.gg/images/thumb/Unknown_Suspects_The_Spider.png/200px-Unknown_Suspects_The_Spider.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "Some are disguised.",
     "desc_en": "Some are disguised.",
     "desc_de": "Einige sind getarnt."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Agency_preview.png/300px-Agency_preview.png",
   "https://readyornot.wiki.gg/images/thumb/CCTV_Photo_The_Spider.png/300px-CCTV_Photo_The_Spider.png"
  ],
  "situation_de": "Vollstreckung eines Haftbefehls in einer Talentagentur, die mit einem Ausbeutungsring in Verbindung steht. Der Inhaber hat sich verschanzt.",
  "suspects_de": "George Brixley ist ehemaliger Offizier der Army Signal Corps mit Waffenausbildung. Mehrere angeheuerte Wachen sind vor Ort."
 },
 "ron_lethal": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/T_ridgeline_map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2321111444190764112/2CA03BA4A18BE20974F1CC847408CBA0CD83C5C2/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2321111444190795852/42E083052B442009048C36A6CEC2CFD5EB863BA1/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor1.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2321111444190779422/825199191D54F5741E108D0B2838D7B9907AF594/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2321111444190800301/D9F2C1862E58FB285885F57FC821E57A0DD7DA65/"
    }
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor2.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2321111444190784198/B92204B795EDF865ADFD1EEDD406DE9DA7D3E11F/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2321111444190807314/815B5E49E20DFFD9BA4A4358BC9DA9B2889EF184/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 48.57,
    "y": 88.65,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Arrest Gerard Scott",
    "name_de": "Gerard Scott festnehmen",
    "desc": "Arrest Gerard Scott",
    "floor": 0,
    "x": 50.17,
    "y": 52.13,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report stolen federal documents",
    "name_de": "Gestohlene Bundesakten melden",
    "desc": "Report stolen federal documents",
    "floor": 1,
    "x": 46.18,
    "y": 71.03,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Arrest Gerard Scott",
   "Report stolen federal documents"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Gerard Scott",
     "image": "https://readyornot.wiki.gg/images/thumb/Ridgeline_SuspectBrief.png/200px-Ridgeline_SuspectBrief.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Wears a ghillie hood.",
     "desc_en": "Wears a ghillie hood.",
     "desc_de": "Trägt eine Ghillie-Kapuze."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/T_Ridgeline_Image.png/300px-T_Ridgeline_Image.png",
   "https://readyornot.wiki.gg/images/thumb/Ridgeline_LStoday.png/300px-Ridgeline_LStoday.png",
   "https://readyornot.wiki.gg/images/thumb/Ridgeline_TV.png/300px-Ridgeline_TV.png"
  ],
  "situation_de": "Nach einem Hinterhalt auf Beamte in East Makade floh der Täter in seine Hütte. Dort wird der Haftbefehl vollstreckt.",
  "suspects_de": "Gerard Scott, 55, früherer USIA-Analyst, mit Sturmgewehr bewaffnet. Zwei Komplizen."
 },
 "ron_ides": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/6_brisa_cove/brisa_cove_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/6_brisa_cove/brisa_cove_ground.webp",
    "planBUrl": "https://readyormaps.com/maps/6_brisa_cove/brisa_cove_ground.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2381909639806192656/B896EE8707C8E781ABDA50AFDD26BC17EEE2BA1E/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2381909639806198520/A58CF46D29EA3886B24C6802AF57A0990AE74828/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Fire exit",
    "name_de": "Notausgang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 51.45,
    "y": 70.77,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Residential staircase",
    "name_de": "Treppenhaus",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 39.27,
    "y": 28.08,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Locate the sniper rifle in room 1204",
    "name_de": "Scharfschützengewehr in Zimmer 1204 finden",
    "desc": "Locate the sniper rifle in room 1204",
    "floor": 0,
    "x": 60.67,
    "y": 72,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "main",
    "name": "Locate the sniper rifle in room 1201",
    "name_de": "Scharfschützengewehr in Zimmer 1201 finden",
    "desc": "Locate the sniper rifle in room 1201",
    "floor": 0,
    "x": 41.39,
    "y": 27.48,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj3",
    "type": "main",
    "name": "Find the music producer",
    "name_de": "Musikproduzenten finden",
    "desc": "Find the music producer",
    "floor": 0,
    "x": 50.67,
    "y": 36.14,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj4",
    "type": "main",
    "name": "Find the retired navy officer",
    "name_de": "Pensionierten Marineoffizier finden",
    "desc": "Find the retired navy officer",
    "floor": 0,
    "x": 61.22,
    "y": 52.28,
    "icon": "target",
    "color": "bg-red-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest 3 suspects",
   "Locate the sniper rifle in room 1204",
   "Locate the sniper rifle in room 1201",
   "Find the music producer",
   "Find the retired navy officer"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Laurie Bower",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Laurie.png/200px-Penthouse_Laurie.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Tall",
     "dob": "1966-08-22",
     "desc": "Music producer, apartment 1202.",
     "desc_en": "Music producer, apartment 1202.",
     "desc_de": "Musikproduktion, Apartment 1202."
    },
    {
     "name": "David Sfarlenn",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Sailor.png/200px-Penthouse_Sailor.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1957-02-02",
     "desc": "Retired navy officer, apartment 1203.",
     "desc_en": "Retired navy officer, apartment 1203.",
     "desc_de": "Pensionierter Marineoffizier, Apartment 1203."
    },
    {
     "name": "Barbara Penshaw",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Wife.png/200px-Penthouse_Wife.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1965-05-02",
     "desc": "Lives in apartment 1204.",
     "desc_en": "Lives in apartment 1204.",
     "desc_de": "Wohnt in Apartment 1204."
    },
    {
     "name": "Erik Penshaw",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Husband.png/200px-Penthouse_Husband.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1963-02-06",
     "desc": "Lives in apartment 1204.",
     "desc_en": "Lives in apartment 1204.",
     "desc_de": "Wohnt in Apartment 1204."
    }
   ],
   "suspects": [
    {
     "name": "The Left Behind",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_SuspectBrief.png/200px-Penthouse_SuspectBrief.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/T_Penthouse_image.png"
  ],
  "situation_de": "Nach einem Anschlag auf Senator Fremont halten Militante den 12. Stock der Brisa-Cove-Apartments und mehrere Bewohner fest.",
  "suspects_de": "The Left Behind, vermutlich Veteranen mit Schutzwesten, modifizierten Gewehren und M249-Maschinengewehren."
 },
 "ron_sinuous": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/7_mindjot/mindjot_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/7_mindjot/mindjot_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2321111679716586474/19356D2F3977357F557DAAEF3DA9935B55206F4A/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2321111679716603109/6029AB2A0050689AE15F087018C2DB8C6A9014A8/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/7_mindjot/mindjot_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/7_mindjot/mindjot_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/7_mindjot/mindjot_floor1.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2467482652846216480/AF3D0B20181007C0F6732EA9E30AF1F7B8D89C79/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2467482652846083878/4EA69E09B9B6AF0BFAAB5E4FC8F29212E44D2405/"
    }
   },
   {
    "name": "Roof",
    "name_de": "Dach",
    "url": "https://readyormaps.com/maps/7_mindjot/mindjot_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/7_mindjot/mindjot_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/7_mindjot/mindjot_floor2.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2321111679716596978/CC1EEA091554DB46FD6FE662784BA7EC71E7CC2E/",
     "Plan Blue2": "https://images.steamusercontent.com/ugc/2321111679716609504/15E73113814EA057AF0F89710210F7AF573AF358/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 48.24,
    "y": 67.39,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/7_mindjot/mindjot_preview.webp"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Mindjot staff",
     "image": "https://readyornot.wiki.gg/images/thumb/Mindjot_Staff.png/200px-Mindjot_Staff.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "Skeleton crew on night shift.",
     "desc_en": "Skeleton crew on night shift.",
     "desc_de": "Notbesetzung in der Nachtschicht."
    }
   ],
   "suspects": [
    {
     "name": "Mindjot Security",
     "image": "https://readyornot.wiki.gg/images/thumb/Mindjot_Security.png/200px-Mindjot_Security.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/Sinuous_Trail.png"
  ],
  "situation_de": "Durchsuchung eines Rechenzentrums, dessen Server in einem Ausbeutungsverfahren aufgetaucht sind.",
  "suspects_de": "Schwer bewaffneter privater Sicherheitsdienst, nervös nach Überfällen durch falsche Polizisten."
 },
 "ron_ends": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2321112186416420321/83F68B44258BAE897131BC5099852567A1C71064/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor1.webp"
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor2.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Street",
    "name_de": "Straße",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 36.5,
    "y": 14.48,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Beach",
    "name_de": "Strand",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 66.26,
    "y": 95.18,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Locate the weapon workshop",
    "name_de": "Waffenwerkstatt finden",
    "desc": "Locate the weapon workshop",
    "floor": 2,
    "x": 45.71,
    "y": 23.67,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report the bag of money",
    "name_de": "Geldtasche melden",
    "desc": "Report the bag of money",
    "floor": 1,
    "x": 49.33,
    "y": 27.55,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Locate the weapon workshop",
   "Report the bag of money"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Peter Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Dad.png/200px-Beachfront_Dad.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1955-11-20",
     "desc": "Father of the brothers.",
     "desc_en": "Father of the brothers.",
     "desc_de": "Vater der Brüder."
    },
    {
     "name": "Hue Nguyen",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Hue.png/200px-Beachfront_Hue.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1965-11-20",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Anh \"Andy\" Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Andy.png/200px-Beachfront_Andy.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1991-05-10",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Thao \"Tom\" Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Thao.png/200px-Beachfront_Thao.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "2000-02-08",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Vinh \"Vinny\" Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Vin.png/200px-Beachfront_Vin.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "2003-02-08",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Diego Pérez",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Diego.png/200px-Beachfront_Diego.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "2003-10-28",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/ENDSOFTHEEARTH.png/300px-ENDSOFTHEEARTH.png"
  ],
  "situation_de": "Die Tran-Brüder sollen im Strandhaus der Familie Gewehre auf Vollautomatik umbauen.",
  "suspects_de": "Drei Brüder und ein Bekannter. Die Eltern wohnen im Haus."
 },
 "ron_greased": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Greased_Palms_map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2482115999712307410/C745C059E8A5F95A4A7218AC3AB39154FBEDC389/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_floor1.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 43.71,
    "y": 67.41,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Arrest FISA agent Jack Adams",
    "name_de": "FISA-Agent Jack Adams festnehmen",
    "desc": "Arrest FISA agent Jack Adams",
    "floor": 0,
    "x": 46.38,
    "y": 44.36,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "main",
    "name": "Arrest Maria Lopez",
    "name_de": "Maria Lopez festnehmen",
    "desc": "Arrest Maria Lopez",
    "floor": 0,
    "x": 53.2,
    "y": 60.9,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj3",
    "type": "main",
    "name": "Find Eugene Gomez",
    "name_de": "Eugene Gomez finden",
    "desc": "Find Eugene Gomez",
    "floor": 0,
    "x": 52.96,
    "y": 49.38,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj4",
    "type": "main",
    "name": "Locate the FISA office",
    "name_de": "FISA-Büro finden",
    "desc": "Locate the FISA office",
    "floor": 0,
    "x": 44.76,
    "y": 43.54,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj5",
    "type": "soft",
    "name": "Report the suspected shooter",
    "name_de": "Mutmaßlichen Schützen melden",
    "desc": "Report the suspected shooter",
    "floor": 0,
    "x": 45.98,
    "y": 47.6,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj6",
    "type": "soft",
    "name": "Report the weapons cache",
    "name_de": "Waffenversteck melden",
    "desc": "Report the weapons cache",
    "floor": 0,
    "x": 52.04,
    "y": 33.26,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest FISA agent Jack Adams",
   "Arrest Maria Lopez",
   "Find Eugene Gomez",
   "Locate the FISA office",
   "Report the suspected shooter",
   "Report the weapons cache"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Eugene Gomez",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_Eugene.png/200px-Importer_Eugene.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1970-02-02",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Jack Adams",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_Jack.png/200px-Importer_Jack.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1990-12-10",
     "desc": "FISA agent.",
     "desc_en": "FISA agent.",
     "desc_de": "FISA-Agent."
    },
    {
     "name": "Maria Lopez",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_MariaLopez.png/200px-Importer_MariaLopez.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1995-05-25",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Unknown gunmen",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_SuspectBrief.png/200px-Importer_SuspectBrief.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/Importer_level_preview.png"
  ],
  "situation_de": "Ermittler gerieten bei Nachforschungen zu Waffenschmuggel im Postzentrum in eine Schießerei. Ein Beamter ist schwer verletzt.",
  "suspects_de": "Viele schwer bewaffnete Schützen. FISA-Agent Jack Adams muss lebend gefasst werden."
 },
 "ron_valley": {
  "blueprints": [
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_floor2.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Third_Floor.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2482116496839080536/50C80D3CBF440D6858E6B54D6032E578F878E48D/"
    }
   },
   {
    "name": "Underground",
    "name_de": "Untergeschoss",
    "url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_underground.webp",
    "planAUrl": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_underground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Basement.png"
   },
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_First_Floor.png"
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Second_Floor.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 52.94,
    "y": 88.28,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Seize Voll's office computer",
    "name_de": "Volls Bürocomputer sichern",
    "desc": "Seize Voll's office computer",
    "floor": 3,
    "x": 50.46,
    "y": 51.23,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "main",
    "name": "Arrest Amos Voll",
    "name_de": "Amos Voll festnehmen",
    "desc": "Arrest Amos Voll",
    "floor": 2,
    "x": 46.34,
    "y": 50.56,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Report evidence in the bedroom",
    "name_de": "Beweise im Schlafzimmer melden",
    "desc": "Report evidence in the bedroom",
    "floor": 0,
    "x": 41.6,
    "y": 24.19,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj4",
    "type": "soft",
    "name": "Report evidence in the basement",
    "name_de": "Beweise im Keller melden",
    "desc": "Report evidence in the basement",
    "floor": 1,
    "x": 46.47,
    "y": 63.86,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Seize Voll's office computer",
   "Arrest Amos Voll",
   "Report evidence in the bedroom",
   "Report evidence in the basement"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Daniela Voll",
     "image": "https://readyornot.wiki.gg/images/thumb/Daniela_Voll.png/200px-Daniela_Voll.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1994-02-10",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Janey Voll",
     "image": "https://readyornot.wiki.gg/images/thumb/Janey_Voll.png/200px-Janey_Voll.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Amos Voll",
     "image": "https://readyornot.wiki.gg/images/thumb/Amos_voll%27s_briefing_picture_.png/200px-Amos_voll%27s_briefing_picture_.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1981-08-18",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Bolton Security",
     "image": "https://readyornot.wiki.gg/images/thumb/Bolton_Security.png/200px-Bolton_Security.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls.png"
  ],
  "situation_de": "Haftbefehl in der Villa von Amos Voll während einer Feier, bevor Beweise vernichtet werden.",
  "suspects_de": "Amos Voll, geschützt von bewaffnetem Personal der Bolton Security."
 },
 "ron_elephant": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/11_watt_college/watt_college_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/11_watt_college/watt_college_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Campus_Premission_Map_L1.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2458472735722580367/FE340C476D6A22082DB6A00F49C152E31D789C4C/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/11_watt_college/watt_college_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/11_watt_college/watt_college_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Campus_Premission_Map_L2.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Southern entrance",
    "name_de": "Südeingang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 41.83,
    "y": 69.52,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/11_watt_college/watt_college_previre.webp"
   },
   {
    "id": "spawn2",
    "name": "Northern exit",
    "name_de": "Nordausgang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 59.76,
    "y": 33.96,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/11_watt_college/watt_college_previre.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Defuse the bombs (1)",
    "name_de": "Bomben entschärfen (1)",
    "desc": "Defuse the bombs (1)",
    "floor": 0,
    "x": 44.14,
    "y": 52.06,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Defuse the bombs (2)",
    "name_de": "Bomben entschärfen (2)",
    "desc": "Defuse the bombs (2)",
    "floor": 0,
    "x": 39.73,
    "y": 43.85,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-3",
    "type": "main",
    "name": "Defuse the bombs (3)",
    "name_de": "Bomben entschärfen (3)",
    "desc": "Defuse the bombs (3)",
    "floor": 0,
    "x": 48.98,
    "y": 44.98,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-4",
    "type": "main",
    "name": "Defuse the bombs (4)",
    "name_de": "Bomben entschärfen (4)",
    "desc": "Defuse the bombs (4)",
    "floor": 1,
    "x": 41.22,
    "y": 42.2,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-5",
    "type": "main",
    "name": "Defuse the bombs (5)",
    "name_de": "Bomben entschärfen (5)",
    "desc": "Defuse the bombs (5)",
    "floor": 0,
    "x": 38.4,
    "y": 50.92,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-6",
    "type": "main",
    "name": "Defuse the bombs (6)",
    "name_de": "Bomben entschärfen (6)",
    "desc": "Defuse the bombs (6)",
    "floor": 1,
    "x": 59.58,
    "y": 49.31,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-7",
    "type": "main",
    "name": "Defuse the bombs (7)",
    "name_de": "Bomben entschärfen (7)",
    "desc": "Defuse the bombs (7)",
    "floor": 0,
    "x": 58.7,
    "y": 52.4,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-8",
    "type": "main",
    "name": "Defuse the bombs (8)",
    "name_de": "Bomben entschärfen (8)",
    "desc": "Defuse the bombs (8)",
    "floor": 0,
    "x": 58.03,
    "y": 49.3,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-9",
    "type": "main",
    "name": "Defuse the bombs (9)",
    "name_de": "Bomben entschärfen (9)",
    "desc": "Defuse the bombs (9)",
    "floor": 0,
    "x": 48.98,
    "y": 44.98,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-10",
    "type": "main",
    "name": "Defuse the bombs (10)",
    "name_de": "Bomben entschärfen (10)",
    "desc": "Defuse the bombs (10)",
    "floor": 1,
    "x": 58.4,
    "y": 43.76,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-11",
    "type": "main",
    "name": "Defuse the bombs (11)",
    "name_de": "Bomben entschärfen (11)",
    "desc": "Defuse the bombs (11)",
    "floor": 1,
    "x": 58.8,
    "y": 57,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-12",
    "type": "main",
    "name": "Defuse the bombs (12)",
    "name_de": "Bomben entschärfen (12)",
    "desc": "Defuse the bombs (12)",
    "floor": 1,
    "x": 62.95,
    "y": 54.14,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report the downed security officer",
    "name_de": "Verletzten Wachmann melden",
    "desc": "Report the downed security officer",
    "floor": 0,
    "x": 51.46,
    "y": 53.36,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Defuse the bombs",
   "Report the downed security officer"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Jacob Blair",
     "image": "https://readyornot.wiki.gg/images/thumb/Campus_Blair_BriefingMedia.png/200px-Campus_Blair_BriefingMedia.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1995-02-15",
     "desc": "Campus security officer.",
     "desc_en": "Campus security officer.",
     "desc_de": "Campus-Wachmann."
    },
    {
     "name": "Antonio Ibanez",
     "image": "https://readyornot.wiki.gg/images/thumb/Campus_Antionio_BriefingMedia.png/200px-Campus_Antionio_BriefingMedia.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1990-05-08",
     "desc": "Security officer, badly wounded.",
     "desc_en": "Security officer, badly wounded.",
     "desc_de": "Wachmann, schwer verletzt."
    }
   ],
   "suspects": [
    {
     "name": "Unknown attackers",
     "image": "",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Watt.png/1200px-Watt.png"
  ],
  "situation_de": "Vier bewaffnete Angreifer sind im naturwissenschaftlichen Trakt eingeschlossen. Es wurden Bomben gelegt.",
  "suspects_de": "Vier Angreifer mit Schutzwesten und automatischen Gewehren."
 },
 "ron_rust": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/12_costa_vino/costa_vino_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/12_costa_vino/costa_vino_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Rust_Belt_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2458472871473547517/8F3D3F5807E8AB08EBD57B34E0EAB1DBFCFE3A28/"
    }
   },
   {
    "name": "Underground",
    "name_de": "Untergeschoss",
    "url": "https://readyormaps.com/maps/12_costa_vino/costa_vino_underground.webp",
    "planAUrl": "https://readyormaps.com/maps/12_costa_vino/costa_vino_underground.webp",
    "planBUrl": "https://readyormaps.com/maps/12_costa_vino/costa_vino_underground.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 53.49,
    "y": 84.99,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/12_costa_vino/costa_vino_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "soft",
    "name": "Report confiscated passports",
    "name_de": "Beschlagnahmte Pässe melden",
    "desc": "Report confiscated passports",
    "floor": 0,
    "x": 51.97,
    "y": 15.23,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report the tunnel barge",
    "name_de": "Lastkahn im Tunnel melden",
    "desc": "Report the tunnel barge",
    "floor": 1,
    "x": 49.16,
    "y": 7.84,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Report confiscated passports",
   "Report the tunnel barge"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Los Locos",
     "image": "",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Rust_Belt.png/300px-Rust_Belt.png",
   "https://readyornot.wiki.gg/images/thumb/Aerial_Drone_Image.png/300px-Aerial_Drone_Image.png",
   "https://readyornot.wiki.gg/images/thumb/Surveillance_Photograph.png/300px-Surveillance_Photograph.png"
  ],
  "situation_de": "Eine Ranch an der Grenze dient den Los Locos als Versteck. Menschen, Waren und Geld laufen durch Tunnel.",
  "suspects_de": "Bewaffnete Gangmitglieder in Ranchhaus, Scheune und Tunneln."
 },
 "ron_sins": {
  "blueprints": [
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png"
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor2.webp"
   },
   {
    "name": "Roof",
    "name_de": "Dach",
    "url": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_roof.webp",
    "planAUrl": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_roof.webp",
    "planBUrl": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_roof.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/5979162000229231332/2B59A5CBF8FC221FFF7095DBB4EF8DB102821835/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Balcony",
    "name_de": "Balkon",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 36.93,
    "y": 50.71,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Elevator",
    "name_de": "Aufzug",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 61.76,
    "y": 51.01,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_preview.webp"
   },
   {
    "id": "spawn3",
    "name": "Rooftop",
    "name_de": "Dach",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 2,
    "x": 55.8,
    "y": 40.77,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_preview.webp"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Lucille Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Lucille.png/200px-Sins_Lucille.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1970-05-26",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Belle Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Belle.png/200px-Sins_Belle.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "2002-10-12",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Alex Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Alex.png/200px-Sins_Alex.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1996-12-20",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Ira Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Ira.png/200px-Sins_Ira.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1996-02-05",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Michael Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Michael.png/200px-Sins_Michael.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "2005-11-02",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Jock Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Jock.png/200px-Sins_Jock.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Rogue agents",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_SuspectBrief.png/200px-Sins_SuspectBrief.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Clemente_fix_border.png/300px-Clemente_fix_border.png"
  ],
  "situation_de": "Abtrünnige Secret-Service-Agenten halten den 14. Stock des Hotels und bedrohen die Familie von Senator Fremont.",
  "suspects_de": "Ausgebildete Agenten mit taktischer Ausrüstung."
 },
 "ron_neon": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Clubbottomfloor.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2467482652846362202/B58782D0C3B3E7F7BF81D2FC206A164C4BA5479C/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Clubtopfloor.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 61.18,
    "y": 90.52,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Arrest Qadamah",
    "name_de": "Qadamah festnehmen",
    "desc": "Arrest Qadamah",
    "floor": 0,
    "x": 47.39,
    "y": 45.33,
    "icon": "target",
    "color": "bg-red-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest Qadamah"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Zahir \"Qadamah\" Asadullah",
     "image": "https://readyornot.wiki.gg/images/thumb/Club_Qadamah_BriefingMedia.png/200px-Club_Qadamah_BriefingMedia.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1982-05-02",
     "desc": "Leader of The Hand.",
     "desc_en": "Leader of The Hand.",
     "desc_de": "Anführer von The Hand."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/T_Club_Image.png/300px-T_Club_Image.png"
  ],
  "situation_de": "The Hand hat einen vollen Nachtclub angegriffen. Das Team geht hinein, während der Angriff noch läuft.",
  "suspects_de": "Mehrere Angreifer unter Führung von Zahir Asadullah, genannt Qadamah."
 },
 "ron_buy": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Dealermap.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2434829473618409295/4FC21F82B5F828CFB5AB8760A85F353AD2A07962/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_floor1.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Street",
    "name_de": "Straße",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 65.25,
    "y": 86.19,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Back alley",
    "name_de": "Hintergasse",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 24.29,
    "y": 80.36,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Locate the undercover officer",
    "name_de": "Verdeckten Ermittler finden",
    "desc": "Locate the undercover officer",
    "floor": 1,
    "x": 42.35,
    "y": 22.4,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report the contraband",
    "name_de": "Schmuggelware melden",
    "desc": "Report the contraband",
    "floor": 0,
    "x": 64.79,
    "y": 15.45,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Report trafficking records",
    "name_de": "Unterlagen zum Menschenhandel melden",
    "desc": "Report trafficking records",
    "floor": 0,
    "x": 51.47,
    "y": 22.7,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Locate the undercover officer",
   "Report the contraband",
   "Report trafficking records"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Brian Greer",
     "image": "https://readyornot.wiki.gg/images/thumb/Dealer_Greer.png/200px-Dealer_Greer.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1994-04-01",
     "desc": "Undercover officer.",
     "desc_en": "Undercover officer.",
     "desc_de": "Verdeckter Ermittler."
    },
    {
     "name": "Mike Esperanza",
     "image": "https://readyornot.wiki.gg/images/thumb/Mike_Esperanza_.png/200px-Mike_Esperanza_.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Muscular",
     "dob": "1971-10-10",
     "desc": "Undercover officer.",
     "desc_en": "Undercover officer.",
     "desc_de": "Verdeckter Ermittler."
    }
   ],
   "suspects": [
    {
     "name": "Miguel Ramirez",
     "image": "https://readyornot.wiki.gg/images/thumb/Dealer_Negocio.png/200px-Dealer_Negocio.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1984-03-27",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Roberto Rodriguez",
     "image": "https://readyornot.wiki.gg/images/thumb/Dealer_Rostro.png/200px-Dealer_Rostro.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1986-03-22",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Caesar%27s_Cars_Dealership_location.png/300px-Caesar%27s_Cars_Dealership_location.png"
  ],
  "situation_de": "Eine Vollstreckung im Autohaus ist gescheitert, Beamte sind verletzt. Ein verdeckter Ermittler wird vermisst.",
  "suspects_de": "Bewaffnete Gangmitglieder um Miguel Ramirez und Roberto Rodriguez."
 },
 "ron_carriers": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png"
   },
   {
    "name": "Underground",
    "name_de": "Untergeschoss",
    "url": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_underground.webp",
    "planAUrl": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_underground.webp",
    "planBUrl": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_underground.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2467481203456733684/EA80EDA5050D2951ECF33231F62D0CD97CB42EA1/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_floor1.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 60.67,
    "y": 92.84,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Arrest Elaine Raskin and Eve Nader (1)",
    "name_de": "Elaine Raskin und Eve Nader festnehmen (1)",
    "desc": "Arrest Elaine Raskin and Eve Nader (1)",
    "floor": 0,
    "x": 43.02,
    "y": 37.26,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Arrest Elaine Raskin and Eve Nader (2)",
    "name_de": "Elaine Raskin und Eve Nader festnehmen (2)",
    "desc": "Arrest Elaine Raskin and Eve Nader (2)",
    "floor": 0,
    "x": 57.39,
    "y": 36.96,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-3",
    "type": "main",
    "name": "Arrest Elaine Raskin and Eve Nader (3)",
    "name_de": "Elaine Raskin und Eve Nader festnehmen (3)",
    "desc": "Arrest Elaine Raskin and Eve Nader (3)",
    "floor": 0,
    "x": 48.15,
    "y": 8.58,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report conspiracy evidence",
    "name_de": "Beweise für Verschwörung melden",
    "desc": "Report conspiracy evidence",
    "floor": 0,
    "x": 56.81,
    "y": 66.02,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest Elaine Raskin and Eve Nader",
   "Report conspiracy evidence"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Elaine Raskin",
     "image": "https://readyornot.wiki.gg/images/thumb/Farm_Raskin.png/300px-Farm_Raskin.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1984-08-17",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Eve Nader",
     "image": "",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "1994-08-17",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Vineyard.png/300px-Vineyard.png",
   "https://readyornot.wiki.gg/images/thumb/Farm_Altercation.png/300px-Farm_Altercation.png",
   "https://readyornot.wiki.gg/images/thumb/Farm_Peek.png/300px-Farm_Peek.png"
  ],
  "situation_de": "Ein Sergeant ist tot und Officer García sitzt im Hof eines Weinguts fest, das eine Sekte kontrolliert.",
  "suspects_de": "Sektenmitglieder um Elaine Raskin und Eve Nader."
 },
 "ron_relapse": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/17_medical_center/medical_center_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/17_medical_center/medical_center_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2467481203470111158/FF66B9C10FE6662235D0BEE7F8EE5C079A96845D/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/17_medical_center/medical_center_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/17_medical_center/medical_center_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/17_medical_center/medical_center_floor1.webp"
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/17_medical_center/medical_center_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/17_medical_center/medical_center_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/17_medical_center/medical_center_floor2.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main lobby",
    "name_de": "Haupteingang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 37.1,
    "y": 92.17,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/17_medical_center/medical_center_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Underground car park",
    "name_de": "Tiefgarage",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 59.2,
    "y": 10.97,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/17_medical_center/medical_center_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Defuse the bombs (1)",
    "name_de": "Bomben entschärfen (1)",
    "desc": "Defuse the bombs (1)",
    "floor": 2,
    "x": 39.5,
    "y": 30.62,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Defuse the bombs (2)",
    "name_de": "Bomben entschärfen (2)",
    "desc": "Defuse the bombs (2)",
    "floor": 2,
    "x": 52.44,
    "y": 74.91,
    "icon": "bomb",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "main",
    "name": "Arrest Zahir Asadullah",
    "name_de": "Zahir Asadullah festnehmen",
    "desc": "Arrest Zahir Asadullah",
    "floor": 1,
    "x": 51.03,
    "y": 57.49,
    "icon": "target",
    "color": "bg-red-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Defuse the bombs",
   "Arrest Zahir Asadullah"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Kelly Stanton",
     "image": "",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Nurse who called 911.",
     "desc_en": "Nurse who called 911.",
     "desc_de": "Pflegekraft, setzte einen Notruf ab."
    }
   ],
   "suspects": [
    {
     "name": "Zahir Asadullah",
     "image": "https://readyornot.wiki.gg/images/thumb/Hospital_Qadamah_BriefingMedia.png/200px-Hospital_Qadamah_BriefingMedia.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1982-05-02",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Hospital_preview.png/1200px-Hospital_preview.png"
  ],
  "situation_de": "The Hand stürmt ein Krankenhaus, um den gefassten Anführer zu befreien. Es wurden Bomben gelegt.",
  "suspects_de": "Mehrere Schützen, Zahir Asadullah ist unter den Patienten."
 },
 "ron_hide": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/18_port/port_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/18_port/port_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Port_Premission_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2467482384933154580/B3B04EF7FF4DD1B1A107DAACDC4EE0E59AF735F0/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/18_port/port_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/18_port/port_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Port_Premission_Map_2.png"
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/18_port/port_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/18_port/port_floor2.webp",
    "planBUrl": "https://readyormaps.com/maps/18_port/port_floor2.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 37.62,
    "y": 91.12,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/18_port/port_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Locate the weapon container (1)",
    "name_de": "Waffencontainer finden (1)",
    "desc": "Locate the weapon container (1)",
    "floor": 0,
    "x": 41.93,
    "y": 62.57,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Locate the weapon container (2)",
    "name_de": "Waffencontainer finden (2)",
    "desc": "Locate the weapon container (2)",
    "floor": 0,
    "x": 51.57,
    "y": 61.28,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-3",
    "type": "main",
    "name": "Locate the weapon container (3)",
    "name_de": "Waffencontainer finden (3)",
    "desc": "Locate the weapon container (3)",
    "floor": 0,
    "x": 56.36,
    "y": 64.32,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report missing persons",
    "name_de": "Vermisste Personen melden",
    "desc": "Report missing persons",
    "floor": 0,
    "x": 49.44,
    "y": 42.31,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Report the auction room laptops",
    "name_de": "Laptops im Auktionsraum melden",
    "desc": "Report the auction room laptops",
    "floor": 0,
    "x": 51.79,
    "y": 9.36,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Locate the weapon container",
   "Report missing persons",
   "Report the auction room laptops"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Marin",
     "image": "https://readyornot.wiki.gg/images/thumb/Port_MeetingPic.png/200px-Port_MeetingPic.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Identity unknown.",
     "desc_en": "Identity unknown.",
     "desc_de": "Identität unbekannt."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/Port_Hoken_location.png"
  ],
  "situation_de": "Gemeinsame Razzia von LSPD, FISA und ATF gegen ein Waffenlager. Entführte werden in Containern festgehalten.",
  "suspects_de": "Viele gut ausgerüstete Schmuggler. Immer wieder fällt der Name Marin."
 },
 "ron_dorms": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2519285279353042609/BE4D5AF8E08E75969761ED0ADAB56755ADCF9EFE/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_floor1.webp",
    "planBUrl": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_floor1.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "North exit",
    "name_de": "Nordausgang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 15.29,
    "y": 46.68,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "South exit",
    "name_de": "Südausgang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 83.61,
    "y": 74.31,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "soft",
    "name": "Report evidence of drug use",
    "name_de": "Beweise für Drogenkonsum melden",
    "desc": "Report evidence of drug use",
    "floor": 1,
    "x": 80.84,
    "y": 51.95,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest 5 suspects",
   "Report evidence of drug use"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Michael Perez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Michael_Perez.png/200px-BriefingMedia_Dorms_Michael_Perez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Average",
     "dob": "1983-10-15",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Humberto",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Humberto.png/200px-BriefingMedia_Dorms_Humberto.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Victor Ortega",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Victor_Ortega.png/200px-BriefingMedia_Dorms_Victor_Ortega.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1973-07-24",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Nathalie Osmond",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Nathalie_Osmond.png/200px-BriefingMedia_Dorms_Nathalie_Osmond.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Small",
     "dob": "2003-09-19",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Dorms.png/300px-Dorms.png"
  ],
  "situation_de": "Nach einem Hurrikan besetzen Schutzsuchende ein baufälliges Wohnheim. Beim Räumen wurde ein Beamter angeschossen.",
  "suspects_de": "Mindestens fünf Verdächtige, teils unter Drogeneinfluss."
 },
 "ron_narcos": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/20_25_hope_street/25_hope_street_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/20_25_hope_street/25_hope_street_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2431467623659903090/83C191E4DFCB5AB4663C9A59056F4458D5AE5443/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 46.81,
    "y": 88.8,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/20_25_hope_street/25_hope_street_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Locate and secure the informant (1)",
    "name_de": "Informanten finden und sichern (1)",
    "desc": "Locate and secure the informant (1)",
    "floor": 0,
    "x": 51.81,
    "y": 25.09,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Locate and secure the informant (2)",
    "name_de": "Informanten finden und sichern (2)",
    "desc": "Locate and secure the informant (2)",
    "floor": 0,
    "x": 48.23,
    "y": 15.83,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-3",
    "type": "main",
    "name": "Locate and secure the informant (3)",
    "name_de": "Informanten finden und sichern (3)",
    "desc": "Locate and secure the informant (3)",
    "floor": 0,
    "x": 63.7,
    "y": 21.8,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-4",
    "type": "main",
    "name": "Locate and secure the informant (4)",
    "name_de": "Informanten finden und sichern (4)",
    "desc": "Locate and secure the informant (4)",
    "floor": 0,
    "x": 38.66,
    "y": 11.05,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Find the hidden documents",
    "name_de": "Versteckte Dokumente finden",
    "desc": "Find the hidden documents",
    "floor": 0,
    "x": 56.55,
    "y": 72.89,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Report the crime scene",
    "name_de": "Tatort melden",
    "desc": "Report the crime scene",
    "floor": 0,
    "x": 52.86,
    "y": 76.11,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj4",
    "type": "soft",
    "name": "Find crime scene evidence",
    "name_de": "Spuren am Tatort finden",
    "desc": "Find crime scene evidence",
    "floor": 0,
    "x": 60.29,
    "y": 55.71,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Locate and secure the informant",
   "Find the hidden documents",
   "Report the crime scene",
   "Find crime scene evidence"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Mike Esperanza",
     "image": "https://readyornot.wiki.gg/images/thumb/Mike_Esperanza_.png/200px-Mike_Esperanza_.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Undercover officer.",
     "desc_en": "Undercover officer.",
     "desc_de": "Verdeckter Ermittler."
    }
   ],
   "suspects": [
    {
     "name": "Eduardo Gonzalez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Narcos_Eduardo_Gonzalez.png/200px-BriefingMedia_Narcos_Eduardo_Gonzalez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1984-11-20",
     "desc": "Alias El Verdugo.",
     "desc_en": "Alias El Verdugo.",
     "desc_de": "Alias El Verdugo."
    },
    {
     "name": "Marcial Ortega",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Narcos_Marcial_Ortega.png/200px-BriefingMedia_Narcos_Marcial_Ortega.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Narcos_House_Photo.png/300px-BriefingMedia_Narcos_House_Photo.png",
   "https://readyornot.wiki.gg/images/20240724192600_1.jpg",
   "https://readyornot.wiki.gg/images/20240724200851_1.jpg"
  ],
  "situation_de": "Der verdeckte Ermittler Mike Esperanza ist aufgeflogen und die Los Locos sind bei ihm zu Hause.",
  "suspects_de": "Eduardo \"El Verdugo\" Gonzalez und Marcial Ortega mit bewaffneter Unterstützung."
 },
 "ron_lawmaker": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Ground_Floor_Map.png",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/2431467080332467985/F58015B624A1EFCFC3DD2101A54150370DF07A7C/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_floor1.webp",
    "planAUrl": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_floor1.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Middle_Floor_Map.png"
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_floor2.webp",
    "planAUrl": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_floor2.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Top_Floor_Map.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main entrance",
    "name_de": "Haupteingang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 40.34,
    "y": 94.26,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Back entrance",
    "name_de": "Hintereingang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 43.87,
    "y": 8.06,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_preview.webp"
   },
   {
    "id": "spawn3",
    "name": "Side entrance",
    "name_de": "Seiteneingang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 80.92,
    "y": 46.15,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Rescue the family from the panic room (1)",
    "name_de": "Familie aus dem Panikraum retten (1)",
    "desc": "Rescue the family from the panic room (1)",
    "floor": 2,
    "x": 40,
    "y": 57.28,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Rescue the family from the panic room (2)",
    "name_de": "Familie aus dem Panikraum retten (2)",
    "desc": "Rescue the family from the panic room (2)",
    "floor": 1,
    "x": 55.55,
    "y": 61.99,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "main",
    "name": "Rescue Sven Andersen-Lincoln",
    "name_de": "Sven Andersen-Lincoln retten",
    "desc": "Rescue Sven Andersen-Lincoln",
    "floor": 1,
    "x": 29.83,
    "y": 66.69,
    "icon": "target",
    "color": "bg-red-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Rescue the family from the panic room",
   "Rescue Sven Andersen-Lincoln"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Sven Andersen-Lincoln",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Sven_Andersen-Lincoln.png/200px-BriefingMedia_Lawmaker_Sven_Andersen-Lincoln.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1981-07-02",
     "desc": "Lobbyist and home owner.",
     "desc_en": "Lobbyist and home owner.",
     "desc_de": "Lobbyist und Hausbesitzer."
    },
    {
     "name": "Raúl Valle",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Raul_Valle.png/200px-BriefingMedia_Lawmaker_Raul_Valle.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1976-01-21",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Tobias Gibson",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Tobias_Gibson.png/200px-BriefingMedia_Lawmaker_Tobias_Gibson.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1981-03-27",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Mark Cross",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Mark_Cross.png/200px-BriefingMedia_Lawmaker_Mark_Cross.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1984-03-22",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Lawmaker_Mansion.png/300px-Lawmaker_Mansion.png"
  ],
  "situation_de": "Mitglieder der United Planet Front haben die Villa eines Lobbyisten besetzt und halten Geiseln.",
  "suspects_de": "Tobias Gibson, Mark Cross und weitere bewaffnete Aktivisten."
 },
 "ron_mirage": {
  "blueprints": [
   {
    "name": "Lower Deck",
    "name_de": "Unterdeck",
    "url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_lower_deck.webp",
    "planAUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_lower_deck.webp",
    "planBUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_lower_deck.webp"
   },
   {
    "name": "Engineering Deck",
    "name_de": "Maschinendeck",
    "url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_engineering_deck.webp",
    "planAUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_engineering_deck.webp",
    "planBUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_engineering_deck.webp",
    "planUrls": {
     "Plan Blue1": "https://images.steamusercontent.com/ugc/12180376477213465272/A5505CC9ECED0B7EE8CC101C58AD7030EC3317BA/"
    }
   },
   {
    "name": "Middle Deck",
    "name_de": "Mitteldeck",
    "url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_middle_deck.webp",
    "planAUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_middle_deck.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/Yacht_map.png"
   },
   {
    "name": "Upper Deck",
    "name_de": "Oberdeck",
    "url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_upper_deck.webp",
    "planAUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_upper_deck.webp",
    "planBUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_upper_deck.webp"
   },
   {
    "name": "Sun Deck",
    "name_de": "Sonnendeck",
    "url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_sun_deck.webp",
    "planAUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_sun_deck.webp",
    "planBUrl": "https://readyormaps.com/maps/22_Seraglio/Seraglio_sun_deck.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Aft deck",
    "name_de": "Achterdeck",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 49.83,
    "y": 89.88,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/22_Seraglio/Seraglio_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Upper deck",
    "name_de": "Oberdeck",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 2,
    "x": 49.83,
    "y": 18.86,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/22_Seraglio/Seraglio_preview.webp"
   },
   {
    "id": "spawn3",
    "name": "Sun deck",
    "name_de": "Sonnendeck",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 4,
    "x": 49.92,
    "y": 67.14,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/22_Seraglio/Seraglio_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Arrest Sah'id bin Khalid",
    "name_de": "Sah'id bin Khalid festnehmen",
    "desc": "Arrest Sah'id bin Khalid",
    "floor": 2,
    "x": 52.68,
    "y": 54.15,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Report the crime scene",
    "name_de": "Tatort melden",
    "desc": "Report the crime scene",
    "floor": 3,
    "x": 49.81,
    "y": 47.93,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3-1",
    "type": "soft",
    "name": "Report the hidden body (1)",
    "name_de": "Versteckte Leiche melden (1)",
    "desc": "Report the hidden body (1)",
    "floor": 2,
    "x": 48.19,
    "y": 48.34,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3-2",
    "type": "soft",
    "name": "Report the hidden body (2)",
    "name_de": "Versteckte Leiche melden (2)",
    "desc": "Report the hidden body (2)",
    "floor": 1,
    "x": 52.6,
    "y": 31.86,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3-3",
    "type": "soft",
    "name": "Report the hidden body (3)",
    "name_de": "Versteckte Leiche melden (3)",
    "desc": "Report the hidden body (3)",
    "floor": 2,
    "x": 48.57,
    "y": 54.13,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest Sah'id bin Khalid",
   "Report the crime scene",
   "Report the hidden body"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Kelly Lawson",
     "image": "https://readyornot.wiki.gg/images/thumb/Lawson.png/200px-Lawson.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Makenzi Croft",
     "image": "https://readyornot.wiki.gg/images/thumb/Croft.png/200px-Croft.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Athletic",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Joshua Allen",
     "image": "https://readyornot.wiki.gg/images/thumb/Allen.png/200px-Allen.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Athletic",
     "dob": "2005-01-12",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Sah'id bin Khalid",
     "image": "https://readyornot.wiki.gg/images/thumb/Khalid2.png/200px-Khalid2.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Athletic",
     "dob": "2000-07-19",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Noor Al-Kaabi",
     "image": "https://readyornot.wiki.gg/images/thumb/Al-Kabbi.png/200px-Al-Kabbi.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Athletic",
     "dob": "1981-03-17",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Hamad Al-Subaie",
     "image": "https://readyornot.wiki.gg/images/thumb/Al-Subaie.png/200px-Al-Subaie.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1980-03-13",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Boat_Briefing.png/300px-BriefingMedia_Boat_Briefing.png"
  ],
  "situation_de": "Ein Gesuchter weigert sich, seine Yacht anlegen zu lassen. An Bord gibt es einen Toten und Geiseln.",
  "suspects_de": "Sah'id bin Khalid mit ausgebildeten Leibwächtern."
 },
 "ron_leviathan": {
  "blueprints": [
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_first.webp",
    "planAUrl": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_first.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Middle_Level_Map.png"
   },
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Lower_Level_Map.png",
    "planUrls": {
     "Plan Blue2": "https://images.steamusercontent.com/ugc/12749750052156535977/86874C5B34B6DE9BB938D000EF720197451CC5AD/"
    }
   },
   {
    "name": "Second Floor",
    "name_de": "2. Stock",
    "url": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_second.webp",
    "planAUrl": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_second.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Top_Level_Map.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Helipad",
    "name_de": "Hubschrauberlandeplatz",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 73.35,
    "y": 18.88,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_A-101_Rig_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Boat landing",
    "name_de": "Bootsanleger",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 1,
    "x": 41.16,
    "y": 80.92,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_A-101_Rig_preview.webp"
   },
   {
    "id": "spawn3",
    "name": "Bridge",
    "name_de": "Brücke",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 31.45,
    "y": 12.64,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_A-101_Rig_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1-1",
    "type": "main",
    "name": "Terminate the livestream (1)",
    "name_de": "Livestream beenden (1)",
    "desc": "Terminate the livestream (1)",
    "floor": 1,
    "x": 41.22,
    "y": 47.93,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj1-2",
    "type": "main",
    "name": "Terminate the livestream (2)",
    "name_de": "Livestream beenden (2)",
    "desc": "Terminate the livestream (2)",
    "floor": 0,
    "x": 40.19,
    "y": 41.34,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2",
    "type": "soft",
    "name": "Stop the overheating drill",
    "name_de": "Überhitzten Bohrer stoppen",
    "desc": "Stop the overheating drill",
    "floor": 2,
    "x": 44.6,
    "y": 47.86,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Terminate the livestream",
   "Stop the overheating drill"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Rig workers",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Rig_Workers.png/200px-BriefingMedia_Rig_Workers.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "United Planet Front",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Rig_UPF.png/200px-BriefingMedia_Rig_UPF.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/HeavyWell_A-101_Rig.png/300px-HeavyWell_A-101_Rig.png"
  ],
  "situation_de": "Die United Planet Front hat eine Ölplattform besetzt, Arbeiter getötet und streamt den Angriff live.",
  "suspects_de": "United Planet Front mit Gewehren und Sprengstoff."
 },
 "ron_triad": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/24_elysian/elysian_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/24_elysian/elysian_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Island_First_Floor_Map.png",
    "planUrls": {
     "Plan Blue2": "https://images.steamusercontent.com/ugc/9454800333262297318/B5CB8D3FBAC2C282A4D7BAB96426DD8A9BFB00C8/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/24_elysian/elysian_first.webp",
    "planAUrl": "https://readyormaps.com/maps/24_elysian/elysian_first.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Island_Second_Floor_Map.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Beach",
    "name_de": "Strand",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 34.16,
    "y": 74.91,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/24_elysian/elysian_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Loading bay",
    "name_de": "Laderampe",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 31.26,
    "y": 37.34,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/24_elysian/elysian_preview.webp"
   },
   {
    "id": "spawn3",
    "name": "Docks",
    "name_de": "Docks",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 72.04,
    "y": 66.34,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/24_elysian/elysian_preview.webp"
   },
   {
    "id": "spawn4",
    "name": "Main street",
    "name_de": "Hauptstraße",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 1,
    "x": 49.93,
    "y": 18.15,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/24_elysian/elysian_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj2-1",
    "type": "main",
    "name": "Find the package (1)",
    "name_de": "Paket finden (1)",
    "desc": "Find the package (1)",
    "floor": 0,
    "x": 53.45,
    "y": 69.76,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2-2",
    "type": "main",
    "name": "Find the package (2)",
    "name_de": "Paket finden (2)",
    "desc": "Find the package (2)",
    "floor": 0,
    "x": 51.26,
    "y": 53.7,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2-3",
    "type": "main",
    "name": "Find the package (3)",
    "name_de": "Paket finden (3)",
    "desc": "Find the package (3)",
    "floor": 0,
    "x": 38.57,
    "y": 38.91,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2-4",
    "type": "main",
    "name": "Find the package (4)",
    "name_de": "Paket finden (4)",
    "desc": "Find the package (4)",
    "floor": 1,
    "x": 51.18,
    "y": 66.17,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2-5",
    "type": "main",
    "name": "Find the package (5)",
    "name_de": "Paket finden (5)",
    "desc": "Find the package (5)",
    "floor": 1,
    "x": 34.24,
    "y": 32.56,
    "icon": "target",
    "color": "bg-red-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Arrest 5 suspects",
   "Find the package"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Aiden Hunter",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Aiden_Hunter.png/200px-BriefingMedia_Island_Aiden_Hunter.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Muscular",
     "dob": "1986-12-25",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Derek Archer",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Derek_Archer.png/200px-BriefingMedia_Island_Derek_Archer.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Athletic",
     "dob": "1979-01-04",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "José Gómez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Jose_Gomez.png/200px-BriefingMedia_Island_Jose_Gomez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "1992-08-09",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Fernando López",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Fernando_Lopez.png/200px-BriefingMedia_Island_Fernando_Lopez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Average",
     "dob": "1978-06-10",
     "desc": "Alias El Escorpión.",
     "desc_en": "Alias El Escorpión.",
     "desc_de": "Alias El Escorpión."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Briefing.png/1200px-BriefingMedia_Island_Briefing.png"
  ],
  "situation_de": "Zwei kriminelle Gruppen treffen sich in einem verlassenen Resort, um eine Chemiewaffe gegen einen Wissenschaftler zu tauschen.",
  "suspects_de": "Söldner von Black Sentinel und Los Navegantes del Caos."
 },
 "ron_hunger": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png"
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_first.webp",
    "planAUrl": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_first.webp",
    "planBUrl": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_first.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Front entrance",
    "name_de": "Vordereingang",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 64.69,
    "y": 95.42,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Parking lot",
    "name_de": "Parkplatz",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 11.8,
    "y": 59.87,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "soft_objective_1",
    "type": "soft",
    "name": "Report the suspects' vehicle",
    "name_de": "Fahrzeug der Verdächtigen melden",
    "desc": "Report the suspects' vehicle",
    "floor": 0,
    "x": 35.87,
    "y": 35.5,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "soft_objective_2",
    "type": "soft",
    "name": "Report potential evidence",
    "name_de": "Mögliche Beweise melden",
    "desc": "Report potential evidence",
    "floor": 1,
    "x": 40.62,
    "y": 25.97,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Report the suspects' vehicle",
   "Report potential evidence"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Miguel Alvarez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Miguel_Alvarez.png/200px-BriefingMedia_FastFood_Miguel_Alvarez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1987-12-05",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Rosa Martinez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Rosa_Martinez.png/200px-BriefingMedia_FastFood_Rosa_Martinez.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Average",
     "dob": "1984-05-31",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Hugo Torres",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Hugo_Torres.png/200px-BriefingMedia_FastFood_Hugo_Torres.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "2000-07-04",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Juanita Castillo",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Juanita_Castillo.png/200px-BriefingMedia_FastFood_Juanita_Castillo.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "1996-03-18",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Edson Ochoa",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Edson_Ochoa.png/200px-BriefingMedia_FastFood_Edson_Ochoa.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1997-06-16",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Alejandro Gutiérrez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Alejandro_Guti%C3%A9rrez.png/200px-BriefingMedia_FastFood_Alejandro_Guti%C3%A9rrez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "1999-09-11",
     "desc": "Alias Licaón.",
     "desc_en": "Alias Licaón.",
     "desc_de": "Alias Licaón."
    },
    {
     "name": "Enrique Ortega",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Enrique_Ortega.png/200px-BriefingMedia_FastFood_Enrique_Ortega.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1983-01-31",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Carlos Mendoza",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Carlos_Mendoza.png/200px-BriefingMedia_FastFood_Carlos_Mendoza.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1990-01-17",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Briefing.png/300px-BriefingMedia_FastFood_Briefing.png"
  ],
  "situation_de": "Ein Drogengeschäft an einem Schnellrestaurant endete in einer Schießerei. Die Gangs halten nun Gäste fest.",
  "suspects_de": "Zwei rivalisierende Gangs, die sich gegen die Polizei gewandt haben."
 },
 "ron_stolen_valor": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_ground.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_First_Floor_Map.png"
   },
   {
    "name": "Basement",
    "name_de": "Keller",
    "url": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_basement.webp",
    "planAUrl": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_basement.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Basement_Map.png"
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_first.webp",
    "planAUrl": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_first.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Second_Floor_Map.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 31.76,
    "y": 92.39,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj_hard1",
    "type": "main",
    "name": "Find Officer Rodriguez",
    "name_de": "Officer Rodriguez finden",
    "desc": "Find Officer Rodriguez",
    "floor": 1,
    "x": 52.39,
    "y": 48.85,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj_soft1",
    "type": "soft",
    "name": "Report the weapons storage",
    "name_de": "Waffenlager melden",
    "desc": "Report the weapons storage",
    "floor": 2,
    "x": 51.51,
    "y": 49.14,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Find Officer Rodriguez",
   "Report the weapons storage"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Officer Michael Rodriguez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Officer_Roddriguez.png/200px-BriefingMedia_Apartments_Officer_Roddriguez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1999-09-01",
     "desc": "Missing officer.",
     "desc_en": "Missing officer.",
     "desc_de": "Vermisster Beamter."
    },
    {
     "name": "Shanice Wallace",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Shanice_Wallace.png/200px-BriefingMedia_Apartments_Shanice_Wallace.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "2001-06-04",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Derek Morales",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Derek_Morales.png/200px-BriefingMedia_Apartments_Derek_Morales.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1985-05-02",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Harold Branson",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Harold_Branson.png/200px-BriefingMedia_Apartments_Harold_Branson.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1953-04-06",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Mateo Alvarez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Mateo_Alvarez.png/200px-BriefingMedia_Apartments_Mateo_Alvarez.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1977-03-19",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Rosa Alvarez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Rosa_Alvarez.png/200px-BriefingMedia_Apartments_Rosa_Alvarez.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1975-09-12",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Vanessa Delgado",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Vanessa_Delgado.png/200px-BriefingMedia_Apartments_Vanessa_Delgado.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Athletic",
     "dob": "1994-05-17",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Edgar Crane",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Edgar_Crane.png/200px-BriefingMedia_Apartments_Edgar_Crane.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Medium",
     "dob": "1969-04-15",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Kalen Mallory",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Kalen_Mallory.png/200px-BriefingMedia_Apartments_Kalen_Mallory.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Heavy",
     "dob": "1974-11-22",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Milo Herrera",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Milo_Herrera.png/200px-BriefingMedia_Apartments_Milo_Herrera.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "1988-06-18",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "Dylon Parker",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Dylon_Parker.png/200px-BriefingMedia_Apartments_Dylon_Parker.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Large",
     "dob": "1986-04-30",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Briefing.png/1200px-BriefingMedia_Apartments_Briefing.png"
  ],
  "situation_de": "Der junge Officer Michael Rodriguez verschwand bei einer Verfolgung. Die Spur führt in ein von einer Gang besetztes Wohnhaus.",
  "suspects_de": "213 Hillside Rollers unter Dylon Parker."
 },
 "ron_no_good": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/27_pier/pier_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/27_pier/pier_ground.webp",
    "planBUrl": "https://readyormaps.com/maps/27_pier/pier_ground.webp",
    "planUrls": {
     "Plan Blue2": "https://images.steamusercontent.com/ugc/16370576516420852673/B36876BC671671CEE8BF7E167115724420BE152B/"
    }
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Parking lot",
    "name_de": "Parkplatz",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 42.14,
    "y": 89.92,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/27_pier/pier_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Beach",
    "name_de": "Strand",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 37.18,
    "y": 34.65,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/27_pier/pier_preview.webp"
   },
   {
    "id": "spawn3",
    "name": "Docks",
    "name_de": "Docks",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 66.18,
    "y": 8.06,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/27_pier/pier_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "soft",
    "name": "Report the chemical weapons cargo",
    "name_de": "Chemiewaffen-Fracht melden",
    "desc": "Report the chemical weapons cargo",
    "floor": 0,
    "x": 53.34,
    "y": 59.62,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Report the chemical weapons cargo"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Lucia Torres",
     "image": "",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Event organizer.",
     "desc_en": "Event organizer.",
     "desc_de": "Organisiert die Veranstaltung."
    }
   ],
   "suspects": [
    {
     "name": "Gabriel Santacruz",
     "image": "",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Baltasar Jimenez",
     "image": "",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/T_Pier_Spawn_03.png/1200px-T_Pier_Spawn_03.png"
  ],
  "situation_de": "Eine Spendenveranstaltung am Blackwood Pier wird angegriffen. Die Täter sind kaum von den Gästen zu unterscheiden.",
  "suspects_de": "Los Navegantes del Caos, teils als Zivilisten gekleidet."
 },
 "ron_all_gods": {
  "blueprints": [
   {
    "name": "Ground Floor",
    "name_de": "Erdgeschoss",
    "url": "https://readyormaps.com/maps/28_bank/bank_ground.webp",
    "planAUrl": "https://readyormaps.com/maps/28_bank/bank_ground.webp",
    "planBUrl": "https://readyormaps.com/maps/28_bank/bank_ground.webp"
   },
   {
    "name": "Vault",
    "name_de": "Tresorraum",
    "url": "https://readyormaps.com/maps/28_bank/bank_vault.webp",
    "planAUrl": "https://readyormaps.com/maps/28_bank/bank_vault.webp",
    "planBUrl": "https://readyormaps.com/maps/28_bank/bank_vault.webp",
    "planUrls": {
     "Plan Blue2": "https://images.steamusercontent.com/ugc/17454572298529265774/B46CBFDE144817F9D15A2F709F183BC6CFC5D5A2/"
    }
   },
   {
    "name": "First Floor",
    "name_de": "1. Stock",
    "url": "https://readyormaps.com/maps/28_bank/bank_first.webp",
    "planAUrl": "https://readyormaps.com/maps/28_bank/bank_first.webp",
    "planBUrl": "https://readyormaps.com/maps/28_bank/bank_first.webp"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main street",
    "name_de": "Hauptstraße",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 22.21,
    "y": 95.45,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/28_bank/bank_preview.webp"
   },
   {
    "id": "spawn2",
    "name": "Parking",
    "name_de": "Parkplatz",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 81.26,
    "y": 30.09,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/28_bank/bank_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "soft",
    "name": "Report the suspicious laptop",
    "name_de": "Verdächtigen Laptop melden",
    "desc": "Report the suspicious laptop",
    "floor": 2,
    "x": 32.35,
    "y": 22.1,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-1",
    "type": "soft",
    "name": "Report or defuse the bombs (1)",
    "name_de": "Bomben melden oder entschärfen (1)",
    "desc": "Report or defuse the bombs (1)",
    "floor": 2,
    "x": 60.81,
    "y": 25.86,
    "icon": "bomb",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-2",
    "type": "soft",
    "name": "Report or defuse the bombs (2)",
    "name_de": "Bomben melden oder entschärfen (2)",
    "desc": "Report or defuse the bombs (2)",
    "floor": 2,
    "x": 60.81,
    "y": 36.09,
    "icon": "bomb",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-3",
    "type": "soft",
    "name": "Report or defuse the bombs (3)",
    "name_de": "Bomben melden oder entschärfen (3)",
    "desc": "Report or defuse the bombs (3)",
    "floor": 0,
    "x": 53.33,
    "y": 21.16,
    "icon": "bomb",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-4",
    "type": "soft",
    "name": "Report or defuse the bombs (4)",
    "name_de": "Bomben melden oder entschärfen (4)",
    "desc": "Report or defuse the bombs (4)",
    "floor": 0,
    "x": 60.76,
    "y": 27.5,
    "icon": "bomb",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-5",
    "type": "soft",
    "name": "Report or defuse the bombs (5)",
    "name_de": "Bomben melden oder entschärfen (5)",
    "desc": "Report or defuse the bombs (5)",
    "floor": 0,
    "x": 60.76,
    "y": 37.89,
    "icon": "bomb",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-6",
    "type": "soft",
    "name": "Report or defuse the bombs (6)",
    "name_de": "Bomben melden oder entschärfen (6)",
    "desc": "Report or defuse the bombs (6)",
    "floor": 1,
    "x": 53.37,
    "y": 22.57,
    "icon": "bomb",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-7",
    "type": "soft",
    "name": "Report or defuse the bombs (7)",
    "name_de": "Bomben melden oder entschärfen (7)",
    "desc": "Report or defuse the bombs (7)",
    "floor": 1,
    "x": 66.73,
    "y": 25.56,
    "icon": "bomb",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Report the suspicious laptop",
   "Report or defuse the bombs"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Black Sentinel",
     "image": "",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Varied",
     "dob": "N/A",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ]
  },
  "situation_de": "Während stadtweiter Unruhen wird die Unity Trust Bank belagert. Im Gebäude liegt Sprengstoff aus dem Pier-Angriff.",
  "suspects_de": "Black Sentinel, eine professionelle Söldnergruppe."
 },
 "ron_new_america": {
  "blueprints": [
   {
    "name": "19th Floor",
    "name_de": "19. Stock",
    "url": "https://readyormaps.com/maps/29_city_hall/city_hall_19th.webp",
    "planAUrl": "https://readyormaps.com/maps/29_city_hall/city_hall_19th.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor1.png",
    "planUrls": {
     "Plan Blue2": "https://images.steamusercontent.com/ugc/12558741198304336643/E6B7F19E839DCA38CF78696CFECCB3CB0BB41ACB/"
    }
   },
   {
    "name": "20th Floor",
    "name_de": "20. Stock",
    "url": "https://readyormaps.com/maps/29_city_hall/city_hall_20th.webp",
    "planAUrl": "https://readyormaps.com/maps/29_city_hall/city_hall_20th.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor2.png"
   },
   {
    "name": "21st Floor",
    "name_de": "21. Stock",
    "url": "https://readyormaps.com/maps/29_city_hall/city_hall_21st.webp",
    "planAUrl": "https://readyormaps.com/maps/29_city_hall/city_hall_21st.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor3.png"
   },
   {
    "name": "22nd Floor",
    "name_de": "22. Stock",
    "url": "https://readyormaps.com/maps/29_city_hall/city_hall_22d.webp",
    "planAUrl": "https://readyormaps.com/maps/29_city_hall/city_hall_22d.webp",
    "planBUrl": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor4.png"
   }
  ],
  "entryPoints": [
   {
    "id": "spawn1",
    "name": "Main spawn",
    "name_de": "Haupteinstieg",
    "desc": "Insertion point.",
    "desc_de": "Einstiegspunkt.",
    "floor": 0,
    "x": 49.75,
    "y": 16.12,
    "icon": "flag",
    "previewImage": "https://readyormaps.com/maps/29_city_hall/city_hall_preview.webp"
   }
  ],
  "mapObjectivesDetails": [
   {
    "id": "obj1",
    "type": "main",
    "name": "Apprehend the VIP suspect",
    "name_de": "VIP-Verdächtigen festnehmen",
    "desc": "Apprehend the VIP suspect",
    "floor": 3,
    "x": 50,
    "y": 77,
    "icon": "target",
    "color": "bg-red-600"
   },
   {
    "id": "obj2-1",
    "type": "soft",
    "name": "Intercept the detonator's safe signal (1)",
    "name_de": "Sicherheitssignal des Zünders abfangen (1)",
    "desc": "Intercept the detonator's safe signal (1)",
    "floor": 2,
    "x": 37.02,
    "y": 22.03,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-2",
    "type": "soft",
    "name": "Intercept the detonator's safe signal (2)",
    "name_de": "Sicherheitssignal des Zünders abfangen (2)",
    "desc": "Intercept the detonator's safe signal (2)",
    "floor": 2,
    "x": 41.97,
    "y": 55.71,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj2-3",
    "type": "soft",
    "name": "Intercept the detonator's safe signal (3)",
    "name_de": "Sicherheitssignal des Zünders abfangen (3)",
    "desc": "Intercept the detonator's safe signal (3)",
    "floor": 2,
    "x": 58.45,
    "y": 52.5,
    "icon": "search",
    "color": "bg-purple-600"
   },
   {
    "id": "obj3",
    "type": "soft",
    "name": "Disable the detonator",
    "name_de": "Zünder unschädlich machen",
    "desc": "Disable the detonator",
    "floor": 3,
    "x": 50,
    "y": 77,
    "icon": "search",
    "color": "bg-purple-600"
   }
  ],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Apprehend the VIP suspect",
   "Intercept the detonator's safe signal",
   "Disable the detonator"
  ],
  "poi": {
   "civilians": [
    {
     "name": "Judge Harriet Quintez",
     "image": "https://readyornot.wiki.gg/images/thumb/JudgeHarrietQuintez.png/200px-JudgeHarrietQuintez.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Average",
     "dob": "1964-10-17",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    },
    {
     "name": "Vicente Echeverria",
     "image": "https://readyornot.wiki.gg/images/thumb/MayorVE.png/202px-MayorVE.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "Slim",
     "dob": "1970-12-22",
     "desc": "No further intel on file.",
     "desc_en": "No further intel on file.",
     "desc_de": "Keine weiteren Erkenntnisse vorhanden."
    }
   ],
   "suspects": [
    {
     "name": "\"Flower Head\"",
     "image": "https://readyornot.wiki.gg/images/thumb/T_MLOProfile_b_01_temp.png/200px-T_MLOProfile_b_01_temp.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Unidentified.",
     "desc_en": "Unidentified.",
     "desc_de": "Nicht identifiziert."
    }
   ]
  },
  "screenshots": [
   "https://readyornot.wiki.gg/images/thumb/Tower_MainStair.png/300px-Tower_MainStair.png"
  ],
  "situation_de": "Randalierer umstellen das Rathaus, Verdächtige halten die oberen Stockwerke. Der Turm ist mit Sprengstoff verdrahtet.",
  "suspects_de": "Eine organisierte Gruppe, deren Anführer den Zünder kontrolliert."
 }
};

export const RON_OBJECTIVE_TRANSLATIONS = {
 "bring order to chaos": {
  "en": "Bring order to chaos",
  "de": "Ordnung ins Chaos bringen"
 },
 "rescue all civilians": {
  "en": "Rescue all civilians",
  "de": "Alle Zivilisten retten"
 },
 "find crystal leighton": {
  "en": "Find Crystal Leighton",
  "de": "Crystal Leighton finden"
 },
 "find the store manager": {
  "en": "Find the store manager",
  "de": "Filialleiter finden"
 },
 "report the incapacitated veteran": {
  "en": "Report the incapacitated veteran",
  "de": "Handlungsunfähigen Veteranen melden"
 },
 "arrest michael williams": {
  "en": "Arrest Michael Williams",
  "de": "Michael Williams festnehmen"
 },
 "report the illegal server farm": {
  "en": "Report the illegal server farm",
  "de": "Illegale Serverfarm melden"
 },
 "report the suspect's pc": {
  "en": "Report the suspect's PC",
  "de": "PC des Verdächtigen melden"
 },
 "report photographic evidence": {
  "en": "Report photographic evidence",
  "de": "Fotobeweise melden"
 },
 "arrest 2 suspects": {
  "en": "Arrest 2 suspects",
  "de": "2 Verdächtige festnehmen"
 },
 "locate 2 meth laboratories": {
  "en": "Locate 2 meth laboratories",
  "de": "2 Meth-Labore finden"
 },
 "locate the meth storage": {
  "en": "Locate the meth storage",
  "de": "Meth-Lager finden"
 },
 "report the hidden money cache": {
  "en": "Report the hidden money cache",
  "de": "Verstecktes Geld melden"
 },
 "find the incapacitated child": {
  "en": "Find the incapacitated child",
  "de": "Handlungsunfähiges Kind finden"
 },
 "apprehend george brixley": {
  "en": "Apprehend George Brixley",
  "de": "George Brixley festnehmen"
 },
 "arrest gerard scott": {
  "en": "Arrest Gerard Scott",
  "de": "Gerard Scott festnehmen"
 },
 "report stolen federal documents": {
  "en": "Report stolen federal documents",
  "de": "Gestohlene Bundesakten melden"
 },
 "arrest 3 suspects": {
  "en": "Arrest 3 suspects",
  "de": "3 Verdächtige festnehmen"
 },
 "locate the sniper rifle in room 1204": {
  "en": "Locate the sniper rifle in room 1204",
  "de": "Scharfschützengewehr in Zimmer 1204 finden"
 },
 "locate the sniper rifle in room 1201": {
  "en": "Locate the sniper rifle in room 1201",
  "de": "Scharfschützengewehr in Zimmer 1201 finden"
 },
 "find the music producer": {
  "en": "Find the music producer",
  "de": "Musikproduzenten finden"
 },
 "find the retired navy officer": {
  "en": "Find the retired navy officer",
  "de": "Pensionierten Marineoffizier finden"
 },
 "locate the weapon workshop": {
  "en": "Locate the weapon workshop",
  "de": "Waffenwerkstatt finden"
 },
 "report the bag of money": {
  "en": "Report the bag of money",
  "de": "Geldtasche melden"
 },
 "arrest fisa agent jack adams": {
  "en": "Arrest FISA agent Jack Adams",
  "de": "FISA-Agent Jack Adams festnehmen"
 },
 "arrest maria lopez": {
  "en": "Arrest Maria Lopez",
  "de": "Maria Lopez festnehmen"
 },
 "find eugene gomez": {
  "en": "Find Eugene Gomez",
  "de": "Eugene Gomez finden"
 },
 "locate the fisa office": {
  "en": "Locate the FISA office",
  "de": "FISA-Büro finden"
 },
 "report the suspected shooter": {
  "en": "Report the suspected shooter",
  "de": "Mutmaßlichen Schützen melden"
 },
 "report the weapons cache": {
  "en": "Report the weapons cache",
  "de": "Waffenversteck melden"
 },
 "seize voll's office computer": {
  "en": "Seize Voll's office computer",
  "de": "Volls Bürocomputer sichern"
 },
 "arrest amos voll": {
  "en": "Arrest Amos Voll",
  "de": "Amos Voll festnehmen"
 },
 "report evidence in the bedroom": {
  "en": "Report evidence in the bedroom",
  "de": "Beweise im Schlafzimmer melden"
 },
 "report evidence in the basement": {
  "en": "Report evidence in the basement",
  "de": "Beweise im Keller melden"
 },
 "defuse the bombs": {
  "en": "Defuse the bombs",
  "de": "Bomben entschärfen"
 },
 "report the downed security officer": {
  "en": "Report the downed security officer",
  "de": "Verletzten Wachmann melden"
 },
 "report confiscated passports": {
  "en": "Report confiscated passports",
  "de": "Beschlagnahmte Pässe melden"
 },
 "report the tunnel barge": {
  "en": "Report the tunnel barge",
  "de": "Lastkahn im Tunnel melden"
 },
 "arrest qadamah": {
  "en": "Arrest Qadamah",
  "de": "Qadamah festnehmen"
 },
 "locate the undercover officer": {
  "en": "Locate the undercover officer",
  "de": "Verdeckten Ermittler finden"
 },
 "report the contraband": {
  "en": "Report the contraband",
  "de": "Schmuggelware melden"
 },
 "report trafficking records": {
  "en": "Report trafficking records",
  "de": "Unterlagen zum Menschenhandel melden"
 },
 "arrest elaine raskin and eve nader": {
  "en": "Arrest Elaine Raskin and Eve Nader",
  "de": "Elaine Raskin und Eve Nader festnehmen"
 },
 "report conspiracy evidence": {
  "en": "Report conspiracy evidence",
  "de": "Beweise für Verschwörung melden"
 },
 "arrest zahir asadullah": {
  "en": "Arrest Zahir Asadullah",
  "de": "Zahir Asadullah festnehmen"
 },
 "locate the weapon container": {
  "en": "Locate the weapon container",
  "de": "Waffencontainer finden"
 },
 "report missing persons": {
  "en": "Report missing persons",
  "de": "Vermisste Personen melden"
 },
 "report the auction room laptops": {
  "en": "Report the auction room laptops",
  "de": "Laptops im Auktionsraum melden"
 },
 "arrest 5 suspects": {
  "en": "Arrest 5 suspects",
  "de": "5 Verdächtige festnehmen"
 },
 "report evidence of drug use": {
  "en": "Report evidence of drug use",
  "de": "Beweise für Drogenkonsum melden"
 },
 "locate and secure the informant": {
  "en": "Locate and secure the informant",
  "de": "Informanten finden und sichern"
 },
 "find the hidden documents": {
  "en": "Find the hidden documents",
  "de": "Versteckte Dokumente finden"
 },
 "report the crime scene": {
  "en": "Report the crime scene",
  "de": "Tatort melden"
 },
 "find crime scene evidence": {
  "en": "Find crime scene evidence",
  "de": "Spuren am Tatort finden"
 },
 "rescue the family from the panic room": {
  "en": "Rescue the family from the panic room",
  "de": "Familie aus dem Panikraum retten"
 },
 "rescue sven andersen-lincoln": {
  "en": "Rescue Sven Andersen-Lincoln",
  "de": "Sven Andersen-Lincoln retten"
 },
 "arrest sah'id bin khalid": {
  "en": "Arrest Sah'id bin Khalid",
  "de": "Sah'id bin Khalid festnehmen"
 },
 "report the hidden body": {
  "en": "Report the hidden body",
  "de": "Versteckte Leiche melden"
 },
 "terminate the livestream": {
  "en": "Terminate the livestream",
  "de": "Livestream beenden"
 },
 "stop the overheating drill": {
  "en": "Stop the overheating drill",
  "de": "Überhitzten Bohrer stoppen"
 },
 "find the package": {
  "en": "Find the package",
  "de": "Paket finden"
 },
 "report the suspects' vehicle": {
  "en": "Report the suspects' vehicle",
  "de": "Fahrzeug der Verdächtigen melden"
 },
 "report potential evidence": {
  "en": "Report potential evidence",
  "de": "Mögliche Beweise melden"
 },
 "find officer rodriguez": {
  "en": "Find Officer Rodriguez",
  "de": "Officer Rodriguez finden"
 },
 "report the weapons storage": {
  "en": "Report the weapons storage",
  "de": "Waffenlager melden"
 },
 "report the chemical weapons cargo": {
  "en": "Report the chemical weapons cargo",
  "de": "Chemiewaffen-Fracht melden"
 },
 "report the suspicious laptop": {
  "en": "Report the suspicious laptop",
  "de": "Verdächtigen Laptop melden"
 },
 "report or defuse the bombs": {
  "en": "Report or defuse the bombs",
  "de": "Bomben melden oder entschärfen"
 },
 "apprehend the vip suspect": {
  "en": "Apprehend the VIP suspect",
  "de": "VIP-Verdächtigen festnehmen"
 },
 "intercept the detonator's safe signal": {
  "en": "Intercept the detonator's safe signal",
  "de": "Sicherheitssignal des Zünders abfangen"
 },
 "disable the detonator": {
  "en": "Disable the detonator",
  "de": "Zünder unschädlich machen"
 },
 "secure the chapter president": {
  "en": "Secure the chapter president",
  "de": "Chapter-Präsidenten sichern"
 },
 "report illegal weapons": {
  "en": "Report illegal weapons",
  "de": "Illegale Waffen melden"
 },
 "report the body": {
  "en": "Report the body",
  "de": "Leiche melden"
 },
 "report the weapons in the basement": {
  "en": "Report the weapons in the basement",
  "de": "Waffen im Keller melden"
 },
 "escort the vip": {
  "en": "Escort the VIP",
  "de": "VIP eskortieren"
 },
 "report the shipping manifest": {
  "en": "Report the shipping manifest",
  "de": "Frachtpapiere melden"
 },
 "report both hidden caches": {
  "en": "Report both hidden caches",
  "de": "Beide Verstecke melden"
 }
};

export const RON_EXTRA_MAPS = [
 {
  "id": "ron_overdrive",
  "game": "ron",
  "dlc": "the_fifth_gate",
  "name": "The Last Roadhouse",
  "codename": "Overdrive",
  "image": "",
  "situation": "A biker chapter holds a diner and bar on the edge of town while the Domestic Guard moves into the city.",
  "suspects": "Armed bikers. The chapter president should be taken alive.",
  "blueprints": [],
  "entryPoints": [],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Secure the chapter president",
   "Report illegal weapons",
   "Report the body"
  ],
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Chapter President",
     "image": "",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A", "placed": false,
     "build": "N/A",
     "dob": "N/A",
     "desc": "Take alive.",
     "desc_en": "Take alive.",
     "desc_de": "Lebend festnehmen."
    }
   ]
  },
  "situation_de": "Ein Biker-Chapter hält ein Diner mit Bar am Stadtrand, während die Domestic Guard in die Stadt einrückt.",
  "suspects_de": "Bewaffnete Biker. Der Chapter-Präsident soll lebend gefasst werden."
 },
 {
  "id": "ron_no_reservations",
  "game": "ron",
  "dlc": "the_fifth_gate",
  "name": "Red Silk Lantern Court",
  "codename": "No Reservations",
  "image": "",
  "situation": "The first operation in Los Sueños' Chinatown takes place in a busy venue.",
  "suspects": "Armed suspects among many civilians.",
  "blueprints": [],
  "entryPoints": [],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Report the weapons in the basement"
  ],
  "poi": {
   "civilians": [],
   "suspects": []
  },
  "situation_de": "Der erste Einsatz in der Chinatown von Los Sueños findet in einem belebten Lokal statt.",
  "suspects_de": "Bewaffnete Verdächtige zwischen vielen Zivilisten."
 },
 {
  "id": "ron_exodus",
  "game": "ron",
  "dlc": "the_fifth_gate",
  "name": "Sabotka Fishing Co.",
  "codename": "Exodus",
  "image": "",
  "situation": "A VIP has to be escorted through a sprawling dockside fishery.",
  "suspects": "Armed suspects along the whole route.",
  "blueprints": [],
  "entryPoints": [],
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Escort the VIP",
   "Report the shipping manifest",
   "Report both hidden caches"
  ],
  "poi": {
   "civilians": [],
   "suspects": []
  },
  "situation_de": "Eine VIP muss durch eine weitläufige Fischfabrik am Hafen eskortiert werden.",
  "suspects_de": "Bewaffnete Verdächtige entlang der gesamten Route."
 }
];
