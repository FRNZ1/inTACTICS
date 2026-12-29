// Which picture every floor of a Ready or Not mission shows in Plan A, Plan B, Plan Blue1 and Plan Blue2.
// a, b: plans from the game (readyornot.wiki.gg). a shows the part for this floor, b the whole sheet or a second sheet.
// blue1: readyormaps.com. blue2: blueprint version from the Steam guide.
// fit [sx, tx, sy, ty] converts the stored position of an object into this picture: x * sx + tx, y * sy + ty (percent).
// fit null: the drawing does not match the real layout, so objects have no position there.
// missing: the game has no plan for this floor. noOriginal: the game has no plan for this mission.
export const RON_PLANS = {
 "ron_gas": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/4U_Gas_Station_Map.png", "fit": [1, 0, 1, 0]},
   "b": {"url": "https://readyornot.wiki.gg/images/4U_Gas_Station_Map.png", "fit": [1, 0, 1, 0]},
   "blue1": {"url": "https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station.webp", "fit": [0.3093, 36.9588, 0.4416, 11.1429]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/", "fit": [0.1967, 41.7847, 0.2797, 25.3905]},
  },
  "Roof": {
   "a": {"url": "https://readyornot.wiki.gg/images/4U_Gas_Station_Map.png", "fit": [1, 0, 1, 0]},
   "b": {"url": "https://readyornot.wiki.gg/images/4U_Gas_Station_Map.png", "fit": [1, 0, 1, 0]},
   "blue1": {"url": "https://readyormaps.com/maps/1_4U_gas/4U_Gas_Station.webp", "fit": [0.3093, 36.9588, 0.4416, 11.1429]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2523778827659601613/1C290698DF614012E3FCB7B8DDCB485652BE9376/", "fit": [0.1967, 41.7847, 0.2797, 25.3905]},
   "missing": true,
  },
 },
 "ron_23mb": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Bottom_Floor.png#crop=10,6,99,77", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Bottom_Floor.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/2_23_mb/23_mb_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2264815904170199210/6DFF0096C4DF8AA0AD86BB25F071D29E5AC49453/", "fit": [0.675, 16.1111, 0.675, 15.7812]},
   "missing": true,
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Bottom_Floor.png#crop=10,6,99,77", "fit": [0.4131, 42.6801, 0.9923, -3.2971]},
   "b": {"url": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Bottom_Floor.png", "fit": [0.3676, 47.9853, 0.7045, 3.6591]},
   "blue1": {"url": "https://readyormaps.com/maps/2_23_mb/23_mb_floor1.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2264815904170244033/61A0F7E27DAE698123E4815202F967AAA06217D1/", "fit": [0.6861, 16.6667, 0.6875, 15.0]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Top_Floor.png#crop=10,5,100,78", "fit": [0.4312, 28.6899, 1.1301, -10.4623]},
   "b": {"url": "https://readyornot.wiki.gg/images/23_Megabytes_a_Second_Map_Top_Floor.png", "fit": [0.3881, 35.8209, 0.825, -2.6375]},
   "blue1": {"url": "https://readyormaps.com/maps/2_23_mb/23_mb_floor2.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2264815904170258537/EA24ECBF7FA903FB4445A914721E020F30B28FF2/", "fit": [0.675, 16.1111, 0.675, 15.9375]},
  },
 },
 "ron_twisted": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png#crop=10,35,67,79", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png#crop=9,30,90,82", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/3_213_park/213_park_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639825697325/D4A7C16A304B2267FABACF7D12911D168F9AE64B/", "fit": [0.6917, 15.2778, 0.6906, 15.3125]},
  },
  "Underground": {
   "a": {"url": "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/3_213_park/213_park_underground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639825693117/39C2DE5C813F8EC874079757ABDFF8D795604F6C/", "fit": [0.6278, 18.3333, 0.6266, 18.4375]},
   "missing": true,
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png#crop=55,15,88,48", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png#crop=48,14,86,43", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/3_213_park/213_park_floor1.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639825700094/8F53E89A215C7ECFEAF29A5415969669148FD728/", "fit": [0.6917, 15.2778, 0.6906, 15.3125]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Twisted-Nerve-Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Twisted_Nerves_Map_Second_House.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/3_213_park/213_park_floor2.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639825702324/1747A1902408511D0EB3AB6D4850A2177CFCA849/", "fit": [0.5056, 23.8889, 0.5078, 24.2188]},
   "missing": true,
  },
 },
 "ron_spider": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/The_Spider_Map.png#crop=30,50,70,95", "fit": [2.0427, -93.3841, 2.724, -88.6738]},
   "b": {"url": "https://readyornot.wiki.gg/images/The_Spider_Map.png", "fit": [0.8171, -7.3537, 1.2258, 10.0968]},
   "blue1": {"url": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639831508180/FF503D42F7CAA266B8BA1DE77CAF9A0A688377A5/", "fit": [0.6917, 16.1111, 0.6906, 15.3125]},
  },
  "Roof": {
   "a": {"url": "https://readyornot.wiki.gg/images/The_Spider_Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/The_Spider_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/4_brixley_talent/brixley_talent_floor1.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639831512057/E9D295591E7981C17921D60045C5D91F4193CC9D/", "fit": [0.5917, 20.0, 0.5906, 21.25]},
   "missing": true,
  },
 },
 "ron_lethal": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/T_ridgeline_map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/T_ridgeline_map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2321111444190764112/2CA03BA4A18BE20974F1CC847408CBA0CD83C5C2/", "fit": [0.6639, 15.5556, 0.6625, 17.5]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/T_ridgeline_map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/T_ridgeline_map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor1.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2321111444190779422/825199191D54F5741E108D0B2838D7B9907AF594/", "fit": [0.375, 40.0, 0.375, 31.25]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/T_ridgeline_map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/T_ridgeline_map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/5_sullivans_slope/Sullivans%20slope_floor2.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2321111444190784198/B92204B795EDF865ADFD1EEDD406DE9DA7D3E11F/", "fit": [0.6417, 18.0556, 0.6438, 17.8125]},
  },
 },
 "ron_ides": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Ides-of-march-Map.png#crop=45,28,80,84", "fit": [0.8804, 0.6478, 1.8634, -43.1677]},
   "b": {"url": "https://readyornot.wiki.gg/images/Ides-of-march-Map.png", "fit": [0.3081, 45.2267, 1.0435, 3.8261]},
   "blue1": {"url": "https://readyormaps.com/maps/6_brisa_cove/brisa_cove_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2381909639806192656/B896EE8707C8E781ABDA50AFDD26BC17EEE2BA1E/", "fit": [0.7139, 14.1667, 0.7156, 14.2188]},
  },
 },
 "ron_sinuous": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png#crop=23,10,79,95", "fit": [0.9454, -4.0966, 2.246, -49.9465]},
   "b": {"url": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png", "fit": [0.5294, 20.7059, 1.9091, -32.4545]},
   "blue1": {"url": "https://readyormaps.com/maps/7_mindjot/mindjot_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2321111679716586474/19356D2F3977357F557DAAEF3DA9935B55206F4A/", "fit": [0.7333, 13.8889, 0.7359, 13.4375]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png#crop=23,10,79,95", "fit": [1.148, -3.8265, 0.8618, 6.9083]},
   "b": {"url": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png", "fit": [0.6429, 20.8571, 0.7326, 15.8721]},
   "blue1": {"url": "https://readyormaps.com/maps/7_mindjot/mindjot_floor1.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2467482652846216480/AF3D0B20181007C0F6732EA9E30AF1F7B8D89C79/", "fit": [0.6, 19.6875, 0.6, 20.0]},
  },
  "Roof": {
   "a": {"url": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png#crop=23,10,79,95", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Sinuous_Trail_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/7_mindjot/mindjot_floor2.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2321111679716596978/CC1EEA091554DB46FD6FE662784BA7EC71E7CC2E/", "fit": [0.7194, 13.8889, 0.7188, 14.0625]},
   "missing": true,
  },
 },
 "ron_ends": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png#crop=13,16,92,59", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2321112186416420321/83F68B44258BAE897131BC5099852567A1C71064/", "fit": [0.6944, 15.2778, 0.6953, 15.7812]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png#crop=53,55,95,83", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor1.webp", "fit": [1, 0, 1, 0]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png#crop=1,16,98,84", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Beachfront_Premission_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/8_kawayu_beach/kawayu_beach_floor2.webp", "fit": [1, 0, 1, 0]},
   "missing": true,
  },
 },
 "ron_greased": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Greased_Palms_map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Greased_Palms_map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2482115999712307410/C745C059E8A5F95A4A7218AC3AB39154FBEDC389/", "fit": [0.7389, 12.5, 0.7391, 12.9688]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Greased_Palms_map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Greased_Palms_map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/9_los_suenos_postal/los_suenos_postal_floor1.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_valley": {
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Third_Floor.png#crop=28,14,72,84", "fit": [-0.9091, 93.1818, -0.9603, 96.6984]},
   "b": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Third_Floor.png", "fit": [-0.4, 69.0, -0.6722, 81.6889]},
   "blue1": {"url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_floor2.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2482116496839080536/50C80D3CBF440D6858E6B54D6032E578F878E48D/", "fit": [0.65, 17.2222, 0.6516, 20.1562]},
  },
  "Underground": {
   "a": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Basement.png#crop=22,17,80,82", "fit": [1.1494, -21.2644, 2.849, -107.3504]},
   "b": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Basement.png", "fit": [0.6667, 9.6667, 1.8519, -52.7778]},
   "blue1": {"url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_underground.webp", "fit": [1, 0, 1, 0]},
  },
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_First_Floor.png#crop=28,14,72,84", "fit": [1.0708, -1.9012, 1.4055, -25.2074]},
   "b": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_First_Floor.png", "fit": [0.4712, 27.1635, 0.9839, -3.6452]},
   "blue1": {"url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_ground.webp", "fit": [1, 0, 1, 0]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Second_Floor.png#crop=28,14,72,84", "fit": [-1.3182, 139.8182, -1.8222, 141.2682]},
   "b": {"url": "https://readyornot.wiki.gg/images/Valley_of_the_Dolls_Map_Second_Floor.png", "fit": [-0.58, 89.52, -1.2755, 112.8878]},
   "blue1": {"url": "https://readyormaps.com/maps/10_voll_health_house/voll_health_house_floor1.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_elephant": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Campus_Premission_Map_L1.png#crop=1,18,100,80", "fit": [1.2077, 0.8564, 4.0747, -146.4346]},
   "b": {"url": "https://readyornot.wiki.gg/images/Campus_Premission_Map_L1.png", "fit": [1.1957, 1.8478, 2.5263, -72.7895]},
   "blue1": {"url": "https://readyormaps.com/maps/11_watt_college/watt_college_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2458472735722580367/FE340C476D6A22082DB6A00F49C152E31D789C4C/", "fit": [0.7222, 14.4444, 0.7234, 14.0625]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Campus_Premission_Map_L2.png#crop=1,18,100,80", "fit": [1.079, -4.4536, 3.8123, -140.6158]},
   "b": {"url": "https://readyornot.wiki.gg/images/Campus_Premission_Map_L2.png", "fit": [1.0682, -3.4091, 2.3636, -69.1818]},
   "blue1": {"url": "https://readyormaps.com/maps/11_watt_college/watt_college_floor1.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_rust": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Rust_Belt_Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Rust_Belt_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/12_costa_vino/costa_vino_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2458472871473547517/8F3D3F5807E8AB08EBD57B34E0EAB1DBFCFE3A28/", "fit": [0.6583, 15.8333, 0.6594, 17.6562]},
   "missing": true,
  },
  "Underground": {
   "a": {"url": "https://readyornot.wiki.gg/images/Rust_Belt_Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Rust_Belt_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/12_costa_vino/costa_vino_underground.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_sins": {
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png#crop=14,12,86,58", "fit": [-1.0542, 106.0408, -3.3027, 215.6773]},
   "b": {"url": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png", "fit": [-0.759, 90.3494, -1.5192, 111.2115]},
   "blue1": {"url": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor1.webp", "fit": [1, 0, 1, 0]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png#crop=14,57,86,92", "fit": [-1.1824, 111.9745, -1.8012, 134.6584]},
   "b": {"url": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png", "fit": [-0.8514, 94.6216, -0.6304, 104.1304]},
   "blue1": {"url": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_floor2.webp", "fit": [1, 0, 1, 0]},
  },
  "Roof": {
   "a": {"url": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Sins_of_the_Father_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/13_clemente_hotel/clemente_hotel_roof.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/5979162000229231332/2B59A5CBF8FC221FFF7095DBB4EF8DB102821835/", "fit": [0.4639, 25.5556, 0.4625, 26.4062]},
   "missing": true,
  },
 },
 "ron_neon": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Clubbottomfloor.png#crop=13,3,85,97", "fit": [0.7948, 11.3035, 1.0229, -0.9002]},
   "b": {"url": "https://readyornot.wiki.gg/images/Clubbottomfloor.png", "fit": [0.5723, 21.1386, 0.9615, 2.1538]},
   "blue1": {"url": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2467482652846362202/B58782D0C3B3E7F7BF81D2FC206A164C4BA5479C/", "fit": [0.6194, 18.8889, 0.6188, 19.0625]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Clubtopfloor.png#crop=15,14,91,74", "fit": [0.7723, 10.0686, 1.7007, -35.8844]},
   "b": {"url": "https://readyornot.wiki.gg/images/Clubtopfloor.png", "fit": [0.587, 22.6522, 1.0204, -7.5306]},
   "blue1": {"url": "https://readyormaps.com/maps/14_neon_nightclub/neon_nightclub_floor1.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_buy": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Dealermap.png#crop=8,3,55,60", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Dealermap.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2434829473618409295/4FC21F82B5F828CFB5AB8760A85F353AD2A07962/", "fit": [0.7188, 13.9062, 0.7194, 13.8889]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Dealermap.png#crop=8,3,55,60", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Dealermap.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/15_ceasars_cars_dealership/ceasars_cars_dealership_floor1.webp", "fit": [1, 0, 1, 0]},
   "missing": true,
  },
 },
 "ron_carriers": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png", "fit": [1.0, 7.0, 1.9744, -49.2308]},
   "b": {"url": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png", "fit": [1.0, 7.0, 1.9744, -49.2308]},
   "blue1": {"url": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_ground.webp", "fit": [1, 0, 1, 0]},
  },
  "Underground": {
   "a": {"url": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_underground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2467481203456733684/EA80EDA5050D2951ECF33231F62D0CD97CB42EA1/", "fit": [0.6417, 17.7778, 0.6438, 17.8125]},
   "missing": true,
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Farm_Premission_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/16_cherryessa_farm/cherryessa_farm_floor1.webp", "fit": [1, 0, 1, 0]},
   "missing": true,
  },
 },
 "ron_relapse": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png#crop=33,51,98,99", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/17_medical_center/medical_center_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2467481203470111158/FF66B9C10FE6662235D0BEE7F8EE5C079A96845D/", "fit": [0.6312, 18.4375, 0.6306, 18.6111]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png#crop=36,33,67,57", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/17_medical_center/medical_center_floor1.webp", "fit": [1, 0, 1, 0]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png#crop=3,3,57,36", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Ready_Or_Not_Coastal_Grove_Medical_Center_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/17_medical_center/medical_center_floor2.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_hide": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Port_Premission_Map_2.png#crop=0,12,100,88", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Port_Premission_Map.png#crop=15,1,86,99", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/18_port/port_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2467482384933154580/B3B04EF7FF4DD1B1A107DAACDC4EE0E59AF735F0/", "fit": [0.6306, 18.6111, 0.6312, 18.4375]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Port_Premission_Map_2.png#crop=0,12,100,88", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Port_Premission_Map.png#crop=15,1,86,99", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/18_port/port_floor1.webp", "fit": [1, 0, 1, 0]},
   "missing": true,
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Port_Premission_Map_2.png#crop=0,12,100,88", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Port_Premission_Map.png#crop=15,1,86,99", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/18_port/port_floor2.webp", "fit": [1, 0, 1, 0]},
   "missing": true,
  },
 },
 "ron_dorms": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png#crop=9,9,91,48", "fit": [1.0127, -3.2317, 1.679, -31.302]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png", "fit": [0.8304, 6.35, 0.6548, -3.2078]},
   "blue1": {"url": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2519285279353042609/BE4D5AF8E08E75969761ED0ADAB56755ADCF9EFE/", "fit": [0.6672, 22.0312, 0.6681, 11.9469]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png#crop=9,55,91,94", "fit": [0.9455, 2.7127, 1.5383, -32.599]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Dorms_Map.png", "fit": [0.7753, 11.2244, 0.5999, 42.2864]},
   "blue1": {"url": "https://readyormaps.com/maps/19_greenside_dormitories/greenside_dormitories_floor1.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_narcos": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Map.png#crop=5,7,96,93", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Narcos_Map.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/20_25_hope_street/25_hope_street_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2431467623659903090/83C191E4DFCB5AB4663C9A59056F4458D5AE5443/", "fit": [0.7188, 19.2188, 0.719, 9.0708]},
  },
 },
 "ron_lawmaker": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Ground_Floor_Map.png#crop=24,2,84,96", "fit": [1.4721, -8.4838, 1.2921, -10.2123]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Ground_Floor_Map.png", "fit": [0.8832, 18.9097, 1.2146, -7.5996]},
   "blue1": {"url": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/2431467080332467985/F58015B624A1EFCFC3DD2101A54150370DF07A7C/", "fit": [0.7031, 19.6875, 0.7035, 9.5133]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Middle_Floor_Map.png#crop=24,2,84,98", "fit": [1.4714, -24.967, 1.2749, -17.6405]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Middle_Floor_Map.png", "fit": [0.8828, 9.0198, 1.2239, -14.9349]},
   "blue1": {"url": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_floor1.webp", "fit": [1, 0, 1, 0]},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Top_Floor_Map.png#crop=24,8,84,94", "fit": [1.4771, -25.1068, 1.2337, -10.7639]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Lawmaker_Top_Floor_Map.png", "fit": [0.8863, 8.9359, 1.061, -1.257]},
   "blue1": {"url": "https://readyormaps.com/maps/21_155_playa_vista_lane/155_playa_vista_lane_floor2.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_mirage": {
  "Lower Deck": {
   "a": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png#crop=61.5,22,79.5,78", "fit": [2.5734, -78.5211, 1.1087, -3.9286]},
   "b": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png", "fit": [0.4632, 47.3662, 0.6209, 19.8]},
   "blue1": {"url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_lower_deck.webp", "fit": [1, 0, 1, 0]},
  },
  "Engineering Deck": {
   "a": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png#crop=79,22,97,79", "fit": [2.7068, -85.1852, 1.1001, -3.0912]},
   "b": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png", "fit": [0.4872, 63.6667, 0.6271, 20.238]},
   "blue1": {"url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_engineering_deck.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/12180376477213465272/A5505CC9ECED0B7EE8CC101C58AD7030EC3317BA/", "fit": [0.692, 15.35, 1.518, -6.3]},
  },
  "Middle Deck": {
   "a": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png#crop=45.5,22,63.5,78", "fit": [2.4937, -73.6877, 1.1198, -5.825]},
   "b": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png", "fit": [0.4489, 32.2362, 0.6271, 18.738]},
   "blue1": {"url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_middle_deck.webp", "fit": [1, 0, 1, 0]},
  },
  "Upper Deck": {
   "a": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png#crop=29.5,22,47.5,78", "fit": [2.594, -80.9414, 1.1087, -6.6071]},
   "b": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png", "fit": [0.4669, 14.9306, 0.6209, 18.3]},
   "blue1": {"url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_upper_deck.webp", "fit": [1, 0, 1, 0]},
  },
  "Sun Deck": {
   "a": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png#crop=13,22,31,78", "fit": [2.7068, -85.1852, 1.1087, -7.5]},
   "b": {"url": "https://readyornot.wiki.gg/images/Yacht_map.png", "fit": [0.4872, -2.3333, 0.6209, 17.8]},
   "blue1": {"url": "https://readyormaps.com/maps/22_Seraglio/Seraglio_sun_deck.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_leviathan": {
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Middle_Level_Map.png#crop=3,7,100,87", "fit": [1.2787, -15.9549, 1.1433, -2.9253]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Middle_Level_Map.png", "fit": [1.2403, -12.4763, 0.9146, 4.6598]},
   "blue1": {"url": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_first.webp", "fit": [1, 0, 1, 0]},
  },
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Lower_Level_Map.png#crop=3,11,100,87", "fit": [1.3031, -15.4689, 1.1542, -2.1468]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Lower_Level_Map.png", "fit": [1.264, -12.0048, 0.8772, 9.3684]},
   "blue1": {"url": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/12749750052156535977/86874C5B34B6DE9BB938D000EF720197451CC5AD/", "fit": null},
  },
  "Second Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Top_Level_Map.png#crop=30,24,68,72", "fit": [3.3083, -97.7381, 1.8951, -37.9876]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Rig_Top_Level_Map.png", "fit": [1.2571, -7.1405, 0.9097, 5.766]},
   "blue1": {"url": "https://readyormaps.com/maps/23_HeavyWell_Rig/HeavyWell_Rig_second.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_triad": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Island_First_Floor_Map.png#crop=4,8,97,87", "fit": [1.0789, -4.9702, 1.2947, -11.1003]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Island_First_Floor_Map.png", "fit": [1.0034, -0.6223, 1.0228, -0.7692]},
   "blue1": {"url": "https://readyormaps.com/maps/24_elysian/elysian_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/9454800333262297318/B5CB8D3FBAC2C282A4D7BAB96426DD8A9BFB00C8/", "fit": [1.11, -6.2, 1.67, -46.1]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Island_Second_Floor_Map.png#crop=15,10,86,88", "fit": [1.443, -22.4903, 1.2645, -11.1616]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Island_Second_Floor_Map.png", "fit": [1.0245, -0.9681, 0.9863, 1.2939]},
   "blue1": {"url": "https://readyormaps.com/maps/24_elysian/elysian_first.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_hunger": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png#crop=3,23,49.5,95", "fit": [1.3835, -21.8031, 1.2143, -11.1832]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png", "fit": [0.6433, -7.1384, 0.8743, 14.9481]},
   "blue1": {"url": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_ground.webp", "fit": [1, 0, 1, 0]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png#crop=49.5,23,95,95", "fit": [1.3234, -17.4431, 1.2072, -9.6568]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_FastFood_Map.png", "fit": [0.6022, 41.5634, 0.8692, 16.0471]},
   "blue1": {"url": "https://readyormaps.com/maps/25_chicos_mexican_resturant/chicos_mexican_resturant_first.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_stolen_valor": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_First_Floor_Map.png", "fit": [1.4373, -23.4201, 1.4219, -15.9888]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_First_Floor_Map.png", "fit": [1.4373, -23.4201, 1.4219, -15.9888]},
   "blue1": {"url": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_ground.webp", "fit": [1, 0, 1, 0]},
  },
  "Basement": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Basement_Map.png", "fit": [1.3636, -18.0909, 1.4073, -14.8638]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Basement_Map.png", "fit": [1.3636, -18.0909, 1.4073, -14.8638]},
   "blue1": {"url": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_basement.webp", "fit": [1, 0, 1, 0]},
  },
  "First Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Second_Floor_Map.png", "fit": [1.3292, -16.0577, 1.332, -7.8943]},
   "b": {"url": "https://readyornot.wiki.gg/images/BriefingMedia_Apartments_Second_Floor_Map.png", "fit": [1.3292, -16.0577, 1.332, -7.8943]},
   "blue1": {"url": "https://readyormaps.com/maps/26_edgeware_apartments/edgeware_apartments_first.webp", "fit": [1, 0, 1, 0]},
  },
 },
 "ron_no_good": {
  "Ground Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/Piermapfinal.png", "fit": null},
   "b": {"url": "https://readyornot.wiki.gg/images/Piermapfinal.png", "fit": null},
   "blue1": {"url": "https://readyormaps.com/maps/27_pier/pier_ground.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/16370576516420852673/B36876BC671671CEE8BF7E167115724420BE152B/", "fit": [0.5203, 21.875, 0.9956, 0.2212]},
  },
 },
 "ron_all_gods": {
  "Ground Floor": {
   "a": {"url": "https://readyormaps.com/maps/28_bank/bank_ground.webp", "fit": [1, 0, 1, 0]},
   "b": {"url": "https://readyormaps.com/maps/28_bank/bank_ground.webp", "fit": [1, 0, 1, 0]},
   "blue1": {"url": "https://readyormaps.com/maps/28_bank/bank_ground.webp", "fit": [1, 0, 1, 0]},
   "noOriginal": true,
  },
  "Vault": {
   "a": {"url": "https://readyormaps.com/maps/28_bank/bank_vault.webp", "fit": [1, 0, 1, 0]},
   "b": {"url": "https://readyormaps.com/maps/28_bank/bank_vault.webp", "fit": [1, 0, 1, 0]},
   "blue1": {"url": "https://readyormaps.com/maps/28_bank/bank_vault.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/17454572298529265774/B46CBFDE144817F9D15A2F709F183BC6CFC5D5A2/", "fit": [1.137, -11, 1.39, -12.1]},
   "noOriginal": true,
  },
  "First Floor": {
   "a": {"url": "https://readyormaps.com/maps/28_bank/bank_first.webp", "fit": [1, 0, 1, 0]},
   "b": {"url": "https://readyormaps.com/maps/28_bank/bank_first.webp", "fit": [1, 0, 1, 0]},
   "blue1": {"url": "https://readyormaps.com/maps/28_bank/bank_first.webp", "fit": [1, 0, 1, 0]},
   "noOriginal": true,
  },
 },
 "ron_new_america": {
  "19th Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor1.png", "fit": [1.3301, -18.8998, 1.0677, -3.5263]},
   "b": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor1.png", "fit": [1.3301, -18.8998, 1.0677, -3.5263]},
   "blue1": {"url": "https://readyormaps.com/maps/29_city_hall/city_hall_19th.webp", "fit": [1, 0, 1, 0]},
   "blue2": {"url": "https://images.steamusercontent.com/ugc/12558741198304336643/E6B7F19E839DCA38CF78696CFECCB3CB0BB41ACB/", "fit": [-0.833, 98.4, -0.86, 80.9]},
  },
  "20th Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor2.png", "fit": [1.3167, -19.2378, 1.0821, -3.7594]},
   "b": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor2.png", "fit": [1.3167, -19.2378, 1.0821, -3.7594]},
   "blue1": {"url": "https://readyormaps.com/maps/29_city_hall/city_hall_20th.webp", "fit": [1, 0, 1, 0]},
  },
  "21st Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor3.png", "fit": [1.277, -12.2557, 1.0888, -4.0604]},
   "b": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor3.png", "fit": [1.277, -12.2557, 1.0888, -4.0604]},
   "blue1": {"url": "https://readyormaps.com/maps/29_city_hall/city_hall_21st.webp", "fit": [1, 0, 1, 0]},
  },
  "22nd Floor": {
   "a": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor4.png", "fit": [1.3685, -20.659, 1.0839, -4.8273]},
   "b": {"url": "https://readyornot.wiki.gg/images/ANewAmericaMapFloor4.png", "fit": [1.3685, -20.659, 1.0839, -4.8273]},
   "blue1": {"url": "https://readyormaps.com/maps/29_city_hall/city_hall_22d.webp", "fit": [1, 0, 1, 0]},
  },
 },
};
