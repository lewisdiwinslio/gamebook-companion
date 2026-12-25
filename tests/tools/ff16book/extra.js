module.exports = v => { if(!v||v.t!=='fn')return [];
 switch(v.f){ case 'cycStart':return ['206','91','29']; case 'cyc':case 'cycChk':return ['311']; case 'final':return ['50','100','150','200','250','300','350','400'];
 case 'ogre':return ['370','323']; case 'wild':return ['101','37']; case 'bet':return v.set==='B'?['321','348','362','73']:['118','131','106','73']; case 'recruitDie':return ['180'];
 case 'cf0':return v.esc?[String(v.esc)]:[]; case 'recruit':return v.to?[String(v.to)]:[]; case 'r3st':return [String(v.y),String(v.n)]; } return []; };
