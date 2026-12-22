# City of Terrors, the City of Gull, laid out from the book's own directions:
# the city square with the hotel; the Rogue Route north to the Black Dragon Tavern; the Dark Way east past
# Madame Chayalla's to the Range Sea Road and on to the Archer's Guild; the Range Sea Road north to the dark alley
# and Marek the Master Rogue's house, south to Peril Street, the docks and the Netmaster's amphitheatre;
# Peril Street west to the Wilderness Road and out to the Sheik's tent; the Wilderness Road south out of town to the
# Stalker's cave, with a path into the brush to Scycor the Healer; the Ranger Road west past the Temple of the Blue
# Beetle and the orc house to the direction sign and the edge of town, where a wilderness path runs south and the
# ogres have their cave.
PLACES = {
 'square':   ('City square', 0.0, 0.0, 'plaza'),
 'hotel':    ('Hotel', 0.9, -0.75, 'inn'),
 'tavern':   ('Black Dragon Tavern', 0.0, -2.6, 'tavern'),
 'oldbld':   ('Old building', -1.5, -2.9, 'house'),
 'cat':      ("Madame Chayalla's", 1.9, 0.8, 'house'),
 'rsdw':     ('Range Sea Road and the Dark Way', 3.6, 0.0, 'cross'),
 'archers':  ("Archer's Guild", 5.3, -0.75, 'guild'),
 'alley':    ('Dark alley', 3.6, -2.0, 'alley'),
 'roadside': ('Road to the Master Rogue', 3.6, -3.3, 'road'),
 'glen':     ('Glowing glen', 2.2, -3.9, 'glen'),
 'rogue':    ("Marek the Master Rogue's house", 3.6, -4.7, 'house'),
 'rsps':     ('Range Sea Road and Peril Street', 3.6, 2.0, 'cross'),
 'docks':    ('Your ship', 5.6, 2.0, 'ship'),
 'net':      ("The Netmaster's amphitheatre", 3.6, 3.15, 'arena'),
 'wrps':     ('Wilderness Road and Peril Street', 0.0, 2.0, 'cross'),
 'healer':   ('Scycor the Healer', 1.9, 4.3, 'house'),
 'cave':     ("The Stalker's cave", 0.0, 6.0, 'cave'),
 'temple':   ('Temple of the Blue Beetle', -1.8, 0.75, 'temple'),
 'orcs':     ('The orc house', -3.0, -0.85, 'hall'),
 'sign':     ('Direction sign', -3.2, 0.0, 'sign'),
 'fork':     ('Wilderness path', -5.4, 0.0, 'cross'),
 'ogres':    ("The ogres' cave", -6.9, -1.1, 'cave'),
 'sheik':    ("The Sheik's tent", -5.4, 3.3, 'tent'),
 'tower':    ("Biorom's tower", -6.6, -3.6, 'tower'),
}
ROADS = [  # name, the places it runs through in order, kind
 ('Rogue Route', ['square','tavern'], 'street'),
 ('Dark Way', ['square','rsdw','archers_st'], 'street'),
 ('Range Sea Road', ['rogue','roadside','alley','rsdw','rsps','net'], 'street'),
 ('Peril Street', ['rsps','wrps','wgate2','sheik'], 'street'),
 ('Wilderness Road', ['square','wrps','sgate','cave'], 'street'),
 ('Ranger Road', ['square','sign','wgate','fork'], 'street'),
 ('', ['fork','sheik'], 'path'), ('', ['fork','ogres'], 'path'), ('', ['wrps','healer'], 'path'),
 ('', ['roadside','glen'], 'path'), ('', ['rsps','docks'], 'quay'),
]
# extra points the roads pass through (not places you visit)
POINTS = {'archers_st': (5.9, 0.0), 'wgate': (-4.3, 0.0), 'wgate2': (-4.3, 2.0), 'sgate': (0.0, 3.7)}
# buildings beside a street: which street point they open onto
DOORS = {'hotel':'square','cat':(1.7,0.0),'archers':(5.3,0.0),'temple':(-1.8,0.0),'orcs':(-3.0,0.0),'oldbld':'tavern','tavern':'tavern','net':'net'}
WALL = [(-4.3,-5.6),(6.4,-5.6),(6.4,3.7),(-4.3,3.7)]
GATES = [(0.0,3.7),(-4.3,0.0),(-4.3,2.0)]
SEA_X = 6.6
# where each part of the book happens (the guide's places, by the names in the guide)
WHERE = {
 'Arrival':'square','Directions':'tavern','City square':'square','Black Dragon':'tavern','Poker game':'tavern','Arm-wrestling':'tavern','Orcs thrown out':'tavern',
 'Old building':'oldbld','Orc army':'oldbld','Cat woman':'cat','Tiger door':'cat',"Chayalla's treasure":'cat',
 'Range Sea Road':'rsdw',"Archers' Guild":'archers',"Archers' trap":'archers','Bow shop':'archers','Back way':'archers',
 'Dark alley':'alley',"Barth's stab":'alley','Men by the road':'roadside','Jackal guard':'roadside','Tossed away':'roadside','Gods dismayed':'glen',"Ran's plan":'glen',
 "Rogue's house":'rogue',"Marek's back door":'rogue','Lightning gem':'rogue',"Marek's peace":'rogue','Three doors':'rogue','No gravity room':'rogue','Ledge trap':'rogue',
 'The docks road':'rsps',"Netmaster's ring":'net','Peril Street':'wrps','Wilderness road':'wrps',"Healer's aide":'healer','Lost hand':'healer',
 'Cave mouth':'cave','The Stalker':'cave',"Coward's curse":'cave',
 'Beetle Temple':'temple','Temple balcony':'temple','Dark stairs':'temple','Treasure room':'temple','Carved column':'temple','Beetle blood':'temple',
 'Orc house':'orcs','Climbing wall':'orcs','House assault':'orcs','Voice in brush':'orcs','Cial River':'orcs',
 'Ranger Road':'sign','Road fork':'fork','Ralf the ogre':'ogres','Ogre meeting':'ogres','Ogre army':'ogres','Ogre cave':'ogres',
 "Sheik's tent":'sheik',"Sheik's brother":'sheik','Voice in the dark':'sheik','Wrong bedroom':'sheik','Torches':'sheik','Light goes out':'sheik','Hand cut off':'sheik',
 'Biorom':'tower',"Biorom's duel":'tower','Run for the gate':'tower',
}
