import { RON_MAP_INTEL, RON_EXTRA_MAPS } from './ron_intel.js';
import { RON_DOSSIERS } from './ron_dossiers.js';
import { placeholderImage } from '../../lib/placeholder.js';

const BASE_MAPS = [
    // ==========================================
    // --- BASE GAME (READY OR NOT) ---
    // ==========================================
    {
        id: 'ron_gas',
        game: 'ron',
        dlc: 'base',
        name: '4U Gas Station',
        codename: 'Thank You, Come Again',
        imagePosition: '45%',
        image: 'https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station_preview.webp',
        situation: 'A local armed group holds up a 4U gas station and takes civilians hostage.',
        suspects: 'Disorganized criminals, mostly armed with pistols and shotguns. Low body armor.',
        objectives: [
            'Bring Order to Chaos',
            'Rescue all of the Civilians',
            'Arrest 3 Suspects',
            'Report Status to TOC'
        ],
        breakingNews: { headline: "Breaking News: Hostage Situation at Gas Station", text: "Live footage from the scene shows LSPD SWAT taking up tactical positions. Witnesses report armed suspects holding multiple civilians inside the 4U Gas Station. The situation is extremely volatile.", source: "LSN News Network" },
        mapObjectivesDetails: [
            { id: 'mo1', type: 'main', name: 'Find Crystal Leighton', desc: 'Locate the civilian, Crystal Leighton; a minor hiding somewhere at the crime scene', floor: 0, x: 67, y: 28, icon: 'search', color: 'bg-purple-600' },
            { id: 'mo2', type: 'main', name: 'Find the Store Manager', desc: 'Locate the civilian, responsible for the initial call to dispatch, who has since been unresponsive', floor: 0, x: 55, y: 48, icon: 'search', color: 'bg-purple-600' },
            { id: 'so1', type: 'soft', name: 'Report Incapacitated Veteran', desc: 'Locate a downed civilian, a veteran, killed on scene by the suspects', floor: 0, x: 38, y: 35, icon: 'pin', color: 'bg-orange-500' }
        ],
        plans: ['Plan A', 'Plan B', 'Plan Blue1', 'Plan Blue2'],
        blue1Image: 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/',
        blue2Image: 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/',
        blueprints: [
            {
                name: 'Ground Floor',
                url: 'https://static.wikia.nocookie.net/ready-or-not/images/2/28/4U_Gas_Station_Map.png/revision/latest?cb=20241012143721',
                planAUrl: 'https://static.wikia.nocookie.net/ready-or-not/images/2/28/4U_Gas_Station_Map.png/revision/latest?cb=20241012143721',
                planBUrl: 'https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station.webp',
                planUrls: {
                    'Plan Blue1': 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/',
                    'Plan Blue2': 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/'
                }
            },
            {
                name: 'Roof',
                url: 'https://static.wikia.nocookie.net/ready-or-not/images/2/28/4U_Gas_Station_Map.png/revision/latest?cb=20241012143721',
                planAUrl: 'https://static.wikia.nocookie.net/ready-or-not/images/2/28/4U_Gas_Station_Map.png/revision/latest?cb=20241012143721',
                planBUrl: 'https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station.webp',
                planUrls: {
                    'Plan Blue1': 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/',
                    'Plan Blue2': 'https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/'
                }
            }
        ],
        poi: {
            civilians: [
                {
                    name: 'Sharla Leighton',
                    image: 'https://static.wikia.nocookie.net/ready-or-not/images/2/2d/Sharla_Leighton.png/revision/latest/scale-to-width-down/350?cb=20241012142512',
                    sex: 'Female', height: "5'-6\"", weight: '130lb', build: 'Small', dob: '04/11/1998',
                    desc: "Sharla was our initial point of contact inside the building before police arrived on-scene. She found a hiding place and called 911 immediately after spotting one of the gunmen.\n\nRescue of this civilian is imperative. Specifically, her eyewitness account of the events that transpired before police arrival will help put the suspects behind bars for good."
                }
            ],
            suspects: [
                {
                    name: 'Andre Williams',
                    image: 'https://static.wikia.nocookie.net/ready-or-not/images/a/a4/Andre_Williams.png/revision/latest/scale-to-width-down/350?cb=20241012142502',
                    sex: 'Male', height: "6'-3\"", weight: '165lb', build: 'Medium', dob: '05/20/2005',
                    desc: "Attends 213 Mission High School in his final year. Following an incident at the school, Andre was placed under house arrest at his grandmothers house while an investigation took place."
                }
            ]
        },
        media: [
            'https://static.wikia.nocookie.net/ready-or-not/images/5/56/Onlooker_Photograph.png/revision/latest/scale-to-width-down/1000?cb=20241012150241',
            'https://static.wikia.nocookie.net/ready-or-not/images/8/82/Media_Coverage.png/revision/latest/scale-to-width-down/1000?cb=20241012150247'
        ],
        screenshots: ['https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/'],
        recommendedLoadout: {
            primary: 'w_mp5a3',
            primaryAttachments: { Optics: 'opt_micro', Muzzle: 'muz_socom', Underbarrel: 'ub_angled', Overbarrel: 'ob_flash' },
            secondary: 'w_g19',
            armor: 'light',
            headwear: ['helmet_ballistic'],
            mags: 4,
            throwable: 'cs_gas',
            throwableCount: 3
        },

        entryPoints: [
            {
                id: 'ep_main',
                name: 'Main Entrance',
                desc: 'Frontal entry through the main front doors of the gas station.',
                floor: 0,
                x: 60,
                y: 85,
                previewImage: 'https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station_preview.webp'
            },
            {
                id: 'ep_rear',
                name: 'Back Door / Rear',
                desc: 'Access via rear service doors adjacent to the storage bays.',
                floor: 0,
                x: 25,
                y: 20,
                previewImage: 'https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station_preview.webp'
            }
        ]
    },

    {
        id: 'ron_23mb', game: 'ron', dlc: 'base', name: 'San Uriel Condominiums', codename: '23 Megabytes a Second',
        image: 'https://readyormaps.com/maps/2_23_mb/23_Megabytes_a_Second_preview.webp',
        situation: 'An alleged streamer swatting call turns out to be an illegal server farm operation.',
        suspects: 'Private security contractors and heavily armed occupants. Unexpectedly stiff resistance.',
        blueprints: [
            { name: '6th Floor (Server Farm)', url: 'https://readyormaps.com/maps/2_23_mb/23_Megabytes_a_Second_preview.webp' },
            { name: '7th Floor (Penthouse)', url: 'https://readyormaps.com/maps/2_23_mb/23_Megabytes_a_Second_preview.webp' }
        ],
        entryPoints: [
            {
                id: 'ep_elevators',
                name: 'Elevators / Lifts',
                desc: 'Lobby level entry straight from the elevators.',
                floor: 0,
                x: 40,
                y: 75,
                previewImage: 'https://readyormaps.com/maps/2_23_mb/23_Megabytes_a_Second_preview.webp'
            },
            {
                id: 'ep_stairs',
                name: 'Stairs / Fire Escape',
                desc: 'Rear service stairs entrance bypasses the lobby sensors.',
                floor: 1,
                x: 75,
                y: 15,
                previewImage: 'https://readyormaps.com/maps/2_23_mb/23_Megabytes_a_Second_preview.webp'
            }
        ]
    },
    {
        id: 'ron_twisted', game: 'ron', dlc: 'base', name: '213 Park Homes', codename: 'Twisted Nerve',
        image: 'https://readyormaps.com/maps/3_213_park/213_Park_preview.webp',
        situation: 'High-risk search warrant executed on a suspected methamphetamine operation in a derelict cul-de-sac.',
        suspects: 'Addicts and armed distributors. Erratic, intoxicated, and guarded by hidden booby traps.',
        blueprints: [
            { name: 'Ground Floor', url: 'https://readyormaps.com/maps/3_213_park/213_Park_preview.webp' },
            { name: 'Upper Floor & Basement', url: 'https://readyormaps.com/maps/3_213_park/213_Park_preview.webp' }
        ],
        entryPoints: [
            {
                id: 'ep_front_porch',
                name: 'Front Porch',
                desc: 'Main gate breach into the dirty house.',
                floor: 0,
                x: 35,
                y: 90,
                previewImage: 'https://readyormaps.com/maps/3_213_park/213_Park_preview.webp'
            },
            {
                id: 'ep_side_crawl',
                name: 'Side Yard',
                desc: 'Crawl through a broken fence directly to the backdoor garage.',
                floor: 0,
                x: 90,
                y: 60,
                previewImage: 'https://readyormaps.com/maps/3_213_park/213_Park_preview.webp'
            }
        ]
    },
    {
        id: 'ron_spider', game: 'ron', dlc: 'base', name: 'Brixley Talent Time', codename: 'The Spider',
        image: 'https://readyormaps.com/maps/4_brixley_talent/brixley_talent_preview.webp',
        situation: 'Raid on an ostensible talent agency involved in the production of illicit materials.',
        suspects: 'Armed guards. Well-coordinated, leveraging the labyrinthine office corridors.'
    },
    {
        id: 'ron_lethal', game: 'ron', dlc: 'base', name: 'Sullivan\'s Slope', codename: 'A Lethal Obsession',
        image: 'https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_preview.webp',
        situation: 'High-risk warrant served on the isolated rural property of an anti-government extremist and bomb-maker.',
        suspects: 'Lone wolf, exceptionally dangerous. Property perimeter is heavily rigged with anti-personnel IEDs.'
    },
    {
        id: 'ron_ides', game: 'ron', dlc: 'base', name: 'Brisa Cove', codename: 'Ides of March',
        image: 'https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp',
        situation: 'Radicalized veteran cell (The Left Behind) barricaded within luxury penthouse apartments.',
        suspects: 'Military trained, heavy ceramic body armor, automatic rifles, and lethal tripwire explosives.',
        blueprints: [
            { name: '12th Floor North', url: 'https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp' },
            { name: '12th Floor South', url: 'https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp' }
        ],
        entryPoints: [
            {
                id: 'ep_north_corridor',
                name: 'North Corridor',
                desc: 'Standard initial approach via the service elevators hallway.',
                floor: 0,
                x: 15,
                y: 80,
                previewImage: 'https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp'
            },
            {
                id: 'ep_south_corridor',
                name: 'South Corridor',
                desc: 'Flanking breach via the laundry room service area.',
                floor: 1,
                x: 85,
                y: 20,
                previewImage: 'https://readyormaps.com/maps/6_brisa_cove/brisa_cove_preview.webp'
            }
        ]
    },
    {
        id: 'ron_sinuous', game: 'ron', dlc: 'base', name: 'Mindjot Data Center', codename: 'Sinuous Trail',
        image: 'https://readyormaps.com/maps/7_mindjot/mindjot_preview.webp',
        situation: 'High-speed breach of a commercial tier-4 data center hosting illicit servers for a syndicate.',
        suspects: 'Heavily equipped Mindjot private tactical contractors. Advanced tactical gear and communication.'
    },
    {
        id: 'ron_ends', game: 'ron', dlc: 'base', name: 'Kawayu Beach', codename: 'Ends of the Earth',
        image: 'https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_preview.webp',
        situation: 'Raid on a coastal beachfront residence utilized by an armed family trafficking illicit weapons.',
        suspects: 'Family members and armed buyers. Volatile, desperate, with unarmed family members on site.'
    },
    {
        id: 'ron_greased', game: 'ron', dlc: 'base', name: 'Los Suenos Postal Service', codename: 'Greased Palms',
        image: 'https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_preview.webp',
        situation: 'Postal distribution facility being used as an illegal contraband distribution hub by corrupt federal agents.',
        suspects: 'Rogue federal agents and syndicate operatives. Superior tactical training and heavy armaments.'
    },
    {
        id: 'ron_valley', game: 'ron', dlc: 'base', name: 'Voll Health House', codename: 'Valley of the Dolls',
        image: 'https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp',
        situation: 'Infiltration of the secluded hillside mansion belonging to Amos Voll, key figure in an international syndicate.',
        suspects: 'Bolton Security private tactical contractors. Alert, armed with submachine guns and tactical gear.',
        blueprints: [
            { name: 'Ground Floor', url: 'https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp' },
            { name: '1st Floor', url: 'https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp' },
            { name: 'Basement / Spa', url: 'https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp' }
        ],
        entryPoints: [
            {
                id: 'ep_front_val',
                name: 'Front Foyer',
                desc: 'Frontal entry through the main reinforced double doors.',
                floor: 0,
                x: 20,
                y: 85,
                previewImage: 'https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp'
            },
            {
                id: 'ep_basement_val',
                name: 'Basement / Spa',
                desc: 'Sub-level breach through the security staff locker quarters.',
                floor: 2,
                x: 80,
                y: 25,
                previewImage: 'https://readyormaps.com/maps/10_voll_health_house/voll_health_house_preview.webp'
            }
        ]
    },
    
    {
        id: 'ron_elephant', 
        game: 'ron', 
        dlc: 'base', 
        name: 'Watt Community College', 
        codename: 'Elephant',
        imagePosition: '82%',
        image: 'https://readyormaps.com/maps/11_watt_college/watt_college_previre.webp',
        situation: 'Active shooter incident underway at the campus. Mass panic and armed explosive devices.',
        suspects: 'Multiple young shooters. Unarmored, but volatile and seeking maximum casualties. Extreme time pressure.',
        entryPoints: [
            {
                id: 'ep_front',
                name: 'Front Campus',
                desc: 'Direct advance across the main courtyard.',
                x: 50,
                y: 80,
                previewImage: 'https://readyormaps.com/maps/11_watt_college/watt_college_previre.webp'
            },
            {
                id: 'ep_side',
                name: 'Side Alley',
                desc: 'Flanking entry approach.',
                x: 85,
                y: 40,
                previewImage: 'https://readyormaps.com/maps/11_watt_college/watt_college_previre.webp'
            }
        ]
    },
    {
        id: 'ron_rust', game: 'ron', dlc: 'base', name: 'Costa Vino Border Reserve', codename: 'Rust Belt',
        imagePosition: 'left',
        image: 'https://readyormaps.com/maps/12_costa_vino/costa_vino_preview.webp',
        situation: 'Raid on an underground subterranean tunnel network at the border used for smuggling.',
        suspects: 'Cartel gunmen in pitch-black, treacherous cavern terrain. Night vision (NVG) strictly required.'
    },
    {
        id: 'ron_sins', game: 'ron', dlc: 'base', name: 'Clemente Hotel', codename: 'Sins Of The Father',
        image: 'https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_preview.webp',
        situation: 'Targeted assassination underway. The hotel was stormed by well-organized hitmen pursuing a high-value target.',
        suspects: 'Heavily armed professional mercenaries on upper floors. Cramped hotel hallways complicate room clearing.'
    },
    {
        id: 'ron_neon', game: 'ron', dlc: 'base', name: 'Neon Nightclub', codename: 'Neon Tomb',
        imagePosition: '90%',
        image: 'https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_preview.webp',
        situation: 'Mass terror attack by "The Hand" inside a packed nightclub venue. Heavy civilian casualty count.',
        suspects: 'Fanatics armed with assault rifles and explosive suicide vests. Loud bass and strobes severely impede comms.'
    },
    {
        id: 'ron_buy', game: 'ron', dlc: 'base', name: 'Ceasar\'s Cars Dealership', codename: 'Buy Cheap, Buy Twice',
        image: 'https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_preview.webp',
        situation: 'A front car dealership operating as a central distribution depot for illegal arms trafficking.',
        suspects: 'Syndicate gunmen. Large, open showroom spaces with elevated sniper sightlines.'
    },
    {
        id: 'ron_carriers', game: 'ron', dlc: 'base', name: 'Cherryessa Farm', codename: 'Carriers of the vine',
        image: 'https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_preview.webp',
        situation: 'Investigation of an isolated agrarian cult compound following reports of homicide and clandestine graves.',
        suspects: 'Zealous cult devotees. Frequently conceal body armor beneath robes and exhibit extreme hostility.'
    },
    {
        id: 'ron_relapse', game: 'ron', dlc: 'base', name: 'Coastal Grove Medical Center', codename: 'Relapse',
        image: 'https://readyormaps.com/maps/17_medical_center/medical_center_preview.webp',
        situation: 'The Hand terror faction has seized a medical center to extract an incarcerated leader hospitalized inside.',
        suspects: 'Heavily armed terrorists holding a medical facility packed with defenseless patients and staff.'
    },
    {
        id: 'ron_hide', game: 'ron', dlc: 'base', name: 'Port Hokan', codename: 'Hide And Seek',
        image: 'https://readyormaps.com/maps/18_port/port_preview.webp',
        situation: 'Night raid on industrial shipping docks under torrential rain. Epicenter of an extensive trafficking ring.',
        suspects: 'Organized crime enforcers patrolling container labyrinths. High risk of dark ambushes.'
    },

    // ==========================================
    // --- HOME INVASION DLC ---
    // ==========================================
    {
        id: 'ron_dorms', game: 'ron', dlc: 'home_invasion', name: 'Greenside Dormitories', codename: 'Dorms',
        image: 'https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_preview.webp',
        situation: 'Raid on student residential buildings following intelligence on illicit narcotic and weapons production.',
        suspects: 'Student network mixed with street gang affiliates. Complex corridors with multiple locked doors.'
    },
    {
        id: 'ron_narcos', game: 'ron', dlc: 'home_invasion', name: '25 Hope Street 213 Park', codename: 'Narcos',
        image: 'https://readyormaps.com/maps/20_25_hope_street/25_hope_street_preview.webp',
        situation: 'Violent engagement in a locked-down neighborhood with heavy cartel fortification.',
        suspects: 'Cartel enforcers. Ruthless, heavily armed, and intimately familiar with local choke points.'
    },
    {
        id: 'ron_lawmaker', game: 'ron', dlc: 'home_invasion', name: '155 Playa Vista Lane', codename: 'Lawmaker',
        image: 'https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_preview.webp',
        situation: 'Violent home invasion and hostage crisis at a high-end luxury beachfront residence (Colina Beach).',
        suspects: 'Professional tactical intruders with body armor and coordination. Highly targeted strike.'
    },

    // ==========================================
    // --- DARK WATERS DLC ---
    // ==========================================
    {
        id: 'ron_mirage', game: 'ron', dlc: 'dark_waters', name: 'The Seraglio', codename: 'Mirage at Sea',
        image: 'https://readyormaps.com/maps/22_Seraglio/Seraglio_preview.webp',
        situation: 'Maritime boarding operation on a suspicious offshore commercial cargo vessel suspected of contraband transit.',
        suspects: 'International armed mercenaries, confined ship corridors (CQB), automatic weapons.'
    },
    {
        id: 'ron_leviathan', game: 'ron', dlc: 'dark_waters', name: 'HeavyWell A-101 Rig', codename: 'Leviathan',
        image: 'https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_A-101_Rig_preview.webp',
        situation: 'High-risk assault on a remote oceanic drilling installation during gale conditions.',
        suspects: 'Paramilitary contractors outfitted with night vision optics and heavy ballistic plate carriers.'
    },
    {
        id: 'ron_triad', game: 'ron', dlc: 'dark_waters', name: 'The Elysian', codename: '3 Letter Triad',
        image: 'https://readyormaps.com/maps/24_elysian/elysian_preview.webp',
        situation: 'Raid on a logistics port compound operating as a tactical cover front for Triad operations.',
        suspects: 'Triad syndicate enforcers. Ruthless, wielding submachine guns, potential civilian presence.'
    },

    // ==========================================
    // --- LOS SUENOS STORIES DLC ---
    // ==========================================
    {
        id: 'ron_hunger', game: 'ron', dlc: 'ls_stories', name: 'Chico\'s Mexican Resturant', codename: 'Hunger Strike',
        image: 'https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_preview.webp',
        situation: 'Escalating gunfire and armed shootout inside a busy dining establishment.',
        suspects: 'Armed gang members. Volatile close-range gunfight surrounded by pinned civilians.'
    },
    {
        id: 'ron_stolen_valor', game: 'ron', dlc: 'ls_stories', name: 'Edgeware Apartments', codename: 'Stolen Valor',
        image: 'https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_preview.webp',
        situation: 'Fleeing armed suspects barricaded inside an apartment structure following an evasion chase.',
        suspects: 'Militant suspects. Substantial hazard of IED booby traps placed at doorways and stairwells.'
    },

    // ==========================================
    // --- BOILING POINT DLC ---
    // ==========================================
    {
        id: 'ron_no_good', game: 'ron', dlc: 'boiling_point', name: 'Los Suenos Pier', codename: 'No Good Deed',
        image: 'https://readyormaps.com/maps/27_pier/pier_preview.webp',
        situation: 'Interdiction of a major late-night illicit arms exchange along the municipal pier.',
        suspects: 'Smugglers and armed buyers. Wide sightlines create critical sniper exposure.'
    },
    {
        id: 'ron_all_gods', game: 'ron', dlc: 'boiling_point', name: 'Unitytrust Bank', codename: 'All Gods Burn',
        image: 'https://readyormaps.com/maps/28_bank/bank_preview.webp',
        situation: 'Heavily armed bank robbery with active hostage containment while the main vault is breached.',
        suspects: 'Professional bank robbers. Level IV body armor, light machine guns (LMGs), and gas masks.'
    },
    {
        id: 'ron_new_america', game: 'ron', dlc: 'boiling_point', name: 'Los Suenos City Hall', codename: 'A New America',
        image: 'https://readyormaps.com/maps/29_city_hall/city_hall_preview.webp',
        situation: 'Coordinated domestic terrorist siege on municipal city hall and public records archives.',
        suspects: 'Domestic terror cells. High motivation, utilizing C4 demolition charges and hostages as human shields.'
    }
];

export const RON_MAPS = [
    ...BASE_MAPS.map(map => ({ ...map, ...(RON_MAP_INTEL[map.id] || {}), ...(RON_DOSSIERS[map.id] || {}) })),
    ...RON_EXTRA_MAPS.map(map => ({
        ...map,
        image: placeholderImage(''),
        blueprints: [{ name: 'Ground Floor', url: placeholderImage('No floor plan yet') }]
    }))
];
