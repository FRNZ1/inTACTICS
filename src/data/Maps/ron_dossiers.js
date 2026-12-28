// Mission dossiers: case data, photos and persons from readyornot.wiki.gg and ready-or-not.fandom.com (CC BY-SA), texts written for this app.
// Applied on top of ron_maps.js. Superadmin edits and cloud data always win over these values.
export const RON_DOSSIERS = {
 "ron_gas": {
  "caseFile": {
   "caseName": "Gas",
   "date": "2025-02-03",
   "time": "23:00",
   "location": "4U Gas Station, 5th St, South Los Suenos",
   "groups": "Delinquents",
   "tip": "One floor with entrances on every side. Crystal hides in the electrical closet of the staff area, the manager lies in the hallway behind the till. Expect more than three suspects.",
   "tip_de": "Ein Stockwerk mit Eingängen auf allen Seiten. Crystal versteckt sich im Elektroraum des Personalbereichs, der Filialleiter liegt im Flur hinter der Kasse. Rechnet mit mehr als drei Verdächtigen."
  },
  "situation": "Armed young addicts are robbing a gas station. Shots were reported inside, and staff and customers are trapped.",
  "suspects": "Three known suspects who may be on meth: Andre Williams, Zion Pretlow and Jayden Fletcher.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/4U_Gas_Station_location.png",
   "https://readyornot.wiki.gg/images/Onlooker_Photograph.png",
   "https://readyornot.wiki.gg/images/CCTV_Screengrab.png",
   "https://readyornot.wiki.gg/images/Media_Coverage.png",
   "https://readyornot.wiki.gg/images/RoNGas1.png",
   "https://readyornot.wiki.gg/images/4U_Gas_Station_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/4U_Gas_Station_location.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Onlooker_Photograph.png": {
    "en": "Photo by a witness",
    "de": "Foto eines Zeugen"
   },
   "https://readyornot.wiki.gg/images/CCTV_Screengrab.png": {
    "en": "Security camera",
    "de": "Überwachungskamera"
   },
   "https://readyornot.wiki.gg/images/Media_Coverage.png": {
    "en": "News report",
    "de": "Nachrichtenbeitrag"
   },
   "https://readyornot.wiki.gg/images/4U_Gas_Station_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   },
   "https://readyornot.wiki.gg/images/RoNGas1.png": {
    "en": "Inside the shop",
    "de": "Im Verkaufsraum"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Thank_You,_Come_Again",
  "poi": {
   "civilians": [
    {
     "name": "Sharla Leighton",
     "image": "https://readyornot.wiki.gg/images/Sharla_Leighton.png",
     "sex": "Female",
     "height": "5'-6\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "04/11/1998",
     "placed": false,
     "desc": "Called 911 from her hiding place. Important witness, her daughter Crystal is also inside.",
     "desc_en": "Called 911 from her hiding place. Important witness, her daughter Crystal is also inside.",
     "desc_de": "Rief aus ihrem Versteck den Notruf. Wichtige Zeugin, auch ihre Tochter Crystal ist im Gebäude."
    },
    {
     "name": "Crystal Leighton",
     "image": "https://readyornot.wiki.gg/images/Cristal_Leighton.png",
     "sex": "Female",
     "height": "4'-8\"",
     "weight": "91lb",
     "build": "Small",
     "dob": "03/15/2007",
     "placed": false,
     "desc": "Sharla's daughter, separated from her at the start. Probably hiding in a small room.",
     "desc_en": "Sharla's daughter, separated from her at the start. Probably hiding in a small room.",
     "desc_de": "Sharlas Tochter, wurde anfangs von ihr getrennt. Versteckt sich vermutlich in einem kleinen Raum."
    },
    {
     "name": "Mudasir Varma",
     "image": "https://readyornot.wiki.gg/images/Mudasir_Varma.png",
     "sex": "Male",
     "height": "5'-6\"",
     "weight": "N/A",
     "build": "Medium",
     "dob": "01/01/1979",
     "placed": false,
     "desc": "Manager of the station. Called 911 and has not answered since.",
     "desc_en": "Manager of the station. Called 911 and has not answered since.",
     "desc_de": "Leiter der Tankstelle. Rief den Notruf und meldet sich seitdem nicht mehr."
    }
   ],
   "suspects": [
    {
     "name": "Andre Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Andre_Williams..png/400px-Andre_Williams..png",
     "sex": "Male",
     "height": "6'-3\"",
     "weight": "165lb",
     "build": "Medium",
     "dob": "05/20/2005",
     "placed": false,
     "desc": "Student who was recently in a shootout with a rival gang.",
     "desc_en": "Student who was recently in a shootout with a rival gang.",
     "desc_de": "Schüler, war kürzlich an einer Schießerei mit einer anderen Gang beteiligt."
    },
    {
     "name": "Jayden Fletcher",
     "image": "https://readyornot.wiki.gg/images/thumb/Jayden_Fletcher.png/400px-Jayden_Fletcher.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "180lb",
     "build": "Slim",
     "dob": "09/02/2005",
     "placed": false,
     "desc": "Lives with his brother, on probation and in a drug programme.",
     "desc_en": "Lives with his brother, on probation and in a drug programme.",
     "desc_de": "Lebt bei seinem Bruder, auf Bewährung und in einem Drogenprogramm."
    },
    {
     "name": "Zion Pretlow",
     "image": "https://readyornot.wiki.gg/images/thumb/Zion_Pretlow.png/400px-Zion_Pretlow.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "175lb",
     "build": "Medium",
     "dob": "12/12/2004",
     "placed": false,
     "desc": "Known in the area as a drug dealer. Expelled from school.",
     "desc_en": "Known in the area as a drug dealer. Expelled from school.",
     "desc_de": "In der Gegend als Dealer bekannt. Von der Schule verwiesen."
    }
   ]
  },
  "situation_de": "Bewaffnete junge Süchtige überfallen eine Tankstelle. Im Gebäude fielen Schüsse, Personal und Kunden sitzen fest.",
  "suspects_de": "Drei bekannte Verdächtige, möglicherweise unter Meth: Andre Williams, Zion Pretlow und Jayden Fletcher.",
  "objectives": [
   "Bring order to chaos",
   "Rescue all civilians",
   "Find Crystal Leighton",
   "Find the store manager",
   "Report the incapacitated veteran"
  ],
  "image": "https://readyornot.wiki.gg/images/4U_Gas_Station_location.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Gas_Briefing_01.ogg/Gas_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Gas_Briefing_01.ogg",
    "transcript": "Situation: Armed robbery at the 4U station, first calls around 23:00, shots heard at 23:45. Manager Mudasir Varma, Sharla Leighton and her daughter Crystal are inside.\nSuspects: Andre Williams, Zion Pretlow and Jayden Fletcher, possibly on meth. No body armor expected, one has a 9mm pistol.\nEntry: Front door, diner side in the north and two side doors. One needs a keycard from the Knox Box. Check the garage in the east.",
    "transcript_de": "Lage: Bewaffneter Überfall auf die 4U-Tankstelle, erste Notrufe gegen 23:00 Uhr, Schüsse um 23:45 Uhr. Drinnen sind Filialleiter Mudasir Varma, Sharla Leighton und ihre Tochter Crystal.\nTäter: Andre Williams, Zion Pretlow und Jayden Fletcher, eventuell auf Meth. Wohl keine Schutzwesten, einer hat eine 9-mm-Pistole.\nZugang: Vordertür, Diner-Seite im Norden und zwei Seitentüren. Eine braucht eine Keycard aus der Knox Box. Garage im Osten prüfen.",
    "summary": true
   },
   {
    "title": "Sharla's 911 Call",
    "title_de": "Sharlas Notruf",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Sharla%27s_911_Call.wav/Sharla%27s_911_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Sharla%27s_911_Call.wav",
    "transcript": "Caller: Sharla is stuck in the station during the shooting and has lost sight of her daughter.\nDispatch: Tells her to hide and stay on the line. She then hears someone coming.",
    "transcript_de": "Anruferin: Sharla sitzt während der Schüsse in der Tankstelle fest und hat ihre Tochter verloren.\nLeitstelle: Sie soll sich verstecken und dranbleiben. Dann hört sie jemanden kommen.",
    "summary": true
   },
   {
    "title": "Mudasir's 911 Call",
    "title_de": "Mudasirs Notruf",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Mudasir%27s_911_Call.wav/Mudasir%27s_911_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Mudasir%27s_911_Call.wav",
    "transcript": "Caller: Mudasir reports the robbery from the back room and asks for quick help.\nEnd: He is about to say how many attackers he saw when the call breaks off.",
    "transcript_de": "Anrufer: Mudasir meldet den Überfall aus dem Hinterzimmer und bittet um schnelle Hilfe.\nEnde: Bevor er die Zahl der Täter nennen kann, bricht das Gespräch ab.",
    "summary": true
   }
  ]
 },
 "ron_23mb": {
  "caseFile": {
   "caseName": "Streamer",
   "date": "2025-12-08",
   "time": "10:30",
   "location": "San Uriel Condominiums, San Uriel",
   "groups": "",
   "tip": "Enter through the atrium or the fire escape. The atrium can be shot at from above. The server farm is on the second floor, Michael's room with the PC on the third.",
   "tip_de": "Zugang über das Atrium oder die Feuertreppe. Das Atrium ist von oben einsehbar. Die Serverfarm liegt im zweiten Geschoss, Michaels Zimmer mit dem PC im dritten."
  },
  "situation": "A caller says he killed his mother and holds his younger brother in an apartment. Contact has been lost.",
  "suspects": "Michael Williams, probably armed. More suspects guard an illegal server farm in the same building.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/23_Megabytes_a_Second.png",
   "https://readyornot.wiki.gg/images/Milky_Toes_Thumbnail.png",
   "https://readyornot.wiki.gg/images/Overdue_Bill.png",
   "https://readyornot.wiki.gg/images/911_Transcript.png",
   "https://readyornot.wiki.gg/images/23mbs_server_room.png",
   "https://readyornot.wiki.gg/images/23megabytespersecond.jpg",
   "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Bottom_Floor.png",
   "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Top_Floor.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/23_Megabytes_a_Second.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Milky_Toes_Thumbnail.png": {
    "en": "Stream thumbnail",
    "de": "Stream-Vorschaubild"
   },
   "https://readyornot.wiki.gg/images/Overdue_Bill.png": {
    "en": "Unpaid bill",
    "de": "Offene Rechnung"
   },
   "https://readyornot.wiki.gg/images/911_Transcript.png": {
    "en": "911 transcript",
    "de": "Notrufprotokoll"
   },
   "https://readyornot.wiki.gg/images/23mbs_server_room.png": {
    "en": "Server room",
    "de": "Serverraum"
   },
   "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Bottom_Floor.png": {
    "en": "Floor plan, lower floor",
    "de": "Grundriss, untere Etage"
   },
   "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Top_Floor.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   },
   "https://readyornot.wiki.gg/images/23megabytespersecond.jpg": {
    "en": "Courtyard",
    "de": "Innenhof"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/23_Megabytes_a_Second",
  "poi": {
   "civilians": [
    {
     "name": "Cassandra Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Cassandra_Williams.png/400px-Cassandra_Williams.png",
     "sex": "Female",
     "height": "5'-6\"",
     "weight": "135lb",
     "build": "Small",
     "dob": "02/10/1980",
     "placed": false,
     "desc": "Mother of Michael and Demarcus. Reported dead in the 911 call.",
     "desc_en": "Mother of Michael and Demarcus. Reported dead in the 911 call.",
     "desc_de": "Mutter von Michael und Demarcus. Im Notruf als tot gemeldet."
    },
    {
     "name": "Demarcus Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Demarcus_Williams.png/400px-Demarcus_Williams.png",
     "sex": "Male",
     "height": "5'-5\"",
     "weight": "195lb",
     "build": "Heavy",
     "dob": "07/20/2010",
     "placed": false,
     "desc": "Michael's younger brother, still at school. Held in the apartment.",
     "desc_en": "Michael's younger brother, still at school. Held in the apartment.",
     "desc_de": "Michaels jüngerer Bruder, geht noch zur Schule. Wird in der Wohnung festgehalten."
    },
    {
     "name": "Other Civilians",
     "image": "https://readyornot.wiki.gg/images/thumb/Other_Civilians_23_Megabytes_a_Second.png/400px-Other_Civilians_23_Megabytes_a_Second.png",
     "sex": "Varied",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Residents and visitors who are still unaccounted for.",
     "desc_en": "Residents and visitors who are still unaccounted for.",
     "desc_de": "Bewohner und Besucher, deren Verbleib noch unklar ist."
    }
   ],
   "suspects": [
    {
     "name": "Michael Williams",
     "image": "https://readyornot.wiki.gg/images/thumb/Michael_Williams.png/400px-Michael_Williams.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "220lb",
     "build": "Heavy",
     "dob": "10/21/2001",
     "placed": false,
     "desc": "Streamer known as MilkyToes. Barricaded in his apartment with his brother.",
     "desc_en": "Streamer known as MilkyToes. Barricaded in his apartment with his brother.",
     "desc_de": "Streamer, bekannt als MilkyToes. Hat sich mit seinem Bruder in der Wohnung verschanzt."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Streamer_Briefing_01.wav/Streamer_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Streamer_Briefing_01.wav",
    "transcript": "Situation: Michael Williams has shot his mother and holds his brother Demarcus in an apartment in San Uriel. He no longer answers.\nLocation: He lives in number 14 and also owns 13 and 15. Residents of 11, 12 and 16 are out or sheltering.\nEntry: Main atrium or the fire escape to the upper floors.",
    "transcript_de": "Lage: Michael Williams hat seine Mutter erschossen und hält seinen Bruder Demarcus in einer Wohnung in San Uriel fest. Er antwortet nicht mehr.\nOrt: Er wohnt in Nummer 14, ihm gehören auch 13 und 15. Die Bewohner von 11, 12 und 16 sind draußen oder in Deckung.\nZugang: Atrium oder Feuertreppe zu den oberen Etagen.",
    "summary": true
   },
   {
    "title": "Michael Williams' 911 Call",
    "title_de": "Notruf von Michael Williams",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Michael_William%27s_911_Call.wav/Michael_William%27s_911_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Michael_William%27s_911_Call.wav",
    "transcript": "Caller: Michael confesses to killing his mother and threatens to kill his brother and himself.\nDemand: He wants the police to stay out and cuts the operator off.",
    "transcript_de": "Anrufer: Michael gesteht, seine Mutter getötet zu haben, und droht, auch seinen Bruder und sich zu töten.\nForderung: Die Polizei soll draußen bleiben. Er lässt die Leitstelle nicht ausreden.",
    "summary": true
   }
  ]
 },
 "ron_twisted": {
  "caseFile": {
   "caseName": "Meth",
   "date": "2025-09-29",
   "time": "03:30",
   "location": "55 Darabont Avenue, 213 Park",
   "groups": "Drug Dealers",
   "tip": "The main house, a second house and a tunnel system belong together. Two labs, the storage and the cash cache are spread across them.",
   "tip_de": "Haupthaus, zweites Haus und Tunnelsystem gehören zusammen. Zwei Labore, das Lager und das Geldversteck sind darauf verteilt."
  },
  "situation": "A witness points to meth production by Los Locos in two houses that are linked by tunnels.",
  "suspects": "Unpredictable suspects, some armed. An enforcer known only as John Doe may be on site.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/213_Park_Homes_location.png",
   "https://readyornot.wiki.gg/images/Undercover_Photo.png",
   "https://readyornot.wiki.gg/images/Bodycam_Image.png",
   "https://readyornot.wiki.gg/images/Photo_of_Reece.png",
   "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png",
   "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/213_Park_Homes_location.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Undercover_Photo.png": {
    "en": "Undercover photo",
    "de": "Verdeckte Aufnahme"
   },
   "https://readyornot.wiki.gg/images/Bodycam_Image.png": {
    "en": "Bodycam image",
    "de": "Bodycam-Bild"
   },
   "https://readyornot.wiki.gg/images/Photo_of_Reece.png": {
    "en": "Photo of Reece",
    "de": "Foto von Reece"
   },
   "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   },
   "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Twisted_Nerve",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "John Doe",
     "image": "https://readyornot.wiki.gg/images/thumb/John_Doe.png/400px-John_Doe.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "N/A",
     "build": "Large",
     "dob": "N/A",
     "placed": false,
     "desc": "Member of a biker gang who handles interrogations. Real name unknown.",
     "desc_en": "Member of a biker gang who handles interrogations. Real name unknown.",
     "desc_de": "Mitglied einer Bikergang, führt Verhöre durch. Echter Name unbekannt."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/213_Park_Homes_location.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Meth_Briefing_01.ogg/Meth_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Meth_Briefing_01.ogg",
    "transcript": "Situation: A note found on a gas station robber and a tortured courier both point to a meth lab in 213 Park.\nLocation: Two empty houses. The lab is in a hidden garage below the property.\nOrders: Arrest at least two suspects for the detectives. Expect people on meth, gang members and guns.",
    "transcript_de": "Lage: Ein Zettel bei einem Tankstellenräuber und ein gefolterter Kurier führen zu einem Meth-Labor in 213 Park.\nOrt: Zwei leere Häuser. Das Labor liegt in einer versteckten Garage unter dem Grundstück.\nAuftrag: Mindestens zwei Täter für die Ermittler festnehmen. Mit Berauschten, Gangmitgliedern und Waffen rechnen.",
    "summary": true
   },
   {
    "title": "Witness Statement of Reece Haynes",
    "title_de": "Aussage von Reece Haynes",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Witness-Statement-of-Reece-Haynes.ogg/Witness-Statement-of-Reece-Haynes.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Witness-Statement-of-Reece-Haynes.ogg",
    "transcript": "Witness: Courier Reece kept drug money to start over with Reba and Archie. The gang found him and tortured him in the attic.\nNames: Julio runs things, a man called Frank does the torturing.\nInfo: The lab is underground, big customers come late at night.",
    "transcript_de": "Zeuge: Kurier Reece behielt Drogengeld, um mit Reba und Archie neu anzufangen. Die Gang fand ihn und folterte ihn auf dem Dachboden.\nNamen: Julio hat das Sagen, ein Mann namens Frank foltert.\nInfo: Das Labor liegt unter der Erde, Großkunden kommen spät nachts.",
    "summary": true
   }
  ]
 },
 "ron_spider": {
  "caseFile": {
   "caseName": "Agency",
   "date": "2025-12-21",
   "time": "13:25",
   "location": "7408 Martinez Boulevard, The Row",
   "groups": "",
   "tip": "Four areas: street, agency, convenience store and a courtyard between the two buildings. The store to the right of the start is a second way in.",
   "tip_de": "Vier Bereiche: Straße, Agentur, Kiosk und ein Innenhof zwischen beiden Gebäuden. Der Kiosk rechts vom Startpunkt ist ein zweiter Weg hinein."
  },
  "situation": "Arrest warrant at a talent agency that is tied to an exploitation ring. The owner has barricaded himself inside.",
  "suspects": "George Brixley, a former Signal Corps officer, and several hired guards, some of them disguised.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Agency_preview.png",
   "https://readyornot.wiki.gg/images/Bodycam_Image_The_Spider.png",
   "https://readyornot.wiki.gg/images/CCTV_Photo_The_Spider.png",
   "https://readyornot.wiki.gg/images/Brixley_Military_Discharge.png",
   "https://readyornot.wiki.gg/images/The_Spider_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Agency_preview.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Bodycam_Image_The_Spider.png": {
    "en": "Bodycam image",
    "de": "Bodycam-Bild"
   },
   "https://readyornot.wiki.gg/images/CCTV_Photo_The_Spider.png": {
    "en": "Security camera",
    "de": "Überwachungskamera"
   },
   "https://readyornot.wiki.gg/images/Brixley_Military_Discharge.png": {
    "en": "Brixley's discharge papers",
    "de": "Brixleys Entlassungspapiere"
   },
   "https://readyornot.wiki.gg/images/The_Spider_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/The_Spider",
  "poi": {
   "civilians": [
    {
     "name": "Potential Civilians",
     "image": "https://readyornot.wiki.gg/images/thumb/Potential_Civilians.png/400px-Potential_Civilians.png",
     "sex": "Female",
     "height": "N/A",
     "weight": "N/A",
     "build": "N/A",
     "dob": "N/A",
     "placed": false,
     "desc": "Some people were able to leave, others are probably still inside.",
     "desc_en": "Some people were able to leave, others are probably still inside.",
     "desc_de": "Einige konnten das Gebäude verlassen, andere sind wohl noch darin."
    }
   ],
   "suspects": [
    {
     "name": "George Brixley",
     "image": "https://readyornot.wiki.gg/images/thumb/Brixley_Briefing_Photo.png/400px-Brixley_Briefing_Photo.png",
     "sex": "Male",
     "height": "6'-2\"",
     "weight": "230lb",
     "build": "Large",
     "dob": "11/20/1984",
     "placed": false,
     "desc": "Owner of the agency and former Signal Corps officer with a prison record.",
     "desc_en": "Owner of the agency and former Signal Corps officer with a prison record.",
     "desc_de": "Inhaber der Agentur und vorbestrafter früherer Offizier des Signal Corps."
    },
    {
     "name": "Unknown Suspects",
     "image": "https://readyornot.wiki.gg/images/thumb/Unknown_Suspects_The_Spider.png/400px-Unknown_Suspects_The_Spider.png",
     "sex": "N/A",
     "height": "Varied",
     "weight": "N/A",
     "build": "N/A",
     "dob": "N/A",
     "placed": false,
     "desc": "Several disguised people seen entering the building.",
     "desc_en": "Several disguised people seen entering the building.",
     "desc_de": "Mehrere verkleidete Personen, die das Gebäude betraten."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Agency_preview.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Agency_Briefing_01.ogg/Agency_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Agency_Briefing_01.ogg",
    "transcript": "Target: George Brixley, 7408 Martinez Boulevard. Previously convicted, trained with firearms and probably armed.\nCivilians: The agency works around the clock. At least one woman and possibly children are inside.\nEntry: Three known doors on the front, third and fourth side. The floor plans are old, the building used to be a clinic.",
    "transcript_de": "Ziel: George Brixley, 7408 Martinez Boulevard. Vorbestraft, an Waffen ausgebildet und wohl bewaffnet.\nZivilisten: Die Agentur arbeitet rund um die Uhr. Mindestens eine Frau und vielleicht Kinder sind drin.\nZugang: Drei bekannte Türen an der Vorderseite, der dritten und der vierten Seite. Die Pläne sind alt, früher war dort eine Klinik.",
    "summary": true
   },
   {
    "title": "Homeless Complaint",
    "title_de": "Hinweis eines Obdachlosen",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Homeless_Complaint.wav/Homeless_Complaint.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Homeless_Complaint.wav",
    "transcript": "Witness: A homeless man says women and many children go into the agency every day.\nWarning: Armed men come on Sundays. Some went in this morning and are still there.",
    "transcript_de": "Zeuge: Ein Obdachloser sagt, dass täglich Frauen und viele Kinder in die Agentur gehen.\nWarnung: Sonntags kommen Bewaffnete. Einige sind seit heute Morgen im Gebäude.",
    "summary": true
   }
  ]
 },
 "ron_lethal": {
  "caseFile": {
   "caseName": "Ridgeline",
   "date": "2025-08-20",
   "time": "14:25",
   "location": "Sullivan's Slope, Makade Falls, Makade",
   "groups": "",
   "tip": "Nearly every door can be rigged, so check with the mirror gun first. The stolen files are in the kitchen. There are no civilians here.",
   "tip_de": "Fast jede Tür kann mit Sprengfallen gesichert sein, also zuerst mit der Mirrorgun prüfen. Die gestohlenen Akten liegen in der Küche. Zivilisten gibt es hier nicht."
  },
  "situation": "After ambushing officers at the East Makade station, the shooter fled to his cabin. The warrant is served there.",
  "suspects": "Gerard Scott, a former USIA analyst with a rifle, and two accomplices.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/T_Ridgeline_Image.png",
   "https://readyornot.wiki.gg/images/Ridgeline_LStoday.png",
   "https://readyornot.wiki.gg/images/Ridgeline_Flyer.png",
   "https://readyornot.wiki.gg/images/Ridgeline_TV.png",
   "https://readyornot.wiki.gg/images/T_ridgeline_map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/T_Ridgeline_Image.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Ridgeline_LStoday.png": {
    "en": "Newspaper article",
    "de": "Zeitungsartikel"
   },
   "https://readyornot.wiki.gg/images/Ridgeline_Flyer.png": {
    "en": "Hiking trail flyer",
    "de": "Flyer zum Wanderweg"
   },
   "https://readyornot.wiki.gg/images/Ridgeline_TV.png": {
    "en": "News report",
    "de": "Nachrichtenbeitrag"
   },
   "https://readyornot.wiki.gg/images/T_ridgeline_map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/A_Lethal_Obsession",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Gerard Scott",
     "image": "https://readyornot.wiki.gg/images/thumb/Ridgeline_SuspectBrief.png/400px-Ridgeline_SuspectBrief.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A",
     "build": "N/A",
     "dob": "09/01/1947",
     "placed": false,
     "desc": "Former USIA employee, medically discharged in 2005. Little else is known.",
     "desc_en": "Former USIA employee, medically discharged in 2005. Little else is known.",
     "desc_de": "Früherer USIA-Mitarbeiter, 2005 aus medizinischen Gründen entlassen. Sonst ist wenig bekannt."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/T_Ridgeline_Image.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Ridgeline_Briefing_01.wav/Ridgeline_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Ridgeline_Briefing_01.wav",
    "transcript": "Situation: Three officers are dead and three critically hurt after an ambush at Makade station. The shooter set a car on fire as bait.\nTarget: Gerard Scott, former USIA office worker. An RV licence plate led to his compound on Sullivan's Slope.\nOrders: Go in fast but stay calm. He has a rifle and is ready to shoot.",
    "transcript_de": "Lage: Nach einem Hinterhalt an der Station Makade sind drei Polizisten tot und drei schwer verletzt. Als Köder brannte ein Auto.\nZiel: Gerard Scott, früher Bürokraft bei der USIA. Das Kennzeichen eines Wohnmobils führte zu seinem Grundstück an Sullivan's Slope.\nAuftrag: Schnell vorgehen, aber ruhig bleiben. Er hat ein Gewehr und schießt sofort.",
    "summary": true
   },
   {
    "title": "East Makade Station Radio Call",
    "title_de": "Funkspruch East Makade Station",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Ridgeline_911_01.wav/Ridgeline_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Ridgeline_911_01.wav",
    "transcript": "Officer: Unit 15-L-32 reports several officers down and asks for medics, backup and SWAT.\nDispatch: Passes it to all units. Nobody knows where the shooter is.",
    "transcript_de": "Polizist: Einheit 15-L-32 meldet mehrere verletzte Kollegen und fordert Sanitäter, Verstärkung und SWAT an.\nLeitstelle: Gibt es an alle weiter. Der Aufenthaltsort des Schützen ist unbekannt.",
    "summary": true
   }
  ]
 },
 "ron_ides": {
  "caseFile": {
   "caseName": "Penthouse",
   "date": "2025-10-01",
   "time": "11:00",
   "location": "Brisa Cove Luxury Apartments, Brisa Cove",
   "groups": "The Left Behind",
   "tip": "The two entry points are at opposite ends of the floor. Bring rounds that defeat armor, check doors for traps and do not rely on CS gas. Apartments 1201/1202 and 1203/1204 are connected.",
   "tip_de": "Die beiden Zugänge liegen an entgegengesetzten Enden des Stockwerks. Nehmt panzerbrechende Munition, prüft Türen auf Fallen und verlasst euch nicht auf CS-Gas. Die Apartments 1201/1202 und 1203/1204 sind verbunden."
  },
  "situation": "After an attack on Senator Fremont, militants hold the 12th floor of the Brisa Cove apartments and several residents.",
  "suspects": "The Left Behind, probably veterans with body armor, custom rifles and M249 machine guns.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/T_Penthouse_image.png",
   "https://readyornot.wiki.gg/images/Penthouse_CCTV.png",
   "https://readyornot.wiki.gg/images/Penthouse_NewsArticle.png",
   "https://readyornot.wiki.gg/images/Penthouse_Protest.png",
   "https://readyornot.wiki.gg/images/Ides-of-march-Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/T_Penthouse_image.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Penthouse_CCTV.png": {
    "en": "Suspects clearing rooms",
    "de": "Verdächtige durchsuchen Räume"
   },
   "https://readyornot.wiki.gg/images/Penthouse_NewsArticle.png": {
    "en": "News article on the rally",
    "de": "Artikel zur Kundgebung"
   },
   "https://readyornot.wiki.gg/images/Penthouse_Protest.png": {
    "en": "Protest in the city",
    "de": "Protest in der Stadt"
   },
   "https://readyornot.wiki.gg/images/Ides-of-march-Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Ides_of_March",
  "poi": {
   "civilians": [
    {
     "name": "Laurie Bower",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Laurie.png/400px-Penthouse_Laurie.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "180lb",
     "build": "Tall",
     "dob": "08/22/1966",
     "placed": false,
     "desc": "Music producer, lives in apartment 1202.",
     "desc_en": "Music producer, lives in apartment 1202.",
     "desc_de": "Musikproduzent, wohnt in Apartment 1202."
    },
    {
     "name": "David Sfarlenn",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Sailor.png/400px-Penthouse_Sailor.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "150lb",
     "build": "Medium",
     "dob": "02/02/1957",
     "placed": false,
     "desc": "Retired navy officer, lives in apartment 1203.",
     "desc_en": "Retired navy officer, lives in apartment 1203.",
     "desc_de": "Marineoffizier im Ruhestand, wohnt in Apartment 1203."
    },
    {
     "name": "Barbara Penshaw",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Wife.png/400px-Penthouse_Wife.png",
     "sex": "Female",
     "height": "5'-6\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "05/02/1965",
     "placed": false,
     "desc": "Lives in apartment 1204 with her husband Erik.",
     "desc_en": "Lives in apartment 1204 with her husband Erik.",
     "desc_de": "Wohnt mit ihrem Mann Erik in Apartment 1204."
    },
    {
     "name": "Erik Penshaw",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_Husband.png/400px-Penthouse_Husband.png",
     "sex": "Male",
     "height": "5'-8\"",
     "weight": "145lb",
     "build": "Small",
     "dob": "02/06/1963",
     "placed": false,
     "desc": "Was on the phone with his lawyer when the shooting began. Apartment 1204.",
     "desc_en": "Was on the phone with his lawyer when the shooting began. Apartment 1204.",
     "desc_de": "Telefonierte bei Beginn der Schüsse mit seinem Anwalt. Apartment 1204."
    }
   ],
   "suspects": [
    {
     "name": "The \"Left Behind\"",
     "image": "https://readyornot.wiki.gg/images/thumb/Penthouse_SuspectBrief.png/400px-Penthouse_SuspectBrief.png",
     "sex": "Male",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Militant group, probably combat veterans. Well trained and armed.",
     "desc_en": "Militant group, probably combat veterans. Well trained and armed.",
     "desc_de": "Militante Gruppe, vermutlich Veteranen mit Kampferfahrung. Gut ausgebildet und bewaffnet."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/T_Penthouse_image.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Penthouse_Briefing_01.ogg/Penthouse_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Penthouse_Briefing_01.ogg",
    "transcript": "Situation: Senator Fremont was shot at a rally in Brisa Cove Memorial Park and is barely alive. The shooter was in a building to the south.\nSuspects: Several people on the 12th floor, possibly from a veterans group that had threatened him.\nOrders: The floors below are clear. Search every apartment with a view of the park, and the roof.",
    "transcript_de": "Lage: Senator Fremont wurde bei einer Kundgebung im Brisa Cove Memorial Park angeschossen und ist in Lebensgefahr. Die Schüsse kamen aus einem Gebäude südlich des Parks.\nTäter: Mehrere Personen in der 12. Etage, eventuell aus einer Veteranengruppe, die ihn bedroht hatte.\nAuftrag: Die Etagen darunter sind geräumt. Jede Wohnung mit Blick auf den Park und das Dach durchsuchen.",
    "summary": true
   },
   {
    "title": "911 Call from Brisa Cove Memorial Park",
    "title_de": "Notruf aus dem Brisa Cove Memorial Park",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Penthouse_911_01.wav/Penthouse_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Penthouse_911_01.wav",
    "transcript": "Caller: Carlos saw the senator collapse during his speech after a gunshot.\nInfo: He believes in a sniper from far away and sees no shooter in the crowd.",
    "transcript_de": "Anrufer: Carlos sah, wie der Senator während der Rede nach einem Schuss zusammenbrach.\nInfo: Er vermutet einen Scharfschützen in der Ferne und sieht keinen Schützen in der Menge.",
    "summary": true
   }
  ]
 },
 "ron_sinuous": {
  "caseFile": {
   "caseName": "Datacenter",
   "date": "2025-12-15",
   "time": "20:00",
   "location": "52 E Temple Hills St, Colina Beach",
   "groups": "Mindjot",
   "tip": "Ways in: lobby, loading bay, back door and a ladder to the roof. The loading bay leads to the server room but has little cover. Keycards open the meeting, electrical and staging rooms.",
   "tip_de": "Zugänge: Lobby, Laderampe, Hintertür und eine Leiter aufs Dach. Die Laderampe führt zum Serverraum, bietet aber wenig Deckung. Keycards öffnen Besprechungs-, Elektro- und Vorbereitungsraum."
  },
  "situation": "Search of a data center whose servers turned up in an exploitation case.",
  "suspects": "A heavily armed private security team, nervous after robberies by fake police.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Sinuous_Trail.png",
   "https://readyornot.wiki.gg/images/Dark_Web_Photograph.png",
   "https://readyornot.wiki.gg/images/Server_Sale.png",
   "https://readyornot.wiki.gg/images/Data_Center_Lobby.jpg",
   "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Sinuous_Trail.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Dark_Web_Photograph.png": {
    "en": "Weapons offer on the dark web",
    "de": "Waffenangebot im Darknet"
   },
   "https://readyornot.wiki.gg/images/Server_Sale.png": {
    "en": "Server for sale",
    "de": "Server zum Verkauf"
   },
   "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   },
   "https://readyornot.wiki.gg/images/Data_Center_Lobby.jpg": {
    "en": "Lobby",
    "de": "Lobby"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Sinuous_Trail",
  "poi": {
   "civilians": [
    {
     "name": "Mindjot Staff",
     "image": "https://readyornot.wiki.gg/images/thumb/Mindjot_Staff.png/400px-Mindjot_Staff.png",
     "sex": "Varied",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Small crew that keeps the last servers running.",
     "desc_en": "Small crew that keeps the last servers running.",
     "desc_de": "Kleines Team, das die letzten Server am Laufen hält."
    }
   ],
   "suspects": [
    {
     "name": "Mindjot Security",
     "image": "https://readyornot.wiki.gg/images/thumb/Mindjot_Security.png/400px-Mindjot_Security.png",
     "sex": "Varied",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Well armed and tense. May be involved in the illegal business.",
     "desc_en": "Well armed and tense. May be involved in the illegal business.",
     "desc_de": "Gut bewaffnet und angespannt. Möglicherweise am illegalen Geschäft beteiligt."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Sinuous_Trail.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Datacenter_Briefing_01.ogg/Datacenter_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Datacenter_Briefing_01.ogg",
    "transcript": "Situation: Search warrant for the Mindjot data center in Colina Beach. Its servers are linked to the arrested streamer.\nEntry: Lobby on side 1, a door on side 2, a loading bay on side 4 and possibly the roof.\nThreat: Armed and nervous guards, because robbers have posed as police before. Announce yourselves loudly, spare the hardware and check for staff.",
    "transcript_de": "Lage: Durchsuchung im Mindjot-Rechenzentrum in Colina Beach. Die Server hängen mit dem verhafteten Streamer zusammen.\nZugang: Lobby an Seite 1, Tür an Seite 2, Laderampe an Seite 4 und eventuell das Dach.\nGefahr: Bewaffnete und nervöse Wachleute, weil sich Räuber schon als Polizei ausgaben. Laut ankündigen, Technik schonen, auf Mitarbeiter achten.",
    "summary": true
   }
  ]
 },
 "ron_valley": {
  "caseFile": {
   "caseName": "Valley",
   "date": "2026-01-05",
   "time": "19:35",
   "location": "1962 Irwin Drive, Los Clemente",
   "groups": "Bolton Security",
   "tip": "From the gate you reach the upper wing with the gym. A bridge connects it to the guest area and Voll's office. Evidence is in the basement and the master bedroom.",
   "tip_de": "Vom Tor aus erreicht ihr den oberen Trakt mit dem Fitnessraum. Eine Brücke verbindet ihn mit dem Gästebereich und Volls Büro. Beweise liegen im Keller und im Hauptschlafzimmer."
  },
  "situation": "Arrest warrant at the mansion of Amos Voll during a party, before evidence can be destroyed.",
  "suspects": "Amos Voll, protected by armed Bolton Security staff.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls.png",
   "https://readyornot.wiki.gg/images/Tabloid_Description.png",
   "https://readyornot.wiki.gg/images/Social_Media_Post_Valley_of_the_Dolls.png",
   "https://readyornot.wiki.gg/images/Valley_Party.jpg",
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Basement.png",
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_First_Floor.png",
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Second_Floor.png",
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Third_Floor.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Tabloid_Description.png": {
    "en": "Tabloid report",
    "de": "Boulevardbericht"
   },
   "https://readyornot.wiki.gg/images/Social_Media_Post_Valley_of_the_Dolls.png": {
    "en": "Social media post",
    "de": "Social-Media-Beitrag"
   },
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Basement.png": {
    "en": "Floor plan, basement",
    "de": "Grundriss, Keller"
   },
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_First_Floor.png": {
    "en": "Floor plan, first level",
    "de": "Grundriss, erste Ebene"
   },
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Second_Floor.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   },
   "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Third_Floor.png": {
    "en": "Floor plan, third level",
    "de": "Grundriss, dritte Ebene"
   },
   "https://readyornot.wiki.gg/images/Valley_Party.jpg": {
    "en": "Party in the garden",
    "de": "Party im Garten"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Valley_of_the_Dolls",
  "poi": {
   "civilians": [
    {
     "name": "Daniela Voll",
     "image": "https://readyornot.wiki.gg/images/thumb/Daniela_Voll.png/400px-Daniela_Voll.png",
     "sex": "Female",
     "height": "5'-11\"",
     "weight": "125lb",
     "build": "Small",
     "dob": "02/10/1994",
     "placed": false,
     "desc": "Married to Amos for ten years, originally from Romania.",
     "desc_en": "Married to Amos for ten years, originally from Romania.",
     "desc_de": "Seit zehn Jahren mit Amos verheiratet, stammt aus Rumänien."
    },
    {
     "name": "Janey Voll",
     "image": "https://readyornot.wiki.gg/images/thumb/Janey_Voll.png/400px-Janey_Voll.png",
     "sex": "Female",
     "height": "5'-8\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "01/05/2008",
     "placed": false,
     "desc": "Daughter of Amos. Probably knows nothing about his business.",
     "desc_en": "Daughter of Amos. Probably knows nothing about his business.",
     "desc_de": "Tochter von Amos. Weiß wohl nichts von seinen Geschäften."
    }
   ],
   "suspects": [
    {
     "name": "Amos Voll",
     "image": "https://readyornot.wiki.gg/images/thumb/Amos_voll%27s_briefing_picture_.png/400px-Amos_voll%27s_briefing_picture_.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "175lb",
     "build": "Medium",
     "dob": "08/18/1981",
     "placed": false,
     "desc": "Film director and main suspect. May resist arrest.",
     "desc_en": "Film director and main suspect. May resist arrest.",
     "desc_de": "Filmregisseur und Hauptverdächtiger. Könnte sich wehren."
    },
    {
     "name": "Bolton Security",
     "image": "https://readyornot.wiki.gg/images/thumb/Bolton_Security.png/400px-Bolton_Security.png",
     "sex": "Male",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Voll's guards, many of them former police and soldiers.",
     "desc_en": "Voll's guards, many of them former police and soldiers.",
     "desc_de": "Volls Wachleute, viele davon frühere Polizisten und Soldaten."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Valley_Briefing_01.ogg/Valley_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Valley_Briefing_01.ogg",
    "transcript": "Target: Arrest and search warrant for Amos Voll, 1962 Irwin Drive. Payments from an offshore account link him to Brixley's crimes against children.\nThreat: Well armed guards, many of them former soldiers. Threat level is high.\nSituation: His daughter's birthday party is starting. Waiting is not possible, because police in Romania are about to freeze his assets and he would destroy evidence.",
    "transcript_de": "Ziel: Haft- und Durchsuchungsbefehl gegen Amos Voll, 1962 Irwin Drive. Zahlungen über ein Offshore-Konto verbinden ihn mit Brixleys Verbrechen an Kindern.\nGefahr: Gut bewaffnete Wachleute, viele davon Ex-Soldaten. Gefahrenstufe hoch.\nLage: Gerade beginnt die Geburtstagsfeier seiner Tochter. Warten geht nicht, weil die rumänische Polizei bald sein Vermögen einfriert und er dann Beweise vernichtet.",
    "summary": true
   }
  ]
 },
 "ron_ends": {
  "caseFile": {
   "caseName": "Beachfront",
   "date": "2025-12-03",
   "time": "14:25",
   "location": "128 Windy Coast Drive, Kawayu",
   "groups": "",
   "tip": "Start from the beach or the street. Three tight levels, so short weapons work best. The suspects shoot early and rarely give up.",
   "tip_de": "Start am Strand oder an der Straße. Drei enge Ebenen, kurze Waffen sind im Vorteil. Die Verdächtigen schießen früh und geben selten auf."
  },
  "situation": "The Tran brothers are suspected of converting rifles to full auto in the family's beach house.",
  "suspects": "Three brothers and a friend, plus a few Los Locos members. The parents live in the house.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/ENDSOFTHEEARTH.png",
   "https://readyornot.wiki.gg/images/Beachfront_Website.png",
   "https://readyornot.wiki.gg/images/Beachfront_Records.png",
   "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/ENDSOFTHEEARTH.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Beachfront_Website.png": {
    "en": "Website of the seller",
    "de": "Website des Verkäufers"
   },
   "https://readyornot.wiki.gg/images/Beachfront_Records.png": {
    "en": "Records",
    "de": "Aufzeichnungen"
   },
   "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Ends_of_the_Earth",
  "poi": {
   "civilians": [
    {
     "name": "Peter Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Dad.png/400px-Beachfront_Dad.png",
     "sex": "Male",
     "height": "5'-4\"",
     "weight": "150lb",
     "build": "Small",
     "dob": "11/20/1955",
     "placed": false,
     "desc": "Father of the brothers. Knows what they do and is ashamed of it.",
     "desc_en": "Father of the brothers. Knows what they do and is ashamed of it.",
     "desc_de": "Vater der Brüder. Weiß von ihren Taten und schämt sich dafür."
    },
    {
     "name": "Hue Nguyen",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Hue.png/400px-Beachfront_Hue.png",
     "sex": "Female",
     "height": "5'-1\"",
     "weight": "100lb",
     "build": "Small",
     "dob": "11/20/1965",
     "placed": false,
     "desc": "Mother of the brothers.",
     "desc_en": "Mother of the brothers.",
     "desc_de": "Mutter der Brüder."
    }
   ],
   "suspects": [
    {
     "name": "Anh \"Andy\" Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Andy.png/400px-Beachfront_Andy.png",
     "sex": "Male",
     "height": "5'-7\"",
     "weight": "135lb",
     "build": "Medium",
     "dob": "05/10/1991",
     "placed": false,
     "desc": "Oldest brother, probably runs the business.",
     "desc_en": "Oldest brother, probably runs the business.",
     "desc_de": "Ältester Bruder, leitet vermutlich das Geschäft."
    },
    {
     "name": "Thao \"Tom\" Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Thao.png/400px-Beachfront_Thao.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "170lb",
     "build": "Medium",
     "dob": "02/08/2000",
     "placed": false,
     "desc": "Middle brother. His talking put the police on their trail.",
     "desc_en": "Middle brother. His talking put the police on their trail.",
     "desc_de": "Mittlerer Bruder. Durch sein Gerede kam die Polizei auf ihre Spur."
    },
    {
     "name": "Vinh \"Vinny\" Tran",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Vin.png/400px-Beachfront_Vin.png",
     "sex": "Male",
     "height": "5'-5\"",
     "weight": "150lb",
     "build": "Small",
     "dob": "02/08/2003",
     "placed": false,
     "desc": "Youngest brother, delivers weapons to buyers.",
     "desc_en": "Youngest brother, delivers weapons to buyers.",
     "desc_de": "Jüngster Bruder, liefert Waffen an Käufer aus."
    },
    {
     "name": "Diego Pérez",
     "image": "https://readyornot.wiki.gg/images/thumb/Beachfront_Diego.png/400px-Beachfront_Diego.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "130lb",
     "build": "Medium",
     "dob": "10/28/2003",
     "placed": false,
     "desc": "Friend of the family with money problems of his own.",
     "desc_en": "Friend of the family with money problems of his own.",
     "desc_de": "Freund der Familie mit eigenen Geldsorgen."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/ENDSOFTHEEARTH.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Beachfront_Briefing_02.ogg/Beachfront_Briefing_02.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Beachfront_Briefing_02.ogg",
    "transcript": "Target: Arrest warrants for the three Tran brothers. Anh converts rifles to full auto in the attic.\nBackground: They want to pay for their mother's cancer treatment. She called the police herself and is bedridden in the house.\nOrders: One small team goes in, two teams wait on sides 1 and 3. Avoid a gunfight and secure the attic.",
    "transcript_de": "Ziel: Haftbefehle gegen die drei Tran-Brüder. Anh baut auf dem Dachboden Gewehre auf Vollautomatik um.\nHintergrund: Sie wollen die Krebsbehandlung der Mutter bezahlen. Sie hat selbst die Polizei informiert und liegt bettlägerig im Haus.\nAuftrag: Ein kleines Team geht rein, zwei Teams warten an Seite 1 und 3. Schießerei vermeiden, Dachboden sichern.",
    "summary": true
   },
   {
    "title": "Mysterious Call",
    "title_de": "Rätselhafter Anruf",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Beachfront_911_01.wav/Beachfront_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Beachfront_911_01.wav",
    "transcript": "Caller: An anonymous man says illegal weapons are modified and sold at 128 Windy Coast Drive.\nEnd: He refuses to give his name and seems to want to teach someone a lesson.",
    "transcript_de": "Anrufer: Ein Unbekannter meldet, dass in 128 Windy Coast Drive Waffen illegal umgebaut und verkauft werden.\nEnde: Seinen Namen nennt er nicht. Offenbar will er jemandem eine Lektion erteilen.",
    "summary": true
   }
  ]
 },
 "ron_greased": {
  "caseFile": {
   "caseName": "Importer",
   "date": "2025-10-25",
   "time": "11:35",
   "location": "Postal Facility, 7th Ave, East Los Sueños",
   "groups": "Los Locos Del Pacificos",
   "tip": "Adams is usually in or near the office on the left side. The sorting hall gives suspects plenty of cover, the van lot behind it offers you almost none.",
   "tip_de": "Adams ist meist im Büro auf der linken Seite oder in der Nähe. Die Sortierhalle bietet den Verdächtigen viel Deckung, der Parkplatz dahinter euch fast keine."
  },
  "situation": "Investigators looking into gun smuggling at the postal center were caught in a shootout. One officer is badly hurt.",
  "suspects": "Many heavily armed gunmen. Jack Adams has to be taken alive.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Importer_level_preview.png",
   "https://readyornot.wiki.gg/images/Importer_CCTV.png",
   "https://readyornot.wiki.gg/images/Importer_Detectives.png",
   "https://readyornot.wiki.gg/images/Importer_Document.png",
   "https://readyornot.wiki.gg/images/Greased_Palms_map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Importer_level_preview.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Importer_CCTV.png": {
    "en": "Security camera",
    "de": "Überwachungskamera"
   },
   "https://readyornot.wiki.gg/images/Importer_Detectives.png": {
    "en": "Detectives",
    "de": "Ermittler"
   },
   "https://readyornot.wiki.gg/images/Importer_Document.png": {
    "en": "Document",
    "de": "Dokument"
   },
   "https://readyornot.wiki.gg/images/Greased_Palms_map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Greased_Palms",
  "poi": {
   "civilians": [
    {
     "name": "Eugene Gomez",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_Eugene.png/400px-Importer_Eugene.png",
     "sex": "Male",
     "height": "5'-8\"",
     "weight": "225lb",
     "build": "Heavy",
     "dob": "02/02/1970",
     "placed": false,
     "desc": "Has worked at the post office for 25 years. Probably forced to help.",
     "desc_en": "Has worked at the post office for 25 years. Probably forced to help.",
     "desc_de": "Arbeitet seit 25 Jahren bei der Post. Wird vermutlich zur Mithilfe gezwungen."
    },
    {
     "name": "Maria Lopez",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_MariaLopez.png/400px-Importer_MariaLopez.png",
     "sex": "Female",
     "height": "5'-6\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "05/25/1995",
     "placed": false,
     "desc": "Postal worker often seen with Adams after hours. Not likely to be a threat.",
     "desc_en": "Postal worker often seen with Adams after hours. Not likely to be a threat.",
     "desc_de": "Postangestellte, oft nach Feierabend mit Adams gesehen. Wohl keine große Gefahr."
    }
   ],
   "suspects": [
    {
     "name": "Jack Adams",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_Jack.png/400px-Importer_Jack.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "165lb",
     "build": "Medium",
     "dob": "12/10/1990",
     "placed": false,
     "desc": "Customs inspector and main suspect. FISA wants him alive.",
     "desc_en": "Customs inspector and main suspect. FISA wants him alive.",
     "desc_de": "Zollinspektor und Hauptverdächtiger. Die FISA will ihn lebend."
    },
    {
     "name": "Unknown Suspects",
     "image": "https://readyornot.wiki.gg/images/thumb/Importer_SuspectBrief.png/400px-Importer_SuspectBrief.png",
     "sex": "Varied",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Group seen entering through a side gate, at least ten people.",
     "desc_en": "Group seen entering through a side gate, at least ten people.",
     "desc_de": "Gruppe, die durch ein Seitentor kam, mindestens zehn Personen."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Importer_level_preview.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Importer_Briefing_01.ogg/Importer_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Importer_Briefing_01.ogg",
    "transcript": "Situation: Two detectives wanted to question customs inspector Jack Adams and were shot at in reception. One is in critical condition.\nSuspects: Several gunmen, probably Los Locos.\nOrders: Find the shooters and bring Adams out unharmed, FISA wants him alive. The main entrance on side 1 leads to the center, sides 2 and 3 have loading bays.",
    "transcript_de": "Lage: Zwei Ermittler wollten Zollinspektor Jack Adams befragen und wurden am Empfang beschossen. Einer ist in Lebensgefahr.\nTäter: Mehrere Schützen, wahrscheinlich Los Locos.\nAuftrag: Schützen finden und Adams unverletzt herausholen, die FISA will ihn lebend. Der Haupteingang an Seite 1 führt ins Zentrum, Seite 2 und 3 haben Laderampen.",
    "summary": true
   },
   {
    "title": "Los Suenos Postal Service 911 Call",
    "title_de": "Notruf aus dem Postzentrum",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Importer_911_01.wav/Importer_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Importer_911_01.wav",
    "transcript": "Caller: A quality inspector heard shots near the front. A young man in red with a gun then collapsed in front of him.\nEnd: More armed men come through the warehouse and he runs.",
    "transcript_de": "Anrufer: Ein Qualitätsprüfer hörte vorne Schüsse. Dann brach vor ihm ein junger Mann in Rot mit Waffe zusammen.\nEnde: Weitere Bewaffnete kommen durch das Lager und er flieht.",
    "summary": true
   }
  ]
 },
 "ron_buy": {
  "caseFile": {
   "caseName": "Dealer",
   "date": "2026-02-10",
   "time": "04:40",
   "location": "Caesar's Cars, 552 North Hills, North Hills",
   "groups": "Human Traffickers",
   "tip": "Five areas: entrance, living quarters, garage, atrium and offices. The contraband can be reported at the black car in the garage or in the storage room.",
   "tip_de": "Fünf Bereiche: Eingang, Wohnräume, Garage, Atrium und Büros. Die Schmuggelware lässt sich am schwarzen Auto in der Garage oder im Lagerraum melden."
  },
  "situation": "A raid on a car dealership went wrong and officers were hurt. An undercover officer is missing.",
  "suspects": "Armed gang members around Miguel Ramirez and Roberto Rodriguez.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Caesar%27s_Cars_Dealership_location.png",
   "https://readyornot.wiki.gg/images/Dealer_UndercoverPhoto.png",
   "https://readyornot.wiki.gg/images/Dealer_Profiles.png",
   "https://readyornot.wiki.gg/images/Dealermap.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Caesar%27s_Cars_Dealership_location.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Dealer_UndercoverPhoto.png": {
    "en": "Undercover photo",
    "de": "Verdeckte Aufnahme"
   },
   "https://readyornot.wiki.gg/images/Dealer_Profiles.png": {
    "en": "Profiles of the suspects",
    "de": "Profile der Verdächtigen"
   },
   "https://readyornot.wiki.gg/images/Dealermap.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Buy_Cheap,_Buy_Twice",
  "poi": {
   "civilians": [
    {
     "name": "Brian Greer",
     "image": "https://readyornot.wiki.gg/images/thumb/Dealer_Greer.png/400px-Dealer_Greer.png",
     "sex": "Male",
     "height": "6'-2\"",
     "weight": "195lb",
     "build": "Medium",
     "dob": "04/01/1994",
     "placed": false,
     "desc": "Undercover narcotics officer, alias Whitey.",
     "desc_en": "Undercover narcotics officer, alias Whitey.",
     "desc_de": "Verdeckter Ermittler im Drogendezernat, Deckname Whitey."
    },
    {
     "name": "Mike Esperanza",
     "image": "https://readyornot.wiki.gg/images/thumb/Mike_Esperanza_.png/400px-Mike_Esperanza_.png",
     "sex": "Male",
     "height": "5'-8\"",
     "weight": "200lb",
     "build": "Muscular",
     "dob": "10/10/1971",
     "placed": false,
     "desc": "Senior narcotics detective working undercover as Alejandro.",
     "desc_en": "Senior narcotics detective working undercover as Alejandro.",
     "desc_de": "Erfahrener Drogenermittler, verdeckt als Alejandro im Einsatz."
    }
   ],
   "suspects": [
    {
     "name": "Miguel Ramirez",
     "image": "https://readyornot.wiki.gg/images/thumb/Dealer_Negocio.png/400px-Dealer_Negocio.png",
     "sex": "Male",
     "height": "5'-6\"",
     "weight": "210lb",
     "build": "Heavy",
     "dob": "03/27/1984",
     "placed": false,
     "desc": "Roberto's cousin, runs the money side. Several prison terms.",
     "desc_en": "Roberto's cousin, runs the money side. Several prison terms.",
     "desc_de": "Robertos Cousin, kümmert sich um das Geld. Mehrere Haftstrafen."
    },
    {
     "name": "Roberto Rodriguez",
     "image": "https://readyornot.wiki.gg/images/thumb/Dealer_Rostro.png/400px-Dealer_Rostro.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "200lb",
     "build": "Large",
     "dob": "03/22/1986",
     "placed": false,
     "desc": "Owner of the dealership since 2000 and respected in local business.",
     "desc_en": "Owner of the dealership since 2000 and respected in local business.",
     "desc_de": "Seit 2000 Inhaber des Autohauses und in der Geschäftswelt angesehen."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Caesar%27s_Cars_Dealership_location.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Dealer_Briefing_01.wav/Dealer_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Dealer_Briefing_01.wav",
    "transcript": "Situation: A search at Caesar's Cars went wrong. Officers are down and the shootout is still going.\nUndercover: Two detectives worked inside. One is dead, the other is still in danger.\nEntry: One team each on side 1 and side 3. Get control quickly and save evidence of the arms trade.",
    "transcript_de": "Lage: Eine Durchsuchung bei Caesar's Cars ist schiefgegangen. Polizisten sind verletzt und es wird noch geschossen.\nVerdeckt: Zwei Ermittler arbeiteten im Autohaus. Einer ist tot, der andere weiter in Gefahr.\nZugang: Je ein Team an Seite 1 und Seite 3. Schnell die Kontrolle gewinnen und Beweise zum Waffenhandel sichern.",
    "summary": true
   },
   {
    "title": "Onlooker 911 Call",
    "title_de": "Notruf eines Passanten",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Dealer_911_01.wav/Dealer_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Dealer_911_01.wav",
    "transcript": "Caller: A man walking his dog sees officers being shot at from inside the dealership.\nDispatch: He should stay away and get home safely.",
    "transcript_de": "Anrufer: Ein Mann mit Hund sieht, wie aus dem Autohaus auf Polizisten geschossen wird.\nLeitstelle: Er soll wegbleiben und sicher nach Hause gehen.",
    "summary": true
   }
  ]
 },
 "ron_carriers": {
  "caseFile": {
   "caseName": "Farm",
   "date": "2025-06-01",
   "time": "14:30",
   "location": "Cherryessa Family Vineyards, Santa Vino",
   "groups": "Cultists",
   "tip": "Four buildings: three form the main house, the fourth is a chapel.",
   "tip_de": "Vier Gebäude: Drei bilden das Haupthaus, das vierte ist eine Kapelle."
  },
  "situation": "A sergeant is dead and Officer García is trapped in the yard of a vineyard that a cult controls.",
  "suspects": "Cult members around Elaine Raskin and Eve Nader.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Vineyard.png",
   "https://readyornot.wiki.gg/images/Farm_Altercation.png",
   "https://readyornot.wiki.gg/images/Farm_Peek.png",
   "https://readyornot.wiki.gg/images/Farm_Raskin.png",
   "https://readyornot.wiki.gg/images/Farm_Premission_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Vineyard.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Farm_Altercation.png": {
    "en": "Confrontation at the farm",
    "de": "Auseinandersetzung auf der Farm"
   },
   "https://readyornot.wiki.gg/images/Farm_Peek.png": {
    "en": "Look at the farm",
    "de": "Blick auf die Farm"
   },
   "https://readyornot.wiki.gg/images/Farm_Raskin.png": {
    "en": "Elaine Raskin",
    "de": "Elaine Raskin"
   },
   "https://readyornot.wiki.gg/images/Farm_Premission_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Carriers_of_the_Vine",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Elaine Raskin",
     "image": "https://readyornot.wiki.gg/images/thumb/Elaine_Raskin_Mugshot.png/400px-Elaine_Raskin_Mugshot.png",
     "sex": "Female",
     "height": "5'-9\"",
     "weight": "150lb",
     "build": "Medium",
     "dob": "08/17/1984",
     "placed": false,
     "desc": "Ran a women's refuge that was closed in 2016. Leads the group and is considered dangerous.",
     "desc_en": "Ran a women's refuge that was closed in 2016. Leads the group and is considered dangerous.",
     "desc_de": "Leitete eine 2016 geschlossene Zuflucht für Frauen. Führt die Gruppe an und gilt als gefährlich."
    },
    {
     "name": "Eve Nader",
     "image": "https://readyornot.wiki.gg/images/thumb/NADER.png/400px-NADER.png",
     "sex": "Female",
     "height": "5'-5\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "08/17/1994",
     "placed": false,
     "desc": "Reported missing by her family in 2011. Probably lives on the farm with Raskin.",
     "desc_en": "Reported missing by her family in 2011. Probably lives on the farm with Raskin.",
     "desc_de": "2011 von ihrer Familie als vermisst gemeldet. Lebt vermutlich mit Raskin auf der Farm."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Vineyard.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Farm_Briefing_01.wav/Farm_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Farm_Briefing_01.wav",
    "transcript": "Situation: Sergeant Perez is dead and Officer García is under fire in the central yard of the vineyard.\nSuspects: A cult around Elaine Raskin, formerly USIA. Women from the compound attacked a man in a gun store that morning.\nOrders: Get García out first, then seal off the area and talk to Raskin. There are three main buildings and several sheds.",
    "transcript_de": "Lage: Sergeant Perez ist tot, Officer García wird im Innenhof des Weinguts beschossen.\nTäter: Eine Sekte um Elaine Raskin, früher USIA. Frauen vom Gelände hatten morgens in einem Waffenladen einen Mann angegriffen.\nAuftrag: Zuerst García herausholen, dann absperren und mit Raskin reden. Es gibt drei Hauptgebäude und mehrere Schuppen.",
    "summary": true
   },
   {
    "title": "Officer García's 911 Call",
    "title_de": "Notruf von Officer García",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Farm_911_02.wav/Farm_911_02.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Farm_911_02.wav",
    "transcript": "Caller: Officer Mariana García is pinned down at the vineyard and her sergeant is dead.\nInfo: Her radio has no reception, so she uses the emergency line. Units are on the way.",
    "transcript_de": "Anruferin: Officer Mariana García sitzt auf dem Weingut unter Beschuss fest, ihr Sergeant ist tot.\nInfo: Ihr Funkgerät hat keinen Empfang, deshalb wählt sie den Notruf. Einheiten sind unterwegs.",
    "summary": true
   },
   {
    "title": "Elaine Raskin's 911 Call",
    "title_de": "Notruf von Elaine Raskin",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Farm_911_01.wav/Farm_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Farm_911_01.wav",
    "transcript": "Caller: Raskin does not report an emergency. She justifies the violence with hatred of society and men.\nThreat: She gives neither name nor place and announces that the group will not stop.",
    "transcript_de": "Anruferin: Raskin meldet keinen Notfall. Sie rechtfertigt die Gewalt mit Hass auf die Gesellschaft und auf Männer.\nDrohung: Sie nennt weder Namen noch Ort und kündigt an, dass die Gruppe nicht aufhört.",
    "summary": true
   },
   {
    "title": "Raskin's Audio Diary",
    "title_de": "Raskins Audiotagebuch",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Interact_Farm_RaskinAudioDiary.wav/Interact_Farm_RaskinAudioDiary.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Interact_Farm_RaskinAudioDiary.wav",
    "transcript": ""
   },
   {
    "title": "USIA Recording",
    "title_de": "USIA-Aufnahme",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Interact_Farm_USIA.wav/Interact_Farm_USIA.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Interact_Farm_USIA.wav",
    "transcript": ""
   },
   {
    "title": "Radio Interception",
    "title_de": "Abgefangener Funk",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Interact_Farm_RadioInterception.wav/Interact_Farm_RadioInterception.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Interact_Farm_RadioInterception.wav",
    "transcript": ""
   }
  ]
 },
 "ron_relapse": {
  "caseFile": {
   "caseName": "Hospital",
   "date": "2025-05-08",
   "time": "12:30",
   "location": "Coastal Grove Medical Center, Coastal Grove",
   "groups": "The Hand",
   "tip": "Very large map. The upper floor is split in two and joined by a glass bridge. Many doors, so keep someone watching the rear.",
   "tip_de": "Sehr große Karte. Das Obergeschoss ist geteilt und durch eine Glasbrücke verbunden. Es gibt viele Türen, also sichert immer nach hinten."
  },
  "situation": "The Hand storms a hospital to free its captured leader. Bombs have been planted.",
  "suspects": "Several gunmen. Zahir Asadullah is among the patients.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Hospital_preview.png",
   "https://readyornot.wiki.gg/images/Hospital_Helicopter.png",
   "https://readyornot.wiki.gg/images/Hospital_CCTV.png",
   "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Hospital_preview.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Hospital_Helicopter.png": {
    "en": "Helicopter view",
    "de": "Hubschrauberbild"
   },
   "https://readyornot.wiki.gg/images/Hospital_CCTV.png": {
    "en": "Security camera",
    "de": "Überwachungskamera"
   },
   "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Relapse",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Zahir Asadullah",
     "image": "https://readyornot.wiki.gg/images/thumb/Hospital_Qadamah_BriefingMedia.png/400px-Hospital_Qadamah_BriefingMedia.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "175lb",
     "build": "Medium",
     "dob": "05/02/1982",
     "placed": false,
     "desc": "Known as Qadamah. Brought to the hospital after an assault in custody.",
     "desc_en": "Known as Qadamah. Brought to the hospital after an assault in custody.",
     "desc_de": "Bekannt als Qadamah. Nach einem Angriff in der Haft ins Krankenhaus gebracht."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Hospital_preview.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Hospital_Briefing_01.wav/Hospital_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Hospital_Briefing_01.wav",
    "transcript": "Situation: Gunmen have forced their way into Coastal Grove Medical Center. Everything points to The Hand.\nThreat: Some are said to wear staff clothing, so everyone in uniform must be restrained for now.\nEntry: One team through the main entrance, one in the west at the rear by the staff lockers.",
    "transcript_de": "Lage: Bewaffnete sind ins Coastal Grove Medical Center eingedrungen. Alles deutet auf The Hand hin.\nGefahr: Einige tragen wohl Personalkleidung, deshalb jeden in Klinikkleidung vorerst fesseln.\nZugang: Ein Team durch den Haupteingang, eines im Westen hinten bei den Personalumkleiden.",
    "summary": true
   },
   {
    "title": "Medical Center 911 Call 01",
    "title_de": "Notruf Klinik 01",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Hospital_911_01.ogg/Hospital_911_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Hospital_911_01.ogg",
    "transcript": "Caller: A woman hides under a desk and has seen three people shot dead.\nInfo: She thinks the attackers have gone one floor up.",
    "transcript_de": "Anruferin: Eine Frau versteckt sich unter einem Schreibtisch und sah, wie drei Menschen erschossen wurden.\nInfo: Sie glaubt, die Täter sind eine Etage höher gegangen.",
    "summary": true
   },
   {
    "title": "Medical Center 911 Call 02",
    "title_de": "Notruf Klinik 02",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Hospital_911_02.wav/Hospital_911_02.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Hospital_911_02.wav",
    "transcript": "Caller: Patient Greg cannot leave his bed after a hip operation. As a former soldier he recognizes gunfire.\nInfo: The shots began about five minutes ago on the lower floors.",
    "transcript_de": "Anrufer: Patient Greg kann nach einer Hüft-OP nicht aufstehen. Als Ex-Soldat erkennt er Schüsse.\nInfo: Sie begannen vor etwa fünf Minuten in den unteren Etagen.",
    "summary": true
   },
   {
    "title": "Medical Center 911 Call 03",
    "title_de": "Notruf Klinik 03",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Hospital_911_03.wav/Hospital_911_03.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Hospital_911_03.wav",
    "transcript": "Caller: Nurse Kelly Stanton has barricaded herself in an operating room with a patient on the table.\nInfo: The gunmen are on the same floor but have not found the room.",
    "transcript_de": "Anruferin: Pflegerin Kelly Stanton hat sich im OP verschanzt, ein Patient liegt auf dem Tisch.\nInfo: Die Täter sind auf derselben Etage, haben den Raum aber nicht gefunden.",
    "summary": true
   }
  ]
 },
 "ron_hide": {
  "caseFile": {
   "caseName": "Port",
   "date": "2026-02-18",
   "time": "02:15",
   "location": "Port Hokan, Shipment District",
   "groups": "Human Traffickers",
   "tip": "Look for orange containers marked with a spider: one holds weapons, one drugs and one the abducted people. Close that last one again to protect them.",
   "tip_de": "Achtet auf orange Container mit einer Spinne: In einem sind Waffen, in einem Drogen und in einem die Entführten. Schließt den letzten wieder, um sie zu schützen."
  },
  "situation": "Joint raid by LSPD, FISA and ATF on a weapons hub. Abducted people are held in containers.",
  "suspects": "Many well equipped smugglers. The name Marin keeps coming up.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Port_Hoken_location.png",
   "https://readyornot.wiki.gg/images/Port_Spider.png",
   "https://readyornot.wiki.gg/images/Port_EntryPlan.png",
   "https://readyornot.wiki.gg/images/Port_HiddenWorker.png",
   "https://readyornot.wiki.gg/images/Port_Premission_Map.png",
   "https://readyornot.wiki.gg/images/Port_Premission_Map_2.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Port_Hoken_location.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Port_Spider.png": {
    "en": "Truck with spider mark",
    "de": "Lkw mit Spinnenzeichen"
   },
   "https://readyornot.wiki.gg/images/Port_EntryPlan.png": {
    "en": "Entry plan",
    "de": "Zugriffsplan"
   },
   "https://readyornot.wiki.gg/images/Port_HiddenWorker.png": {
    "en": "Armed man posing as a worker",
    "de": "Bewaffneter, als Arbeiter getarnt"
   },
   "https://readyornot.wiki.gg/images/Port_Premission_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   },
   "https://readyornot.wiki.gg/images/Port_Premission_Map_2.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Hide_and_Seek",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Marin",
     "image": "https://readyornot.wiki.gg/images/thumb/Port_MeetingPic.png/400px-Port_MeetingPic.png",
     "sex": "N/A",
     "height": "N/A",
     "weight": "N/A",
     "build": "N/A",
     "dob": "N/A",
     "placed": false,
     "desc": "Code name used by FISA. Meets contacts at the port with armed guards.",
     "desc_en": "Code name used by FISA. Meets contacts at the port with armed guards.",
     "desc_de": "Deckname der FISA. Trifft Kontakte am Hafen mit bewaffneten Wachen."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Port_Hoken_location.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Port_Briefing_01.ogg/Port_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Port_Briefing_01.ogg",
    "transcript": "Situation: FISA leads a joint raid at Port Hokan. Modified weapons are to be shipped to cartels on Russian freighters tonight.\nSectors: LSPD takes Terminal A with Warehouse One, HRT Terminal D and ATF Terminal J.\nConditions: Hurricane Antonio arrives tonight. Air support needs 10 to 20 minutes at best.",
    "transcript_de": "Lage: Die FISA führt eine gemeinsame Razzia in Port Hokan. Heute Nacht sollen umgebaute Waffen auf russischen Frachtern an Kartelle gehen.\nBereiche: LSPD übernimmt Terminal A mit Lagerhaus Eins, HRT Terminal D und ATF Terminal J.\nBedingungen: Hurrikan Antonio trifft heute Nacht ein. Luftunterstützung braucht mindestens 10 bis 20 Minuten.",
    "summary": true
   },
   {
    "title": "Informant Report",
    "title_de": "Bericht eines Informanten",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Port_911_01.ogg/Port_911_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Port_911_01.ogg",
    "transcript": "Informant: Large amounts of guns reach the port on Russian ships. The biggest delivery so far is due tomorrow night.\nDemand: In return he wants to get out of the city.\nOfficer: Is suspicious but promises to check it.",
    "transcript_de": "Informant: Über russische Schiffe kommen große Mengen Waffen in den Hafen. Morgen Nacht soll die bisher größte Lieferung eintreffen.\nForderung: Dafür will er aus der Stadt gebracht werden.\nPolizist: Bleibt misstrauisch, will es aber prüfen.",
    "summary": true
   }
  ]
 },
 "ron_elephant": {
  "caseFile": {
   "caseName": "Campus",
   "date": "2025-10-17",
   "time": "09:30",
   "location": "Watt Community College, Chemistry Wing, Watt Beach",
   "groups": "Unknown Shooters",
   "tip": "The south entrance reaches both floors quickly but has no cover. The north exit is safer but gives no direct way upstairs.",
   "tip_de": "Der Südeingang führt schnell auf beide Stockwerke, bietet aber keine Deckung. Der Nordausgang ist sicherer, hat aber keinen direkten Weg nach oben."
  },
  "situation": "Four armed attackers are contained in the science wing. Bombs have been planted.",
  "suspects": "Four attackers with body armor and automatic rifles.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Watt.png",
   "https://readyornot.wiki.gg/images/T_briefing_campus_media_01a.png",
   "https://readyornot.wiki.gg/images/T_briefing_campus_media_02.png",
   "https://readyornot.wiki.gg/images/Campus_Premission_Map_L1.png",
   "https://readyornot.wiki.gg/images/Campus_Premission_Map_L2.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Watt.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/T_briefing_campus_media_01a.png": {
    "en": "Briefing photo 1",
    "de": "Briefing-Foto 1"
   },
   "https://readyornot.wiki.gg/images/T_briefing_campus_media_02.png": {
    "en": "Briefing photo 2",
    "de": "Briefing-Foto 2"
   },
   "https://readyornot.wiki.gg/images/Campus_Premission_Map_L1.png": {
    "en": "Floor plan, first level",
    "de": "Grundriss, erste Ebene"
   },
   "https://readyornot.wiki.gg/images/Campus_Premission_Map_L2.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Elephant",
  "poi": {
   "civilians": [
    {
     "name": "Jacob Blair",
     "image": "https://readyornot.wiki.gg/images/thumb/Campus_Blair_BriefingMedia.png/400px-Campus_Blair_BriefingMedia.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "185lb",
     "build": "Large",
     "dob": "02/15/1995",
     "placed": false,
     "desc": "Campus security officer. Engaged one of the attackers in the lecture hall.",
     "desc_en": "Campus security officer. Engaged one of the attackers in the lecture hall.",
     "desc_de": "Sicherheitsmann am Campus. Stellte einen der Angreifer im Hörsaal."
    },
    {
     "name": "Antonio Ibanez",
     "image": "https://readyornot.wiki.gg/images/thumb/Campus_Antionio_BriefingMedia.png/400px-Campus_Antionio_BriefingMedia.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "200lb",
     "build": "Heavy",
     "dob": "05/08/1990",
     "placed": false,
     "desc": "Campus security officer and former LSPD narcotics agent. Badly wounded.",
     "desc_en": "Campus security officer and former LSPD narcotics agent. Badly wounded.",
     "desc_de": "Sicherheitsmann am Campus und früherer LSPD-Drogenermittler. Schwer verletzt."
    }
   ],
   "suspects": []
  },
  "image": "https://readyornot.wiki.gg/images/Watt.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Campus_Briefing_01.wav/Campus_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Campus_Briefing_01.wav",
    "transcript": "Situation: At least two attackers, probably more, are shooting in the science wing of Watt Community College. There are dead and survivors.\nInside: Two campus guards are somewhere in the building, one is former LSPD.\nOrders: Enter through all three main entrances at once. Lethal force is authorized.",
    "transcript_de": "Lage: Mindestens zwei, wohl mehr Täter schießen im Wissenschaftstrakt des Watt Community College. Es gibt Tote und Überlebende.\nIm Gebäude: Zwei Campus-Wachleute, einer davon früher beim LSPD.\nAuftrag: Gleichzeitig durch alle drei Haupteingänge. Tödliche Gewalt ist freigegeben.",
    "summary": true
   },
   {
    "title": "Watt College 911 Call 01",
    "title_de": "Notruf Watt College 01",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Campus_911_01.ogg/Campus_911_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Campus_911_01.ogg",
    "transcript": "Caller: A student in shock is hiding in a classroom cupboard after the attackers opened fire.\nDispatch: She should stay where she is, help is coming.",
    "transcript_de": "Anruferin: Eine Studentin unter Schock versteckt sich im Schrank eines Klassenraums, nachdem die Täter das Feuer eröffnet haben.\nLeitstelle: Sie soll dort bleiben, Hilfe kommt.",
    "summary": true
   },
   {
    "title": "Watt College 911 Call 02",
    "title_de": "Notruf Watt College 02",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Campus_911_02.wav/Campus_911_02.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Campus_911_02.wav",
    "transcript": "Caller: George was shot in the back while fleeing and cannot move his legs. He saw three attackers.\nMood: He thinks of his mother, the operator tries to keep him calm.",
    "transcript_de": "Anrufer: George wurde auf der Flucht in den Rücken geschossen und kann die Beine nicht bewegen. Er sah drei Täter.\nStimmung: Er denkt an seine Mutter, die Leitstelle versucht ihn zu beruhigen.",
    "summary": true
   },
   {
    "title": "Watt College 911 Call 03",
    "title_de": "Notruf Watt College 03",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Campus_911_03.wav/Campus_911_03.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Campus_911_03.wav",
    "transcript": "Caller: Sara Chambers works at the coffee kiosk and is safe. She calls on behalf of the two guards.\nInfo: The guards heard shots and ran to help. She does not know how many attackers there are.",
    "transcript_de": "Anruferin: Sara Chambers arbeitet am Kaffeestand und ist in Sicherheit. Sie ruft im Auftrag der zwei Wachleute an.\nInfo: Die Wachleute hörten Schüsse und liefen los, um zu helfen. Die Zahl der Täter kennt sie nicht.",
    "summary": true
   }
  ]
 },
 "ron_rust": {
  "caseFile": {
   "caseName": "Coyote",
   "date": "2025-10-15",
   "time": "14:30",
   "location": "Costa Vino Border Reserve, Costa Vino",
   "groups": "Los Locos",
   "tip": "The tunnel starts behind the ranch house. The passports are in the house, the barge is in the cavern underground.",
   "tip_de": "Der Tunnel beginnt hinter dem Ranchhaus. Die Pässe liegen im Haus, das Boot ist unten in der Höhle."
  },
  "situation": "A ranch on the border serves Los Locos as a hideout. People, goods and money move through tunnels.",
  "suspects": "Armed gang members in the ranch house, the barn and the tunnels.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Rust_Belt.png",
   "https://readyornot.wiki.gg/images/Aerial_Drone_Image.png",
   "https://readyornot.wiki.gg/images/Surveillance_Photograph.png",
   "https://readyornot.wiki.gg/images/Rust_Belt_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Rust_Belt.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Aerial_Drone_Image.png": {
    "en": "Thermal drone image",
    "de": "Wärmebild der Drohne"
   },
   "https://readyornot.wiki.gg/images/Surveillance_Photograph.png": {
    "en": "The barn",
    "de": "Die Scheune"
   },
   "https://readyornot.wiki.gg/images/Rust_Belt_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Rust_Belt",
  "image": "https://readyornot.wiki.gg/images/Rust_Belt.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Coyote_Briefing_01.ogg/Coyote_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Coyote_Briefing_01.ogg",
    "transcript": "Situation: Los Locos want to move people, drugs and cash through tunnels below a ranch in Muerto Mesa tonight.\nLocation: The way in leads through the house to the backyard. Nobody knows how far the tunnels go.\nOrders: A small team clears the outbuildings and holds the ranch. Restrain migrants and arrest as many suspects as possible.",
    "transcript_de": "Lage: Los Locos wollen heute Nacht Menschen, Drogen und Geld durch Tunnel unter einer Ranch in Muerto Mesa bringen.\nOrt: Der Weg führt durch das Haus in den Hinterhof. Niemand weiß, wie weit die Tunnel reichen.\nAuftrag: Ein kleines Team sichert die Nebengebäude und hält die Ranch. Migranten fesseln und möglichst viele Täter festnehmen.",
    "summary": true
   },
   {
    "title": "Informant Call",
    "title_de": "Anruf des Informanten",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/Informant-Call.ogg/Informant-Call.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Informant-Call.ogg",
    "transcript": "Informant: The ranch Rancho Del Suenos is only a front. It is the main smuggling route of Los Locos between Mexico and the city.\nInfo: The tunnels start behind the house and are a maze. There is even a dock on an underground river.\nDemand: He asks Detective Blake for immunity.",
    "transcript_de": "Informant: Die Ranch Rancho Del Suenos ist nur Tarnung. Über sie läuft die wichtigste Schmuggelroute der Los Locos zwischen Mexiko und der Stadt.\nInfo: Die Tunnel beginnen hinter dem Haus und sind ein Labyrinth. Es gibt sogar einen Anleger an einem unterirdischen Fluss.\nForderung: Er will von Detective Blake Straffreiheit.",
    "summary": true
   }
  ]
 },
 "ron_sins": {
  "caseFile": {
   "caseName": "Sins",
   "date": "2025-10-02",
   "time": "09:30",
   "location": "Clemente Hotel, 8th and Figueroa, Downtown Los Suenos",
   "groups": "The Left Behind, Rogue Secret Service Agents"
  },
  "situation": "Rogue Secret Service agents hold the 14th floor of the hotel and threaten Senator Fremont's family.",
  "suspects": "Trained agents with tactical gear.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Clemente_fix_border.png",
   "https://readyornot.wiki.gg/images/Sins_CCTV.png",
   "https://readyornot.wiki.gg/images/Sins_news.png",
   "https://readyornot.wiki.gg/images/Sins_Keycards.png",
   "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Clemente_fix_border.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Sins_CCTV.png": {
    "en": "Agents in the elevator",
    "de": "Agenten im Aufzug"
   },
   "https://readyornot.wiki.gg/images/Sins_news.png": {
    "en": "News report",
    "de": "Nachrichtenbeitrag"
   },
   "https://readyornot.wiki.gg/images/Sins_Keycards.png": {
    "en": "Room keycards",
    "de": "Zimmerkarten"
   },
   "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Sins_of_the_Father",
  "poi": {
   "civilians": [
    {
     "name": "Belle Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Belle.png/400px-Sins_Belle.png",
     "sex": "Female",
     "height": "5'-8\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "10/12/2002",
     "placed": false,
     "desc": "Works on her father's staff and wants a career in politics.",
     "desc_en": "Works on her father's staff and wants a career in politics.",
     "desc_de": "Arbeitet im Team ihres Vaters und will in die Politik."
    },
    {
     "name": "Lucille Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Lucille.png/400px-Sins_Lucille.png",
     "sex": "Female",
     "height": "5'-6\"",
     "weight": "120lb",
     "build": "Small",
     "dob": "05/26/1970",
     "placed": false,
     "desc": "Wife of the senator for 30 years.",
     "desc_en": "Wife of the senator for 30 years.",
     "desc_de": "Seit 30 Jahren mit dem Senator verheiratet."
    },
    {
     "name": "Jock Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Jock.png/400px-Sins_Jock.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "155lb",
     "build": "Medium",
     "dob": "06/15/2009",
     "placed": false,
     "desc": "Youngest child of the family. Prefers video games to politics.",
     "desc_en": "Youngest child of the family. Prefers video games to politics.",
     "desc_de": "Jüngstes Kind der Familie. Mag Videospiele lieber als Politik."
    },
    {
     "name": "Alex Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Alex.png/400px-Sins_Alex.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "200lb",
     "build": "Large",
     "dob": "12/20/1996",
     "placed": false,
     "desc": "Former football talent whose career ended with a knee injury.",
     "desc_en": "Former football talent whose career ended with a knee injury.",
     "desc_de": "Früheres Football-Talent, eine Knieverletzung beendete die Karriere."
    },
    {
     "name": "Ira Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Ira.png/400px-Sins_Ira.png",
     "sex": "Female",
     "height": "5'-11\"",
     "weight": "130lb",
     "build": "Small",
     "dob": "02/05/1996",
     "placed": false,
     "desc": "Married to Alex, politically well connected.",
     "desc_en": "Married to Alex, politically well connected.",
     "desc_de": "Mit Alex verheiratet, politisch gut vernetzt."
    },
    {
     "name": "Michael Fremont",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_Michael.png/400px-Sins_Michael.png",
     "sex": "Male",
     "height": "6'-1\"",
     "weight": "145lb",
     "build": "Medium",
     "dob": "11/02/2005",
     "placed": false,
     "desc": "Saw the attackers first and warned hotel security.",
     "desc_en": "Saw the attackers first and warned hotel security.",
     "desc_de": "Sah die Angreifer zuerst und warnte den Sicherheitsdienst."
    }
   ],
   "suspects": [
    {
     "name": "Rogue Secret Service Agents",
     "image": "https://readyornot.wiki.gg/images/thumb/Sins_SuspectBrief.png/400px-Sins_SuspectBrief.png",
     "sex": "Male",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Assigned to guard the Fremonts, now on the side of The Left Behind.",
     "desc_en": "Assigned to guard the Fremonts, now on the side of The Left Behind.",
     "desc_de": "Sollten die Fremonts schützen, stehen jetzt aufseiten von The Left Behind."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Clemente_fix_border.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Sins_Briefing_01.wav/Sins_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Sins_Briefing_01.wav",
    "transcript": "Situation: Armed people entered the Clemente Hotel over the fire escape around 03:30. Senator Fremont's family is on the 14th floor.\nInside: Six family members and private guards. There are cameras in the hallways, none in the penthouse.\nOrders: Half the team takes the fire escape, the others the stairs. Lethal force is authorized.",
    "transcript_de": "Lage: Gegen 03:30 Uhr drangen Bewaffnete über die Feuertreppe ins Clemente Hotel ein. In der 14. Etage wohnt die Familie von Senator Fremont.\nIm Gebäude: Sechs Familienmitglieder und private Wachleute. Kameras gibt es nur in den Fluren, nicht im Penthouse.\nAuftrag: Die Hälfte nimmt die Feuertreppe, die anderen das Treppenhaus. Tödliche Gewalt ist freigegeben.",
    "summary": true
   },
   {
    "title": "Clemente Hotel 911 Call",
    "title_de": "Notruf aus dem Clemente Hotel",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Sins_911_01.wav/Sins_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Sins_911_01.wav",
    "transcript": "Caller: Security chief Hugo Gutierrez asks for SWAT at 8th and Figueroa.\nInfo: The senator's son Michael saw men climbing the fire escape. The guard has no view into the suite.",
    "transcript_de": "Anrufer: Sicherheitschef Hugo Gutierrez fordert SWAT zur Ecke 8th und Figueroa an.\nInfo: Michael, der Sohn des Senators, sah Männer auf der Feuertreppe. In die Suite kann der Wachmann nicht sehen.",
    "summary": true
   }
  ]
 },
 "ron_neon": {
  "caseFile": {
   "caseName": "Club",
   "date": "2025-04-19",
   "time": "01:00",
   "location": "215 W Washington St, Downtown Los Suenos",
   "groups": "The Hand",
   "tip": "Two floors. Some attackers may wear explosive vests, so keep your distance.",
   "tip_de": "Zwei Stockwerke. Angreifer können Sprengwesten tragen, also haltet Abstand."
  },
  "situation": "The Hand has attacked a crowded nightclub. The team goes in while the attack is still running.",
  "suspects": "Several attackers led by Zahir Asadullah, known as Qadamah.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/T_Club_Image.png",
   "https://readyornot.wiki.gg/images/Club_neon_phone_screen.png",
   "https://readyornot.wiki.gg/images/Club_neon_briefing_image.png",
   "https://readyornot.wiki.gg/images/Club_BombVest.png",
   "https://readyornot.wiki.gg/images/D_Platoon_Club.png",
   "https://readyornot.wiki.gg/images/Clubbottomfloor.png",
   "https://readyornot.wiki.gg/images/Clubtopfloor.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/T_Club_Image.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/Club_neon_phone_screen.png": {
    "en": "Phone screen",
    "de": "Handybildschirm"
   },
   "https://readyornot.wiki.gg/images/Club_neon_briefing_image.png": {
    "en": "Briefing photo",
    "de": "Briefing-Foto"
   },
   "https://readyornot.wiki.gg/images/Club_BombVest.png": {
    "en": "Explosive vest",
    "de": "Sprengweste"
   },
   "https://readyornot.wiki.gg/images/Clubbottomfloor.png": {
    "en": "Floor plan, lower floor",
    "de": "Grundriss, untere Etage"
   },
   "https://readyornot.wiki.gg/images/Clubtopfloor.png": {
    "en": "Floor plan, top level",
    "de": "Grundriss, oberste Ebene"
   },
   "https://readyornot.wiki.gg/images/D_Platoon_Club.png": {
    "en": "Team in the club",
    "de": "Team im Club"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Neon_Tomb",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Zahir \"Qadamah\" Asadullah",
     "image": "https://readyornot.wiki.gg/images/thumb/Club_Qadamah_BriefingMedia.png/400px-Club_Qadamah_BriefingMedia.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A",
     "build": "Medium",
     "dob": "05/02/1982",
     "placed": false,
     "desc": "Leader of The Hand in the US, real name Zahir Asadullah. Born in Yemen.",
     "desc_en": "Leader of The Hand in the US, real name Zahir Asadullah. Born in Yemen.",
     "desc_de": "Anführer von The Hand in den USA, eigentlich Zahir Asadullah. In Jemen geboren."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/T_Club_Image.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Club_Briefing_01.wav/Club_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Club_Briefing_01.wav",
    "transcript": "Situation: The Hand is attacking a packed nightclub and streaming it live. Exits are blocked by vehicles and the entrance is barricaded.\nSuspects: At least four gunmen with automatic weapons, one probably with an explosive vest.\nOrders: Stop the attackers first, only then help the injured.",
    "transcript_de": "Lage: The Hand greift einen vollen Nachtclub an und überträgt es live. Fahrzeuge blockieren die Ausgänge, der Eingang ist verbarrikadiert.\nTäter: Mindestens vier Schützen mit automatischen Waffen, einer wohl mit Sprengstoffweste.\nAuftrag: Zuerst die Täter stoppen, erst danach Verletzten helfen.",
    "summary": true
   },
   {
    "title": "Neon Nightclub 911 Call 01",
    "title_de": "Notruf Neon 01",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Club_911_01.wav/Club_911_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Club_911_01.wav",
    "transcript": "Caller: A woman in the club screams for help while people around her are being shot.\nEnd: The attackers come closer and she stops answering.",
    "transcript_de": "Anruferin: Eine Frau im Club schreit um Hilfe, während um sie herum geschossen wird.\nEnde: Die Täter kommen näher und sie antwortet nicht mehr.",
    "summary": true
   },
   {
    "title": "Neon Nightclub 911 Call 02",
    "title_de": "Notruf Neon 02",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Club_911_02.wav/Club_911_02.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Club_911_02.wav",
    "transcript": "Caller: Barkeeper Ben hides unhurt in the cellar.\nInfo: The attackers stormed in and fired at everyone. The guests are trapped.",
    "transcript_de": "Anrufer: Barkeeper Ben versteckt sich unverletzt im Keller.\nInfo: Die Täter stürmten herein und schossen auf alle. Die Gäste sind eingeschlossen.",
    "summary": true
   },
   {
    "title": "Neon Nightclub 911 Call 03",
    "title_de": "Notruf Neon 03",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Club_911_03.wav/Club_911_03.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Club_911_03.wav",
    "transcript": "Caller: A woman watches from a coffee shop across the street. Guests were shot while queuing.\nInfo: Men with rifles then went into the club. Injured people are in the street.",
    "transcript_de": "Anruferin: Eine Frau beobachtet alles aus einem Café gegenüber. Gäste wurden in der Warteschlange erschossen.\nInfo: Danach gingen Männer mit Gewehren in den Club. Auf der Straße sind Verletzte.",
    "summary": true
   }
  ]
 },
 "ron_dorms": {
  "caseFile": {
   "caseName": "Dorms",
   "date": "2026-02-20",
   "time": "06:45",
   "location": "Greenside Dormitories",
   "groups": "Greenside Homeless"
  },
  "situation": "After a hurricane, people looking for shelter occupy a run-down dormitory. An officer was shot while it was being cleared.",
  "suspects": "At least five suspects, some on drugs.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Dorms.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Security_Footage.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Old_Pamphlet.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Dorms.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Security_Footage.png": {
    "en": "Security camera",
    "de": "Überwachungskamera"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Old_Pamphlet.png": {
    "en": "Old pamphlet",
    "de": "Alte Broschüre"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Dorms",
  "poi": {
   "civilians": [
    {
     "name": "Michael Perez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Michael_Perez.png/400px-BriefingMedia_Dorms_Michael_Perez.png",
     "sex": "Male",
     "height": "5'-7\"",
     "weight": "160lb",
     "build": "Average",
     "dob": "10/15/1983",
     "placed": false,
     "desc": "Known locally as Reverend because he always carries a bible.",
     "desc_en": "Known locally as Reverend because he always carries a bible.",
     "desc_de": "In der Gegend als Reverend bekannt, weil er immer eine Bibel bei sich trägt."
    }
   ],
   "suspects": [
    {
     "name": "Humberto",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Humberto.png/400px-BriefingMedia_Dorms_Humberto.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "215lb",
     "build": "Heavy",
     "dob": "N/A",
     "placed": false,
     "desc": "Moved into the building shortly before the hurricane. Reacts aggressively when people get close.",
     "desc_en": "Moved into the building shortly before the hurricane. Reacts aggressively when people get close.",
     "desc_de": "Zog kurz vor dem Hurrikan ein. Reagiert aggressiv, wenn ihm jemand zu nahe kommt."
    },
    {
     "name": "Victor Ortega",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Victor_Ortega.png/400px-BriefingMedia_Dorms_Victor_Ortega.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "210lb",
     "build": "Heavy",
     "dob": "07/24/1973",
     "placed": false,
     "desc": "Roams the building looking for things to steal and sell.",
     "desc_en": "Roams the building looking for things to steal and sell.",
     "desc_de": "Streift durch das Gebäude und sucht nach Dingen, die er stehlen und verkaufen kann."
    },
    {
     "name": "Nathalie Osmond",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Dorms_Nathalie_Osmond.png/400px-BriefingMedia_Dorms_Nathalie_Osmond.png",
     "sex": "Female",
     "height": "5'-2\"",
     "weight": "120lb",
     "build": "Small",
     "dob": "09/19/2003",
     "placed": false,
     "desc": "Young homeless woman, lives here with her friend Michael Perez.",
     "desc_en": "Young homeless woman, lives here with her friend Michael Perez.",
     "desc_de": "Junge Obdachlose, lebt hier mit ihrem Freund Michael Perez."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Dorms.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Dorms_Briefing.ogg/BriefingMedia_Dorms_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Briefing.ogg",
    "transcript": "Situation: After the hurricane many homeless people live in the condemned dormitory in Greenside. Shots were heard and an officer was injured.\nThreat: The building may collapse and some people use drugs.\nOrders: Clear the building with care, most of them are scared and not dangerous. Shelters are being organised.",
    "transcript_de": "Lage: Nach dem Hurrikan leben viele Obdachlose im gesperrten Wohnheim in Greenside. Es fielen Schüsse und ein Polizist wurde verletzt.\nGefahr: Das Gebäude kann einstürzen, einige nehmen Drogen.\nAuftrag: Das Gebäude mit Rücksicht räumen, die meisten haben Angst und sind ungefährlich. Unterkünfte werden organisiert.",
    "summary": true
   },
   {
    "title": "Onlooker 911 Call",
    "title_de": "Notruf einer Passantin",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Dorms_Onlooker_Call.wav/BriefingMedia_Dorms_Onlooker_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Onlooker_Call.wav",
    "transcript": "Caller: A woman heard an argument and probably a shot in the old building near the campus.\nInfo: Many homeless people are gathering there and it looks close to collapse.",
    "transcript_de": "Anruferin: Eine Frau hörte im alten Gebäude am Campus Streit und vermutlich einen Schuss.\nInfo: Dort sammeln sich viele Obdachlose, das Haus wirkt einsturzgefährdet.",
    "summary": true
   }
  ]
 },
 "ron_narcos": {
  "caseFile": {
   "caseName": "Narcos",
   "date": "2026-02-25",
   "time": "19:50",
   "location": "25 Hope Street, 213 Park",
   "groups": "Los Locos Del Pacificos",
   "tip": "Follow the blood trail from house 25 through the cluttered backyards. A hidden room in the bedroom holds the documents. Expect eight to ten attackers with automatic weapons and vests.",
   "tip_de": "Folgt der Blutspur von Haus 25 durch die unübersichtlichen Hinterhöfe. Ein versteckter Raum im Schlafzimmer enthält die Dokumente. Rechnet mit acht bis zehn Angreifern mit automatischen Waffen und Westen."
  },
  "situation": "The cover of undercover officer Mike Esperanza is blown and Los Locos are at his home.",
  "suspects": "Eduardo \"El Verdugo\" Gonzalez and Marcial Ortega with armed support.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Main_Image.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Informant_Photo.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_House_Photo.png",
   "https://readyornot.wiki.gg/images/Mike_Esperanza%27s_house.jpg",
   "https://readyornot.wiki.gg/images/20240724192600_1.jpg",
   "https://readyornot.wiki.gg/images/20240724200851_1.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/f/f0/Mark-ranson-ron-narco-02.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/c/cd/Mark-ranson-ron-narco-19.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/3/31/Mark-ranson-ron-narco-25.jpg",
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Main_Image.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Informant_Photo.png": {
    "en": "The informant",
    "de": "Der Informant"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_House_Photo.png": {
    "en": "The informant's house",
    "de": "Haus des Informanten"
   },
   "https://readyornot.wiki.gg/images/Mike_Esperanza%27s_house.jpg": {
    "en": "House from the street",
    "de": "Haus von der Straße"
   },
   "https://readyornot.wiki.gg/images/20240724192600_1.jpg": {
    "en": "Inside the house",
    "de": "Im Haus"
   },
   "https://readyornot.wiki.gg/images/20240724200851_1.jpg": {
    "en": "Mike Esperanza",
    "de": "Mike Esperanza"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/f/f0/Mark-ranson-ron-narco-02.jpg": {
    "en": "Garden path",
    "de": "Gartenweg"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/c/cd/Mark-ranson-ron-narco-19.jpg": {
    "en": "Backyard",
    "de": "Hinterhof"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/3/31/Mark-ranson-ron-narco-25.jpg": {
    "en": "Yards from above",
    "de": "Gärten von oben"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Narcos",
  "poi": {
   "civilians": [
    {
     "name": "Mike Esperanza",
     "image": "https://readyornot.wiki.gg/images/thumb/Mike_Esperanza_.png/400px-Mike_Esperanza_.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A",
     "build": "N/A",
     "dob": "N/A",
     "placed": false,
     "desc": "Undercover officer who gained the trust of Los Locos.",
     "desc_en": "Undercover officer who gained the trust of Los Locos.",
     "desc_de": "Verdeckter Ermittler, der das Vertrauen der Los Locos gewonnen hat."
    }
   ],
   "suspects": [
    {
     "name": "Eduardo 'El Verdugo' Gonzalez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Narcos_Eduardo_Gonzalez.png/400px-BriefingMedia_Narcos_Eduardo_Gonzalez.png",
     "sex": "Male",
     "height": "6'-2\"",
     "weight": "230lb",
     "build": "Large",
     "dob": "11/20/1984",
     "placed": false,
     "desc": "Long-time cartel hitman, sent to support Los Locos.",
     "desc_en": "Long-time cartel hitman, sent to support Los Locos.",
     "desc_de": "Langjähriger Auftragsmörder des Kartells, zur Unterstützung der Los Locos geschickt."
    },
    {
     "name": "Marcial Ortega",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Narcos_Marcial_Ortega.png/400px-BriefingMedia_Narcos_Marcial_Ortega.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A",
     "build": "N/A",
     "dob": "N/A",
     "placed": false,
     "desc": "Hitman who works for Los Locos and the Sonoran Cartel.",
     "desc_en": "Hitman who works for Los Locos and the Sonoran Cartel.",
     "desc_de": "Auftragsmörder für die Los Locos und das Sonora-Kartell."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Main_Image.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Narcos_Briefing.wav/BriefingMedia_Narcos_Briefing.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Briefing.wav",
    "transcript": "Situation: Undercover officer Mike Esperanza has been exposed by Los Locos and attacked at home in 213 Park. Callers heard screams.\nPerson: Esperanza is 5'-8\" tall with grey hair and blue eyes. His cover name is Alejandro.\nOrders: Narrow streets, storm damage and many scared residents. Identify targets before you shoot.",
    "transcript_de": "Lage: Der verdeckte Ermittler Mike Esperanza ist bei Los Locos aufgeflogen und wurde zu Hause in 213 Park überfallen. Anrufer hörten Schreie.\nPerson: Esperanza ist etwa 1,73 m groß, hat graue Haare und blaue Augen. Sein Deckname ist Alejandro.\nAuftrag: Enge Straßen, Sturmschäden und viele verängstigte Anwohner. Ziele vor dem Schuss genau prüfen.",
    "summary": true
   },
   {
    "title": "Onlooker 911 Call 01",
    "title_de": "Notruf eines Anwohners 01",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Narcos_Onlooker_Call_01.wav/BriefingMedia_Narcos_Onlooker_Call_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Onlooker_Call_01.wav",
    "transcript": "Caller: A neighbor reports shots and terrible screams on Hope Street.\nInfo: He stays anonymous but calls because the victim was always decent to him.",
    "transcript_de": "Anrufer: Ein Nachbar meldet Schüsse und furchtbare Schreie in der Hope Street.\nInfo: Er bleibt anonym, ruft aber an, weil das Opfer immer anständig war.",
    "summary": true
   },
   {
    "title": "Onlooker 911 Call 02",
    "title_de": "Notruf einer Anwohnerin 02",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Narcos_Onlooker_Call_02.wav/BriefingMedia_Narcos_Onlooker_Call_02.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Onlooker_Call_02.wav",
    "transcript": "Caller: A mother hears the screams from inside her own house and fears for her children.\nEnd: The screaming stops and she thinks the man is dead.",
    "transcript_de": "Anruferin: Eine Mutter hört die Schreie bis in ihr Haus und hat Angst um ihre Kinder.\nEnde: Die Schreie hören auf und sie hält den Mann für tot.",
    "summary": true
   },
   {
    "title": "Agent Esperanza Call",
    "title_de": "Notruf von Agent Esperanza",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Narcos_Agent_Esperanza_Call.wav/BriefingMedia_Narcos_Agent_Esperanza_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Agent_Esperanza_Call.wav",
    "transcript": "Caller: Mike Esperanza reports from 25 Hope Street that his cover is blown and armed men are breaking in.\nInfo: He cannot reach his handler Walter Graham. The call ends as they get to him.",
    "transcript_de": "Anrufer: Mike Esperanza meldet aus 25 Hope Street, dass er aufgeflogen ist und Bewaffnete einbrechen.\nInfo: Seinen Kontaktmann Walter Graham erreicht er nicht. Der Anruf endet, als sie bei ihm sind.",
    "summary": true
   }
  ]
 },
 "ron_lawmaker": {
  "caseFile": {
   "caseName": "Lawmaker",
   "date": "2026-02-19",
   "time": "04:40",
   "location": "155 Playa Vista Lane, Colina Beach",
   "groups": "United Planet Front",
   "tip": "Go in through the front door or through the garage at the back. Three floors, and the family is in a panic room.",
   "tip_de": "Zugang durch die Vordertür oder hinten durch die Garage. Drei Stockwerke, die Familie sitzt im Panikraum."
  },
  "situation": "Members of the United Planet Front have occupied a lobbyist's mansion and are holding hostages.",
  "suspects": "Tobias Gibson, Mark Cross and other armed activists.",
  "screenshots": [
   "https://static.wikia.nocookie.net/ready-or-not/images/7/78/Mark-ranson-ron-lawmaker-04.jpg",
   "https://readyornot.wiki.gg/images/Lawmaker_Mansion.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Surveillance_Photograph.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Symbols_and_Key_Terms.png",
   "https://static.wikia.nocookie.net/ready-or-not/images/f/f9/Mark-ranson-ron-lawmaker.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/c/cb/Laetitia-bertrand-ron-lawmaker-32.jpg",
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Ground_Floor_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Middle_Floor_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Top_Floor_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Lawmaker_Mansion.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Surveillance_Photograph.png": {
    "en": "Camera at the main gate",
    "de": "Kamera am Haupttor"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Symbols_and_Key_Terms.png": {
    "en": "Symbol of the UPF",
    "de": "Symbol der UPF"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Ground_Floor_Map.png": {
    "en": "Floor plan, ground floor",
    "de": "Grundriss, Erdgeschoss"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Middle_Floor_Map.png": {
    "en": "Floor plan, middle level",
    "de": "Grundriss, mittlere Ebene"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Top_Floor_Map.png": {
    "en": "Floor plan, top level",
    "de": "Grundriss, oberste Ebene"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/7/78/Mark-ranson-ron-lawmaker-04.jpg": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/f/f9/Mark-ranson-ron-lawmaker.jpg": {
    "en": "Grounds",
    "de": "Grundstück"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/c/cb/Laetitia-bertrand-ron-lawmaker-32.jpg": {
    "en": "Bathroom",
    "de": "Badezimmer"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Lawmaker",
  "poi": {
   "civilians": [
    {
     "name": "Sven Andersen-Lincoln",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Sven_Andersen-Lincoln.png/400px-BriefingMedia_Lawmaker_Sven_Andersen-Lincoln.png",
     "sex": "Male",
     "height": "6'-2\"",
     "weight": "195lb",
     "build": "Medium",
     "dob": "07/02/1981",
     "placed": false,
     "desc": "Oil lobbyist and owner of the mansion.",
     "desc_en": "Oil lobbyist and owner of the mansion.",
     "desc_de": "Öllobbyist und Eigentümer der Villa."
    },
    {
     "name": "Raúl Valle",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Raul_Valle.png/400px-BriefingMedia_Lawmaker_Raul_Valle.png",
     "sex": "Male",
     "height": "5'-8\"",
     "weight": "200lb",
     "build": "Medium",
     "dob": "01/21/1976",
     "placed": false,
     "desc": "Butler of the house and a friend of the owner.",
     "desc_en": "Butler of the house and a friend of the owner.",
     "desc_de": "Butler des Hauses und Freund des Eigentümers."
    }
   ],
   "suspects": [
    {
     "name": "Tobias Gibson",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Tobias_Gibson.png/400px-BriefingMedia_Lawmaker_Tobias_Gibson.png",
     "sex": "Male",
     "height": "5'-6\"",
     "weight": "210lb",
     "build": "Heavy",
     "dob": "03/27/1981",
     "placed": false,
     "desc": "Leader of the United Planet Front with a long criminal record.",
     "desc_en": "Leader of the United Planet Front with a long criminal record.",
     "desc_de": "Anführer der United Planet Front mit langem Vorstrafenregister."
    },
    {
     "name": "Mark Cross",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Lawmaker_Mark_Cross.png/400px-BriefingMedia_Lawmaker_Mark_Cross.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "200lb",
     "build": "Large",
     "dob": "03/22/1984",
     "placed": false,
     "desc": "Former soldier, discharged after a car accident. Increasingly radical.",
     "desc_en": "Former soldier, discharged after a car accident. Increasingly radical.",
     "desc_de": "Früherer Soldat, nach einem Autounfall entlassen. Zunehmend radikal."
    }
   ]
  },
  "image": "https://static.wikia.nocookie.net/ready-or-not/images/7/78/Mark-ranson-ron-lawmaker-04.jpg",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Lawmaker_Briefing.ogg/BriefingMedia_Lawmaker_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Briefing.ogg",
    "transcript": "Situation: An armed group has taken over the mansion at 155 Playa Vista Lane. The owners, their children and staff are inside.\nSuspects: They wear a painted symbol on their clothes and carry SMGs and rifles.\nEntry: Front door or the garage at the back. A panic room alarm was triggered, so someone is hiding.",
    "transcript_de": "Lage: Eine bewaffnete Gruppe hat die Villa in 155 Playa Vista Lane besetzt. Die Besitzer, ihre Kinder und Personal sind im Haus.\nTäter: Sie tragen ein aufgemaltes Symbol auf der Kleidung und haben MPs und Gewehre.\nZugang: Vordertür oder hinten über die Garage. Der Alarm eines Panikraums wurde ausgelöst, dort versteckt sich also jemand.",
    "summary": true
   },
   {
    "title": "Security 911 Call",
    "title_de": "Notruf des Wachmanns",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Lawmaker_Security_Call.ogg/BriefingMedia_Lawmaker_Security_Call.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Security_Call.ogg",
    "transcript": "Caller: Security chief Philip Grendall reports ten armed men on the property, at least one with an automatic rifle.\nInfo: His employer's family with children and several staff are on site.",
    "transcript_de": "Anrufer: Sicherheitschef Philip Grendall meldet zehn Bewaffnete auf dem Grundstück, mindestens einer mit automatischem Gewehr.\nInfo: Die Familie seines Chefs mit Kindern und mehrere Angestellte sind vor Ort.",
    "summary": true
   },
   {
    "title": "Staff 911 Call",
    "title_de": "Notruf einer Angestellten",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Lawmaker_Staff_Call.wav/BriefingMedia_Lawmaker_Staff_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Staff_Call.wav",
    "transcript": "Caller: Employee Lucía Valle hides in the house. The intruders hit her husband.\nInfo: So far they shoot at lamps and statues, but they are searching for the residents.",
    "transcript_de": "Anruferin: Die Angestellte Lucía Valle versteckt sich im Haus. Die Eindringlinge haben ihren Mann geschlagen.\nInfo: Bisher schießen sie auf Lampen und Statuen, suchen aber nach den Bewohnern.",
    "summary": true
   }
  ]
 },
 "ron_mirage": {
  "caseFile": {
   "caseName": "Boat",
   "date": "2027-09-15",
   "time": "19:50",
   "location": "Los Sueños Coast",
   "groups": "Crescent Shadow Security",
   "tip": "Five decks. You can board at the aft, upper or sun deck.",
   "tip_de": "Fünf Decks. Ihr könnt am Heck, am Oberdeck oder am Sonnendeck an Bord gehen."
  },
  "situation": "A wanted man refuses to let his yacht dock. One person on board is dead and there are hostages.",
  "suspects": "Sah'id bin Khalid with trained bodyguards.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Briefing.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Photo_Croft_Allen.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Identifying_Photo.png",
   "https://readyornot.wiki.gg/images/Yacht_map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Briefing.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Photo_Croft_Allen.png": {
    "en": "Croft and Allen",
    "de": "Croft und Allen"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Identifying_Photo.png": {
    "en": "Identification photo",
    "de": "Foto zur Identifizierung"
   },
   "https://readyornot.wiki.gg/images/Yacht_map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Mirage_at_Sea",
  "poi": {
   "civilians": [
    {
     "name": "Kelly Lawson",
     "image": "https://readyornot.wiki.gg/images/thumb/Lawson.png/400px-Lawson.png",
     "sex": "Female",
     "height": "5'-7\"",
     "weight": "130lb",
     "build": "Slim",
     "dob": "11/11/2007",
     "placed": false,
     "desc": "Visitor from the Midwest who was invited on a free cruise.",
     "desc_en": "Visitor from the Midwest who was invited on a free cruise.",
     "desc_de": "Besucherin aus dem Mittleren Westen, zu einer Gratisfahrt eingeladen."
    },
    {
     "name": "Makenzi Croft",
     "image": "https://readyornot.wiki.gg/images/thumb/Croft.png/400px-Croft.png",
     "sex": "Female",
     "height": "5'-8\"",
     "weight": "140lb",
     "build": "Athletic/Slim",
     "dob": "09/31/2006",
     "placed": false,
     "desc": "Student who works at a nightclub bar.",
     "desc_en": "Student who works at a nightclub bar.",
     "desc_de": "Studentin, arbeitet an der Bar eines Nachtclubs."
    },
    {
     "name": "Joshua Allen",
     "image": "https://readyornot.wiki.gg/images/thumb/Allen.png/400px-Allen.png",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "185lb",
     "build": "Slim Athletic",
     "dob": "01/12/2005",
     "placed": false,
     "desc": "School friend of Makenzi. Came along so she would not be alone.",
     "desc_en": "School friend of Makenzi. Came along so she would not be alone.",
     "desc_de": "Schulfreund von Makenzi. Kam mit, damit sie nicht allein ist."
    }
   ],
   "suspects": [
    {
     "name": "Sah'id bin Khalid",
     "image": "https://readyornot.wiki.gg/images/thumb/Khalid2.png/400px-Khalid2.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "200lb",
     "build": "Slender/Athletic",
     "dob": "07/19/2000",
     "placed": false,
     "desc": "Son of a rich Qatari family. His guards follow every order.",
     "desc_en": "Son of a rich Qatari family. His guards follow every order.",
     "desc_de": "Sohn einer reichen Familie aus Katar. Seine Wachen befolgen jeden Befehl."
    },
    {
     "name": "Noor Al-Kaabi",
     "image": "https://readyornot.wiki.gg/images/thumb/Al-Kabbi.png/400px-Al-Kabbi.png",
     "sex": "Male",
     "height": "6'-2\"",
     "weight": "220lb",
     "build": "Athletic",
     "dob": "03/17/1981",
     "placed": false,
     "desc": "Former Royal Guard commander, leads the security detail.",
     "desc_en": "Former Royal Guard commander, leads the security detail.",
     "desc_de": "Früherer Kommandeur der Königlichen Garde, leitet den Sicherheitsdienst."
    },
    {
     "name": "Hamad Al-Subaie",
     "image": "https://readyornot.wiki.gg/images/thumb/Al-Subaie.png/400px-Al-Subaie.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "230lb",
     "build": "Medium",
     "dob": "03/13/1980",
     "placed": false,
     "desc": "Personal bodyguard and closest confidant of Sah'id.",
     "desc_en": "Personal bodyguard and closest confidant of Sah'id.",
     "desc_de": "Persönlicher Leibwächter und engster Vertrauter von Sah'id."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Briefing.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Boat_Briefing.ogg/BriefingMedia_Boat_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Briefing.ogg",
    "transcript": "Situation: A young woman called for help from the yacht Seraglio, where she is being held. The ship is already wanted in a sexual assault case.\nTarget: Sah'id bin Khalid, son of a powerful oligarch. He must be taken alive.\nThreat: The yacht is moving and well secured, so the crew will see the team coming.",
    "transcript_de": "Lage: Eine junge Frau rief von der Yacht Seraglio um Hilfe, auf der sie festgehalten wird. Nach dem Schiff wird wegen eines Sexualdelikts schon gefahndet.\nZiel: Sah'id bin Khalid, Sohn eines mächtigen Oligarchen. Er muss lebend gefasst werden.\nGefahr: Die Yacht fährt und ist gut gesichert, die Besatzung sieht das Team also kommen.",
    "summary": true
   },
   {
    "title": "Witness Call (Mark Russell)",
    "title_de": "Anruf des Zeugen Mark Russell",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Boat_Witness_Call_Mark_Russell.wav/BriefingMedia_Boat_Witness_Call_Mark_Russell.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Witness_Call_Mark_Russell.wav",
    "transcript": "Caller: Mark Russell saw at Watt Beach how a shouting girl was carried onto a large yacht.\nInfo: He is not sure whether she was forced and only half remembers the ship's name.",
    "transcript_de": "Anrufer: Mark Russell sah am Watt Beach, wie ein schreiendes Mädchen auf eine große Yacht getragen wurde.\nInfo: Er ist nicht sicher, ob sie gezwungen wurde, und kennt den Schiffsnamen nur ungefähr.",
    "summary": true
   },
   {
    "title": "Kelly Lawson 911 Call",
    "title_de": "Notruf von Kelly Lawson",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Boat_Kelly_Lawson_Call.wav/BriefingMedia_Boat_Kelly_Lawson_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Boat_Kelly_Lawson_Call.wav",
    "transcript": "Caller: Kelly was brought aboard against her will and is hiding at sea. Someone has already been killed.\nInfo: The men have guns and drugs, and they are looking for her.",
    "transcript_de": "Anruferin: Kelly wurde gegen ihren Willen an Bord gebracht und versteckt sich auf See. Eine Person wurde schon getötet.\nInfo: Die Männer haben Waffen und Drogen und suchen nach ihr.",
    "summary": true
   }
  ]
 },
 "ron_leviathan": {
  "caseFile": {
   "caseName": "Rig",
   "date": "2027-10-21",
   "time": "08:30",
   "location": "Offshore Oil Drilling Platform HeavyWell A-101, Los Sueños Coast",
   "groups": "United Planet Front",
   "tip": "Three levels. A keycard in one of the worker rooms on the middle level opens the terminal in the fire pump room.",
   "tip_de": "Drei Ebenen. Eine Keycard in einem der Arbeiterzimmer auf der mittleren Ebene öffnet das Terminal im Feuerlöschpumpenraum."
  },
  "situation": "The United Planet Front has taken an oil platform, killed workers and is streaming the attack live.",
  "suspects": "United Planet Front with rifles and explosives.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/HeavyWell_A-101_Rig.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Social_Media_Post.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Livestream_Stream_Capture.png",
   "https://static.wikia.nocookie.net/ready-or-not/images/c/cd/Mark-ranson-ron-rig15.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/0/0f/Mark-ranson-ron-rig25.jpg",
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Lower_Level_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Middle_Level_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Top_Level_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/HeavyWell_A-101_Rig.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Social_Media_Post.png": {
    "en": "Social media post",
    "de": "Social-Media-Beitrag"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Livestream_Stream_Capture.png": {
    "en": "Image from the livestream",
    "de": "Bild aus dem Livestream"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Lower_Level_Map.png": {
    "en": "Floor plan, lower level",
    "de": "Grundriss, untere Ebene"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Middle_Level_Map.png": {
    "en": "Floor plan, middle level",
    "de": "Grundriss, mittlere Ebene"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Top_Level_Map.png": {
    "en": "Floor plan, top level",
    "de": "Grundriss, oberste Ebene"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/c/cd/Mark-ranson-ron-rig15.jpg": {
    "en": "Side room",
    "de": "Nebenraum"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/0/0f/Mark-ranson-ron-rig25.jpg": {
    "en": "Control room",
    "de": "Kontrollraum"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Leviathan",
  "poi": {
   "civilians": [
    {
     "name": "HeavyWell A-101 Rig Workers",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Rig_Workers.png/400px-BriefingMedia_Rig_Workers.png",
     "sex": "Varied",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Shift crew of the platform. The exact number on site is unknown.",
     "desc_en": "Shift crew of the platform. The exact number on site is unknown.",
     "desc_de": "Schichtarbeiter der Plattform. Die genaue Zahl vor Ort ist unbekannt."
    }
   ],
   "suspects": [
    {
     "name": "The United Planet Front",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Rig_UPF.png/400px-BriefingMedia_Rig_UPF.png",
     "sex": "Varied",
     "height": "Varied",
     "weight": "Varied",
     "build": "Varied",
     "dob": "Varied",
     "placed": false,
     "desc": "Began as a youth movement for the environment, now an armed group.",
     "desc_en": "Began as a youth movement for the environment, now an armed group.",
     "desc_de": "Begann als Jugendbewegung für die Umwelt, heute eine bewaffnete Gruppe."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/HeavyWell_A-101_Rig.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Rig_Briefing.ogg/BriefingMedia_Rig_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Briefing.ogg",
    "transcript": "Situation: The United Planet Front has taken an oil rig off the coast and holds the workers. There are already several dead.\nThreat: Commander Maberry of the C.O.A.S.T. warns of strong wind, noise, narrow passages and long drops. A stray bullet can cause a disaster.\nEntry: Three entry points. The attackers plan a risky shutdown and are streaming live. Free the hostages and end the stream.",
    "transcript_de": "Lage: Die United Planet Front hat eine Bohrinsel vor der Küste besetzt und hält die Arbeiter fest. Es gibt schon mehrere Tote.\nGefahr: Commander Maberry von der C.O.A.S.T. warnt vor starkem Wind, Lärm, engen Gängen und tiefen Abstürzen. Eine verirrte Kugel kann eine Katastrophe auslösen.\nZugang: Drei Zugänge. Die Täter planen eine riskante Abschaltung und übertragen live. Geiseln befreien und Übertragung beenden.",
    "summary": true
   },
   {
    "title": "UPF Member Recording",
    "title_de": "Aufnahme eines UPF-Mitglieds",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Rig_UPF_Member_Recording.ogg/BriefingMedia_Rig_UPF_Member_Recording.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_UPF_Member_Recording.ogg",
    "transcript": "Caller: A recorded message says the United Planet Front controls platform HeavyWell A-101 and will shut it down.\nMotive: The group blames overpopulation and industry for the dying planet and rejects democratic means.",
    "transcript_de": "Anrufer: Laut einer aufgezeichneten Nachricht kontrolliert die United Planet Front die Plattform HeavyWell A-101 und will sie abschalten.\nMotiv: Die Gruppe gibt Überbevölkerung und Industrie die Schuld am Sterben des Planeten und lehnt demokratische Wege ab.",
    "summary": true
   },
   {
    "title": "Buddy Mallow 911 Call",
    "title_de": "Notruf von Buddy Mallow",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Rig_Buddy_Mallow_Call.wav/BriefingMedia_Rig_Buddy_Mallow_Call.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Buddy_Mallow_Call.wav",
    "transcript": "Caller: Rig worker Buddy Mallow reports that armed people have taken over the rig and are killing workers.\nInfo: He asks for the C.O.A.S.T. because he fears an explosion.",
    "transcript_de": "Anrufer: Arbeiter Buddy Mallow meldet, dass Bewaffnete die Bohrinsel übernommen haben und Arbeiter töten.\nInfo: Er verlangt die C.O.A.S.T., weil er eine Explosion fürchtet.",
    "summary": true
   }
  ]
 },
 "ron_triad": {
  "caseFile": {
   "caseName": "Island",
   "date": "2027-11-05",
   "time": "15:30",
   "location": "Los Sueños Peninsula",
   "groups": "Los Navegantes del Caos, Black Sentinel, Mariposa Lily Organization",
   "tip": "Two floors. A breakable wall hides a secret meeting room.",
   "tip_de": "Zwei Stockwerke. Hinter einer zerstörbaren Wand liegt ein geheimer Besprechungsraum."
  },
  "situation": "Two criminal groups meet in an abandoned resort to trade a chemical weapon for a scientist.",
  "suspects": "Black Sentinel mercenaries and Los Navegantes del Caos.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Briefing.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Satellite_View.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Aerial_Surveillance_Photo.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Transcript.png",
   "https://static.wikia.nocookie.net/ready-or-not/images/8/83/Mark-ranson-ron-island-01.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/f/f4/Mark-ranson-ron-island-06.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/1/14/Mark-ranson-ron-island-12.jpg",
   "https://static.wikia.nocookie.net/ready-or-not/images/0/03/Mark-ranson-ron-island-23.jpg",
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_First_Floor_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Second_Floor_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Briefing.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Satellite_View.png": {
    "en": "Unknown vessel, satellite view",
    "de": "Unbekanntes Schiff, Satellitenbild"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Aerial_Surveillance_Photo.png": {
    "en": "Meeting at the pool, aerial view",
    "de": "Treffen am Pool, Luftbild"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Transcript.png": {
    "en": "Call transcript",
    "de": "Gesprächsprotokoll"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_First_Floor_Map.png": {
    "en": "Floor plan, first level",
    "de": "Grundriss, erste Ebene"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Island_Second_Floor_Map.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/8/83/Mark-ranson-ron-island-01.jpg": {
    "en": "Overgrown entrance",
    "de": "Überwucherter Eingang"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/f/f4/Mark-ranson-ron-island-06.jpg": {
    "en": "Hotel ruin",
    "de": "Hotelruine"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/1/14/Mark-ranson-ron-island-12.jpg": {
    "en": "Coast",
    "de": "Küste"
   },
   "https://static.wikia.nocookie.net/ready-or-not/images/0/03/Mark-ranson-ron-island-23.jpg": {
    "en": "Dining hall",
    "de": "Speisesaal"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/3_Letter_Triad",
  "poi": {
   "civilians": [],
   "suspects": [
    {
     "name": "Aiden Hunter",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Aiden_Hunter.png/400px-BriefingMedia_Island_Aiden_Hunter.png",
     "sex": "Male",
     "height": "6'-1\"",
     "weight": "225lb",
     "build": "Muscular",
     "dob": "12/25/1986",
     "placed": false,
     "desc": "Former soldier and USIA field agent. Now works for Black Sentinel.",
     "desc_en": "Former soldier and USIA field agent. Now works for Black Sentinel.",
     "desc_de": "Ehemaliger Soldat und USIA-Agent. Arbeitet jetzt für Black Sentinel."
    },
    {
     "name": "Derek Archer",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Derek_Archer.png/400px-BriefingMedia_Island_Derek_Archer.png",
     "sex": "Male",
     "height": "6'-2\"",
     "weight": "195lb",
     "build": "Lean Athletic",
     "dob": "01/04/1979",
     "placed": false,
     "desc": "Former British SAS lieutenant with Black Sentinel. Trained in stealth and fast extraction.",
     "desc_en": "Former British SAS lieutenant with Black Sentinel. Trained in stealth and fast extraction.",
     "desc_de": "Früherer Leutnant des britischen SAS bei Black Sentinel. Ausgebildet für verdeckte Einsätze."
    },
    {
     "name": "José Gómez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Jose_Gomez.png/400px-BriefingMedia_Island_Jose_Gomez.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "160lb",
     "build": "Skinny/Lean",
     "dob": "08/09/1992",
     "placed": false,
     "desc": "Black market broker from Guatemala, nicknamed La Serpiente.",
     "desc_en": "Black market broker from Guatemala, nicknamed La Serpiente.",
     "desc_de": "Schwarzmarkthändler aus Guatemala mit dem Spitznamen La Serpiente."
    },
    {
     "name": "Fernando López alias El Escorpión",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Island_Fernando_Lopez.png/400px-BriefingMedia_Island_Fernando_Lopez.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "175lb",
     "build": "Average",
     "dob": "06/10/1978",
     "placed": false,
     "desc": "Rose through a gang as a feared enforcer. Acts ruthlessly.",
     "desc_en": "Rose through a gang as a feared enforcer. Acts ruthlessly.",
     "desc_de": "Als gefürchteter Vollstrecker in einer Gang aufgestiegen. Geht rücksichtslos vor."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/BriefingMedia_Island_Briefing.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Island_Briefing.ogg/BriefingMedia_Island_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Island_Briefing.ogg",
    "transcript": "Situation: According to the USIA, two groups are meeting at the abandoned Elysian Hotel to trade something highly valuable.\nSuspects: The pirates Los Navegantes del Caos and the mercenaries of Black Sentinel, including former soldiers and USIA agents.\nOrders: No civilians expected. Lethal force against threats, helicopter follows after contact. Start at 15:00.",
    "transcript_de": "Lage: Laut USIA treffen sich zwei Gruppen im verlassenen Elysian Hotel, um etwas sehr Wertvolles zu tauschen.\nTäter: Die Piraten Los Navegantes del Caos und die Söldner von Black Sentinel, darunter Ex-Soldaten und frühere USIA-Agenten.\nAuftrag: Wohl keine Zivilisten. Tödliche Gewalt bei Bedrohung, Hubschrauber folgt nach dem ersten Kontakt. Beginn 15:00 Uhr.",
    "summary": true
   },
   {
    "title": "USIA Informant & Judge Call",
    "title_de": "Gespräch zwischen USIA-Informant und Judge",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Island_USIA_Informant_Judge_Call.ogg/BriefingMedia_Island_USIA_Informant_Judge_Call.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Island_USIA_Informant_Judge_Call.ogg",
    "transcript": "Informant: The USIA wants to stop the trade because former agents are working for Black Sentinel. What is being traded stays secret.\nJudge: Agrees to send a team.\nWarning: If the group notices anything, it will kill everyone.",
    "transcript_de": "Informant: Die USIA will den Handel stoppen, weil Ex-Agenten für Black Sentinel arbeiten. Was getauscht wird, bleibt geheim.\nJudge: Sagt zu, ein Team zu schicken.\nWarnung: Merkt die Gruppe etwas, tötet sie alle.",
    "summary": true
   }
  ]
 },
 "ron_hunger": {
  "caseFile": {
   "caseName": "",
   "date": "2025-10-06",
   "time": "17:00",
   "location": "4211-4212 Camino de Tierras Baldías, Muerto Mesa",
   "groups": "La Familia Cárdenas, Los Locos del Pacificos"
  },
  "situation": "A drug deal at a fast food restaurant ended in a shootout. The gangs are now holed up with the guests.",
  "suspects": "Two rival gangs that have both turned on the police.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Briefing.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_CCTV_Drive-Thru_Captures.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_UnityTrust_Banc_Security_Camera.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Chico_Voucher.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Briefing.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_CCTV_Drive-Thru_Captures.png": {
    "en": "Drive-through camera",
    "de": "Drive-in-Kamera"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_UnityTrust_Banc_Security_Camera.png": {
    "en": "Ortega leaving the bank",
    "de": "Ortega verlässt die Bank"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Chico_Voucher.png": {
    "en": "Vouchers used for laundering",
    "de": "Gutscheine zur Geldwäsche"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png": {
    "en": "Floor plan",
    "de": "Grundriss"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Hunger_Strike",
  "poi": {
   "civilians": [
    {
     "name": "Miguel Alvarez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Miguel_Alvarez.png/400px-BriefingMedia_FastFood_Miguel_Alvarez.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "182lb",
     "build": "Medium",
     "dob": "12/05/1987",
     "placed": false,
     "desc": "Branch manager and father of three. Ignores the shady deals to protect his family.",
     "desc_en": "Branch manager and father of three. Ignores the shady deals to protect his family.",
     "desc_de": "Filialleiter und Vater von drei Kindern. Übersieht die Geschäfte, um seine Familie zu schützen."
    },
    {
     "name": "Rosa Martinez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Rosa_Martinez.png/400px-BriefingMedia_FastFood_Rosa_Martinez.png",
     "sex": "Female",
     "height": "5'-9\"",
     "weight": "135lb",
     "build": "Average",
     "dob": "05/31/1984",
     "placed": false,
     "desc": "Primary school teacher and regular guest.",
     "desc_en": "Primary school teacher and regular guest.",
     "desc_de": "Grundschullehrerin und Stammgast."
    },
    {
     "name": "Hugo Torres",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Hugo_Torres.png/400px-BriefingMedia_FastFood_Hugo_Torres.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "172lb",
     "build": "Medium",
     "dob": "07/04/2000",
     "placed": false,
     "desc": "Line cook from Jalisco.",
     "desc_en": "Line cook from Jalisco.",
     "desc_de": "Koch aus Jalisco."
    },
    {
     "name": "Sofia Ramirez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Sofia_Ramirez.png/400px-BriefingMedia_FastFood_Sofia_Ramirez.png",
     "sex": "Female",
     "height": "5'-9\"",
     "weight": "162lb",
     "build": "Slim",
     "dob": "09/01/2006",
     "placed": false,
     "desc": "Works the drive-through and attends night school.",
     "desc_en": "Works the drive-through and attends night school.",
     "desc_de": "Arbeitet am Drive-in und besucht die Abendschule."
    },
    {
     "name": "Juanita Castillo",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Juanita_Castillo.png/400px-BriefingMedia_FastFood_Juanita_Castillo.png",
     "sex": "Female",
     "height": "5'-9\"",
     "weight": "165lb",
     "build": "Slim",
     "dob": "03/18/1996",
     "placed": false,
     "desc": "Server who dreams of opening her own café.",
     "desc_en": "Server who dreams of opening her own café.",
     "desc_de": "Bedienung, träumt vom eigenen Café."
    },
    {
     "name": "Edson Ochoa",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Edson_Ochoa.png/400px-BriefingMedia_FastFood_Edson_Ochoa.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "200lb",
     "build": "Medium",
     "dob": "06/16/1997",
     "placed": false,
     "desc": "Grew up in Muerto Mesa, close to gang life.",
     "desc_en": "Grew up in Muerto Mesa, close to gang life.",
     "desc_de": "In Muerto Mesa aufgewachsen, in der Nähe des Gangmilieus."
    }
   ],
   "suspects": [
    {
     "name": "Alejandro Gutiérrez alias Licaón",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Alejandro_Guti%C3%A9rrez.png/400px-BriefingMedia_FastFood_Alejandro_Guti%C3%A9rrez.png",
     "sex": "Male",
     "height": "5'-8\"",
     "weight": "140lb",
     "build": "Slim",
     "dob": "09/11/1999",
     "placed": false,
     "desc": "Cárdenas member who secretly feeds information to the rival cartel.",
     "desc_en": "Cárdenas member who secretly feeds information to the rival cartel.",
     "desc_de": "Mitglied der Cárdenas, gibt heimlich Informationen an das rivalisierende Kartell weiter."
    },
    {
     "name": "Enrique Ortega",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Enrique_Ortega.png/400px-BriefingMedia_FastFood_Enrique_Ortega.png",
     "sex": "Male",
     "height": "5'-8\"",
     "weight": "176lb",
     "build": "Medium",
     "dob": "01/31/1983",
     "placed": false,
     "desc": "Former accountant, alias El Ratón. Handles the money of the Cárdenas family.",
     "desc_en": "Former accountant, alias El Ratón. Handles the money of the Cárdenas family.",
     "desc_de": "Früherer Buchhalter, genannt El Ratón. Verwaltet das Geld der Familie Cárdenas."
    },
    {
     "name": "Carlos Mendoza",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_FastFood_Carlos_Mendoza.png/400px-BriefingMedia_FastFood_Carlos_Mendoza.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "217lb",
     "build": "Heavy",
     "dob": "01/17/1990",
     "placed": false,
     "desc": "Los Locos recruiter and enforcer, alias El Toro.",
     "desc_en": "Los Locos recruiter and enforcer, alias El Toro.",
     "desc_de": "Anwerber und Vollstrecker der Los Locos, genannt El Toro."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Briefing.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_FastFood_Briefing.ogg/BriefingMedia_FastFood_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Briefing.ogg",
    "transcript": "Situation: A shootout between two groups at Chico's in Muerto Mesa. Patrol has surrounded the place and guests are still inside.\nSuspects: Probably La Familia Cárdenas and Los Locos. Both will turn on the police.\nBackground: The chain is suspected of being a cartel front, and the manager had called for help days before.",
    "transcript_de": "Lage: Schießerei zwischen zwei Gruppen im Chico's in Muerto Mesa. Die Streife hat alles umstellt, Gäste sind noch drin.\nTäter: Wahrscheinlich La Familia Cárdenas und Los Locos. Beide werden auf die Polizei schießen.\nHintergrund: Die Kette gilt als Tarnung eines Kartells, der Filialleiter hatte schon Tage vorher um Hilfe gerufen.",
    "summary": true
   },
   {
    "title": "Restaurant Patron 911 Call 01",
    "title_de": "Notruf eines Gasts 01",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_FastFood_Restaurant_Patron_911_Call_01.wav/BriefingMedia_FastFood_Restaurant_Patron_911_Call_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Restaurant_Patron_911_Call_01.wav",
    "transcript": "Caller: A woman hides under a table while bullets come through the window.\nInfo: Gang members were arguing before the first shot. She did not see how many are shooting.",
    "transcript_de": "Anruferin: Eine Frau versteckt sich unter einem Tisch, während Kugeln durch das Fenster kommen.\nInfo: Vor dem ersten Schuss stritten Gangmitglieder. Wie viele schießen, hat sie nicht gesehen.",
    "summary": true
   },
   {
    "title": "Restaurant Patron 911 Call 02",
    "title_de": "Notruf eines Gasts 02",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_FastFood_Restaurant_Patron_911_Call_02.wav/BriefingMedia_FastFood_Restaurant_Patron_911_Call_02.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Restaurant_Patron_911_Call_02.wav",
    "transcript": "Caller: A guest takes cover behind a car in the parking lot.\nInfo: Loitering gang members shouted at another group, then someone drew a gun. One person may be hit.",
    "transcript_de": "Anrufer: Ein Gast geht auf dem Parkplatz hinter einem Auto in Deckung.\nInfo: Herumstehende Gangmitglieder schrien eine andere Gruppe an, dann zog jemand eine Waffe. Eine Person ist vielleicht getroffen.",
    "summary": true
   },
   {
    "title": "Chico's Employee 911 Call 01",
    "title_de": "Notruf einer Angestellten 01",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_FastFood_Chico_Employee_911_Call_01.wav/BriefingMedia_FastFood_Chico_Employee_911_Call_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Chico_Employee_911_Call_01.wav",
    "transcript": "Caller: Sofia was at the drive-through window when the shots started. The glass is broken but she is unhurt.\nInfo: She counts at least six or seven people and is afraid of being taken hostage.",
    "transcript_de": "Anruferin: Sofia stand am Drive-in-Fenster, als die Schüsse fielen. Die Scheiben sind kaputt, sie ist unverletzt.\nInfo: Sie zählt mindestens sechs oder sieben Personen und fürchtet eine Geiselnahme.",
    "summary": true
   },
   {
    "title": "Chico's Manager 911 Call",
    "title_de": "Notruf des Filialleiters",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_FastFood_Chico_Manager_911_Call.ogg/BriefingMedia_FastFood_Chico_Manager_911_Call.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Chico_Manager_911_Call.ogg",
    "transcript": "Caller: Days before the shooting, manager Miguel Alvarez hints that his restaurant is no longer safe.\nInfo: He is being watched and fears for his family, so he does not want police to come and will not name the place.",
    "transcript_de": "Anrufer: Tage vor der Schießerei deutet Filialleiter Miguel Alvarez an, dass sein Restaurant nicht mehr sicher ist.\nInfo: Er wird überwacht und hat Angst um seine Familie. Deshalb will er keine Polizei und nennt den Ort nicht.",
    "summary": true
   },
   {
    "title": "Chico's Employee 911 Call 02",
    "title_de": "Notruf einer Angestellten 02",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_FastFood_Chico_Employee_911_Call_02.ogg/BriefingMedia_FastFood_Chico_Employee_911_Call_02.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Chico_Employee_911_Call_02.ogg",
    "transcript": "Caller: An employee reports odd things at work. Gang members meet the manager in the back room.\nInfo: Cars park behind the building for hours, and items from the office are moved at night.",
    "transcript_de": "Anruferin: Eine Angestellte meldet Seltsames bei der Arbeit. Gangmitglieder treffen den Filialleiter im Hinterzimmer.\nInfo: Autos stehen stundenlang hinter dem Haus und nachts werden Sachen aus dem Büro bewegt.",
    "summary": true
   }
  ]
 },
 "ron_stolen_valor": {
  "caseFile": {
   "caseName": "",
   "date": "2025-09-30",
   "time": "04:25",
   "location": "2847 Shelby Avenue, Hillside West, 213 Park",
   "groups": "213 Hillside Rollers",
   "tip": "Search the basement and both floors for the officer and the weapons cache.",
   "tip_de": "Durchsucht Keller und beide Stockwerke nach dem Beamten und dem Waffenlager."
  },
  "situation": "Rookie officer Michael Rodriguez vanished during a foot chase. The trail leads to an apartment block held by a gang.",
  "suspects": "213 Hillside Rollers led by Dylon Parker.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Briefing.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_213_Hillside_Rollers.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Rodriguez_Phone_Tracking.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Basement_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_First_Floor_Map.png",
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Second_Floor_Map.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Briefing.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_213_Hillside_Rollers.png": {
    "en": "213 Hillside Rollers",
    "de": "213 Hillside Rollers"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Rodriguez_Phone_Tracking.png": {
    "en": "Tracking of the phone",
    "de": "Ortung des Handys"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Basement_Map.png": {
    "en": "Floor plan, basement",
    "de": "Grundriss, Keller"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_First_Floor_Map.png": {
    "en": "Floor plan, first level",
    "de": "Grundriss, erste Ebene"
   },
   "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Second_Floor_Map.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/Stolen_Valor",
  "poi": {
   "civilians": [
    {
     "name": "Officer Michael Rodriguez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Officer_Roddriguez.png/400px-BriefingMedia_Apartments_Officer_Roddriguez.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "175lb",
     "build": "Medium",
     "dob": "09/01/1999",
     "placed": false,
     "desc": "Rookie officer, missing for more than 48 hours.",
     "desc_en": "Rookie officer, missing for more than 48 hours.",
     "desc_de": "Junger Beamter, seit über 48 Stunden vermisst."
    },
    {
     "name": "Shanice Wallace",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Shanice_Wallace.png/400px-BriefingMedia_Apartments_Shanice_Wallace.png",
     "sex": "Female",
     "height": "5'-6\"",
     "weight": "129lb",
     "build": "Slim",
     "dob": "06/04/2001",
     "placed": false,
     "desc": "Known as Neesey. Under Parker's control.",
     "desc_en": "Known as Neesey. Under Parker's control.",
     "desc_de": "Genannt Neesey. Steht unter Parkers Kontrolle."
    },
    {
     "name": "Derek Morales",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Derek_Morales.png/400px-BriefingMedia_Apartments_Derek_Morales.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "172lb",
     "build": "Medium-to-Large",
     "dob": "05/02/1985",
     "placed": false,
     "desc": "Former gang enforcer who lost a leg. Lives withdrawn.",
     "desc_en": "Former gang enforcer who lost a leg. Lives withdrawn.",
     "desc_de": "Früherer Vollstrecker der Gang, verlor ein Bein. Lebt zurückgezogen."
    },
    {
     "name": "Harold Branson",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Harold_Branson.png/400px-BriefingMedia_Apartments_Harold_Branson.png",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "292lb",
     "build": "Heavy",
     "dob": "04/06/1953",
     "placed": false,
     "desc": "Retired factory worker, has lived here for 40 years.",
     "desc_en": "Retired factory worker, has lived here for 40 years.",
     "desc_de": "Fabrikarbeiter im Ruhestand, wohnt seit 40 Jahren hier."
    },
    {
     "name": "Mateo Alvarez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Mateo_Alvarez.png/400px-BriefingMedia_Apartments_Mateo_Alvarez.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "201lb",
     "build": "Medium",
     "dob": "03/19/1977",
     "placed": false,
     "desc": "Gardener who wants to start his own business.",
     "desc_en": "Gardener who wants to start his own business.",
     "desc_de": "Gärtner, möchte sich selbstständig machen."
    },
    {
     "name": "Rosa Alvarez",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Rosa_Alvarez.png/400px-BriefingMedia_Apartments_Rosa_Alvarez.png",
     "sex": "Female",
     "height": "5'-9\"",
     "weight": "144lb",
     "build": "Medium",
     "dob": "09/12/1975",
     "placed": false,
     "desc": "House cleaner, married to Mateo.",
     "desc_en": "House cleaner, married to Mateo.",
     "desc_de": "Reinigungskraft, mit Mateo verheiratet."
    },
    {
     "name": "Vanessa Delgado",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Vanessa_Delgado.png/400px-BriefingMedia_Apartments_Vanessa_Delgado.png",
     "sex": "Female",
     "height": "5'-7\"",
     "weight": "132lb",
     "build": "Athletic",
     "dob": "05/17/1994",
     "placed": false,
     "desc": "Mother of four, lives next door.",
     "desc_en": "Mother of four, lives next door.",
     "desc_de": "Mutter von vier Kindern, wohnt nebenan."
    },
    {
     "name": "Edgar Crane",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Edgar_Crane.png/400px-BriefingMedia_Apartments_Edgar_Crane.png",
     "sex": "Male",
     "height": "5'-11\"",
     "weight": "175lb",
     "build": "Medium",
     "dob": "04/15/1969",
     "placed": false,
     "desc": "Rarely leaves his apartment and records everything in the building.",
     "desc_en": "Rarely leaves his apartment and records everything in the building.",
     "desc_de": "Verlässt seine Wohnung kaum und protokolliert alles im Haus."
    },
    {
     "name": "Kalen Mallory",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Kalen_Mallory.png/400px-BriefingMedia_Apartments_Kalen_Mallory.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "275lb",
     "build": "Heavy",
     "dob": "11/22/1974",
     "placed": false,
     "desc": "Neighbour with a criminal record who deals with the gang.",
     "desc_en": "Neighbour with a criminal record who deals with the gang.",
     "desc_de": "Vorbestrafter Nachbar mit Geschäften mit der Gang."
    },
    {
     "name": "Milo Herrera",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Milo_Herrera.png/400px-BriefingMedia_Apartments_Milo_Herrera.png",
     "sex": "Male",
     "height": "5'-9\"",
     "weight": "149lb",
     "build": "Slim",
     "dob": "06/18/1988",
     "placed": false,
     "desc": "Neighbour who keeps reptiles, nicknamed Scales.",
     "desc_en": "Neighbour who keeps reptiles, nicknamed Scales.",
     "desc_de": "Nachbar mit vielen Reptilien, Spitzname Scales."
    }
   ],
   "suspects": [
    {
     "name": "Dylon Parker",
     "image": "https://readyornot.wiki.gg/images/thumb/BriefingMedia_Apartments_Dylon_Parker.png/400px-BriefingMedia_Apartments_Dylon_Parker.png",
     "sex": "Male",
     "height": "6'-3\"",
     "weight": "240lb",
     "build": "Large",
     "dob": "04/30/1986",
     "placed": false,
     "desc": "Gang leader and collector of military gear. Hates the police.",
     "desc_en": "Gang leader and collector of military gear. Hates the police.",
     "desc_de": "Gangchef und Sammler von Militärausrüstung. Hasst die Polizei."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Briefing.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Apartments_Briefing.ogg/BriefingMedia_Apartments_Briefing.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Briefing.ogg",
    "transcript": "Situation: There has been no trace of Officer Michael Rodriguez for two days, since a foot chase in 213 Park. His phone last sent a signal in front of the Edgeware Apartments.\nSuspect: Dylon Parker, extremely violent, hates police and collects old weapons. He works with the 213 Hillside Rollers.\nOrders: Search every room until Rodriguez is found. Expect armed gang members, but many residents are not involved.",
    "transcript_de": "Lage: Officer Michael Rodriguez wird seit einer Verfolgung in 213 Park vor über 48 Stunden vermisst. Sein Handy sendete zuletzt vor den Edgeware Apartments.\nTäter: Dylon Parker, extrem gewalttätig, hasst Polizisten und sammelt alte Waffen. Er arbeitet mit den 213 Hillside Rollers.\nAuftrag: Jeden Raum durchsuchen, bis Rodriguez gefunden ist. Mit bewaffneten Gangmitgliedern rechnen, viele Bewohner sind aber unbeteiligt.",
    "summary": true
   },
   {
    "title": "Anonymous Tip 01",
    "title_de": "Anonymer Hinweis 01",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Apartments_Anonymous_Tip_01.ogg/BriefingMedia_Apartments_Anonymous_Tip_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Anonymous_Tip_01.ogg",
    "transcript": "Caller: A man from the gang's circle hints that an officer is in the wrong building at Edgeware Apartments.\nInfo: Without help he will not get out alive. The caller fears for his own life.",
    "transcript_de": "Anrufer: Ein Mann aus dem Umfeld der Gang deutet an, dass ein Polizist in den Edgeware Apartments festsitzt.\nInfo: Ohne Hilfe kommt er nicht lebend heraus. Der Anrufer fürchtet um sein eigenes Leben.",
    "summary": true
   },
   {
    "title": "Anonymous Tip 02",
    "title_de": "Anonymer Hinweis 02",
    "type": "radio",
    "url": "https://readyornot.wiki.gg/images/transcoded/BriefingMedia_Apartments_Anonymous_Tip_02.ogg/BriefingMedia_Apartments_Anonymous_Tip_02.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Anonymous_Tip_02.ogg",
    "transcript": "Caller: A neighbor from across the street saw several people drag a badly hurt officer into the building.\nInfo: Nobody has come out since. He keeps his name to himself.",
    "transcript_de": "Anrufer: Ein Nachbar von gegenüber sah, wie mehrere Leute einen schwer verletzten Polizisten ins Gebäude zogen.\nInfo: Seitdem kam niemand mehr heraus. Seinen Namen nennt er nicht.",
    "summary": true
   }
  ]
 },
 "ron_no_good": {
  "caseFile": {
   "caseName": "Pier",
   "date": "2028-09-03",
   "time": "22:12",
   "location": "La Costa Park, 380 Blackwood Pier",
   "groups": "Los Navegantes del Caos"
  },
  "situation": "A fundraiser at Blackwood Pier is under attack. The attackers are hard to tell apart from the guests.",
  "suspects": "Los Navegantes del Caos, some in civilian clothes or LSPD uniforms.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/T_Pier_Image_01.png",
   "https://readyornot.wiki.gg/images/T_Pier_Spawn_03.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/T_Pier_Spawn_03.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/T_Pier_Image_01.png": {
    "en": "Location",
    "de": "Einsatzort"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/No_Good_Deed",
  "image": "https://readyornot.wiki.gg/images/T_Pier_Image_01.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Pier_Briefing_01.wav/Pier_Briefing_01.wav.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Pier_Briefing_01.wav",
    "transcript": "Situation: Attack on Lucia Torres's fundraiser at Blackwood Pier. The governor and the mayor had already left.\nSuspects: Not confirmed, probably Los Navegantes del Caos. They wear civilian clothes and mix with the crowd, and a suspicious boat was seen off the coast at 21:00.\nThreat: Many civilians, some armed, and off-duty officers. No demands and no known hostages.",
    "transcript_de": "Lage: Angriff auf die Spendenveranstaltung von Lucia Torres am Blackwood Pier. Gouverneur und Bürgermeister waren schon weg.\nTäter: Nicht bestätigt, wahrscheinlich Los Navegantes del Caos. Sie tragen Zivil und mischen sich unter die Menge. Um 21:00 Uhr wurde vor der Küste ein verdächtiges Boot gesehen.\nGefahr: Viele Zivilisten, einige bewaffnet, und Polizisten außer Dienst. Keine Forderungen, keine bekannten Geiseln.",
    "summary": true
   }
  ]
 },
 "ron_new_america": {
  "caseFile": {
   "caseName": "A New America",
   "date": "2028-09-04",
   "time": "15:33",
   "location": "Los Sueños City Hall & Records, 199-209 Cordova Avenue, Downtown",
   "groups": "Mariposa Lily Organization, Black Sentinel",
   "tip": "Find the RF device on the third floor first, but only switch it on once the way to the courtroom on the fourth is clear. You then have about three minutes. Do not kill the leader before the bomb is defused.",
   "tip_de": "Findet zuerst das RF-Gerät im dritten Geschoss, schaltet es aber erst ein, wenn der Weg zum Gerichtssaal im vierten frei ist. Danach bleiben etwa drei Minuten. Der Anführer darf nicht sterben, bevor die Bombe entschärft ist."
  },
  "situation": "Rioters surround City Hall and suspects hold the upper floors. The tower is wired with explosives.",
  "suspects": "An organised group whose leader controls the detonator.",
  "screenshots": [
   "https://readyornot.wiki.gg/images/Tower_MainStair.png",
   "https://readyornot.wiki.gg/images/TowerBrief_wallvision.png",
   "https://readyornot.wiki.gg/images/TowerBrief_Helicopter.png",
   "https://readyornot.wiki.gg/images/TowerBrief_bomb.png",
   "https://readyornot.wiki.gg/images/TowerBrief_MayorVincenteEcheverria.png",
   "https://readyornot.wiki.gg/images/TowerBrief_mlosymbol.png",
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor1.png",
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor2.png",
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor3.png",
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor4.png"
  ],
  "screenshotLabels": {
   "https://readyornot.wiki.gg/images/Tower_MainStair.png": {
    "en": "Location",
    "de": "Einsatzort"
   },
   "https://readyornot.wiki.gg/images/TowerBrief_wallvision.png": {
    "en": "Movement scan of the tower",
    "de": "Bewegungsscan des Turms"
   },
   "https://readyornot.wiki.gg/images/TowerBrief_Helicopter.png": {
    "en": "Crowd outside, helicopter view",
    "de": "Menschenmenge, Hubschrauberbild"
   },
   "https://readyornot.wiki.gg/images/TowerBrief_bomb.png": {
    "en": "Explosive device",
    "de": "Sprengsatz"
   },
   "https://readyornot.wiki.gg/images/TowerBrief_MayorVincenteEcheverria.png": {
    "en": "Mayor Echeverria",
    "de": "Bürgermeister Echeverria"
   },
   "https://readyornot.wiki.gg/images/TowerBrief_mlosymbol.png": {
    "en": "Symbol of the group",
    "de": "Symbol der Gruppe"
   },
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor1.png": {
    "en": "Floor plan, first level",
    "de": "Grundriss, erste Ebene"
   },
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor2.png": {
    "en": "Floor plan, second level",
    "de": "Grundriss, zweite Ebene"
   },
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor3.png": {
    "en": "Floor plan, third level",
    "de": "Grundriss, dritte Ebene"
   },
   "https://readyornot.wiki.gg/images/ANewAmericaMapFloor4.png": {
    "en": "Floor plan, fourth level",
    "de": "Grundriss, vierte Ebene"
   }
  },
  "source": "https://readyornot.wiki.gg/wiki/A_New_America",
  "poi": {
   "civilians": [
    {
     "name": "Judge Harriet Quintez",
     "image": "https://readyornot.wiki.gg/images/thumb/JudgeHarrietQuintez.png/400px-JudgeHarrietQuintez.png",
     "sex": "Female",
     "height": "5'-10\"",
     "weight": "161lb",
     "build": "Average",
     "dob": "10/17/1964",
     "placed": false,
     "desc": "Long-serving Superior Court judge. Called 911 from inside City Hall.",
     "desc_en": "Long-serving Superior Court judge. Called 911 from inside City Hall.",
     "desc_de": "Langjährige Richterin am Superior Court. Rief aus dem Rathaus den Notruf."
    },
    {
     "name": "Vicente Echeverria",
     "image": "https://readyornot.wiki.gg/images/thumb/MayorVE.png/400px-MayorVE.png",
     "sex": "Male",
     "height": "5'-9.5\"",
     "weight": "166lb",
     "build": "Slim-Medium",
     "dob": "12/22/1970",
     "placed": false,
     "desc": "Mayor of Los Sueños. Started out as an activist and public defender.",
     "desc_en": "Mayor of Los Sueños. Started out as an activist and public defender.",
     "desc_de": "Bürgermeister von Los Sueños. Begann als Aktivist und Pflichtverteidiger."
    }
   ],
   "suspects": [
    {
     "name": "\"Flower Head\"",
     "image": "https://readyornot.wiki.gg/images/thumb/T_MLOProfile_b_01_temp.png/400px-T_MLOProfile_b_01_temp.png",
     "sex": "Male",
     "height": "N/A",
     "weight": "N/A",
     "build": "Combat Ready",
     "dob": "N/A",
     "placed": false,
     "desc": "Leader known as Flower Head. Holds the detonator, no records found.",
     "desc_en": "Leader known as Flower Head. Holds the detonator, no records found.",
     "desc_de": "Anführer, genannt Flower Head. Hält den Zünder, keine Einträge gefunden."
    }
   ]
  },
  "image": "https://readyornot.wiki.gg/images/Tower_MainStair.png",
  "audioLogs": [
   {
    "title": "Mission Brief",
    "title_de": "Einsatzbesprechung",
    "type": "briefing",
    "url": "https://readyornot.wiki.gg/images/transcoded/Tower_Briefing_01.ogg/Tower_Briefing_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Tower_Briefing_01.ogg",
    "transcript": "Situation: FISA takes command at the Cordova Tower. Riots block all other forces, so only SWAT can get there.\nBackground: The attackers planned the pier, the bank and this tower long in advance and use other groups for their work.\nThreat: Several linked bombs and the nerve toxin from pier and bank, so keep masks on. Black Sentinel holds the upper floors.\nOrders: Find the bomb control near their stronghold and report it. Mayor Echeverria may be a hostage. Use only reasonable force against civilians.",
    "transcript_de": "Lage: Die FISA übernimmt das Kommando am Cordova Tower. Unruhen blockieren alle anderen Kräfte, nur SWAT kommt durch.\nHintergrund: Die Täter haben Pier, Bank und diesen Turm lange geplant und lassen andere Gruppen für sich arbeiten.\nGefahr: Mehrere verbundene Bomben und das Nervengift von Pier und Bank, also Masken aufbehalten. Black Sentinel hält die oberen Etagen.\nAuftrag: Bombensteuerung in der Nähe ihres Verstecks finden und melden. Bürgermeister Echeverria ist eventuell eine Geisel. Gegen Zivilisten nur angemessene Gewalt.",
    "summary": true
   },
   {
    "title": "Flagged Call 'FED SRC'",
    "title_de": "Markierter Anruf 'FED SRC'",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Tower_911_01.ogg/Tower_911_01.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Tower_911_01.ogg",
    "transcript": "Caller: An unknown voice says the building is full of bombs and demands one particular man to clear it. Anyone else would set them off.\nDispatch: The call comes from a federal line. A supervisor has it locked and passed on.",
    "transcript_de": "Anrufer: Eine unbekannte Stimme meldet Bomben im Gebäude und verlangt, dass ein bestimmter Mann es räumt. Bei jedem anderen würden sie explodieren.\nLeitstelle: Der Anruf kommt von einer Bundesleitung. Eine Vorgesetzte lässt ihn sperren und weitergeben.",
    "summary": true
   },
   {
    "title": "Judge Quintez 911 Call",
    "title_de": "Notruf von Richterin Quintez",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Tower_911_02.ogg/Tower_911_02.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Tower_911_02.ogg",
    "transcript": "Caller: Judge Harriet Quintez is trapped in the building. Militia hold the upper floors and the stairwell doors are chained.\nInfo: She has seen guns, bombs and one especially frightening man.",
    "transcript_de": "Anruferin: Richterin Harriet Quintez sitzt im Gebäude fest. Eine Miliz hält die oberen Etagen, die Türen zum Treppenhaus sind verkettet.\nInfo: Sie hat Waffen, Bomben und einen besonders bedrohlichen Mann gesehen.",
    "summary": true
   },
   {
    "title": "Journalist 911 Call",
    "title_de": "Notruf einer Journalistin",
    "type": "911",
    "url": "https://readyornot.wiki.gg/images/transcoded/Tower_911_03.ogg/Tower_911_03.ogg.mp3",
    "urlFallback": "https://readyornot.wiki.gg/images/Tower_911_03.ogg",
    "transcript": "Caller: Reporter Leona Viteri is in City Hall and expects the situation to get out of hand.\nInfo: The protest outside is turning violent, staff hurry files into the elevators and people are moved deeper into the building.",
    "transcript_de": "Anruferin: Reporterin Leona Viteri ist im Rathaus und erwartet, dass die Lage außer Kontrolle gerät.\nInfo: Der Protest draußen wird gewalttätig, Mitarbeiter bringen hastig Akten in die Aufzüge und alle werden tiefer ins Gebäude geschickt.",
    "summary": true
   }
  ]
 },
 "ron_all_gods": {
  "caseFile": {
   "caseName": "UnityTrust Banc",
   "date": "2028-09-04",
   "time": "12:27",
   "location": "UnityTrust Banc of Los Sueños",
   "groups": "Black Sentinel",
   "tip": "The laptop is in the directors' meeting room upstairs. Follow the wires to the four bombs, one of them is in an elevator. Resistance is strongest near the vault and on the upper floors.",
   "tip_de": "Der Laptop steht im Besprechungsraum der Direktion im Obergeschoss. Folgt den Kabeln zu den vier Bomben, eine davon ist in einem Aufzug. Am stärksten ist der Widerstand am Tresor und in den oberen Etagen."
  },
  "situation": "While riots shake the city, mercenaries have stormed the UnityTrust Banc. Explosives from the pier attack are inside and a poison gas is possible.",
  "suspects": "Black Sentinel, professional mercenaries led by Damian Rourke.",
  "screenshots": [
   "https://static.wikia.nocookie.net/ready-or-not/images/3/37/Unity_Trust_Lobby.png"
  ],
  "screenshotLabels": {
   "https://static.wikia.nocookie.net/ready-or-not/images/3/37/Unity_Trust_Lobby.png": {
    "en": "Bank building",
    "de": "Bankgebäude"
   }
  },
  "source": "https://ready-or-not.fandom.com/wiki/All_Gods_Burn",
  "poi": {
   "suspects": [
    {
     "name": "Damian Rourke",
     "image": "",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "176lb",
     "build": "Strong/Athletic",
     "dob": "N/A",
     "placed": false,
     "desc": "Former USIA officer, alias Veranus. Commands Black Sentinel, to be captured for questioning if possible.",
     "desc_en": "Former USIA officer, alias Veranus. Commands Black Sentinel, to be captured for questioning if possible.",
     "desc_de": "Früherer USIA-Offizier, genannt Veranus. Führt Black Sentinel, soll möglichst lebend gefasst werden."
    },
    {
     "name": "Mirella Cortez",
     "image": "",
     "sex": "Female",
     "height": "5'-8\"",
     "weight": "160lb",
     "build": "Athletic",
     "dob": "01/10/1992",
     "placed": false,
     "desc": "Cyber specialist of the group. Disrupts radio traffic and wipes data.",
     "desc_en": "Cyber specialist of the group. Disrupts radio traffic and wipes data.",
     "desc_de": "Cyber-Spezialistin der Gruppe. Stört den Funk und löscht Daten."
    }
   ],
   "civilians": [
    {
     "name": "Martin Kellerman",
     "image": "",
     "sex": "Male",
     "height": "5'-10\"",
     "weight": "186lb",
     "build": "Average",
     "dob": "03/30/1972",
     "placed": false,
     "desc": "Long-time bank employee, barricaded on an upper floor. Nervous but cooperative.",
     "desc_en": "Long-time bank employee, barricaded on an upper floor. Nervous but cooperative.",
     "desc_de": "Langjähriger Bankangestellter, hat sich in einer oberen Etage verschanzt. Nervös, aber kooperativ."
    },
    {
     "name": "Curtis Renner",
     "image": "",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "174lb",
     "build": "Medium-Athletic",
     "dob": "04/17/1972",
     "placed": false,
     "desc": "Runs the branch and holds the keycards for vault and alarm.",
     "desc_en": "Runs the branch and holds the keycards for vault and alarm.",
     "desc_de": "Leitet die Filiale und hat die Keycards für Tresor und Alarmanlage."
    },
    {
     "name": "Dominic Vale",
     "image": "",
     "sex": "Male",
     "height": "6'-0\"",
     "weight": "194lb",
     "build": "Lean",
     "dob": "07/12/1964",
     "placed": false,
     "desc": "COO of the bank. Acted strangely on camera, his role is unclear.",
     "desc_en": "COO of the bank. Acted strangely on camera, his role is unclear.",
     "desc_de": "COO der Bank. Verhielt sich auf den Kameras auffällig, seine Rolle ist unklar."
    }
   ]
  },
  "image": "https://static.wikia.nocookie.net/ready-or-not/images/3/37/Unity_Trust_Lobby.png"
 }
};
