/* Irregular Advance 2.0.5 · Vasyl Shlemko Development · offline-first, zero trackers */
(function(){
'use strict';
const KEY='famous37.irregularly.v1';
const $=s=>document.querySelector(s);
const tNow=()=>Date.now();
const todayKey=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const DAY=86400000, MIN=60000;
let state={lang:'en',theme:'dark',fontSize:'standard',sound:true,accent:'en-us',speechRate:1,audioEngine:'natural',group:'top50',goal:10,medicalTopic:'all',medicalLevel:'all',medicalMode:'mixed',medicalCount:10,medicalSeen:{},medicalScores:{},medicalStats:{attempts:0,correct:0},perfectSessions:0,records:{},introduced:{},lastSet:[],favorites:[],xp:0,total:0,correct:0,days:{},lastActive:''};
try { const saved=JSON.parse(localStorage.getItem(KEY)||'null'); if(saved && typeof saved==='object') state={...state,...saved,records:saved.records||{},favorites:Array.isArray(saved.favorites)?saved.favorites:[],introduced:saved.introduced||{},lastSet:Array.isArray(saved.lastSet)?saved.lastSet:[],days:saved.days||{}}; }catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
if(state.typographyRevision!==1){state.fontSize='standard';state.typographyRevision=1;save();}
if(!state.group)state.group='top50';
if(!state.medicalSeen||typeof state.medicalSeen!=='object')state.medicalSeen={};
if(!state.medicalScores||typeof state.medicalScores!=='object')state.medicalScores={};
if(!state.medicalStats||typeof state.medicalStats!=='object')state.medicalStats={attempts:0,correct:0};
if(state.separatePracticeRevision!==1){for(const [id,r] of Object.entries(state.records)){if(r&&r.seen>0&&!state.introduced[id])state.introduced[id]={times:1,at:0,firstDay:'legacy',hard:false};}state.separatePracticeRevision=1;save();}
// One-time language migration for v1.6: English by default, with user choice thereafter.
if(state.languageRevision!==2){state.lang='en';state.languageRevision=2;save();}
// Dark-only edition: override any stored Auto/Light choice, preserve all learning data.
if(state.theme!=='dark'){state.theme='dark';save();}

const esc=(s)=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TRANSLATIONS={
 en:{home:'Home',verbs:'Verbs',practice:'Practice',progress:'Progress',settings:'Settings',hi:'Make progress every day.',intro:'Master irregular verbs with smart practice. Learn at your own pace, completely offline.',learnToday:'Your learning journey',continue:'Start learning',mastered:'Mastered',studied:'Practised',streak:'Day streak',dailyGoal:'Daily goal',verbsDone:'new verbs learned today',quick:'Choose your activity',flashcards:'Flashcards',flashSub:'Flip, recall, remember',quiz:'Quick quiz',quizSub:'Test your verb forms',type:'Type the answer',typeSub:'Improve active recall',oet:'Medical English',oetSub:'Realistic clinical language',yourWords:'Explore verbs',browse:'Browse all',favorites:'Favourites',essential:'Essential',everyday:'Everyday',advanced:'Advanced',all:'All verbs',search:'Search a verb, meaning or translation…',items:'verbs',noMatches:'No matching verbs',trySearch:'Try another search or filter.',past:'Past Simple',part:'Past Participle',base:'Base form',meaning:'Meaning',examples:'In context',noExample:'Say the three forms aloud and build your own sentence.',back:'Back',listen:'Listen',addFav:'Save verb',removeFav:'Saved',startPractice:'Practise this verb',start:'Start',mix:'Mixed training',mixSub:'Choices and spelling together',choices:'Multiple choice',choicesSub:'Pick the correct form',spelling:'Spelling challenge',spellingSub:'Type it from memory',oetTitle:'Clinical English practice',oetDesc:'182 original clinical scenarios across nine specialties, B1–C1. Practise V2/V3 in patient notes, referrals, handovers and consultations.',oetDisclaimer:'OET-inspired language practice. Not official OET questions, not endorsed by OET.',review:'Due for review',reviewSub:'Smart repetition at the right time',cards:'cards',question:'Question',of:'of',whatPast:'What is the Past Simple of',whatPart:'What is the Past Participle of',typePast:'Type the Past Simple of',typePart:'Type the Past Participle of',select:'Choose one answer',write:'Write your answer',check:'Check answer',next:'Next question',correct:'Correct!',incorrect:'Not quite',answer:'Correct answer',finish:'Session complete',great:'Great work! Every repetition makes you stronger.',accuracy:'Accuracy',earned:'XP earned',again:'Try another',homebtn:'Return home',tap:'Tap to reveal forms',againCard:'Again',goodCard:'Got it',easyCard:'Easy',cardsDone:'Session finished',repeat:'Study more',statistics:'Your progress',statsSub:'Your consistency matters more than perfection.',ofMastered:'of all verbs mastered',learning:'Learning',notStarted:'Not started',accuracyAll:'Overall accuracy',totalAnswers:'Questions answered',achievements:'Achievements',firstBadge:'First step',tenBadge:'10 mastered',fiftyBadge:'50 mastered',weekBadge:'7-day streak',hundredBadge:'100 answers',perfectBadge:'Perfect 10',unlock:'Locked',unlocked:'Unlocked',settingsTitle:'Personalise your learning',language:'Language',languageSub:'App interface language',appearance:'Appearance',appearanceSub:'Light, dark or system',goal:'Daily goal',goalSub:'New verbs to learn each day',sound:'Pronunciation',soundSub:'Offline pronunciation of all verb forms and example sentences',reset:'Reset learning progress',resetSub:'Delete XP, streaks and verb history',resetConfirm:'Delete learning progress? This cannot be undone. Your preferences will remain.',about:'About this app',aboutBody:'253 irregular verbs • 182 original OET-inspired clinical tasks • selectable levels, topics and formats • smart mistake review. Offline, no ads or accounts.',credit:'Vasyl Shlemko Development',allLevels:'All levels',quickSession:'10 questions',noDue:'Nothing due right now — explore new verbs instead.',pronounceError:'Speech output is unavailable on this device.',doneToday:'You reached today’s goal!',medicalCases:'Clinical cases',noFav:'No saved verbs yet',noFavSub:'Tap ☆ beside any verb to save it here.',follow:'Build your streak by practising tomorrow.',explore:'Explore all verbs',savedToFav:'Saved to favourites',removedFav:'Removed from favourites'},
 uk:{home:'Головна',verbs:'Дієслова',practice:'Вправи',progress:'Прогрес',settings:'Налаштування',hi:'Краще щодня.',intro:'Вивчай неправильні дієслова у власному темпі. Розумні повторення й повна робота офлайн.',learnToday:'Твій шлях до знань',continue:'Почати вивчення',mastered:'Засвоєно',studied:'Відповідей',streak:'Днів поспіль',dailyGoal:'Денна ціль',verbsDone:'нових дієслів сьогодні',quick:'Обери активність',flashcards:'Картки',flashSub:'Пригадай і перевір себе',quiz:'Швидкий тест',quizSub:'Перевір форми дієслів',type:'Впиши відповідь',typeSub:'Тренуй памʼять',oet:'Медична англійська',oetSub:'Приклади з клінічної практики',yourWords:'Словник',browse:'Усі дієслова',favorites:'Обрані',essential:'Основні',everyday:'Повсякденні',advanced:'Складні',all:'Усі дієслова',search:'Дієслово, значення чи переклад…',items:'дієслів',noMatches:'Нічого не знайдено',trySearch:'Зміни запит або фільтр.',past:'Минулий час V2',part:'Дієприкметник V3',base:'Початкова форма V1',meaning:'Значення',examples:'У контексті',noExample:'Вимов усі три форми й склади своє речення.',back:'Назад',listen:'Прослухати',addFav:'Зберегти',removeFav:'Збережено',startPractice:'Тренувати дієслово',start:'Почати',mix:'Змішані вправи',mixSub:'Вибір + написання',choices:'Обери відповідь',choicesSub:'Знайди правильну форму',spelling:'Написання',spellingSub:'Відтвори по памʼяті',oetTitle:'Клінічна англійська',oetDesc:'182 авторські клінічні ситуації з дев’яти напрямів, рівні B1–C1. Відпрацьовуй V2/V3 у документації, направленнях та консультаціях.',oetDisclaimer:'Вправи за мотивами формату OET. Не є офіційними питаннями OET.',review:'Час повторити',reviewSub:'Інтервальне повторення',cards:'карток',question:'Питання',of:'із',whatPast:'Яка форма Past Simple для',whatPart:'Яка форма Past Participle для',typePast:'Впиши Past Simple для',typePart:'Впиши Past Participle для',select:'Обери відповідь',write:'Напиши відповідь',check:'Перевірити',next:'Наступне питання',correct:'Правильно!',incorrect:'Не зовсім',answer:'Правильна відповідь',finish:'Тренування завершено',great:'Чудова робота! Кожне повторення зміцнює памʼять.',accuracy:'Точність',earned:'Отримано XP',again:'Ще один тест',homebtn:'На головну',tap:'Натисни, щоб побачити всі форми',againCard:'Повторити',goodCard:'Знаю',easyCard:'Легко',cardsDone:'Картки завершено',repeat:'Продовжити',statistics:'Твій прогрес',statsSub:'Послідовність важливіша за ідеальність.',ofMastered:'з усіх дієслів засвоєно',learning:'У процесі',notStarted:'Не розпочато',accuracyAll:'Загальна точність',totalAnswers:'Усього відповідей',achievements:'Досягнення',firstBadge:'Перший крок',tenBadge:'10 засвоєно',fiftyBadge:'50 засвоєно',weekBadge:'7 днів поспіль',hundredBadge:'100 відповідей',perfectBadge:'10 без помилок',unlock:'Закрито',unlocked:'Відкрито',settingsTitle:'Твоє навчання',language:'Мова',languageSub:'Мова інтерфейсу',appearance:'Тема',appearanceSub:'Світла, темна чи системна',goal:'Денна ціль',goalSub:'Кількість нових дієслів щодня',sound:'Вимова',soundSub:'Офлайнове озвучення форм дієслів і прикладів речень',reset:'Обнулити прогрес',resetSub:'Очистити XP, серії та історію вправ',resetConfirm:'Видалити навчальний прогрес? Повернути його неможливо. Налаштування залишаться.',about:'Про застосунок',aboutBody:'253 неправильні дієслова • 182 авторські клінічні вправи в стилі OET • вибір тем і рівнів • повторення помилок. Автономно, без реклами.',credit:'Vasyl Shlemko Development',allLevels:'Усі рівні',quickSession:'10 запитань',noDue:'Наразі нічого повторювати. Вивчай нові дієслова!',pronounceError:'Озвучення недоступне на цьому пристрої.',doneToday:'Ти досягнув сьогоднішньої цілі!',medicalCases:'Клінічні ситуації',noFav:'Обраних дієслів ще немає',noFavSub:'Натисни ☆ біля дієслова, щоб зберегти його.',follow:'Повертайся завтра, щоб продовжити серію.',explore:'Переглянути дієслова',savedToFav:'Додано в обране',removedFav:'Видалено з обраного'}
};
function uiLang(){return state.lang==='system'?(/^uk(?:-|$)/i.test(navigator.language||'en')?'uk':'en'):(state.lang==='uk'?'uk':'en')}
function L(k){return TRANSLATIONS[uiLang()]?.[k]||TRANSLATIONS.en[k]||k}
const GUIDED={
 en:{learnTitle:'Learn the words first',learnSub:'Look at the word, reveal V2 and V3, listen, then practise without hints.',learnStep:'1 · Learn',testStep:'2 · Test',reviewStep:'3 · Review',newWords:'Continue today’s lesson',wordMeaning:'Meaning',showForms:'Reveal V2 + V3',memoryHint:'Learn the forms before you test yourself.',reviewAgain:'Need more practice',gotIt:'I remember this',nextVerb:'Next word',lastVerb:'Finish lesson',learnFinished:'Lesson complete',learnedCount:'Words studied',learnedNow:'Ready to practise?',learnResult:'You have seen all the forms. Now type V2 and V3 without looking.',testThisSet:'Test these words',reviewHard:'Review difficult words',newLesson:'Learn a new set',testTwo:'Type both forms',testTwoSub:'Check V2 and V3 separately, without hints',testSet:'Test your last lesson',learnFirst:'Learn a few verbs first to unlock testing.',beginLearn:'Go to flashcards',learnBank:'Words introduced',studyTip:'Revealing a card does not count as a correct answer. Tests determine mastery.',remembered:'Remembered',difficult:'Needs review',lastSet:'Last studied set',lessonFlow:'Study → Recall → Review',setSize:'Lesson size follows daily goal',backToLearn:'Back to learning',noHard:'No difficult words in this set.',reviewDue:'Review due words',testNow:'Start recall test',phaseLearn:'LEARN',phaseTest:'RECALL TEST',noneToTest:'Study a set of flashcards before taking a test.',ready:'Ready to test this verb?',listenForms:'Listen to all forms',questionPrompt:'Write both forms from memory',answerNote:'V2 and V3 are marked independently.',meaningSub:'Learn the meaning and pronunciation first',learnSummary:'Studied this lesson',learnedPreviously:'Previously studied',statusPreview:'First learn the forms on a card',seeLesson:'Study this verb',revisit:'Needs reinforcement',sourceExamples:'Examples to remember',nextTry:'Try your set',chooseWords:'Choose your next step'},
 uk:{learnTitle:'Спочатку вивчи слова',learnSub:'Подивись на слово, відкрий V2 і V3, прослухай та перевір себе без підказок.',learnStep:'1 · Вивчення',testStep:'2 · Перевірка',reviewStep:'3 · Повторення',newWords:'Продовжити навчання',wordMeaning:'Значення',showForms:'Показати V2 + V3',memoryHint:'Спочатку вивчи форми, а тоді перевір пам’ять.',reviewAgain:'Треба повторити',gotIt:'Запам’ятав',nextVerb:'Наступне слово',lastVerb:'Завершити урок',learnFinished:'Урок завершено',learnedCount:'Вивчено слів',learnedNow:'Готовий до перевірки?',learnResult:'Ти переглянув усі форми. Тепер впиши V2 і V3 без підказок.',testThisSet:'Перевірити ці слова',reviewHard:'Повторити складні слова',newLesson:'Вивчити новий набір',testTwo:'Вписати обидві форми',testTwoSub:'Перевірка V2 та V3 окремо, без підказок',testSet:'Перевірити останній урок',learnFirst:'Для тесту спочатку вивчи кілька дієслів.',beginLearn:'Перейти до карток',learnBank:'Слів переглянуто',studyTip:'Перегляд карток не рахується правильною відповіддю. Засвоєння визначають тести.',remembered:'Запам’ятав',difficult:'Треба повторити',lastSet:'Останній набір',lessonFlow:'Вивчення → Тест → Повторення',setSize:'Розмір уроку відповідає денній нормі',backToLearn:'До вивчення',noHard:'Складних слів у наборі немає.',reviewDue:'Повторити слова',testNow:'Почати перевірку',phaseLearn:'ВИВЧЕННЯ',phaseTest:'ПЕРЕВІРКА',noneToTest:'Перед тестом вивчи слова на картках.',ready:'Готовий перевірити слово?',listenForms:'Прослухати всі форми',questionPrompt:'Напиши обидві форми з пам’яті',answerNote:'V2 та V3 оцінюються окремо.',meaningSub:'Спочатку вивчи значення й вимову',learnSummary:'Переглянуто в уроці',learnedPreviously:'Вже вивчено',statusPreview:'Спочатку ознайомся з формами',seeLesson:'Вивчити це слово',revisit:'Потребує повторення',sourceExamples:'Приклади для запам’ятовування',nextTry:'Перевірити набір',chooseWords:'Обери наступний крок'}
};
function G(k){return GUIDED[uiLang()]?.[k]||GUIDED.en[k]||k}

/* v1.7 · curated learning cohorts; original IDs are stable for user progress */
const FREQ_ORDER=`be have do say go get make know think take see come give find tell become show leave feel put bring begin keep hold write stand hear let mean set meet run pay sit speak read grow lose fall send build understand draw break spend cut rise drive buy wear choose eat drink sleep catch teach win sell lead learn wake throw forget fight hurt lay lie ride shake ring sing swim fly hide hit cost shut strike steal blow bite beat bear bend burn seek shoot stick sweep tear wear withdraw arise freeze feed hang deal light quit slide shine smell spill spin lend forgive forbid`.split(' ');
const SORTED=[...VERBS].sort((a,b)=>{const x=FREQ_ORDER.indexOf(a.base),y=FREQ_ORDER.indexOf(b.base);return (x<0?999:x)-(y<0?999:y)||a.base.localeCompare(b.base)});
const STUDY_GROUPS=[
 ['top25','Essential 25','Найважливіші 25'],['top50','Essential 50','Найважливіші 50'],['top100','Essential 100','Найважливіші 100'],
 ['top150','Common 150','Поширені 150'],['full','Full dictionary','Повний словник'],
 ['aaa','Pattern AAA','Форми AAA'],['abb','Pattern ABB','Форми ABB'],['aba','Pattern ABA','Форми ABA'],['abc','Pattern ABC','Форми ABC'],
 ['medical','Medical English','Медична англійська'],['movement','Movement','Рух і переміщення'],['communication','Communication','Спілкування']
];
const MEDICAL=new Set('become bleed break bring burn catch choose cut draw drive eat fall feed feel find freeze get give go grow have hear hold hurt know lay leave lose make meet put read rise run say see send set shake sit sleep speak spend stand take teach tear tell think throw understand undergo undertake wake wear withdraw write'.split(' '));
const MOVEMENT=new Set('arise awake bend blow bring burst catch come creep dig dive draw drive fall flee fling fly go grow hang jump kneel leap leave lie ride rise run sit slide slip spring stand step stride swim swing take throw tread walk withdraw'.split(' '));
const COMMUNICATION=new Set('behold bid broadcast bring choose deal draw dream feel find forbid forgive hear know learn mean meet mishear mislead misread mistake misunderstand read say seek sell send show sing speak spell swear teach tell think understand write rewrite retell'.split(' '));
function verbPattern(v){const a=v.base,b=v.past.split('/')[0],c=v.part.split('/')[0];return a===b&&b===c?'aaa':b===c?'abb':a===c?'aba':'abc'}
function groupPool(key=state.group){
 if(/^top(25|50|100|150)$/.test(key))return SORTED.slice(0,Number(key.slice(3)));
 if(key==='full')return SORTED;
 if(['aaa','abb','aba','abc'].includes(key))return SORTED.filter(v=>verbPattern(v)===key);
 if(key==='medical')return SORTED.filter(v=>MEDICAL.has(v.base));
 if(key==='movement')return SORTED.filter(v=>MOVEMENT.has(v.base));
 if(key==='communication')return SORTED.filter(v=>COMMUNICATION.has(v.base));
 return SORTED.slice(0,50);
}
function groupName(key=state.group){const group=STUDY_GROUPS.find(g=>g[0]===key)||STUDY_GROUPS[1];return group[uiLang()==='uk'?2:1]}
function groupSelect(){return `<label class="group-selector"><span>📚 ${uiLang()==='uk'?'Група для вивчення':'Learning group'}</span><select id="learningGroup" aria-label="Learning group">${STUDY_GROUPS.map(g=>`<option value="${g[0]}" ${state.group===g[0]?'selected':''}>${esc(g[uiLang()==='uk'?2:1])} · ${groupPool(g[0]).length}</option>`).join('')}</select></label>`}
function firstLearnDay(v){const r=state.introduced[v.id];if(!r)return null;return r.firstDay||(r.at?(()=>{const d=new Date(r.at);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')})():null)}
function todayNewCount(){return VERBS.filter(v=>firstLearnDay(v)===todayKey()).length}
function dailyLeft(){return Math.max(0,Math.max(1,Number(state.goal)||10)-todayNewCount())}
function groupProgress(){const a=groupPool(),seen=a.filter(isIntroduced).length,m=a.filter(v=>getR(v).m>=4).length;return {total:a.length,seen,mastered:m,remaining:a.length-seen}}
function groupSummary(){const p=groupProgress();return `<div class="group-summary"><b>${esc(groupName())}</b><span>${p.seen}/${p.total} ${uiLang()==='uk'?'переглянуто':'studied'} · ${p.mastered} ${uiLang()==='uk'?'засвоєно':'mastered'}</span></div>`}
function dailySummary(){return `<div class="daily-summary"><div><b>${todayNewCount()} / ${state.goal}</b><small>${uiLang()==='uk'?'Нові слова сьогодні':'New words today'}</small></div><div><b>${dailyLeft()}</b><small>${uiLang()==='uk'?'Ще до цілі':'Remaining today'}</small></div><div><b>${groupProgress().remaining}</b><small>${uiLang()==='uk'?'Нові у групі':'New in group'}</small></div></div>`}
function selectedDue(){return groupPool().filter(v=>getR(v).seen>0&&getR(v).due<=tNow())}

function isIntroduced(v){return !!(v&&state.introduced[v.id])}
function introducedCount(){return VERBS.filter(isIntroduced).length}
function knownPool(){return VERBS.filter(isIntroduced)}
function lastKnownSet(){return (state.lastSet||[]).map(id=>VERBS[id]).filter(isIntroduced)}
function rememberIntro(v,hard){const old=state.introduced[v.id]||{times:0};state.introduced[v.id]={...old,times:(old.times||0)+1,at:tNow(),firstDay:old.firstDay||firstLearnDay(v)||todayKey(),hard:!!hard};save()}

let view='home',filter='all',qsearch='',detailId=0,study=null,recall=null,quiz=null,fromView='verbs',soundOn=state.sound!==false,lastToastTimer=null,audioPlayer=null,activeSpeechButton=null,nativeClip=null,nativeWatcher=null;
function applyTheme(){
  const th='dark';
  document.documentElement.dataset.theme=th;
  document.documentElement.style.colorScheme=th;
  document.documentElement.lang=uiLang();
  document.documentElement.dataset.font=['standard','large','extra'].includes(state.fontSize)?state.fontSize:'standard';
  const themeMeta=document.querySelector('meta[name="theme-color"]');
  if(themeMeta)themeMeta.content=th==='dark'?'#101D16':'#101D16';
}
function getR(v){return state.records[v.id]||{m:0,seen:0,correct:0,wrong:0,due:0}}
function completed(){return VERBS.filter(v=>getR(v).m>=4).length}
function dueWords(){return VERBS.filter(v=>getR(v).seen>0 && getR(v).due<=tNow())}
function streak(){const keys=Object.keys(state.days).filter(k=>state.days[k]>0).sort().reverse();if(!keys.length)return 0;let d=new Date();if(!state.days[todayKey()])d.setDate(d.getDate()-1);let s=0;while(s<1000){let key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');if(!(state.days[key]>0))break;s++;d.setDate(d.getDate()-1)}return s}
function todayCount(){return todayNewCount()}
function record(v,right,grade,formMarks=null){let r={...getR(v)};r.seen++;if(formMarks){r.forms={...(r.forms||{})};for(const [form,ok] of Object.entries(formMarks)){const a={correct:0,wrong:0,...(r.forms[form]||{})};a[ok?'correct':'wrong']++;r.forms[form]=a;}}if(right){r.correct++;r.m=Math.min(5,r.m+(grade==='retry'?0:grade==='easy'?2:1));}else{r.wrong++;r.m=Math.max(0,r.m-1)}let intervals=[3*MIN,20*MIN,DAY,3*DAY,7*DAY,15*DAY];r.due=tNow()+(right?(grade==='retry'?DAY:intervals[r.m]||30*DAY):3*MIN);state.records[v.id]=r;state.total++;if(right)state.correct++;let points=right?(grade==='retry'?3:grade==='easy'?14:10):2;state.xp+=points;state.days[todayKey()]=(state.days[todayKey()]||0)+1;state.lastActive=todayKey();save();return points}
function isFav(v){return state.favorites.includes(v.id)}
function showResetDialog(){let layer=document.createElement('div');layer.className='modaloverlay';layer.innerHTML=`<div class="modalpanel" role="dialog" aria-modal="true" aria-label="${L('reset')}"><div style="font-size:34px">⚠️</div><h2>${L('reset')}</h2><p>${L('resetConfirm')}</p><div class="buttons" style="justify-content:flex-end"><button class="btn secondary" data-action="cancel-reset">${uiLang()==='uk'?'Скасувати':'Cancel'}</button><button class="btn danger" data-action="confirm-reset">${uiLang()==='uk'?'Видалити':'Delete'}</button></div></div>`;document.body.appendChild(layer)}
function toast(msg){let node=$('.toast');if(node)node.remove();node=document.createElement('div');node.className='toast';node.setAttribute('role','status');node.textContent=msg;document.body.appendChild(node);clearTimeout(lastToastTimer);lastToastTimer=setTimeout(()=>node.remove(),2450)}
function scrollTopApp(){const root=$('#app');if(root)root.scrollTop=0;}
function navigate(to){stopSpeech();view=to;filter='all';qsearch='';render();scrollTopApp()}
function goDetail(id){stopSpeech();detailId=Number(id);fromView=view;view='detail';render();scrollTopApp()}
function header(){const uk=uiLang()==='uk';return `<header class="topbar"><div class="brand"><img class="logo" src="icon.png" width="38" height="38" alt=""><div class="brand-title">Irregular Advance</div></div><div class="top-actions"><button class="lang-toggle" data-action="toggle-language" aria-label="${uk?'Switch to English':'Перейти українською'}" title="${uk?'English':'Українська'}"><span class="lang-code">${uk?'UA':'EN'}</span></button><button class="top-act" data-action="settings" aria-label="${L('settings')}" title="${L('settings')}">${navIcon('settings')}</button></div></header>`}
const UI_PATHS={"home":"<path d=\"M3.5 10.5 12 3.8l8.5 6.7v8.2a1.6 1.6 0 0 1-1.6 1.6H5.1a1.6 1.6 0 0 1-1.6-1.6z\"/><path d=\"M9 20v-6h6v6\"/>","book":"<path d=\"M12 6.4C9.5 4.7 6.6 4.5 3.5 5.3v13.2c3.1-.8 6-.6 8.5 1.1 2.5-1.7 5.4-1.9 8.5-1.1V5.3c-3.1-.8-6-.6-8.5 1.1zM12 6.4v13.2\"/>","check":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 2.7 2.7L16 9.4\"/>","chart":"<path d=\"M4 4.5v15h16M8 15.5v-4m4.8 4V7.5m4.8 8V5\"/>","settings":"<path d=\"m10 2.8-.6 2.4a7.2 7.2 0 0 0-1.5.9L5.5 5.4 3.4 9l1.8 1.7a7.5 7.5 0 0 0 0 1.8l-1.8 1.7 2.1 3.6 2.4-.7a7.2 7.2 0 0 0 1.5.9l.6 2.4h4l.6-2.4a7.2 7.2 0 0 0 1.5-.9l2.4.7 2.1-3.6-1.8-1.7a7.5 7.5 0 0 0 0-1.8L20.6 9l-2.1-3.6-2.4.7a7.2 7.2 0 0 0-1.5-.9L14 2.8z\"/><circle cx=\"12\" cy=\"11.6\" r=\"2.8\"/>","cards":"<rect x=\"7\" y=\"4\" width=\"13\" height=\"15\" rx=\"2\"/><path d=\"M4 7v11a3 3 0 0 0 3 3h10M10 9h7m-7 4h5\"/>","pen":"<path d=\"m13.5 5.5 5 5M4 20l5.2-1.1L20 8.1a2 2 0 0 0 0-2.8l-1.3-1.3a2 2 0 0 0-2.8 0L5.1 14.8z\"/>","brain":"<path d=\"M12 5v14M12 6a3.5 3.5 0 0 0-6.6 1.4A4 4 0 0 0 4 14.9 3.5 3.5 0 0 0 12 18m0-12a3.5 3.5 0 0 1 6.6 1.4 4 4 0 0 1 1.4 7.5 3.5 3.5 0 0 1-8 3.1M6 10c2 0 3 1 3 3m9-3c-2 0-3 1-3 3\"/>","medical":"<path d=\"M6 3v6a5 5 0 0 0 10 0V3M4 3h4m6 0h4M11 14v3a4 4 0 0 0 8 0v-2\"/><circle cx=\"19\" cy=\"12\" r=\"2.5\"/>","repeat":"<path d=\"M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5M4 14a8 8 0 0 0 14 4l3-3m0 5v-5h-5\"/>","search":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m15.4 15.4 4.6 4.6\"/>","volume":"<path d=\"M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12\"/>","trophy":"<path d=\"M8 4h8v5a4 4 0 0 1-8 0zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 1v6m-4 1h8\"/>","bolt":"<path d=\"m13 3-8 11h6l-1 7 9-12h-6z\"/>","flame":"<path d=\"M12.5 3c.8 4.1-3.8 5.5-3.8 9.3 1.6-.5 2.8-1.7 3.6-3.3 3.4 2.1 5.7 4.4 5.7 7.1a6 6 0 0 1-12 0C6 10.7 9.8 7.2 12.5 3z\"/>","target":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\"/>","keyboard":"<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M6.5 10h1m3 0h1m3 0h1m3 0h.5M6.5 14h11\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4\" ry=\"9\"/><path d=\"M3 12h18\"/>","text":"<path d=\"M3 6h12M9 6v14m6-7h6m-3 0v7\"/>","mic":"<rect x=\"9\" y=\"3\" width=\"6\" height=\"12\" rx=\"3\"/><path d=\"M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","warning":"<path d=\"M10.5 4.5a1.7 1.7 0 0 1 3 0l8 14a1.5 1.5 0 0 1-1.3 2.2H3.8a1.5 1.5 0 0 1-1.3-2.2zM12 9v4m0 3v.1\"/>","graduate":"<path d=\"m2 9 10-5 10 5-10 5zM6 11v6c4 3 8 3 12 0v-6m4-2v6\"/>","award":"<circle cx=\"12\" cy=\"9\" r=\"5.5\"/><path d=\"m8 13-2 8 6-3 6 3-2-8\"/>","seed":"<path d=\"M12 21v-9M12 14C5 14 3 9 4 5c5 0 8 3 8 9zm0-2c0-5 3-8 8-8 1 5-3 8-8 8z\"/>","puzzle":"<path d=\"M4 4h5.5a2.5 2.5 0 1 1 5 0H20v5.5a2.5 2.5 0 1 0 0 5V20h-5.5a2.5 2.5 0 1 0-5 0H4v-5.5a2.5 2.5 0 1 0 0-5z\"/>","sparkle":"<path d=\"m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z\"/>","star":"<path d=\"m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z\"/>","chevron":"<path d=\"m9 6 6 6-6 6\"/>","back":"<path d=\"m14 6-6 6 6 6\"/>","arrow":"<path d=\"M4 12h15m-6-6 6 6-6 6\"/>","external":"<path d=\"M13 4h7v7m0-7L10 14M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4\"/>","close":"<path d=\"m6 6 12 12M18 6 6 18\"/>","checkmark":"<path d=\"m5 12 4 4 10-10\"/>"};
const UI_GLYPHS={"📚":"book","⚠️":"warning","⚠":"warning","🏆":"trophy","⚡":"bolt","🔥":"flame","🎴":"cards","✍️":"pen","✍":"pen","🧠":"brain","🩺":"medical","🔁":"repeat","🔎":"search","🔊":"volume","🎓":"graduate","↗":"external","🎉":"award","🎯":"target","⌨️":"keyboard","⌨":"keyboard","🌱":"seed","🥉":"award","🥇":"award","🧩":"puzzle","🌐":"globe","🔠":"text","🎙":"mic","🌎":"globe","⏱":"clock","✦":"sparkle","★":"star","☆":"star","⌕":"search","‹":"back","›":"chevron","→":"arrow","✓":"check","◎":"target"};
function uiIcon(id){return '<svg class="ui-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(UI_PATHS[id]||'')+'</svg>'}
function navIcon(id){return uiIcon(({home:'home',verbs:'book',practice:'check',progress:'chart',settings:'settings'})[id])}
const glyphPattern=new RegExp('('+Object.keys(UI_GLYPHS).sort((a,b)=>b.length-a.length).join('|')+')','gu');
function vectorizeUI(root){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode()){const n=walker.currentNode,p=n.parentElement;if(!p||p.closest('svg,script,style,option,textarea,input,.vtext small,.exrow,.clinical-cloze,.clinical-corrected,.learn-example,.quizsentence,.learning-meaning')||!p.closest('button,.tag,.sym,.tileicon,.noticeicon,.big,.emoji,.n,.group-selector>span,.settingrow b,.learning-stats,.learn-finish-icon,.learn-gate-icon,.learning-path,.modalpanel>div:first-child,.search>span,.quizprog,.page>div[style*="font-size"],.clinical-meta,.pill'))continue;glyphPattern.lastIndex=0;if(glyphPattern.test(n.data))nodes.push(n)}for(const n of nodes){const frag=document.createDocumentFragment();for(const part of n.data.split(glyphPattern)){if(!part)continue;if(UI_GLYPHS[part]){const wrap=document.createElement('span');wrap.className='inline-icon'+(part==='★'?' icon-filled':'');wrap.innerHTML=uiIcon(UI_GLYPHS[part]);frag.append(wrap)}else frag.append(document.createTextNode(part))}n.replaceWith(frag)}}
function navbar(){return `<nav class="bottomnav" aria-label="Main navigation">${[['home','⌂',L('home')],['verbs','▤',L('verbs')],['practice','◎',L('practice')],['progress','▥',L('progress')]].map(([id,ico,label])=>`<button class="navbtn ${view===id||(view==='detail'&&id==='verbs')||((view==='quiz'||view==='recall')&&id==='practice')||(['study','goal-done'].includes(view)&&id==='home')?'active':''}" data-action="navigate" data-to="${id}" aria-label="${label}" aria-current="${view===id||(view==='detail'&&id==='verbs')||(['quiz','recall'].includes(view)&&id==='practice')||(['study','goal-done'].includes(view)&&id==='home')?'page':'false'}"><span class="navico" aria-hidden="true">${navIcon(id)}</span></button>`).join('')}</nav>`}
function statsCards(){return `<div class="stats3"><div class="stat"><div class="sym">🏆</div><div class="val numeral">${completed()}</div><div class="lab">${L('mastered')}</div></div><div class="stat"><div class="sym">⚡</div><div class="val numeral">${state.total}</div><div class="lab">${L('studied')}</div></div><div class="stat"><div class="sym">🔥</div><div class="val numeral">${streak()}</div><div class="lab">${L('streak')}</div></div></div>`}
function home(){let due=dueWords().length,today=todayCount();return `<main class="page"><div class="eyebrow">${L('learnToday')}</div><h1 class="h1">${L('hi')}</h1><p class="subtitle">${L('intro')}</p><section class="hero"><span class="tag">✦ ${VERBS.length} ${uiLang()==='uk'?'неправильне дієслово':'irregular verbs'}</span><h2>${G('learnTitle')}</h2><p>${G('learnSub')}</p>${groupSelect()}<button class="herobtn" data-action="start-study">🎴 ${dailyLeft()>0?G('newWords'):(uiLang()==='uk'?'Денну ціль виконано':'Daily goal completed')} <span>→</span></button></section>${dailySummary()}${groupSummary()}${statsCards()}<div class="learning-path"><span>${G('learnStep')}</span><span>›</span><span>${G('testStep')}</span><span>›</span><span>${G('reviewStep')}</span></div><div class="today"><div class="minicircle">${Math.min(100,Math.round(today/state.goal*100))}%</div><div class="track"><b>${L('dailyGoal')}</b><small>${today} / ${state.goal} ${L('verbsDone')}${today>=state.goal?' · '+L('doneToday'):''}</small><div class="bar" style="margin-top:9px;height:5px"><div class="barfill" style="width:${Math.min(100,today/state.goal*100)}%"></div></div></div></div><div class="sectionhead"><h2>${L('quick')}</h2><button data-action="navigate" data-to="practice" class="link">${L('browse')} →</button></div><div class="grid2"><button class="tile" data-action="start-study"><span class="tileicon">🎴</span><b>${G('learnStep')}</b><small>${G('meaningSub')}</small></button><button class="tile" data-action="start-recall"><span class="tileicon">✍️</span><b>${G('testStep')}</b><small>${G('testTwoSub')}</small></button><button class="tile" data-action="start-quiz" data-mode="mixed"><span class="tileicon">🧠</span><b>${L('quiz')}</b><small>${L('quizSub')}</small></button><button class="tile" data-action="start-quiz" data-mode="typing"><span class="tileicon">✍️</span><b>${L('type')}</b><small>${L('typeSub')}</small></button><button class="tile purple" data-action="start-quiz" data-mode="oet"><span class="tileicon">🩺</span><b>${L('oet')}</b><small>182 ${uiLang()==="uk"?"клінічні ситуації":"clinical cases"}</small></button></div><button class="notice panel" data-action="start-recall" data-source="due" style="width:100%;text-align:left"><span class="noticeicon">🔁</span><span style="flex:1"><b>${selectedDue().length} ${L('items')} · ${L('review')}</b><p>${due?L('reviewSub'):L('noDue')}</p></span><span class="muted">›</span></button>${footer()}</main>`}
function verbList(){let rows=filteredVerbs();return `<div id="verb-results"><div class="sectionhead" style="margin-top:12px"><span class="tally">${rows.length} ${L('items')}</span><span class="pill">${VERBS.length} ${L('items')}</span></div>${rows.length?rows.map(v=>`<div class="verbrow"><span class="vbadge">${esc(v.base.charAt(0).toUpperCase())}</span><button class="vtext" data-action="detail" data-id="${v.id}"><b>${esc(v.base)} <span style="font-size:calc(14px * var(--font-scale));color:var(--muted);font-weight:650">${getR(v).m>=4?'✓':''}</span></b><small>${esc(v.past)} · ${esc(v.part)}<span style="display:block">${esc(uiLang()==='uk'?v.uk:v.meaning)}</span></small></button><button class="star ${isFav(v)?'on':''}" data-action="favorite" data-id="${v.id}" aria-label="Favourite ${esc(v.base)}">${isFav(v)?'★':'☆'}</button></div>`).join(''):`<div class="empty"><div class="big">🔎</div><b>${filter==='fav'?L('noFav'):L('noMatches')}</b><p>${filter==='fav'?L('noFavSub'):L('trySearch')}</p></div>`}</div>`}
function filteredVerbs(){const term=qsearch.trim().toLocaleLowerCase();return VERBS.filter(v=>(filter==='all'||(filter==='fav'?isFav(v):v.level===filter))&&(!term||[v.base,v.past,v.part,v.meaning,v.uk].some(s=>s.toLocaleLowerCase().includes(term))))}
function verbsPage(){let chips=[['all',L('all')],['essential',L('essential')],['everyday',L('everyday')],['advanced',L('advanced')],['fav','★ '+L('favorites')]];return `<main class="page"><div class="eyebrow">${L('yourWords')}</div><h1 class="h1">${L('explore')}</h1><p class="subtitle">${VERBS.length} ${L('items')} · V1 / V2 / V3</p><label class="search"><span>⌕</span><input id="searchfocus" autocomplete="off" placeholder="${L('search')}" value="${esc(qsearch)}" aria-label="${L('search')}"></label><div class="chips" id="chips">${chips.map(([id,label])=>`<button data-action="filter" data-filter="${id}" class="chip ${filter===id?'active':''}">${label}</button>`).join('')}</div>${verbList()}</main>`}
function detailPage(){const v=VERBS[detailId]||VERBS[0];return `<main class="page"><button class="back" data-action="back">‹ ${L('back')}</button><div class="panel detailhead"><span class="pill">${esc(uiLang()==='uk'?L(v.level):v.level.toUpperCase())}</span><div class="mainverb">${esc(v.base)}</div><p>${esc(v.meaning)} · ${esc(v.uk)}</p><div class="buttons" style="justify-content:center"><button class="btn small secondary" data-action="speak" data-id="${v.id}">🔊 ${L('listen')}</button><button class="btn small ghost" data-action="favorite" data-id="${v.id}">${isFav(v)?'★ '+L('removeFav'):'☆ '+L('addFav')}</button></div></div><div class="sectionhead"><h2>${uiLang()==='uk'?'Три форми':'Three forms'}</h2><span class="pill">V1 → V2 → V3</span></div><div class="detailforms"><div class="formbox"><small>V1 · ${L('base')}</small><strong>${esc(v.base)}</strong><button class="audio-mini" type="button" data-action="play-audio" data-kind="v" data-id="${v.id}" data-slot="0" aria-label="${L('listen')} V1: ${esc(v.base)}" title="${L('listen')} V1">🔊</button></div><div class="formbox"><small>V2 · ${L('past')}</small><strong>${esc(v.past)}</strong><button class="audio-mini" type="button" data-action="play-audio" data-kind="v" data-id="${v.id}" data-slot="1" aria-label="${L('listen')} V2: ${esc(v.past)}" title="${L('listen')} V2">🔊</button></div><div class="formbox"><small>V3 · ${L('part')}</small><strong>${esc(v.part)}</strong><button class="audio-mini" type="button" data-action="play-audio" data-kind="v" data-id="${v.id}" data-slot="2" aria-label="${L('listen')} V3: ${esc(v.part)}" title="${L('listen')} V3">🔊</button></div></div>${v.base==='read'?'<p class="muted" style="font-size:calc(14px * var(--font-scale));margin:13px 0 0">Pronunciation: /riːd/ → /red/ → /red/</p>':v.base==='wind'?'<p class="muted" style="font-size:calc(14px * var(--font-scale));margin:13px 0 0">Pronunciation: /waɪnd/ → /waʊnd/ → /waʊnd/</p>':''}<div class="sectionhead"><h2>${L('examples')}</h2></div><div class="panel">${v.examples.length?v.examples.map((e,i)=>`<div class="exrow"><small>${i===0?'PAST SIMPLE':'PERFECT TENSE'}</small><div class="sentence-line"><span>${esc(e)}</span><button type="button" class="audio-mini" data-action="play-audio" data-kind="s" data-id="${v.id}" data-slot="${i}" aria-label="${L('listen')}: ${esc(e)}">🔊</button></div></div>`).join(''):`<div class="exrow muted">${L('noExample')}</div>`}</div><div style="margin-top:17px" class="buttons"><button class="btn block" data-action="start-quiz" data-mode="single" data-id="${v.id}">${L('startPractice')} →</button></div></main>`}
const STARTER=['be','have','do','go','get','make','come','see','take','give','know','think','say','find','tell','feel','leave','put','bring','buy','eat','drink','write','read','speak','break','begin','run','drive','fall','build','catch','choose','teach','sleep','stand','understand'];
function chooseStudy(dueOnly=false,onlyIds=null){
 let words=[];
 if(onlyIds){words=onlyIds.map(id=>VERBS[Number(id)]).filter(Boolean)}
 else if(dueOnly){words=selectedDue().concat(groupPool().filter(v=>state.introduced[v.id]?.hard));}
 else {
  const pending=state.activeLesson;
  if(pending&&pending.group===state.group&&Array.isArray(pending.ids)&&pending.pos<pending.ids.length){
   study={ids:pending.ids,pos:pending.pos,reveal:false,hardIds:pending.hardIds||[],remembered:pending.remembered||0};view='study';render();scrollTopApp();return;
  }
  const left=dailyLeft();
  if(left<=0){view='goal-done';render();scrollTopApp();return;}
  words=groupPool().filter(v=>!isIntroduced(v)).slice(0,left);
  if(!words.length){view='goal-done';render();scrollTopApp();return;}
 }
 const seen=new Set();words=words.filter(v=>!seen.has(v.id)&&seen.add(v.id)).slice(0,onlyIds?50:dueOnly?50:Math.max(1,Number(state.goal)||10));
 if(!words.length){toast(L('noDue'));return}
 study={ids:words.map(v=>v.id),pos:0,reveal:false,hardIds:[],remembered:0};
 if(!dueOnly&&!onlyIds){state.activeLesson={ids:study.ids,pos:0,group:state.group,hardIds:[],remembered:0};save()}
 view='study';render();scrollTopApp();
}
function learnAdvance(hard){
 if(!study||!study.reveal||study.pos>=study.ids.length)return;
 const v=VERBS[study.ids[study.pos]];
 rememberIntro(v,hard);
 if(hard){if(!study.hardIds.includes(v.id))study.hardIds.push(v.id)}
 else study.remembered++;
 study.pos++;study.reveal=false;
 if(study.pos===study.ids.length){state.lastSet=study.ids.slice();state.activeLesson=null;save()}else if(state.activeLesson){state.activeLesson={...state.activeLesson,pos:study.pos,hardIds:study.hardIds,remembered:study.remembered};save()}
 stopSpeech();render();scrollTopApp();
}
function studyPage(){
 if(!study||study.pos>=study.ids.length)return lessonEnd();
 const v=VERBS[study.ids[study.pos]], open=study.reveal;
 const examples=v.examples||[];
 return `<main class="page"><button class="back" data-action="navigate" data-to="home">‹ ${L('back')}</button>
  <div class="quizprog"><span>🎴 ${G('phaseLearn')}</span><span>${study.pos+1} / ${study.ids.length}</span></div>
  <div class="bar"><div class="barfill" style="width:${study.pos/study.ids.length*100}%"></div></div>
  <div class="learning-card">
   <div class="learning-card-head"><span class="pill">${esc(uiLang()==='uk'?L(v.level):v.level.toUpperCase())}</span><span class="muted">V1 · ${L('base')}</span></div>
   <div class="learning-word">${esc(v.base)}</div>
   <div class="learning-meaning"><span class="mini-label">${G('wordMeaning')}</span><strong>${esc(uiLang()==='uk'?v.uk:v.meaning)}</strong>${uiLang()==='uk'?`<small>${esc(v.meaning)}</small>`:''}</div>
   <div class="learning-audio"><button type="button" class="btn small secondary" data-action="play-audio" data-kind="v" data-id="${v.id}" data-slot="0">🔊 V1</button></div>
   ${open?`<div class="learning-revealed"><div class="learn-forms"><div class="learn-form"><small>V2 · ${L('past')}</small><b>${esc(v.past)}</b><button data-action="play-audio" data-kind="v" data-id="${v.id}" data-slot="1" class="audio-mini" aria-label="${L('listen')} V2">🔊</button></div><div class="learn-form"><small>V3 · ${L('part')}</small><b>${esc(v.part)}</b><button data-action="play-audio" data-kind="v" data-id="${v.id}" data-slot="2" class="audio-mini" aria-label="${L('listen')} V3">🔊</button></div></div><button type="button" class="btn small secondary listen-forms" data-action="play-audio" data-kind="all" data-id="${v.id}">🔊 ${G('listenForms')}</button>${examples.length?`<div class="learn-examples"><div class="mini-label">${G('sourceExamples')}</div>${examples.map((line,i)=>`<div class="learn-example"><span>${esc(line)}</span><button type="button" class="audio-mini" data-action="play-audio" data-kind="s" data-id="${v.id}" data-slot="${i}" aria-label="${L('listen')}">🔊</button></div>`).join('')}</div>`:''}</div>`:`<div class="learning-cover"><span>V2 + V3</span><p>${G('memoryHint')}</p></div>`}
  </div>
  ${open?`<div class="learn-actions"><button type="button" class="btn secondary" data-action="learn-next" data-hard="1">↻ ${G('reviewAgain')}</button><button type="button" class="btn" data-action="learn-next" data-hard="0">✓ ${G('gotIt')} →</button></div><p class="learning-footnote">${G('studyTip')}</p>`:`<button type="button" class="btn block learn-reveal" data-action="reveal-learn">${G('showForms')} ↓</button>`}
  </main>`;
}
function lessonEnd(){
 const done=study?.ids.length||0,hard=(study?.hardIds||[]).length;
 return `<main class="page"><div class="learn-finish-icon">🎓</div><div class="eyebrow" style="text-align:center">${G('phaseLearn')} ✓</div><h1 class="h1" style="text-align:center">${G('learnFinished')}</h1><p class="subtitle" style="text-align:center">${G('learnResult')}</p>
  <div class="stats3"><div class="stat"><div class="val">${done}</div><div class="lab">${G('learnSummary')}</div></div><div class="stat"><div class="val">${study.remembered}</div><div class="lab">${G('remembered')}</div></div><div class="stat"><div class="val">${hard}</div><div class="lab">${G('difficult')}</div></div></div>
  <div class="panel next-step"><span class="mini-label">${G('testStep')}</span><h2>${G('learnedNow')}</h2><p>${G('questionPrompt')}</p><button class="btn block" data-action="start-recall" data-source="lesson">${G('testThisSet')} →</button></div>
  ${hard?`<button class="btn secondary block" style="margin-top:12px" data-action="study-hard">↻ ${G('reviewHard')} (${hard})</button>`:''}
  <button class="btn ghost block" style="margin-top:11px" data-action="start-study">${G('newLesson')}</button>
  <button class="btn ghost block" style="margin-top:11px" data-action="navigate" data-to="home">${L('homebtn')}</button></main>`;
}
function startRecall(ids=null){
 // Exercises never require flashcards first. The selected group can always be practised.
 const group=groupPool(),groupIds=new Set(group.map(v=>v.id));
 const last=lastKnownSet().filter(v=>groupIds.has(v.id));
 const src=ids?ids.map(id=>VERBS[Number(id)]).filter(Boolean):(last.length?last:group);
 const seen=new Set(),limit=ids?50:Math.min(15,Math.max(1,Number(state.goal)||10));
 const words=src.filter(v=>v&&!seen.has(v.id)&&seen.add(v.id)).slice(0,limit);
 if(!words.length){toast(uiLang()==='uk'?'У вибраній групі немає дієслів.':'No verbs available in this group.');return;}
 recall={ids:words.map(v=>v.id),pos:0,checked:false,draft:{past:'',part:''},marks:null,
  round:1,pending:[],initialCount:words.length,firstCorrect:0,firstErrors:[],repaired:0,attempts:0};
 view='recall';render();scrollTopApp();
}
function recallCheck(){
 if(!recall||recall.checked||recall.pos>=recall.ids.length)return;
 const v=VERBS[recall.ids[recall.pos]];
 const marks={past:accept(recall.draft.past,v.past),part:accept(recall.draft.part,v.part)};
 recall.marks=marks;recall.checked=true;
 const right=marks.past&&marks.part;
 if(recall.round===1){
  if(right)recall.firstCorrect++;
  else recall.firstErrors.push({id:v.id,base:v.base,past:recall.draft.past,part:recall.draft.part,markPast:marks.past,markPart:marks.part});
 }else if(right){recall.repaired++}
 if(!right&&!recall.pending.includes(v.id))recall.pending.push(v.id);
 recall.attempts++;
 record(v,right,recall.round===1?'good':'retry',marks);
 render();
}
function advanceRecall(){
 if(!recall||!recall.checked)return;
 stopSpeech();
 recall.pos++;
 if(recall.pos>=recall.ids.length && recall.pending.length){
  // Automatically retest only wrong verbs after the whole round, no flashcards or hints.
  recall.ids=recall.pending.splice(0);
  recall.pos=0;recall.round++;
 }
 recall.checked=false;recall.marks=null;recall.draft={past:'',part:''};
 render();scrollTopApp();
}
function cardFeedback(label,actual,expected,ok){
 return `<div class="card-result ${ok?'card-ok':'card-wrong'}"><span>${ok?'✓':'✕'} ${label}</span><div>${uiLang()==='uk'?'Твоя відповідь':'Your answer'}: <b>${esc(actual||'—')}</b></div>${!ok?`<div>${uiLang()==='uk'?'Правильно':'Correct'}: <strong>${esc(expected)}</strong></div>`:''}</div>`;
}
function recallPage(){
 if(!recall||recall.pos>=recall.ids.length)return sessionEnd('recall');
 const v=VERBS[recall.ids[recall.pos]],done=recall.checked,marks=recall.marks;
 const formLabel=uiLang()==='uk'?['V2 · Минулий час','V3 · Дієприкметник']:['V2 · Past Simple','V3 · Past Participle'];
 const entry=(form,i)=>`<label class="card-field"><span>${formLabel[i]}</span><input id="card-${form}" class="answer ${done?(marks[form]?'is-right':'is-wrong'):''}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="${i?'done':'next'}" placeholder="${uiLang()==='uk'?'Впиши форму':'Type the verb form'}" value="${esc(recall.draft[form])}" ${done?'disabled':''} /></label>`;
 return `<main class="page"><button class="back" data-action="navigate" data-to="practice">‹ ${L('back')}</button><div class="quizprog"><span>✍️ ${recall.round>1?retryLabel(recall.round):G('phaseTest')}</span><span>${recall.pos+1} / ${recall.ids.length}</span></div><div class="bar" style="margin-bottom:23px"><div class="barfill" style="width:${recall.pos/recall.ids.length*100}%"></div></div><div class="flip flip-entry"><span class="pill">${esc(uiLang()==='uk'?L(v.level):v.level.toUpperCase())}</span><span class="question">${esc(v.base)}</span><p class="card-instruction">${G('questionPrompt')}</p><div class="card-fields">${entry('past',0)}${entry('part',1)}</div></div>${done?`<div class="card-results">${cardFeedback('V2',recall.draft.past,v.past,marks.past)}${cardFeedback('V3',recall.draft.part,v.part,marks.part)}</div><div class="audio-actions"><button class="btn small secondary" data-action="play-audio" data-kind="all" data-id="${v.id}">🔊 ${L('listen')} V1–V3</button></div><button class="btn block" style="margin-top:14px" data-action="next-card">${recall.pos===recall.ids.length-1?(recall.pending.length?retryButton():L('finish')):L('next')} →</button>`:`<button class="btn block" style="margin-top:14px" data-action="check-card" ${!(recall.draft.past.trim()&&recall.draft.part.trim())?'disabled':''}>${L('check')}</button>`}<p class="muted" style="font-size:calc(14px * var(--font-scale));text-align:center;margin-top:18px">${G('answerNote')}</p></main>`;
}
function retryLabel(round){return uiLang()==='uk'?`ПОВТОРЕННЯ ПОМИЛОК · ${round-1}`:`RETRY MISTAKES · ${round-1}`}
const shuffle=(a)=>{let o=[...a];for(let i=o.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
const MEDICAL_TOPICS=[
 ['all','All specialties','Усі напрями'],['Trauma','Trauma & orthopaedics','Травматологія та ортопедія'],
 ['Emergency','Emergency medicine','Невідкладна допомога'],['Surgery','Surgery & theatre','Хірургія та операційна'],
 ['Ward','Ward & nursing','Стаціонар та медсестринство'],['Discharge','Discharge planning','Виписка'],
 ['Referral','Referral letters','Направлення'],['Communication','Patient communication','Спілкування з пацієнтом'],
 ['Investigations','Diagnostics & imaging','Діагностика та візуалізація'],['Medication','Medication safety','Лікарські засоби']
];
function medicalConfig(){
 const uk=uiLang()==='uk';
 const opts=(entries,selected)=>entries.map(([val,en,ua])=>`<option value="${esc(val)}" ${selected===val?'selected':''}>${esc(uk?ua:en)}</option>`).join('');
 const select=(key,label,options)=>`<label class="med-field"><span>${label}</span><select id="${key}">${options}</select></label>`;
 const levels=['all','B1','B2','C1'].map(k=>[k,k==='all'?'All levels':'Level '+k,k==='all'?'Усі рівні':'Рівень '+k]);
 const modes=[['mixed','Mixed: choices + typing','Змішані: вибір + введення'],['choices','Multiple choice','Вибір відповіді'],['typing','Type the missing form','Вписати форму']];
 const counts=[5,10,20,30].map(n=>[String(n),`${n} questions`,`${n} запитань`]);
 return `<div class="med-controls">
 ${select('medicalTopic',uk?'Клінічна тема':'Clinical specialty',opts(MEDICAL_TOPICS,state.medicalTopic))}
 <div class="med-cols">${select('medicalLevel',uk?'Рівень':'Difficulty',opts(levels,state.medicalLevel))}${select('medicalCount',uk?'Запитань':'Questions',opts(counts,String(state.medicalCount)))}</div>
 ${select('medicalMode',uk?'Тип вправ':'Answer format',opts(modes,state.medicalMode))}
 </div>`;
}
function availableMedical(){
 return OET_CASES.map((c,id)=>({...c,caseId:id})).filter(c=>(state.medicalTopic==='all'||c.topic===state.medicalTopic)&&(state.medicalLevel==='all'||c.level===state.medicalLevel)&&VERBS.some(v=>v.base===c.verb));
}
function medicalPick(){
 const pool=availableMedical(),n=Math.min(pool.length,Number(state.medicalCount)||10);
 if(n===0)return [];
 const key=state.medicalTopic+'|'+state.medicalLevel;
 const already=new Set(state.medicalSeen[key]||[]);
 const unseen=shuffle(pool.filter(c=>!already.has(c.caseId)));
 const seen=shuffle(pool.filter(c=>already.has(c.caseId)));
 // Prioritise unseen scenarios, then earlier missed ones, with no duplication in a session.
 seen.sort((a,b)=>(state.medicalScores[a.caseId]?.right||0)-(state.medicalScores[b.caseId]?.right||0));
 const chosen=[...unseen,...seen].slice(0,n);
 state.medicalSeen[key]=[...new Set([...already,...chosen.map(c=>c.caseId)])];
 if(state.medicalSeen[key].length>=pool.length)state.medicalSeen[key]=chosen.map(c=>c.caseId);
 save();return chosen;
}
function medicalSubject(q){
 const row=MEDICAL_TOPICS.find(r=>r[0]===q.topic),name=row?(uiLang()==='uk'?row[2]:row[1]):q.topic;
 return `${name} · ${q.level}`;
}
function startQuiz(mode='mixed',single=null){
 let arr=[];
 if(mode==='oet'){
  const chosen=medicalPick();
  arr=chosen.map((c,i)=>({...c,type:'oet',inputType:state.medicalMode==='typing'?'typing':state.medicalMode==='choices'?'choices':(i%2?'typing':'choices'),v:VERBS.find(v=>v.base===c.verb)}));
 }else{
  const vSingle=single!=null?VERBS[Number(single)]:null;
  const pool=vSingle?[vSingle]:shuffle([...lastKnownSet().filter(v=>groupPool().some(g=>g.id===v.id)),...selectedDue(),...groupPool()]);
  const seen=new Set(),words=pool.filter(v=>v&&!seen.has(v.id)&&seen.add(v.id)).slice(0,vSingle?1:10);
  arr=words.map((v,i)=>({v,type:mode==='typing'?'typing':mode==='choices'?'choices':mode==='single'?'typing':(i%2?'typing':'choices'),form:i%2?'part':'past'}));
 }
 if(!arr.length){toast(uiLang()==='uk'?'Немає вправ для цієї групи.':'No exercises available for this group.');return;}
 quiz={mode,items:arr,index:0,initialCount:arr.length,firstCorrect:0,round:1,pending:[],
  repaired:0,earned:0,chosen:null,typed:'',result:null,perfect:true,attempts:0};
 view='quiz';render();scrollTopApp();
}
function target(q){return q.form==='past'?q.v.past:q.v.part}
function accept(ans,reference){const good=reference.toLowerCase().split('/').map(a=>a.trim().replace(/[^a-z\s-]/g,''));const normalized=String(ans).toLowerCase().trim(); if(!/^[a-z\s/-]+$/.test(normalized))return false;return good.includes(normalized)||normalized===reference.toLowerCase().trim().replace(/[^a-z\s/-]/g,'')}
function wordDistance(a,b){
 const x=a.toLowerCase(),y=b.toLowerCase(),row=Array.from({length:y.length+1},(_,i)=>i);
 for(let i=1;i<=x.length;i++){
  let prev=row[0];row[0]=i;
  for(let j=1;j<=y.length;j++){const tmp=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(x[i-1]===y[j-1]?0:1));prev=tmp;}
 }
 return row[y.length];
}
function optionsFor(q){
 if(q.options)return q.options;
 const correct=target(q).split('/')[0].trim(), valid=s=>s&&(!accept(s,target(q)));
 const base=q.v.base;
 const regular=base.endsWith('e')?base+'d':(/[bcdfghjklmnpqrstvwxyz]y$/.test(base)?base.slice(0,-1)+'ied':base+'ed');
 const raw=[base,q.form==='past'?q.v.part:q.v.past,regular];
 // A plausible near miss is another real verb form, not a random unrelated word.
 const all=VERBS.flatMap(v=>[v.base,...v.past.split('/'),...v.part.split('/')]);
 const ranked=[...new Set(all)].filter(valid).map(w=>({word:w,d:wordDistance(correct,w),root:wordDistance(base,w),sameStart:w[0]===correct[0],length:Math.abs(w.length-correct.length)}))
 .filter(o=>o.d>=1&&o.d<=Math.max(3,Math.floor(correct.length/2)+1))
 .sort((a,b)=>(a.d*2+a.length+.35*a.root+(a.sameStart?-1.5:0))-(b.d*2+b.length+.35*b.root+(b.sameStart?-1.5:0)));
 raw.push(...ranked.slice(0,14).map(x=>x.word));
 const fallback=[...new Set(all)].filter(valid).sort((a,b)=>wordDistance(correct,a)-wordDistance(correct,b));
 raw.push(...fallback);
 const distractors=[];
 for(const candidate of raw){
  const w=candidate.includes('/')?candidate.split('/')[0]:candidate;
  if(valid(w)&&w!==correct&&!distractors.includes(w))distractors.push(w);
  if(distractors.length>=3)break;
 }
 q.options=shuffle([correct,...distractors]);
 return q.options;
}
function quizPage(){
 if(!quiz||quiz.index>=quiz.items.length)return sessionEnd('quiz');
 const q=quiz.items[quiz.index],done=quiz.result!==null,isMedical=q.type==='oet';
 const typing=q.type==='typing'||(isMedical&&q.inputType==='typing');
 const form=q.form==='past'?L('past'):L('part');
 const label=isMedical?L('medicalCases'):typing?L('write'):L('select');
 const title=typing?(isMedical?(uiLang()==='uk'?'Впиши потрібну форму':'Type the missing verb form'):(q.form==='past'?L('typePast'):L('typePart'))):L('select');
 const clinicalContext=isMedical?`<div class="clinical-meta"><span>🩺 ${esc(medicalSubject(q))}</span><span>${uiLang()==='uk'?'Незалежні клінічні ситуації':'Clinical language practice'}</span></div><p class="clinical-setting">${esc(q.context||'Clinical documentation')}</p><p class="clinical-cloze">${esc(q.sentence)}</p><p class="clinical-lemma">${uiLang()==='uk'?'Використай правильну форму':'Use the correct form of'} <strong>${esc(q.v.base)}</strong> <span>· ${esc(form)}</span></p>`:'';
 const content=isMedical?clinicalContext:`<div class="quizword">${title}<br><span style="color:var(--a)">${esc(q.v.base)}?</span></div><div class="pill">${form}</div>`;
 const input=typing?`<label class="sr-only" for="typed">${L('write')}</label><input id="typed" class="answer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${uiLang()==='uk'?'Введи потрібну форму':'Type the missing form'}…" value="${esc(quiz.typed)}" ${done?'disabled':''}><div style="margin-top:12px">${!done?`<button class="btn block" data-action="check" ${!quiz.typed.trim()?'disabled':''}>${L('check')}</button>`:''}</div>`:
 optionsFor(q).map(a=>`<button class="qoption ${done?(accept(a,target(q))?'good':quiz.chosen===a?'bad':''):''}" data-action="choose" data-choice="${esc(a)}" ${done?'disabled':''}>${esc(a)}</button>`).join('');
 const filled=isMedical?q.sentence.replace('___',target(q).split('/')[0]):'';
 const correction=done?`<div class="feedback ${quiz.result?'success':'error'}"><strong>${quiz.result?'✓ '+L('correct'):'↗ '+L('incorrect')}</strong><div style="margin-top:6px">${L('answer')}: <b>${esc(target(q))}</b></div>${isMedical?`<div class="clinical-corrected">${esc(filled)}</div><div class="clinical-grammar">${esc(q.note)}</div><div class="clinical-trio">${esc(q.v.base)} → ${esc(q.v.past)} → ${esc(q.v.part)}</div><button type="button" class="btn small secondary speech-answer" data-action="play-audio" data-kind="o" data-id="${q.caseId}">🔊 ${uiLang()==='uk'?'Прослухати речення':'Listen to the full sentence'}</button>`:''}</div><button class="btn block" style="margin-top:14px" data-action="next">${quiz.index===quiz.items.length-1?(quiz.pending.length?retryButton():L('finish')):L('next')} →</button>`:'';
 return `<main class="page"><button class="back" data-action="navigate" data-to="practice">‹ ${L('back')}</button><div class="quizprog"><span>${quiz.round>1?retryLabel(quiz.round):label}</span><span>${L('question')} ${quiz.index+1} ${L('of')} ${quiz.items.length}</span></div><div class="bar"><div class="barfill" style="width:${quiz.index/quiz.items.length*100}%"></div></div><div class="panel quizbox"><div class="eyebrow">${isMedical?'🩺 OET-INSPIRED · MEDICAL ENGLISH':'✦ V1 · V2 · V3'}</div><h2 class="quiztitle">${title}</h2>${content}${input}${correction}</div></main>`;
}
function retryButton(){return uiLang()==='uk'?'Повторити помилки':'Retry mistakes'}
function gradeAnswer(s){
 if(!quiz||quiz.result!==null)return;
 if(document.activeElement?.id==='typed')document.activeElement.blur();
 const q=quiz.items[quiz.index],right=accept(s,target(q));
 quiz.chosen=s;quiz.result=right;quiz.attempts++;
 if(quiz.round===1){if(right)quiz.firstCorrect++;else quiz.perfect=false;}
 if(q.type==='oet' && quiz.round===1){const r=state.medicalScores[q.caseId]||{right:0,wrong:0};r[right?'right':'wrong']++;state.medicalScores[q.caseId]=r;state.medicalStats.attempts++;if(right)state.medicalStats.correct++;save();}
 else if(right&&quiz.round>1){quiz.repaired++;}
 if(!right)quiz.pending.push(q);
 quiz.earned+=record(q.v,right,quiz.round===1?'good':'retry',{[q.form||'past']:right});
 render();
 requestAnimationFrame(()=>{const next=document.querySelector('[data-action="next"]');if(next)next.scrollIntoView({block:'nearest',behavior:'smooth'});});
}
function advanceQuiz(){
 if(!quiz||quiz.result===null)return;
 stopSpeech();quiz.index++;
 if(quiz.index>=quiz.items.length && quiz.pending.length){
  quiz.items=quiz.pending.splice(0);quiz.index=0;quiz.round++;
 }else if(quiz.index>=quiz.items.length && quiz.round===1 && quiz.initialCount>=10 && quiz.perfect){
  state.perfectSessions=(state.perfectSessions||0)+1;save();
 }
 quiz.result=null;quiz.chosen=null;quiz.typed='';render();scrollTopApp();
}
function finishPage(){
 const first=quiz.firstCorrect,total=quiz.initialCount,errors=total-first;
 const subtitle=errors?(uiLang()==='uk'?`Усі ${errors} помилкові завдання повторено до правильної відповіді.`:`All ${errors} missed questions were retried until correct.`):(uiLang()==='uk'?'Відмінно! Без помилок із першого разу.':'Excellent! Correct on the first attempt.');
 return `<main class="page" style="padding-top:42px;text-align:center"><div style="font-size:66px;margin-bottom:16px">🎉</div><div class="eyebrow">${uiLang()==='uk'?'ЗАНЯТТЯ ЗАВЕРШЕНО':'SESSION COMPLETED'}</div><h1 class="h1">${L('finish')}</h1><p class="subtitle">${subtitle}</p><div class="stats3"><div class="stat"><div class="val">${first}/${total}</div><div class="lab">${uiLang()==='uk'?'З першого разу':'First attempt'}</div></div><div class="stat"><div class="val">${errors}</div><div class="lab">${uiLang()==='uk'?'Виправлено помилок':'Corrected mistakes'}</div></div><div class="stat"><div class="val">+${quiz.earned}</div><div class="lab">XP</div></div></div><p class="muted" style="margin-top:18px">${uiLang()==='uk'?`Усього відповідей: ${quiz.attempts}. Раундів: ${quiz.round}.`:`Total attempts: ${quiz.attempts}. Rounds: ${quiz.round}.`}</p><div class="buttons" style="margin-top:24px;justify-content:center"><button class="btn" data-action="start-quiz" data-mode="${quiz.mode==='single'?'mixed':quiz.mode}">${L('again')}</button><button class="btn secondary" data-action="navigate" data-to="practice">${L('practice')}</button></div></main>`;
}
function sessionEnd(type){
 if(type==='quiz')return finishPage();
 const r=recall,errors=r.initialCount-r.firstCorrect;
 const subtitle=errors?(uiLang()==='uk'?`Помилкові дієслова повторено до правильної відповіді.`:'Mistaken verbs were repeated until both forms were correct.'):(uiLang()==='uk'?'Усі форми правильні з першого разу!':'All forms correct on the first attempt!');
 return `<main class="page" style="padding-top:32px;text-align:center"><div style="font-size:55px;margin-bottom:14px">🎉</div><h1 class="h1">${L('finish')}</h1><p class="subtitle">${subtitle}</p><div class="stats3"><div class="stat"><div class="val">${r.firstCorrect}/${r.initialCount}</div><div class="lab">${uiLang()==='uk'?'З першого разу':'First attempt'}</div></div><div class="stat"><div class="val">${errors}</div><div class="lab">${uiLang()==='uk'?'Виправлено помилок':'Corrected mistakes'}</div></div><div class="stat"><div class="val">${r.round}</div><div class="lab">${uiLang()==='uk'?'Раундів':'Rounds'}</div></div></div><button class="btn block" style="margin-top:24px" data-action="start-recall">${L('again')}</button><button class="btn secondary block" style="margin-top:12px" data-action="navigate" data-to="practice">${L('practice')}</button></main>`;
}
function practicePage(){
 // Deliberately no learn-first gate, flashcard prompt or automatic teaching here.
 const last=lastKnownSet().filter(v=>groupPool().some(g=>g.id===v.id)).length;
 return `<main class="page"><div class="eyebrow">${uiLang()==='uk'?'ТРЕНУВАННЯ':'PRACTICE'}</div><h1 class="h1">${uiLang()==='uk'?'Вправи без підказок':'Exercises without hints'}</h1><p class="subtitle">${uiLang()==='uk'?'Обери вправу та перевір свої знання. Після помилки побачиш правильну форму; наприкінці помилкові завдання повторяться автоматично.':'Choose an exercise and test your knowledge. Wrong answers show the correct form immediately; missed questions repeat automatically at the end.'}</p>
  ${groupSelect()}${groupSummary()}
  <div class="panel levelcard"><div class="n">✍️</div><div class="txt"><b>${G('testTwo')} · V2 + V3</b><small>${last?`${G('lastSet')}: ${last} ${L('items')}`:G('testTwoSub')}</small></div><button class="btn small" data-action="start-recall">${L('start')} →</button></div>
  <div class="sectionhead"><h2>${uiLang()==='uk'?'Обери вправу':'Choose an exercise'}</h2><span class="pill">${groupPool().length} ${L('items')}</span></div>
  <div class="panel levelcard"><div class="n">🧠</div><div class="txt"><b>${L('mix')}</b><small>${L('mixSub')}</small></div><button class="btn small secondary" data-action="start-quiz" data-mode="mixed">${L('start')} →</button></div>
  <div class="panel levelcard"><div class="n">🎯</div><div class="txt"><b>${L('choices')}</b><small>${L('choicesSub')}</small></div><button class="btn small secondary" data-action="start-quiz" data-mode="choices">${L('start')} →</button></div>
  <div class="panel levelcard"><div class="n">⌨️</div><div class="txt"><b>${L('spelling')}</b><small>${L('spellingSub')}</small></div><button class="btn small secondary" data-action="start-quiz" data-mode="typing">${L('start')} →</button></div>
  <div class="sectionhead"><h2>${G('reviewDue')}</h2><span class="pill">${selectedDue().length} ${L('items')}</span></div>
  <div class="panel notice" style="margin:0 0 25px"><span class="noticeicon">🔁</span><div style="flex:1"><b>${L('reviewSub')}</b><p>${selectedDue().length?`${selectedDue().length} ${L('items')}`:L('noDue')}</p></div><button class="btn small secondary" data-action="start-recall" data-source="due" ${selectedDue().length?'':'disabled'}>${L('start')}</button></div>
  <section class="oetbanner" id="medical-course"><span class="tag" style="font-size:calc(14px * var(--font-scale));font-weight:850">OET-INSPIRED • MEDICAL ENGLISH</span>
  <h3>${L('oetTitle')}</h3><p>${L('oetDesc')}</p>${medicalConfig()}
  <p class="med-status">${availableMedical().length} ${uiLang()==='uk'?'клінічних завдань відповідають фільтрам':'clinical questions match your filters'}${state.medicalStats.attempts?` · ${Math.round(100*state.medicalStats.correct/state.medicalStats.attempts)}% ${uiLang()==='uk'?'правильно з першої спроби':'first-attempt accuracy'}`:''}</p>
  <button class="btn med-start" data-action="start-quiz" data-mode="oet" ${availableMedical().length?'':'disabled'}>🩺 ${uiLang()==='uk'?'Розпочати клінічний тест':'Start clinical test'} →</button><p class="clinical-disclaimer">${L('oetDisclaimer')}</p></section>
  </main>`;
}
function progressPage(){let mastered=completed(),pct=mastered/VERBS.length*100,seen=introducedCount(),learned=Math.max(0,seen-mastered),unseen=VERBS.length-seen,accuracy=state.total?Math.round(100*state.correct/state.total):0;let ring=2*Math.PI*64;const badge=[['🌱','firstBadge',state.total>=1],['🥉','tenBadge',mastered>=10],['🥇','fiftyBadge',mastered>=50],['🔥','weekBadge',streak()>=7],['⚡','hundredBadge',state.total>=100],['🎯','perfectBadge',state.perfectSessions>0]];return `<main class="page"><div class="eyebrow">${uiLang()==='uk'?'ТВОЯ СТАТИСТИКА':'YOUR LEARNING DATA'}</div><h1 class="h1">${L('statistics')}</h1><p class="subtitle">${L('statsSub')}</p><p class="learning-stats">🎴 ${G('learnBank')}: <b>${introducedCount()} / ${VERBS.length}</b></p>${groupSelect()}${groupSummary()}${dailySummary()}<div class="panel bigpanel"><div class="ring"><svg viewBox="0 0 155 155" aria-hidden="true"><circle cx="77.5" cy="77.5" r="64" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="77.5" cy="77.5" r="64" fill="none" stroke="var(--a)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${ring}" stroke-dashoffset="${ring*(1-pct/100)}"/></svg><div class="center"><strong>${Math.round(pct)}%</strong><small>${L('mastered')}</small></div></div><p style="text-align:center;color:var(--muted);font-size:calc(14px * var(--font-scale))">${mastered} / ${VERBS.length} ${L('ofMastered')}</p><div class="progressline"><span>${L('mastered')}</span><b>${mastered}</b></div><div class="bar"><div class="barfill" style="width:${pct}%"></div></div><div class="progressline"><span>${L('learning')}</span><b>${learned}</b></div><div class="bar"><div class="barfill" style="width:${learned/VERBS.length*100}%;background:#34b6b3"></div></div><div class="progressline"><span>${L('notStarted')}</span><b>${unseen}</b></div><div class="bar"><div class="barfill" style="width:${unseen/VERBS.length*100}%;background:#c5cde0"></div></div></div><div class="stats3"><div class="stat"><div class="sym">🎯</div><div class="val">${accuracy}%</div><div class="lab">${L('accuracyAll')}</div></div><div class="stat"><div class="sym">⚡</div><div class="val">${state.xp}</div><div class="lab">XP</div></div><div class="stat"><div class="sym">🧩</div><div class="val">${state.total}</div><div class="lab">${L('totalAnswers')}</div></div></div><div class="sectionhead"><h2>${L('achievements')}</h2></div><div class="badgegrid">${badge.map(([e,k,on])=>`<div class="badgecard ${on?'':'locked'}"><div class="emoji">${e}</div><b>${L(k)}</b><small>${on?L('unlocked'):L('unlock')}</small></div>`).join('')}</div><p class="footer">${L('follow')}</p></main>`}
function settingsPage(){return `<main class="page"><button class="back" data-action="navigate" data-to="home">‹ ${L('back')}</button><div class="eyebrow">${uiLang()==='uk'?'ТВОЇ НАЛАШТУВАННЯ':'PERSONAL SPACE'}</div><h1 class="h1">${L('settingsTitle')}</h1><p class="subtitle">${L('intro')}</p><div class="panel" style="padding:4px 17px"><div class="settingrow"><div class="info"><b>🌐 ${L('language')}</b><small>${L('languageSub')}</small></div><select class="selector" id="lang" aria-label="Language"><option value="en" ${state.lang==='en'?'selected':''}>English (default)</option><option value="system" ${state.lang==='system'?'selected':''}>System / Системна</option><option value="uk" ${state.lang==='uk'?'selected':''}>Українська</option></select></div><div class="settingrow"><div class="info"><b>🔠 ${uiLang()==='uk'?'Розмір тексту':'Text size'}</b><small>${uiLang()==='uk'?'Змінює шрифти всього застосунку':'Adjust text throughout the app'}</small></div><select class="selector" id="fontSize" aria-label="Font size"><option value="standard" ${state.fontSize==='standard'?'selected':''}>${uiLang()==='uk'?'Звичайний':'Standard'}</option><option value="large" ${state.fontSize==='large'?'selected':''}>${uiLang()==='uk'?'Великий':'Large'}</option><option value="extra" ${state.fontSize==='extra'?'selected':''}>${uiLang()==='uk'?'Дуже великий':'Extra large'}</option></select></div><div class="settingrow"><div class="info"><b>◎ ${L('goal')}</b><small>${L('goalSub')}</small></div><select class="selector" id="goal" aria-label="Daily goal">${[5,10,15,20,25,30,40,50].map(n=>`<option value="${n}" ${state.goal===n?'selected':''}>${n} / ${uiLang()==='uk'?'день':'day'}</option>`).join('')}</select></div><div class="settingrow"><div class="info"><b>📚 ${uiLang()==='uk'?'Навчальна група':'Learning group'}</b><small>${uiLang()==='uk'?'Набір нових слів':'Choose which words to study'}</small></div><div style="flex:1;min-width:160px">${groupSelect()}</div></div><div class="settingrow"><div class="info"><b>🔊 ${L('sound')}</b><small>${L('soundSub')}</small></div><button class="toggle ${soundOn?'on':''}" data-action="toggle-sound" aria-label="Sound" aria-pressed="${soundOn}"></button></div><div class="settingrow"><div class="info"><b>🎙 ${uiLang()==='uk'?'Якість голосу':'Voice quality'}</b><small>${uiLang()==='uk'?'Системний голос Android або вбудований резервний':'Android natural voice or bundled offline backup'}</small></div><select class="selector" id="audioEngine" aria-label="Voice quality"><option value="natural" ${state.audioEngine!=='offline'?'selected':''}>${uiLang()==='uk'?'Природніший (Android)':'Natural (Android)'}</option><option value="offline" ${state.audioEngine==='offline'?'selected':''}>${uiLang()==='uk'?'Вбудовані MP3':'Bundled MP3'}</option></select></div><div class="settingrow"><div class="info"><b>🌎 ${uiLang()==='uk'?'Варіант вимови':'Pronunciation accent'}</b><small>${uiLang()==='uk'?'Американська або британська англійська':'American or British English'}</small></div><select class="selector" id="accent" aria-label="English accent"><option value="en-us" ${state.accent!=='en-gb'?'selected':''}>English (US)</option><option value="en-gb" ${state.accent==='en-gb'?'selected':''}>English (UK)</option></select></div><div class="settingrow"><div class="info"><b>⏱ ${uiLang()==='uk'?'Швидкість мовлення':'Speech speed'}</b><small>${uiLang()==='uk'?'Повільно, звичайно або швидко':'Slow, normal or fast'}</small></div><select class="selector" id="speechRate" aria-label="Speech speed"><option value="0.8" ${Number(state.speechRate)===0.8?'selected':''}>0.8×</option><option value="1" ${Number(state.speechRate||1)===1?'selected':''}>1.0×</option><option value="1.15" ${Number(state.speechRate)===1.15?'selected':''}>1.15×</option></select></div><p class="muted" style="font-size:calc(14px * var(--font-scale));line-height:1.55;padding:6px 4px 0">${uiLang()==='uk'?'Якість природного голосу залежить від синтезатора на телефоні. Для найкращої офлайнової вимови завантаж англійські голоси у налаштуваннях синтезу мовлення Android. Якщо голос недоступний, працюють вбудовані MP3.':'Natural voice quality depends on the Android speech engine. Download English voice data in Android Text-to-speech settings for offline use. Bundled MP3s remain available if native speech is unavailable.'}</p></div>${updatePanel()}<div class="sectionhead"><h2>${L('about')}</h2></div><div class="panel" style="padding:18px"><p style="font-size:calc(14px * var(--font-scale));line-height:1.7;margin:0;color:var(--muted)">${L('aboutBody')}</p><p class="aboutversion">Irregular Advance 2.0.5 · Groups → Learn → Test → Review</p><div class="aboutdeveloper"><b>${uiLang()==='uk'?'Про розробника':'About developer'}</b><div>Vasyl Shlemko Development</div></div></div><button class="btn danger block" style="margin-top:20px" data-action="reset">${L('reset')}</button><p class="footer">Made for learners everywhere · Fully offline</p></main>`}
function footer(){return `<div class="footer">${uiLang()==='uk'?'Навчайся у власному темпі.':'Made for curious minds everywhere.'}<br>${uiLang()==='uk'?'Без інтернету · Без реклами · Тільки твої дані':'Offline · Ad-free · Private'}</div>`}
function goalDonePage(){const p=groupProgress();return `<main class="page"><button class="back" data-action="navigate" data-to="home">‹ ${L('back')}</button><div class="learn-finish-icon">${dailyLeft()===0?'🎯':'🎓'}</div><h1 class="h1" style="text-align:center">${dailyLeft()===0?(uiLang()==='uk'?'Денну ціль виконано!':'Daily goal reached!'):(uiLang()==='uk'?'Групу опрацьовано!':'Group completed!')}</h1><p class="subtitle" style="text-align:center">${uiLang()==='uk'?`Сьогодні нових слів: ${todayNewCount()}. У вибраній групі переглянуто ${p.seen} із ${p.total}.`:`${todayNewCount()} new words learned today. You have studied ${p.seen} of ${p.total} verbs in this group.`}</p>${groupSelect()}${dailySummary()}<button class="btn block" data-action="start-recall">${uiLang()==='uk'?'Перевірити останній урок':'Test last lesson'} →</button><button class="btn secondary block" style="margin-top:12px" data-action="start-recall" data-source="due">${uiLang()==='uk'?'Повторити слова':'Review due words'} →</button><button class="btn ghost block" style="margin-top:12px" data-action="navigate" data-to="home">${L('homebtn')}</button></main>`}
function render(){applyTheme();const content=({home,verbs:verbsPage,detail:detailPage,study:studyPage,recall:recallPage,'goal-done':goalDonePage,practice:practicePage,quiz:quizPage,progress:progressPage,settings:settingsPage})[view]();$('#app').innerHTML=header()+content+navbar();vectorizeUI($('#app'))}
function stopSpeech(){
 if(nativeWatcher){clearTimeout(nativeWatcher);nativeWatcher=null;}
 try{if(window.NativeSpeech&&window.NativeSpeech.stopSpeech)window.NativeSpeech.stopSpeech()}catch(e){}
 nativeClip=null;
 if(audioPlayer){audioPlayer.pause();audioPlayer.removeAttribute('src');audioPlayer.load();audioPlayer=null;}
 if(activeSpeechButton){activeSpeechButton.classList.remove('is-playing');activeSpeechButton.setAttribute('aria-pressed','false');activeSpeechButton=null;}
}
function naturalText(kind,id,slot){
 if(kind==='o'){
  const c=OET_CASES[id],v=VERBS.find(v=>v.base===c.verb);
  if(!v)return null;
  return c.sentence.replace(/___/g,(c.form==='past'?v.past:v.part).split('/')[0]);
 }
 const v=VERBS[id];if(!v)return null;
 const forms=[v.base,v.past,v.part];
 const phonetic=(str,index)=>{
  if(v.base==='read')return index===0?'reed':'red';
  return str.replace(/\s*\/\s*/g,', ');
 };
 if(kind==='v'){
  // TTS ambiguity: 'wind/wound' is usually pronounced as the noun 'wind/wound'.
  // Use the guaranteed correct bundled recording instead of a wrong native reading.
  if(v.base==='wind')return null;
  return phonetic(forms[slot],slot);
 }
 if(kind==='all'){
  if(v.base==='wind')return null;
  return forms.map((word,index)=>phonetic(word,index)).join('. ') + '.';
 }
 if(kind==='s'){
  if(v.base==='wind')return null; // wound: noun and verb have different vowels
  const sentence=v.examples[slot]||null;
  return sentence && v.base==='read'?sentence.replace(/\bread\b/gi,'red'):sentence;
 }
 return null;
}
function monitorNative(button,clip,attempt=0){
 nativeWatcher=setTimeout(()=>{
  if(nativeClip!==clip)return;
  try{
   if(window.NativeSpeech && window.NativeSpeech.isSpeaking && window.NativeSpeech.isSpeaking()){
    if(attempt<160)monitorNative(button,clip,attempt+1);
   } else if(attempt<2)monitorNative(button,clip,attempt+1);
   else stopSpeech();
  }catch(e){stopSpeech()}
 },attempt===0?850:300);
}
function playSpeech(kind,id,slot,button){
 if(!soundOn){toast(uiLang()==='uk'?'Увімкни вимову в налаштуваннях.':'Enable pronunciation in Settings.');return;}
 if(!Number.isSafeInteger(id)||id<0)return;
 const accent=state.accent==='en-gb'?'en-gb':'en-us';
 const valid=kind==='all'?id<VERBS.length:kind==='v'?id<VERBS.length&&slot>=0&&slot<3:kind==='s'?id<VERBS.length&&slot>=0&&slot<2:kind==='o'?id<OET_CASES.length:false;
 if(!valid)return;
 const src=kind==='o'?`audio/${accent}/o/${id}.mp3`:kind==='all'?`audio/${accent}/all/${id}.mp3`:`audio/${accent}/${kind}/${id}-${slot}.mp3`;
 const wasPlaying=(audioPlayer&&!audioPlayer.paused&&audioPlayer.dataset?.clip===src)||nativeClip===src;
 stopSpeech();if(wasPlaying)return;
 const text=naturalText(kind,id,slot);
 const rate=[0.8,1,1.15].includes(Number(state.speechRate))?Number(state.speechRate):1;
 if(state.audioEngine!=='offline'&&text&&window.NativeSpeech&&typeof window.NativeSpeech.speak==='function'){
  try{
   if(window.NativeSpeech.speak(text,accent,rate)===true){
    nativeClip=src;
    if(button){activeSpeechButton=button;button.classList.add('is-playing');button.setAttribute('aria-pressed','true')}
    monitorNative(button,src);
    return;
   }
  }catch(e){console.warn('Natural TTS unavailable, using offline audio')}
 }
 try{
  const player=new Audio(src);audioPlayer=player;player.dataset.clip=src;
  player.playbackRate=rate;
  player.preservesPitch=true;
  if(button){activeSpeechButton=button;button.classList.add('is-playing');button.setAttribute('aria-pressed','true')}
  player.addEventListener('ended',()=>{if(audioPlayer===player)stopSpeech()},{once:true});
  player.addEventListener('error',()=>{if(audioPlayer===player){stopSpeech();toast(L('pronounceError'))}},{once:true});
  const promise=player.play();if(promise&&promise.catch)promise.catch(()=>{if(audioPlayer===player){stopSpeech();toast(L('pronounceError'))}});
 }catch(e){stopSpeech();toast(L('pronounceError'))}
}
function handleClick(e){
 const b=e.target.closest('[data-action]');if(!b||b.disabled)return;
 const act=b.dataset.action,id=b.dataset.id;
 if(act==='navigate')navigate(b.dataset.to);
 if(act==='settings')navigate('settings');
 if(act==='toggle-language'){
   const scroll=$('#app').scrollTop;
   state.lang=uiLang()==='uk'?'en':'uk';save();render();
   $('#app').scrollTop=scroll;
   return;
 }
 if(act==='check-update')checkUpdates(true);
 if(act==='open-release'&&window.NativeUpdates)window.NativeUpdates.openRelease();
 if(act==='back'){view=fromView==='detail'?'verbs':fromView;render();scrollTopApp()}
 if(act==='filter'){filter=b.dataset.filter;$('#chips').querySelectorAll('.chip').forEach(c=>c.classList.toggle('active',c.dataset.filter===filter));$('#verb-results').outerHTML=verbList()}
 if(act==='detail')goDetail(id);
 if(act==='favorite'){let vid=Number(id),i=state.favorites.indexOf(vid);if(i>=0){state.favorites.splice(i,1);toast(L('removedFav'))}else{state.favorites.push(vid);toast(L('savedToFav'))}save();render()}
 if(act==='study-one')chooseStudy(false,[Number(id)]);
 if(act==='start-study')chooseStudy(b.dataset.due==='1');
 if(act==='reveal-learn'&&study){study.reveal=true;render()}
 if(act==='learn-next'&&study)learnAdvance(b.dataset.hard==='1');
 if(act==='study-hard'&&study&&study.hardIds.length)chooseStudy(false,study.hardIds);
 if(act==='start-recall')startRecall(b.dataset.source==='lesson'&&study?study.ids:(b.dataset.source==='due'?selectedDue().map(v=>v.id):null));
 if(act==='check-card')recallCheck();
 if(act==='next-card')advanceRecall();
 if(act==='start-quiz')startQuiz(b.dataset.mode||'mixed',id==null?null:id);
 if(act==='choose')gradeAnswer(b.dataset.choice);
 if(act==='check')gradeAnswer(quiz?.typed||'');
 if(act==='next')advanceQuiz();
 if(act==='speak')playSpeech('all',Number(id),0,b);
 if(act==='play-audio')playSpeech(b.dataset.kind,Number(id),Number(b.dataset.slot||0),b);
 if(act==='toggle-sound'){soundOn=!soundOn;state.sound=soundOn;save();if(!soundOn)stopSpeech();render()}
 if(act==='reset')showResetDialog();
 if(act==='cancel-reset')document.querySelector('.modaloverlay')?.remove();
 if(act==='confirm-reset'){document.querySelector('.modaloverlay')?.remove();state.records={};state.medicalScores={};state.medicalSeen={};state.medicalStats={attempts:0,correct:0};state.introduced={};state.lastSet=[];state.xp=0;state.total=0;state.correct=0;state.perfectSessions=0;state.days={};state.lastActive='';state.activeLesson=null;save();navigate('progress')}
}

document.addEventListener('click',handleClick);
document.addEventListener('focusin',e=>{if(e.target.matches('input, textarea'))document.body.classList.add('keyboard-active')});
document.addEventListener('focusout',e=>{if(e.target.matches('input, textarea'))document.body.classList.remove('keyboard-active')});
document.addEventListener('input',(e)=>{if(e.target.id==='searchfocus'){qsearch=e.target.value;let el=$('#verb-results');if(el)el.outerHTML=verbList()}if(e.target.id==='typed'&&quiz){quiz.typed=e.target.value;let btn=$('[data-action="check"]');if(btn)btn.disabled=!quiz.typed.trim()}if((e.target.id==='card-past'||e.target.id==='card-part')&&recall&&!recall.checked){recall.draft[e.target.id==='card-past'?'past':'part']=e.target.value;const btn=$('[data-action="check-card"]');if(btn)btn.disabled=!(recall.draft.past.trim()&&recall.draft.part.trim())}});
document.addEventListener('change',e=>{if(['medicalTopic','medicalLevel','medicalMode','medicalCount'].includes(e.target.id)){const key=e.target.id;state[key]=key==='medicalCount'?Number(e.target.value):e.target.value;save();render();}if(e.target.id==='lang'){state.lang=e.target.value;save();render()}if(e.target.id==='goal'){state.goal=Number(e.target.value);save();render()}if(e.target.id==='learningGroup'){state.group=e.target.value;state.activeLesson=null;save();render()}if(e.target.id==='fontSize'){state.fontSize=e.target.value;save();render()}if(e.target.id==='audioEngine'){state.audioEngine=e.target.value;stopSpeech();save();render()}if(e.target.id==='accent'){state.accent=e.target.value;stopSpeech();save();render()}if(e.target.id==='speechRate'){state.speechRate=Number(e.target.value);stopSpeech();save();render()}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='card-past'&&recall&&!recall.checked){e.preventDefault();document.getElementById('card-part')?.focus()}if(e.key==='Enter'&&e.target.id==='card-part'&&recall&&!recall.checked&&recall.draft.past.trim()&&recall.draft.part.trim()){e.preventDefault();recallCheck()}if(e.key==='Enter'&&e.target.id==='typed'&&quiz&&quiz.result===null){e.preventDefault();if(quiz.typed.trim())gradeAnswer(quiz.typed)}});
window.appBack=()=>{const modal=$('.modaloverlay');if(modal){modal.remove();return true}if(view==='home')return false;navigate(view==='detail'?'verbs':(['quiz','recall'].includes(view)?'practice':'home'));return true};window.appStopAudio=stopSpeech;window.addEventListener('popstate',window.appBack);
window.addEventListener('error',e=>{console.error('Famous37 application error',e.message)});
let updateResult='idle';
function updatePanel(){const uk=uiLang()==='uk';const msg=updateResult==='checking'?(uk?'Перевірка…':'Checking…'):updateResult==='unavailable'?(uk?'Перевірка недоступна. Спробуйте пізніше.':'Unable to check. Try again later.'):updateResult==='current'?(uk?'Встановлено актуальну версію.':'You are up to date.'):updateResult.startsWith('available:')?(uk?'Доступна версія ':'Version available: ')+esc(updateResult.slice(10)):(uk?'Автоматична перевірка приблизно раз на добу.':'Automatic check approximately once a day.');return `<section class="panel update-panel"><h2>${uk?'Оновлення':'Updates'}</h2><p role="status">${msg}</p><button class="btn secondary block" data-action="check-update" ${updateResult==='checking'?'disabled':''}>${uk?'Перевірити оновлення':'Check for updates'}</button>${updateResult.startsWith('available:')?`<button class="btn block" data-action="open-release">${uk?'Відкрити реліз':'Open release'}</button>`:''}</section>`}
function checkUpdates(manual){if(!window.NativeUpdates){if(manual){updateResult='unavailable';if(view==='settings')render()}return}if(manual){updateResult='checking';if(view==='settings')render()}window.NativeUpdates.check(!!manual)}
window.receiveUpdate=(result)=>{updateResult=String(result);if(view==='settings')render();else if(updateResult.startsWith('available:'))toast(uiLang()==='uk'?'Доступне оновлення':'An update is available')};
const uiObserver=new MutationObserver(records=>{for(const record of records){if(record.type==='characterData'){if(record.target.parentElement)vectorizeUI(record.target.parentElement);continue}for(const node of record.addedNodes){if(node.nodeType===1&&!node.closest('svg,.inline-icon'))vectorizeUI(node);else if(node.nodeType===3&&node.parentElement&&!node.parentElement.closest('svg,.inline-icon'))vectorizeUI(node.parentElement)}}});uiObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
// Android owns the system insets. CSS environment values are used only in a regular browser.
window.setNativeInsets=function(top,right,bottom,left,ime){
 const root=document.documentElement;
 const value=n=>Math.max(0,Number(n)||0)+'px';
 root.style.setProperty('--safe-top',value(top));
 root.style.setProperty('--safe-right',value(right));
 root.style.setProperty('--safe-bottom',value(bottom));
 root.style.setProperty('--safe-left',value(left));
 root.style.setProperty('--ime-bottom',value(ime));
 root.dataset.ime=Number(ime)>Number(bottom)+8?'open':'closed';
};
if(window.NativeInsets){try{const i=JSON.parse(window.NativeInsets.get());window.setNativeInsets(i.top,i.right,i.bottom,i.left,i.ime)}catch(e){console.warn('Native insets unavailable',e)}}

render();checkUpdates(false);
})();
