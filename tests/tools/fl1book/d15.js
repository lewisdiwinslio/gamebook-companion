def(521, ch('The Black Dragon Knight fights only to the death.', ['Fight the Black Dragon Knight', 321], ['Don\u2019t fight, and leave', 276]));
def(522, ch('The sea centaurs offer to let you breathe water.', ['Accept the offer', 513], ['Refuse the offer', 408]));
def(523, iff(CW('Assassin'), [to(27)], [iff('title:Protector of Sokara', [to(95)], [iff(CW('Artery'), [to(456)], [iff('prof:Warrior/Rogue/Troubadour', [ch('Captain Royzer will let you in for a bribe.', ['Pay the 5-Shard bribe', [pay(5, 'the bribe'), to(191)], 'gold>=5'], ['Don\u2019t pay', 10])],
  [AR('CHARISMA', 9, [ch('Captain Royzer is convinced of your loyalty.', ['Pay the 5-Shard bribe', [pay(5, 'the bribe'), to(191)], 'gold>=5'], ['Don\u2019t pay', 10])], [to(10)])])])])]));
def(524, to(232));
def(525, to(427));
def(526, ch('The temple of Tyrnai.', ['Become an initiate', 435], ['Renounce his worship', 69], ['Seek a blessing', 373], ['Make resurrection arrangements', 599], ['Leave the temple', 10]));
def(527, ch('It would be prudent to leave Venefax for a while.', ['South into Scorpion Bight', 492], ['North-east toward Blessed Springs', 87], ['South-west on the road to Yellowport', 621], ['North into open countryside', 278]));
def(528, AR('THIEVERY', 11, 445, 284));
def(529, ep(-4, 'the fall'), to(474));
LOSTSEA(530);
def(531, iff('has:golden net', [to(4)], [to(462)]));
def(532, iff('f:scorpHurt', [unflag('scorpHurt'), ill('Scorpion venom', {COMBAT:-1, THIEVERY:-1, SCOUTING:-1}, 'poison'), iff(['has:scorpion antidote', 'ill:Scorpion venom'], [drop('scorpion antidote'), cure(null, 'Scorpion venom')])]), item('Book of the Seven Sages'), to(427));
def(533, ch('The Witches\u2019 Cauldron Tavern.', ['Walk in and challenge him', 589], ['Ambush him when he leaves', 211]));
def(534, ch('Lauria does not reply.', ['Wait a little longer', 119], ['Go upstairs to find Lauria', 386], ['Leave at once', 10]));
def(535, iff('prof:Priest', [to(9)], [to(100)]));
def(536, iff('has:climbing gear', [to(628)], [AR('SCOUTING', 12, 562, 438)]));
def(537, ch('A pearl diver offers a bag of pearls for 25 Shards.', ['Buy the pearls', [pay(25, 'the pearls'), item('bag of pearls'), to(106)], 'gold>=25'], ['Leave and resume your journey', 85]));
def(538, AR('CHARISMA', 11, 18, 157));
def(539, AR('THIEVERY', 12, 509, 228));
def(540, ch('The ruffians set upon the scholar.', ['Return to the city center', 100], ['Chase the muggers off', 433]));
def(541, AR('SCOUTING', 10, 326, 245));
def(542, iff('ticked', [to(620)], [tick(), item('potion of strength'), to(100)]));
def(543, to(405));
def(544, ch('The shrine of Lacuna.', ['Become an initiate of Lacuna', 618], ['Renounce the worship of Lacuna', 334], ['Seek a blessing', 52], ['Talk to the priestess', 471], ['Leave the temple', 195]));
def(545, ch('The trau in the cage begs to be freed.', ['Free it', 642], ['Sell it to the mines in the Bronze Hills', 651]));
def(546, item('moonstone of teleportation'), to(100));
def(547, to(41));
def(548, roll('The farmlands', 1, [[1, 2, [note('You are mistaken for a murderer and flee into the mountains.'), to(474)]], [3, 4, [note('Nothing happens.')]], [5, 6, [opt('Take the leather armor?', ['Take it', item('leather armor (Defense +1)')])]]]),
  ch('The farmlands.', ['East to Fort Estgard', 472], ['North to the road', 458], ['South to Blessed Springs', 510], ['To the Coldbleak Mountains', 474], ['To the Lake of the Sea Dragon', 135]));
def(549, opt('Sell the boar\u2019s tusk for 15 Shards?', ['Sell it', [drop('boar\u2019s tusk'), gold(15, 'the tusk')]]), to(195));
def(550, iff('has:gold chain mail of Tyrnai', [to(380)], [to(134)]));
def(551, fn('setStam', {n:1}), {t:'gold', n:0, all:true, why:'taken by the priests'}, fn('loseItems'), to(118));
def(552, iff('title:Protector of Sokara', [to(185)], [ch('The captain demands 60 Shards in \u2018harbor duties\u2019.', ['Hand over the money', 401, 'gold>=60'], ['Refuse outright', 311])]));
def(553, ch('The ghoul!', ['Fight it', 617], ['Invoke the power of the gods', 144], ['Use some salt and iron filings', 303, 'has:salt and iron filings']));
def(554, item('copper amulet'), ch('A booby-trapped chest.', ['Pick the lock: a THIEVERY roll (Difficulty 9)', [AR('THIEVERY', 9, 6, 64)]], ['Use sorcery: a MAGIC roll (Difficulty 9)', [AR('MAGIC', 9, 6, 64)]], ['Leave the chest and return to the surface', 10]));
def(555, harbor({port:'Yellowport', q:'The harbormaster of Yellowport', ships:SHIPS3, crewUp:[50, 100], crew0:'poor',
  pass:[['Marlock City', 10, 150], ['Isle of the Druids', 15, 301], ['Sorcerer\u2019s Isle', 30, 234], ['Copper Island', 30, 424]],
  cargo:CARGO([190, 170], [200, 180], [600, 500], [350, 250], [900, 810], [350, 300], [180, 160])}, []),
  ch('Leaving the harbormaster.', ['Go to your ship and set sail', [fn('board', {port:'Yellowport'}), to(499)], 'shipHere'], ['Go to the city center', 10]));
