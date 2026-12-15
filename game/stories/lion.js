episodes.push({
 title:'Welcome to the Lion City',from:'BKK',to:'SIN',location:'Changi',requires:0,
 hook:'Two and a half hours later, Mali lands at Changi. A smudge has turned Dao’s tiny plane into a lion with wings. Can she find the right suitcase before the ink dries?',
 roles:['Mali · Passenger','Jun · Arrivals host'],
 cards:[
 ['Touchdown','Follow Arrivals when entering Singapore. Transfers are for an onward journey.'],
 ['Arrival card','An SG Arrival Card submission and immigration clearance are separate steps.'],
 ['Entry hall','Complete Singapore arrival immigration before collecting your checked luggage.'],
 ['Belt finder','On the baggage display, match the flight number to a carousel.'],
 ['Lion ribbon','A familiar ribbon is a clue. Match the bag tag to the receipt as well.'],
 ['Green channel','Use green with nothing to declare. If unsure, ask at red.'],
 ['Mali · Paper pilot','Dao’s plane has been to two countries. Its new tail is a corner of a receipt.'],
 ['Jun · Arrivals host','“Draw me your bag,” I say. Nobody ever draws the wheels.'],
 ['Lin · Stamp maker','A stamp shaped like a lion’s paw. Look for the last digits on the bag tag.']],
 rare:[
 ['Rare · Passenger','Dao · Second drawing','Her paper lion flies over the Singapore skyline.'],
 ['Rare · Employee','Jun · Midnight arrivals','One more landing lights up the empty board.'],
 ['Rare · Procedure','Odd-size pickup','A surfboard takes a different route to its owner.']],
 trade:['Lin · Stamp maker','A lion for a plane','Lin has a lion stamp and a spare card with a sketch of a baggage tag. Save your duplicate for Dao’s scrapbook or swap it for Lin’s illustrated clue.','Swap for Lin’s lion','Keep the scrapbook pair'],
 endings:[['Two boarding passes','In the public hall Mali draws two seats on the spare cards. Dao replies with a photo of two kitchen chairs in a row. “Which one is mine?”'],
 ['The flying lion','Lin stamps the wing. Dao sends back a roar so fierce that Mali has to turn the volume down. “That’s our airline logo now.”']],
 run({staff,previous}){
  const f=previous.flight,other=f===216?261:216;
  const memory=previous.traded?'Kit’s train map is still tucked in the fold.':'Dao’s spare is still tucked in the fold.';
  const voice=staff?'Jun':'Mali';
  return {flight:f,scenes:[
   beat('ARRIVALS','Wheels down',memory+' '+(staff?'I meet Mali as she steps off the Bangkok flight. She has no onward ticket. Which sign do I point to?':'My cousin is waiting outside. There’s no second flight. Which sign do I follow?'),
   'Changi · 2 h 30 from Bangkok',['Flight transfers','Arrivals','Departure gates'],1,'Singapore is the destination. Look for Arrivals.','The plane unfolds in the humid air. Two smudges look like ears.'),
   beat('SGAC','A second card?',staff?'Mali holds up a confirmation. “Do I need to do it all again?”':'I submitted my SG Arrival Card yesterday. Does that mean I’m already through immigration?',
   'Short visit · SG Arrival Card submitted',['Go straight to the belt','Submit the same trip twice','Continue to arrival immigration'],2,'A submission records the trip. Entry clearance is still ahead.','The confirmation is for this visit. Mali keeps her passport handy.'),
   beat('ENTRY','The paper passport',staff?'Mali asks me to wait while she clears immigration. The passport prompt lights up. What should she use?':'Dao drew a passport on the wing. The lane asks for my travel document. I can almost hear her giggling.',
   'Follow the passport prompt',['Original passport','Paper plane','Baggage receipt'],0,'The paper passport is a souvenir. Use the real travel document.','Immigration complete. Jun waves from the baggage hall. “I see the lion now.”'),
   beat('BAGGAGE','Two Bangkok arrivals',staff?'I spot two Bangkok flights. Which belt do I mark for Mali?':'I unfold the wing. Nok’s number survived the smudge. Which belt is mine?',
   'On the wing · AT '+f,['Belt 6','Belt 4','Belt 8'],1,'Match the full number on the paper wing.','At belt 4, two blue cases with orange ribbons turn the corner.',{board:[['AT '+other,'Bangkok','6'],['AT '+f,'Bangkok','4'],['AT 401','Phuket','8']]}),
   beat('CLAIM','The twins',staff?'I ask Mali to compare the receipt before she lifts either case.':'The ribbon was Dad’s idea. Apparently it was somebody else’s idea too.',
   'Receipt · SIN 3182',['Blue · 3128','First orange ribbon','Blue · 3182'],2,'Compare every digit. Two bags can wear the same ribbon.','The tag matches. Under the handle is a pencil note from Dao. “Feed the lion.”',{hint:['Match the last two digits in the same order.','Lin’s sketch circles the tag ending in 82.']}),
   beat('CUSTOMS','Beyond the carousel',staff?'I point out the customs signs. Mali has checked the rules and has nothing to declare.':'No goods to declare on this trip. My cousin is just beyond customs.',
   'Nothing to declare · no controlled goods',['Green channel','Return to transfers','Join departures'],0,'Green is marked for travellers with nothing to declare.','Mali clears customs and spots a cardboard lion above the crowd.')
  ].map(s=>({...s,voice}))};
 }
});
