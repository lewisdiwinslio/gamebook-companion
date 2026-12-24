# Bloodfeud of Altheus: where each place sits. Main map: north up, one unit = 40 px. Laid out from the book's own
# directions on a real map of Greece: the Argolid in the southwest, Corinth and the Isthmus, Megara, Eleusis and Attica
# to the east, Phocis and Boeotia in the north, the islands of the voyage to the southeast and Cythera to the southwest.
AO=(45.0,0.0)    # the city of Athens (a plan)
PO=(45.0,26.0)   # the palace of Aegeus and the plain outside the walls (a plan)
DO=(63.6,26.0)   # Hecate's chamber (a plan)
C={
 # Phocis: Delphi and the sacred plain
 'oracle':(2.6,1.6),'delphi':(6.4,3.0),'hostel':(9.0,5.4),'cirrha':(5.4,7.6),'pilgrims':(9.4,9.6),'hecate':(12.6,10.8),
 'hillside':(10.6,1.4),'roadfork':(14.6,2.6),
 # Boeotia
 'revels':(18.2,0.9),'deadbear':(18.4,4.6),'bear':(17.8,6.8),'thebes':(22.2,3.4),'thinn':(25.0,1.2),'thpalace':(28.2,2.6),'thbroad':(25.4,6.0),
 # Attica
 'acharnae':(26.2,10.4),'track':(22.6,11.6),'races':(30.2,10.6),'olive':(21.8,14.8),'athroad':(27.6,14.6),
 'marathon':(35.4,7.0),'bullplain':(38.8,9.6),'furies':(29.8,17.6),'piraeus':(27.0,20.2),
 # Eleusis and the Megarid
 'eleusis':(18.4,12.8),'megara':(14.2,13.8),'heratemp':(16.8,16.0),
 # the Isthmus
 'pagae':(8.8,12.4),'alley':(7.4,15.0),'corinth':(4.4,16.6),'cart':(9.6,17.8),'crommyon':(13.6,18.4),
 'crest':(5.4,20.2),'cenchr':(9.4,21.0),'beach':(12.6,21.0),'storm1':(15.6,24.0),'washed':(18.0,20.8),
 # the Argolid
 'cleonae':(2.4,21.6),'ford':(6.0,23.6),'mycenae':(2.0,26.0),'asclep':(11.4,24.8),'ambush':(8.8,25.2),'tavern':(8.8,28.6),
 'epid':(6.2,30.4),'skel':(3.6,28.6),'junct':(1.8,30.8),'procr':(4.4,32.4),'tiryns':(4.8,35.0),'aphhouse':(1.2,34.4),
 'wolf':(8.6,34.4),'path':(3.6,37.8),'troezen':(7.0,40.0),
 # the islands
 'ceos':(30.0,23.4),'cythnos':(33.2,26.6),'cyinn':(30.2,26.0),'cyinner':(35.6,28.8),'delos':(40.6,26.6),'melos':(29.6,31.8),
 'thera':(37.2,35.6),'cythera':(15.6,41.0),'aphpal':(12.6,43.4),'talos':(24.6,43.4),'crete':(33.4,45.0),
}
_A={'a_gate':(10.0,23.0),'a_stone':(3.0,19.0),'a_oldman':(10.0,19.6),'a_bard':(17.4,19.2),'a_sty':(6.6,16.4),'a_storm':(8.0,12.4),
 'a_cross':(7.2,8.6),'a_dog':(7.6,3.6),'a_deep':(11.4,7.4),'a_athena':(12.8,11.6),'a_slope':(16.0,9.6),'a_acrop':(16.2,5.4),'a_gatep':(19.8,3.4)}
_AP={'ab1':(21.4,13.0),'ab2':(21.6,2.6),'ab3':(12.6,2.0)}
_P={'p_kitch':(1.6,2.8),'p_cells':(1.6,9.4),'p_hall':(5.0,4.6),'p_study':(16.6,2.8),'p_bed':(13.6,6.4),'p_field':(9.4,14.4),'p_camp':(9.4,20.6)}
_D={'d_cham':(2.8,4.2),'d_corr':(2.8,8.8)}
POINTS={}
for D_,O in ((_A,AO),(_P,PO),(_D,DO)):
    for k,(x,y) in D_.items(): C[k]=(round(x+O[0],2),round(y+O[1],2))
for k,(x,y) in _AP.items(): POINTS[k]=(round(x+AO[0],2),round(y+AO[1],2))
