module.exports = v => { if(!v||v.t!=='fn')return [];
 const M={bet86:['43','54'],bet94:['162','54'],bet13:['175','54'],bet54:['115','30'],offer151:['94','30'],stam4b:[],ifHurt:[],
 mand17:['197'],mand17b:['197'],mand17c:['197'],swRoll:['8','394','259','183','245'],sw8b:[],throwGold:['199','57','389'],read16:[],guards20:['199','164'],guard392:['199','100'],swPick:['8','394','259','183','245'],final73:['8','394','259','183','245','171','249'],
 voivodSpear:['303','400'],spearLife:['400'],kal167:['320'],kal307:['320'],kalEnd:['320'],crom290:['63','135','160'],cult283:['343'],cult283b:['343'],ropes246:['261','309'],undead364:['73'],maho357:['135','160'],mahoOut:['135','160'],
 hag379:['353'],behemoth:['329'],skull:['329'],replica:['255','315'],ropeTry:['309'],ropeCut:['261'],thrown:['199','57','389'],pay373:['92'],paid373:['349','44','92'],
 eastGate:['145','208'],gateRush:['145','208'],karn282:['229','388','215'],hunt215:['229','41'],hunt388:['229','41'],hunt:['41','229'],sw8:['335','223'],sw394:['335','223'],sw259:['335','223'],sw183:['335','223'],sw245:['335','223']};
 const o=[...(M[v.f]||[])]; if(v.f==='stam4'||v.f==='stam4b'||v.f==='ifHurt'){ for(const k of ['y','n']){ const x=v[k]; if(typeof x==='number'||typeof x==='string') o.push(String(x)); } } if(v.f==='swRoll'&&typeof v.back==='number')o.push(String(v.back)); return o; };
