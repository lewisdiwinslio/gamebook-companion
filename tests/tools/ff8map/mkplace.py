import json
own=json.load(open('/tmp/ff8/own.json'))
# key, name, x, y, kind, clearing-number (or None) , extra sections
C={
 '1':('The first clearing, where three trails meet',5.6,14.8,'cross'),
 '3':('A clearing where three paths meet',9.6,7.6,'cross'),
 '4':("The Master of Wolves' log house",3.6,13.0,'hut'),
 '5':('The clearing of the old battle',5.6,9.4,'skull'),
 '6':('The Dire Beast',1.6,11.2,'beast'),
 '7':("The Giant's clearing",9.6,1.2,'beast'),
 '8':('The Master of Frogs',9.6,11.2,'pondsm'),
 '9':("The Thief's glade",5.6,7.6,'bigtree'),
 '10':("The Brigands' meeting-place",1.6,3.0,'camp'),
 '11':('The Antherica bush',9.6,-0.4,'bush'),
 '12':('The hollow log',7.6,13.0,'log'),
 '13':('The Scorpions',7.6,7.6,'crab'),
 '14':('The Mistress of Birds',1.6,7.6,'fly'),
 '15':("The Will-o'-the-wisp",3.6,1.2,'light'),
 '16':("The Eagle's nest",7.6,3.0,'bigtree'),
 '17':('The Master of Spiders',7.6,11.2,'tent'),
 '18':('The Sword Trees',3.6,11.2,'copse'),
 '19':('The Ranger',5.6,-0.4,'rocks'),
 '20':('The cliff over the river',5.6,6.0,'hill'),
 '21':('The healing pool',11.6,7.6,'pond'),
 '23':('The Fear Flowers',1.6,9.4,'garden'),
 '24':('The Crab Grass',7.6,9.4,'bush'),
 '25':('The Pool Beast',9.6,13.0,'poolx'),
 '26':('The Swamp Orcs',9.6,9.4,'camp'),
 '27':('The Master of Gardens',7.6,-0.4,'garden'),
 '28':('The Slime',3.6,3.0,'slime'),
 '29':('The Unicorn',3.6,9.4,'beast'),
 '30':('The Quicksand',9.6,3.0,'quick'),
 '32':('The Giant Scorpion and the Dwarf',5.6,3.0,'crab'),
 '33':('The bank of the Foulbrood River',3.6,6.0,'shore'),
 '34':('The deep stream',3.6,11.2+1.8*0,'water'),
 '35':('The great stone bridge',7.6,5.0,'bridge'),
}
C['34']=('The deep stream',3.6,13.0-0.0,'water')
# 34 sits between the Sword Trees (11.2) and the Master of Wolves: move the log house south
C['4']=("The Master of Wolves' log house",3.6,14.8,'hut')
C['1']=('The first clearing, where three trails meet',5.6,14.8,'cross')
EXTRA={
 'x_cross':('A crossing of paths',5.6,1.2,'cross',['121']),
 'x_mist':('The swamp mist',3.6,7.8,'whirl',['94']),
 'x_wisp':("Following the Will-o'-the-wisp",2.4,0.4,'light',['72','24','249']),
 'x_will':('Willowbend',1.6,-2.0,'village',['280','355','395','78','289','116','236','150','186']),
 'x_edge':('The southern edge of the swamp',5.6,16.4,'sign',['9','208','159','3','296']),
 'x_tav':('The tavern in Fenmarge',5.6,18.2,'tavern',['1','48','95','122','240','205','155','272']),
 'x_sel':("Selator's house",3.6,19.2,'hut',['335','96','371','6','52','175']),
 'x_poom':("Poomchukker's house",7.6,19.2,'bighouse',['27','2','49','173','56','8','141','158','316','341','327','372','100']),
 'x_grim':("Grimslade's tower",10.0,16.6,'tower',['255','40','50','4','97','123','284','156','241','193','326','98','225','140','315','51','222','174','206','226','54','109','285','7','266','207','194','99','242','124','256','57','274','351','365','385','375','298','340','349','358','373','5','297','273','139']),
 'x_road':('The highway from the east',10.4,19.0,'cross',['start']),
}
out=["# Scorpion Swamp: laid out from the book's own directions. Every path keeps its general direction (the book's mapping",
"# rules), so leaving a clearing by its south path enters the next from the north. North of the Foulbrood River: the",
"# Brigands, the Slime, the Will-o'-the-wisp, the crossing of paths, the Ranger, the Master of Gardens and the Antherica",
"# bush to his east, the Giant, the Quicksand, the Eagle's nest and the Giant Scorpion, with Willowbend beyond. The great",
"# stone bridge crosses the river; south of it lie the cliff, the river bank, the Thief, the Scorpions, the clearings of",
"# the battle, the Crab Grass and the Orcs, the Master of Frogs, the Spiders, the hollow log, the Pool Beast, the Unicorn,",
"# the Fear Flowers, the Mistress of Birds, the Sword Trees, the Dire Beast, the stream and the Master of Wolves; and the",
"# first clearing on the southern edge, with Fenmarge and Grimslade's tower to the south.",
"TITLE='Scorpion Swamp'","STYLE='island'","LANDLOCK=True","U=56","PAD=0.6","P={}",
"def pl(k,name,x,y,kind,secs): P[k]=(name,x,y,kind,secs)"]
for c,(nm,x,y,kd) in C.items():
  ss=own.get(c,[])
  out.append(f"pl('c{c}',{nm!r},{round((x+0.6)*1.4,2)},{round(y+2.6,2)},{kd!r},{ss+(['30','321'] if c=='20' else ['180'] if c=='10' else [])!r})")
for k,(nm,x,y,kd,ss) in EXTRA.items():
  out.append(f"pl({k!r},{nm!r},{round((x+0.6)*1.4,2)},{round(y+2.6,2)},{kd!r},{ss!r})")
open('/tmp/ff8/map/places.txt','w').write('\n'.join(out)+'\n'+open('/tmp/ff8/map/tailplace.py').read())
print(len(out))
