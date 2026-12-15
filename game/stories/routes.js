// Each episode has six scene cards, two role cards and one obtainable through a trade.
// The animation, screens, unlocks and inventory live outside the dialogue files.
const beat=(sign,title,line,clue,options,ok,miss,win,extras={})=>
 ({sign,title,line,clue,options,ok,miss,win,...extras});
const episodes=[{
 title:'Paper Wings', from:'BKK',to:'SIN',location:'Suvarnabhumi',roles,cards,rare:rarities,
 hook:'Dao is afraid to fly. Her big sister Mali promises to take a tiny paper plane to Singapore first. Can you get them both aboard?',
 trade:['Kit · Plane spotter','One to keep, one to trade','“I’ll trade my plane spotter card for a spare. I sketched the airport train route on the back.” Dao collects cards too.','Trade for Kit’s map','Save the spare for Dao'],
 endings:[['A seat for Dao','I tuck the spare card into the fold and send Dao the photo. “The spare is yours.” Three dots appear. “Can I have the window seat next time?”'],
 ['A map for two','I send Kit’s train map with the photo. Dao texts back, “I thought planes were the scary part. Can we ride the train together next time?”']],
 run({staff}){
  const flight=staff?261:216;
  const scenes=script(staff,flight,staff?216:261,staff?'S121':'S108');
  scenes[4].hint=['Nok circled AT '+flight+'. Follow that row, even if D4 looks familiar.','Kit points to S101–S128 and the train to SAT-1.'];
  scenes[4].highlight=staff?0:1;
  return {flight,scenes};
 }
}];
