episodes.push({
 title:'A Lounge of Ice and Fire',from:'ICN',to:'BKK',location:'Incheon T2',boss:true,
 roles:['Hyeri · Exchange student','Jinyoung · Receptionist'],
 hook:'An ice-blue mitten, a fire-red one and a tune neither woman remembers learning. A friendship begins at a fictional lounge in Incheon Terminal 2.',
 cards:[
 ['T2 ticket','Match the terminal and flight before checking in and handing over the suitcase.'],
 ['Airside','At Incheon, departure immigration follows screening. Follow the signs toward your gate.'],
 ['Winter duet','The beginning of a friendship can sound like the wrong note in a familiar tune.'],
 ['Two numbers','A contact shared with a friend stays between friends.'],
 ['A voice nearby','Support can start with asking someone what they want.'],
 ['Bangkok bound','Use the flight and gate on the current board. Keep the boarding pass ready.'],
 ['Hyeri · First term','A Korea University student, 20. Every winter she knits one blue mitten too many.'],
 ['Jinyoung · Front desk','A lounge receptionist, 24. She hums the last four notes while making tea.'],
 ['Ara · Gate lead','“We can wait with you. Tell us what you would prefer.”']],
 rare:[],
 ultra:[
 ['Escaping Seojun’s Wrath','Two women kept their own plans. The last choice belonged to them.'],
 ['Successfully Exchanged','Hyeri makes it to Bangkok and checks in for her exchange term.'],
 ['A Mindset of the Morning Calm','Jinyoung opens the lounge again. This time a second cup is waiting.']],
 trade:['Ara · Gate lead','One spare mitten','Jinyoung’s friend Ara collects illustrated postcards. Swap your duplicate for her card or save it for your new friend. Either way, Ara is on your side.','Swap for Ara’s card','Keep the matching pair'],
 endings:[['A matching pair','On their first call as sisters, they hold up the two cards. “So,” Hyeri asks, “which one of us sings the wrong note?”'],
 ['A postcard from Bangkok','Ara’s card arrives back in Seoul with a second mitten drawn on it. Jinyoung pins it beside the kettle and calls her little sister.']],
 run({staff,gentle}){
  const view=(a,b)=>staff?b:a;
  return {flight:612,scenes:[
   beat('ICN T2','One term away',view('I’m Hyeri, 20, a Korea University student. My exchange in Thailand lasts a whole term. I brought half my room.','I’m Jinyoung, 24. Before my lounge shift I stop to help a student at T2. Her economy ticket is to Bangkok. She has a checked bag.'),
   'Terminal 2 · AT 612 · Bangkok · one bag',['Go straight to the lounge','Confirm the flight, check in and drop the bag','Join arrivals'],1,'Hyeri needs to check in and hand over her bag first.','Her boarding pass prints. A blue mitten falls from the suitcase. She catches it at the last second.'),
   beat('DEPARTURES','A winter morning',view('My entry paperwork for Thailand is ready. I have no departure declarations to make. What comes before the airside shops?','The student points at her departure map. I have time to trace the route before I begin my shift.'),
   'T2 international passenger route',['Security, then departure immigration','Reclaim, then customs','Gate, then check-in'],0,'Follow the T2 departure sequence after bag drop.','Hyeri completes screening and departure immigration. Later, among the airside cafés, she hears four notes from a childhood song.'),
   beat('AIR SIDE','The wrong note',view('A woman with a red mitten hums my mother’s lullaby. She sings the last note wrong. I sing it back.','A student in a blue mitten finishes my song. “That last note is supposed to go up,” she says.'),
   'Two strangers · twenty minutes before boarding',['Ask about the song','Suggest a quick cup of tea'],null,'',['They sing it both ways and decide the wrong one is better.','Over tea they discover that both their mothers called the tune “Ice and Fire.”']),
   beat('LOUNGE','Before the shift',view('I walk Jinyoung back to her lounge reception desk. Seojun, 27, a security officer, tells her to stop talking to me. His father owns the lounge company.','Seojun, 27, a security officer and the owner’s son, orders me to stop speaking to Hyeri. She asks if I’d like to stay in touch.'),
   'At the public side of the fictional lounge desk',['Exchange numbers by mutual choice','Swap contact cards and agree to call'],null,'',['They ignore his demand and exchange contacts. Jinyoung starts her shift. Hyeri heads for the gate.','They exchange cards despite the interruption. Jinyoung returns to reception. Hyeri walks toward her flight.']),
   beat('GATE 242','I believe you',gentle?view('Seojun heard us exchange contacts. He follows me and pressures me. I text Jinyoung. “I want someone with me.”','Hyeri messages me about unwanted attention from Seojun. She asks me to stay on the line.'):
   view('Seojun overheard us. He keeps following me and demands that I sleep with him. I refuse. At the staffed gate, I call Jinyoung. “Can you stay with me?”','Hyeri calls. Seojun followed her and tried to pressure her into sex. “I believe you,” I say. “What would you like me to do?”'),
   'Choose the support you prefer. Both choices are valid.',view(['Ask Ara to stay and call for help','Keep Jinyoung on the phone with me'],['Stay on the line as Hyeri asks','With her consent, ask Ara to join her']),null,'',
   ['Ara stays with Hyeri. Jinyoung listens. With Hyeri’s agreement, an independent supervisor takes the report and arranges support.','They stay connected. Ara joins them at Hyeri’s request. A supervisor outside the lounge company takes the report.']),
   beat('BOARDING','One last call',view('Seojun is gone. Ara is beside me. I still want to go to Bangkok. Which flight do I board?','Ara confirms Hyeri is with the gate team. Hyeri wants to travel. I read the departure display to her over the phone.'),
   'Economy · AT 612 to Bangkok',['AT 621 · Osaka','AT 216 · Singapore','AT 612 · Bangkok'],2,'Look for AT 612 on the Bangkok row.','Hyeri boards with her pass and passport. From Seoul, Jinyoung sends a recording of their song. A second voice joins in.',{board:[['AT 621','Osaka','239'],['AT 612','Bangkok','242']],hint:['Match Bangkok and the flight number.','Ara circles Bangkok at gate 242.']})
  ].map(s=>({...s,voice:staff?'Jinyoung':'Hyeri'}))};
 }
});
