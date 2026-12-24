def(346, fn('sink'), roll('Save yourself: two dice; more than your Rank and you drown', 2, [], {cmp:'rank', yes:[{t:'roll', q:'Lose one die of Stamina', n:1, hurt:true, why:'the swim to shore', tbl:[[1, 6, A(453)]]}], no:[to(680)]}));
def(347, roll('The crowded road', 1, [[1, 2, [ep(-1, 'banged on the head')]], [3, 4, [note('Nothing happens.')]], [5, 6, [gold(10, 'a priest takes you for a beggar')]]]),
  ch('The road south of Caran Baru.', ['North to Caran Baru', 400], ['East into the Coldbleak Mountains', 474], ['South along the road', 387], ['West into the Forest of Larun', 47]));
def(348, item('golden net'), ch('Back at the Shadar Tor.', ['Take the road to Trefoille', 602], ['Take the road to Marlock City', 166]));
def(349, to(400));
def(350, heal('restored to life'), res(null), to(100));
def(351, ch('Lauria has an escape plan.', ['Go along with her plan', 662], ['Escape on your own', 565]));
def(352, to(308));
def(353, ep(-3, 'an arrow in the shoulder'), roll('Shot at as you climb down', 1, [[1, 2, [ep(-6, 'hit twice')]], [3, 4, [ep(-3, 'hit once')]], [5, 6, [note('They miss you completely.')]]]), to(474));
def(354, cure(null, 'Curse of Tyrnai'), fn('cureCurses'), uncw('Appease'), to(378));
def(355, fn('investRoll', {guild:'Yellowport'}), to(46));
def(356, drop('oak staff'), gold(50, 'the Willow Druid'), item('willow staff'), to(47));
def(357, ch('The ghosts at their feast.', ['Confront them', 23], ['Stay hidden and follow when they leave', 541]));
def(358, shop([...ARM([50, 45], [X, 90], [X, X], [X, X], [X, X], [X, X]).slice(0, 2), ...WPN([50, 40], [250, 200], [X, X], [X, X]).slice(0, 2),
  ROW('Magical equipment', 'Amber wand (MAGIC +1)', 500, 300), ROW('Magical equipment', 'Ebony wand (MAGIC +2)', 1000, 800), ROW('Magical equipment', 'Cobalt wand (MAGIC +3)', X, 1600),
  ROW('Other items', 'Mandolin (CHARISMA +1)', X, 270), ROW('Other items', 'Silver holy symbol (SANCTITY +2)', 800, 750), ROW('Other items', 'Gold compass (SCOUTING +2)', 900, 800), ROW('Other items', 'Rope', 50, 45), ROW('Other items', 'Lantern', 100, 90), ROW('Other items', 'Silver nugget', X, 150)], [], {q:'The market of the City of Trees'}),
  iff('prof:Wayfarer', [to(645)], [to(678)]));
def(359, pick('The tinker sells lanterns at 50 Shards: buy up to three', [['Buy a lantern', [pay(50, 'a lantern'), item('lantern')]], ['Buy a second lantern', [pay(50, 'a lantern'), item('lantern')]], ['Buy a third lantern', [pay(50, 'a lantern'), item('lantern')]]], {max:3, cost:50}), to(10));
def(360, to(100));
def(361, iff('ticked', [to(55)], [tick(), to(508)]));
def(362, AR('THIEVERY', 10, 16, 274));
def(363, end('dead', 'You live on for a hundred years as a sea centaur. Your adventure ends here.'));
def(364, iff('rank>=4', [away(BOG, 66, 85)], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', 85], ['Insist: a CHARISMA roll (Difficulty 11) to make the crew follow you', [AR('CHARISMA', 11, [away(BOG, 66, 85)], [to(85)])]])]));
def(365, fn('stamUp', {n:3}), cw('Aloft'), to(658));
def(366, iff('rank>=4', [away(BOG, 66, 439)], [ch('The first mate advises against the Violet Ocean.', ['Take his advice', 439], ['Insist: a CHARISMA roll (Difficulty 11) to make the crew follow you', [AR('CHARISMA', 11, [away(BOG, 66, 439)], [to(439)])]])]));
def(367, to(400));
def(368, fn('initiate', {god:'Maka', cost:50}), to(141));
def(369, iff('has:boar\u2019s tusk', [to(612)], [ch('The shrine of Lacuna.', ['Become an initiate of Lacuna', 618], ['Renounce the worship of Lacuna', 334], ['Seek a blessing', 52], ['Leave the temple', 195])]));
def(370, fn('loseGear'), to(276));
def(371, fight([['First bandit', 3, 4, 6], ['Second bandit', 2, 3, 7]], {seq:1, win:422}));
def(372, pay(10, 'passage'), to(10));
def(373, fn('blessing', {k:'COMBAT', cost:[10, 25], god:'Tyrnai'}), to(526));
def(374, to(232));
def(375, ch('Alone with the provost marshal.', ['Attempt to slay him', 344], ['Tell him some old news', 10]));
def(376, die('Escaped slaves are executed.'));
def(377, roll('The road between Marlock City and Trefoille', 1, [[1, 2, [fn('loseBlessing')]], [3, 4, [note('An uneventful journey.')]], [5, 6, [opt('Take the sword by the road?', ['Take it', item('sword')])]]]),
  ch('The road between Marlock City and Trefoille.', ['To Trefoille', 250], ['To Marlock City', 100], ['North into the Curstmoor', 175]));
def(378, iff(CW('Appease'), [to(593)], [iff('has:vial of yellow dust', [to(556)], [ch('The pool of electric blue water.', ['Bathe in the waters', 598], ['Leave', 510])])]));
def(379, gold(100, 'the scholar\'s purse'), to(100));
def(380, drop('gold chain mail of Tyrnai'), flag('stoleMail'), gold(300, 'the high priest\'s reward'), rank(), iff('ill:Curse of Tyrnai', [to(564)], [to(100)]));
