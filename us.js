/* American spelling for everything the app shows. The guides keep their internal names (so saved games and lookups
   never change); this turns British spellings into American ones in the text on screen, map labels included.
   Names from the books stay as the books print them (Greystaff, Harbour Street, the Green Sceptre, book titles). */
(function(root){
  const W = {
    armour:'armor', armours:'armors', armoured:'armored', armourer:'armorer', armourers:'armorers', armoury:'armory', armouries:'armories',
    grey:'gray', greys:'grays', greyish:'grayish', greyer:'grayer', greyest:'grayest', greying:'graying', greyness:'grayness',
    colour:'color', colours:'colors', coloured:'colored', colourful:'colorful', colourless:'colorless', colouring:'coloring', multicoloured:'multicolored', discoloured:'discolored',
    honour:'honor', honours:'honors', honoured:'honored', honourable:'honorable', honourably:'honorably', dishonour:'dishonor', dishonoured:'dishonored', dishonourable:'dishonorable',
    favour:'favor', favours:'favors', favoured:'favored', favourable:'favorable', unfavourable:'unfavorable', favourite:'favorite', favourites:'favorites', disfavour:'disfavor',
    labour:'labor', labours:'labors', laboured:'labored', labouring:'laboring', belabour:'belabor', belabours:'belabors',
    humour:'humor', vapour:'vapor', vapours:'vapors', valour:'valor', splendour:'splendor', clamour:'clamor', rumour:'rumor', rumours:'rumors', rumoured:'rumored',
    harbour:'harbor', harbours:'harbors', neighbour:'neighbor', neighbours:'neighbors', neighbouring:'neighboring', neighbourhood:'neighborhood',
    odour:'odor', odours:'odors', parlour:'parlor', vigour:'vigor', ardour:'ardor', behaviour:'behavior', endeavour:'endeavor', savour:'savor', savoury:'savory',
    rancour:'rancor', saviour:'savior', flavour:'flavor', flavours:'flavors', tumour:'tumor', candour:'candor', fervour:'fervor', glamour:'glamor',
    centre:'center', centres:'centers', centred:'centered', metre:'meter', metres:'meters', kilometre:'kilometer', kilometres:'kilometers', litre:'liter', litres:'liters',
    theatre:'theater', theatres:'theaters', sceptre:'scepter', sceptres:'scepters', spectre:'specter', spectres:'specters', sabre:'saber', sabres:'sabers',
    sombre:'somber', fibre:'fiber', fibres:'fibers', calibre:'caliber', lustre:'luster', meagre:'meager', manoeuvre:'maneuver', manoeuvres:'maneuvers', manoeuvred:'maneuvered',
    defence:'defense', defences:'defenses', defenceless:'defenseless', offence:'offense', offences:'offenses', pretence:'pretense', licence:'license',
    travelled:'traveled', travelling:'traveling', traveller:'traveler', travellers:'travelers', jewelled:'jeweled', jeweller:'jeweler', jewellers:'jewelers', jewellery:'jewelry',
    levelled:'leveled', levelling:'leveling', signalled:'signaled', signalling:'signaling', labelled:'labeled', fuelled:'fueled', duelled:'dueled', duelling:'dueling',
    modelled:'modeled', quarrelled:'quarreled', cancelled:'canceled', marvellous:'marvelous', channelled:'channeled', tunnelled:'tunneled', tunnelling:'tunneling',
    revelled:'reveled', shovelled:'shoveled', swivelled:'swiveled', unravelled:'unraveled', totalled:'totaled', dialled:'dialed', grovelling:'groveling', grovelled:'groveled',
    counsellor:'counselor', woollen:'woolen', snivelling:'sniveling', drivelling:'driveling', travelogue:'travelog', pummelled:'pummeled', pummelling:'pummeling',
    mould:'mold', moulds:'molds', mouldy:'moldy', moulded:'molded', mouldering:'moldering', smoulder:'smolder', smouldering:'smoldering', smouldered:'smoldered',
    plough:'plow', ploughs:'plows', ploughed:'plowed', gaol:'jail', gaols:'jails', gaoler:'jailer', gaolers:'jailers',
    whilst:'while', amongst:'among', learnt:'learned', draught:'draft', draughts:'drafts', draughtboard:'checkerboard', chequered:'checkered',
    cosy:'cozy', moustache:'mustache', skilful:'skillful', skilfully:'skillfully', wilful:'willful', fulfil:'fulfill', fulfils:'fulfills', enrol:'enroll', instalment:'installment',
    foetid:'fetid', mediaeval:'medieval', sceptic:'skeptic', sceptical:'skeptical', tyre:'tire', tyres:'tires', aluminium:'aluminum', programme:'program', pyjamas:'pajamas',
    practise:'practice', practised:'practiced', practising:'practicing', practises:'practices'
  };
  const IZE = /\b(real|recogn|organ|apolog|critic|memor|sympath|emphas|summar|material|dematerial|hypnot|mesmer|terror|vapor|pulver|immobil|neutral|util|civil|special|energ|magnet|demagnet|crystall|fossil|tantal|idol|agon|character|final|scrutin|theor|harmon|revital|colon|author|familiar|visual|legal|minim|maxim|priorit|symbol|stabil|steril|cauter|galvan|epitom|jeopard|ostrac|vandal|brutal|immortal|fertil|tranquil|normal|categor|computer|optim|mobil|anal|catal|caramel|mechan|ion|polar|paral|monopol|equal|vaporis|weatheris|plagiar)(is|ys)(e|es|ed|ing|ation|ations|er|ers|able)\b/gi;
  const KEEP = [/\bGrey(?=[a-z])/g, /\bGrey(?= [A-Z])/g, /\bHarbour (?:Street|Row|Bridge|Road|Lane|Gate)\b/g, /\bGreen Sceptre\b/g, /\bRohmer Theatre\b/g, /\bOlde Gaol\b/g,
    /\bStarship Traveller\b/g, /\bSpectrebane\b/g, /\bGrey Star\b/g];
  const RX = new RegExp('\\b(' + Object.keys(W).join('|') + ')\\b', 'gi');
  const TEST = new RegExp(RX.source + '|' + IZE.source, 'i');
  let titles = null;
  function keepList(){ if(titles) return titles; const B = root.BOOKS || {}; const t = new Set(); for(const k in B) if(B[k] && B[k].title) t.add(B[k].title);
    (root.LIB_TITLES || []).forEach(x => t.add(x)); titles = [...t].filter(x => TEST.test(x)).sort((a, b) => b.length - a.length); return titles; }
  const cas = (src, out) => src === src.toUpperCase() && src.length > 1 ? out.toUpperCase() : (src[0] === src[0].toUpperCase() ? out[0].toUpperCase() + out.slice(1) : out);
  function US(s){
    if(!s || !TEST.test(s)) return s;
    const hold = []; const mask = x => { hold.push(x); return '\u0001' + (hold.length - 1) + '\u0002'; };
    for(const t of keepList()) s = s.split(t).join(mask(t));
    for(const r of KEEP) s = s.replace(r, mask);
    s = s.replace(RX, m => cas(m, W[m.toLowerCase()]));
    s = s.replace(IZE, (m, a, b, c) => a + (b.toLowerCase() === 'ys' ? (b === 'YS' ? 'YZ' : 'yz') : (b === 'IS' ? 'IZ' : 'iz')) + c);
    return s.replace(/\u0001(\d+)\u0002/g, (m, i) => hold[+i]);
  }
  root.US_SPELL = US;
  root.US_SPELL_RESET = () => { titles = null; };
  if(typeof document === 'undefined' || !root.MutationObserver) return;
  const SKIP = {SCRIPT:1, STYLE:1, TEXTAREA:1, INPUT:1};
  function fix(n){ if(n.nodeType === 3){ const p = n.parentNode; if(p && SKIP[p.nodeName]) return; const v = n.nodeValue, u = US(v); if(u !== v) n.nodeValue = u; return; }
    if(n.nodeType !== 1 || SKIP[n.nodeName] || n.isContentEditable) return; const w = document.createTreeWalker(n, 4); let t; while((t = w.nextNode())){ const p = t.parentNode; if(p && SKIP[p.nodeName]) continue; const v = t.nodeValue, u = US(v); if(u !== v) t.nodeValue = u; } }
  function start(){ fix(document.body); new MutationObserver(ms => { for(const m of ms){ if(m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(fix); } }).observe(document.body, {childList:true, subtree:true, characterData:true}); }
  if(document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})(typeof window !== 'undefined' ? window : globalThis);
