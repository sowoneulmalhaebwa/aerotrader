episodes.push({
 title:'An Expat with Christmas Gifts I',from:'BKK',to:'ZRH',location:'Suvarnabhumi',
 roles:['Lukas · Passenger','Ploy · Airline agent'],
 hook:'Lukas, a Swiss expat in Bangkok, promised to bring Christmas home in one suitcase. His father wants “a little of your everyday life.” What do you wrap?',
 cards:[
 ['Gift list','Keep receipts for gifts. Their value can matter at the destination.'],
 ['Hold tag','Check the destination on the tag before the suitcase goes away.'],
 ['Travel folder','Keep your passport and boarding pass handy at screening.'],
 ['Exit check','International departures here include passport control after screening.'],
 ['Winter board','Use the latest displayed gate for the flight number.'],
 ['Last group','Match the airline’s boarding call before presenting documents.'],
 ['Lukas · Homebound','He has missed three family Christmases. He still sets four places at dinner.'],
 ['Ploy · Counter lead','She writes labels in two alphabets and draws stars where the words run out.'],
 ['Lek · Paper artist','A tiny gate display folded into a paper star. Read the flight before the city.']],
 rare:[['Rare · Passenger','Lukas · First snowfall','He keeps the first flake of snow for about half a second.'],['Rare · Employee','Ploy · Christmas Eve','She turns the last roll of paper into a garland.'],['Rare · Procedure','A cello for Christmas','The airline checks a musician’s prearranged cabin instrument booking.']],
 trade:['Lek · Paper artist','A star for the tree','Lek offers a card that folds into a star. Or keep a duplicate for Dad to draw on while dinner cooks.','Trade for the star','Keep Dad’s drawing card'],
 endings:[['Seat 18A','At the gate, Lukas sketches a miniature of his Bangkok kitchen on the spare card. He leaves a chair empty for Dad. The gate agent smiles. “Window seat?”'],
 ['A pocketful of stars','Lukas holds the little star up to the gate window. The plane appears to hang from it like an ornament. His boarding pass chimes.']],
 run({staff}){
  return {flight:824,scenes:[
   beat('GIFT LIST','One space left',staff?'Lukas is packing the last gift at my counter. He asks me to pick something for his dad.':'Mum’s scarf is packed. Dad wants a piece of my everyday life in Bangkok. One space left.',
   'Scarf CHF 95 · amounts already converted',['Sketchbook · CHF 40','Silk tie · CHF 65'],null,'',['Inside the cover Lukas writes, “Draw the street you grew up on.”','The tie is the same green as the awning outside Lukas’s flat.'],{choice:'gift'}),
   beat('BAG DROP','The last ribbon',staff?'I check the route before sending the gift case down the belt. Which tag goes on it?':'Ploy asks me to read the tag before the case goes. Which code matches Zurich?',
   'AT 824 · Bangkok → Zurich (ZRH)',['ZAG','ZRH','BKK'],1,'The ticket shows Zurich as ZRH.','A gold ribbon disappears behind the counter. The receipts go into Lukas’s pocket.'),
   beat('SECURITY','A call from home',staff?'Lukas calls me from the screening queue. “Did I check the documents with the gifts?”':'The suitcase is gone. I pat down my pockets. What will I need at screening?',
   'Screening · boarding pass and original ID',['Gift receipts','Bag tag and ribbon','Pass and original passport'],2,'The documents belong in the travel folder.','After screening, Lukas finally listens to Dad’s voicemail. Three seconds of a kettle boiling. Their old signal for tea.'),
   beat('PASSPORTS','Tea in twelve hours',staff?'I left a note on his itinerary for the next step after security. Which line should he follow?':'I send a kettle emoji back. Zurich is outside Thailand. Where next?',
   'BKK international departures',['Passport control','Domestic concourse','Baggage reclaim'],0,'This international route passes departure immigration.','Passport control is complete. The kitchen at home is waking up.'),
   beat('GATES','A pair of eights',staff?'The board updates. Which gate should I confirm for my passenger on AT 824?':'Two nearly identical flight numbers. Which sign leads to my flight?',
   'Boarding pass · AT 824',['D8','D6','D3'],1,'Find 824, not 842.','At D6, the aircraft windows glow like candles.',{board:[['AT 842','Vienna','D8'],['AT 824','Zurich','D6'],['AT 248','Oslo','D3']],hint:['Check the order of 2 and 4.','Lek’s star frames AT 824 and D6.']}),
   beat('GATE D6','The last announcement',staff?'At D6 I’m helping the boarding team. Lukas has group 4. Which announcement brings him forward?':'Dad texts, “Tea is ready.” I’m still at the gate. When can I board?',
   'AT 824 · D6 · Group 4',['AT 842 · all groups','AT 824 · groups 1–2 only','AT 824 · group 4 now'],2,'Both flight number and boarding group must match.','Lukas presents his pass and passport at the gate. His receipts are still secure in his pocket.')
  ].map(s=>({...s,voice:staff?'Ploy':'Lukas'}))};
 }
});
episodes.push({
 title:'An Expat with Christmas Gifts II',from:'BKK',to:'ZRH',location:'Zurich',requires:3,
 roles:['Lukas · Passenger','Nina · Arrivals host'],
 hook:'After twelve hours aloft, Lukas lands in Zurich. A voice note, two receipts and a gold ribbon stand between him and Dad’s first cup of tea.',
 cards:[
 ['Swiss return','Arriving from Bangkok involves entry checks, even after departure formalities in Thailand.'],
 ['Reclaim screen','Use the arrival board to find the belt for the flight.'],
 ['Gold ribbon','Confirm a familiar bag using the tag number.'],
 ['Receipt roll','Gifts imported by one traveller count together in this example.'],
 ['Daily limit','For this trip the Swiss VAT-free threshold is CHF 150 per person per day.'],
 ['Customs hall','Declare goods when required. Ask customs if uncertain.'],
 ['Lukas · Jet lag','He can sleep through a whole flight but wakes at the sound of a kettle.'],
 ['Nina · The greeter','She once recognised a family by their matching handwritten mittens.'],
 ['Emil · Clockmaker','Two hands, two receipts. Count both amounts just once.']],
 rare:[['Rare · Passenger','Dad · Tea for two','The old kettle whistles the first bar of a Christmas carol.'],['Rare · Employee','Nina · Snow day','She draws snowmen beside the arrival times.'],['Rare · Procedure','Digital declaration','A traveller shows a receipt for a declaration already completed in QuickZoll.']],
 trade:['Emil · Clockmaker','A minute to spare','Emil offers his clock card with a customs reminder on the back. Or keep a duplicate to tuck under Dad’s saucer.','Swap for the clock','Keep a tea token'],
 endings:[['The fourth place','Lukas slips the card under Dad’s saucer. “Leave the fourth chair out,” Dad says. “Your sister caught the early train.”'],
 ['One more minute','Emil’s clock card reads 07:12. Dad sets the kitchen clock back to match. “There. We didn’t miss breakfast.”']],
 run({staff,previous}){
  const tie=previous.gift===1,price=tie?65:40,total=95+price,item=tie?'silk tie':'sketchbook';
  const keepsake=previous.traded?'A folded star rides in his pocket.':'His kitchen sketch is tucked beside his passport.';
  return {flight:824,scenes:[
   beat('ARRIVALS','Snow on the glass',keepsake+' '+(staff?'I meet a Swiss passenger arriving directly from Bangkok. Where do I point him?':'I completed exit formalities in Bangkok. What comes first after this non-Schengen arrival?'),
   'Zurich · 12 hours later · final destination',['Collect gifts at departures','Follow signs to passport control','Go to connecting flights'],1,'Bangkok departure and Swiss entry are different steps.','Lukas clears border control. A familiar whistle comes through his phone.'),
   beat('RECLAIM','Tea is waiting',staff?'I look up the flight for a bleary-eyed passenger.':'I know that kettle. I could find it blindfolded. My bag is another matter.',
   'AT 824 · Bangkok',['Belt 5','Belt 7','Belt 2'],0,'Match the flight from Bangkok.','A tiny flash of gold appears behind a pair of skis.',{board:[['AT 284','Vienna','7'],['AT 824','Bangkok','5']]}),
   beat('BAG TAG','The ribbon comes loose',staff?'The ribbon falls away. I ask Lukas to check the baggage receipt.':'My ribbon comes loose. Two charcoal cases slide past.',
   'Claim stub · ZRH 0425',['Charcoal · 0452','First charcoal bag','Charcoal · 0425'],2,'Use the exact tag number.','Inside the outer pocket sits a note in Ploy’s handwriting. “Did you remember the receipts?”'),
   beat('RECEIPTS','The Bangkok gift',staff?'Lukas shows me two receipts. He is travelling alone. What is the combined gift value?':'Mum gets a scarf. Dad gets the '+item+' I picked in Bangkok. I’m travelling alone. What did I bring in total?',
   'Net CHF values · scarf 95 + '+item+' '+price,['CHF '+price,'CHF '+total,'CHF 95'],1,'Add both gifts, even though they are for different people.','Both receipts together come to CHF '+total+'.'),
   beat('ALLOWANCE','One traveller',staff?'We read the official customs notice together. Which amount is subject to Swiss VAT here?':'The sign says that going over the threshold makes the full value taxable. Which amount counts?',
   'CHF '+total+' total · CHF 150 VAT-free limit · only these new goods',['CHF 0','CHF 10','CHF 160'],tie?2:0,'At or below 150, these gifts are within the allowance. Above it, the full value counts.',tie?'CHF 160 is above the limit. The taxable value is the full CHF 160.':'CHF 135 falls within the limit for this traveller.',{hint:['Compare the total to 150. Gifts count too.',tie?'Emil circles the whole CHF 160.':'Emil marks 135 below the limit.']}),
   beat('CUSTOMS','The last doorway',staff?'I point out the staffed customs desk. What does the sign tell Lukas to do?':'Nothing else to declare, no restricted goods and no advance declaration. How do I handle these gifts?',
   'One traveller today · total CHF '+total,['Declare the gifts to customs','Proceed with nothing to declare','Head back to the belt'],tie?0:1,tie?'These gifts exceed the limit. Declare them to customs.':'The gifts are within the allowance. Nothing else needs declaring here.',tie?'Lukas declares both gifts and settles the assessed VAT. Dad is waiting with a flask.':'Lukas clears customs. Dad is waiting with a flask.')
  ].map(s=>({...s,voice:staff?'Nina':'Lukas'}))};
 }
});
