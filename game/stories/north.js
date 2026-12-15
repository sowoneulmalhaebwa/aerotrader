episodes.push({
 title:'Heading North',from:'BKK',to:'CNX',location:'Suvarnabhumi',arrivalAt:4,
 roles:['Jing · Passenger','Jord · Airport staff'],
 hook:'Jing is pitching a new fabric to a Chiang Mai hotel. Her blue sample case has a twin. Jord, working in Bangkok, knows which scrap of paper will settle the mix-up.',
 cards:[
 ['Domestic line','Bangkok to Chiang Mai stays in Thailand. Follow domestic departures.'],
 ['Claim stub','Keep the bag receipt until the right suitcase is in hand.'],
 ['Screening pair','Have the requested original ID and boarding pass ready.'],
 ['The call','Listen for the matching flight and boarding group.'],
 ['Belt two','At Chiang Mai, look up the domestic flight on the baggage display.'],
 ['Tag check','Compare the tag and receipt before walking away with a similar case.'],
 ['Jing · Fabric designer','Her first client was her grandmother, who paid in mangoes.'],
 ['Jord · Terminal host','He draws a tiny arrow toward the part people tend to tear off.'],
 ['Pim · Weaver','Three threads, three digits. The label is more useful than the ribbon.']],
 rare:[['Rare · Passenger','Jing · First commission','The hotel curtains catch their first sunrise.'],['Rare · Employee','Jord · Opening shift','He has the terminal all to himself for twelve seconds.'],['Rare · Procedure','Delayed samples','Jing describes her bag to airline baggage services and keeps the report reference.']],
 trade:['Pim · Weaver','The indigo swatch','Pim offers a woven card with a luggage label diagram. Or you could keep a spare to pin to the first fabric sample.','Swap for the woven card','Save the sample label'],
 endings:[['A signature in thread','At baggage claim, Jing pins the spare to the sample and signs her first collection. A message from the buyer arrives. “Can you bring that exact blue?”'],
 ['An extra chair','Beside the carousel, Jing photographs Pim’s woven card against the sample. She asks the buyer to set out one more chair. Pim gets to pitch her own work.']],
 run({staff}){
  const ticket=staff?'7721':'7712',other=staff?'7712':'7721';
  return {flight:308,scenes:[
   beat('DOMESTIC','The buyer calls',staff?'A designer at my desk needs to reach a hotel meeting in Chiang Mai. Which departure area do I mark?':'“Bring the blue,” says the buyer. My sample case and I are flying from Bangkok to Chiang Mai.',
   'BKK → CNX · nonstop',['International transfers','International departures','Domestic departures'],2,'Both cities are in Thailand.','The buyer wants the original fabric. A photo won’t do.'),
   beat('BAG DROP','One tiny receipt',staff?'I hand back the papers after the bag is accepted. What should I tell Jing to keep for collection?':'My case heads down the belt. Jord points to a small slip. Which paper will identify it later?',
   'Checked case · CNX '+ticket,['Bag tag receipt','Café bill','Meeting invitation'],0,'Look for the number printed for the checked bag.','Jord draws a blue arrow on the receipt. “If there are two, you’ll thank me.”'),
   beat('SECURITY','Both hands full',staff?'I help Jing read the sign at domestic screening. What pair does it ask her to prepare?':'My client sends a swatch photo just as I reach the domestic screening sign.',
   'Staff request · boarding pass + original ID',['Meeting invite + receipt','Pass + original ID','Bag tag + business card'],1,'The document request is on the sign.','Screening is complete. The domestic route leads to the gates without an international exit check.'),
   beat('BOARDING','A quick handoff',staff?'I check the display before Jing leaves. Her group is 3. Which call is hers?':'I hear Chiang Mai twice. Which announcement is mine?',
   'AT 308 · group 3',['AT 380 · group 3','AT 308 · group 1 only','AT 308 · group 3'],2,'Match the digits and group together.',staff?'Jing boards. Later, a call from a Chiang Mai colleague comes through to my desk.':'I board. The mountains appear just as I finish drawing the curtains.'),
   beat('CNX CLAIM','The belt has changed',staff?'I’m still at BKK. A colleague at CNX reads me the new display so I can relay the change to Jing.':'The Chiang Mai baggage display has just changed. Where should I look?',
   'Domestic arrivals · AT 308',['Belt 1','Belt 2','Belt 3'],1,'Read the AT 308 row.','Two blue cases arrive side by side. Both have a braided handle.',{board:[['AT 380','Bangkok','1'],['AT 308','Bangkok','2'],['AT 503','Phuket','3']]}),
   beat('CLAIM','Which blue?',staff?'From baggage claim Jing reads me two tags over the phone. Which matches the receipt I marked?':'Both cases look exactly like mine. I flatten the receipt against the handle.',
   'CNX baggage claim · receipt '+ticket,['Tag '+ticket,'Tag '+other,'Whichever comes first'],0,'Read the number under the blue arrow. The other case belongs to someone else.','Jing matches the tag inside the baggage hall. The other owner laughs. “Same suitcase. Different pitch.”',{hint:['Check the last two digits against the claim stub.','Pim’s diagram shows where the number sits. Look for '+ticket+'.']})
  ].map(s=>({...s,voice:staff?'Jord':'Jing'}))};
 }
});
