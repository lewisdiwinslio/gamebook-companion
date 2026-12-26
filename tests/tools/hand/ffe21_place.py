# Eye of the Dragon: the labyrinth under the woodcutter's hut in Darkwood Forest, laid out from the book's own text.
# The steps go down from the hut to the first junction. The left-hand way ends at the oak door, and beyond it a chain of
# rooms (the mirror, the pool, the Medusa, the Queen of Spades, the kitchen, the Goblin) runs to the room of golden
# footprints. The right-hand way passes the art gallery and Thomas Cornpepper's shop to a fork: one way past the sun door
# and the torture chamber to the bridge over the Ghoul's pit, the junction beyond, the Snake Witch, the Ogre and the
# fountain, throne and Troll on the way to the river; the other past the pit and the Giant Spider's lair, the
# breastplates, the cage, the green room, the skeleton arches and the red door to the T-junction by the sand pit.
# Beyond it lie the Uglukk Orcs' cavern, Littlebig's cell, the Evil Wizard, the old man's junction, the store room and the
# misty passage, Pia's Potions, the thieves and the dwarf den, the fallen warrior, the cellars, the cave of the Gigantus,
# the hall of swords, the bones corridor, the white star, Lo Lo Mai, the room of cobwebs, the Doppelganger, the Black
# Dragon's lair, the wall of weapons and the golden dragon.
TITLE='Eye of the Dragon'
STYLE='dungeon'
U=62
P={}
SX=1.4
def pl(k,name,x,y,kind,secs): P[k]=(name,round(x*SX,3),y,kind,[str(s) for s in secs])
pl('hut','The woodcutter’s hut',0,24.2,'hut',['start',1,311])
pl('j69','The foot of the steps',0,22.6,'stairs',[69,288])
# the left-hand way
pl('oak186','The oak door',-2,22.6,'cross',[186,389])
pl('mirror','The mirror room',-4,22.6,'hmirror',[26,51,41,258])
pl('pool','The pool room',-6,22.6,'pond',[243,15,369])
pl('c322','The windowed door',-8,22.6,'cross',[322])
pl('medusa','The Medusa’s room',-9.6,22.6,'statue',[158,210,297,377])
pl('c281','The dark oak door',-8,21.0,'cross',[281])
pl('queen','The playing-card room',-9.6,21.0,'roomx',[6,129])
pl('c112','The scratching door',-8,19.4,'cross',[112])
pl('kitchen','The disused kitchen',-9.6,19.4,'hkitchen',[79,229,32])
pl('c336','The iron door',-8,17.8,'cross',[336])
pl('goblin','The Goblin’s room',-9.6,17.8,'roomx',[293,146])
pl('foot','The golden footprints',-8,16.2,'circle',[173,302,103])
# the right-hand way
pl('c88','The humming door',2,22.6,'cross',[88])
pl('gallery','The art gallery',2,24.2,'roomx',[119,196,348,218])
pl('c236','Cornpepper’s door',4,22.6,'cross',[236])
pl('shop','Cornpepper’s shop',4,24.2,'shop',[329])
pl('c262','The arrow trap',6,22.6,'mark',[262])
pl('j59','The fork in the corridor',8,22.6,'cross',[59])
# left at the fork
pl('sun250','The sun door',8,21.0,'cross',[250])
pl('white','The white room',9.6,21.0,'roomx',[176,383])
pl('c204','The dilapidated doorway',8,19.4,'cross',[204])
pl('torture','The torture chamber',6.4,19.4,'htort',[64,131])
pl('cell215','The prison cell',4.8,19.4,'jail',[215,29,272])
pl('c317','The narrow bridge',8,17.8,'bridge',[317])
pl('ghoul','The Ghoul’s pit',9.6,17.8,'pit',[362,155])
pl('j193','The junction',8,16.2,'cross',[193])
pl('c54','The chanting door',6.4,16.2,'cross',[54])
pl('witch','The Snake Witch',6.4,14.6,'hlab',[254,95,241,12,182,57,352,17,115,201,357,226,71,39,268,100])
pl('ogre323','The Ogre’s cave',4.8,16.2,'cave',[323,274,23,80,319])
pl('c139','The solid oak door',3.2,16.2,'cross',[139,365])
pl('room381','The pendant room',3.2,14.6,'roomx',[381,239,62])
pl('fountain','The Hag fountain',8,14.6,'fountain',[20,340])
pl('throne','The throne of skulls',8,13.0,'chair',[136,170])
pl('c9','The rodent door',8,11.4,'cross',[9])
pl('troll','The Troll’s room',6.4,11.4,'bones',[211,359,43])
pl('river','The underground river',8,9.8,'river',[166,188,398])
# right at the fork
pl('pit124','The pit and the rope',10,22.6,'pitx',[124,74,306,190])
pl('spider','The spider’s pit',10,24.2,'pit',[55,105,21,179])
pl('c98','The left-hand door',12,22.6,'cross',[98])
pl('breast','The breastplates',12,24.2,'roomx',[167,3,37])
pl('c151','The door of cries',14,22.6,'cross',[151])
pl('cage','The cage room',14,24.2,'hcage',[225,10,372,163,107,83])
pl('c116','The iron gate',16,22.6,'cross',[116])
pl('green','The green room',16,24.2,'hplants',[343,395,278])
pl('arches','The skull archways',18,22.6,'bones',[142,403,246,207,45,309,121,90,331,222,385])
pl('c134','The red door',20,22.6,'cross',[134])
pl('red374','The room of the voice',20,24.2,'roomx',[374,153,109,264,283])
pl('j65','The chalk T-junction',22,22.6,'cross',[65,144])
pl('j387','The sand-pit junction',22,21.0,'cross',[387])
pl('sandpit','The sand-filled cavern',20.4,21.0,'floor',[290,367,47,327,165,198,260,315,338])
pl('arrows','The chalk circle',22,19.4,'mark',[248,350])
pl('lair','The Niblicks’ lair',20.4,19.4,'hstore',[8,231,295,86,184,391,345,270,93])
pl('c304','The eating door',24,22.6,'cross',[304])
pl('uglukk','The Uglukk cavern',24,24.2,'cave',[111,285,313,28,161,334,213,223,379,147,299,127,149,252,67,24])
pl('c76','The sleeping chair',26,22.6,'chair',[76,5])
pl('c220','The blood-trail door',28,22.6,'cross',[220])
pl('cell277','Littlebig’s cell',28,24.2,'jail',[277])
pl('c307','The dart trap',30,22.6,'mark',[307,77,174])
pl('c234','The hole in the wall',33.2,22.6,'hole',[234,101])
pl('barrel','The barrel',34.8,22.6,'chest',[202,50,118,392,228,19])
pl('c354','The Evil Wizard',31.6,20.6,'mark',[354,320,177,96,138,52,333,267,397,216,132,81,113,72,171])
pl('j291','The old man’s junction',31.6,18.8,'chair',[291,30,56,279,160,195,371,232,140,122,342,61,363,91,275])
pl('c169','The stone coffin',29.6,18.8,'casket',[169,35,399,205,208])
pl('c156','The iron lever',27.6,18.8,'mark',[156,366,300])
pl('c44','The falling ceiling',25.6,18.8,'mark',[44,33,316])
pl('c255','The rough hole',23.6,18.8,'hole',[255])
pl('cave303','The old prison cave',23.6,17.2,'cave',[303])
pl('c108','The new passageway',21.6,18.8,'mark',[108])
pl('c224','The hooded figure',21.6,16.8,'mark',[224])
pl('thieves','The thieves',20.0,16.8,'person',[99,382])
pl('den','The dwarf den',21.6,15.2,'hrooms',[368,123])
pl('c330','The fallen warrior',21.6,13.6,'bones',[330,143,271,63,102,114,16,245,181,82,332,358])
pl('c212','The trapdoor',21.6,12.0,'cross',[212])
pl('cellar','The Verminspawn’s cellar',23.2,12.0,'slime',[197,87,172,380,230])
pl('glass','The glass ball',24.8,12.0,'crystal',[104,386,68,324,292,351,217,402,130])
pl('cave266','The enormous cave',26.4,12.0,'cave',[7,183,266,133,46])
pl('pools','The sparkling pool',28.0,10.8,'pond',[199,150])
pl('zombies','The cavern of the Zombies',28.0,9.2,'necro',[301,58,310,78,164,339,178,287,117,328])
pl('far376','The foot of the staircase',26.4,8.4,'stairs',[376,40])
pl('pit219','The bamboo ladder',26.4,6.8,'pit',[219,394,135,282,247])
pl('rope4','The hanging rope',28.0,6.8,'shaft',[4,406,73,388,125,22,314])
pl('alcove318','The alcove door',24.0,8.4,'cross',[318,344,159,276,259,296,189])
pl('c355','The clashing door',21.6,10.4,'cross',[355])
pl('swords','Floresto’s hall of swords',20.0,10.4,'hhall',[42,13,152,187,145,347,27,401,263])
pl('bones','The bones',21.6,8.4,'bones',[94,238,253,404])
pl('corner','The corner',21.6,6.8,'mark',[92,206,191,66,370])
pl('j308','The white star',21.6,5.2,'cross',[308])
pl('whisper','The whispering box',20.0,5.2,'roomx',[154,25])
pl('soup','The soup room',23.2,5.2,'htable',[284,240,89])
pl('lolo','Lo Lo Mai’s room',23.2,3.6,'person',[312,294,249,235,162,75,110])
pl('c396','The painted doors',21.6,2.4,'cross',[396])
pl('cobweb','The room of cobwebs',21.6,0.8,'hdark',[141,257,273,384,168,221,349,148,289,326,31])
pl('blue53','The portraits',19.8,1.0,'hdress',[53,373,407])
pl('c70','The chalk warning',19.6,2.4,'mark',[70,209])
pl('dopp','The Doppelganger’s cavern',21.6,-0.8,'cave',[405,97,360,261,341,60,364])
pl('c233','The dark tunnel',20.0,-0.8,'mark',[233])
pl('dragon','The Black Dragon',18.4,-0.8,'cave',[242,120,305,137,194,335,203,269,337])
pl('weapons','The weapons in the wall',16.8,-0.8,'mark',[378,175,227,14,34,85,192,325,390,298,353,214,128,2,18,106,157,280,251,321,38])
pl('treasure','The golden dragon',15.2,-0.8,'statue',[185,84])
pl('ledge','The hillside ledge',13.6,-0.8,'rocks',[49,400])
pl('c286','The Store Room door',33.2,18.8,'cross',[286,180])
pl('store','The Store Room',34.8,18.8,'store',[361,36,256,48,375])
pl('c346','The cold passage',33.2,17.2,'mark',[346])
pl('slime237','The Death Slime',34.8,17.2,'slime',[237,356])
pl('cyclops','The Cyclops',33.2,15.6,'mark',[126,200])
pl('pia','Pia’s Potions',34.8,15.6,'hlab',[393,11,244])
pl('c265','The right-hand passage',27.0,14.6,'mark',[265])
POINTS={'j277':(31.6*SX,22.6),'w308':(21.6*SX,4.0)}
L=lambda ch:('',ch,'lane')
D=lambda a,b:('',[a,b],'door')
ROADS=[
 L(['hut','j69']), L(['j69','oak186']), D('oak186','mirror'), L(['mirror','pool','c322','c281','c112','c336','foot']),
 D('c322','medusa'), D('c281','queen'), D('c112','kitchen'), D('c336','goblin'),
 L(['j69','c88','c236','c262','j59']), D('c88','gallery'), D('c236','shop'),
 L(['j59','sun250','c204','c317','j193']), D('sun250','white'), D('c204','torture'), D('torture','cell215'), D('c317','ghoul'),
 L(['j193','c54','ogre323','c139']), D('c54','witch'), D('c139','room381'),
 L(['j193','fountain','throne','c9','river']), D('c9','troll'),
 L(['j59','pit124','c98','c151','c116','arches','c134','j65']), D('pit124','spider'), L(['spider','c98']), D('c98','breast'), D('c151','cage'), D('c116','green'), D('c134','red374'),
 L(['j65','j387','arrows']), L(['j387','sandpit']), D('arrows','lair'),
 L(['j65','c304','c76','c220','c307','j277','c234','barrel']), D('c304','uglukk'), D('c220','cell277'),
 L(['j277','c354','j291','c169','c156','c44','c255','c108','c224','den','c330','c212','c355','bones','corner','j308']),
 D('c255','cave303'), L(['c224','thieves']), D('den','c330'),
 D('c212','cellar'), D('cellar','glass'), L(['glass','cave266','pools','zombies','far376','alcove318']), L(['far376','pit219','rope4']),
 D('alcove318','bones'), D('c355','swords'),
 L(['j308','whisper']), L(['j308','soup']), D('whisper','w308'), L(['w308','soup']),
 D('soup','lolo'), L(['lolo','c396','c70']), D('c396','cobweb'), D('c396','blue53'),
 L(['cobweb','dopp','c233','dragon','weapons','treasure','ledge']),
 L(['j291','c286','c346','cyclops']), D('c286','store'), L(['c346','slime237']), D('cyclops','pia'), L(['cyclops','c265','c224']),
]
JUMPS={('103','215'),('302','69'),('365','105'),('365','179')}
FORCE_JUMPS=JUMPS
LABEL_OFF=24
LABEL_POS={'c262':(0,-22,'middle'),'c322':(0,-22,'middle'),'queen':(0,30,'start'),'medusa':(0,30,'start'),'kitchen':(0,30,'start'),'goblin':(0,30,'start'),'c281': (0, -22, 'middle'), 'c112': (0, -22, 'middle'), 'c116': (0, -22, 'middle'), 'c134': (0, -22, 'middle'), 'c304': (0, -22, 'middle'), 'c286': (0, -22, 'middle'), 'cellar': (0, 30, 'middle'), 'glass': (0, -22, 'middle'), 'c396': (0, 30, 'middle'), 'c70': (0, -22, 'middle'), 'dragon': (0, 30, 'middle'), 'weapons': (0, -22, 'middle'), 'treasure': (0, 30, 'middle'), 'store': (0, 30, 'middle'), 'pia': (0, 30, 'middle'), 'cyclops': (0, -22, 'middle'), 'barrel': (0, -22, 'middle'), 'c234': (0, 30, 'middle'), 'j291': (0, 30, 'middle')}
PAD=1.4
PLACES={k:(v[0],v[1],v[2],v[3]) for k,v in P.items()}
WHERE={}
def build_secs(key):
    import json
    S_=json.load(open(f'/tmp/dm/{key}.spec.json'))
    secs={k:[str(s) for s in v[4]] for k,v in P.items()}
    seen={}
    for k,ss in secs.items():
        for s in ss:
            if s in seen: print('TWICE',s,seen[s],k)
            seen[s]=k
    miss=[s for s in S_['sections'] if s not in seen and s not in S_.get('stay',[])]
    if miss: print('UNPLACED',miss)
    extra=[s for s in seen if s not in S_['sections']]
    if extra: print('NOSUCH',extra)
    return secs
if __name__=='__main__':
    build_secs('ffe21')
