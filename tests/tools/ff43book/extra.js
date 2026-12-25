module.exports = v => { if(!v||v.t!=='fn')return [];
 const M={rnd42:['226','284'],skel6:['104','159'],z379:['188','384'],w379:['188','384'],bet137:['387','248'],bet137b:['387','248'],wrestle:['347','227'],wrR:['347','227'],
 thrFight:['152','92'],sb:['267'],golemFight:['276','316'],lotNight:['386'],mortisDam:['145','253','400'],mortis:['400'],charm:['253'],charmGo:['69','98','84','338'],
 shop64:['34','135','273'],shop105:['333','165'],alarmRoll:['222','133'],alarm377:['76','315']};
 if(v.f==='lotFight') return v.set==='kando'?['257']:v.rounds?['386','363']:['386'];
 return M[v.f]||[]; };
