/* Defi Liga Seiten-Embeds (defi-main.html, defi-club.html?liga=heerdt|wetten). Live, keine Vorschau-Logik. */
(function(){
/* Sprachliste und Umschalter: lang-switch.js (gemeinsam für alle Embeds) */
var META=window.ST_LANG_META||{de:{locale:'de-DE',html:'de'}}, LANGS=window.ST_LANG_LIST||['de'];
var LOC={}; LANGS.forEach(function(l){ LOC[l]=META[l].locale; }); var KEY='serdartennis_lang_v2';
function detect(){ var q=(location.search.match(/[?&]lang=([a-z]+)/)||[])[1]; if(LANGS.indexOf(q)>=0) return q;
  try{ var s=localStorage.getItem(KEY); if(LANGS.indexOf(s)>=0) return s; }catch(e){} return 'de'; }
var LANG=detect();
var I={
de:{pb:'Damen und Herren spielen getrennte Playoffs: jeweils die besten 8 ihrer Liga.',g_lbl:'Liga',pv:'VORSCHAU – nicht live. Formulare senden hier nichts.',pick:'Wähle deine Liga',bh:'Heerdter TV · Düsseldorf · für Mitglieder',bw:'SV Union Wetten · Kevelaer · für alle',
 hero_p:'<b>Fordern Sie heraus - Spielen Sie - Knüpfen Sie neue Kontakte - Vergrößern Sie Ihr Tennisumfeld!</b>',
 e1:'01 · Die Idee',h1a:'Was ist die',h1b:'Defi Liga?',
 p11:'<b>Fordern Sie heraus - Spielen Sie - Knüpfen Sie neue Kontakte - Vergrößern Sie Ihr Tennisumfeld!</b>',
 p12:'Willkommen bei der Defi Liga!<br>Dies ist eine Tennis-Liga exklusiv von Serdar Tennis.',
 p13:'<b>Das Prinzip ist einfach:</b> Sie fordern andere Spieler aus Ihrer Liga heraus und spielen ein Match. Für jedes gespielte Match erhalten Sie einen Punkt oder Punkte.<br>Ihre Punkte sehen Sie live in der Rangliste Ihrer Liga.',
 p14:'Unmittelbar nach dem Ende der Ligasaison qualifizieren sich die ersten 8 Spieler der Rangliste für die Playoff-Spiele.<br>In der Playoff-Runde werden die ersten Begegnungen nach Ihrer Platzierung in der Liga festgelegt.',
 p15:'Spielen Sie mehr Matches, sammeln Sie mehr Punkte, steigen Sie in der Rangliste auf!',
 p16:'Alle Details zum Turnier können Sie weiter unten lesen.',
 e2:'02 · Punkte',h2a:'',h2b:'Punktewertung',ppm:'Punkte pro Match',w3:'3 – Sieg',l1:'1 – Niederlage',n0:'0 – Nicht gekommen',bon:'+1 – Forderungsbonus: Du hast gefordert und gewinnst? Dann bekommst du 3 + 1 = 4 Punkte.',
 e3:'03 · Mitmachen',h3a:'So machst du',h3b:'mit',p3:'Anmeldung, Ergebnisse und Rangliste findest du auf der Seite deines Vereins.',
 e4:'04 · Playoffs',h4a:'Playoffs &',h4b:'Finale',
 p41:'Die Liga dauert vom {start} bis Mitte Juli 2027. Danach machen wir für die Sommerferien eine Pause von 4 Wochen. Ab dem {aug} spielen wir die restlichen Matches. Die Liga endet am {end}. Danach spielen die besten 8 Spieler jeder Liga die Playoffs.',
 p42:'In den letzten 2 Wochen im September 2027 gibt es Viertelfinale und Halbfinale.',
 p43:'Heerdt: Das Finale ist beim Event „Hot in Heerdt“. Den Termin legt der Club fest.',
 p44:'Wetten: Das Finale ist am {date}. Der Termin ist noch vorläufig und kann sich ändern.',
 p45:'Für die Besten gibt es einen Pokal und Medaillen.',go:'Zu deiner Liga',
 back:'← DEFI Liga Regeln',club:'Verein',addr:'Adresse',who:'Wer darf mitmachen?',who_h:'Mitglieder vom Heerdter TV ab 18 Jahren',who_w:'Alle ab 18 Jahren – keine Mitgliedschaft nötig',
 start:'Start',fee:'Startgeld',fin:'Finale',fin_h:'Beim Event „Hot in Heerdt“. Den Termin legt der Club fest.',fin_w:'{date} – <em>vorläufig, kann sich noch ändern</em>',contact:'Kontakt',
 ef:'Anmelden & Ergebnis melden',hfa:'Mitmachen &',hfb:'Ergebnis melden',pf:'Der Gewinner meldet das Ergebnis. Stimmt etwas nicht? Dann schreib mir innerhalb von 2 Tagen per WhatsApp oder E-Mail.',
 er:'Rangliste',hra:'Rangliste &',hrb:'Spiele',pr:'Hier siehst du nur die Spieler und Spiele dieser Liga. Die Tabelle wird live aktualisiert.',
 eb:'Playoffs',hba:'Playoffs &',hbb:'Finale',
 sep_t:'Vorschau: getrennte Daten',sep_p:'Diese Seite lädt nur Daten mit <code>liga = {liga}</code>. Anmeldungen, Ergebnisse und Rangliste der anderen Liga erscheinen hier nie.',
 sep_w:'Die Rangliste zeigt Demo-Daten (Player A–L).',sep_h:'Die Rangliste zeigt Demo-Daten (Player A–L).',log:'In der Vorschau ausprobiert (nichts gesendet): {kind} → Liga „{liga}“',k_a:'Anmeldung',k_e:'Ergebnis'},
en:{pb:'Women and men play separate playoffs: the best 8 of each league.',g_lbl:'League',pv:'PREVIEW – not live. Forms do not send anything here.',pick:'Choose your league',bh:'Heerdter TV · Düsseldorf · for members',bw:'SV Union Wetten · Kevelaer · open to all',
 hero_p:'<b>Challenge - Play - Connect with new people - Grow your tennis circle!</b>',
 e1:'01 · The idea',h1a:'What is the',h1b:'Defi Liga?',
 p11:'<b>Challenge - Play - Connect with new people - Grow your tennis circle!</b>',
 p12:'Welcome to the Defi Liga!<br>This is a tennis league exclusive to Serdar Tennis.',
 p13:'<b>The principle is simple:</b> you challenge other players in your league and play a match. For every match you play, you receive a point or points.<br>You can see your points live in your league’s ranking.',
 p14:'Immediately after the league season ends, the top 8 players in the ranking qualify to play in the playoffs.<br>In the playoff round, the first pairings are determined by your ranking in the league.',
 p15:'Play more matches, collect more points, climb the ranking!',
 p16:'You can read all the details about the tournament below.',
 e2:'02 · Points',h2a:'',h2b:'Scoring',ppm:'Points per match',w3:'3 – Win',l1:'1 – Loss',n0:'0 – No-show',bon:'+1 – Challenge bonus: you challenged and you win? Then you get 3 + 1 = 4 points.',
 e3:'03 · Join',h3a:'How to',h3b:'join',p3:'Sign-up, results and ranking are on your club’s page.',
 e4:'04 · Playoffs',h4a:'Playoffs &',h4b:'final',
 p41:'The league runs from {start} to mid-July 2027. Then we take a 4-week break for the summer holidays. From {aug} we play the remaining matches. The league ends on {end}. After that, the best 8 players of each league play the playoffs.',
 p42:'In the last 2 weeks of September 2027 there are quarter-finals and semi-finals.',
 p43:'Heerdt: the final is played at the “Hot in Heerdt” event. The club sets the date.',
 p44:'Wetten: the final is on {date}. The date is provisional and may change.',
 p45:'The best players receive a trophy and medals.',go:'Go to your league',
 back:'← DEFI Liga rules',club:'Club',addr:'Address',who:'Who can take part?',who_h:'Heerdter TV members aged 18 and over',who_w:'Everyone aged 18 and over – no membership needed',
 start:'Start',fee:'Entry fee',fin:'Final',fin_h:'At the “Hot in Heerdt” event. The club sets the date.',fin_w:'{date} – <em>provisional, may still change</em>',contact:'Contact',
 ef:'Sign up & report a result',hfa:'Join &',hfb:'report a result',pf:'The winner reports the result. Something wrong? Then message me within 2 days via WhatsApp or email.',
 er:'Ranking',hra:'Ranking &',hrb:'matches',pr:'Here you only see the players and matches of this league. The table is updated live.',
 eb:'Playoffs',hba:'Playoffs &',hbb:'final',
 sep_t:'Preview: separate data',sep_p:'This page only loads data with <code>liga = {liga}</code>. Sign-ups, results and ranking of the other league never appear here.',
 sep_w:'The ranking shows demo data (Player A–L).',sep_h:'The ranking shows demo data (Player A–L).',log:'Tried in the preview (nothing sent): {kind} → league “{liga}”',k_a:'Sign-up',k_e:'Result'},
tr:{pb:'Kadınlar ve erkekler ayrı play-off oynar: her ligin en iyi 8 oyuncusu.',g_lbl:'Lig',pv:'ÖNİZLEME – canlı değil. Formlar burada hiçbir şey göndermez.',pick:'Liginizi seçin',bh:'Heerdter TV · Düsseldorf · üyeler için',bw:'SV Union Wetten · Kevelaer · herkese açık',
 hero_p:'<b>Meydan okuyun - Maç yapın - Yeni insanlarla bağlantı kurun - Tenis çevrenizi büyütün!</b>',
 e1:'01 · Fikir',h1a:'Defi Liga',h1b:'nedir?',
 p11:'<b>Meydan okuyun - Maç yapın - Yeni insanlarla bağlantı kurun - Tenis çevrenizi büyütün!</b>',
 p12:'Defi Liga’ya hoşgeldiniz!<br>Bu Serdar Tennis’e özel bir tenis ligidir.',
 p13:'<b>Prensip basit:</b> Liginizdeki diğer oyunculara karşı meydan okur ve maç yaparsınız. Oynadığınız her maçtan puan ya da puanlar alırsınız.<br>Puanlarınızı liginizin sıralamasında canlı görürsünüz.',
 p14:'Lig sezonu bittikten hemen sonra sıralamadaki ilk 8 oyuncu play-off maçları oynamaya hak kazanır.<br>Play-off turunda ilk eşleşmeler ligdeki sıralamanıza göre belirlenir.',
 p15:'Daha çok maç oynayın, daha çok puan toplayın, sıralamada yükselin !',
 p16:'Turnuva ile ilgili tüm detaylar aşağıda okuyabilirsiniz',
 e2:'02 · Puanlama',h2a:'',h2b:'Puanlama',ppm:'Maç başına puan',w3:'3 – Galibiyet',l1:'1 – Mağlubiyet',n0:'0 – Gelmedi',bon:'+1 – Meydan okuma bonusu: Siz meydan okudunuz ve kazandınız mı? O zaman 3 + 1 = 4 puan alırsınız.',
 e3:'03 · Katılım',h3a:'Nasıl',h3b:'katılırsınız',p3:'Kayıt, sonuçlar ve sıralama kulübünüzün sayfasındadır.',
 e4:'04 · Play-off',h4a:'Play-off ve',h4b:'Final',
 p41:'Lig 10 Mayıs 2027 tarihinden Temmuz 2027 ortasına kadar sürer. Sonra yaz tatili için 4 haftalık bir ara veririz. 16 Ağustos 2027 tarihinden itibaren kalan maçları oynarız. Lig 18 Eylül’de biter. Ardından her ligin en iyi 8 oyuncusu play-off oynar.',
 p42:'Eylül 2027’nin son 2 haftasında çeyrek final ve yarı final oynanır.',
 p43:'Heerdt: Final “Hot in Heerdt” etkinliğinde oynanır. Tarihi kulüp belirler.',
 p44:'Wetten: Final {date} tarihindedir. Tarih henüz geçicidir ve değişebilir.',
 p45:'En iyilere kupa ve madalya verilir.',go:'Liginize gidin',
 back:'← DEFI Liga kuralları',club:'Kulüp',addr:'Adres',who:'Kimler katılabilir?',who_h:'18 yaş ve üzeri Heerdter TV üyeleri',who_w:'18 yaş ve üzeri herkes – üyelik gerekmez',
 start:'Başlangıç',fee:'Katılım ücreti',fin:'Final',fin_h:'“Hot in Heerdt” etkinliğinde. Tarihi kulüp belirler.',fin_w:'{date} – <em>geçici, değişebilir</em>',contact:'İletişim',
 ef:'Kayıt ve sonuç bildirme',hfa:'Katılın ve',hfb:'sonucu bildirin',pf:'Kazanan sonucu bildirir. Bir yanlışlık mı var? 2 gün içinde bana WhatsApp veya e-posta ile yazın.',
 er:'Sıralama',hra:'Sıralama ve',hrb:'maçlar',pr:'Burada yalnızca bu ligin oyuncularını ve maçlarını görürsünüz. Tablo canlı güncellenir.',
 eb:'Play-off',hba:'Play-off ve',hbb:'Final',
 sep_t:'Önizleme: ayrı veriler',sep_p:'Bu sayfa yalnızca <code>liga = {liga}</code> olan verileri yükler. Diğer ligin kayıtları, sonuçları ve sıralaması burada asla görünmez.',
 sep_w:'Sıralama demo verileri gösterir (Player A–L).',sep_h:'Sıralama demo verileri gösterir (Player A–L).',log:'Önizlemede denendi (hiçbir şey gönderilmedi): {kind} → “{liga}” ligi',k_a:'Kayıt',k_e:'Sonuç'},
ja:{pb:'女子と男子はそれぞれ別のプレーオフを行います（各リーグの上位8名）。',g_lbl:'リーグ',pv:'プレビュー – 公開されていません。ここではフォームは何も送信しません。',pick:'リーグを選んでください',bh:'Heerdter TV · デュッセルドルフ · 会員向け',bw:'SV Union Wetten · ケーヴェラー · どなたでも',
 hero_p:'<b>挑戦してください - 試合をしてください - 新しい人とつながってください - テニスの輪を広げてください！</b>',
 e1:'01 · コンセプト',h1a:'Defi Ligaとは',h1b:'？',
 p11:'<b>挑戦してください - 試合をしてください - 新しい人とつながってください - テニスの輪を広げてください！</b>',
 p12:'Defi Ligaへようこそ！<br>これはSerdar Tennisだけのテニスリーグです。',
 p13:'<b>原則はシンプルです。</b>同じリーグの他の選手に挑戦し、試合を行います。プレーした試合ごとに、1ポイントまたはそれ以上のポイントを獲得します。<br>獲得したポイントは、所属リーグのランキングでリアルタイムに確認できます。',
 p14:'リーグシーズンが終了した直後に、ランキング上位8名の選手がプレーオフへの出場権を得ます。<br>プレーオフラウンドの最初の対戦カードは、リーグでの順位に応じて決まります。',
 p15:'もっと試合をして、もっとポイントを集めて、ランキングを上げてください！',
 p16:'トーナメントの詳細は、すべて下でお読みいただけます。',
 e2:'02 · ポイント',h2a:'',h2b:'ポイント配点',ppm:'1試合あたりのポイント',w3:'3 – 勝利',l1:'1 – 敗北',n0:'0 – 不参加',bon:'+1 – 挑戦ボーナス：自分から挑戦して勝った場合は 3 + 1 = 4ポイントです。',
 e3:'03 · 参加',h3a:'参加',h3b:'方法',p3:'参加登録、試合結果、ランキングは、各クラブのページにあります。',
 e4:'04 · プレーオフ',h4a:'プレーオフと',h4b:'決勝',
 p41:'リーグは{start}から2027年7月中旬まで行います。その後、夏休みのために4週間の休止期間があります。{aug}から残りの試合を行います。リーグは{end}に終わります。その後、各リーグの上位8人がプレーオフを行います。',
 p42:'2027年9月の最後の2週間に、準々決勝と準決勝を行います。',
 p43:'Heerdt：決勝は「Hot in Heerdt」イベントで行います。日程はクラブが決めます。',
 p44:'Wetten：決勝は{date}です。日程は暫定で、変更になる可能性があります。',
 p45:'上位の選手にはトロフィーとメダルが贈られます。',go:'リーグへ',
 back:'← DEFI Liga ルール',club:'クラブ',addr:'住所',who:'参加できる人',who_h:'18歳以上のHeerdter TV会員',who_w:'18歳以上ならどなたでも – 会員資格は不要',
 start:'開始',fee:'参加費',fin:'決勝',fin_h:'「Hot in Heerdt」イベントにて。日程はクラブが決めます。',fin_w:'{date} – <em>暫定・変更の可能性あり</em>',contact:'お問い合わせ',
 ef:'参加登録と結果報告',hfa:'参加登録と',hfb:'結果報告',pf:'勝者が結果を報告します。誤りがありますか？ 2日以内にWhatsAppまたはメールでご連絡ください。',
 er:'ランキング',hra:'ランキングと',hrb:'試合',pr:'ここには、このリーグの選手と試合だけが表示されます。順位表はリアルタイムで更新されます。',
 eb:'プレーオフ',hba:'プレーオフと',hbb:'決勝',
 sep_t:'プレビュー：データは別々',sep_p:'このページは <code>liga = {liga}</code> のデータだけを読み込みます。もう一方のリーグの登録・結果・ランキングがここに表示されることはありません。',
 sep_w:'ランキングにはデモデータ（Player A–L）が表示されています。',sep_h:'ランキングにはデモデータ（Player A–L）が表示されています。',log:'プレビューで試しました（送信なし）：{kind} → 「{liga}」リーグ',k_a:'参加登録',k_e:'結果'},
zh:{pb:'女子和男子分别进行季后赛：各联赛前8名。',g_lbl:'联赛',pv:'预览 – 尚未上线。此处的表格不会发送任何内容。',pick:'选择你的联赛',bh:'Heerdter TV · 杜塞尔多夫 · 仅限会员',bw:'SV Union Wetten · 凯沃拉尔 · 对所有人开放',
 hero_p:'<b>发起挑战 - 参加比赛 - 结识新朋友 - 扩大您的网球圈子！</b>',
 e1:'01 · 理念',h1a:'什么是',h1b:'Defi Liga？',
 p11:'<b>发起挑战 - 参加比赛 - 结识新朋友 - 扩大您的网球圈子！</b>',
 p12:'欢迎来到Defi Liga！<br>这是专属于Serdar Tennis的网球联赛。',
 p13:'<b>原则很简单：</b>您向所在联赛的其他选手发起挑战并进行比赛。您每打一场比赛，都会获得一分或数分积分。<br>您可以在所在联赛的排名中实时查看自己的积分。',
 p14:'联赛赛季一结束，排名前8的选手即获得参加季后赛的资格。<br>季后赛轮次的首轮对阵根据您在联赛中的排名确定。',
 p15:'多比赛，多积分，提升排名！',
 p16:'您可以在下方阅读有关赛事的全部详情。',
 e2:'02 · 积分',h2a:'',h2b:'计分方式',ppm:'每场比赛积分',w3:'3 – 胜',l1:'1 – 负',n0:'0 – 未到场',bon:'+1 – 挑战奖励：你发起挑战并获胜？那你将获得 3 + 1 = 4 分。',
 e3:'03 · 参加',h3a:'如何',h3b:'参加',p3:'报名、比赛结果和排名都在你所在俱乐部的页面上。',
 e4:'04 · 季后赛',h4a:'季后赛与',h4b:'决赛',
 p41:'联赛从{start}持续到2027年7月中旬。随后我们放暑假，暂停4周。从{aug}起进行剩余的比赛。联赛于{end}结束。之后，每个联赛排名前8的选手进行季后赛。',
 p42:'2027年9月的最后2周进行四分之一决赛和半决赛。',
 p43:'Heerdt：决赛在“Hot in Heerdt”活动中举行。日期由俱乐部决定。',
 p44:'Wetten：决赛于{date}举行。日期为暂定，可能会变动。',
 p45:'优胜者将获得奖杯和奖牌。',go:'前往你的联赛',
 back:'← DEFI Liga 规则',club:'俱乐部',addr:'地址',who:'谁可以参加？',who_h:'年满18岁的Heerdter TV会员',who_w:'所有年满18岁的人 – 无需会员身份',
 start:'开始',fee:'报名费',fin:'决赛',fin_h:'在“Hot in Heerdt”活动中。日期由俱乐部决定。',fin_w:'{date} – <em>暂定，可能变动</em>',contact:'联系方式',
 ef:'报名与提交结果',hfa:'报名与',hfb:'提交结果',pf:'由胜者提交结果。有错误吗？请在2天内通过WhatsApp或电子邮件联系我。',
 er:'排名',hra:'排名与',hrb:'比赛',pr:'这里只显示本联赛的选手和比赛。排名表实时更新。',
 eb:'季后赛',hba:'季后赛与',hbb:'决赛',
 sep_t:'预览：数据分开',sep_p:'本页面只加载 <code>liga = {liga}</code> 的数据。另一个联赛的报名、结果和排名永远不会出现在这里。',
 sep_w:'排名显示的是演示数据（Player A–L）。',sep_h:'排名显示的是演示数据（Player A–L）。',log:'在预览中试用（未发送）：{kind} → “{liga}”联赛',k_a:'报名',k_e:'结果'},
uk:{pb:'Жінки та чоловіки грають окремі плей-оф: найкращі 8 кожної ліги.',g_lbl:'Ліга',pv:'ПОПЕРЕДНІЙ ПЕРЕГЛЯД – не опубліковано. Форми тут нічого не надсилають.',pick:'Оберіть свою лігу',bh:'Heerdter TV · Дюссельдорф · для членів клубу',bw:'SV Union Wetten · Кефелар · для всіх',
 hero_p:'<b>Кидайте виклик - Грайте матчі - Знайомтеся з новими людьми - Розширюйте своє тенісне коло!</b>',
 e1:'01 · Ідея',h1a:'Що таке',h1b:'Defi Liga?',
 p11:'<b>Кидайте виклик - Грайте матчі - Знайомтеся з новими людьми - Розширюйте своє тенісне коло!</b>',
 p12:'Ласкаво просимо до Defi Liga!<br>Це тенісна ліга виключно для Serdar Tennis.',
 p13:'<b>Принцип простий:</b> ви кидаєте виклик іншим гравцям своєї ліги та граєте матч. За кожен зіграний матч ви отримуєте очко або очки.<br>Свої очки ви бачите в реальному часі в рейтингу своєї ліги.',
 p14:'Одразу після закінчення сезону ліги перші 8 гравців рейтингу отримують право грати в плей-оф.<br>У раунді плей-оф перші пари визначаються відповідно до вашого місця в лізі.',
 p15:'Грайте більше матчів, набирайте більше очок, піднімайтеся в рейтингу!',
 p16:'Усі подробиці про турнір ви можете прочитати нижче.',
 e2:'02 · Очки',h2a:'',h2b:'Підрахунок очок',ppm:'Очки за матч',w3:'3 – Перемога',l1:'1 – Поразка',n0:'0 – Неявка',bon:'+1 – Бонус за виклик: ви викликали й перемогли? Тоді отримуєте 3 + 1 = 4 очки.',
 e3:'03 · Участь',h3a:'Як',h3b:'долучитися',p3:'Реєстрація, результати й рейтинг – на сторінці вашого клубу.',
 e4:'04 · Плей-оф',h4a:'Плей-оф і',h4b:'фінал',
 p41:'Ліга триває з {start} до середини липня 2027 року. Потім ми робимо 4-тижневу перерву на літні канікули. З {aug} граємо решту матчів. Ліга завершується {end}. Після цього найкращі 8 гравців кожної ліги грають плей-оф.',
 p42:'В останні 2 тижні вересня 2027 року проходять чвертьфінали та півфінали.',
 p43:'Heerdt: фінал проходить на заході «Hot in Heerdt». Дату визначає клуб.',
 p44:'Wetten: фінал – {date}. Дата попередня й може змінитися.',
 p45:'Найкращі отримують кубок і медалі.',go:'До своєї ліги',
 back:'← Правила DEFI Liga',club:'Клуб',addr:'Адреса',who:'Хто може брати участь?',who_h:'Члени Heerdter TV віком від 18 років',who_w:'Усі віком від 18 років – членство не потрібне',
 start:'Старт',fee:'Стартовий внесок',fin:'Фінал',fin_h:'На заході «Hot in Heerdt». Дату визначає клуб.',fin_w:'{date} – <em>попередньо, може змінитися</em>',contact:'Контакт',
 ef:'Реєстрація та результат',hfa:'Участь і',hfb:'результат',pf:'Переможець повідомляє результат. Щось не так? Напишіть мені протягом 2 днів у WhatsApp або електронною поштою.',
 er:'Рейтинг',hra:'Рейтинг і',hrb:'матчі',pr:'Тут ви бачите лише гравців і матчі цієї ліги. Таблиця оновлюється в реальному часі.',
 eb:'Плей-оф',hba:'Плей-оф і',hbb:'фінал',
 sep_t:'Попередній перегляд: окремі дані',sep_p:'Ця сторінка завантажує лише дані з <code>liga = {liga}</code>. Реєстрації, результати й рейтинг іншої ліги тут ніколи не з’являються.',
 sep_w:'Рейтинг показує демо-дані (Player A–L).',sep_h:'Рейтинг показує демо-дані (Player A–L).',log:'Випробувано в попередньому перегляді (нічого не надіслано): {kind} → ліга «{liga}»',k_a:'Реєстрація',k_e:'Результат'},
ru:{"pb":"Женщины и мужчины играют отдельные плей-офф: в каждом – лучшие 8 своей лиги.","g_lbl":"Лига","pv":"ПРЕДПРОСМОТР – не опубликовано. Формы здесь ничего не отправляют.","pick":"Выбери свою лигу","bh":"Heerdter TV · Дюссельдорф · для членов клуба","bw":"SV Union Wetten · Кевелар · для всех","hero_p":"<b>Бросайте вызов – Играйте – Заводите новые знакомства – Расширяйте свой теннисный круг!</b>","e1":"01 · Идея","h1a":"Что такое","h1b":"Defi Liga?","p11":"<b>Бросайте вызов – Играйте – Заводите новые знакомства – Расширяйте свой теннисный круг!</b>","p12":"Добро пожаловать в Defi Liga!<br>Это теннисная лига, которую проводит только Serdar Tennis.","p13":"<b>Принцип простой:</b> вы бросаете вызов другим игрокам своей лиги и играете матч. За каждый сыгранный матч вы получаете очко или очки.<br>Свои очки вы видите в реальном времени в рейтинге своей лиги.","p14":"Сразу после окончания сезона лиги первые 8 игроков рейтинга выходят в плей-офф.<br>В плей-офф первые пары определяются по вашему месту в лиге.","p15":"Играйте больше матчей, набирайте больше очков, поднимайтесь в рейтинге!","p16":"Все подробности о турнире вы найдёте ниже.","e2":"02 · Очки","h2a":"","h2b":"Начисление очков","ppm":"Очки за матч","w3":"3 – победа","l1":"1 – поражение","n0":"0 – неявка","bon":"+1 – бонус за вызов: ты бросил(а) вызов и выиграл(а)? Тогда ты получаешь 3 + 1 = 4 очка.","e3":"03 · Участие","h3a":"Как","h3b":"участвовать","p3":"Регистрацию, результаты и рейтинг ты найдёшь на странице своего клуба.","e4":"04 · Плей-офф","h4a":"Плей-офф и","h4b":"финал","p41":"Лига длится с {start} до середины июля 2027 года. Затем у нас перерыв на 4 недели на летние каникулы. С {aug} мы играем оставшиеся матчи. Лига заканчивается {end}. После этого лучшие 8 игроков каждой лиги играют плей-офф.","p42":"В последние 2 недели сентября 2027 года проходят четвертьфиналы и полуфиналы.","p43":"Heerdt: финал проходит на мероприятии «Hot in Heerdt». Дату определяет клуб.","p44":"Wetten: финал состоится {date}. Дата предварительная и может измениться.","p45":"Лучшие получают кубок и медали.","go":"К твоей лиге","back":"← Правила DEFI Liga","club":"Клуб","addr":"Адрес","who":"Кто может участвовать?","who_h":"Члены Heerdter TV от 18 лет","who_w":"Все от 18 лет – членство не требуется","start":"Старт","fee":"Вступительный взнос","fin":"Финал","fin_h":"На мероприятии «Hot in Heerdt». Дату определяет клуб.","fin_w":"{date} – <em>предварительно, может ещё измениться</em>","contact":"Контакт","ef":"Регистрация и результаты","hfa":"Участвуй и","hfb":"сообщай результат","pf":"Победитель сообщает результат. Что-то не так? Тогда напиши мне в течение 2 дней в WhatsApp или по e-mail.","er":"Рейтинг","hra":"Рейтинг и","hrb":"матчи","pr":"Здесь ты видишь только игроков и матчи этой лиги. Таблица обновляется в реальном времени.","eb":"Плей-офф","hba":"Плей-офф и","hbb":"финал","sep_t":"Предпросмотр: раздельные данные","sep_p":"Эта страница загружает только данные с <code>liga = {liga}</code>. Регистрации, результаты и рейтинг другой лиги здесь никогда не появляются.","sep_w":"Рейтинг показывает демо-данные (Player A–L).","sep_h":"Рейтинг показывает демо-данные (Player A–L).","log":"Опробовано в предпросмотре (ничего не отправлено): {kind} → лига «{liga}»","k_a":"Регистрация","k_e":"Результат"}
};
function T(k,v){ if(k==='__start') return D(2027,5,10,true); var s=(I[LANG]||I.de)[k]; if(s==null) s=I.de[k]; return String(s).replace(/\{(\w+)\}/g,function(_,x){ return v&&v[x]!=null?v[x]:''; }); }
function D(y,m,d,wd){ return new Intl.DateTimeFormat(LOC[LANG],{weekday:wd?'long':undefined,day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(y,m-1,d))); }
var PAGE=document.body.getAttribute('data-page'), LIGA=PAGE==='main'?'alle':ST_LIGA;
var SITE='https://www.serdartennis.com'; /* eigene Domain: kein Umweg über die alte wixsite-Adresse (Weiterleitung, Neuladen) */
var URLS={main:SITE+'/defi-liga',heerdt:SITE+'/defi-liga-heerdt',wetten:SITE+'/defi-liga-wetten'};
function render(){
  document.documentElement.lang=(META[LANG]||{html:LANG}).html;
  var v={start:D(2027,5,10),aug:D(2027,8,16),end:D(2027,9,18),date:D(2027,9,25,true),liga:LIGA};
  document.querySelectorAll('[data-t]').forEach(function(e){ e.innerHTML=T(e.getAttribute('data-t'),v); });
  document.querySelectorAll('[data-club]').forEach(function(e){ e.style.display=e.getAttribute('data-club')===LIGA?'':'none'; });
  document.querySelectorAll('[data-go]').forEach(function(a){ a.href=URLS[a.getAttribute('data-go')]; a.target='_top'; });
  document.querySelectorAll('.gsw button').forEach(function(b){ var g=b.getAttribute('data-g'); b.textContent=stGName(LANG,g); b.classList.toggle('on',g===ST_G); b.setAttribute('aria-selected',String(g===ST_G)); });
  post({type:'st-height',height:Math.ceil(document.documentElement.scrollHeight)});
}
function post(m){ try{ window.parent.postMessage(m,'*'); }catch(e){} }
/* Links in Wix: _top; falls der Browser blockiert, per Skript */
/* Navigation: 1) Nachricht an den Wix-Seitencode (wixLocation.to), 2) Fallback: Top-Navigation, falls nach 600 ms noch hier. */
document.addEventListener('click',function(e){ var a=e.target.closest('a[data-go]'); if(!a) return; e.preventDefault();
  var to=a.getAttribute('data-go'), href=a.href;
  post({type:'defiGo',to:to,path:(to==='main'?'/defi-liga':'/defi-liga-'+to)});
  setTimeout(function(){ try{ window.top.location.href=href; }catch(x){ try{ window.open(href,'_top'); }catch(y){} } },600);
});
function setLang(l,persist){ LANG=l; if(persist!==false){ try{ localStorage.setItem(KEY,l); }catch(e){} } render(); /* Unter-Embeds hören auf das storage-Event */ }
var sw=document.querySelector('.lsw');
if(sw&&window.stLangSwitcher) stLangSwitcher(sw,{get:function(){ return LANG; },set:setLang}); /* gleicher Umschalter wie auf allen Seiten; storage-Sync inklusive */
/* Unter-Embeds laden, eigene Sprachumschalter ausblenden, Höhe anpassen */
var frames=[].slice.call(document.querySelectorAll('iframe[data-src]'));
frames.forEach(function(f){
  f.addEventListener('load',function(){ try{ var d=f.contentDocument, st=d.createElement('style'); st.textContent='.langsw{display:none!important}'; d.head.appendChild(st); fit(f); }catch(e){} });
  var src=f.getAttribute('data-src'); f.src=src+(src.indexOf('?')<0?'?':'&')+'lang='+LANG;
});
function fit(f){ try{ var h=Math.ceil(f.contentDocument.body.getBoundingClientRect().height)+12; f.style.height=Math.max(60,h)+'px'; }catch(e){} }
function frameOf(src){ for(var i=0;i<frames.length;i++) if(frames[i].contentWindow===src) return frames[i]; return null; }
var ROLE={}; frames.forEach(function(f){ ROLE[f.getAttribute('data-role')||'']=f; });
/* Falls der Wix-Seitencode noch nicht zuhört: 'bereit' wiederholen, bis Daten kommen */
var GOT={};
function retry(m){ [1000,2500,5000,9000].forEach(function(ms){ setTimeout(function(){ if(!GOT[m.type]) post(m); },ms); }); }
/* Relay zwischen Unter-Embeds (Formular, Rangliste) und dem Wix-Seitencode (#defiClub) */
window.addEventListener('message',function(ev){
  var d=ev.data; if(!d||typeof d!=='object') return;
  var f=frameOf(ev.source);
  if(f){
    if(d.type==='st-height'||d.type==='height'){ fit(f); setTimeout(function(){ post({type:'st-height',height:Math.ceil(document.documentElement.scrollHeight)}); },50); return; }
    if(d.type==='defiScroll'&&d.to){ var el=document.querySelector(d.to); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); post({type:'defiScroll',to:d.to}); return; }
    if(PAGE==='club'){ if(d.type==='defiSubmit'&&d.data) d.data.liga=LIGA; d.liga=LIGA; post(d);
      if(d.type==='defiFormReady'||d.type==='ready') retry(d); }
    return;
  }
  if(ev.source===window.parent&&PAGE==='club'){
    var t=d.type, to=null;
    if(t==='defiSubmitResult'||t==='defiPlayers'||t==='defiTab') to=ROLE.form;
    else if(t==='defiData'){ if(d.liga&&d.liga!==LIGA) return; to=ROLE.rang; }
    if(t==='defiPlayers') GOT.defiFormReady=1; if(t==='defiData') GOT.ready=1;
    if(to&&to.contentWindow) to.contentWindow.postMessage(d,'*');
  }
});
/* Damen/Herren-Umschalter (nur Vereinsseite): Rangliste und Ergebnis-Formular zeigen nur diese Liga. */
function setG(g,from){ if(!ST_G_OK(g)) return; var ch=g!==ST_G; stSetG(g); render();
  if(ch||from==='click') [ROLE.rang,ROLE.form].forEach(function(f){ if(f&&f.contentWindow) try{ f.contentWindow.postMessage({type:'defiGender',g:g},'*'); }catch(e){} }); }
document.addEventListener('click',function(e){ var b=e.target.closest('.gsw button[data-g]'); if(b) setG(b.getAttribute('data-g'),'click'); });
window.addEventListener('storage',function(e){ if(e.key===ST_G_KEY&&ST_G_OK(e.newValue)&&e.newValue!==ST_G){ ST_G=e.newValue; render(); } });
if(ST_G_SET) stSetG(ST_G);
window.addEventListener('resize',function(){ frames.forEach(fit); });
render();
})();
