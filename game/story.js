// Change either script without touching the renderer. The first choice marked "ok" wins.
const roles = ['Mali · Passenger','Nok · Check-in agent'];
const cards = [
 ['Bag drop','Online check-in gets you a pass. A checked bag still needs a handoff to the airline.'],
 ['Flight match','Match your flight number, even when two flights share a destination.'],
 ['Travel pair','Keep your boarding pass and original travel document handy for screening.'],
 ['Exit check','On this international departure at BKK, passport control follows security.'],
 ['Satellite','At BKK, follow S101–S128 to the automated train for SAT-1.'],
 ['Boarding call','Check the flight and wait for your group. Have your travel documents ready.']
];
function script(agent,flight,other,gate){
 const trip='AT '+flight+'  /  BKK → SIN';
 const board=[['AT '+other,'Singapore','D4'],['AT '+flight,'Singapore',gate]];
 if(flight===261) board.reverse();
 const scenes=[
 {title:agent?'Your counter opens':'One last bag',voice:agent?'Mali':'Nok',line:agent?
 '“My phone says checked in. Can I take this big suitcase straight to the gate?” You’re Nok, the agent on duty.':
 '“First solo trip, Mali? I see your mobile boarding pass. We still need that suitcase for the hold.”',
 clue:trip+'  ·  1 checked bag',options:agent?
 ['Send Mali to the gate','Accept the suitcase at bag drop','Ask her to check in online again']:
 ['Head to security with the suitcase','Take the suitcase to bag drop','Check in again on my phone'],
 ok:1,miss:'Mali already has a boarding pass. The suitcase still needs to go to the airline.',win:'The suitcase rolls onto the scale. A paper plane peeks out of Mali’s pocket.'},
 {title:agent?'Two flights, one city':'A promise on paper',voice:agent?'Nok':'Mali',line:agent?
 'Mali tells me her little sister Dao is scared of flying. She sent a paper plane ahead. I’ll write Mali’s flight on its wing. Which flight matches her pass?':
 '“My little sister Dao made this plane. She’s scared of flying, so she’s sending it ahead.” Nok offers to write a reminder on a wing. What will still identify my flight if the gate changes?',
 clue:trip+'  ·  Original gate D4',options:agent?['AT '+other+' · SIN','Just write D4','AT '+flight+' · SIN']:['Singapore','Gate D4','Flight AT '+flight],
 ok:2,miss:'The city appears twice and a gate can change. Check the number on the pass.',win:'Nok writes AT '+flight+' on the wing. “If you’re lost, flip this over.”'+(agent?' From here, play as Mali.':'')},
 {title:'Security screening',voice:'Mali',line:'“Dao’s plane is safe in my pocket. The sign says ‘Boarding pass and original ID’. What do I have ready?”',clue:'In my pocket  /  Pass · Passport · Bag receipt',
 options:['Show my pass and original passport','Show my bag receipt and pass','Show my booking email alone'],ok:0,miss:'A bag receipt tracks luggage. The staff member needs travel documents.',win:'Documents ready. I follow the staff instructions and collect my belongings after screening.'},
 {title:'Two departure signs',voice:'Mali',line:'“Screening done. The family ahead turns toward domestic gates. My ticket says Singapore. Where do I go?”',clue:'Bangkok, Thailand  →  Singapore',
 options:['Follow the domestic group','Follow international passport control','Look for baggage claim'],ok:1,miss:'Singapore is outside Thailand. Look for the international departures sign.',win:'Passport control complete. My phone buzzes. “Is my plane still with you?”'},
 {title:'The gate just changed',voice:'Mali',line:'“Two flights to Singapore. My old pass says D4, but the screen just flipped. Which way?”',clue:trip,board,
 options:['Stay at D4','Take the train to the city','Follow S101–S128 to the SAT-1 train'],ok:2,miss:'Look up AT '+flight+' on the live board. An S gate is in the satellite terminal.',win:'The airport train glides to SAT-1. There’s my flight on the sign at '+gate+'!'},
 {title:'Last call',voice:'Gate staff',line:'“Flight AT '+flight+' to Singapore, Group 2 may now board. Please have your boarding pass and passport ready.”',clue:trip+'  ·  '+gate+'  ·  Group 2',
 options:['Present my pass and passport now','Wait for the other Singapore flight','Show just the paper plane'],ok:0,miss:'The flight and group match. Listen for which documents the agent asked for.',win:'The reader chimes. I hold the tiny plane up to the window and snap a photo. For a second, it looks bigger than the real one.'}
 ];
 return scenes;
}
cards.push(['Mali · First solo','A little paper plane travels with me. A flight number tells me which departure is mine.'],
 ['Nok · Check-in agent','My desk connects people with their bags and flights. A clear handoff matters.'],
 ['Kit · Plane spotter','See that S? Your gate is across the apron. Follow S101–S128 to the airport train.']);
const rarities=[
 ['RARE · Passenger','Dao · First flight','An accompanied child gets a window seat. On the back she draws the airport from above.'],
 ['RARE · Employee','Nok · Night shift','Nok closes the last counter. A thank-you note is waiting underneath the printer.'],
 ['RARE · Procedure','The cello case','A musician arrives with an unusual bag. Ask the airline about arrangements for this instrument.']
];
