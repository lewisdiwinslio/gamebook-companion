import json
X=json.load(open('/tmp/xp.json'))
# which moves between a plan and the map (or between two plans) are walks, by the book's own words; the rest are real
# jumps (captured, knocked out, fallen, swept away, dreamt, by magic or a misprint) and stay dotted
WALK={
 'cr1':[0,2,3,4,5,7,9],
 'ff10':[0,1,2,3,4,6,7,8,9,10,11,12,13,15,16,18,20,21,22],
 'ff24':[0,1,2,3,6,7,9],
 'ff2':[0,5,7,9],
 'ff7':[0,1,2],
 'ff9':[0,1,2],
 'fl1':[0,1,2,3,4,5,6,7,8,12,14,15,16,17,18,19,21,22,23,25,27,28,29,30,31,33,34,35,37,44,45],
 'gd1':[0,1,2,3,4,6],
 'gq1':[1,2,4],
 'lw1':[0,3,4],
 'lw2':[0,1,2,3,4,5,6,7,8,9,10,11,12],
 'lw3':[1,2],
 'wot1':[0,1,2,3,4,5,6,7,9,10,12,13,14],
}
out={k:[(X[k][i][0],X[k][i][1]) for i in v] for k,v in WALK.items()}
out['cr2']=json.load(open('/tmp/cr2/map/xpairs.json'))+[['l_lair','r_thread'],['l_lair','r_dust']]  # every move between the plans of At the Court of King Minos is a walk
out['cr3']=json.load(open('/tmp/cr3/map/xpairs.json'))  # every move between a plan and the map is a walk or a sail, but for the knock on the head on the road to Thebes
out['wot2']=json.load(open('/tmp/wot2/map/xpairs.json'))  # every move between a plan and the map is a walk or a swim, but the fall into the goblin tunnel and the whirlpool
out['wot3']=json.load(open('/tmp/wot3/map/xpairs.json'))  # walks into the Ring, the city and the cemetery; the mind's journeys to the spirit plane are jumps
out['wot4']=json.load(open('/tmp/wot4/map/xpairs.json'))    # walks out of the city, into the Ryu and down from it to the shores of the Inner Sea
out['wot5']=json.load(open('/tmp/wot5/map/xpairs.json'))  # every move between a plan and the map is a walk or a journey; the misprint at 213, 263 and 283 is a jump
out['wot6']=json.load(open('/tmp/wot6/map/xpairs.json'))  # every move between a plan and the map is a walk, a ride or a journey on foot
out['gq2']=json.load(open('/tmp/gq2/map/xpairs.json'))  # the tunnel from the ruined tower, the back doors into the fog, and the way into the Cavern are walks; Merlin's magic, the shimmering doorway and the machine are jumps
with open('/tmp/hand/exits.py','w') as f:
    f.write('# Moves into and out of a plan that are walks (drawn as roads to the edge of the plan, with an arrow).\n# Every other move between places with no road is a real jump, drawn dotted.\nWALK_EXITS='+json.dumps(out,indent=0).replace('[\n','[').replace('\n]',']')+'\n')
print(sum(len(v) for v in out.values()))
