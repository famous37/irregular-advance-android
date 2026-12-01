/* Vasyl Shlemko Development • curated irregular verb collection • British/American primary alternatives accepted */
const RAW_VERBS = `
arise|arose|arisen|виникати|emerge
awake|awoke|awoken|прокидатися|wake from sleep
be|was/were|been|бути|exist
bear|bore|borne|нести, витримувати|carry or tolerate
beat|beat|beaten|бити, перемагати|defeat
become|became|become|ставати|grow into
begin|began|begun|починати|start
bend|bent|bent|згинати|curve or fold
bet|bet|bet|ставити на кін|risk on a result
bind|bound|bound|зв'язувати|tie together
bite|bit|bitten|кусати|use teeth
bleed|bled|bled|кровоточити|lose blood
blow|blew|blown|дути|move air
break|broke|broken|ламати|damage into pieces
breed|bred|bred|розводити|produce offspring
bring|brought|brought|приносити|carry here
broadcast|broadcast|broadcast|транслювати|transmit publicly
build|built|built|будувати|construct
burn|burnt/burned|burnt/burned|горіти, палити|be on fire
burst|burst|burst|лопатися|break suddenly
buy|bought|bought|купувати|purchase
catch|caught|caught|ловити|capture
choose|chose|chosen|обирати|select
come|came|come|приходити|arrive
cost|cost|cost|коштувати|have a price
creep|crept|crept|повзти|move slowly
cut|cut|cut|різати|divide with a blade
deal|dealt|dealt|мати справу|handle
dig|dug|dug|копати|excavate
do|did|done|робити|perform
draw|drew|drawn|малювати, тягнути|sketch or pull
dream|dreamt/dreamed|dreamt/dreamed|мріяти, бачити сон|dream
drink|drank|drunk|пити|consume liquid
drive|drove|driven|кермувати|operate a vehicle
eat|ate|eaten|їсти|consume food
fall|fell|fallen|падати|drop downward
feed|fed|fed|годувати|give food
feel|felt|felt|відчувати|experience a sensation
fight|fought|fought|боротися|struggle
find|found|found|знаходити|discover
flee|fled|fled|тікати|escape
fling|flung|flung|жбурляти|throw forcefully
fly|flew|flown|літати|move through air
forbid|forbade|forbidden|забороняти|prohibit
forget|forgot|forgotten|забувати|fail to remember
forgive|forgave|forgiven|прощати|pardon
freeze|froze|frozen|замерзати|turn to ice
get|got|got/gotten|отримувати|receive
give|gave|given|давати|provide
go|went|gone|йти, їхати|move to a place
grow|grew|grown|рости|increase in size
hang|hung|hung|висіти, вішати|suspend
have|had|had|мати|possess
hear|heard|heard|чути|perceive sound
hide|hid|hidden|ховати|conceal
hit|hit|hit|вдаряти|strike
hold|held|held|тримати|grasp
hurt|hurt|hurt|боліти, травмувати|cause pain
keep|kept|kept|тримати, зберігати|retain
kneel|knelt/kneeled|knelt/kneeled|ставати навколішки|rest on knees
know|knew|known|знати|be familiar with
lay|laid|laid|класти|put down
lead|led|led|вести, керувати|guide
lean|leant/leaned|leant/leaned|нахилятися|tilt
leap|leapt/leaped|leapt/leaped|стрибати|jump
learn|learnt/learned|learnt/learned|вивчати|gain knowledge
leave|left|left|залишати|depart
lend|lent|lent|позичати комусь|loan
let|let|let|дозволяти|allow
lie|lay|lain|лежати|recline
light|lit/lighted|lit/lighted|запалювати|ignite
lose|lost|lost|губити, програвати|misplace or fail
make|made|made|робити, виготовляти|create
mean|meant|meant|означати|signify
meet|met|met|зустрічати|encounter
pay|paid|paid|платити|give money
put|put|put|класти|place
quit|quit|quit|покидати|stop doing
read|read|read|читати|interpret text
ride|rode|ridden|їздити верхи|travel on or in
ring|rang|rung|дзвонити|make a bell sound
rise|rose|risen|підніматися|move upward
run|ran|run|бігти|move quickly
say|said|said|казати|speak words
see|saw|seen|бачити|perceive visually
seek|sought|sought|шукати|look for
sell|sold|sold|продавати|exchange for money
send|sent|sent|надсилати|dispatch
set|set|set|ставити, встановлювати|position
sew|sewed|sewn/sewed|шити|stitch
shake|shook|shaken|трясти|move rapidly
shine|shone/shined|shone/shined|сяяти|emit light
shoot|shot|shot|стріляти|fire a projectile
show|showed|shown/showed|показувати|display
shrink|shrank|shrunk|скорочуватися|become smaller
shut|shut|shut|зачиняти|close
sing|sang|sung|співати|make music with voice
sink|sank|sunk|тонути|go below surface
sit|sat|sat|сидіти|rest seated
sleep|slept|slept|спати|be asleep
slide|slid|slid|ковзати|move smoothly
smell|smelt/smelled|smelt/smelled|нюхати, пахнути|perceive odor
speak|spoke|spoken|говорити|talk
spend|spent|spent|витрачати|use money or time
spill|spilt/spilled|spilt/spilled|розливати|pour accidentally
spin|spun|spun|крутитися|rotate
split|split|split|розділяти|divide
spread|spread|spread|поширювати|extend over an area
stand|stood|stood|стояти|be upright
steal|stole|stolen|красти|take unlawfully
stick|stuck|stuck|прилипати|adhere
sting|stung|stung|жалити|prick painfully
strike|struck|struck/stricken|вдаряти|hit forcefully
swear|swore|sworn|присягати, лаятися|make an oath
sweep|swept|swept|підмітати|clean with a broom
swim|swam|swum|плавати|move through water
swing|swung|swung|гойдатися|move back and forth
take|took|taken|брати|pick up
teach|taught|taught|навчати|instruct
tear|tore|torn|рвати|rip
tell|told|told|розповідати|inform
think|thought|thought|думати|consider
throw|threw|thrown|кидати|toss
understand|understood|understood|розуміти|comprehend
wake|woke|woken|прокидатися|stop sleeping
wear|wore|worn|носити (одяг)|have clothing on
weep|wept|wept|плакати|cry
win|won|won|перемагати|succeed
wind|wound|wound|намотувати|coil
withdraw|withdrew|withdrawn|відкликати, знімати|take back
write|wrote|written|писати|form text
abide|abode/abided|abode/abided|дотримуватися|comply with
alight|alighted/alit|alighted/alit|сходити з транспорту|step down from
backslide|backslid|backslidden/backslid|відступати від звичок|return to bad habits
befall|befell|befallen|траплятися|happen to
beget|begot|begotten/begot|породжувати|cause to arise
behold|beheld|beheld|споглядати|look at
bereave|bereaved/bereft|bereaved/bereft|позбавляти близьких|deprive of loved ones
beseech|besought/beseeched|besought/beseeched|благати|beg earnestly
beset|beset|beset|оточувати, турбувати|trouble persistently
bid|bid|bid|робити ставку|offer a price
browbeat|browbeat|browbeaten|залякувати|intimidate
bust|bust/busted|bust/busted|розбивати|break
cast|cast|cast|кидати, розподіляти ролі|throw or assign roles
chide|chided/chid|chided/chidden|дорікати|scold
cling|clung|clung|чіплятися|hold tightly
clothe|clothed/clad|clothed/clad|одягати|dress someone
dive|dived/dove|dived|пірнати|go underwater
dwell|dwelt/dwelled|dwelt/dwelled|мешкати|live somewhere
fit|fit/fitted|fit/fitted|пасувати, відповідати|be the right size
forecast|forecast|forecast|прогнозувати|predict
forego|forewent|foregone|передувати|precede
foresee|foresaw|foreseen|передбачати|anticipate
foretell|foretold|foretold|провіщати|predict
forsake|forsook|forsaken|полишати|abandon
frostbite|frostbit|frostbitten|обморожувати|injure with cold
grind|ground|ground|молоти|crush into small pieces
heave|heaved/hove|heaved/hove|піднімати із зусиллям|lift with effort
hew|hewed|hewn/hewed|тесати|cut with an axe
input|input/inputted|input/inputted|вводити дані|enter data
interweave|interwove/interweaved|interwoven/interweaved|переплітати|weave together
knit|knit/knitted|knit/knitted|в’язати|make fabric with yarn
lade|laded|laden/laded|навантажувати|load cargo
mishear|misheard|misheard|недочути|hear incorrectly
mislead|misled|misled|уводити в оману|deceive
misread|misread|misread|неправильно прочитати|read incorrectly
mistake|mistook|mistaken|помилково сприймати|misidentify
misunderstand|misunderstood|misunderstood|неправильно зрозуміти|understand incorrectly
mow|mowed|mown/mowed|косити|cut grass
offset|offset|offset|компенсувати|counterbalance
outbid|outbid|outbid|перебити ставку|offer a higher price
outdo|outdid|outdone|перевершити|surpass
outgrow|outgrew|outgrown|перерости|become too big for
outrun|outran|outrun|обігнати|run faster than
outsell|outsold|outsold|продати більше|sell more than
overcome|overcame|overcome|подолати|defeat or cope with
overdo|overdid|overdone|перестаратися|do to excess
overdraw|overdrew|overdrawn|перевищити баланс|withdraw too much money
overeat|overate|overeaten|переїдати|eat too much
overhear|overheard|overheard|підслухати|hear unintentionally
overlay|overlaid|overlaid|покривати шаром|cover with a layer
overpay|overpaid|overpaid|переплатити|pay too much
override|overrode|overridden|скасовувати рішення|overrule
overrun|overran|overrun|заполоняти|spread beyond limits
oversee|oversaw|overseen|наглядати|supervise
overshoot|overshot|overshot|перевищити ціль|go beyond the target
oversleep|overslept|overslept|проспати|sleep too long
overtake|overtook|overtaken|обігнати|pass or catch up
overthrow|overthrew|overthrown|повалити|remove from power
partake|partook|partaken|брати участь|participate
plead|pleaded/pled|pleaded/pled|благати, заявляти в суді|make an earnest appeal
prove|proved|proved/proven|доводити|demonstrate truth
rebuild|rebuilt|rebuilt|відбудовувати|build again
recast|recast|recast|переробити|reshape
redo|redid|redone|переробити|do again
remake|remade|remade|переробити наново|make again
repay|repaid|repaid|повернути борг|pay back
rerun|reran|rerun|запустити знову|run again
reset|reset|reset|скидати налаштування|set again
resit|resat|resat|повторно складати іспит|take a test again
retake|retook|retaken|перездати, повторно взяти|take again
retell|retold|retold|переповісти|tell again
rewrite|rewrote|rewritten|переписати|write again
rid|rid/ridded|rid/ridded|позбутися|free from
saw|sawed|sawn/sawed|пиляти|cut with a saw
shave|shaved|shaved/shaven|голити|remove hair
shear|sheared|shorn/sheared|стригти овець|cut fleece
shed|shed|shed|скидати, проливати|let fall
shoe|shod/shoed|shod/shoed|взувати|put shoes on
slay|slew|slain|убивати|kill
sling|slung|slung|жбурляти, підвішувати|throw or suspend
slink|slunk|slunk|крастися|move stealthily
slit|slit|slit|розрізати вузько|cut a narrow opening
smite|smote|smitten|вражати|strike forcefully
sow|sowed|sown/sowed|сіяти|plant seeds
speed|sped/speeded|sped/speeded|поспішати|move quickly
spell|spelled/spelt|spelled/spelt|писати по літерах|name the letters
spoil|spoiled/spoilt|spoiled/spoilt|псувати|ruin
spring|sprang/sprung|sprung|стрибати, виникати|jump or emerge
stave|staved/stove|staved/stove|відвертати|ward off
stride|strode|stridden|крокувати|walk with long steps
string|strung|strung|нанизувати|thread together
strive|strove/strived|striven/strived|прагнути|try hard
sublet|sublet|sublet|здавати в суборенду|rent out to a third party
sunburn|sunburned/sunburnt|sunburned/sunburnt|обгоріти на сонці|burn in sunlight
swell|swelled|swollen/swelled|набрякати|grow larger
thrust|thrust|thrust|штовхати|push forcefully
tread|trod|trodden/trod|ступати|step on
typeset|typeset|typeset|верстати текст|arrange printed text
undergo|underwent|undergone|зазнавати, проходити|experience
underlie|underlay|underlain|лежати в основі|form the basis
undertake|undertook|undertaken|братися за справу|commit to a task
underwrite|underwrote|underwritten|гарантувати фінансування|guarantee payment
undo|undid|undone|скасовувати дію|reverse an action
unfreeze|unfroze|unfrozen|розморожувати|thaw
uphold|upheld|upheld|підтримувати рішення|support or maintain
upset|upset|upset|засмучувати|disturb emotionally
waylay|waylaid|waylaid|перехоплювати на шляху|intercept
wed|wed/wedded|wed/wedded|одружуватися|marry
wet|wet/wetted|wet/wetted|змочувати|make wet
withhold|withheld|withheld|утримувати, не надавати|hold back
withstand|withstood|withstood|витримувати|resist
wring|wrung|wrung|викручувати|twist tightly
forbear|forbore|forborne|утримуватися від дії|refrain
outshine|outshone/outshined|outshone/outshined|затьмарювати|surpass in brilliance
overspend|overspent|overspent|витрачати надмірно|spend too much
handwrite|handwrote|handwritten|писати від руки|write by hand
misgive|misgave|misgiven|викликати побоювання|cause doubt
mislay|mislaid|mislaid|покласти не туди|misplace
misspell|misspelled/misspelt|misspelled/misspelt|писати з помилкою|spell incorrectly
resell|resold|resold|перепродавати|sell again
rethink|rethought|rethought|переосмислювати|reconsider
reawaken|reawoke/reawakened|reawoken/reawakened|знову пробуджувати|awaken again
`; 
const COMMON = new Set('be become begin break bring build buy catch choose come cost cut do drink drive eat fall feel find forget get give go grow have hear hold hurt keep know learn leave let lose make mean meet pay put read ride ring rise run say see sell send set show sing sit sleep speak spend stand swim take teach tell think throw understand wake wear win write'.split(' '));
const ADVANCED = new Set('arise bear bet bind breed broadcast burst creep deal dig dream flee fling forbid forgive hang kneel lay lean leap lie light quit seek sew shrink sink slide spill spin split spread steal stick sting strike swear sweep swing tear weep wind withdraw'.split(' '));
const EXAMPLES = {
be:['She was at home yesterday.','She has been very busy.'],begin:['The lesson began at nine.','We have begun the course.'],break:['I broke my phone.','The screen has broken.'],bring:['He brought his book.','She has brought her notes.'],buy:['We bought a ticket.','They have bought a new car.'],choose:['She chose the blue one.','We have chosen a date.'],come:['He came early.','They have come to help.'],cut:['He cut the paper.','I have cut the vegetables.'],do:['I did my homework.','She has done the task.'],drink:['He drank some water.','I have drunk enough water.'],drive:['We drove to work.','She has driven all day.'],eat:['They ate lunch.','We have eaten already.'],fall:['He fell on the stairs.','She has fallen asleep.'],feel:['I felt tired.','He has felt better since Monday.'],find:['She found her keys.','They have found the answer.'],forget:['I forgot your number.','I have forgotten the password.'],get:['He got the message.','We have got the tickets.'],give:['The teacher gave us feedback.','He has given me a book.'],go:['We went to the park.','He has gone to work.'],have:['I had a meeting.','We have had a good day.'],hear:['I heard a strange noise.','She has heard the news.'],know:['I knew the answer.','We have known her for years.'],leave:['He left at seven.','They have left the building.'],make:['She made a cake.','I have made a mistake.'],meet:['I met Alex yesterday.','We have met before.'],read:['He read the report yesterday.','I have read this book.'],run:['She ran five kilometres.','He has run a marathon.'],say:['She said hello.','They have said enough.'],see:['We saw the movie.','I have seen it already.'],send:['I sent a message.','He has sent the documents.'],speak:['She spoke slowly.','We have spoken about it.'],take:['He took the train.','I have taken a photo.'],teach:['She taught English.','He has taught here for years.'],think:['I thought about it.','We have thought carefully.'],understand:['I understood the lesson.','They have understood the instructions.'],write:['She wrote an email.','I have written the report.'],bleed:['The wound bled after the injury.','The patient has bled heavily.'],hurt:['The fall hurt his shoulder.','She has hurt her ankle.'],hold:['The nurse held the child’s hand.','The team has held a meeting.'],shake:['His hands shook.','The patient has shaken with chills.'],grow:['The swelling grew overnight.','The tissue has grown slowly.']
};
const EXTRA_EXAMPLES = {
 "arise": [
  "A problem arose during the meeting.",
  "Several questions have arisen since Monday."
 ],
 "awake": [
  "She awoke before sunrise.",
  "He has awoken earlier than usual."
 ],
 "bear": [
  "She bore the weight without help.",
  "He has borne these responsibilities for years."
 ],
 "beat": [
  "Our team beat the champions yesterday.",
  "They have beaten their previous record."
 ],
 "become": [
  "He became a teacher last year.",
  "She has become more confident."
 ],
 "bend": [
  "I bent the wire carefully.",
  "The frame has bent out of shape."
 ],
 "bet": [
  "He bet ten dollars on the result.",
  "They have bet on the same team before."
 ],
 "bind": [
  "She bound the papers together.",
  "The agreement has bound both parties."
 ],
 "bite": [
  "The dog bit his hand.",
  "She has bitten into the apple."
 ],
 "blow": [
  "The wind blew all night.",
  "The storm has blown the roof off."
 ],
 "breed": [
  "They bred horses on the farm.",
  "The animals have bred successfully."
 ],
 "broadcast": [
  "The station broadcast the match live.",
  "They have broadcast the announcement twice."
 ],
 "build": [
  "They built a bridge last year.",
  "We have built a new house."
 ],
 "burn": [
  "The candle burnt all night.",
  "The wood has burned completely."
 ],
 "burst": [
  "The balloon burst suddenly.",
  "A pipe has burst in the kitchen."
 ],
 "catch": [
  "She caught the last bus.",
  "He has caught a cold."
 ],
 "cost": [
  "The meal cost twenty dollars.",
  "The repairs have cost more than expected."
 ],
 "creep": [
  "The cat crept across the room.",
  "Mist has crept into the valley."
 ],
 "deal": [
  "She dealt with the complaint politely.",
  "We have dealt with this issue before."
 ],
 "dig": [
  "They dug a hole in the garden.",
  "The workers have dug a long trench."
 ],
 "draw": [
  "He drew a picture of his family.",
  "She has drawn a useful diagram."
 ],
 "dream": [
  "I dreamt about the sea last night.",
  "He has dreamed of travelling abroad."
 ],
 "feed": [
  "He fed the dog at six.",
  "We have fed the birds today."
 ],
 "fight": [
  "The two boys fought yesterday.",
  "She has fought hard to recover."
 ],
 "flee": [
  "The residents fled the fire.",
  "Many families have fled the area."
 ],
 "fling": [
  "He flung the door open.",
  "She has flung the old papers away."
 ],
 "fly": [
  "We flew to London on Friday.",
  "He has flown across the Atlantic."
 ],
 "forbid": [
  "The rules forbade smoking indoors.",
  "They have forbidden the use of phones."
 ],
 "forgive": [
  "She forgave his mistake.",
  "I have forgiven him already."
 ],
 "freeze": [
  "The lake froze overnight.",
  "The water has frozen solid."
 ],
 "hang": [
  "He hung the picture on the wall.",
  "She has hung the clothes outside."
 ],
 "hide": [
  "She hid the key under the mat.",
  "They have hidden the documents."
 ],
 "hit": [
  "The ball hit the window.",
  "He has hit his target."
 ],
 "keep": [
  "She kept the receipt.",
  "We have kept the records safely."
 ],
 "kneel": [
  "He knelt beside the child.",
  "They have knelt in prayer."
 ],
 "lay": [
  "She laid the book on the desk.",
  "He has laid the tools on the table."
 ],
 "lead": [
  "She led the team to victory.",
  "He has led several projects."
 ],
 "lean": [
  "He leant against the wall.",
  "She has leaned towards the window."
 ],
 "leap": [
  "The athlete leapt over the fence.",
  "The cat has leaped onto the chair."
 ],
 "learn": [
  "I learnt a new word yesterday.",
  "She has learned a lot this year."
 ],
 "lend": [
  "He lent me his bicycle.",
  "They have lent us their tools."
 ],
 "let": [
  "She let me use her phone.",
  "They have let the children play outside."
 ],
 "lie": [
  "He lay on the sofa all afternoon.",
  "She has lain awake for hours."
 ],
 "light": [
  "He lit the candle.",
  "They have lit a fire in the garden."
 ],
 "lose": [
  "She lost her passport.",
  "I have lost my keys."
 ],
 "mean": [
  "His words meant a lot to me.",
  "I have meant to call you."
 ],
 "pay": [
  "We paid the bill yesterday.",
  "She has paid for the tickets."
 ],
 "put": [
  "He put the bag on the chair.",
  "I have put the kettle on."
 ],
 "quit": [
  "He quit his job last month.",
  "She has quit smoking."
 ],
 "ride": [
  "They rode their bikes to school.",
  "He has ridden a horse before."
 ],
 "ring": [
  "The telephone rang twice.",
  "The bell has rung already."
 ],
 "rise": [
  "The sun rose at six.",
  "Prices have risen sharply."
 ],
 "seek": [
  "They sought advice from a lawyer.",
  "She has sought help from a specialist."
 ],
 "sell": [
  "He sold his car last week.",
  "They have sold their house."
 ],
 "set": [
  "We set the table before dinner.",
  "She has set an alarm for seven."
 ],
 "sew": [
  "My grandmother sewed a dress.",
  "He has sewn the button back on."
 ],
 "shine": [
  "The sun shone through the clouds.",
  "The stars have shone brightly tonight."
 ],
 "shoot": [
  "She shot a short film.",
  "They have shot several scenes today."
 ],
 "show": [
  "He showed me the map.",
  "She has shown great courage."
 ],
 "shrink": [
  "The shirt shrank in the wash.",
  "Our budget has shrunk this year."
 ],
 "shut": [
  "He shut the door quietly.",
  "They have shut the shop early."
 ],
 "sing": [
  "They sang together at the concert.",
  "She has sung that song many times."
 ],
 "sink": [
  "The boat sank in the storm.",
  "The stone has sunk to the bottom."
 ],
 "sit": [
  "She sat beside the window.",
  "He has sat here for hours."
 ],
 "sleep": [
  "I slept badly last night.",
  "The baby has slept for two hours."
 ],
 "slide": [
  "He slid across the ice.",
  "The folder has slid under the desk."
 ],
 "smell": [
  "She smelt smoke in the kitchen.",
  "I have smelled that perfume before."
 ],
 "spend": [
  "We spent the weekend at home.",
  "He has spent too much money."
 ],
 "spill": [
  "She spilt water on the floor.",
  "He has spilled his coffee."
 ],
 "spin": [
  "The wheel spun very quickly.",
  "The washing machine has spun the clothes dry."
 ],
 "split": [
  "They split the bill equally.",
  "The branch has split in two."
 ],
 "spread": [
  "The news spread quickly.",
  "The fire has spread to the next building."
 ],
 "stand": [
  "He stood near the door.",
  "She has stood in this queue for an hour."
 ],
 "steal": [
  "Someone stole my bicycle.",
  "Thieves have stolen several cars."
 ],
 "stick": [
  "The label stuck to the box.",
  "The paper has stuck to the glass."
 ],
 "sting": [
  "A bee stung my arm.",
  "She has been stung by a wasp."
 ],
 "strike": [
  "Lightning struck the tree.",
  "The workers have struck a new agreement."
 ],
 "swear": [
  "He swore to tell the truth.",
  "They have sworn to protect the village."
 ],
 "sweep": [
  "She swept the kitchen floor.",
  "He has swept the leaves away."
 ],
 "swim": [
  "We swam in the sea yesterday.",
  "She has swum across the lake."
 ],
 "swing": [
  "The door swung open.",
  "The pendulum has swung to the left."
 ],
 "tear": [
  "He tore the paper in half.",
  "She has torn her jacket."
 ],
 "tell": [
  "She told me the good news.",
  "I have told him the truth."
 ],
 "throw": [
  "He threw the ball to me.",
  "She has thrown away the old letters."
 ],
 "wake": [
  "The noise woke me up.",
  "I have woken up early today."
 ],
 "wear": [
  "He wore a blue jacket.",
  "She has worn these shoes for years."
 ],
 "weep": [
  "The child wept quietly.",
  "He has wept over the loss."
 ],
 "win": [
  "Our team won the final.",
  "She has won three prizes."
 ],
 "wind": [
  "He wound the rope around the post.",
  "She has wound the clock carefully."
 ],
 "withdraw": [
  "He withdrew the money yesterday.",
  "The company has withdrawn its offer."
 ]
};
const VERBS = RAW_VERBS.trim().split('\n').map((line,id)=>{
  const [base,past,part,uk,meaning]=line.trim().split('|');
  return {id,base,past,part,uk,meaning,level:COMMON.has(base)?'essential':(ADVANCED.has(base)?'advanced':'everyday'),examples:EXAMPLES[base]||EXTRA_EXAMPLES[base]||[]};
});
const OET_CASES = [
 {
  "verb": "bleed",
  "sentence": "The patient ___ after the injury.",
  "form": "past",
  "note": "Past Simple describes the completed event.",
  "topic": "Trauma",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "break",
  "sentence": "The X-ray confirmed that he had ___ his wrist.",
  "form": "part",
  "note": "Past Perfect requires the past participle.",
  "topic": "Trauma",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "fall",
  "sentence": "The patient has ___ twice this month.",
  "form": "part",
  "note": "Present Perfect connects past events with the current period.",
  "topic": "Trauma",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "take",
  "sentence": "The nurse ___ the observations at 08:00.",
  "form": "past",
  "note": "A documented completed action: Past Simple.",
  "topic": "Ward",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "give",
  "sentence": "The patient was ___ written discharge advice.",
  "form": "part",
  "note": "Passive voice requires the past participle.",
  "topic": "Discharge",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "feel",
  "sentence": "She ___ dizzy after standing up.",
  "form": "past",
  "note": "Reported symptom in the past.",
  "topic": "Ward",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "see",
  "sentence": "The clinician has ___ the referral letter.",
  "form": "part",
  "note": "Present Perfect: has + V3.",
  "topic": "Ward",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "write",
  "sentence": "The doctor ___ a referral yesterday.",
  "form": "past",
  "note": "A finished action at a specific time.",
  "topic": "Discharge",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "send",
  "sentence": "The test results have been ___ to the ward.",
  "form": "part",
  "note": "Present Perfect Passive: have been + V3.",
  "topic": "Discharge",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "speak",
  "sentence": "The specialist ___ to the family this morning.",
  "form": "past",
  "note": "Past Simple is appropriate for the completed conversation.",
  "topic": "Communication",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "bring",
  "sentence": "The family has ___ the patient’s medication list.",
  "form": "part",
  "note": "Present Perfect: has + V3.",
  "topic": "Ward",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "begin",
  "sentence": "Physiotherapy ___ on the first postoperative day.",
  "form": "past",
  "note": "Specific past time: Past Simple.",
  "topic": "Surgery",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "leave",
  "sentence": "The patient had ___ before the results arrived.",
  "form": "part",
  "note": "Past Perfect: had + V3.",
  "topic": "Ward",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "eat",
  "sentence": "The patient has not ___ since midnight.",
  "form": "part",
  "note": "Present Perfect negative: has not + V3.",
  "topic": "Ward",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "hold",
  "sentence": "The consultant ___ a multidisciplinary meeting.",
  "form": "past",
  "note": "Past Simple of hold is held.",
  "topic": "Ward",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "know",
  "sentence": "The patient has ___ about the diagnosis for months.",
  "form": "part",
  "note": "Present Perfect: has + V3.",
  "topic": "Communication",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "choose",
  "sentence": "The patient has ___ non-operative management.",
  "form": "part",
  "note": "Present Perfect: has + V3.",
  "topic": "Communication",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "withdraw",
  "sentence": "The treatment was ___ after an adverse reaction.",
  "form": "part",
  "note": "Passive voice: was + V3.",
  "topic": "Surgery",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "tear",
  "sentence": "The MRI showed that the ligament was ___.",
  "form": "part",
  "note": "Passive participial adjective: torn.",
  "topic": "Trauma",
  "level": "B1",
  "context": "Clinical documentation • Medical English"
 },
 {
  "verb": "rise",
  "sentence": "The temperature ___ overnight.",
  "form": "past",
  "note": "Past Simple: rose.",
  "topic": "Trauma",
  "level": "B2",
  "context": "Clinical documentation • Medical English"
 },
 {
  "topic": "Trauma",
  "level": "B1",
  "verb": "fall",
  "form": "past",
  "context": "Emergency department • A patient tripped on wet steps.",
  "sentence": "The patient ___ onto the outstretched right hand yesterday.",
  "note": "Past Simple describes a completed event at a stated time."
 },
 {
  "topic": "Trauma",
  "level": "B1",
  "verb": "break",
  "form": "part",
  "context": "Fracture clinic • A wrist injury was confirmed on imaging.",
  "sentence": "The radiographs showed that the patient had ___ the distal radius.",
  "note": "Past Perfect requires had plus the past participle."
 },
 {
  "topic": "Trauma",
  "level": "B1",
  "verb": "hurt",
  "form": "past",
  "context": "Minor injuries • A worker injured the hand at work.",
  "sentence": "He ___ his thumb while moving a heavy box.",
  "note": "Past Simple reports a completed mechanism of injury."
 },
 {
  "topic": "Trauma",
  "level": "B1",
  "verb": "take",
  "form": "past",
  "context": "Trauma assessment • The team obtained images.",
  "sentence": "The radiographer ___ two views of the injured ankle.",
  "note": "Past Simple reports a completed investigation."
 },
 {
  "topic": "Trauma",
  "level": "B1",
  "verb": "bring",
  "form": "past",
  "context": "Emergency admission • Family members arrived with documents.",
  "sentence": "The patient's daughter ___ the medication list to hospital.",
  "note": "Past Simple describes an action completed during admission."
 },
 {
  "topic": "Trauma",
  "level": "B1",
  "verb": "find",
  "form": "past",
  "context": "Fracture clinic • Examination identified focal tenderness.",
  "sentence": "The registrar ___ tenderness over the lateral malleolus.",
  "note": "Past Simple documents an examination finding."
 },
 {
  "topic": "Trauma",
  "level": "B2",
  "verb": "bleed",
  "form": "past",
  "context": "Open injury • A laceration required careful assessment.",
  "sentence": "The wound ___ heavily before a pressure dressing was applied.",
  "note": "Past Simple reports an earlier event in the clinical narrative."
 },
 {
  "topic": "Trauma",
  "level": "B2",
  "verb": "choose",
  "form": "part",
  "context": "Shared decision-making • Two treatments were discussed.",
  "sentence": "After discussing the options, the patient has ___ non-operative management.",
  "note": "Present Perfect uses has plus the past participle."
 },
 {
  "topic": "Trauma",
  "level": "B2",
  "verb": "hold",
  "form": "past",
  "context": "Open fracture • Temporary stabilisation was necessary.",
  "sentence": "The external fixator ___ the tibial fragments in alignment during transfer.",
  "note": "Past Simple describes a completed period of support."
 },
 {
  "topic": "Trauma",
  "level": "B2",
  "verb": "see",
  "form": "part",
  "context": "Trauma review • A second clinician reviewed the images.",
  "sentence": "The consultant has ___ the CT images and documented a plan.",
  "note": "Present Perfect connects the review with the current plan."
 },
 {
  "topic": "Trauma",
  "level": "B2",
  "verb": "tear",
  "form": "part",
  "context": "Knee injury • Examination suggested a ligament injury.",
  "sentence": "The MRI report stated that the anterior cruciate ligament had been ___.",
  "note": "Past Perfect Passive uses had been plus the past participle."
 },
 {
  "topic": "Trauma",
  "level": "B2",
  "verb": "rise",
  "form": "past",
  "context": "Compartment monitoring • Pain and swelling were monitored.",
  "sentence": "The intracompartmental pressure ___ between the two measurements.",
  "note": "Past Simple reports a measured change."
 },
 {
  "topic": "Trauma",
  "level": "C1",
  "verb": "undergo",
  "form": "part",
  "context": "Complex pelvic trauma • The patient required multiple procedures.",
  "sentence": "Before rehabilitation began, the patient had ___ staged pelvic fixation.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Trauma",
  "level": "C1",
  "verb": "withdraw",
  "form": "part",
  "context": "Clinical trial follow-up • Consent was revisited.",
  "sentence": "The participant had ___ consent before the optional imaging study.",
  "note": "Past Perfect indicates an action before another past event."
 },
 {
  "topic": "Trauma",
  "level": "C1",
  "verb": "write",
  "form": "part",
  "context": "Transfer summary • The receiving surgeon needed a record.",
  "sentence": "The operative findings had been ___ in the transfer documentation.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Trauma",
  "level": "C1",
  "verb": "speak",
  "form": "part",
  "context": "Shared decisions • Relatives requested clarification.",
  "sentence": "The orthopaedic team had ___ with the family before obtaining consent.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Trauma",
  "level": "C1",
  "verb": "bear",
  "form": "part",
  "context": "Weight-bearing restrictions • Physiotherapy reviewed the patient.",
  "sentence": "The patient had ___ limited weight through the affected limb before the review.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Trauma",
  "level": "C1",
  "verb": "drive",
  "form": "part",
  "context": "Rehabilitation review • The patient discussed returning to work.",
  "sentence": "She had not ___ since the fracture because of restricted mobility.",
  "note": "Past Perfect negative uses had not plus V3."
 },
 {
  "topic": "Emergency",
  "level": "B1",
  "verb": "come",
  "form": "past",
  "context": "Triage • A patient arrived with chest discomfort.",
  "sentence": "The patient ___ to the emergency department at 06:30.",
  "note": "Past Simple reports a specific past event."
 },
 {
  "topic": "Emergency",
  "level": "B1",
  "verb": "feel",
  "form": "past",
  "context": "Triage • A patient reported sudden dizziness.",
  "sentence": "She ___ faint after standing up quickly.",
  "note": "Past Simple describes a completed symptom episode."
 },
 {
  "topic": "Emergency",
  "level": "B1",
  "verb": "give",
  "form": "past",
  "context": "Emergency care • Analgesia was administered.",
  "sentence": "The nurse ___ the prescribed analgesic after checking the chart.",
  "note": "Past Simple reports an action at a completed point in care."
 },
 {
  "topic": "Emergency",
  "level": "B1",
  "verb": "get",
  "form": "past",
  "context": "History-taking • A patient received advice earlier.",
  "sentence": "He ___ advice from his GP before attending hospital.",
  "note": "Past Simple describes earlier advice received."
 },
 {
  "topic": "Emergency",
  "level": "B1",
  "verb": "see",
  "form": "past",
  "context": "Observation unit • A clinician assessed the patient.",
  "sentence": "The doctor ___ the patient immediately after triage.",
  "note": "Past Simple reports an assessment that is over."
 },
 {
  "topic": "Emergency",
  "level": "B1",
  "verb": "begin",
  "form": "past",
  "context": "Acute illness • Fever developed overnight.",
  "sentence": "The symptoms ___ late on Tuesday evening.",
  "note": "Past Simple establishes symptom onset."
 },
 {
  "topic": "Emergency",
  "level": "B2",
  "verb": "become",
  "form": "past",
  "context": "Emergency assessment • Mental status worsened.",
  "sentence": "The patient ___ increasingly confused during observation.",
  "note": "Past Simple reports a change during a completed period."
 },
 {
  "topic": "Emergency",
  "level": "B2",
  "verb": "fall",
  "form": "part",
  "context": "Blood pressure monitoring • Readings were compared.",
  "sentence": "The systolic blood pressure has ___ since the previous measurement.",
  "note": "Present Perfect uses has plus V3."
 },
 {
  "topic": "Emergency",
  "level": "B2",
  "verb": "shake",
  "form": "past",
  "context": "Seizure history • A witness described an episode.",
  "sentence": "The patient's arms ___ for approximately one minute.",
  "note": "Past Simple describes the witnessed event."
 },
 {
  "topic": "Emergency",
  "level": "B2",
  "verb": "throw",
  "form": "past",
  "context": "Emergency admission • A visitor discarded medication packaging.",
  "sentence": "A relative ___ away the empty blister pack before arriving.",
  "note": "Past Simple describes an earlier completed act."
 },
 {
  "topic": "Emergency",
  "level": "B2",
  "verb": "lose",
  "form": "past",
  "context": "Resuscitation record • Consciousness was assessed.",
  "sentence": "The patient briefly ___ consciousness before the ambulance arrived.",
  "note": "Past Simple describes an event before arrival."
 },
 {
  "topic": "Emergency",
  "level": "B2",
  "verb": "take",
  "form": "part",
  "context": "Triage documentation • Observations had already been recorded.",
  "sentence": "The initial observations had been ___ before the registrar reviewed the patient.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Emergency",
  "level": "C1",
  "verb": "arise",
  "form": "past",
  "context": "Adverse event review • A complication was discovered.",
  "sentence": "An unexpected problem ___ during preparation for transfer.",
  "note": "Past Simple reports the onset of a past complication."
 },
 {
  "topic": "Emergency",
  "level": "C1",
  "verb": "withhold",
  "form": "part",
  "context": "Medication safety • The team reviewed a contraindication.",
  "sentence": "The prescribed dose had been ___ pending a senior review.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Emergency",
  "level": "C1",
  "verb": "seek",
  "form": "part",
  "context": "Emergency referral • Specialist guidance was required.",
  "sentence": "The team had ___ specialist advice before arranging the transfer.",
  "note": "Past Perfect uses had plus V3."
 },
 {
  "topic": "Emergency",
  "level": "C1",
  "verb": "overcome",
  "form": "part",
  "context": "Respiratory distress • Initial difficulties had resolved.",
  "sentence": "The patient had ___ the initial breathing difficulty before reassessment.",
  "note": "Past Perfect links earlier improvement to later reassessment."
 },
 {
  "topic": "Emergency",
  "level": "C1",
  "verb": "misunderstand",
  "form": "part",
  "context": "Consent discussion • Communication was clarified.",
  "sentence": "The patient had ___ the purpose of the investigation initially.",
  "note": "Past Perfect uses had plus the participle."
 },
 {
  "topic": "Emergency",
  "level": "C1",
  "verb": "undergo",
  "form": "part",
  "context": "Diagnostic pathway • Imaging preceded the consultant review.",
  "sentence": "The patient had ___ urgent CT imaging before the consultant arrived.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Surgery",
  "level": "B1",
  "verb": "put",
  "form": "past",
  "context": "Operating theatre • Equipment was prepared.",
  "sentence": "The scrub nurse ___ the sterile instruments on the trolley.",
  "note": "Past Simple documents a completed preparation step."
 },
 {
  "topic": "Surgery",
  "level": "B1",
  "verb": "cut",
  "form": "past",
  "context": "Operation note • The incision was extended.",
  "sentence": "The surgeon ___ the skin along the planned incision line.",
  "note": "Past Simple can have the same form as the base verb."
 },
 {
  "topic": "Surgery",
  "level": "B1",
  "verb": "make",
  "form": "past",
  "context": "Operation note • An incision was described.",
  "sentence": "The surgeon ___ a longitudinal incision over the fracture site.",
  "note": "Past Simple describes a completed surgical step."
 },
 {
  "topic": "Surgery",
  "level": "B1",
  "verb": "hold",
  "form": "past",
  "context": "Procedure • The assistant maintained reduction.",
  "sentence": "The assistant ___ the fracture reduction while the plate was positioned.",
  "note": "Past Simple describes a completed action."
 },
 {
  "topic": "Surgery",
  "level": "B1",
  "verb": "begin",
  "form": "past",
  "context": "Theatre record • Anaesthesia preceded the incision.",
  "sentence": "The procedure ___ at 09:20 after the safety checks.",
  "note": "Past Simple reports the documented start time."
 },
 {
  "topic": "Surgery",
  "level": "B1",
  "verb": "leave",
  "form": "past",
  "context": "Theatre record • The patient went to recovery.",
  "sentence": "The patient ___ the operating theatre in a stable condition.",
  "note": "Past Simple reports a completed transfer."
 },
 {
  "topic": "Surgery",
  "level": "B2",
  "verb": "give",
  "form": "part",
  "context": "Anaesthesia record • Antibiotic prophylaxis was recorded.",
  "sentence": "Prophylactic antibiotics had been ___ before the incision.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Surgery",
  "level": "B2",
  "verb": "draw",
  "form": "past",
  "context": "Operation record • The surgeon prepared markings.",
  "sentence": "The surgeon ___ the planned incision before draping.",
  "note": "Past Simple reports a preparatory action."
 },
 {
  "topic": "Surgery",
  "level": "B2",
  "verb": "set",
  "form": "past",
  "context": "Fracture fixation • The image intensifier was positioned.",
  "sentence": "The radiographer ___ the C-arm to obtain a lateral view.",
  "note": "Past Simple reports a completed adjustment."
 },
 {
  "topic": "Surgery",
  "level": "B2",
  "verb": "take",
  "form": "part",
  "context": "Specimen handling • A tissue sample was collected.",
  "sentence": "A tissue sample was ___ for microbiological analysis.",
  "note": "Passive voice requires was plus V3."
 },
 {
  "topic": "Surgery",
  "level": "B2",
  "verb": "break",
  "form": "past",
  "context": "Intraoperative incident • An instrument failed.",
  "sentence": "A worn drill bit ___ during preparation of the screw hole.",
  "note": "Past Simple describes an unexpected incident."
 },
 {
  "topic": "Surgery",
  "level": "B2",
  "verb": "choose",
  "form": "past",
  "context": "Preoperative briefing • Implant selection was documented.",
  "sentence": "The team ___ a locking plate after reviewing the fracture pattern.",
  "note": "Past Simple reports a completed decision."
 },
 {
  "topic": "Surgery",
  "level": "C1",
  "verb": "undertake",
  "form": "part",
  "context": "Complex reconstruction • Multiple interventions were planned.",
  "sentence": "A staged approach had been ___ to reduce the surgical burden.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Surgery",
  "level": "C1",
  "verb": "oversee",
  "form": "past",
  "context": "Theatre supervision • A senior surgeon supported a trainee.",
  "sentence": "The consultant ___ the procedure and confirmed the final reduction.",
  "note": "Past Simple reports completed supervision."
 },
 {
  "topic": "Surgery",
  "level": "C1",
  "verb": "withdraw",
  "form": "past",
  "context": "Instrument handling • A guidewire was removed.",
  "sentence": "The surgeon ___ the guidewire under fluoroscopic control.",
  "note": "Past Simple reports removal of the guidewire."
 },
 {
  "topic": "Surgery",
  "level": "C1",
  "verb": "write",
  "form": "part",
  "context": "Operative record • Documentation was completed.",
  "sentence": "The operation note had been ___ before the patient reached the ward.",
  "note": "Past Perfect Passive requires V3."
 },
 {
  "topic": "Surgery",
  "level": "C1",
  "verb": "find",
  "form": "part",
  "context": "Intraoperative findings • A second exploration was performed.",
  "sentence": "No additional tissue injury had been ___ on re-examination.",
  "note": "Past Perfect Passive uses had been plus the participle."
 },
 {
  "topic": "Surgery",
  "level": "C1",
  "verb": "bind",
  "form": "part",
  "context": "Reconstruction • The graft had been secured.",
  "sentence": "The graft had been ___ to the surrounding tissue with sutures.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Ward",
  "level": "B1",
  "verb": "eat",
  "form": "past",
  "context": "Ward round • Dietary intake was documented.",
  "sentence": "The patient ___ breakfast without nausea.",
  "note": "Past Simple records a completed meal."
 },
 {
  "topic": "Ward",
  "level": "B1",
  "verb": "sleep",
  "form": "past",
  "context": "Nursing handover • Overnight rest was reviewed.",
  "sentence": "The patient ___ poorly because of pain.",
  "note": "Past Simple describes the previous night's sleep."
 },
 {
  "topic": "Ward",
  "level": "B1",
  "verb": "drink",
  "form": "past",
  "context": "Fluid chart • Oral intake was noted.",
  "sentence": "The patient ___ 200 mL of water at lunchtime.",
  "note": "Past Simple reports a completed intake."
 },
 {
  "topic": "Ward",
  "level": "B1",
  "verb": "sit",
  "form": "past",
  "context": "Physiotherapy review • Mobilisation was observed.",
  "sentence": "The patient ___ at the edge of the bed with assistance.",
  "note": "Past Simple records a completed activity."
 },
 {
  "topic": "Ward",
  "level": "B1",
  "verb": "stand",
  "form": "past",
  "context": "Rehabilitation • Transfers were assessed.",
  "sentence": "The patient ___ for 30 seconds with a walking frame.",
  "note": "Past Simple reports a completed functional task."
 },
 {
  "topic": "Ward",
  "level": "B1",
  "verb": "wake",
  "form": "past",
  "context": "Postoperative review • Sleep was disturbed.",
  "sentence": "The patient ___ twice during the night because of discomfort.",
  "note": "Past Simple reports previous sleep interruptions."
 },
 {
  "topic": "Ward",
  "level": "B2",
  "verb": "feed",
  "form": "past",
  "context": "Nursing care • Oral feeding was not possible.",
  "sentence": "The nurse ___ the patient according to the prescribed plan.",
  "note": "Past Simple records a completed care activity."
 },
 {
  "topic": "Ward",
  "level": "B2",
  "verb": "fall",
  "form": "past",
  "context": "Inpatient safety • The incident was reported.",
  "sentence": "The patient ___ while attempting to reach the bathroom.",
  "note": "Past Simple describes a completed incident."
 },
 {
  "topic": "Ward",
  "level": "B2",
  "verb": "hear",
  "form": "past",
  "context": "Nursing handover • A new complaint was noted.",
  "sentence": "The nurse ___ the patient report increasing pain after the dressing change.",
  "note": "Past Simple is used for what the nurse perceived."
 },
 {
  "topic": "Ward",
  "level": "B2",
  "verb": "keep",
  "form": "part",
  "context": "Infection prevention • The dressing remained intact.",
  "sentence": "The dressing had been ___ dry until the review.",
  "note": "Past Perfect Passive uses had been plus the participle."
 },
 {
  "topic": "Ward",
  "level": "B2",
  "verb": "rise",
  "form": "past",
  "context": "Monitoring • A temperature change triggered reassessment.",
  "sentence": "The patient's temperature ___ to 38.2°C overnight.",
  "note": "Past Simple reports a measured rise."
 },
 {
  "topic": "Ward",
  "level": "B2",
  "verb": "write",
  "form": "past",
  "context": "Nursing documentation • A care plan was updated.",
  "sentence": "The nurse ___ a new entry after the wound assessment.",
  "note": "Past Simple records a completed entry."
 },
 {
  "topic": "Ward",
  "level": "C1",
  "verb": "understand",
  "form": "part",
  "context": "Discharge planning • Comprehension was evaluated.",
  "sentence": "The team confirmed that the patient had ___ the mobility restrictions.",
  "note": "Past Perfect uses had plus V3."
 },
 {
  "topic": "Ward",
  "level": "C1",
  "verb": "overcome",
  "form": "past",
  "context": "Rehabilitation • An obstacle to mobilisation was addressed.",
  "sentence": "The patient ___ initial fear of walking after repeated practice.",
  "note": "Past Simple reports a completed improvement."
 },
 {
  "topic": "Ward",
  "level": "C1",
  "verb": "withhold",
  "form": "part",
  "context": "Medication review • A clinical concern prompted review.",
  "sentence": "The next dose had been ___ until the prescriber reassessed the patient.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Ward",
  "level": "C1",
  "verb": "mishear",
  "form": "past",
  "context": "Telephone handover • A medication name was repeated.",
  "sentence": "The receiving clinician initially ___ the drug name over the telephone.",
  "note": "Past Simple reports a communication error."
 },
 {
  "topic": "Ward",
  "level": "C1",
  "verb": "become",
  "form": "part",
  "context": "Condition review • A change was monitored.",
  "sentence": "The patient had ___ more alert by the time the consultant arrived.",
  "note": "Past Perfect uses had plus V3."
 },
 {
  "topic": "Ward",
  "level": "C1",
  "verb": "seek",
  "form": "part",
  "context": "Escalation • Additional advice was requested.",
  "sentence": "The nurse had ___ advice from the on-call doctor before the review.",
  "note": "Past Perfect uses had plus the participle."
 },
 {
  "topic": "Discharge",
  "level": "B1",
  "verb": "go",
  "form": "past",
  "context": "Discharge summary • A patient travelled home.",
  "sentence": "The patient ___ home with family support on Friday.",
  "note": "Past Simple reports a completed discharge."
 },
 {
  "topic": "Discharge",
  "level": "B1",
  "verb": "give",
  "form": "part",
  "context": "Discharge advice • Written instructions were provided.",
  "sentence": "The patient was ___ written instructions about dressing care.",
  "note": "Passive voice requires was plus V3."
 },
 {
  "topic": "Discharge",
  "level": "B1",
  "verb": "take",
  "form": "past",
  "context": "Medication reconciliation • A history was recorded.",
  "sentence": "The pharmacist ___ a complete medication history before discharge.",
  "note": "Past Simple reports a completed task."
 },
 {
  "topic": "Discharge",
  "level": "B1",
  "verb": "send",
  "form": "past",
  "context": "Communication • A summary was transmitted.",
  "sentence": "The ward clerk ___ the discharge summary to the GP yesterday.",
  "note": "Past Simple describes a completed transmission."
 },
 {
  "topic": "Discharge",
  "level": "B1",
  "verb": "meet",
  "form": "past",
  "context": "Rehabilitation • A patient reached a milestone.",
  "sentence": "The patient ___ the mobility goal before leaving hospital.",
  "note": "Past Simple reports a completed milestone."
 },
 {
  "topic": "Discharge",
  "level": "B1",
  "verb": "bring",
  "form": "part",
  "context": "Home medications • Family provided an updated list.",
  "sentence": "The family has ___ the updated prescription chart for review.",
  "note": "Present Perfect connects a past action to the current review."
 },
 {
  "topic": "Discharge",
  "level": "B2",
  "verb": "write",
  "form": "part",
  "context": "Discharge summary • Follow-up arrangements were documented.",
  "sentence": "The review date has been ___ in the discharge letter.",
  "note": "Present Perfect Passive uses has been plus V3."
 },
 {
  "topic": "Discharge",
  "level": "B2",
  "verb": "choose",
  "form": "part",
  "context": "Shared planning • Options were discussed.",
  "sentence": "The patient has ___ to continue rehabilitation as an outpatient.",
  "note": "Present Perfect uses has plus V3."
 },
 {
  "topic": "Discharge",
  "level": "B2",
  "verb": "leave",
  "form": "part",
  "context": "Post-discharge call • The patient is no longer on the ward.",
  "sentence": "The patient has ___ hospital and is recovering at home.",
  "note": "Present Perfect uses has plus V3."
 },
 {
  "topic": "Discharge",
  "level": "B2",
  "verb": "set",
  "form": "part",
  "context": "Follow-up arrangements • An appointment was agreed.",
  "sentence": "A follow-up appointment has been ___ for next Wednesday.",
  "note": "Present Perfect Passive uses has been plus V3."
 },
 {
  "topic": "Discharge",
  "level": "B2",
  "verb": "see",
  "form": "part",
  "context": "Discharge planning • Community support was assessed.",
  "sentence": "The social worker has ___ the patient about transport needs.",
  "note": "Present Perfect uses has plus the participle."
 },
 {
  "topic": "Discharge",
  "level": "B2",
  "verb": "read",
  "form": "part",
  "context": "Patient education • The leaflets were reviewed.",
  "sentence": "The patient confirmed that she had ___ the information leaflet.",
  "note": "Past Perfect uses had plus the participle."
 },
 {
  "topic": "Discharge",
  "level": "C1",
  "verb": "undertake",
  "form": "part",
  "context": "Rehabilitation report • Community therapy was arranged.",
  "sentence": "Outpatient strengthening had been ___ before the three-month review.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Discharge",
  "level": "C1",
  "verb": "foresee",
  "form": "part",
  "context": "Risk counselling • Potential obstacles were discussed.",
  "sentence": "The team had ___ difficulties with transport to follow-up appointments.",
  "note": "Past Perfect uses had plus the participle."
 },
 {
  "topic": "Discharge",
  "level": "C1",
  "verb": "overcome",
  "form": "part",
  "context": "Functional recovery • Earlier difficulties were resolved.",
  "sentence": "The patient had ___ initial mobility limitations by discharge.",
  "note": "Past Perfect uses had plus the participle."
 },
 {
  "topic": "Discharge",
  "level": "C1",
  "verb": "withdraw",
  "form": "part",
  "context": "Medication reconciliation • A prescription was discontinued.",
  "sentence": "The duplicate prescription had been ___ before the summary was issued.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Discharge",
  "level": "C1",
  "verb": "undergo",
  "form": "part",
  "context": "Discharge planning • Operative history was summarised.",
  "sentence": "The patient had ___ two debridement procedures during admission.",
  "note": "Past Perfect uses had plus V3."
 },
 {
  "topic": "Discharge",
  "level": "C1",
  "verb": "write",
  "form": "past",
  "context": "Referral correspondence • A doctor completed a letter.",
  "sentence": "The registrar ___ a concise referral to the rehabilitation service.",
  "note": "Past Simple reports a completed act."
 },
 {
  "topic": "Referral",
  "level": "B1",
  "verb": "write",
  "form": "past",
  "context": "Referral letter • A clinician contacted another service.",
  "sentence": "The GP ___ to the orthopaedic clinic about persistent knee pain.",
  "note": "Past Simple reports a completed referral."
 },
 {
  "topic": "Referral",
  "level": "B1",
  "verb": "send",
  "form": "part",
  "context": "Referral office • Documentation was transmitted.",
  "sentence": "The radiographs have been ___ to the receiving hospital.",
  "note": "Present Perfect Passive uses have been plus V3."
 },
 {
  "topic": "Referral",
  "level": "B1",
  "verb": "see",
  "form": "past",
  "context": "Clinic correspondence • A patient attended a review.",
  "sentence": "I ___ the patient in clinic last Thursday.",
  "note": "Past Simple reports the consultation date."
 },
 {
  "topic": "Referral",
  "level": "B1",
  "verb": "find",
  "form": "past",
  "context": "Examination summary • A clinician recorded the findings.",
  "sentence": "On examination, I ___ reduced active shoulder movement.",
  "note": "Past Simple reports the clinician's finding."
 },
 {
  "topic": "Referral",
  "level": "B1",
  "verb": "speak",
  "form": "past",
  "context": "Referral communication • The surgeon discussed transfer by telephone.",
  "sentence": "I ___ to the duty consultant before arranging the transfer.",
  "note": "Past Simple records the conversation."
 },
 {
  "topic": "Referral",
  "level": "B1",
  "verb": "have",
  "form": "past",
  "context": "Referral summary • The patient reported symptoms.",
  "sentence": "The patient ___ intermittent numbness for three days before presentation.",
  "note": "Past Simple describes a past symptom history."
 },
 {
  "topic": "Referral",
  "level": "B2",
  "verb": "undergo",
  "form": "part",
  "context": "Referral letter • Previous procedures were summarised.",
  "sentence": "The patient has ___ two previous arthroscopic procedures.",
  "note": "Present Perfect uses has plus V3."
 },
 {
  "topic": "Referral",
  "level": "B2",
  "verb": "become",
  "form": "past",
  "context": "Clinical course • Symptoms evolved before referral.",
  "sentence": "The pain ___ progressively worse during the week.",
  "note": "Past Simple reports progressive change in the past."
 },
 {
  "topic": "Referral",
  "level": "B2",
  "verb": "give",
  "form": "part",
  "context": "Medication history • Initial treatment was described.",
  "sentence": "The patient had been ___ oral analgesia before referral.",
  "note": "Past Perfect Passive requires the past participle."
 },
 {
  "topic": "Referral",
  "level": "B2",
  "verb": "choose",
  "form": "past",
  "context": "Specialist correspondence • The agreed treatment was documented.",
  "sentence": "Following discussion, the patient ___ conservative management.",
  "note": "Past Simple documents a completed decision."
 },
 {
  "topic": "Referral",
  "level": "B2",
  "verb": "know",
  "form": "part",
  "context": "Clinical history • A longstanding diagnosis was relevant.",
  "sentence": "The patient has ___ about the condition for several years.",
  "note": "Present Perfect requires has plus V3."
 },
 {
  "topic": "Referral",
  "level": "B2",
  "verb": "take",
  "form": "part",
  "context": "Investigations • Imaging had already been performed.",
  "sentence": "An MRI scan had been ___ before the referral was sent.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Referral",
  "level": "C1",
  "verb": "arise",
  "form": "past",
  "context": "Referral letter • A postoperative issue developed.",
  "sentence": "A new concern ___ during the second week after surgery.",
  "note": "Past Simple reports when the concern developed."
 },
 {
  "topic": "Referral",
  "level": "C1",
  "verb": "withdraw",
  "form": "part",
  "context": "Clinical history • A medication had been stopped.",
  "sentence": "The previous treatment was ___ after the documented reaction.",
  "note": "Passive voice requires was plus the past participle."
 },
 {
  "topic": "Referral",
  "level": "C1",
  "verb": "seek",
  "form": "part",
  "context": "Inter-hospital communication • Advice was documented.",
  "sentence": "Further specialist input had been ___ before the case was escalated.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Referral",
  "level": "C1",
  "verb": "misread",
  "form": "past",
  "context": "History correction • Information from another hospital was clarified.",
  "sentence": "The initial team ___ the referral date during the telephone handover.",
  "note": "Past Simple reports an earlier documentation mistake."
 },
 {
  "topic": "Referral",
  "level": "C1",
  "verb": "undertake",
  "form": "part",
  "context": "Specialist letter • Rehabilitation had occurred.",
  "sentence": "The patient had ___ several weeks of supervised therapy before review.",
  "note": "Past Perfect uses had plus V3."
 },
 {
  "topic": "Referral",
  "level": "C1",
  "verb": "rewrite",
  "form": "past",
  "context": "Referral letter • A summary was clarified.",
  "sentence": "The junior doctor ___ the letter to make the reason for referral explicit.",
  "note": "Past Simple describes a completed revision."
 },
 {
  "topic": "Communication",
  "level": "B1",
  "verb": "tell",
  "form": "past",
  "context": "Patient consultation • A diagnosis was explained.",
  "sentence": "I ___ the patient that the radiographs showed no new fracture.",
  "note": "Past Simple reports a completed discussion."
 },
 {
  "topic": "Communication",
  "level": "B1",
  "verb": "say",
  "form": "past",
  "context": "History-taking • The patient reported a concern.",
  "sentence": "The patient ___ the pain was worse at night.",
  "note": "Past Simple introduces reported speech."
 },
 {
  "topic": "Communication",
  "level": "B1",
  "verb": "hear",
  "form": "past",
  "context": "Consultation • A patient described clicking.",
  "sentence": "I ___ a clicking sound when the patient moved the knee.",
  "note": "Past Simple reports what the clinician noticed."
 },
 {
  "topic": "Communication",
  "level": "B1",
  "verb": "feel",
  "form": "past",
  "context": "Symptom history • The patient described an earlier episode.",
  "sentence": "She ___ short of breath after climbing the stairs.",
  "note": "Past Simple reports a past symptom."
 },
 {
  "topic": "Communication",
  "level": "B1",
  "verb": "speak",
  "form": "past",
  "context": "Family meeting • The team explained the plan.",
  "sentence": "The clinician ___ with the patient's family after the assessment.",
  "note": "Past Simple describes a completed conversation."
 },
 {
  "topic": "Communication",
  "level": "B1",
  "verb": "understand",
  "form": "past",
  "context": "Teach-back • Comprehension was reviewed.",
  "sentence": "The patient ___ the instructions after a second explanation.",
  "note": "Past Simple reports the outcome of education."
 },
 {
  "topic": "Communication",
  "level": "B2",
  "verb": "give",
  "form": "part",
  "context": "Shared decision-making • Options were discussed.",
  "sentence": "The patient has been ___ time to consider both options.",
  "note": "Present Perfect Passive uses has been plus V3."
 },
 {
  "topic": "Communication",
  "level": "B2",
  "verb": "make",
  "form": "part",
  "context": "Consent • The patient reached a decision.",
  "sentence": "The patient has ___ an informed decision after discussing the risks.",
  "note": "Present Perfect requires has plus the past participle."
 },
 {
  "topic": "Communication",
  "level": "B2",
  "verb": "see",
  "form": "part",
  "context": "Information delivery • Written material was reviewed.",
  "sentence": "The patient has ___ the photographs used to explain the procedure.",
  "note": "Present Perfect links past review with current understanding."
 },
 {
  "topic": "Communication",
  "level": "B2",
  "verb": "know",
  "form": "past",
  "context": "Consultation history • A family had prior information.",
  "sentence": "The relatives ___ about the diagnosis before the meeting.",
  "note": "Past Simple describes previous awareness."
 },
 {
  "topic": "Communication",
  "level": "B2",
  "verb": "forget",
  "form": "past",
  "context": "Follow-up discussion • A patient did not recall an instruction.",
  "sentence": "The patient ___ to bring the medication list to review.",
  "note": "Past Simple reports a completed omission."
 },
 {
  "topic": "Communication",
  "level": "B2",
  "verb": "teach",
  "form": "past",
  "context": "Patient education • The nurse demonstrated a technique.",
  "sentence": "The physiotherapist ___ the patient how to use crutches safely.",
  "note": "Past Simple reports completed education."
 },
 {
  "topic": "Communication",
  "level": "C1",
  "verb": "misunderstand",
  "form": "part",
  "context": "Consent review • A concern was identified.",
  "sentence": "The patient had ___ the distinction between risks and expected effects.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Communication",
  "level": "C1",
  "verb": "withhold",
  "form": "past",
  "context": "Information-sharing • The patient declined disclosure to relatives.",
  "sentence": "The patient ___ permission to share the diagnosis with family members.",
  "note": "Past Simple records a completed refusal."
 },
 {
  "topic": "Communication",
  "level": "C1",
  "verb": "seek",
  "form": "past",
  "context": "Shared decisions • A patient asked for another opinion.",
  "sentence": "The patient ___ clarification before agreeing to the procedure.",
  "note": "Past Simple describes an earlier request."
 },
 {
  "topic": "Communication",
  "level": "C1",
  "verb": "write",
  "form": "part",
  "context": "Clinic correspondence • Written information was provided.",
  "sentence": "A summary of the discussion had been ___ for the patient to take home.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Communication",
  "level": "C1",
  "verb": "forget",
  "form": "part",
  "context": "Clinic follow-up • Earlier advice was repeated.",
  "sentence": "The patient had ___ the date of the follow-up appointment.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Communication",
  "level": "C1",
  "verb": "overcome",
  "form": "past",
  "context": "Rehabilitation counselling • Anxiety lessened with support.",
  "sentence": "The patient ___ anxiety about walking after repeated supervised practice.",
  "note": "Past Simple reports change after an intervention."
 },
 {
  "topic": "Investigations",
  "level": "B1",
  "verb": "draw",
  "form": "past",
  "context": "Laboratory • Samples were collected.",
  "sentence": "The phlebotomist ___ blood for a full blood count.",
  "note": "Past Simple reports a completed sampling step."
 },
 {
  "topic": "Investigations",
  "level": "B1",
  "verb": "take",
  "form": "past",
  "context": "Radiology • Imaging was performed.",
  "sentence": "The radiographer ___ a lateral knee radiograph.",
  "note": "Past Simple reports a completed examination."
 },
 {
  "topic": "Investigations",
  "level": "B1",
  "verb": "find",
  "form": "past",
  "context": "Ultrasound report • The clinician documented a finding.",
  "sentence": "The scan ___ no evidence of a fluid collection.",
  "note": "Past Simple reports a completed investigation finding."
 },
 {
  "topic": "Investigations",
  "level": "B1",
  "verb": "show",
  "form": "past",
  "context": "X-ray report • The findings were documented.",
  "sentence": "The X-ray ___ a displaced fracture of the distal ulna.",
  "note": "Past Simple reports what the imaging demonstrated."
 },
 {
  "topic": "Investigations",
  "level": "B1",
  "verb": "give",
  "form": "past",
  "context": "Results communication • The laboratory telephoned a result.",
  "sentence": "The scientist ___ the result to the ward by telephone.",
  "note": "Past Simple reports a completed communication."
 },
 {
  "topic": "Investigations",
  "level": "B1",
  "verb": "read",
  "form": "past",
  "context": "Radiology review • A clinician reviewed the report.",
  "sentence": "The registrar ___ the CT report before examining the patient.",
  "note": "Past Simple reports a completed reading event."
 },
 {
  "topic": "Investigations",
  "level": "B2",
  "verb": "see",
  "form": "part",
  "context": "Radiology discussion • Several clinicians reviewed images.",
  "sentence": "The images have been ___ by the on-call radiologist.",
  "note": "Present Perfect Passive uses have been plus V3."
 },
 {
  "topic": "Investigations",
  "level": "B2",
  "verb": "take",
  "form": "part",
  "context": "Blood testing • A specimen was sent to the laboratory.",
  "sentence": "A repeat sample has been ___ to confirm the result.",
  "note": "Present Perfect Passive requires V3."
 },
 {
  "topic": "Investigations",
  "level": "B2",
  "verb": "rise",
  "form": "past",
  "context": "Serial tests • Two laboratory measurements were compared.",
  "sentence": "The inflammatory marker ___ between the two tests.",
  "note": "Past Simple documents a measured increase."
 },
 {
  "topic": "Investigations",
  "level": "B2",
  "verb": "fall",
  "form": "past",
  "context": "Serial measurements • An improvement was noted.",
  "sentence": "The creatinine concentration ___ after rehydration.",
  "note": "Past Simple reports the earlier measured change."
 },
 {
  "topic": "Investigations",
  "level": "B2",
  "verb": "write",
  "form": "part",
  "context": "Radiology report • A report had already been issued.",
  "sentence": "The preliminary findings had been ___ before the multidisciplinary meeting.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Investigations",
  "level": "B2",
  "verb": "send",
  "form": "part",
  "context": "Specimen transport • Samples were transferred off-site.",
  "sentence": "The cultures have been ___ to the reference laboratory.",
  "note": "Present Perfect Passive uses have been plus V3."
 },
 {
  "topic": "Investigations",
  "level": "C1",
  "verb": "undergo",
  "form": "part",
  "context": "Diagnostic pathway • Several examinations preceded transfer.",
  "sentence": "The patient had ___ MRI before the spinal team reviewed the case.",
  "note": "Past Perfect uses had plus the participle."
 },
 {
  "topic": "Investigations",
  "level": "C1",
  "verb": "seek",
  "form": "part",
  "context": "Second-opinion request • Imaging findings were disputed.",
  "sentence": "An independent radiology opinion had been ___ before the treatment plan changed.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Investigations",
  "level": "C1",
  "verb": "withdraw",
  "form": "past",
  "context": "Specimen collection • The syringe was removed after sampling.",
  "sentence": "The clinician ___ the needle after collecting the aspirate.",
  "note": "Past Simple reports removal after the sampling."
 },
 {
  "topic": "Investigations",
  "level": "C1",
  "verb": "misread",
  "form": "past",
  "context": "Safety review • An initial value was corrected.",
  "sentence": "The clinician initially ___ the decimal point on the printed result.",
  "note": "Past Simple describes an interpretation error."
 },
 {
  "topic": "Investigations",
  "level": "C1",
  "verb": "come",
  "form": "part",
  "context": "Laboratory turnaround • Results arrived later than expected.",
  "sentence": "The culture results had not ___ back when the referral was written.",
  "note": "Past Perfect negative uses had not plus V3."
 },
 {
  "topic": "Investigations",
  "level": "C1",
  "verb": "show",
  "form": "part",
  "context": "Clinical review • Imaging was discussed at a conference.",
  "sentence": "The imaging had ___ interval callus formation by the latest review.",
  "note": "Past Perfect uses had plus the past participle."
 },
 {
  "topic": "Medication",
  "level": "B1",
  "verb": "take",
  "form": "past",
  "context": "Medication history • Routine medication use was reviewed.",
  "sentence": "The patient ___ the morning dose before attending clinic.",
  "note": "Past Simple reports a completed dose."
 },
 {
  "topic": "Medication",
  "level": "B1",
  "verb": "give",
  "form": "past",
  "context": "Nursing documentation • A scheduled medication was administered.",
  "sentence": "The nurse ___ the prescribed medication at 14:00.",
  "note": "Past Simple records a completed administration."
 },
 {
  "topic": "Medication",
  "level": "B1",
  "verb": "forget",
  "form": "past",
  "context": "Medication reconciliation • A missed dose was recorded.",
  "sentence": "The patient ___ to take one evening dose last week.",
  "note": "Past Simple records an earlier omission."
 },
 {
  "topic": "Medication",
  "level": "B1",
  "verb": "buy",
  "form": "past",
  "context": "History-taking • The patient mentioned an OTC product.",
  "sentence": "The patient ___ an over-the-counter remedy from a pharmacy.",
  "note": "Past Simple reports a past purchase."
 },
 {
  "topic": "Medication",
  "level": "B1",
  "verb": "bring",
  "form": "past",
  "context": "Clinic review • The patient presented a medication list.",
  "sentence": "She ___ the original packaging to the appointment.",
  "note": "Past Simple reports a completed action."
 },
 {
  "topic": "Medication",
  "level": "B1",
  "verb": "feel",
  "form": "past",
  "context": "Adverse-effect history • Symptoms followed a new prescription.",
  "sentence": "The patient ___ nauseated after taking the first dose.",
  "note": "Past Simple describes a past symptom."
 },
 {
  "topic": "Medication",
  "level": "B2",
  "verb": "give",
  "form": "part",
  "context": "Drug chart • A medicine had already been administered.",
  "sentence": "The first dose had been ___ before the new prescription arrived.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Medication",
  "level": "B2",
  "verb": "take",
  "form": "part",
  "context": "Medication adherence • Timing was reviewed.",
  "sentence": "The patient has ___ the medicine as instructed since discharge.",
  "note": "Present Perfect uses has plus the past participle."
 },
 {
  "topic": "Medication",
  "level": "B2",
  "verb": "write",
  "form": "part",
  "context": "Prescription review • An order was documented.",
  "sentence": "The prescription has been ___ clearly in the electronic record.",
  "note": "Present Perfect Passive uses has been plus V3."
 },
 {
  "topic": "Medication",
  "level": "B2",
  "verb": "withhold",
  "form": "part",
  "context": "Safety check • A medicine was paused pending assessment.",
  "sentence": "The next dose was ___ until the team reviewed the blood results.",
  "note": "Passive voice uses was plus V3."
 },
 {
  "topic": "Medication",
  "level": "B2",
  "verb": "send",
  "form": "part",
  "context": "Community pharmacy • A prescription was transmitted.",
  "sentence": "The updated prescription has been ___ to the community pharmacy.",
  "note": "Present Perfect Passive uses has been plus V3."
 },
 {
  "topic": "Medication",
  "level": "B2",
  "verb": "choose",
  "form": "past",
  "context": "Shared planning • Options were considered.",
  "sentence": "After counselling, the patient ___ the simpler dosing schedule.",
  "note": "Past Simple reports a completed choice."
 },
 {
  "topic": "Medication",
  "level": "C1",
  "verb": "withdraw",
  "form": "part",
  "context": "Pharmacovigilance • A drug was discontinued after a reaction.",
  "sentence": "The suspected medicine had been ___ before the allergy assessment.",
  "note": "Past Perfect Passive uses had been plus V3."
 },
 {
  "topic": "Medication",
  "level": "C1",
  "verb": "overcome",
  "form": "part",
  "context": "Adherence review • Earlier difficulties improved.",
  "sentence": "The patient had ___ problems with the dosing schedule by follow-up.",
  "note": "Past Perfect uses had plus V3."
 },
 {
  "topic": "Medication",
  "level": "C1",
  "verb": "foresee",
  "form": "past",
  "context": "Medication review • A potential interaction was identified.",
  "sentence": "The pharmacist ___ a possible interaction during reconciliation.",
  "note": "Past Simple describes a clinical prediction in the past."
 },
 {
  "topic": "Medication",
  "level": "C1",
  "verb": "misunderstand",
  "form": "past",
  "context": "Dose clarification • A patient had interpreted instructions incorrectly.",
  "sentence": "The patient ___ the instruction to take the medication with food.",
  "note": "Past Simple reports a past misunderstanding."
 },
 {
  "topic": "Medication",
  "level": "C1",
  "verb": "seek",
  "form": "past",
  "context": "Medication counselling • A patient requested information.",
  "sentence": "The patient ___ advice before taking the new prescription.",
  "note": "Past Simple describes a completed request."
 },
 {
  "topic": "Medication",
  "level": "C1",
  "verb": "undertake",
  "form": "part",
  "context": "Quality audit • A medication reconciliation had been completed.",
  "sentence": "The pharmacist had ___ a detailed review of duplicate prescriptions.",
  "note": "Past Perfect uses had plus V3."
 }
];
