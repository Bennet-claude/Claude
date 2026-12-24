(function(){
"use strict";
/* Übungen, Einheiten und Eckdaten */
var WB={"TP":{"from":"2026-12-21","to":"2027-01-09","days":{"2026-12-21":["V1"],"2026-12-22":["V7"],"2026-12-23":["V3"],"2026-12-24":["V4"],"2026-12-25":[],"2026-12-26":["V11"],"2026-12-27":[],"2026-12-28":["V9"],"2026-12-29":[],"2026-12-30":["V5"],"2026-12-31":[],"2027-01-01":[],"2027-01-02":["V12"],"2027-01-03":["V10"],"2027-01-04":["V3"],"2027-01-05":["V2"],"2027-01-06":[],"2027-01-07":["V6"],"2027-01-08":["V13"],"2027-01-09":["V8"]}},"LIB":{"beinpresse":{"n":"Beinpresse","h":"Füße schulterbreit mittig auf die Platte, Rücken und Becken liegen fest an. In 2–3 Sek. runter bis ca. 90° im Knie, dann kräftig hoch. Oben die Knie nicht ganz durchdrücken.","c":"Dein Ersatz für die Kniebeuge: viel Beinkraft ohne komplizierte Technik. Das Becken darf unten nicht abheben."},"bss":{"n":"Bulgarian Split Squat","h":"Hinterer Fuß liegt auf einer Bank, der vordere steht ca. 60–70 cm davor. Kurzhanteln seitlich, Oberkörper aufrecht. Runter, bis der vordere Oberschenkel waagerecht ist. Das Knie bleibt über dem Mittelfuß.","c":"Einbeinkraft wie beim Antritt und Abstoßen. Starte mit dem schwächeren Bein, beide Seiten bekommen gleich viele Wiederholungen."},"hipthrust":{"n":"Hip Thrust","h":"Oberer Rücken an einer Bank, Füße hüftbreit, Gewicht (Stange oder Hantel mit Polster) auf der Hüfte. Hüfte hochdrücken, bis Rumpf und Oberschenkel eine Linie bilden. Oben 1 Sek. den Po anspannen.","c":"Trainiert den Po für Antritt und Tempo und macht wenig Muskelkater. Oben kein Hohlkreuz, Kinn leicht zur Brust."},"nordic":{"n":"Nordic Hamstring Curl","h":"Kniend, Fersen sicher fixiert (Partner oder Stange). Der Körper bleibt von Knie bis Kopf gerade. Lass dich in 4–5 Sek. nach vorn sinken und bremse mit der Oberschenkelrückseite. Unten mit den Händen abfangen und hochdrücken.","c":"Bester Schutz vor Zerrungen der Oberschenkelrückseite. Nie bis zur Erschöpfung und nie am Tag vor Sprints. Ohne Partner oder Stange: Beinbeuger-Maschine, 3×8 langsam."},"wade":{"n":"Wadenheben stehend","h":"Ballen auf einer Stufe oder an der Maschine, Fersen tief absenken, oben 1 Sek. halten, in 2–3 Sek. runter. Beidbeinig, später einbeinig mit Hantel.","c":"Waden und Achillessehne arbeiten beim Sprint und beim Abbremsen. Langsam heißt: schützend."},"wade_sitz":{"n":"Wadenheben sitzend","h":"Knie im 90°-Winkel unter dem Polster, Ballen auf der Platte. Hoch, oben 1 Sek. halten, in 3 Sek. runter.","c":"Trifft den Soleus, der beim Richtungswechsel das Sprunggelenk stabilisiert."},"copenhagen":{"n":"Copenhagen Plank","h":"Seitstütz, das obere Bein liegt auf einer Bank, das untere hängt frei. Hüfte hoch, Körper gerade. Kurzer Hebel: das Knie liegt auf der Bank. Langer Hebel: der Fuß liegt auf der Bank.","c":"Beugt Leistenproblemen vor. Zwickt die Leiste, brich ab."},"beinbeuger":{"n":"Beinbeuger-Maschine","h":"Polster knapp über den Fersen. In 1 Sek. beugen, in 3 Sek. langsam zurück. Die Hüfte bleibt unten.","c":"Ergänzt die Nordics. Das langsame Absenken ist der wichtige Teil."},"stepup":{"n":"Step-ups","h":"Ganzer Fuß auf einer kniehohen Bank, Kurzhanteln seitlich. Mit dem vorderen Bein hochdrücken, das hintere nur antippen. Oben aufrecht stehen, in 2 Sek. runter.","c":"Alltagsnahe Einbeinkraft. Der Knöchel muss schmerzfrei sein."},"hambruecke":{"n":"Einbein-Hamstring-Brücke","h":"Rückenlage, ein Fuß auf einer Bank oder Box, die Ferse drückt. Hüfte hoch, bis der Körper eine Linie bildet, das Becken bleibt gerade. Oben 20–30 Sek. halten oder 8 langsame Wiederholungen.","c":"Trainiert die Oberschenkelrückseite so, wie sie beim Sprinten arbeitet (Hüfte gestreckt)."},"bank":{"n":"Bankdrücken","h":"Schulterblätter zusammen und nach unten, Füße fest am Boden. Stange in 2 Sek. zur unteren Brust, kurz berühren, dann hochdrücken. Ellbogen etwa 45–60° vom Körper.","c":"Bleib 1–2 Wiederholungen vor dem Versagen. Bei schweren Sätzen mit Sicherung oder im Rack."},"dips":{"n":"Dips","h":"Arme gestreckt, Oberkörper leicht nach vorn. Kontrolliert runter, bis die Oberarme etwa waagerecht sind, dann hochdrücken. Zusatzgewicht erst, wenn 4×8 sauber gehen.","c":"Starker Druck für Brust und Trizeps. Zwickt die Schulter vorn, geh weniger tief."},"schraeg":{"n":"Schrägbankdrücken mit Kurzhanteln","h":"Bank auf ca. 30°, Hanteln über der oberen Brust. In 2 Sek. runter, bis die Ellbogen knapp unter Bankhöhe sind, dann hochdrücken.","c":"Baut die obere Brust und die vordere Schulter auf."},"schulter":{"n":"Schulterdrücken mit Kurzhanteln","h":"Sitzend mit Lehne, Hanteln auf Schulterhöhe. Nach oben drücken, bis die Arme fast gestreckt sind, kontrolliert zurück. Rippen unten lassen, kein Hohlkreuz.","c":"Schultermasse und Stabilität für Zweikämpfe."},"seitheben":{"n":"Seitheben","h":"Leichte Hanteln, Ellbogen leicht gebeugt. Arme seitlich bis Schulterhöhe heben, in 2 Sek. runter. Kein Schwung aus dem Rücken.","c":"Leicht und sauber schlägt schwer und schwungvoll."},"trizeps":{"n":"Trizepsdrücken am Kabel","h":"Ellbogen am Körper fixiert. Seil oder Stange nach unten drücken, bis die Arme gestreckt sind, in 2 Sek. zurück.","c":"Zusatzarbeit für Dips und Bankdrücken."},"klimm":{"n":"Klimmzüge","h":"Schulterbreiter Griff. Erst die Schulterblätter nach unten ziehen, dann hochziehen, bis das Kinn über der Stange ist. In 2–3 Sek. fast bis zur Streckung runter. Zusatzgewicht erst, wenn 4×8 sauber gehen.","c":"Basis für den Muscle-up. Zähle nur Wiederholungen ohne Schwung."},"cmup":{"n":"Explosive Klimmzüge","h":"Ziehe so schnell wie möglich, bis Brust oder Bauch an die Stange kommen. Wenige Wiederholungen mit voller Pause.","c":"Muscle-ups brauchen Schnellkraft, keine Ausdauer: 5×3 sauber ist besser als 3×10 langsam. Nie bis zur Erschöpfung."},"mutrans":{"n":"Muscle-up Übergang","h":"Mit dickem Band oder an tiefen Ringen: hochziehen bis zur Brust, dann die Ellbogen über die Stange kippen und in den Stütz drücken. Das langsame Absenken (3–4 Sek.) ist besonders wirksam.","c":"Zwickt Schulter oder Ellbogen, streich die Übung."},"rudern":{"n":"Rudern","h":"Am Kabel, mit Kurzhantel oder an der Maschine. Brust raus, Schulterblätter zusammenziehen, Ellbogen nah am Körper nach hinten, in 2 Sek. zurück. Der Rücken bleibt gerade.","c":"Der Gegenspieler zum Bankdrücken: hält die Schultern gesund."},"facepull":{"n":"Face Pulls","h":"Seil auf Gesichtshöhe zum Gesicht ziehen, Ellbogen hoch, am Ende die Hände auseinander. 1 Sek. halten.","c":"Schultergesundheit und mehr Stabilität bei Druck- und Zugübungen."},"bizeps":{"n":"Bizeps-Curls","h":"Ellbogen am Körper, Hantel hoch, oben kurz halten, in 2–3 Sek. runter. Kein Schwung.","c":"Unterstützt die Klimmzüge. Nur als Zusatz."},"legraise":{"n":"Leg Raises hängend","h":"An der Stange hängen, Becken leicht nach hinten kippen. Beine gestreckt oder gebeugt bis auf Hüfthöhe oder höher heben und ohne Schwung absenken.","c":"Rumpf und Hüftbeuger. Ein starker Rumpf hilft beim Schuss und im Zweikampf."},"plank":{"n":"Plank","h":"Unterarmstütz, Körper in einer Linie, Po und Bauch fest, Blick zum Boden. Atme ruhig weiter.","c":"Qualität schlägt Zeit. Zittert die Hüfte, beende den Satz."},"pallof":{"n":"Pallof Press","h":"Seitlich zum Kabel oder Band, Griff vor der Brust. Arme nach vorn drücken und 2 Sek. halten, ohne dich vom Zug drehen zu lassen. Dann zurück.","c":"Der Rumpf hält gegen Drehkräfte. Das hilft in Zweikämpfen und bei der Schussbewegung."},"medrot":{"n":"Med-Ball-Rotationswurf","h":"Seitlich zur Wand oder zum Partner, Ball an der Hüfte. Becken und Rumpf explosiv drehen und den Ball gegen die Wand werfen. Fangen und wiederholen. Frisch starten, jeder Wurf maximal schnell.","c":"Schnellkraft für Schuss und Drehung. Wenige explosive Wiederholungen. Nie müde werfen."},"medslam":{"n":"Med-Ball Überkopfwurf","h":"Ball über den Kopf heben und mit dem ganzen Körper auf den Boden oder nach vorn gegen die Wand schmettern. Hüfte und Rumpf arbeiten mit.","c":"Ganzkörper-Explosivität ohne Belastung für Knöchel und Oberschenkelrückseite."},"boxjump":{"n":"Box Jumps niedrig","h":"Box 30–40 cm. Kurz in die Knie, schnell hochspringen, mit beiden Füßen leise und weich oben landen und aufrecht stehen. Dann nach unten gehen, nicht springen.","c":"Es geht um Landequalität und Schnellkraft, nicht um Höhe. Nur bei Ampel Grün und schmerzfreiem Knöchel."},"pogo":{"n":"Pogo-Hops","h":"Fast gestreckte Beine, nur aus dem Sprunggelenk hüpfen. Die Fersen berühren kaum den Boden, schnell und leicht, Blick nach vorn.","c":"Trainiert die Federkraft von Achillessehne und Sprunggelenk. Zieht oder zwickt es im Knöchel, brich ab."},"sidehop":{"n":"Seitliche Hops","h":"Von einem Bein seitlich auf das andere springen, weich landen und die Landung 1 Sek. halten. Der Fuß landet unter der Hüfte.","c":"Stabilität bei Richtungswechseln. Erst nach bestandenen Knöchel-Tests."},"einbein":{"n":"Einbeinstand","h":"Auf einem Bein stehen, Knie leicht gebeugt, Becken gerade. Stufe 1: Boden. Stufe 2: Augen zu. Stufe 3: weiche Matte oder Kissen. Stufe 4: Ball weich zuwerfen lassen und zurückspielen.","c":"Schult das Sprunggelenk und ist nach dem Umknicken die wichtigste Vorbeugung. Nächste Stufe erst, wenn 30 Sek. ruhig gehen."},"eversion":{"n":"Knöchel-Band nach außen","h":"Sitzend, Band am äußeren Fußrand. Den Fuß langsam nach außen drehen und in 2 Sek. zurück. Das Bein bleibt ruhig.","c":"Stärkt die Muskeln an der Knöchel-Außenseite, die beim Umknicken bremsen."},"kniewand":{"n":"Knie zur Wand","h":"Fuß ca. 10 cm von der Wand, die Ferse bleibt am Boden. Das Knie nach vorn zur Wand schieben, in die Dehnung atmen und 2 Sek. halten.","c":"Misst und verbessert die Beweglichkeit im Sprunggelenk. Ziel: das Knie erreicht die Wand bei ca. 10 cm Abstand."},"w_upper":{"n":"Aufwärmen Oberkörper","h":"3 Min Rudergerät oder Rad locker. Schulter- und Armkreise je 10×. Band Pull-Aparts 2×15. Katze-Kuh 8×. Dann 2 leichte Aufwärmsätze der ersten Übung (ca. 50 % und 70 % vom Arbeitsgewicht).","c":"Warme Schultern bedeuten mehr Kraft und weniger Probleme."},"w_lower":{"n":"Aufwärmen Beine","h":"4 Min Rad locker. Beinpendel vor/zurück und seitlich je 10×. 90/90-Hüftwechsel 6×. Glute Bridge 10×. Knie zur Wand 8× pro Seite. Dann 2 Aufwärmsätze der ersten Übung.","c":"Hüfte und Knöchel müssen frei sein, bevor es schwer wird."},"w_sprint":{"n":"Aufwärmen Sprint","h":"3 Min locker traben. Beinpendel 10× pro Seite. Skippings, Anfersen und hohe Knie je 2×15 m. Seitgalopp und Karioka je 2×15 m. Pogo-Hops 2×10. Dann 3 Steigerungsläufe über 20 m mit 60 %, 75 % und 90 %.","c":"Ein Sprint ohne vollständiges Aufwärmen ist das größte Zerrungsrisiko. Nimm dir die Zeit."},"w_ball":{"n":"Aufwärmen mit Ball","h":"Ballkreise um Fuß und Körper, 2 Min lockeres Dribbling mit Richtungswechseln, 2 Min Jonglieren, 2 Min lockere Wandpässe. Dann Beinpendel und 3 kurze Steigerungsläufe.","c":"Der Ball gehört von der ersten Minute dazu: erst Gefühl, dann Tempo."},"w_light":{"n":"Aufwärmen leicht","h":"3 Min Rad oder zügig gehen. Beinpendel 10× pro Seite. Katze-Kuh 8×. Hüftkreise 8× pro Seite.","c":"Kurz und locker, nur um den Kreislauf zu starten."},"cool":{"n":"Abschluss und Mobility","h":"2 Min locker gehen. Dann je 30 Sek. leicht: Hüftbeuger-Dehnung, Oberschenkel vorn, Oberschenkelrückseite im Liegen mit Handtuch. Zum Schluss 6 tiefe Bauchatmungen.","c":"Nicht tief dehnen: leicht ziehen und normal atmen."},"f_wand":{"n":"Wandpass-Serien","h":"Zur Wand oder zum Rebounder in 5–8 m Abstand. Serie 1: ein Kontakt mit der Innenseite. Serie 2: Annahme mit dem Außenrist, dann Pass. Serie 3: Fußwechsel. Zähle die sauberen Pässe in 60 Sek. und schreib die Zahl auf.","c":"Passspiel ist deine Stärke: mach sie unter Zeitdruck zur Waffe. Ziel: nach zwei Wochen etwas mehr saubere Pässe als am ersten Tag."},"f_scanann":{"n":"Scan-Annahme mit Halbdrehung","h":"Pass von der Wand oder vom Partner. Bevor der Ball ankommt: Schulterblick links und rechts. Dann Annahme mit der Außenseite in den freien Raum (zwei Marker als 2 m breites Tor) und direkt weiterspielen.","c":"Sehen, bevor der Ball kommt. Sag laut, wo der freie Raum ist."},"f_dribble":{"n":"Dribbling-Slalom","h":"6 Marker im Abstand von 2 m. Wechsle zwischen Innen- und Außenseite, Sohle zurückziehen, Außenseiten-Schnitt. 30 Sek. Arbeit, 30 Sek. Pause. Der Ball bleibt nah am Fuß.","c":"Beweglichkeit und Ballführung gleichzeitig. Steigere das Tempo erst, wenn der Ball sauber bleibt."},"f_gates":{"n":"Pass-Tore","h":"Zwei Marker als Tor (1,5 m breit), 12–15 m entfernt. Flache Pässe durch das Tor, abwechselnd rechter und linker Fuß. Danach Diagonalbälle auf 20 m.","c":"Genauigkeit zählt: Treffer mitzählen und notieren."},"f_jong":{"n":"Jonglieren und Touches","h":"2×2 Min Jonglieren: nur rechts, nur links, im Wechsel. Rekord notieren. Danach 1 Min schnelle Sohlen-Touches am Ort.","c":"Berührungsgefühl und Koordination. Kurz halten, nicht endlos."},"f_diag":{"n":"Diagonalbälle und Steilpässe","h":"20–30 m lange flache und halbhohe Diagonalpässe in eine Zielzone (Markerquadrat 3×3 m). Danach Steilpässe in den Lauf des Partners oder auf ein Ziel hinter einem Marker.","c":"Lange Bälle öffnen das Spiel. Der Ball soll flach und griffig ankommen."},"f_schuss":{"n":"Schuss nach Annahme","h":"Ball von der Wand oder vom Partner, Annahme direkt in den Schuss. Erst das Ziel wählen (Ecke), dann schießen. Aus 14–20 m mit 1–2 Kontakten. Treffer notieren.","c":"Du brauchst keinen Hammer, du brauchst Platzierung. Schieße mindestens 2 Serien mit dem schwächeren Fuß."},"f_late":{"n":"Nachrücken in den Strafraum","h":"Spiele einen Pass und lauf dem Ball hinterher in den Strafraum (Marker als Linie). Nimm die Hereingabe oder Ablage direkt.","c":"Wer spät in den Strafraum kommt, ist schwer zu decken. Timing und Abschluss übst du hier zusammen."},"f_sprint":{"n":"Antritt-Sprints","h":"Start aus Schrittstellung. Die ersten 3 Schritte flach und kraftvoll, dann aufrichten. Danach in Ruhe zurückgehen, plus ca. 60–90 Sek. Pause pro 10 m Sprintstrecke.","c":"Schnelligkeit lernt man nur frisch: lieber wenige gute als viele müde Sprints. Läufst du merklich langsamer, beende den Block. Nie 100 %, sondern 90–95 %."},"f_agil":{"n":"Richtungswechsel 5-10-5","h":"Drei Marker in einer Linie, je 5 m Abstand. Start in der Mitte, 5 m zur einen Seite sprinten und berühren, 10 m zur anderen Seite und berühren, zurück zur Mitte. Beim Abbremsen den Schwerpunkt tief halten.","c":"Beweglichkeit und Bremskraft. Beim Abbremsen passieren Zerrungen, also kontrolliert bleiben."},"f_react":{"n":"Reaktionsstart","h":"Der Partner ruft eine Zahl oder lässt einen Ball fallen, du startest sofort über 10 m. Allein: Ball hochwerfen und erst beim Aufprall starten.","c":"Spielschnelligkeit besteht aus Wahrnehmung und Start, nicht nur aus Beinkraft."},"f_ballsprint":{"n":"Sprint mit Ball","h":"Ball 3–4 m vorlegen und mit großen Kontakten vor dir hertreiben, nach 15–20 m abstoppen. Ca. 85–90 % Tempo.","c":"Tempo mit Ball, so wie du es im Spiel brauchst."},"f_video":{"n":"Video-Szenen","h":"Wähle 3 Szenen aus einem Spiel oder Training. Ein Handyvideo reicht. Pro Szene ein Satz: Wo war der freie Raum? Was habe ich gesehen? Was wäre die beste Option gewesen?","c":"Aus Szenen wird ein Muster. Nach ein paar Wochen weißt du, wann du den Ball nicht forderst."},"f_scanwand":{"n":"Scan-Wand mit Farben","h":"Stelle hinter dir 3 verschiedenfarbige Marker oder Trikots auf. Ein Partner ruft nach dem Pass eine Farbe, du nennst sie laut, bevor du den Ball annimmst. Allein: Zettel an der Wand, Blick vor der Annahme.","c":"Trainiert den Blick vor der Annahme unter Druck. Ziel: bei jedem Ball scannen."},"f_reset":{"n":"Reset nach Fehlern","h":"Nach jedem Fehler: 1 tiefer Atemzug, Kopf hoch, laut denken „nächste Aktion“. Dann sofort den Ball fordern.","c":"Das ist dein Konstanz-Hebel: Ein Fehler darf nie zum Verstecken führen."},"f_spielform":{"n":"Kleine Spielformen","h":"3 gegen 3 oder 4 gegen 4 auf kleinem Feld (ca. 25×20 m) oder Futsal. 4–5 Durchgänge à 5–6 Min, dazwischen 2 Min Pause. Erst Spielintelligenz, dann Zweikämpfe. Fordere in jeder Phase den Ball.","c":"Tempo, Entscheidung und Mut gleichzeitig. Zweikämpfe nur bei Ampel Grün."},"f_intervall":{"n":"Ball-Intervalle allein","h":"4 Min Dribbling-Parcours oder Pendellauf mit Ball bei ca. 85–90 % Puls (du kannst nur noch kurze Sätze sprechen), dann 3 Min locker traben. 4 Durchgänge.","c":"Ausdauer für das ganze Spiel. Nur mit frischen Beinen und ohne Schmerzen."},"r_swim":{"n":"Schwimmen locker","h":"5 Min einschwimmen. Dann 15–20 Min locker durchschwimmen (Kraul oder Rücken, ruhig atmen). Zum Schluss 5 Min Aqua-Jogging oder die Beine ausschütteln. Keine Zeiten.","c":"Entlastet die Gelenke und fördert die Erholung. Brust-Beinschlag nur locker, er kann die Leiste reizen."},"r_flow":{"n":"Flow und Balance","h":"Katze-Kuh 8×. 90/90-Hüftwechsel 8×. Thread the Needle 6× pro Seite. Hüftbeuger-Dehnung 30 Sek. pro Seite. Knie zur Wand 8× pro Seite. Einbeinstand 2×30 Sek. pro Seite. Zum Schluss 6 tiefe Bauchatmungen.","c":"Locker, ohne Schmerz und ohne Kraftaufwand."},"r_walk":{"n":"Spaziergang","h":"20–30 Min locker gehen, am besten draußen und ohne Handy.","c":"Durchblutung und Kopf freibekommen."},"t_lauf":{"n":"12-Minuten-Lauf","h":"12 Minuten durchlaufen und zählen, wie weit du kommst, zum Beispiel in Bahnen oder mit einer Karten-App. Gleichmäßig laufen und nicht am Ende sprinten.","c":"Nur machen, wenn du ausgeruht und gesund bist."},"r_hip":{"n":"90/90-Hüfte","h":"Setz dich auf den Boden, beide Knie im rechten Winkel: ein Bein vorn, eines seitlich. Oberkörper aufrecht, dann zum vorderen Schienbein lehnen und 20 Sek. halten. Seite wechseln.","c":"Spürbar, aber nie schmerzhaft. Atme ruhig aus."},"r_hflex":{"n":"Hüftbeuger-Dehnung","h":"Ein Knie auf eine weiche Unterlage, der andere Fuß steht vorn. Becken leicht nach vorn schieben, Bauch fest, 30 Sek. halten.","c":"Oberkörper aufrecht, nicht ins Hohlkreuz fallen."},"r_ham":{"n":"Oberschenkelrückseite lösen","h":"Auf den Rücken legen, ein Bein nach oben, mit den Händen oder einem Handtuch sanft heranziehen. 30 Sek. halten, dann Seite wechseln.","c":"Das Knie darf leicht gebeugt sein. Nur bis zu einem angenehmen Zug."},"r_calf":{"n":"Waden dehnen","h":"Hände an die Wand, ein Bein hinten, die Ferse bleibt am Boden. 30 Sek. mit gestrecktem, dann 30 Sek. mit leicht gebeugtem hinteren Knie.","c":"Ferse unten lassen und nicht wippen."},"r_cat":{"n":"Katze-Kuh und Kind","h":"Im Vierfüßlerstand den Rücken 8× abwechselnd rund und hohl machen, langsam mit der Atmung. Dann das Gesäß zu den Fersen setzen, Arme lang, 30 Sek. atmen.","c":"Bewege dich in deinem Tempo, ohne Ruck."},"r_thor":{"n":"Rücken drehen","h":"Seitlich liegen, Knie angewinkelt, Arme vor dem Körper. Den oberen Arm weit nach hinten öffnen, der Blick folgt der Hand. Kurz halten, zurück.","c":"Die Knie bleiben zusammen. Die Drehung kommt aus dem Rücken."},"r_chest":{"n":"Brust und Schulter öffnen","h":"Unterarm an einen Türrahmen legen, Ellbogen auf Schulterhöhe. Einen kleinen Schritt nach vorn, bis die Brust sanft dehnt. 30 Sek. halten.","c":"Schultern bleiben unten. Kein Ziehen im Nacken."},"r_neck":{"n":"Nacken lösen","h":"Kinn leicht zur Brust und 20 Sek. halten. Dann das Ohr langsam zur Schulter, 20 Sek. pro Seite. Schultern 8× nach hinten kreisen.","c":"Sanft, ohne mit der Hand zu drücken."},"r_breath":{"n":"4-6-Atmung","h":"Bequem liegen, eine Hand auf dem Bauch. 4 Sek. durch die Nase einatmen, 6 Sek. langsam durch den Mund ausatmen.","c":"Der Bauch hebt sich, die Schultern bleiben ruhig."},"r_scan":{"n":"Körper-Scan","h":"Augen zu. Nacheinander Füße, Waden, Oberschenkel, Rücken, Schultern und Gesicht bewusst loslassen, pro Bereich etwa 10 Sek.","c":"Wo du Spannung spürst, atme dorthin aus."},"r_bike":{"n":"Locker Rad fahren","h":"Rad oder Ergometer, so locker, dass du dich dabei unterhalten kannst. Niedriger Widerstand, gleichmäßig treten.","c":"Brennen die Beine, bist du zu schnell."},"r_roll":{"n":"Faszienrolle oder Ball","h":"Rolle oder Tennisball langsam unter Waden, Oberschenkelvorderseite, Gesäß und oberem Rücken bewegen. Pro Bereich 45–60 Sek. Auf einer empfindlichen Stelle 10 Sek. ruhig bleiben.","c":"Nie direkt auf Gelenke, Knochen oder eine frische Zerrung. Druck höchstens 4 von 10."},"r_ankle":{"n":"Sprunggelenk-Alphabet","h":"Sitzend ein Bein anheben und mit dem Fuß große Buchstaben von A bis Z in die Luft schreiben. Danach im Stand 10 langsame Wadenheber und 30 Sek. Einbeinstand pro Seite.","c":"Schmerzfrei und kontrolliert. Bei Stechen vorn am Knöchel aufhören."},"r_morning":{"n":"Morgen-Flow","h":"Je 30 Sek.: Arme kreisen, Hüfte kreisen, tiefe Hocke halten, Rumpf im Stand drehen, Beine locker vor und zurück pendeln, auf die Zehen strecken.","c":"Wach werden, nicht trainieren."},"f_touch":{"n":"Ballgefühl in fünf Varianten","h":"Je 30 Sek. auf engem Raum: Sohle links-rechts, Innenseite hin und her, Außenseite, Ball mit der Sohle vorwärts rollen, Ball mit der Sohle heranziehen.","c":"Kopf oben. Schau zwischendurch in den Raum, nicht auf den Ball."},"f_wall_l":{"n":"Wandpass mit dem schwächeren Fuß","h":"3 m vor einer Wand. Spiele flach mit dem schwächeren Fuß, nimm mit ihm an und passe direkt wieder. Danach dieselbe Serie mit dem starken Fuß zum Vergleich.","c":"Zähle die sauberen Pässe pro Serie und versuche, die Zahl zu steigern."},"f_study":{"n":"Video lesen","h":"Schau 10 Min. ein Spiel und achte nur auf einen Spieler auf deiner Position: Wo steht er, bevor er den Ball bekommt? Wohin dreht er den Körper? Notiere 3 Dinge.","c":"Spul zurück und schau die Szene noch einmal, nur auf seine Bewegung ohne Ball."},"f_visual":{"n":"Spiel im Kopf","h":"Augen zu, 2 Min. ruhig atmen. Dann spielst du im Kopf drei Szenen durch: Annahme unter Druck, ein mutiger Pass nach vorn, sofortiges Gegenpressing nach Ballverlust.","c":"Stell dir Räume und Gegner genau vor und sieh, wie du dich drehst."},"f_goals3":{"n":"Drei Ziele festlegen","h":"Schreibe drei Dinge auf, auf die du achtest. Zum Beispiel: Schulterblick vor der Annahme, mutig nach vorn spielen, nach Ballverlust sofort reagieren. Nicht mehr als drei.","c":"Wähle Ziele, die du selbst beeinflussen kannst."},"f_fin":{"n":"Abschluss mit Ruhe","h":"Ball an der Strafraumkante. Acht flache Schüsse in die untere Ecke, nur mit der Innenseite. Danach acht mit dem anderen Fuß. Treffer zählen.","c":"Ruhig anlaufen, Standbein neben den Ball, Blick auf die Ecke."},"f_pairs":{"n":"Pass und Lauf zu zweit","h":"Zwei Spieler, drei Marker im Dreieck, 10 m Abstand. Pass zum Partner und sofort in den freien Raum laufen. Den Rückpass annehmen und neu beginnen.","c":"Erst passen, dann laufen. Zeig mit der Hand, wohin du willst."},"g_askip":{"n":"A-Skip und Anfersen","h":"20 m A-Skip: Knie hoch, Fuß unter dem Körper aufsetzen, Arme im Rhythmus. Zurück locker traben. Danach 20 m Anfersen.","c":"Auf dem Fußballen landen, Körper groß und aufrecht."},"g_wall":{"n":"Wand-Antritt","h":"Hände an die Wand, Körper schräg in einer Linie. Knie abwechselnd schnell nach oben ziehen und kräftig zurück zum Boden.","c":"Zehen angezogen, Körper bleibt gerade."},"g_start":{"n":"Starts über 10 Meter","h":"Antreten aus dem Stand, aus der Hocke oder aus dem Liegestütz. Jeder Start über 10 m mit vollem Tempo, danach eine volle Minute Pause.","c":"Erste Schritte kräftig und flach, Oberkörper nach vorn."},"g_bridge":{"n":"Einbein-Brücke","h":"Rückenlage, ein Fuß aufgestellt, das andere Bein gestreckt. Becken hoch, oben 2 Sek. halten, langsam ab.","c":"Becken bleibt gerade, die Kraft kommt aus dem Gesäß."},"g_deadbug":{"n":"Dead Bug","h":"Rückenlage, Arme zur Decke, Knie im rechten Winkel über der Hüfte. Gegenüberliegenden Arm und Bein langsam strecken, der Rücken bleibt am Boden.","c":"Der untere Rücken bleibt fest am Boden."},"g_bird":{"n":"Bird-Dog","h":"Vierfüßlerstand. Gegenüberliegenden Arm und Bein waagerecht strecken, 2 Sek. halten, zurück.","c":"Becken ruhig, als stünde ein Glas Wasser auf deinem Rücken."},"g_side":{"n":"Seitstütz","h":"Auf den Unterarm stützen, Körper in einer Linie von Kopf bis Fuß halten.","c":"Becken hoch halten und nicht einsinken."},"g_push":{"n":"Liegestütz","h":"Hände etwas breiter als die Schultern, Körper gerade. Brust zum Boden, kräftig hoch. Mach nur so viele, wie sauber gehen, und lass 2 Wiederholungen übrig.","c":"Bauch fest, Ellbogen etwa 45 Grad zum Körper."},"g_split":{"n":"Ausfallschritt rückwärts","h":"Kleiner Schritt nach hinten, das hintere Knie geht fast bis zum Boden. Mit dem vorderen Fuß wieder hochdrücken.","c":"Oberkörper aufrecht, das vordere Knie bleibt über dem Fuß."},"kh_bank":{"n":"Bankdrücken mit Kurzhanteln","h":"Flach auf der Bank, Hanteln über der Brust. In 2–3 Sek. absenken, bis die Oberarme knapp unter der Bank sind, dann kräftig hochdrücken. Oben die Hanteln fast zusammenführen.","c":"Schulterblätter bleiben zusammen und fest auf der Bank. Ellbogen etwa 45° vom Körper."},"butterfly":{"n":"Butterfly","h":"An der Maschine oder am Kabel. Griffe auf Brusthöhe, Ellbogen leicht gebeugt. Arme vor der Brust zusammenführen, 2 Sek. fest drücken, in 3 Sek. langsam öffnen.","c":"Nur so weit öffnen, wie es vorn in der Schulter nicht zieht. Kein Schwung."},"latzug":{"n":"Latzug","h":"Griff etwas breiter als die Schultern, Brust raus. Stange in 1 Sek. zur oberen Brust ziehen, kurz halten, in 3 Sek. zurück bis die Arme fast gestreckt sind.","c":"Erst die Schulterblätter nach unten ziehen, dann die Arme. Der Oberkörper schwingt nicht mit."},"rud_kh":{"n":"Einarmiges Rudern","h":"Ein Knie und eine Hand auf der Bank, Rücken waagerecht. Hantel zur Hüfte ziehen, oben 1 Sek. halten, langsam runter. Erst alle Wiederholungen mit einem Arm.","c":"Ziehe den Ellbogen nach hinten und nicht die Schulter zum Ohr. Der Rücken dreht sich nicht mit."},"hammer":{"n":"Hammer-Curls","h":"Kurzhanteln seitlich, Daumen zeigen nach vorn. Hanteln zur Schulter heben, oben kurz halten, in 3 Sek. runter.","c":"Ellbogen bleiben am Körper. Trainiert Bizeps und Unterarm."},"tri_ueber":{"n":"Trizeps über Kopf","h":"Hantel oder Seil mit beiden Händen über dem Kopf, Ellbogen zeigen nach vorn. Hinter den Kopf absenken und wieder strecken.","c":"Bauch fest, kein Hohlkreuz. Die Oberarme bewegen sich kaum."},"pu_dia":{"n":"Enge Liegestütze","h":"Hände eng unter der Brust, Körper in einer Linie. Ellbogen eng am Körper nach hinten beugen, Brust zu den Händen, kräftig hoch.","c":"Trifft den Trizeps. Zu schwer? Knie auf den Boden."},"pu_dec":{"n":"Liegestütze mit erhöhten Füßen","h":"Füße auf Bank oder Stuhl, Hände am Boden etwas breiter als die Schultern. Brust zum Boden, kräftig hoch.","c":"Bauch und Po fest, die Hüfte hängt nicht durch."},"pu_pike":{"n":"Pike-Liegestütze","h":"Hüfte hoch wie ein umgedrehtes V, Hände schulterbreit. Kopf schräg nach vorn zum Boden senken und wieder hochdrücken.","c":"Der Druck geht in die Schultern. Je höher die Hüfte, desto schwerer."},"ruck_row":{"n":"Rucksack-Rudern","h":"Rucksack mit Büchern oder Flaschen füllen. Oberkörper mit geradem Rücken nach vorn neigen, Rucksack zur Hüfte ziehen, oben 1 Sek. halten, langsam runter.","c":"Der Rücken bleibt gerade, die Knie sind leicht gebeugt."},"k_lsit":{"n":"L-Sitz","h":"An Griffen, Parallettes oder zwei stabilen Stühlen in den Stütz. Knie anziehen und halten. Kannst du 15 Sek., streck die Beine nach vorn.","c":"Schultern weg von den Ohren, Arme gestreckt."},"farmer":{"n":"Farmer’s Walk","h":"Zwei schwere Hanteln oder Taschen nehmen und mit kleinen, schnellen Schritten gehen. Brust raus, Bauch fest, Blick nach vorn.","c":"So schwer, dass der Griff am Ende brennt, der Gang aber sauber bleibt."},"koffer":{"n":"Koffertragen einseitig","h":"Nur eine schwere Hantel in einer Hand tragen und aufrecht gehen, ohne dich zur Seite ziehen zu lassen. Dann die Seite wechseln.","c":"Genau das brauchst du im Zweikampf: Jemand drückt, du bleibst gerade."},"med_brust":{"n":"Med-Ball-Brustpass","h":"Schulterbreit vor einer Wand stehen. Ball an der Brust, explosiv nach vorn stoßen, fangen und neu starten.","c":"Jeder Wurf maximal schnell. Lässt das Tempo nach, ist der Satz zu Ende."},"sh_iso":{"n":"Schulterdruck gegen die Wand","h":"Seitlich zur Wand, Schulter und Oberarm anlegen, Füße in Schrittstellung. Mit voller Kraft gegen die Wand drücken und ruhig weiteratmen.","c":"Tiefer Schwerpunkt, Spannung vom Fuß bis zur Schulter. Wie beim Ballabschirmen."},"nacken":{"n":"Nacken halten","h":"Hand an die Stirn und dagegendrücken, der Kopf bewegt sich nicht. Danach Hinterkopf, links und rechts.","c":"Langsam Druck aufbauen und nie ruckartig. Ein kräftiger Nacken hilft bei Kopfbällen."},"wade_solo":{"n":"Wadenheben mit gebeugtem Knie","h":"Vor einer Wand auf einem Bein stehen, Knie leicht gebeugt und so halten. Ferse hoch, oben 1 Sek. halten, in 3 Sek. runter.","c":"Trifft den tiefen Wadenmuskel, der bei jedem Antritt arbeitet."},"add_squeeze":{"n":"Adduktoren-Druck","h":"Rückenlage, Knie gebeugt, Ball oder Kissen zwischen die Knie. Mit etwa 80 % Kraft zusammendrücken und halten.","c":"Zieht es in der Leiste, nimm weniger Druck."},"tib":{"n":"Fußspitzen heben","h":"Mit dem Rücken an die Wand, Füße einen Schritt davor. Fußspitzen so hoch wie möglich ziehen, 1 Sek. halten, langsam runter.","c":"Kräftigt das Schienbein und schützt beim Abbremsen."},"ham_slide":{"n":"Hamstring-Slides","h":"Rückenlage, Fersen auf ein Handtuch oder Socken auf glattem Boden, Becken hoch. Fersen langsam wegschieben, bis die Beine fast gestreckt sind, dann zurückziehen.","c":"Das Becken bleibt oben. Zieht es hinten im Oberschenkel, brich ab."},"r_wgs":{"n":"Ausfallschritt mit Drehung","h":"Großer Ausfallschritt, beide Hände neben den vorderen Fuß. Einen Arm zur Decke drehen, der Blick folgt. Kurz halten, zurück, dann die Seite wechseln.","c":"Öffnet Hüfte, Leiste und Brustwirbelsäule in einer Bewegung."},"r_couch":{"n":"Hüftbeuger an der Wand","h":"Ein Knie dicht an die Wand, der Unterschenkel zeigt an der Wand nach oben. Das andere Bein steht vorn. Po anspannen, Oberkörper aufrichten und halten.","c":"Nur so weit, wie es sanft zieht. Lockere Hüftbeuger bringen einen längeren Schritt."},"r_coss":{"n":"Cossack-Kniebeuge","h":"Breiter Stand. Auf ein Bein absenken, das andere bleibt gestreckt, Fußspitze hoch. Langsam die Seite wechseln.","c":"So tief, wie die Ferse am Boden bleibt. Halte dich am Anfang irgendwo fest."},"r_addr":{"n":"Adduktoren-Rocker","h":"Vierfüßlerstand, ein Bein gestreckt zur Seite. Das Gesäß langsam nach hinten schieben und wieder vor.","c":"Rücken gerade. Du spürst es innen am Oberschenkel."},"r_squat":{"n":"Tiefe Hocke halten","h":"Schulterbreit in die tiefe Hocke, Fersen am Boden. Mit den Ellbogen die Knie sanft nach außen drücken und ruhig atmen.","c":"Kommen die Fersen hoch, leg ein Buch darunter."},"f_half":{"n":"Annahme und Aufdrehen","h":"Pass gegen die Wand. Kurz vor dem Ball Schulterblick, dann mit dem hinteren Fuß annehmen und in einer Bewegung nach vorn aufdrehen. Danach 3 m andribbeln.","c":"Der erste Kontakt geht in den Raum und nicht unter den Körper. Abwechselnd links und rechts herum."},"f_aussen":{"n":"Annahme weg vom Gegner","h":"Stell eine Tasche oder Stange als Gegner neben dich. Pass gegen die Wand, dann mit der Außenseite weg vom Gegner annehmen und den Körper dazwischenstellen.","c":"Erst Körper, dann Ball. Arm raus, tiefer Schwerpunkt."},"f_hoch":{"n":"Hohe Bälle verarbeiten","h":"Ball hoch gegen die Wand oder selbst hochwerfen. Mit Brust, Oberschenkel oder Spann annehmen und mit dem zweiten Kontakt flach passen.","c":"Beim Kontakt nachgeben, als würdest du ein Ei fangen."},"f_croq":{"n":"La Croqueta","h":"Auf ein Hütchen zudribbeln. Den Ball mit der Innenseite schnell vom einen zum anderen Fuß legen und mit dem zweiten Kontakt am Gegner vorbei.","c":"Zwei schnelle Kontakte, dann beschleunigen. Beide Seiten üben."},"f_kasten":{"n":"Enger Kasten","h":"Vier Marker als 3 × 3 m großes Feld. Dribbel mit so vielen Kontakten und Drehungen wie möglich und berühre keinen Marker. Kopf hoch.","c":"Zähle Fehler: Ball im Aus oder Marker berührt. Ziel sind höchstens zwei pro Runde."},"f_sohle":{"n":"Sohlendrehung","h":"Andribbeln, Fuß auf den Ball, den Körper darüber drehen und den Ball mit der Sohle des anderen Fußes mitnehmen. Mit Tempo raus.","c":"Der Körper steht immer zwischen Ball und Gegner."},"f_fire":{"n":"Passfeuer","h":"4–5 m vor der Wand. Eine Minute lang so schnell und sauber passen wie möglich, abwechselnd rechts und links, mit einem Kontakt. Zähle die sauberen Pässe.","c":"Immer auf dem Vorfuß, immer in Bewegung. Ziel: jede Runde gleich viele oder mehr."},"f_second":{"n":"Schuss aus der zweiten Reihe","h":"Ball 18–22 m vor dem Tor kurz vorlegen und mit dem Spann flach oder halbhoch aufs Tor. Standbein neben den Ball, Oberkörper über den Ball.","c":"Platzierung vor Härte. Zwickt es in Leiste oder Oberschenkel, hör mit den Schüssen auf."},"f_volley":{"n":"Halbvolley","h":"Ball selbst fallen lassen oder hochwerfen und direkt nach dem Aufspringen mit dem Spann treffen. Flach in die Ecke.","c":"Fußgelenk fest, Blick bis zum Kontakt auf dem Ball."},"f_carry":{"n":"Aufdrehen und andribbeln","h":"Ball annehmen, aufdrehen und mit großen Kontakten 12–15 m in den Raum treiben. Kopf hoch, am Ende ein Pass auf ein Ziel. Etwa 80 % Tempo.","c":"Linie überspielen, Raum mitnehmen, dann entscheiden."},"f_rekw":{"n":"Rekord: Wandpässe in 60 Sek.","h":"3 m vor der Wand, 60 Sek. mit einem Kontakt, abwechselnd rechts und links. Nur saubere Pässe zählen.","c":"Schreib die beste Zahl auf. Beim nächsten Mal schlägst du sie."},"f_rekj":{"n":"Rekord: Jonglieren mit dem schwachen Fuß","h":"Nur mit dem schwächeren Fuß jonglieren. Drei Versuche, der beste zählt.","c":"Fußspitze leicht hoch, Ball nur bis Kniehöhe."},"f_rekz":{"n":"Rekord: 10 Zielpässe","h":"Ein 1 m breites Tor aus zwei Markern in 15 m Entfernung. 10 flache Pässe, 5 mit rechts und 5 mit links. Treffer zählen.","c":"Nimm dir für jeden Pass Zeit, aber schau vor dem Pass einmal hoch."},"f_rekd":{"n":"Rekord: Slalom auf Zeit","h":"6 Marker im Abstand von 1,5 m. Hin und zurück mit Ball, so schnell es sauber geht. Zeit stoppen. Berührter Marker: 1 Sek. dazu.","c":"Drei Versuche mit voller Pause. Die beste Zeit zählt."},"f_zimmer":{"n":"Ball im Zimmer","h":"Weicher Ball oder Socken, kleiner Platz. Sohle links-rechts, Ball mit der Sohle heranziehen und mit der Innenseite weg, V-Zug, kleine Drehungen.","c":"Leise und sauber. Ideal, wenn draußen alles gefroren ist."},"f_idol":{"n":"Vorbild lesen","h":"Such dir einen Profi auf deiner Position und schau 10 Minuten nur ihn an, auch ohne Ball. Schreib drei Dinge auf, die er anders macht als du.","c":"Kein Highlight-Video, sondern lange Szenen am Stück. Dort siehst du seine Laufwege."},"f_zaehl":{"n":"Schulterblicke zählen","h":"Zähle 5 Minuten lang, wie oft dein Vorbild vor der Ballannahme über die Schulter schaut. Schreib die Zahl auf.","c":"Diese Zahl nimmst du als Ziel mit in deine nächste Balleinheit."},"f_mut":{"n":"Mut-Satz","h":"Schreib einen Satz auf, der mit „Nach einem Fehler …“ beginnt und eine Handlung enthält. Zum Beispiel: „Nach einem Fehler fordere ich sofort den nächsten Ball.“ Lies ihn dreimal laut.","c":"Wer sich nach einem Fehler versteckt, ist nicht schlecht. Ihm fehlt nur ein Plan für den Moment danach. Das hier ist der Plan."},"beinstrecker":{"n":"Beinstrecker","h":"Setz dich so an die Maschine, dass das Knie genau auf Höhe der Drehachse ist. Das Polster liegt über dem Fußgelenk. Beine in 1 Sek. strecken, oben kurz anspannen, in 3 Sek. langsam runter.","c":"Kräftigt die Oberschenkelvorderseite. Nimm lieber weniger Gewicht. Zieht es vorn am Knie, lass die Übung weg."},"r_band":{"n":"Gehen auf dem Laufband","h":"Zügig gehen, etwa 5 bis 6 km/h und ohne Steigung. Schultern locker, Arme schwingen mit. Nicht joggen.","c":"Du sollst dich dabei unterhalten können. Ein Rad oder der Crosstrainer geht genauso."},"f_bilanz":{"n":"Wochen-Bilanz","h":"Drei Fragen, je ein Satz: Was ist besser als letzte Woche? Wo war ich zu bequem? Was ist mein wichtigstes Ziel für die nächste Woche?","c":"Ehrlich zu dir selbst sein. Zahlen aus der App helfen dir dabei."},"v_lauf":{"n":"Lockerer Lauf","h":"Gleichmäßig und entspannt laufen, so dass du dich dabei noch unterhalten könntest.","c":"Locker heißt locker: Wirst du schneller, nimm das Tempo raus. Der Lauf soll dich erholen und nicht ermüden."},"r_mobil":{"n":"Beweglichkeit und Mobilität","h":"Die großen Gelenke und Muskeln locker durchbewegen, zum Beispiel Hüftbeuger, Oberschenkelrückseite, Waden, 90/90-Hüfte und Katze-Kuh. Je Übung etwa 30–45 Sek., ohne Schmerz.","c":"Zieh nichts in den Schmerz. Kennst du eine eigene Routine, nimm die."},"v_int_a":{"n":"Intervall 4 × 3 Min","h":"4 Läufe zu je 3 Minuten im zügigen Tempo, dazwischen 2 Minuten locker traben. Bleib gleichmäßig: Der letzte Lauf soll so schnell sein wie der erste.","c":"Zügig, nicht sprinten. Bei Schmerz oder deutlichem Tempoverlust brichst du ab."},"v_int_b":{"n":"Intervall 15/15 Sek.","h":"Im Wechsel 15 Sekunden zügig und 15 Sekunden locker laufen. Das sind 6 Wechsel pro Serie und 2 Serien, dazwischen 3 Minuten Pause.","c":"Zügig, nicht sprinten. Bei Schmerz oder deutlichem Tempoverlust brichst du ab."},"v_int_c":{"n":"Intervall 20/20 Sek.","h":"Im Wechsel 20 Sekunden zügig und 20 Sekunden locker laufen. Das sind 5 Wechsel pro Serie und 2 Serien, dazwischen 3 Minuten Pause.","c":"Zügig, nicht sprinten. Bei Schmerz oder deutlichem Tempoverlust brichst du ab."},"v_abc":{"n":"Sprint-ABC","h":"Kurze Lauf-Übungen zum Aktivieren: Fußgelenkarbeit (kleine, schnelle Schritte über den Fußballen), Skippings (leichter, frequenter Kniehub), Kniehebelauf, Anfersen und Laufen mit gestreckten Beinen. Dazwischen locker zurückgehen oder traben.","c":"Aufrecht laufen, auf dem Fußballen landen, locker aus den Armen. Sauber ist wichtiger als schnell."},"v_steig":{"n":"Steigerungslauf","h":"Über 30 bis 40 m gleichmäßig schneller werden, ohne zu verkrampfen. Danach langsam zurückgehen.","c":"Die Steigerungsläufe bereiten Muskeln und Sehnen auf die Sprints vor. Lieber sauber als verbissen."},"v_sprint15":{"n":"Maximale Sprints 15 m","h":"Aus dem Stand oder aus einem Schritt heraus 15 m mit vollem Tempo sprinten. Danach langsam zurückgehen und erst wieder starten, wenn du dich voll erholt fühlst.","c":"Maximalsprints nur mit voller Konzentration, auf sicherem Untergrund und ausgeruht. Lässt das Tempo nach, ist Schluss."},"v_tempowechsel":{"n":"Tempo-Wechselsprint","h":"Ein Lauf über 50 m mit Tempowechsel. Variante 1: 20 m schnell, 10 m locker rollen, 20 m schnell. Variante 2: 15 m locker, 20 m voll, 15 m auslaufen. Danach langsam zurückgehen.","c":"Schnell heißt locker schnell und nicht verkrampft. Lässt das Tempo nach, ist Schluss."},"v_st_bauch":{"n":"Sprint aus der Bauchlage","h":"Flach auf den Bauch legen, Hände neben der Brust. Auf Kommando aufdrücken, aufspringen und 10 m mit vollem Tempo sprinten.","c":"Erste Schritte flach und kraftvoll, Blick nach vorn."},"v_st_stuetz":{"n":"Sprint aus dem Liegestütz","h":"Arme gestreckt im Liegestütz. Auf Kommando die Beine anziehen, aufrichten und 10 m mit vollem Tempo sprinten.","c":"Schnell aufrichten und nicht lange am Boden bleiben."},"v_st_ruecken":{"n":"Sprint aus der Rückenlage","h":"Flach auf den Rücken legen. Auf Kommando aufrichten, umdrehen und 10 m mit vollem Tempo sprinten.","c":"Schwung aus Bauch und Hüfte holen, die ersten Schritte klein und schnell."},"v_st_knie":{"n":"Sprint aus dem Kniestand","h":"Beide Knie auf dem Boden, Oberkörper aufrecht. Mit einem Fuß vorn aufstehen und 10 m mit vollem Tempo sprinten.","c":"Beim Aufstehen den Oberkörper nach vorn neigen und nicht zurücklehnen."},"v_st_hocke":{"n":"Sprint aus der Hocke","h":"Tiefe Hocke, Hände leicht vor dem Körper. Kräftig nach vorn abdrücken und 10 m mit vollem Tempo sprinten.","c":"Die ersten drei Schritte flach, dann aufrichten."},"v_st_streck":{"n":"Hockstrecksprung und Sprint","h":"Aus der tiefen Hocke kräftig senkrecht hochspringen, weich landen und ohne Pause 10 m mit vollem Tempo sprinten.","c":"Weich über den Fußballen landen und die Knie nicht nach innen fallen lassen."},"v_st_dreh":{"n":"Sprint nach einer Drehung","h":"Im Stand eine Drehung um die eigene Achse, dann sofort 10 m mit vollem Tempo sprinten.","c":"Der Blick zeigt schon in Laufrichtung, bevor die Drehung zu Ende ist."},"v_richtung":{"n":"Sprint mit Richtungswechsel","h":"10 m sprinten, abbremsen, drehen und 10 m zurücksprinten. Abwechselnd über das linke und das rechte Bein drehen.","c":"Beim Abbremsen den Schwerpunkt tief halten und kontrolliert drehen. Hier passieren Zerrungen, also bleib sauber."},"v_berg":{"n":"Bergsprints","h":"Kurze Sprints bergauf auf einer Steigung. Danach locker zurückgehen und voll erholen.","c":"Kräftig abdrücken, Oberkörper leicht nach vorn. Rutschiger Boden ist kein Platz für Maximalsprints."},"w_einlauf":{"n":"Lockeres Einlaufen","h":"Locker und gleichmäßig traben, ohne dich schon auszupowern. Der Körper soll warm werden und der Puls steigen.","c":"Hier holst du dir die Grundlage für die Sprints."},"w_dyn":{"n":"Dynamische Dehnung","h":"Bewegt dehnen, ohne lange zu halten: Beinpendel vor, zurück und seitlich, Ausfallschritte mit Drehung, Hüftkreise und Armkreisen. Jede Bewegung 8–10 Mal, groß und locker.","c":"Dynamisch heißt in Bewegung bleiben. Das lange Halten kommt erst nach dem Training."},"w_aus":{"n":"Locker auslaufen","h":"Langsam traben oder zügig gehen, bis sich der Puls beruhigt hat.","c":"Nach harten Sprints nicht sofort hinsetzen."},"w_stat":{"n":"Statische Dehnübungen","h":"Muskel sanft dehnen und 20–30 Sek. halten, dabei ruhig weiteratmen: Oberschenkel vorn und hinten, Waden, Hüftbeuger, Gesäß. Der Zug ist spürbar, aber ohne Schmerz.","c":"Erst nach dem Training dehnen und nicht davor."},"v_glute":{"n":"Glute Bridge","h":"Rückenlage, Füße hüftbreit aufgestellt. Becken heben, bis Schultern, Hüfte und Knie eine Linie bilden, oben kurz das Gesäß anspannen und langsam absenken.","c":"Die Kraft kommt aus dem Gesäß, kein Hohlkreuz."},"v_revcrunch":{"n":"Reverse Crunch","h":"Rückenlage, die Beine angewinkelt in der Luft. Das Becken langsam Richtung Brust einrollen und kontrolliert wieder ablegen, ohne Schwung.","c":"Der untere Rücken bleibt am Boden, die Bewegung kommt aus dem Bauch."},"v_diag":{"n":"Diagonales Heben in Bauchlage","h":"Bauchlage, die Arme nach vorn gestreckt. Gegenüberliegenden Arm und Bein gleichzeitig leicht anheben, kurz halten, absenken, dann die Seite wechseln.","c":"Nur so hoch, wie der Rücken locker bleibt. Der Kopf bleibt in Verlängerung der Wirbelsäule."},"v_hollow":{"n":"Hollow Hold","h":"Rückenlage, die Arme über dem Kopf, die Beine gestreckt. Schultern und Beine leicht vom Boden lösen, der untere Rücken bleibt am Boden. Position halten.","c":"Wird der Rücken hohl, stell die Beine höher oder beuge die Knie."},"v_mclimb":{"n":"Mountain Climber langsam","h":"Hochstütz, die Hände unter den Schultern. Abwechselnd ein Knie kontrolliert zur Brust ziehen und die Hüfte ruhig halten. Langsam und sauber, nicht hüpfen.","c":"Die Hüfte bleibt tief und still."},"v_superman":{"n":"Superman Hold","h":"Bauchlage, die Arme nach vorn. Arme, Brust und Beine leicht anheben und halten, der Blick geht zum Boden.","c":"Nicht ins Hohlkreuz ziehen und das Gesäß leicht anspannen."},"v_russian":{"n":"Russian Twist","h":"Sitz mit leicht zurückgelehntem Oberkörper, die Füße am Boden oder leicht angehoben. Die Hände vor der Brust, den Oberkörper abwechselnd nach links und rechts drehen. Kontrolliert.","c":"Aus dem Rumpf drehen und nicht nur die Arme schwingen."},"v_beckenhalt":{"n":"Beckenheben mit Halten","h":"Rückenlage, die Füße aufgestellt. Becken heben, oben 2–3 Sek. halten und das Gesäß fest anspannen, dann langsam absenken.","c":"Das Halten oben macht es schwer: kontrolliert und ohne Hohlkreuz."},"v_squat":{"n":"Kniebeuge","h":"Füße schulterbreit, die Fußspitzen leicht nach außen. Das Gesäß nach hinten unten schieben, der Oberkörper bleibt aufrecht und die Knie gehen in Richtung der Zehen. So tief, wie es sauber geht, dann kräftig hoch.","c":"Die Fersen bleiben am Boden, die Knie fallen nicht nach innen."},"v_sidelunge":{"n":"Seitlicher Ausfallschritt","h":"Großer Schritt zur Seite, das Gesäß geht nach hinten, das andere Bein bleibt gestreckt. Mit dem Standbein wieder zurückdrücken.","c":"Die Fußspitze zeigt nach vorn, das Knie bleibt über dem Fuß."},"v_hinge":{"n":"Hip Hinge / Good Morning","h":"Füße hüftbreit, Knie leicht gebeugt, die Hände im Nacken oder vor der Brust. Das Gesäß weit nach hinten schieben und den Oberkörper mit geradem Rücken nach vorn kippen, bis du die Oberschenkelrückseite spürst. Dann die Hüfte nach vorn schieben und aufrichten.","c":"Der Rücken bleibt gerade, die Bewegung kommt aus der Hüfte. Gut für die Oberschenkelrückseite."},"v_splitsq":{"n":"Split Squat","h":"Weiter Ausfallschritt-Stand, beide Füße bleiben am Boden. Das hintere Knie senkt sich fast bis zum Boden, dann hochdrücken. Erst alle Wiederholungen mit einem Bein, dann die Seite wechseln.","c":"Der Oberkörper bleibt aufrecht, das vordere Knie bleibt über dem Fuß."},"v_wallsit":{"n":"Wall Sit","h":"Rücken an der Wand, die Knie im rechten Winkel, die Oberschenkel waagerecht. Position halten und ruhig weiteratmen.","c":"Die Knie stehen über den Fußgelenken. Stütz dich nicht mit den Händen auf den Oberschenkeln ab."},"v_kniehub":{"n":"Einbeinstand mit Kniehub","h":"Auf einem Bein stehen, das andere Knie auf Hüfthöhe anheben und halten. Das Standbein ist leicht gebeugt, das Becken gerade, der Oberkörper ruhig.","c":"Schult Gleichgewicht und Sprunggelenk. Wackelt es sehr, halte dich mit einer Hand an der Wand."},"v_walkout":{"n":"Hamstring Walkout","h":"Rückenlage, die Füße aufgestellt, das Becken angehoben. Mit kleinen Schritten die Füße nach vorn wandern lassen, bis die Beine fast gestreckt sind, und wieder zurück. Das Becken bleibt oben.","c":"Trainiert die Oberschenkelrückseite. Zwickt es hinten, nimm kürzere Schritte."},"v_legside":{"n":"Seitliches Beinheben","h":"Seitlich liegen, der Körper gerade. Das obere Bein gestreckt anheben und kontrolliert absenken. Die Zehen zeigen nach vorn.","c":"Das Becken nicht nach hinten kippen."},"v_stepup":{"n":"Step-up","h":"Den ganzen Fuß auf eine kniehohe Stufe oder Bank stellen. Mit dem vorderen Bein hochdrücken, oben aufrecht stehen und kontrolliert wieder runter. Erst alle Wiederholungen mit einem Bein, dann wechseln.","c":"Das Standbein macht die Arbeit und nicht der Schwung vom hinteren Bein."},"v_taps":{"n":"Schulter-Taps im Stütz","h":"Hochstütz, die Füße etwas breiter. Abwechselnd mit einer Hand die gegenüberliegende Schulter antippen, ohne dass sich die Hüfte mitdreht.","c":"Je breiter die Füße, desto leichter bleibst du stabil."},"v_ytw":{"n":"Y-T-W in Bauchlage","h":"Bauchlage, die Stirn knapp über dem Boden. Die Arme nacheinander in Y-Form (schräg über dem Kopf), T-Form (seitlich) und W-Form (Ellbogen gebeugt) anheben und kurz halten. Die Schulterblätter ziehen zusammen und nach unten.","c":"Kleine, saubere Bewegung. Die Schultern bleiben weg von den Ohren."},"v_scap":{"n":"Scapula Push-ups","h":"Hochstütz mit gestreckten Armen. Nur die Schulterblätter bewegen: erst zusammenziehen, dann auseinanderdrücken, sodass der obere Rücken hochgeht. Die Arme bleiben gestreckt.","c":"Eine kleine Bewegung, aber sauber. Sie trainiert die Muskeln, die die Schulterblätter stabilisieren."},"v_downdog":{"n":"Plank to Down Dog","h":"Aus dem Hochstütz das Gesäß nach oben und hinten schieben, bis du ein umgedrehtes V bildest und die Fersen Richtung Boden sinken. Dann zurück in den Hochstütz.","c":"Die Brust geht Richtung Oberschenkel, der Rücken bleibt lang."},"v_snowangel":{"n":"Reverse Snow Angels","h":"Bauchlage, die Arme neben dem Körper leicht angehoben. Die Arme in einem großen Bogen über den Kopf führen und wieder zurück, wie bei einem Schneeengel. Die Arme bleiben in der Luft.","c":"Langsam und ohne Hohlkreuz, der Blick geht zum Boden."},"v_bearcrawl":{"n":"Bear Crawl","h":"Auf Händen und Füßen, die Knie knapp über dem Boden, der Rücken gerade. Gegengleich nach vorn krabbeln und danach rückwärts zurück. Die Hüfte bleibt ruhig.","c":"Je flacher der Rücken, desto besser."},"v_triceppush":{"n":"Trizeps-Liegestütz an Bank","h":"Die Hände eng auf eine Bank oder Stufe, der Körper in einer Linie. Die Ellbogen eng am Körper beugen, bis die Brust zur Bank geht, und wieder hochdrücken.","c":"Die Ellbogen zeigen nach hinten und nicht zur Seite."},"v_swimmer":{"n":"Prone Swimmers","h":"Bauchlage, Arme und Beine leicht angehoben. Abwechselnd rechten Arm und linkes Bein, dann linken Arm und rechtes Bein schnell und klein flattern lassen, wie beim Schwimmen.","c":"Der Kopf bleibt in Verlängerung der Wirbelsäule."},"v_wallslide":{"n":"Wall Slides","h":"Rücken, Gesäß und Kopf an der Wand, die Arme in U-Form (Ellbogen im rechten Winkel) ebenfalls an der Wand. Die Arme nach oben gleiten lassen, bis sie gestreckt sind, und wieder runter.","c":"Lösen sich die Arme von der Wand, nimm einen kleineren Weg."},"v_isopalm":{"n":"Isometrischer Handflächendruck","h":"Die Handflächen vor der Brust gegeneinander drücken, ohne dass sich etwas bewegt, und gleichmäßig weiteratmen.","c":"Die Schultern bleiben unten, die Ellbogen auf Brusthöhe."},"v_exrot":{"n":"Schulter-Außenrotation ohne Zusatzlast","h":"Stehend den Ellbogen im rechten Winkel am Körper halten, der Unterarm zeigt nach vorn. Den Unterarm nach außen drehen, ohne den Ellbogen vom Körper zu lösen, und langsam zurück. Ohne Gewicht und ohne Band.","c":"Zwickt es vorn in der Schulter, mach die Bewegung kleiner."},"k_press":{"n":"Knie in die Rolle drücken","h":"Setz dich mit gestreckten Beinen hin und leg ein gerolltes Handtuch unter ein Knie. Drück das Knie nach unten in die Rolle: 10 Sek. drücken, 2 Sek. lösen, bis die Zeit um ist.","c":"Spannt den Oberschenkel an, ohne dass sich das Knie bewegt. Drück nur so fest, wie es kaum wehtut."},"k_quad":{"n":"Oberschenkel vorn dehnen","h":"Halt dich mit einer Hand an der Wand fest. Zieh mit der anderen Hand einen Fuß sanft Richtung Po. Die Knie bleiben nebeneinander, der Po ist leicht angespannt. Ruhig halten.","c":"Nur ein leichter Zug vorn im Oberschenkel. Zieht es unter der Kniescheibe, lass den Fuß weiter weg vom Po."},"s_exband":{"n":"Außenrotation mit Band","h":"Mach ein leichtes Band auf Höhe des Ellbogens fest und stell dich seitlich dazu. Der Ellbogen liegt im rechten Winkel am Körper. Den Unterarm langsam nach außen drehen und in 3 Sek. zurück.","c":"Kein Band da? Leg dich auf die Seite und heb mit dem oberen Arm eine kleine Wasserflasche. Der Ellbogen bleibt am Körper."},"s_isoaus":{"n":"Handrücken gegen die Wand","h":"Stell dich seitlich dicht an eine Wand. Der Ellbogen liegt im rechten Winkel am Körper, der Handrücken an der Wand. Drück mit halber Kraft nach außen und halte die Spannung.","c":"Der Arm bewegt sich nicht. Die Schulter bleibt unten, du atmest ruhig weiter."},"p_fang":{"n":"Fangen an der Wand","h":"3 m vor einer Wand. Wirf den Ball mit beiden Händen fest dagegen und fang ihn vor dem Körper. Hände hinter den Ball, die Daumen zeigen zueinander, die Arme geben nach. Im Wechsel auf Brusthöhe, über dem Kopf und flach.","c":"Fang den Ball vor dem Körper und nicht am Körper. Leise gefangen heißt sauber gefangen."},"p_fall":{"n":"Seitlich abrollen","h":"Aus dem Kniestand zur Seite fallen und dabei den Ball festhalten: erst Unterschenkel, dann Hüfte, dann Rippen und Schulter. Klappt das sauber, aus der Hocke. Nur auf Rasen oder einer weichen Matte.","c":"Nie auf den Ellbogen oder die gestreckte Hand fallen. Der Ball berührt zuerst den Boden."},"p_torbein":{"n":"Beinarbeit im Tor","h":"Zwei Marker im Abstand von 5 m sind deine Pfosten. Mit kleinen, schnellen Seitschritten von einem zum anderen, dort kurz in Grundstellung stehen, dann zurück. Die Füße überkreuzen nie.","c":"Tief bleiben, Gewicht auf dem Vorfuß, Hände vor dem Körper."},"p_reak":{"n":"Reaktion an der Wand","h":"2 m vor der Wand mit dem Gesicht zur Wand. Wirf den Ball kurz und flach dagegen und halte ihn, bevor er an dir vorbei ist. Abwechselnd links und rechts zielen.","c":"Locker bleiben. Die Augen bleiben am Ball, bis er in den Händen ist."},"p_raus":{"n":"Herauslaufen und Winkel verkürzen","h":"Starte auf der Torlinie. Ein Marker 14 m vor dem Tor ist der Angreifer. Lauf mit schnellen Schritten heraus, bleib 3 m vor ihm stehen und mach dich breit. Danach rückwärts zurück ins Tor.","c":"Stehst du beim Schuss still, reagierst du schneller. Also rechtzeitig abbremsen."},"p_abwurf":{"n":"Abwurf und Abstoß auf Ziele","h":"Zwei Felder aus Markern, je 5 × 5 m: eins in 15 m Entfernung für den Abwurf, eins in 30 m für den Abstoß. Abwechselnd links und rechts, Treffer zählen.","c":"Du bist der erste Angreifer deines Teams. Erst schauen, dann spielen."},"p_schatten":{"n":"Stellen und verschieben","h":"Fünf Marker im Zickzack, je 4 m Abstand. Du stehst seitlich, auf dem Vorfuß, und verschiebst mit kleinen Schritten schräg nach hinten von Marker zu Marker, als käme ein Stürmer mit Ball auf dich zu.","c":"Nie frontal stehen. Ein Fuß ist vorn, der Blick bleibt auf dem Ball."},"p_dreh":{"n":"Drehen und durchlaufen","h":"6 m rückwärts laufen. Dann drehst du dich und sprintest 12 m, als wäre der Ball hinter dich gespielt. Abwechselnd über links und rechts drehen, danach locker zurückgehen.","c":"Erst dreht der Kopf, dann die Hüfte, dann die Beine."},"p_luft":{"n":"Timing in der Luft","h":"Ball selbst hoch werfen, zwei Schritte anlaufen, einbeinig abspringen und den Ball am höchsten Punkt mit beiden Händen über der Stirn fangen. Weich auf beiden Beinen landen.","c":"So übst du das Timing für Kopfbälle, ohne den Kopf zu belasten."},"p_aufbau":{"n":"Öffnen und aufbauen","h":"Ball von der Wand annehmen und mit dem ersten Kontakt zur Seite öffnen. Dann ein flacher Pass über 20 m durch ein Tor aus zwei Markern. Abwechselnd links und rechts öffnen.","c":"Der erste Kontakt entscheidet, ob du Zeit hast. Kopf hoch, bevor der Ball kommt."},"p_flanke":{"n":"Flanke in den Lauf","h":"Ball an der Seitenlinie 10 m mitnehmen, kurz hochschauen, dann flanken: im Wechsel flach in den Rücken der Abwehr und halbhoch auf den zweiten Pfosten. Ziel ist ein Feld aus vier Markern.","c":"Der letzte Kontakt vor der Flanke geht leicht nach vorn. So kommst du sauber hinter den Ball."},"p_eins":{"n":"1 gegen 1: Finte und weg","h":"Ein Marker ist der Gegner. Geh mit halbem Tempo auf ihn zu, mach 2 m davor eine Finte (Körpertäuschung, Schere oder Übersteiger) und zieh mit drei schnellen Schritten vorbei. Beide Seiten üben.","c":"Der Tempowechsel macht die Finte gut, nicht der Trick."},"p_innen":{"n":"Innen ziehen und abschließen","h":"Vom Flügel mit dem Ball am Marker vorbei nach innen ziehen und nach höchstens drei Kontakten aufs lange Eck schießen. Kein Tor? Eine markierte Fläche an der Wand reicht.","c":"Der Blick geht vor dem Schuss einmal hoch, danach nur noch auf den Ball."},"p_hinter":{"n":"Hinterlaufen und zurück","h":"Pass ins Zentrum (Wand oder Partner), außen herum 20 m überlaufen, den Ball wieder annehmen und flanken. Danach im Trab zurück auf deine Position.","c":"Der Weg zurück gehört dazu. Bist du wieder auf deiner Position, geht die nächste Runde los."},"p_ruecken":{"n":"Mit dem Rücken zum Tor","h":"Pass von der Wand oder vom Partner mit dem Rücken zum Tor annehmen, mit dem ersten Kontakt drehen und nach höchstens zwei Kontakten abschließen. Abwechselnd links und rechts drehen.","c":"Schau vor dem Pass über die Schulter. Dann weißt du schon, wohin du drehst."},"p_tiefe":{"n":"Kurz kommen, lang gehen","h":"Drei schnelle Schritte auf den Ball zu, abbremsen und in die Tiefe sprinten, etwa 15 m. Ein Marker ist der Verteidiger. Starte in seinem Rücken und im Bogen, damit du nicht im Abseits stehst.","c":"Der erste Weg ist die Lüge, der zweite ist echt."},"p_direkt":{"n":"Abschluss mit einem Kontakt","h":"Ball von der Wand oder vom Partner direkt aufs Tor, nur mit der Innenseite. Sag die Ecke vorher laut an und zähle die Treffer. Kein Tor? Zwei Marker reichen.","c":"Kleine Schritte vor dem Ball. Das Standbein zeigt in die Ecke."},"p_verl":{"n":"Annehmen und verlagern","h":"Ball von der Wand annehmen, vorher über die Schulter schauen und mit zwei Kontakten auf die andere Seite spielen: diagonal über 20 bis 25 m in ein Feld aus vier Markern.","c":"Der erste Kontakt geht schon in Richtung der freien Seite."},"p_letzt":{"n":"Letzter Pass in die Tiefe","h":"Eine Reihe aus Markern ist die Abwehrkette. Dreh auf, heb den Kopf und spiel den Ball flach durch eine Lücke, so dass er 10 m dahinter in einem Feld liegen bleibt.","c":"Der Pass ist gut, wenn der Mitspieler nicht bremsen muss. Tempo dosieren."},"pu_knie":{"n":"Liegestütz auf den Knien","h":"Wie ein normaler Liegestütz, aber die Knie bleiben am Boden. Von den Knien bis zum Kopf ist der Körper eine gerade Linie. Brust zum Boden, kräftig hoch.","c":"Die Hüfte hängt nicht durch. Schaffst du 15 saubere, nimm den normalen Liegestütz."},"l_dauer":{"n":"Dauerlauf","h":"Gleichmäßig laufen, so dass du dabei noch in ganzen Sätzen reden kannst. Weicher Boden ist besser als Asphalt.","c":"Wirst du schneller, nimm das Tempo raus. Der Lauf soll dich nicht kaputt machen."},"l_3030":{"n":"30/30-Lauf","h":"30 Sekunden zügig, 30 Sekunden locker traben. Zwei Serien mit je acht Wechseln, dazwischen drei Minuten gehen.","c":"Zügig, nicht sprinten. Der letzte Lauf ist so schnell wie der erste."},"l_pyr":{"n":"Pyramide","h":"Zügig laufen für 1, 2, 3, 2 und 1 Minute, dazwischen locker traben. Das Tempo bleibt bei jedem Lauf gleich.","c":"Teile dir die drei Minuten in der Mitte gut ein."},"l_pendel":{"n":"Pendelläufe","h":"Zwei Linien im Abstand von 15 bis 20 m. 15 Sekunden hin und her, 15 Sekunden stehen. Drei Serien mit je sechs Läufen.","c":"Tief abbremsen und mit dem anderen Bein abdrücken, damit beide Seiten arbeiten."}},"SES":{"G1":{"kind":"G","name":"Beine schwer","dur":"60 Min","when":"nachmittags","rpe":"7–8","goal":"Starke Beine ohne schwere Langhantel: drücken, einbeinig, Hüfte, Oberschenkelrückseite. Jede Wiederholung kontrolliert, 1–2 Wiederholungen Reserve.","b":[{"t":"Aufwärmen · 10 Min","i":[["w_lower"]]},{"t":"Hauptteil","i":[["beinpresse","4×8 (Anstrengung 7 von 10)","4×6 (Anstrengung 8 von 10), 5–10 kg mehr","Pause 2–3 Min","Letzter Satz: noch 1–2 Wiederholungen übrig."],["bss","3×8 pro Seite","3×6–8 pro Seite, schwerere Hanteln","Pause 90 Sek."],["hipthrust","3×8","4×6–8","Pause 90 Sek.","Oben 1 Sek. halten."],["nordic","3×4","3×5","Pause 2 Min","Nie bis zur Erschöpfung. Hast du länger als 2 Tage Muskelkater, mach beim nächsten Mal 2 Sätze."],["wade","3×12","3×10, schwerer","Pause 60 Sek."],["wade_sitz","2×15","3×12","Pause 60 Sek."]]},{"t":"Leiste · 4 Min","i":[["copenhagen","3×15 Sek. pro Seite, kurzer Hebel","3×15 Sek. pro Seite, langer Hebel","Pause 45 Sek."]]},{"t":"Abschluss · 6 Min","i":[["cool"]]}]},"G2":{"kind":"G","name":"Oberkörper Druck","dur":"60 Min","when":"nachmittags","rpe":"7–8","goal":"Kraft und Masse in Brust, Schulter und Trizeps. Bankdrücken und Dips sind die Hauptübungen. Notiere Gewicht und Wiederholungen vom ersten Satz.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_upper"]]},{"t":"Hauptteil","i":[["bank","4×8 (Anstrengung 7 von 10)","4×6 (Anstrengung 8 von 10), 2,5 kg mehr","Pause 2–3 Min","Erster Satz: Messwert aufschreiben."],["dips","3×8","4×6–8, mit Zusatzgewicht wenn möglich","Pause 2 Min"],["schraeg","3×10","3×8","Pause 90 Sek."],["schulter","3×10","3×8","Pause 90 Sek."],["seitheben","3×15","3×12","Pause 60 Sek."],["trizeps","2×12","3×10","Pause 60 Sek."]]},{"t":"Rumpf · 6 Min","i":[["pallof","3×10 pro Seite","3×12 pro Seite","Pause 45 Sek."],["plank","3×40 Sek.","3×50 Sek.","Pause 45 Sek."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"G3":{"kind":"G","name":"Zug und Muscle-up","dur":"60 Min","when":"nachmittags","rpe":"7–8","goal":"Klimmzug-Kraft und Muscle-up-Technik, dazu Rücken, gesunde Schultern und Rumpf. Der Skill-Block kommt zuerst, solange du frisch bist.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_upper","","","","Dazu 3×5 langsame Schulterblatt-Klimmzüge (nur die Schulterblätter nach unten ziehen)."]]},{"t":"Skill-Block · nie bis zur Erschöpfung","i":[["cmup","5×3","6×3","Pause 90 Sek.","Schnell hoch, kontrolliert runter."],["mutrans","4×2","5×2","Pause 90 Sek.","Mit Band oder als Negativ."]]},{"t":"Kraft","i":[["klimm","4×6 (Anstrengung 7 von 10)","4×5 mit Zusatzgewicht (Anstrengung 8 von 10)","Pause 2–3 Min","Erster Satz: Wiederholungen notieren."],["rudern","3×10","3×8","Pause 90 Sek."],["facepull","3×15","3×15","Pause 60 Sek."],["bizeps","3×10","3×10","Pause 60 Sek."]]},{"t":"Rumpf · 8 Min","i":[["legraise","3×10","3×12","Pause 60 Sek.","Ohne Schwung."],["plank","3×45 Sek.","3×60 Sek.","Pause 45 Sek."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"G4":{"kind":"G","name":"Schnellkraft und Rotation","dur":"45 Min","when":"nachmittags oder draußen","rpe":"6–7","goal":"Explosivität für Antritt, Schuss und Drehung. Wenige perfekte Wiederholungen mit voller Pause. Bei Ampel Gelb nur Medizinball und Prävention, keine Sprünge. Zuhause und draußen geht es mit Medizinball und niedriger Bank.","b":[{"t":"Aufwärmen · 10 Min","i":[["w_lower"]]},{"t":"Explosiv · frisch und volle Pause","i":[["medrot","4×5 pro Seite","5×5 pro Seite","Pause 60–90 Sek.","Jede Wiederholung maximal schnell."],["medslam","3×6","4×6","Pause 60 Sek."],["boxjump","3×4 (30 cm)","4×4 (35–40 cm)","Pause 90 Sek.","Nur bei Ampel Grün und schmerzfreiem Knöchel. Die Box erst erhöhen, wenn die Landung leise ist."],["pogo","3×10","3×12","Pause 60 Sek."],["sidehop","2×6 pro Seite","3×6 pro Seite","Pause 60 Sek.","Nur nach bestandenen Knöchel-Tests."]]},{"t":"Prävention und Rumpf · 8 Min","i":[["hambruecke","3×20 Sek. Halt pro Seite","3×25 Sek. Halt pro Seite","Pause 45 Sek."],["pallof","3×10 pro Seite","3×12 pro Seite","Pause 45 Sek."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"G5":{"kind":"G","name":"Rumpf und Prävention","dur":"35 Min","when":"nachmittags","rpe":"3–4","goal":"Rumpf, Leiste, Sprunggelenk und Oberschenkelrückseite stabil halten. Das ist deine Versicherung gegen Ausfälle, also nicht auslassen.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_light"]]},{"t":"Prävention","i":[["copenhagen","3×20 Sek. pro Seite, kurzer Hebel","3×15 Sek. pro Seite, langer Hebel","Pause 45 Sek."],["hambruecke","3×8 langsame Wiederholungen pro Seite","3×10 pro Seite","Pause 45 Sek."],["einbein","3×30 Sek. pro Seite, Stufe 2 (Augen zu)","3×30 Sek. pro Seite, Stufe 3 oder 4","Pause 30 Sek.","Wechsle zur nächsten Stufe, wenn es ruhig geht."],["eversion","2×15 pro Seite","2×15 pro Seite","Pause 30 Sek."],["wade","3×10 einbeinig, langsam","3×12 einbeinig","Pause 45 Sek."]]},{"t":"Rumpf und Beweglichkeit","i":[["pallof","3×12 pro Seite","3×12 pro Seite","Pause 30 Sek."],["plank","3×45 Sek.","3×60 Sek.","Pause 30 Sek."],["kniewand","2×10 pro Seite","2×10 pro Seite"]]}]},"F1":{"kind":"F","name":"Technik und erster Kontakt","dur":"50 Min","when":"vormittags","rpe":"4–5","goal":"Erster Kontakt, saubere Technik und ein Schulterblick vor jeder Annahme. Zähle mit und schreibe die Zahlen auf.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_ball"]]},{"t":"Technik","i":[["f_wand","3×60 Sek.","3×60 Sek.","Pause 60 Sek.","Schreibe die Passzahl von Serie 1 auf."],["f_scanann","4×8","5×8","Pause 60 Sek.","Vor jeder Annahme Schulterblick, sag laut „links“ oder „rechts“."],["f_dribble","4×30 Sek.","5×30 Sek.","Pause 30 Sek."],["f_gates","3×10 flach, 2×5 diagonal","3×10 flach, 3×5 diagonal","Pause 30 Sek.","Treffer zählen."],["f_jong","2×2 Min","2×2 Min","Pause 60 Sek.","Rekord notieren."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"F2":{"kind":"F","name":"Schnelligkeit und Agilität","dur":"45 Min","when":"vormittags, ausgeruht","rpe":"8 (kurz)","goal":"Antritt und Richtungswechsel. Wenige volle Qualitäts-Sprints bei 90–95 %, nie 100 %. Zieht es hinten im Oberschenkel oder in der Leiste, ist der Block sofort vorbei. Messwert: Zeit des 20-m-Referenzlaufs.","b":[{"t":"Aufwärmen · 15 Min","i":[["w_sprint"]]},{"t":"Antritt","i":[["f_sprint","1×20 m Referenz (90 %, Zeit notieren), 4×10 m, 3×15 m","1×20 m Referenz (90 %, Zeit notieren), 3×15 m, 3×20 m, 2×30 m","Zurückgehen, dazu 60–90 Sek.","Das sind nur ca. 105 bzw. 185 m Sprintstrecke. Das ist Absicht."],["f_react","6×10 m","6×10 m","Pause 60 Sek."]]},{"t":"Richtungswechsel","i":[["f_agil","4 Läufe (85 %)","6 Läufe (90 %)","Pause 90 Sek."],["f_ballsprint","3×15 m","4×20 m","Pause 60 Sek."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"F3":{"kind":"F","name":"Spielintelligenz","dur":"45 Min","when":"vormittags","rpe":"3–4","goal":"Entscheidungen schneller und mutiger treffen: sehen, bevor der Ball kommt. Eine ruhige Einheit, die Beine werden kaum belastet.","b":[{"t":"Kopf · 12 Min","i":[["f_video","3 Szenen","3 Szenen","","Schreib zu jeder Szene einen Satz auf."]]},{"t":"Scannen · 28 Min","i":[["f_scanwand","4×2 Min","5×2 Min","Pause 60 Sek."],["f_scanann","3×8","4×8","Pause 60 Sek.","Vor jeder Annahme Schulterblick, sag laut „links“ oder „rechts“."],["f_reset","Nach jedem Fehler","Nach jedem Fehler",""]]}]},"F4":{"kind":"F","name":"Spielformen und Intensität","dur":"65 Min","when":"vormittags, ausgeruht","rpe":"7–8","goal":"Tempo, Entscheidung und Mut unter Müdigkeit. Die einzige richtig harte Konditionseinheit der Woche. Mit Mitspielern wählst du Variante A, allein Variante B.","b":[{"t":"Aufwärmen · 15 Min","i":[["w_sprint","","","","Danach 5 Min mit Ball einspielen."]]},{"t":"Hauptteil A · mit Mitspielern","i":[["f_spielform","4×6 Min, dazwischen 2 Min Pause","5×6 Min, dazwischen 2 Min Pause"]]},{"t":"Hauptteil B · allein","i":[["f_intervall","4×4 Min","4×4 Min, ca. 5 % höheres Tempo"]]},{"t":"Kopf","i":[["f_reset","In jeder Phase","In jeder Phase","","Zähle drei bewusste mutige Aktionen: vertikaler Pass, Dribbling, Schuss."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"F5":{"kind":"F","name":"Passspiel und Abschluss","dur":"50 Min","when":"vormittags","rpe":"5–6","goal":"Lange Bälle, Steilpässe und Abschlüsse mit Platzierung. Die Beine werden nur mäßig belastet.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_ball"]]},{"t":"Passspiel","i":[["f_diag","3×5 pro Fuß","4×5 pro Fuß","Pause 60 Sek."],["f_gates","2×10 Pässe","2×10 Pässe, je 30 Sek.","Pause 30 Sek."]]},{"t":"Abschluss","i":[["f_schuss","3×6 Schüsse","4×6 Schüsse","Pause 90 Sek.","Treffer zählen und aufschreiben."],["f_late","6 Wiederholungen","8 Wiederholungen","Gehpause"]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"R1":{"kind":"R","name":"Schwimmen und Mobility","dur":"40 Min","when":"abends","rpe":"2–3","goal":"Aktive Erholung: Gelenke entlasten und die Durchblutung fördern. Es geht nicht um Tempo. Du sollst dich danach besser fühlen als vorher.","b":[{"t":"Wasser · 30 Min","i":[["r_swim"]]},{"t":"Danach · 8 Min","i":[["cool"]]}]},"R2":{"kind":"R","name":"Flow und Balance","dur":"20 Min","when":"wenn du Lust hast","rpe":"1–2","goal":"Locker beweglich bleiben. Nur machen, wenn es sich gut anfühlt. Spazierengehen ist genauso gut.","b":[{"t":"Flow · 20 Min","i":[["r_flow"]]},{"t":"Alternativ","i":[["r_walk"]]}]},"R3":{"kind":"R","name":"Spaziergang und Dehnen","dur":"30 Min","when":"jederzeit","rpe":"1–2","goal":"Locker bewegen und die Beine ausschütteln. Ideal am Tag nach einem Spiel.","b":[{"t":"Gehen · 20 Min","i":[["r_walk"]]},{"t":"Dehnen · 10 Min","i":[["r_hflex","2×30 Sek. pro Seite","2×30 Sek. pro Seite"],["r_ham","2×30 Sek. pro Seite","2×30 Sek. pro Seite"],["r_calf","1×30 Sek. pro Seite","1×30 Sek. pro Seite"]]}]},"R4":{"kind":"R","name":"Locker Rad fahren","dur":"25 Min","when":"jederzeit","rpe":"2–3","goal":"Durchblutung anregen, ohne Stöße auf die Gelenke. Gut nach dem Spiel oder nach einem harten Tag.","b":[{"t":"Rad · 20 Min","i":[["r_bike","20 Min. locker","20 Min. locker"]]},{"t":"Dehnen · 5 Min","i":[["r_hflex","1×30 Sek. pro Seite","1×30 Sek. pro Seite"],["r_calf","1×30 Sek. pro Seite","1×30 Sek. pro Seite"]]}]},"R5":{"kind":"R","name":"Hüfte und Beine lockern","dur":"15 Min","when":"abends oder nach dem Training","rpe":"1–2","goal":"Hüfte und Beine werden beweglicher. Das hilft bei Tempo und Beweglichkeit.","b":[{"t":"Lockern · 15 Min","i":[["r_hip","3×20 Sek. pro Seite","3×20 Sek. pro Seite"],["r_hflex","2×30 Sek. pro Seite","2×30 Sek. pro Seite"],["r_ham","2×30 Sek. pro Seite","2×30 Sek. pro Seite"],["r_calf","1×30 Sek. pro Seite","1×30 Sek. pro Seite"]]}]},"R6":{"kind":"R","name":"Nacken, Schultern, Rücken","dur":"12 Min","when":"nach dem Oberkörpertraining","rpe":"1–2","goal":"Löse Spannung nach Klimmzügen, Bankdrücken und langem Sitzen.","b":[{"t":"Lösen · 12 Min","i":[["r_cat","8× und 30 Sek. Kind","8× und 30 Sek. Kind"],["r_thor","6× pro Seite","8× pro Seite"],["r_chest","2×30 Sek. pro Seite","2×30 Sek. pro Seite"],["r_neck","je 20 Sek.","je 20 Sek."]]}]},"R7":{"kind":"R","name":"Runterfahren und Schlaf","dur":"10 Min","when":"abends im Bett","rpe":"1","goal":"Der Kopf kommt zur Ruhe. Guter Schlaf bringt mehr als jede Extraeinheit.","b":[{"t":"Ruhe · 10 Min","i":[["r_breath","10 Atemzüge","10 Atemzüge"],["r_scan","ca. 3 Min.","ca. 3 Min."]]}]},"R8":{"kind":"R","name":"Faszienrolle oder Ball","dur":"15 Min","when":"nach dem Training","rpe":"2","goal":"Verspannte Muskeln sanft lösen. Ohne Rolle nimmst du einen Tennisball.","b":[{"t":"Rollen · 12 Min","i":[["r_roll","4 Bereiche, je 45–60 Sek.","4 Bereiche, je 45–60 Sek."]]},{"t":"Danach · 3 Min","i":[["r_breath","5 Atemzüge","5 Atemzüge"]]}]},"R9":{"kind":"R","name":"Sprunggelenk locker","dur":"10 Min","when":"jederzeit","rpe":"1–2","goal":"Hält dein Sprunggelenk beweglich und stabil, besonders nach einer Verstauchung.","b":[{"t":"Sprunggelenk · 10 Min","i":[["r_ankle","1 Durchgang","1 Durchgang"],["r_calf","1×30 Sek. pro Seite","1×30 Sek. pro Seite"],["einbein","2×30 Sek. pro Seite","2×30 Sek. pro Seite","Pause 30 Sek.","Bleib bei Stufe 1 oder 2."]]}]},"R10":{"kind":"R","name":"Morgen-Flow","dur":"8 Min","when":"morgens","rpe":"1–2","goal":"In acht Minuten wach und locker in den Tag.","b":[{"t":"Flow · 8 Min","i":[["r_morning","6 Bewegungen, je 30 Sek.","6 Bewegungen, je 30 Sek."]]}]},"F6":{"kind":"F","name":"Ballgefühl kurz","dur":"20 Min","when":"jederzeit","rpe":"3–4","goal":"Ein kurzer Ball-Block ohne Partner und ohne Aufbau. Jeden Tag möglich.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Ball · 15 Min","i":[["f_touch","5 Varianten à 30 Sek.","5 Varianten à 40 Sek.","Pause 15 Sek. dazwischen"],["f_jong","2×2 Min","3×2 Min","Pause 60 Sek.","Rekord notieren."],["f_dribble","3×30 Sek.","4×30 Sek.","Pause 30 Sek."]]}]},"F7":{"kind":"F","name":"Wandpass-Serie","dur":"25 Min","when":"jederzeit","rpe":"4","goal":"Nur eine Wand und ein Ball. Du übst Passqualität und den ersten Kontakt.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Wand · 20 Min","i":[["f_wand","3×60 Sek.","4×60 Sek.","Pause 60 Sek.","Schreibe die Passzahl von Serie 1 auf."],["f_wall_l","3×40 Sek.","4×40 Sek.","Pause 45 Sek.","Danach eine Serie mit rechts zum Vergleich."]]}]},"F8":{"kind":"F","name":"Schwächerer Fuß","dur":"25 Min","when":"jederzeit","rpe":"4","goal":"Mit beiden Füßen sicher zu sein gibt dir mehr Optionen und macht dich schwerer auszurechnen.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Schwächerer Fuß · 20 Min","i":[["f_wall_l","4×40 Sek.","5×40 Sek.","Pause 45 Sek."],["f_touch","3 Varianten, nur schwacher Fuß","5 Varianten, nur schwacher Fuß","Pause 15 Sek."],["f_fin","8 Schüsse schwach, dann 8 stark","8 Schüsse schwach, dann 8 stark","Pause 30 Sek."]]}]},"F9":{"kind":"F","name":"Scannen leicht","dur":"20 Min","when":"jederzeit","rpe":"3","goal":"Schau, bevor der Ball kommt. Das ist der einfachste Hebel für bessere Entscheidungen.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_light"]]},{"t":"Scannen · 15 Min","i":[["f_scanann","3×8","4×8","Pause 60 Sek.","Vor jeder Annahme Schulterblick, sag laut „links“ oder „rechts“."],["f_reset","Nach jedem Fehler","Nach jedem Fehler"]]}]},"F10":{"kind":"F","name":"Video lesen","dur":"15 Min","when":"abends","rpe":"1–2","goal":"Ohne Belastung besser verstehen, wie gute Spieler auf deiner Position den Raum nutzen.","b":[{"t":"Video · 10 Min","i":[["f_study","10 Min. und 3 Notizen","10 Min. und 3 Notizen"]]},{"t":"Mitnehmen · 5 Min","i":[["f_goals3","3 Ziele fürs nächste Training","3 Ziele fürs nächste Training"]]}]},"F11":{"kind":"F","name":"Spiel im Kopf","dur":"10 Min","when":"abends oder vor dem Spiel","rpe":"1","goal":"Bereite dich im Kopf auf Training oder Spiel vor. Das kostet keine Kraft.","b":[{"t":"Kopf · 10 Min","i":[["f_visual","3 Szenen","3 Szenen"],["f_goals3","3 Ziele","3 Ziele"]]}]},"F12":{"kind":"F","name":"Abschluss locker","dur":"25 Min","when":"mit Tor und Ball","rpe":"5","goal":"Ruhige Abschlüsse statt harter Schüsse. Das Ziel ist die Ecke.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Abschluss · 18 Min","i":[["f_fin","2×8 Schüsse","3×8 Schüsse","Pause 45 Sek."],["f_schuss","2×6","3×6","Pause 45 Sek.","Erst die Ecke wählen, dann schießen."]]}]},"F13":{"kind":"F","name":"Pass und Lauf zu zweit","dur":"30 Min","when":"mit einem Partner","rpe":"5","goal":"Passen und Freilaufen zu zweit. Einfach und nah am Spiel.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Zu zweit · 20 Min","i":[["f_pairs","4×2 Min","5×2 Min","Pause 60 Sek.","Sprecht vorher ab, wer den Lauf zeigt."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"G6":{"kind":"G","name":"Oberkörper kurz","dur":"30 Min","when":"nachmittags","rpe":"6–7","goal":"Kurz und kräftig, wenn wenig Zeit ist: drücken, ziehen, Rumpf.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_upper"]]},{"t":"Kraft · 20 Min","i":[["bank","3×8, Anstrengung 7 von 10","3×6, etwas schwerer","Pause 2 Min"],["klimm","3×Wiederholungen mit 2 in Reserve","3×Wiederholungen mit 1–2 in Reserve","Pause 2 Min"],["rudern","3×10","3×10, etwas schwerer","Pause 90 Sek."]]},{"t":"Rumpf · 5 Min","i":[["pallof","2×10 pro Seite","2×12 pro Seite","Pause 30 Sek."]]}]},"G7":{"kind":"G","name":"Beine leicht","dur":"30 Min","when":"nachmittags","rpe":"5","goal":"Beine kräftigen, ohne sie zu zerstören. Gut in Wochen mit Spielen.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_lower"]]},{"t":"Kraft · 25 Min","i":[["beinpresse","3×10, Anstrengung 6 von 10","3×10, etwas schwerer","Pause 90 Sek."],["hipthrust","3×10","3×10, etwas schwerer","Pause 90 Sek."],["nordic","2×4","2×5","Pause 90 Sek.","Nicht direkt vor einem Sprinttag."],["wade","3×12","3×12","Pause 45 Sek."]]}]},"G8":{"kind":"G","name":"Sprint-Technik","dur":"30 Min","when":"draußen, ausgeruht","rpe":"7","goal":"Saubere Lauftechnik und kräftige erste Schritte. Du bist frisch, deshalb bleibt es kurz.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_sprint"]]},{"t":"Technik · 10 Min","i":[["g_askip","3×20 m","4×20 m","Rückweg locker traben"],["g_wall","3×8 Sek.","3×8 Sek.","Pause 45 Sek."]]},{"t":"Tempo · 10 Min","i":[["g_start","6 Starts über 10 m","8 Starts über 10 m","Pause 60 Sek.","Brich ab, sobald das Tempo sinkt."]]}]},"G9":{"kind":"G","name":"Rumpf und Hüfte","dur":"20 Min","when":"jederzeit","rpe":"2–3","goal":"Ein stabiler Rumpf hilft bei Tempo und Zweikämpfen.","b":[{"t":"Rumpf · 20 Min","i":[["g_deadbug","2×8 pro Seite","3×8 pro Seite","Pause 30 Sek."],["g_bird","2×8 pro Seite","3×8 pro Seite","Pause 30 Sek."],["g_side","2×20 Sek. pro Seite","3×25 Sek. pro Seite","Pause 30 Sek."],["g_bridge","2×10 pro Seite","3×10 pro Seite","Pause 30 Sek."]]}]},"G10":{"kind":"G","name":"Verletzungsschutz","dur":"20 Min","when":"jederzeit","rpe":"3–4","goal":"Kurz und regelmäßig schützt das Training Oberschenkel, Leiste und Sprunggelenk.","b":[{"t":"Aufwärmen · 3 Min","i":[["w_light"]]},{"t":"Schutz · 17 Min","i":[["nordic","2×4","2×5","Pause 90 Sek.","Nicht an Sprint- oder Spieltagen."],["copenhagen","2×20 Sek. pro Seite, kurzer Hebel","2×20 Sek. pro Seite, kurzer Hebel","Pause 45 Sek."],["einbein","2×30 Sek. pro Seite","2×30 Sek. pro Seite","Pause 30 Sek."],["eversion","2×12 pro Seite","2×15 pro Seite","Pause 30 Sek."]]}]},"G11":{"kind":"G","name":"Ganzkörper Erhalt","dur":"45 Min","when":"nachmittags","rpe":"6","goal":"Kraft halten, wenn Teamtraining und Spiele viel Platz brauchen. Zwei Sätze reichen.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_lower"],["w_upper"]]},{"t":"Kraft · 32 Min","i":[["beinpresse","2×8","2×8, etwas schwerer","Pause 90 Sek."],["bank","2×8","2×6–8","Pause 90 Sek."],["hipthrust","2×10","2×10","Pause 90 Sek."],["klimm","2×Wiederholungen mit 2 in Reserve","2×Wiederholungen mit 1–2 in Reserve","Pause 90 Sek."],["rudern","2×10","2×10","Pause 60 Sek."]]},{"t":"Rumpf · 5 Min","i":[["g_deadbug","2×8 pro Seite","2×8 pro Seite","Pause 30 Sek."]]}]},"M1":{"kind":"M","name":"Teamtraining","dur":"90 Min","when":"laut Trainer","rpe":"5–6","goal":"Nimm dir pro Training genau eine Sache vor und setze sie um.","b":[{"t":"Vor dem Training","i":[["f_goals3","3 Ziele"]]},{"t":"Währenddessen","i":[["f_reset","Nach jedem Fehler"]]}]},"M2":{"kind":"M","name":"Spiel","dur":"80 Min","when":"Spieltag","rpe":"8","goal":"Du musst nicht perfekt spielen. Konzentriere dich auf deine Aufgaben und geh aktiv ins Spiel.","b":[{"t":"Vor dem Spiel","i":[["f_goals3","3 Aufgaben"],["f_visual","3 Szenen"]]},{"t":"Währenddessen","i":[["f_reset","Nach jedem Fehler"]]},{"t":"Danach","i":[["r_breath","10 Atemzüge"]]}]},"G12":{"kind":"G","name":"Brust intensiv","dur":"60 Min","when":"nachmittags","rpe":"8–9","goal":"Voll auf die Brust: schwere Drücksätze, Schrägbank und Dips, zum Schluss Liegestütz bis kurz vor Schluss. Keine Klimmzüge in dieser Einheit. Ideal, wenn dein Oberkörper ausgeruht ist.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_upper"]]},{"t":"Hauptteil","i":[["bank","5×6 (Anstrengung 8 von 10)","5×5 (Anstrengung 8–9 von 10), 2,5 kg mehr","Pause 2–3 Min","Erster Satz: Messwert aufschreiben. Schwere Sätze im Rack oder mit Sicherung."],["schraeg","4×8","4×6–8, etwas schwerer","Pause 90 Sek."],["dips","4×8","4×8–10, mit Zusatzgewicht wenn möglich","Pause 2 Min","Zwickt die Schulter vorn, geh weniger tief."],["g_push","3× so viele, wie sauber gehen (2 in Reserve)","3× bis 1 in Reserve","Pause 90 Sek."],["trizeps","3×12","3×10, schwerer","Pause 60 Sek."]]},{"t":"Rumpf · 6 Min","i":[["plank","3×45 Sek.","3×60 Sek.","Pause 45 Sek."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"G13":{"kind":"G","name":"Schulter und Arme","dur":"45 Min","when":"nachmittags","rpe":"6–7","goal":"Breite Schultern und kräftige Arme, ohne die Beine zu belasten. Gut als Zusatz an einem Fußballtag.","b":[{"t":"Aufwärmen · 6 Min","i":[["w_upper"]]},{"t":"Hauptteil","i":[["schulter","4×8","4×6–8, etwas schwerer","Pause 2 Min"],["seitheben","4×15","4×12","Pause 60 Sek."],["facepull","3×15","3×15, etwas schwerer","Pause 60 Sek.","Das hält deine Schultern gesund."],["bizeps","3×10","3×8, schwerer","Pause 60 Sek."],["trizeps","3×12","3×10, schwerer","Pause 60 Sek."]]},{"t":"Rumpf · 5 Min","i":[["pallof","3×10 pro Seite","3×12 pro Seite","Pause 45 Sek."]]},{"t":"Abschluss · 5 Min","i":[["cool"]]}]},"V1":{"kind":"G","name":"Lockerer Lauf 25 Min","dur":"33 Min","when":"aus dem Winterplan","rpe":"3","goal":"Locker und gleichmäßig laufen, danach acht Minuten Beweglichkeit.","b":[{"t":"Lauf","i":[["v_lauf","25 Min","","","Etwa 5:30 bis 5:45 Min pro Kilometer. Bist du langsamer, ist das in Ordnung."]]},{"t":"Beweglichkeit","i":[["r_mobil","8 Min"]]}]},"V2":{"kind":"G","name":"Lockerer Lauf 30 Min","dur":"30 Min","when":"aus dem Winterplan","rpe":"3","goal":"30 Minuten locker und gleichmäßig laufen.","b":[{"t":"Lauf","i":[["v_lauf","30 Min","","","Etwa 5:30 bis 5:45 Min pro Kilometer. Bist du langsamer, ist das in Ordnung."]]}]},"V3":{"kind":"R","name":"Gehen und Mobilität","dur":"35 Min","when":"aus dem Winterplan","rpe":"2","goal":"Erholung: 25 Minuten locker gehen und zehn Minuten Beweglichkeit.","b":[{"t":"Gehen","i":[["r_walk","25 Min lockeres Gehen"]]},{"t":"Mobilität","i":[["r_mobil","10 Min"]]}]},"V4":{"kind":"G","name":"Intervall 4 × 3 Min","dur":"30 Min","when":"aus dem Winterplan","rpe":"6","goal":"Vier zügige Läufe zu je drei Minuten. Dazwischen trabst du zwei Minuten locker.","b":[{"t":"Aufwärmen","i":[["w_einlauf","5 Min"]]},{"t":"Intervalle","i":[["v_int_a","4 × 3 Min bei ca. 4:45–5:00 min/km","","2 Min locker traben zwischen den Läufen"]]},{"t":"Zum Schluss","i":[["w_aus","5 Min"]]}]},"V5":{"kind":"G","name":"Intervall 15/15 Sek.","dur":"25 Min","when":"aus dem Winterplan","rpe":"6–7","goal":"Zügig und locker im Wechsel, immer 15 Sekunden. Zügig heißt nicht sprinten.","b":[{"t":"Aufwärmen","i":[["w_einlauf","5 Min"]]},{"t":"Intervalle","i":[["v_int_b","2 Serien × 6 × (15 Sek. zügig, 15 Sek. locker)","","3 Min Serienpause"]]},{"t":"Zum Schluss","i":[["w_aus","5 Min"]]}]},"V6":{"kind":"G","name":"Intervall 20/20 Sek.","dur":"25 Min","when":"aus dem Winterplan","rpe":"6–7","goal":"Zügig und locker im Wechsel, immer 20 Sekunden. Zügig heißt nicht sprinten.","b":[{"t":"Aufwärmen","i":[["w_einlauf","5 Min"]]},{"t":"Intervalle","i":[["v_int_c","2 Serien × 5 × (20 Sek. zügig, 20 Sek. locker)","","3 Min Serienpause"]]},{"t":"Zum Schluss","i":[["w_aus","5 Min"]]}]},"V7":{"kind":"G","name":"Schnelligkeit 1","dur":"35 Min","when":"aus dem Winterplan","rpe":"8","goal":"Sprint-ABC, drei Steigerungsläufe und zehn kurze Sprints. Jeder Sprint ist schnell, dazwischen erholst du dich ganz.","b":[{"t":"Aufwärmen","i":[["w_einlauf","5 Min"]]},{"t":"Sprint-ABC","i":[["v_abc","jede Übung 2 × 15 m"]]},{"t":"Steigerungsläufe","i":[["v_steig","1 × 80 m, 1 × 60 m, 1 × 40 m","","Langsam zurückgehen"]]},{"t":"Maximale Sprints","i":[["v_sprint15","10 × 15 m","","Pause 60 Sek.","Unter 15 Jahren reichen 6 Sprints."]]},{"t":"Zum Schluss","i":[["w_aus","5 Min"]]}]},"V8":{"kind":"G","name":"Schnelligkeit 2","dur":"35 Min","when":"aus dem Winterplan","rpe":"8","goal":"Sprint-ABC, Steigerungsläufe und Läufe mit Tempowechsel. Wenige Läufe, dafür sauber.","b":[{"t":"Aufwärmen","i":[["w_einlauf","5 Min"]]},{"t":"Sprint-ABC","i":[["v_abc","jede Übung 2 × 15 m"]]},{"t":"Steigerungsläufe","i":[["v_steig","3 × 50 m","","Langsam zurückgehen"]]},{"t":"Tempo-Wechselsprints","i":[["v_tempowechsel","6 × 50 m","","Pause 90 Sek.","Dreimal Variante 1, dreimal Variante 2."]]},{"t":"Zum Schluss","i":[["w_aus","5 Min"]]}]},"V9":{"kind":"G","name":"Schnelligkeit 3","dur":"60 Min","when":"aus dem Winterplan","rpe":"8–9","goal":"Der große Sprinttag: 21 kurze Starts aus sieben Lagen. Nur ausgeruht und gut aufgewärmt. Danach kommt nichts Hartes mehr.","b":[{"t":"Erwärmung","i":[["w_einlauf","5 Min"],["w_dyn","10 Min"]]},{"t":"Sprint-ABC","i":[["v_abc","jede Übung 2 × 15 m"]]},{"t":"Steigerungsläufe","i":[["v_steig","1 × 50 m locker, 1 × 50 m mittel, 1 × 50 m schnell","","Jeweils langsam zurückgehen"]]},{"t":"10-m-Maximalsprints","i":[["v_st_bauch","3 × 10 m","","Pause 60 Sek."],["v_st_stuetz","3 × 10 m","","Pause 60 Sek."],["v_st_ruecken","3 × 10 m","","Pause 60 Sek."],["v_st_knie","3 × 10 m","","Pause 60 Sek."],["v_st_hocke","3 × 10 m","","Pause 60 Sek."],["v_st_streck","3 × 10 m","","Pause 60 Sek."],["v_st_dreh","3 × 10 m","","Pause 60 Sek."]]},{"t":"Nachbereitung","i":[["w_aus","5 Min"],["w_stat","5 Min"]]}]},"V10":{"kind":"G","name":"Schnelligkeit 4","dur":"75 Min","when":"aus dem Winterplan","rpe":"8–9","goal":"Drehen und bergauf sprinten. Das ist die schwerste Einheit im Winterplan. Danach kommt nichts Hartes mehr.","b":[{"t":"Erwärmung","i":[["w_einlauf","5 Min"],["w_dyn","10 Min"]]},{"t":"Sprint-ABC","i":[["v_abc","jede Übung 2 × 15 m"]]},{"t":"Richtungswechsel","i":[["v_richtung","10 × (10 m hin, 10 m zurück)","","Pause 2 Min","5 Drehungen über das linke Bein, 5 über das rechte."]]},{"t":"Bergsprints maximal","i":[["v_berg","4 × 10 m","","Pause 1 Min"],["v_berg","4 × 20 m","","Pause 2 Min"],["v_berg","4 × 30 m","","Pause 3 Min"]]},{"t":"Nachbereitung","i":[["w_aus","5 Min"],["w_stat","5 Min"]]}]},"V11":{"kind":"G","name":"Kraftzirkel A","dur":"35 Min","when":"aus dem Winterplan","rpe":"5","goal":"Bauch und Rücken im Zirkel: zwölf Übungen, drei Runden. Sauber ist wichtiger als schnell. Unter 15 Jahren reichen zwei Runden.","b":[{"t":"Zirkel A · 3 Durchgänge, 2 Min Pause dazwischen","i":[["plank","30–40 Sek."],["g_side","25–30 Sek. pro Seite"],["g_deadbug","10 pro Seite"],["g_bird","10 pro Seite"],["v_glute","15"],["v_revcrunch","12"],["v_diag","10 pro Seite"],["v_hollow","20–30 Sek."],["v_mclimb","20"],["v_superman","20 Sek."],["v_russian","16"],["v_beckenhalt","12"]]}]},"V12":{"kind":"G","name":"Kraftzirkel B","dur":"35 Min","when":"aus dem Winterplan","rpe":"6","goal":"Beine und Gesäß im Zirkel: zwölf Übungen, drei Runden. Sauber ist wichtiger als schnell. Unter 15 Jahren reichen zwei Runden.","b":[{"t":"Zirkel B · 3 Durchgänge, 2 Min Pause dazwischen","i":[["v_squat","12"],["g_split","10 pro Bein"],["v_sidelunge","8 pro Seite"],["g_bridge","10 pro Bein"],["wade","15"],["v_hinge","12"],["v_splitsq","8 pro Bein"],["v_wallsit","30–40 Sek."],["v_kniehub","30 Sek. pro Bein"],["v_walkout","8"],["v_legside","12 pro Seite"],["v_stepup","10 pro Bein"]]}]},"V13":{"kind":"G","name":"Kraftzirkel C","dur":"35 Min","when":"aus dem Winterplan","rpe":"5–6","goal":"Oberkörper und Schultern im Zirkel: zwölf Übungen, drei Runden. Sauber ist wichtiger als schnell. Unter 15 Jahren reichen zwei Runden.","b":[{"t":"Zirkel C · 3 Durchgänge, 2 Min Pause dazwischen","i":[["g_push","8–12"],["v_taps","10 pro Seite"],["v_ytw","8 pro Position"],["v_scap","12"],["v_downdog","10"],["v_snowangel","12"],["v_bearcrawl","10 m vor und zurück"],["v_triceppush","8–10"],["v_swimmer","10"],["v_wallslide","12"],["v_isopalm","20 Sek."],["v_exrot","12 pro Seite"]]}]},"G14":{"kind":"G","name":"Brust und Trizeps","dur":"50 Min","when":"nachmittags","rpe":"7","goal":"Viel sauberes Volumen für die Brust: Kurzhanteln, Schrägbank, Butterfly und Dips. Die ruhigere Schwester von „Brust intensiv“.","b":[{"t":"Aufwärmen · 6 Min","i":[["w_upper"]]},{"t":"Hauptteil","i":[["kh_bank","4×10","4×8, schwerer","Pause 90 Sek.","Erster Satz: Gewicht aufschreiben."],["schraeg","3×10","3×8, schwerer","Pause 90 Sek."],["butterfly","3×12","4×12","Pause 60 Sek.","2 Sek. fest zusammendrücken."],["dips","3×8","3×10","Pause 90 Sek."],["tri_ueber","3×12","3×10, schwerer","Pause 60 Sek."]]},{"t":"Rumpf · 5 Min","i":[["pallof","3×10 pro Seite","3×12 pro Seite","Pause 30 Sek."]]}]},"G15":{"kind":"G","name":"Rücken breit","dur":"50 Min","when":"nachmittags","rpe":"6–7","goal":"Latzug, Rudern und Klimmzüge für einen breiten, stabilen Rücken. Zum Schluss Med-Ball-Würfe und Leg Raises.","b":[{"t":"Aufwärmen · 6 Min","i":[["w_upper"]]},{"t":"Hauptteil","i":[["latzug","4×10","4×8, schwerer","Pause 90 Sek.","Erster Satz: Gewicht aufschreiben."],["rud_kh","3×10 pro Seite","3×8 pro Seite, schwerer","Pause 60 Sek."],["klimm","3× so viele, wie sauber gehen (2 in Reserve)","4× so viele, wie sauber gehen (1–2 in Reserve)","Pause 2 Min"],["facepull","3×15","3×15","Pause 45 Sek."],["hammer","3×10","3×10, schwerer","Pause 60 Sek."]]},{"t":"Rumpf · 8 Min","i":[["medrot","3×6 pro Seite","4×6 pro Seite","Pause 45 Sek.","Jeder Wurf maximal schnell."],["legraise","3×10","3×12","Pause 45 Sek."]]}]},"G16":{"kind":"G","name":"Street-Workout","dur":"40 Min","when":"draußen oder an der Stange","rpe":"7","goal":"Klimmzüge, Dips und Liegestütze, nur mit deinem Körper. Geht auf jedem Spielplatz mit Stange.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_light","","","","Dazu Armkreisen und 2×5 Schulterblatt-Klimmzüge."]]},{"t":"Stange","i":[["cmup","4×3","5×3","Pause 90 Sek.","Schnell hoch, langsam runter."],["klimm","4× so viele, wie sauber gehen (2 in Reserve)","4× so viele, wie sauber gehen (1 in Reserve)","Pause 2 Min"],["dips","4×8","4×10","Pause 90 Sek."]]},{"t":"Boden","i":[["g_push","3×15","3×20","Pause 60 Sek."],["pu_dia","2×10","3×10","Pause 60 Sek."],["k_lsit","4×10 Sek.","4×15 Sek.","Pause 45 Sek."]]}]},"G17":{"kind":"G","name":"Oberkörper Supersatz","dur":"35 Min","when":"wenn wenig Zeit ist","rpe":"7–8","goal":"Zwei Übungen direkt hintereinander, dann erst Pause. Kurz, dicht und anstrengend.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_upper"]]},{"t":"Supersatz 1","i":[["kh_bank","4×8","4×8, schwerer","Direkt weiter"],["rud_kh","4×8 pro Seite","4×8 pro Seite, schwerer","Pause 90 Sek."]]},{"t":"Supersatz 2","i":[["schulter","3×8","3×8, schwerer","Direkt weiter"],["klimm","3×5","3×6","Pause 90 Sek."]]},{"t":"Supersatz 3","i":[["pu_dec","3×12","3×15","Direkt weiter"],["facepull","3×15","3×15","Pause 60 Sek."]]}]},"G18":{"kind":"G","name":"Core intensiv","dur":"20 Min","when":"jederzeit","rpe":"5–6","goal":"Med-Ball-Würfe, Pallof Press, Leg Raises und Planks. Kurz und anstrengend.","b":[{"t":"Core · 20 Min","i":[["medrot","4×6 pro Seite","4×8 pro Seite","Pause 45 Sek.","Jeder Wurf maximal schnell."],["pallof","3×12 pro Seite","3×12 pro Seite, schwerer","Pause 30 Sek."],["legraise","3×10","3×12","Pause 45 Sek."],["g_side","3×30 Sek. pro Seite","3×40 Sek. pro Seite","Pause 30 Sek."],["v_hollow","3×25 Sek.","3×35 Sek.","Pause 30 Sek."]]}]},"G19":{"kind":"G","name":"Sprinter-Schutz","dur":"25 Min","when":"nach dem Laufen","rpe":"4","goal":"Oberschenkelrückseite, Leiste, Waden und Sprunggelenk. Genau die Stellen, an denen sich Fußballer am häufigsten verletzen.","b":[{"t":"Aufwärmen · 3 Min","i":[["w_light"]]},{"t":"Schutz · 22 Min","i":[["nordic","3×4","3×5","Pause 90 Sek.","Nie direkt vor einem Sprinttag. Hast du länger als 2 Tage Muskelkater, mach beim nächsten Mal 2 Sätze."],["copenhagen","3×15 Sek. pro Seite, kurzer Hebel","3×20 Sek. pro Seite, kurzer Hebel","Pause 45 Sek."],["ham_slide","2×8","3×8","Pause 45 Sek."],["wade_solo","3×12 pro Seite","3×15 pro Seite","Pause 30 Sek."],["tib","2×20","2×25","Pause 30 Sek."],["einbein","2×40 Sek. pro Seite","2×40 Sek. pro Seite, Augen zu","Pause 20 Sek."]]}]},"G20":{"kind":"G","name":"Oberkörper zuhause","dur":"25 Min","when":"ohne Geräte","rpe":"6","goal":"Kräftiger Oberkörper ohne Geräte. Rucksack und Boden reichen.","b":[{"t":"Kraft · 25 Min","i":[["g_push","4×12","4×18","Pause 60 Sek."],["ruck_row","4×12","4×15","Pause 60 Sek."],["pu_pike","3×8","3×10","Pause 60 Sek."],["pu_dia","3×8","3×12","Pause 60 Sek."],["plank","3×45 Sek.","3×60 Sek.","Pause 30 Sek."]]}]},"G21":{"kind":"G","name":"Zweikampf-Kraft","dur":"30 Min","when":"nachmittags","rpe":"6","goal":"Stabil bleiben, wenn einer schiebt: tragen, drücken, Spannung halten. Kraft, die du im Zweikampf wirklich brauchst.","b":[{"t":"Aufwärmen · 4 Min","i":[["w_light"]]},{"t":"Zweikampf · 26 Min","i":[["farmer","4×30 m","4×40 m, schwerer","Pause 60 Sek."],["koffer","3×20 m pro Seite","3×30 m pro Seite","Pause 45 Sek."],["med_brust","4×6","4×8","Pause 60 Sek."],["sh_iso","3×15 Sek. pro Seite","3×20 Sek. pro Seite","Pause 30 Sek."],["v_bearcrawl","3×10 m","3×15 m","Pause 45 Sek."],["nacken","2×10 Sek. je Richtung","3×10 Sek. je Richtung","Pause 20 Sek."]]}]},"F14":{"kind":"F","name":"Erster Kontakt unter Druck","dur":"40 Min","when":"mit Wand","rpe":"5","goal":"Annehmen, wegdrehen, weiterspielen. Vor jedem Ball ein Schulterblick. Das entscheidet über Zeit oder Ballverlust.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Kontakt · 35 Min","i":[["f_half","4×8","5×8","Pause 60 Sek.","4 Mal links herum, 4 Mal rechts herum."],["f_aussen","4×6 pro Seite","4×8 pro Seite","Pause 60 Sek."],["f_hoch","3×8","4×8","Pause 60 Sek."],["f_scanann","3×8","4×8","Pause 60 Sek.","Sag vor jeder Annahme laut „links“ oder „rechts“."]]}]},"F15":{"kind":"F","name":"Enge Räume","dur":"35 Min","when":"mit 6 Markern","rpe":"5–6","goal":"Dribbeln, wo kein Platz ist: Croqueta, Sohlendrehung, enger Kasten. Kopf hoch und mutig bleiben.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Dribbling · 30 Min","i":[["f_kasten","6×30 Sek.","8×30 Sek.","Pause 30 Sek.","Höchstens zwei Fehler pro Runde."],["f_croq","4×8","5×8","Pause 45 Sek.","Beide Richtungen."],["f_sohle","3×6 pro Seite","4×6 pro Seite","Pause 45 Sek."],["f_dribble","4×30 Sek.","5×30 Sek.","Pause 30 Sek."]]}]},"F16":{"kind":"F","name":"Schuss aus der Distanz","dur":"40 Min","when":"mit Tor","rpe":"5","goal":"Tore aus der zweiten Reihe. Dein Schuss soll eine Waffe werden: 40 Abschlüsse mit Plan statt 100 ohne.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball"]]},{"t":"Abschluss · 33 Min","i":[["f_second","4×5","5×5","Pause 60 Sek.","Erst die Ecke wählen, dann anlaufen. Treffer zählen."],["f_schuss","3×6","3×6","Pause 60 Sek."],["f_volley","2×6","2×8","Pause 60 Sek."],["f_fin","8 Schüsse mit dem schwachen Fuß","10 Schüsse mit dem schwachen Fuß","Pause 30 Sek."]]}]},"F17":{"kind":"F","name":"Passfeuer","dur":"30 Min","when":"mit Wand","rpe":"5–6","goal":"Passtempo unter Müdigkeit. Sechs Runden, jede zählt. Das spürst du im Training sofort.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Passen · 25 Min","i":[["f_fire","6×60 Sek.","8×60 Sek.","Pause 45 Sek.","Schreib die Zahl der besten Runde auf."],["f_wall_l","3×40 Sek.","4×40 Sek.","Pause 45 Sek."],["f_gates","2×10","3×10","Pause 45 Sek.","Treffer zählen."]]}]},"F18":{"kind":"F","name":"Aufdrehen und Tempo mitnehmen","dur":"35 Min","when":"mit Wand und Platz","rpe":"6","goal":"Ball zwischen den Linien, aufdrehen, Raum mitnehmen, Pass.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball"]]},{"t":"Progression · 28 Min","i":[["f_half","3×8","4×8","Pause 60 Sek."],["f_carry","3×6","4×6","Pause 90 Sek.","Etwa 80 % Tempo, kein Vollsprint."],["f_croq","3×8","4×8","Pause 60 Sek."]]}]},"F19":{"kind":"F","name":"Technik-Challenge","dur":"30 Min","when":"mit Wand und 6 Markern","rpe":"4–5","goal":"Vier Rekorde, je drei Versuche. Trag jede Zahl ein. Beim nächsten Mal schlägst du sie.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_ball"]]},{"t":"Rekorde · 25 Min","i":[["f_rekw","3×60 Sek.","3×60 Sek.","Pause 90 Sek."],["f_rekj","3 Versuche","3 Versuche","Pause 60 Sek."],["f_rekz","2×10","2×10","Pause 60 Sek."],["f_rekd","3 Versuche","3 Versuche","Pause 90 Sek."]]}]},"F20":{"kind":"F","name":"Ball im Zimmer","dur":"15 Min","when":"zuhause","rpe":"2–3","goal":"Draußen ist alles gefroren? 15 Minuten Ballgefühl auf zwei Quadratmetern.","b":[{"t":"Ballgefühl · 15 Min","i":[["f_zimmer","6×45 Sek.","8×45 Sek.","Pause 15 Sek."],["f_touch","5×30 Sek.","5×40 Sek.","Pause 15 Sek."]]}]},"F21":{"kind":"F","name":"Vorbild lesen","dur":"20 Min","when":"auf dem Sofa","rpe":"1","goal":"Die Beine ruhen, der Kopf arbeitet. Schau dir an, was dein Vorbild macht, bevor der Ball kommt.","b":[{"t":"Schauen · 20 Min","i":[["f_idol","10 Min und 3 Notizen"],["f_zaehl","5 Min zählen"]]}]},"F22":{"kind":"F","name":"Mut-Training","dur":"10 Min","when":"abends","rpe":"1","goal":"Für Tage, an denen der Kopf bremst. Du legst vorher fest, was du nach einem Fehler tust.","b":[{"t":"Kopf · 10 Min","i":[["f_mut","1 Satz, dreimal laut"],["f_visual","3 Szenen"],["r_breath","10 Atemzüge"]]}]},"F24":{"kind":"F","name":"Wochen-Bilanz","dur":"10 Min","when":"abends","rpe":"1","goal":"Kurz ehrlich sein: Was ist besser, wo war ich bequem, was kommt als Nächstes?","b":[{"t":"Bilanz · 10 Min","i":[["f_bilanz","3 Fragen, je ein Satz"],["f_goals3","3 Ziele für die nächste Woche"]]}]},"R11":{"kind":"R","name":"Beweglichkeit Hüfte","dur":"20 Min","when":"nach dem Training","rpe":"2","goal":"Mehr Bewegung in Hüfte und Leiste. Das bringt dir längere Schritte und schnellere Drehungen.","b":[{"t":"Beweglichkeit · 20 Min","i":[["r_wgs","3×4 pro Seite","3×5 pro Seite"],["r_couch","2×45 Sek. pro Seite","2×60 Sek. pro Seite"],["r_coss","3×6 pro Seite","3×8 pro Seite","Pause 30 Sek."],["r_addr","2×8 pro Seite","2×10 pro Seite"],["r_squat","3×30 Sek.","3×45 Sek.","Pause 20 Sek."]]}]},"R12":{"kind":"R","name":"Abend-Routine","dur":"12 Min","when":"abends","rpe":"1–2","goal":"Zwölf Minuten für Hüfte, Beine und Schlaf. Klein genug, um sie nie auszulassen.","b":[{"t":"Locker machen · 12 Min","i":[["r_wgs","1×5 pro Seite","1×5 pro Seite"],["r_couch","1×45 Sek. pro Seite","1×60 Sek. pro Seite"],["r_ham","1×45 Sek. pro Seite","1×60 Sek. pro Seite"],["r_squat","2×30 Sek.","2×45 Sek."],["r_breath","10 Atemzüge","10 Atemzüge"]]}]},"R13":{"kind":"R","name":"Regeneration im Gym","dur":"30 Min","when":"nach dem Krafttraining oder am ruhigen Tag","rpe":"2","goal":"Locker bewegen, rollen, dehnen. Danach fühlst du dich besser als vorher.","b":[{"t":"Locker bewegen · 12 Min","i":[["r_bike","12 Min","15 Min","","Laufband oder Crosstrainer geht auch. Du musst dabei reden können."]]},{"t":"Rollen · 5 Min","i":[["r_roll","5 Min","5 Min","","Beine, Po und oberer Rücken."]]},{"t":"Lockern · 13 Min","i":[["r_hip","2×20 Sek. pro Seite","2×30 Sek. pro Seite"],["r_couch","1×45 Sek. pro Seite","1×60 Sek. pro Seite"],["r_ham","1×45 Sek. pro Seite","1×60 Sek. pro Seite"],["r_chest","2×30 Sek.","2×30 Sek."],["r_thor","1×8 pro Seite","1×10 pro Seite"],["r_breath","10 Atemzüge","10 Atemzüge"]]}]},"G50":{"kind":"G","name":"Knie und Schulter","dur":"14 Min","when":"nach dem Training","rpe":"2–3","goal":"Kräftigt Oberschenkel, Hüfte und die kleinen Muskeln der Schulter. Gedacht für Knie mit Osgood-Schlatter und für Schultern, die vorn ziehen.","wt":"Die Regel","warn":"Schmerz dabei und bis zum nächsten Morgen: höchstens 2 von 10. Ist es mehr, mach weniger Sätze oder lass die Übung weg. Zum Arzt oder zur Physio gehst du bei Schmerz in Ruhe oder nachts, bei Schwellung, Humpeln oder Taubheit, nach einem Sturz und wenn es nach zwei Wochen nicht besser ist.","b":[{"t":"Knie · 7 Min","i":[["k_press","1×40 Sek. pro Seite","1×60 Sek. pro Seite"],["v_wallsit","3×30 Sek.","3×45 Sek.","Pause 30 Sek.","Tut es mehr als 2 von 10 weh, setz dich höher."],["g_side","1×30 Sek. pro Seite","1×45 Sek. pro Seite","","Heb das obere Bein leicht an. Das kräftigt die Hüfte."],["k_quad","1×45 Sek. pro Seite","1×60 Sek. pro Seite"]]},{"t":"Schulter · 7 Min","i":[["s_exband","2×12 pro Seite","3×12 pro Seite","Pause 30 Sek.","Leichtes Band, langsam zurück."],["v_ytw","2×6","2×8","Pause 30 Sek.","Die Daumen zeigen zur Decke."],["v_scap","2×10","2×12","Pause 30 Sek."]]}]},"R14":{"kind":"R","name":"Knie und Schulter, ruhig","dur":"10 Min","when":"abends","rpe":"1–2","goal":"Halten, dehnen und locker bewegen. So bekommen Knie und Schulter jeden Tag etwas zu tun, ohne müde zu werden.","wt":"Die Regel","warn":"Schmerz dabei und bis zum nächsten Morgen: höchstens 2 von 10. Ist es mehr, mach weniger Sätze oder lass die Übung weg. Zum Arzt oder zur Physio gehst du bei Schmerz in Ruhe oder nachts, bei Schwellung, Humpeln oder Taubheit, nach einem Sturz und wenn es nach zwei Wochen nicht besser ist.","b":[{"t":"Knie · 5 Min","i":[["k_press","1×40 Sek. pro Seite","1×60 Sek. pro Seite"],["k_quad","1×45 Sek. pro Seite","1×60 Sek. pro Seite"],["r_ham","1×30 Sek. pro Seite","1×45 Sek. pro Seite"],["einbein","1×30 Sek. pro Seite","1×45 Sek. pro Seite"]]},{"t":"Schulter · 5 Min","i":[["s_isoaus","2×30 Sek. pro Seite","2×45 Sek. pro Seite"],["v_wallslide","2×8","2×10","Pause 20 Sek.","Nur so hoch, wie es angenehm ist."],["r_thor","1×6 pro Seite","1×8 pro Seite"]]}]},"G51":{"kind":"G","name":"Knie-Pflege","dur":"7 Min","when":"nach dem Training","rpe":"2–3","goal":"Kräftigt Oberschenkel und Hüfte. Gedacht für Knie mit Osgood-Schlatter, also Schmerzen am Knochen unter der Kniescheibe.","wt":"Die Regel","warn":"Schmerz dabei und bis zum nächsten Morgen: höchstens 2 von 10. Ist es mehr, mach weniger Sätze oder lass die Übung weg. Zum Arzt oder zur Physio gehst du bei Schmerz in Ruhe oder nachts, bei Schwellung, Humpeln oder Taubheit, nach einem Sturz und wenn es nach zwei Wochen nicht besser ist.","b":[{"t":"Knie · 7 Min","i":[["k_press","1×40 Sek. pro Seite","1×60 Sek. pro Seite"],["v_wallsit","3×30 Sek.","3×45 Sek.","Pause 30 Sek.","Tut es mehr als 2 von 10 weh, setz dich höher."],["g_side","1×30 Sek. pro Seite","1×45 Sek. pro Seite","","Heb das obere Bein leicht an. Das kräftigt die Hüfte."],["k_quad","1×45 Sek. pro Seite","1×60 Sek. pro Seite"]]}]},"R15":{"kind":"R","name":"Knie-Pflege, ruhig","dur":"5 Min","when":"abends","rpe":"1–2","goal":"Anspannen, dehnen und Gleichgewicht. Fast ohne Last für das Knie.","wt":"Die Regel","warn":"Schmerz dabei und bis zum nächsten Morgen: höchstens 2 von 10. Ist es mehr, mach weniger Sätze oder lass die Übung weg. Zum Arzt oder zur Physio gehst du bei Schmerz in Ruhe oder nachts, bei Schwellung, Humpeln oder Taubheit, nach einem Sturz und wenn es nach zwei Wochen nicht besser ist.","b":[{"t":"Knie · 5 Min","i":[["k_press","1×40 Sek. pro Seite","1×60 Sek. pro Seite"],["k_quad","1×45 Sek. pro Seite","1×60 Sek. pro Seite"],["r_ham","1×30 Sek. pro Seite","1×45 Sek. pro Seite"],["einbein","1×30 Sek. pro Seite","1×45 Sek. pro Seite"]]}]},"G52":{"kind":"G","name":"Schulter-Pflege","dur":"7 Min","when":"nach dem Training","rpe":"2–3","goal":"Kräftigt die kleinen Muskeln, die deine Schulter führen. Gut zum Vorbeugen und wenn es vorn leicht zieht.","wt":"Die Regel","warn":"Schmerz dabei und bis zum nächsten Morgen: höchstens 2 von 10. Ist es mehr, mach weniger Sätze oder lass die Übung weg. Zum Arzt oder zur Physio gehst du bei Schmerz in Ruhe oder nachts, bei Schwellung, Humpeln oder Taubheit, nach einem Sturz und wenn es nach zwei Wochen nicht besser ist.","b":[{"t":"Schulter · 7 Min","i":[["s_exband","2×12 pro Seite","3×12 pro Seite","Pause 30 Sek.","Leichtes Band, langsam zurück."],["v_ytw","2×6","2×8","Pause 30 Sek.","Die Daumen zeigen zur Decke."],["v_scap","2×10","2×12","Pause 30 Sek."]]}]},"R16":{"kind":"R","name":"Schulter-Pflege, ruhig","dur":"5 Min","when":"abends","rpe":"1–2","goal":"Halten und locker bewegen. Nichts davon soll wehtun.","wt":"Die Regel","warn":"Schmerz dabei und bis zum nächsten Morgen: höchstens 2 von 10. Ist es mehr, mach weniger Sätze oder lass die Übung weg. Zum Arzt oder zur Physio gehst du bei Schmerz in Ruhe oder nachts, bei Schwellung, Humpeln oder Taubheit, nach einem Sturz und wenn es nach zwei Wochen nicht besser ist.","b":[{"t":"Schulter · 5 Min","i":[["s_isoaus","2×30 Sek. pro Seite","2×45 Sek. pro Seite"],["v_wallslide","2×8","2×10","Pause 20 Sek.","Nur so hoch, wie es angenehm ist."],["r_thor","1×6 pro Seite","1×8 pro Seite"]]}]},"F30":{"kind":"F","name":"Fangen und Fallen","dur":"30 Min","when":"Wand und Rasen","rpe":"4–5","goal":"Sichere Hände und ein sauberes Abrollen. Damit gewinnst du Bälle und schonst Hüfte und Schulter.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Tor · 23 Min","i":[["p_fang","4×10","5×12","Pause 45 Sek."],["p_fall","3×5 pro Seite","4×5 pro Seite","Pause 60 Sek."],["p_reak","4×8","5×8","Pause 45 Sek."]]}]},"F31":{"kind":"F","name":"Beinarbeit und Reaktion","dur":"30 Min","when":"mit Tor oder Markern","rpe":"6","goal":"Schnelle Füße, richtiger Winkel, schnelle Hände. Kurz und mit voller Konzentration.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Tor · 23 Min","i":[["p_torbein","6×15 Sek.","8×15 Sek.","Pause 45 Sek."],["p_raus","2×5","3×5","Pause 60 Sek."],["p_reak","4×8","5×8","Pause 45 Sek."]]}]},"F32":{"kind":"F","name":"Mitspielen und eröffnen","dur":"35 Min","when":"Wand und Platz","rpe":"4–5","goal":"Ein Torwart, der mitspielt, ist ein Spieler mehr. Pässe, Abwürfe und Abstöße auf Ziele.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Ball · 28 Min","i":[["f_wand","3×60 Sek.","4×60 Sek.","Pause 45 Sek."],["p_abwurf","3×8","4×8","Pause 60 Sek.","Treffer zählen."],["f_gates","2×10","3×10","Pause 45 Sek."]]}]},"F33":{"kind":"F","name":"Stellen, drehen, durchlaufen","dur":"35 Min","when":"auf dem Platz, ausgeruht","rpe":"7","goal":"Den Stürmer stellen und trotzdem schneller am Ball sein. Kurze Wege mit vollem Tempo und voller Pause.","b":[{"t":"Aufwärmen · 10 Min","i":[["w_sprint","","",""]]},{"t":"Abwehr · 25 Min","i":[["p_schatten","4×30 Sek.","5×30 Sek.","Pause 45 Sek."],["p_dreh","6×1","8×1","Pause 60 Sek.","Nur solange du schnell bist."],["p_luft","3×5","4×5","Pause 60 Sek."]]}]},"F34":{"kind":"F","name":"Spielaufbau von hinten","dur":"35 Min","when":"Wand und Platz","rpe":"4–5","goal":"Öffnen, schauen, flach nach vorn spielen. Der erste gute Pass kommt oft von hinten.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Ball · 28 Min","i":[["p_aufbau","4×8","5×8","Pause 60 Sek."],["f_diag","3×5 pro Fuß","4×5 pro Fuß","Pause 60 Sek."],["f_gates","2×10","3×10","Pause 30 Sek.","Treffer zählen."]]}]},"F35":{"kind":"F","name":"Außenbahn rauf und runter","dur":"35 Min","when":"auf dem Platz, ausgeruht","rpe":"7","goal":"Hinterlaufen, flanken, zurück. Die Arbeit eines modernen Außenverteidigers in kurzen Runden.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Außenbahn · 28 Min","i":[["p_hinter","2×5","3×5","Pause 90 Sek."],["p_flanke","3×5","3×6","Pause 60 Sek."],["p_schatten","3×30 Sek.","4×30 Sek.","Pause 45 Sek."]]}]},"F36":{"kind":"F","name":"1 gegen 1 und Flanke","dur":"35 Min","when":"auf dem Platz","rpe":"6","goal":"Mutig auf den Gegner zu, Tempo wechseln, Ball in die Mitte. Beide Seiten zählen.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Flügel · 28 Min","i":[["p_eins","4×6","5×6","Pause 60 Sek."],["p_flanke","3×6","4×6","Pause 60 Sek."],["f_croq","2×8","3×8","Pause 45 Sek."]]}]},"F37":{"kind":"F","name":"Innen ziehen und treffen","dur":"35 Min","when":"mit Tor oder Wand","rpe":"5–6","goal":"Vom Flügel zum Abschluss: vorbei, ein Blick, langes Eck.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Abschluss · 28 Min","i":[["p_innen","4×5","5×5","Pause 60 Sek.","Treffer zählen."],["p_eins","2×6","3×6","Pause 60 Sek."],["f_fin","2×8","3×8","Pause 45 Sek."]]}]},"F38":{"kind":"F","name":"Abschluss wie im Spiel","dur":"35 Min","when":"mit Tor oder Wand","rpe":"5–6","goal":"Wenig Zeit, wenig Kontakte, klare Ecke. So fallen Tore im Spiel wirklich.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Abschluss · 28 Min","i":[["p_ruecken","4×5","5×5","Pause 60 Sek."],["p_direkt","3×6","4×6","Pause 60 Sek.","Treffer zählen."],["f_volley","2×6","3×6","Pause 45 Sek."]]}]},"F39":{"kind":"F","name":"Laufwege in die Tiefe","dur":"30 Min","when":"auf dem Platz, ausgeruht","rpe":"7","goal":"Der richtige Weg macht dich frei, bevor der Pass kommt. Wenige Läufe, alle mit vollem Tempo.","b":[{"t":"Aufwärmen · 10 Min","i":[["w_sprint","","",""]]},{"t":"Tiefe · 20 Min","i":[["p_tiefe","2×5","3×5","Pause 90 Sek.","Nach jedem Lauf langsam zurückgehen."],["f_ballsprint","4×15 m","5×15 m","Pause 60 Sek."],["f_fin","8 Schüsse","10 Schüsse","Pause 30 Sek."]]}]},"F40":{"kind":"F","name":"Verlagern und absichern","dur":"35 Min","when":"Wand und Platz","rpe":"5","goal":"Du bist die Schaltstelle: Ball sichern, Seite wechseln, danach sofort wieder richtig stehen.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Zentrum · 28 Min","i":[["p_verl","4×6","5×6","Pause 60 Sek."],["f_scanann","3×8","4×8","Pause 60 Sek.","Vor jeder Annahme Schulterblick."],["p_schatten","2×30 Sek.","3×30 Sek.","Pause 45 Sek."]]}]},"F41":{"kind":"F","name":"Zwischen den Linien","dur":"35 Min","when":"Wand und Platz","rpe":"5–6","goal":"Aufdrehen, Lücke sehen, letzter Pass oder Schuss. Genau dafür stehst du dort.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Offensive · 28 Min","i":[["f_half","3×8","4×8","Pause 60 Sek."],["p_letzt","4×6","5×6","Pause 60 Sek.","Treffer zählen."],["f_second","3×5","4×5","Pause 60 Sek."]]}]},"F42":{"kind":"F","name":"Von Strafraum zu Strafraum","dur":"35 Min","when":"Wand und Platz, ausgeruht","rpe":"7","goal":"Aufdrehen, Raum mitnehmen, spät in den Strafraum. Laufstark und trotzdem sauber am Ball.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Zentrum · 28 Min","i":[["f_half","3×8","4×8","Pause 60 Sek."],["f_carry","3×5","4×5","Pause 90 Sek.","Etwa 80 % Tempo."],["f_late","2×5","3×5","Pause 90 Sek."]]}]},"F43":{"kind":"F","name":"Torwart allein","dur":"30 Min","when":"auf Rasen","rpe":"6","goal":"Für Tage ohne Wand und ohne Partner: Füße, Winkel, Absprung und sauberes Fallen.","b":[{"t":"Aufwärmen · 7 Min","i":[["w_ball","","",""]]},{"t":"Tor · 23 Min","i":[["p_torbein","6×15 Sek.","8×15 Sek.","Pause 45 Sek."],["p_raus","2×5","3×5","Pause 60 Sek."],["p_luft","3×5","4×5","Pause 60 Sek."],["p_fall","2×5 pro Seite","3×5 pro Seite","Pause 60 Sek."]]}]},"G30":{"kind":"G","name":"Dauerlauf locker","dur":"25 Min","when":"draußen","rpe":"4–5","goal":"Die Grundlage für 90 Minuten. Locker genug, dass du dabei reden kannst.","b":[{"t":"Lauf · 25 Min","i":[["l_dauer","20 Min","25 Min",""],["w_stat","","",""]]}]},"G31":{"kind":"G","name":"30/30-Intervalle","dur":"30 Min","when":"draußen, ausgeruht","rpe":"7–8","goal":"Ausdauer wie im Spiel: schnell, kurz erholen, wieder schnell. Die Uhr sagt dir jeden Wechsel an.","b":[{"t":"Lauf · 30 Min","i":[["l_3030","2 Serien, je 8×30/30","2 Serien, je 8×30/30",""]]}]},"G32":{"kind":"G","name":"Pyramide","dur":"25 Min","when":"draußen, ausgeruht","rpe":"7","goal":"Fünf Läufe, die länger und wieder kürzer werden. Gut für Kopf und Tempogefühl.","b":[{"t":"Lauf · 25 Min","i":[["l_pyr","1-2-3-2-1 Min","1-2-3-2-1 Min",""]]}]},"G33":{"kind":"G","name":"Pendelläufe","dur":"25 Min","when":"auf dem Platz, ausgeruht","rpe":"7–8","goal":"Abbremsen, drehen, antreten. Das kostet im Spiel die meiste Kraft.","b":[{"t":"Lauf · 25 Min","i":[["l_pendel","3 Serien, je 6×15/15","3 Serien, je 6×15/15",""]]}]},"G34":{"kind":"G","name":"Beine ohne Geräte","dur":"30 Min","when":"überall","rpe":"5–6","goal":"Starke Beine nur mit deinem Körper. Langsam runter, kräftig hoch.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_light","","",""]]},{"t":"Beine · 25 Min","i":[["v_squat","3×12","3×15","Pause 60 Sek."],["v_splitsq","3×8 pro Seite","3×10 pro Seite","Pause 60 Sek."],["v_walkout","3×5","3×8","Pause 60 Sek."],["v_sidelunge","2×8 pro Seite","3×8 pro Seite","Pause 45 Sek."],["wade_solo","2×12 pro Seite","3×12 pro Seite","Pause 30 Sek."]]}]},"G35":{"kind":"G","name":"Ganzkörper ohne Geräte","dur":"30 Min","when":"überall","rpe":"5–6","goal":"Einmal alles: Beine, Druck, Zug, Rumpf. Ein Rucksack mit Büchern reicht als Gewicht.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_light","","",""]]},{"t":"Kraft · 25 Min","i":[["v_squat","3×12","3×15","Pause 45 Sek."],["g_push","3×8","3×12","Pause 60 Sek."],["ruck_row","3×12","3×15","Pause 60 Sek."],["g_bridge","2×10 pro Seite","3×10 pro Seite","Pause 45 Sek."],["g_side","2×20 Sek. pro Seite","3×25 Sek. pro Seite","Pause 30 Sek."]]}]},"G36":{"kind":"G","name":"Core kurz","dur":"12 Min","when":"überall","rpe":"4","goal":"Zwölf Minuten für einen festen Rumpf. Passt vor oder nach fast jedes Training.","b":[{"t":"Rumpf · 12 Min","i":[["v_hollow","3×20 Sek.","3×30 Sek.","Pause 30 Sek."],["g_side","2×20 Sek. pro Seite","2×30 Sek. pro Seite","Pause 20 Sek."],["v_revcrunch","2×10","3×10","Pause 30 Sek."],["g_deadbug","2×8 pro Seite","2×10 pro Seite","Pause 30 Sek."]]}]},"G37":{"kind":"G","name":"Sprungkraft","dur":"25 Min","when":"Rasen oder Halle, ausgeruht","rpe":"7","goal":"Höher springen, schneller antreten. Wenige Sprünge, jeder mit voller Kraft und weicher Landung.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_sprint","","",""]]},{"t":"Sprünge · 17 Min","i":[["pogo","3×12","3×15","Pause 60 Sek."],["sidehop","2×6 pro Seite","3×6 pro Seite","Pause 60 Sek."],["v_st_streck","2×4","3×4","Pause 90 Sek."],["p_luft","2×5","3×5","Pause 60 Sek."]]}]},"G38":{"kind":"G","name":"Starts aus allen Lagen","dur":"25 Min","when":"auf dem Platz, ausgeruht","rpe":"7","goal":"Im Spiel startest du selten aus dem Stand. Acht Starts, jeder mit vollem Tempo, dazwischen volle Pause.","b":[{"t":"Aufwärmen · 10 Min","i":[["w_sprint","","",""]]},{"t":"Starts · 15 Min","i":[["v_st_knie","2×10 m","3×10 m","Pause 60 Sek."],["v_st_bauch","2×10 m","3×10 m","Pause 60 Sek."],["v_st_dreh","2×10 m","3×10 m","Pause 60 Sek."],["v_sprint15","2×15 m","3×15 m","Pause 90 Sek."]]}]},"G40":{"kind":"G","name":"Knöchel stark","dur":"12 Min","when":"überall","rpe":"3","goal":"Stabile Sprunggelenke für Drehungen, Landungen und schlechte Plätze.","b":[{"t":"Knöchel · 12 Min","i":[["einbein","2×40 Sek. pro Seite","3×40 Sek. pro Seite","Pause 20 Sek."],["wade_solo","2×12 pro Seite","3×12 pro Seite","Pause 30 Sek."],["tib","2×15","2×20","Pause 30 Sek."],["kniewand","2×8 pro Seite","2×10 pro Seite","Pause 20 Sek."]]}]},"G41":{"kind":"G","name":"Knie stabil","dur":"15 Min","when":"überall","rpe":"3–4","goal":"Kräftige Muskeln rund ums Knie und eine saubere Beinachse. Das Knie fällt nie nach innen.","b":[{"t":"Knie · 15 Min","i":[["v_wallsit","2×30 Sek.","3×40 Sek.","Pause 45 Sek."],["v_splitsq","2×8 pro Seite","3×8 pro Seite","Pause 45 Sek.","Langsam und kontrolliert."],["v_glute","2×12","3×12","Pause 30 Sek."],["v_kniehub","2×30 Sek. pro Seite","2×40 Sek. pro Seite","Pause 20 Sek."]]}]},"G42":{"kind":"G","name":"Oberschenkel schützen","dur":"15 Min","when":"überall, nicht vor Sprints","rpe":"4","goal":"Die Rückseite der Oberschenkel reißt bei Fußballern am häufigsten. Hier machst du sie belastbar.","b":[{"t":"Rückseite · 15 Min","i":[["v_walkout","2×5","3×6","Pause 45 Sek."],["ham_slide","2×6","3×8","Pause 60 Sek."],["hambruecke","2×20 Sek. pro Seite","2×30 Sek. pro Seite","Pause 30 Sek."],["v_hinge","2×10","2×12","Pause 30 Sek."]]}]},"G43":{"kind":"G","name":"Leiste und Hüfte","dur":"15 Min","when":"überall","rpe":"3–4","goal":"Schützt bei Pässen, Schüssen und schnellen Drehungen.","b":[{"t":"Leiste · 15 Min","i":[["copenhagen","2×12 Sek. pro Seite, kurzer Hebel","3×15 Sek. pro Seite, kurzer Hebel","Pause 30 Sek."],["add_squeeze","3×15 Sek.","3×20 Sek.","Pause 30 Sek."],["v_legside","2×12 pro Seite","2×15 pro Seite","Pause 30 Sek."],["v_sidelunge","2×6 pro Seite","2×8 pro Seite","Pause 45 Sek."]]}]},"G44":{"kind":"G","name":"Rücken stark","dur":"12 Min","when":"überall","rpe":"3","goal":"Ein fester Rücken hält im Zweikampf und nach langem Sitzen in der Schule.","b":[{"t":"Rücken · 12 Min","i":[["g_bird","2×8 pro Seite","3×8 pro Seite","Pause 20 Sek."],["v_diag","2×8 pro Seite","2×10 pro Seite","Pause 30 Sek."],["g_deadbug","2×8 pro Seite","2×10 pro Seite","Pause 30 Sek."],["g_side","2×20 Sek. pro Seite","2×30 Sek. pro Seite","Pause 20 Sek."]]}]},"G45":{"kind":"G","name":"Schulter stabil","dur":"12 Min","when":"überall","rpe":"3","goal":"Stabile Schultern für Zweikämpfe, Einwürfe und Paraden.","b":[{"t":"Schulter · 12 Min","i":[["v_ytw","2×6","3×6","Pause 30 Sek."],["v_scap","2×10","3×10","Pause 30 Sek."],["v_exrot","2×12 pro Seite","2×15 pro Seite","Pause 20 Sek."],["v_taps","2×8 pro Seite","3×8 pro Seite","Pause 30 Sek."]]}]},"T1":{"kind":"T","name":"Fitness-Check","dur":"35 Min","when":"alle vier bis sechs Wochen","rpe":"6","goal":"Vier Werte, die dir zeigen, ob du besser wirst. Trag sie ein und mach denselben Test in ein paar Wochen noch einmal.","b":[{"t":"Aufwärmen · 8 Min","i":[["w_ball","","",""]]},{"t":"Tests · 27 Min","i":[["f_rekw","2×60 Sek.","2×60 Sek.","Pause 60 Sek.","Der bessere Wert zählt."],["f_rekj","3 Versuche","3 Versuche","Pause 30 Sek."],["g_push","1× so viele, wie sauber gehen","1× so viele, wie sauber gehen","Pause 3 Min"],["t_lauf","12 Min","12 Min","","Schreib auf, wie weit du gekommen bist."]]}]},"G22":{"kind":"G","name":"Brust, sanft zur Schulter","dur":"45 Min","when":"im Gym","rpe":"6–7","goal":"Brust und Trizeps ohne Dips und ohne Langhantel. Kurzhanteln lassen der Schulter mehr Platz.","b":[{"t":"Aufwärmen · 5 Min","i":[["w_upper","","",""]]},{"t":"Kraft · 40 Min","i":[["kh_bank","3×8–10","4×8","Pause 90 Sek.","Handflächen zueinander, Oberarme nur bis auf Höhe der Bank."],["butterfly","3×12","4×12","Pause 60 Sek."],["g_push","2×10","3×12","Pause 60 Sek."],["facepull","3×15","4×15","Pause 60 Sek."],["trizeps","3×12","4×12","Pause 60 Sek."],["pallof","2×10 pro Seite","3×10 pro Seite","Pause 45 Sek."]]}]},"R17":{"kind":"R","name":"Beweglichkeit Beine","dur":"25 Min","when":"nach dem Training oder an freien Tagen","rpe":"2","goal":"Längere Schritte, tiefere Hüfte, schnellere Drehungen. Zweimal pro Woche merkst du nach ein paar Wochen den Unterschied.","b":[{"t":"Beweglichkeit · 25 Min","i":[["r_wgs","2×5 pro Seite","3×5 pro Seite"],["r_addr","2×8 pro Seite","3×8 pro Seite"],["r_coss","2×6 pro Seite","3×6 pro Seite","Pause 30 Sek."],["r_hflex","2×45 Sek. pro Seite","2×60 Sek. pro Seite"],["r_ham","2×45 Sek. pro Seite","2×60 Sek. pro Seite"],["r_calf","1×45 Sek. pro Seite","2×45 Sek. pro Seite"],["r_squat","2×30 Sek.","3×40 Sek.","Pause 20 Sek."]]}]},"R18":{"kind":"R","name":"Beweglichkeit ganzer Körper","dur":"20 Min","when":"abends oder an freien Tagen","rpe":"2","goal":"Einmal alles lösen: Rücken, Brust, Schultern, Hüfte und Beine. Gut nach dem Gym und nach langem Sitzen.","b":[{"t":"Beweglichkeit · 20 Min","i":[["r_cat","8 Mal","10 Mal"],["r_thor","2×6 pro Seite","2×8 pro Seite"],["r_chest","2×30 Sek. pro Seite","2×45 Sek. pro Seite"],["r_wgs","2×4 pro Seite","2×6 pro Seite"],["r_hip","2×30 Sek. pro Seite","2×45 Sek. pro Seite"],["r_ham","1×45 Sek. pro Seite","2×45 Sek. pro Seite"],["r_breath","8 Atemzüge","10 Atemzüge"]]}]}},"MET":{"G1":{"i":7.5,"h":1,"lg":1,"g":"Kraft","rq":"gym","ma":17},"G2":{"i":7,"g":"Kraft","rq":"gym","ma":17},"G3":{"i":7,"g":"Kraft","rq":"gym","ma":17},"G4":{"i":6.5,"h":1,"sp":1,"g":"Tempo und Sprung","rq":"gym","ma":15},"G5":{"i":3.5,"g":"Schutz und Rumpf","rq":"gym","ma":15},"G6":{"i":6,"g":"Kraft","rq":"gym","ma":15},"G7":{"i":5,"g":"Kraft","rq":"gym","ma":15},"G8":{"i":7,"h":1,"sp":1,"g":"Tempo und Sprung"},"G9":{"i":3,"g":"Schutz und Rumpf","e":1},"G10":{"i":3.5,"g":"Schutz und Rumpf","e":1},"G11":{"i":6,"g":"Kraft","rq":"gym","ma":15},"G12":{"i":8,"g":"Kraft","rq":"gym","ma":17},"G13":{"i":6,"g":"Kraft","rq":"gym","ma":15},"F1":{"i":4.5,"g":"Technik","rq":"wall"},"F2":{"i":7,"h":1,"sp":1,"g":"Tempo und Spiel"},"F3":{"i":3.5,"g":"Spielverständnis","rq":"wall"},"F4":{"i":7.5,"h":1,"sp":1,"g":"Tempo und Spiel"},"F5":{"i":5.5,"g":"Technik"},"F6":{"i":3.5,"g":"Technik","e":1},"F7":{"i":4,"g":"Technik","e":1,"rq":"wall"},"F8":{"i":4,"g":"Technik","e":1,"rq":"wall"},"F9":{"i":3,"g":"Spielverständnis","e":1,"rq":"wall"},"F10":{"i":1.5,"g":"Kopf","e":1},"F11":{"i":1,"g":"Kopf","e":1},"F12":{"i":5,"g":"Technik","e":1},"F13":{"i":5,"g":"Technik","rq":"wall"},"R1":{"i":2.5,"g":"Bewegen"},"R2":{"i":1.5,"g":"Beweglichkeit","e":1},"R3":{"i":2,"g":"Bewegen","e":1},"R4":{"i":2.5,"g":"Bewegen","e":1},"R5":{"i":1.5,"g":"Beweglichkeit","e":1},"R6":{"i":1.5,"g":"Beweglichkeit","e":1},"R7":{"i":1,"g":"Runterfahren","e":1},"R8":{"i":2,"g":"Beweglichkeit","e":1},"R9":{"i":2,"g":"Beweglichkeit","e":1},"R10":{"i":1.5,"g":"Runterfahren","e":1},"M1":{"i":6,"g":"Team und Check"},"M2":{"i":8,"h":1,"sp":1,"lg":1,"g":"Team und Check"},"V1":{"i":3.5,"g":"Ausdauer"},"V2":{"i":3.5,"g":"Ausdauer"},"V3":{"i":1.5,"g":"Bewegen"},"V4":{"i":6,"h":1,"g":"Ausdauer"},"V5":{"i":6.5,"h":1,"g":"Ausdauer"},"V6":{"i":6.5,"h":1,"g":"Ausdauer"},"V7":{"i":7.5,"h":1,"sp":1,"g":"Tempo und Sprung"},"V8":{"i":7.5,"h":1,"sp":1,"g":"Tempo und Sprung"},"V9":{"i":8,"h":1,"sp":1,"g":"Tempo und Sprung"},"V10":{"i":8.5,"h":1,"sp":1,"g":"Tempo und Sprung"},"V11":{"i":4.5,"g":"Schutz und Rumpf"},"V12":{"i":6,"g":"Kraft"},"V13":{"i":5,"g":"Kraft"},"G14":{"i":7,"g":"Kraft","rq":"gym","ma":15},"G15":{"i":6.5,"g":"Kraft","rq":"gym","ma":15},"G16":{"i":7,"g":"Kraft","rq":"bar","ma":15},"G17":{"i":7.5,"g":"Kraft","rq":"gym","ma":17},"G18":{"i":5.5,"g":"Schutz und Rumpf","e":1,"rq":"gym","ma":15},"G19":{"i":4,"g":"Schutz und Rumpf","e":1},"G20":{"i":6,"g":"Kraft","e":1},"G21":{"i":6,"g":"Kraft","rq":"gym","ma":15},"F14":{"i":5,"g":"Technik","rq":"wall"},"F15":{"i":5.5,"g":"Technik"},"F16":{"i":5,"g":"Technik"},"F17":{"i":5.5,"g":"Technik","rq":"wall"},"F18":{"i":6,"g":"Tempo und Spiel","rq":"wall"},"F19":{"i":4.5,"g":"Technik","rq":"wall"},"F20":{"i":2.5,"g":"Technik","e":1},"F21":{"i":1,"g":"Kopf","e":1},"F22":{"i":1,"g":"Kopf","e":1},"F24":{"i":1,"g":"Kopf","e":1},"R11":{"i":2,"g":"Beweglichkeit","e":1},"R12":{"i":1.5,"g":"Beweglichkeit","e":1},"R13":{"i":2,"g":"Bewegen","rq":"gym","ma":15},"G50":{"i":2,"g":"Schutz und Rumpf","e":1},"R14":{"i":1.5,"g":"Beweglichkeit","e":1},"G51":{"i":2,"g":"Schutz und Rumpf","e":1},"R15":{"i":1.5,"g":"Beweglichkeit","e":1},"G52":{"i":2,"g":"Schutz und Rumpf","e":1},"R16":{"i":1.5,"g":"Beweglichkeit","e":1},"F30":{"i":4.5,"g":"Deine Position","ps":["tw"],"rq":"wall"},"F31":{"i":6,"g":"Deine Position","ps":["tw"],"rq":"wall"},"F32":{"i":4.5,"g":"Deine Position","ps":["tw"],"rq":"wall"},"F33":{"i":6.5,"h":1,"sp":1,"g":"Deine Position","ps":["iv","av"]},"F34":{"i":4.5,"g":"Deine Position","ps":["iv","av","dm"],"rq":"wall"},"F35":{"i":6.5,"h":1,"sp":1,"g":"Deine Position","ps":["av"]},"F36":{"i":6,"g":"Deine Position","ps":["fl","av"]},"F37":{"i":5.5,"g":"Deine Position","ps":["fl"]},"F38":{"i":5.5,"g":"Deine Position","ps":["st"],"rq":"wall"},"F39":{"i":7,"h":1,"sp":1,"g":"Deine Position","ps":["st","fl"]},"F40":{"i":5,"g":"Deine Position","ps":["dm","zm"],"rq":"wall"},"F41":{"i":5.5,"g":"Deine Position","ps":["om","zm"],"rq":"wall"},"F42":{"i":6.5,"h":1,"g":"Deine Position","ps":["zm"],"rq":"wall"},"F43":{"i":6,"g":"Deine Position","ps":["tw"]},"G30":{"i":4.5,"g":"Ausdauer","e":1},"G31":{"i":7.5,"h":1,"g":"Ausdauer"},"G32":{"i":7,"h":1,"g":"Ausdauer"},"G33":{"i":7.5,"h":1,"sp":1,"g":"Ausdauer"},"G34":{"i":5.5,"g":"Kraft","e":1},"G35":{"i":5.5,"g":"Kraft","e":1},"G36":{"i":4,"g":"Schutz und Rumpf","e":1},"G37":{"i":6.5,"h":1,"sp":1,"g":"Tempo und Sprung"},"G38":{"i":7,"h":1,"sp":1,"g":"Tempo und Sprung"},"G40":{"i":3,"g":"Schutz und Rumpf","e":1,"ar":"kn"},"G41":{"i":3.5,"g":"Schutz und Rumpf","e":1,"ar":"kr"},"G42":{"i":3.5,"g":"Schutz und Rumpf","e":1,"ar":"os"},"G43":{"i":3.5,"g":"Schutz und Rumpf","e":1,"ar":"le"},"G44":{"i":3,"g":"Schutz und Rumpf","e":1,"ar":"ru"},"G45":{"i":3,"g":"Schutz und Rumpf","e":1,"ar":"sc"},"T1":{"i":6,"g":"Team und Check","rq":"wall"},"G22":{"i":6.5,"g":"Kraft","rq":"gym","ma":15},"R17":{"i":2,"g":"Beweglichkeit","e":1},"R18":{"i":2,"g":"Beweglichkeit","e":1}},"BU":{"belastung":{"n":"Belastung","c":"var(--be)","t":"var(--be-t)","d":"var(--be-d)","g":"var(--be-g)","ic":"gauge","s":"Check-in, Wochenlast","coach":"belastung","job":"Hier siehst du, wie viel dein Körper verträgt."},"athletik":{"n":"Athletik","c":"var(--at)","t":"var(--at-t)","d":"var(--at-d)","g":"var(--at-g)","ic":"dumbbell","s":"Kraft, Tempo, Schutz","coach":"athletik","job":"Kraft, Schnelligkeit und Verletzungsschutz."},"taktik":{"n":"Technik & Taktik","c":"var(--ta)","t":"var(--ta-t)","d":"var(--ta-d)","g":"var(--ta-g)","ic":"ball","s":"Ball, Kopf, Position","coach":"taktik","job":"Ballgefühl, Spielverständnis und alles für deine Position."},"regen":{"n":"Regeneration","c":"var(--re)","t":"var(--re-t)","d":"var(--re-d)","g":"var(--re-g)","ic":"leaf","s":"Erholen und lockern","coach":"belastung","job":"Erholung ist Training. Einfache Einheiten für lockere Beine und einen ruhigen Kopf."},"einheiten":{"n":"Einheiten","c":"var(--ei)","t":"var(--ei-t)","d":"var(--ei-d)","g":"var(--ei-g)","ic":"list","s":"Alles an einem Ort","coach":"uebung","job":"Alle Einheiten und Übungen an einem Ort. Dein Übungs-Coach erklärt sie dir."},"berater":{"n":"Berater","c":"var(--bt)","t":"var(--bt-t)","d":"var(--bt-d)","g":"var(--bt-g)","ic":"tv","s":"Rückblick am Abend","coach":"berater","job":"Er kommt, wenn dein Tag fertig ist: kurzer Rückblick und eine Aufgabe für den Abend."}},"BUS":["belastung","athletik","taktik","regen"],"BUX":["einheiten","berater"],"OFF":{"F":"taktik","G":"athletik","R":"regen","M":"belastung","T":"belastung"},"GR":{"athletik":["Kraft","Tempo und Sprung","Ausdauer","Schutz und Rumpf"],"taktik":["Deine Position","Technik","Kopf","Spielverständnis","Tempo und Spiel"],"regen":["Bewegen","Beweglichkeit","Runterfahren"],"belastung":["Team und Check"]},"VAR":[{"n":"Brust","l":["G12","G14","G2","G17","G20","G22"]},{"n":"Rücken und Zug","l":["G3","G15","G16","G17"]},{"n":"Schulter und Arme","l":["G13","G17","G20"]},{"n":"Rumpf","l":["G18","G9","G5","G36"]},{"n":"Schutz","l":["G19","G10","G5","G40","G41","G42","G43","G44","G45"]},{"n":"Erster Kontakt","l":["F14","F1","F7","F9","F20"]},{"n":"Dribbling","l":["F15","F18","F6","F20"]},{"n":"Passspiel","l":["F17","F7","F8","F5"]},{"n":"Abschluss","l":["F16","F12","F5","F38","F37"]},{"n":"Challenge","l":["F19","F6","F20"]},{"n":"Kopf","l":["F21","F22","F10","F11","F24"]},{"n":"Beweglichkeit","l":["R17","R18","R12","R11","R5","R2","R9","R6","R10"]},{"n":"Erholung","l":["R3","R1","R4","R8","R13"]},{"n":"Knie und Schulter","l":["G50","R14"]},{"n":"Knie","l":["G51","R15"]},{"n":"Schulter","l":["G52","R16"]},{"n":"Ausdauer","l":["G31","G32","G33","G30"]},{"n":"Beine","l":["G1","G7","G34"]},{"n":"Ganzkörper","l":["G11","G35"]},{"n":"Tor","l":["F30","F31","F32","F43"]},{"n":"Schnell","l":["F2","G8","G38","G37"]}],"AMP":{"q":[{"t":"Wie hast du geschlafen?","o":[["Mehr als 8 Stunden",0],["6 bis 8 Stunden",1],["Weniger als 6 Stunden",2]]},{"t":"Wie fühlen sich die Beine an?","o":[["Frisch",0],["Etwas schwer",1],["Sehr schwer oder starker Muskelkater",2]]},{"t":"Wie sind Energie und Lust?","o":[["Gut",0],["Mittel",1],["Schlecht",2]]},{"t":"Hast du Schmerzen?","o":[["Keine",0],["Leicht (1 bis 2 von 10)",1],["Spürbar (3 oder mehr von 10)",3]]},{"t":"Bist du gesund?","o":[["Ja",0],["Leichter Schnupfen",1],["Fieber, Husten oder Gliederschmerzen",3]]}]},"EXM":{"bank":["br","g"],"schraeg":["br","g"],"dips":["br","s"],"butterfly":["br","g"],"kh_bank":["br","g"],"med_brust":["br","g"],"g_push":["br",""],"pu_dec":["br",""],"pu_dia":["br",""],"pu_knie":["br",""],"v_scap":["br",""],"v_isopalm":["br",""],"latzug":["ru","g"],"rudern":["ru","g"],"klimm":["ru","s"],"rud_kh":["ru","g"],"cmup":["ru","s"],"mutrans":["ru","sA"],"ruck_row":["ru",""],"v_superman":["ru",""],"v_swimmer":["ru",""],"v_snowangel":["ru",""],"v_diag":["ru",""],"schulter":["sg","g"],"seitheben":["sg","g"],"facepull":["sg","g"],"pu_pike":["sg",""],"v_ytw":["sg",""],"v_taps":["sg",""],"v_wallslide":["sg",""],"v_exrot":["sg",""],"sh_iso":["sg",""],"s_exband":["sg",""],"s_isoaus":["sg",""],"bizeps":["am","g"],"trizeps":["am","g"],"hammer":["am","g"],"tri_ueber":["am","g"],"v_triceppush":["am",""],"beinpresse":["be","gl"],"beinbeuger":["be","gl"],"beinstrecker":["be","gl"],"bss":["be","gl"],"nordic":["be","l"],"stepup":["be","gl"],"v_squat":["be","l"],"v_splitsq":["be","l"],"v_sidelunge":["be","l"],"v_wallsit":["be","l"],"v_walkout":["be","l"],"v_stepup":["be","l"],"v_hinge":["be","l"],"g_split":["be","l"],"ham_slide":["be","l"],"hambruecke":["be","l"],"hipthrust":["po","gl"],"g_bridge":["po",""],"v_glute":["po",""],"v_beckenhalt":["po",""],"v_legside":["po",""],"wade":["wa","g"],"wade_sitz":["wa","g"],"wade_solo":["wa",""],"tib":["wa",""],"pallof":["co","g"],"plank":["co",""],"legraise":["co","s"],"medrot":["co","g"],"g_side":["co",""],"v_hollow":["co",""],"v_revcrunch":["co",""],"v_mclimb":["co",""],"v_russian":["co",""],"g_deadbug":["co",""],"g_bird":["co",""],"k_lsit":["co","s"],"v_downdog":["co",""],"v_bearcrawl":["co",""],"koffer":["co","g"],"farmer":["co","g"],"medslam":["xp","g"],"boxjump":["xp","gj"],"pogo":["xp","j"],"sidehop":["xp","j"],"k_press":["sc",""],"copenhagen":["sc",""],"add_squeeze":["sc",""],"einbein":["sc",""],"eversion":["sc","g"],"kniewand":["sc",""],"v_kniehub":["sc",""],"nacken":["sc",""],"k_quad":["re",""],"r_bike":["re","g"],"r_band":["re","g"],"r_walk":["re",""],"r_swim":["re",""],"r_roll":["re",""],"r_hip":["re",""],"r_couch":["re",""],"r_hflex":["re",""],"r_ham":["re",""],"r_calf":["re",""],"r_chest":["re",""],"r_thor":["re",""],"r_neck":["re",""],"r_cat":["re",""],"r_wgs":["re",""],"r_coss":["re",""],"r_addr":["re",""],"r_squat":["re",""],"r_ankle":["re",""],"r_breath":["re",""],"r_flow":["re",""],"l_dauer":["la",""],"f_wand":["ba","w"],"f_scanann":["ba","w"],"f_half":["ba","w"],"f_aussen":["ba","w"],"f_fire":["ba","w"],"f_wall_l":["ba","w"],"f_scanwand":["ba","w"],"f_dribble":["ba",""],"f_gates":["ba",""],"f_jong":["ba",""],"f_diag":["ba",""],"f_schuss":["ba",""],"f_fin":["ba",""],"f_second":["ba",""],"f_volley":["ba",""],"f_hoch":["ba",""],"f_croq":["ba",""],"f_kasten":["ba",""],"f_sohle":["ba",""],"f_touch":["ba",""],"f_carry":["ba",""],"f_zimmer":["ba",""],"p_schatten":["ba",""],"p_flanke":["ba",""],"p_eins":["ba",""],"p_innen":["ba",""],"p_aufbau":["ba","w"],"p_ruecken":["ba","w"],"p_direkt":["ba","w"],"p_verl":["ba","w"],"p_letzt":["ba",""],"p_fang":["ba","wT"],"p_reak":["ba","wT"],"p_fall":["ba","T"],"p_torbein":["ba","T"],"p_raus":["ba","T"],"p_abwurf":["ba","T"]}};

/* Teil 1: Grundlagen, Datum, Zustand, Speichern. Alles liegt nur auf diesem Gerät. */
var LIB=WB.LIB,SES=WB.SES,MET=WB.MET,BU=WB.BU,BUS=WB.BUS,BUX=WB.BUX,OFF=WB.OFF,GR=WB.GR,AMP=WB.AMP,VAR=WB.VAR,TP=WB.TP,EXM=WB.EXM;
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function two(n){return (n<10?'0':'')+n}
/* ---------- Datum ---------- */
var MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
var WDL=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'],WDS=['Mo','Di','Mi','Do','Fr','Sa','So'];
function iso(d){return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())}
function pd(s){var p=s.split('-');return new Date(+p[0],+p[1]-1,+p[2],12,0,0)}
function addD(s,n){var d=pd(s);d.setDate(d.getDate()+n);return iso(d)}
function today(){return iso(new Date())}
function wdi(s){return (pd(s).getDay()+6)%7}
function mon(s){return addD(s,-wdi(s))}
function dm(s){var p=s.split('-');return (+p[2])+'.'+(+p[1])+'.'}
function dlong(s){var p=s.split('-');return WDL[wdi(s)]+', '+(+p[2])+'. '+MON[+p[1]-1]}
function dshort(s){return WDS[wdi(s)]+' '+dm(s)}
function kw(s){var d=pd(s);d.setDate(d.getDate()-wdi(s)+3);var j=new Date(d.getFullYear(),0,4,12);return 1+Math.round(((d-j)/864e5-3+((j.getDay()+6)%7))/7)}
function range(m){var a=pd(m),b=pd(addD(m,6));return a.getMonth()===b.getMonth()?(+m.slice(8))+'.–'+(b.getDate())+'. '+MON[b.getMonth()]:dm(m)+' – '+dm(addD(m,6))}
function isD(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&iso(pd(s))===s}
/* ---------- Zustand ---------- */
var KEY='tz1';
/* Coaches: Belastung, Athletik, Technik und Taktik, Übung, Berater */
var CK=['belastung','athletik','taktik','uebung','berater'];
var WKF=['pl','done','rpe','note','val','adj','chk','adv','mn'];
var EW={pl:{},done:{},rpe:{},note:{},val:{},adj:{},chk:{},adv:{},mn:{}};
function fresh(){return {v:1,W:{},set:{lv:1,club:1,log:[],sl:{}},acct:{},prof:{},own:{s:{}},t:0}}
var S=fresh();
function club(){return S.set.club!==0}
/* Kennung einer Einheit: Buchstabe und Zahl. Eigene Workouts beginnen mit X. */
var RE_ID=/^[A-Z]\d{1,7}$/;
function txt(x,n){return typeof x==='string'?x.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n):''}
/* ---------- Fremde Daten säubern (Sicherung, Umzug, alter Stand) ---------- */
function cleanLog(l){return (Array.isArray(l)?l:[]).filter(function(e){return e&&typeof e==='object'}).slice(0,30).map(function(e){return {t:+e.t||0,c:txt(e.c,20),w:txt(e.w,120),x:Array.isArray(e.x)?e.x.slice(0,6).map(function(z){return txt(String(z),90)}):[],u:e.u?1:0}})}
function cleanSet(s){var o={lv:1,club:1,log:[],sl:{}},l;s=s&&typeof s==='object'?s:{};
 if(s.lv===2){o.lv=2}if(s.club===0){o.club=0}o.log=cleanLog(s.log);if(s.snd===0){o.snd=0}if(s.inst===1){o.inst=1}if(s.ai===1){o.ai=1}if(s.nw===1){o.nw=1}if(s.aw===1||s.aw===0){o.aw=s.aw}
 l=s.sl;if(l&&typeof l==='object'){Object.keys(l).slice(0,200).forEach(function(k){if(RE_ID.test(k)&&(l[k]===1||l[k]===2)){o.sl[k]=l[k]}})}
 return o}
/* Konto: Name, Nummer, Erklärung gesehen (ex), Einrichtung fertig (sn), dabei seit (sd) */
function cleanAcct(a){var o={};a=a&&typeof a==='object'?a:{};
 o.nm=txt(a.nm,20);o.no=Math.max(0,Math.min(99,Math.floor(+a.no)||0));o.ex=a.ex?1:0;o.sn=a.sn?1:0;if(isD(a.sd)){o.sd=a.sd}if(isD(a.tps)){o.tps=a.tps}if(isD(a.xs)){o.xs=a.xs}if(!o.sn&&+a.st>0){o.st=Math.min(20,Math.floor(+a.st)||0)}return o}
/* Angaben für den Plan: feste Listen, damit nie etwas Unerwartetes gespeichert wird */
var AGS=['13','15','17','19'],POS=['tw','iv','av','dm','zm','om','fl','st'],ZI=['tempo','kraft','technik','abschluss','ausdauer','kopf','mut'],EQ=['gym','wall','bar'],SC=['kn','kr','os','le','ru','sc'];
function pickL(l,ok,n){return (Array.isArray(l)?l:[]).filter(function(x,i,a){return ok.indexOf(x)>-1&&a.indexOf(x)===i}).slice(0,n)}
function cleanProf(a){var o={};a=a&&typeof a==='object'?a:{};
 o.ag=AGS.indexOf(a.ag)>-1?a.ag:'';o.po=POS.indexOf(a.po)>-1?a.po:'';
 o.td=pickL(a.td,[0,1,2,3,4,5,6],7).sort();o.gd=[0,1,2,3,4,5,6].indexOf(a.gd)>-1?a.gd:-1;o.td=o.td.filter(function(x){return x!==o.gd});
 o.br=isD(a.br)?a.br:'';o.zi=pickL(a.zi,ZI,2);o.eq=pickL(a.eq,EQ,3);if(o.ag==='13'){o.eq=o.eq.filter(function(x){return x!=='gym'})}
 o.nx=[2,3,4,5].indexOf(a.nx)>-1?a.nx:3;o.mn=[30,45,60].indexOf(a.mn)>-1?a.mn:45;o.sc=pickL(a.sc,SC,6);o.cr=pickL(a.cr,['kr','sc'],2).sort();
 o.tp=a.tp===0?0:1;o.x=Math.max(0,Math.min(999,Math.floor(+a.x)||0));return o}
function profOk(p){return !!(p&&p.ag&&p.po&&p.zi&&p.zi.length)}
function cleanWeek(w){var o={},i;w=w&&typeof w==='object'?w:{};
 WKF.forEach(function(k){var s=w[k]&&typeof w[k]==='object'&&!Array.isArray(w[k])?w[k]:{},r=o[k]={};
  Object.keys(s).slice(0,400).forEach(function(q){var v=s[q],m;if(!/^\d{4}-\d{2}-\d{2}(:[A-Z]\d{1,7}(\|\d{1,2})?)?$/.test(q)){return}
   if(k==='pl'){if(Array.isArray(v)){r[q]=v.filter(function(x){return typeof x==='string'&&RE_ID.test(x)}).slice(0,10)}}
   else if(k==='chk'){if(v&&Array.isArray(v.a)&&v.a.length===5){r[q]={a:v.a.map(function(z){return Math.max(0,Math.min(3,Math.floor(+z)||0))}),t:+v.t||0};if(Array.isArray(v.ap)){r[q].ap=v.ap.slice(0,6).map(function(z){return txt(String(z),90)})}}}
   else if(k==='adv'){if(v&&typeof v.g==='string'){r[q]={g:txt(v.g,140),f:txt(v.f,240),x:v.x?1:0,t:+v.t||0}}}
   else if(k==='note'){m=typeof v==='string'?v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,' ').slice(0,1000):'';if(m){r[q]=m}}
   else if(k==='val'){m=txt(String(v),80);if(m){r[q]=m}}
   else if(k==='adj'){if(v==='wa'){r[q]='wa'}}
   else{i=Math.round(+v);if(i>0&&i<=300){r[q]=k==='done'?1:i}}})});
 i=cleanKp(w.kp);if(i){o.kp=i}
 return o}
function fixWeek(w){WKF.forEach(function(k){if(!w[k]||typeof w[k]!=='object'){w[k]={}}});return w}
function wk(d,mk){var m=mon(d),w=S.W[m];if(!w&&mk){w=S.W[m]=fixWeek({})}return w||EW}
var quiet=0,saveTid=0,saveBad=false;
function persist(){if(BOOTED!==1){return}S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));saveBad=false}catch(e){saveBad=true}}
function later(){if(quiet){return}clearTimeout(saveTid);saveTid=setTimeout(persist,500)}
function flush(){clearTimeout(saveTid);persist()}
function mark(){later()}
function touch(){if(quiet){return}if(undoBuf&&undoBuf.live){undoBuf=null}later()}
var BOOTED=0;
function adopt(o){var n=fresh();if(!o||typeof o!=='object'){return n}
 if(o.W&&typeof o.W==='object'){Object.keys(o.W).sort().slice(-160).forEach(function(m){if(isD(m)&&mon(m)===m){n.W[m]=cleanWeek(o.W[m])}})}
 n.set=cleanSet(o.set);n.acct=cleanAcct(o.acct);n.prof=cleanProf(o.prof);n.own=cleanOwn(o.own);return n}
function load(){var raw=null;try{raw=localStorage.getItem(KEY)}catch(e){}
 if(raw){try{S=adopt(JSON.parse(raw))}catch(e){S=fresh()}}
 Object.keys(S.own.s).forEach(ownReg);tpInit();woInit()}
/* ---------- Eigene Workouts ---------- */
function exOf(k){k=String(k||'');return LIB[k]||{n:k.replace(/^x:/,''),h:'',c:''}}
function cleanOwn(o){var r={s:{}},s;o=o&&typeof o==='object'?o:{};s=o.s&&typeof o.s==='object'?o.s:{};
 Object.keys(s).filter(function(id){return /^X\d{1,7}$/.test(id)}).slice(-150).forEach(function(id){var w=s[id],e;if(!w||typeof w!=='object'){return}
  e=(Array.isArray(w.e)?w.e:[]).slice(0,16).map(function(a){var k;if(!Array.isArray(a)){return null}k=txt(a[0],60);if(!LIB[k]&&k.indexOf('x:')!==0){return null}return [k,txt(a[1],70),txt(a[2],50),txt(a[3],160)]}).filter(Boolean);
  if(!e.length){return}
  r.s[id]={n:txt(w.n,44)||'Mein Workout',k:/^[GFR]$/.test(w.k)?w.k:'G',m:Math.max(5,Math.min(150,Math.round(+w.m)||30)),i:Math.max(1,Math.min(9,+w.i||6)),g:txt(w.g,240),v:w.v?1:0,o:RE_ID.test(String(w.o||''))?w.o:'',h:w.h?1:0,sp:w.sp?1:0,lg:w.lg?1:0,e:e}});
 return r}
function ownReg(id){var w=S.own.s[id],i;if(!w){delete SES[id];delete MET[id];return}
 i=w.i;SES[id]={own:1,vr:w.v,org:w.o,kind:w.k,name:w.n,dur:w.m+' Min',when:w.v?'angepasst':'dein Workout',rpe:String(Math.round(i)),goal:w.g||'Dein eigenes Workout.',b:[{t:'Übungen',i:w.e.map(function(a){return [a[0],a[1],'',a[2],a[3]]})}]};
 MET[id]={i:i,h:w.h,sp:w.sp,lg:w.lg,g:'Eigene'}}
function ownId(){var n=Math.floor((Date.now()-1796083200000)/60000);if(n<1){n=1}while(S.own.s['X'+n]){n++}return 'X'+n}
function ownAdd(w){var id=ownId(),o={s:{}};o.s[id]=w;o=cleanOwn(o);if(!o.s[id]){return null}S.own.s[id]=o.s[id];ownReg(id);later();return id}
function ownDel(id){if(!S.own.s[id]){return}delete S.own.s[id];ownReg(id);later()}
/* Einheit als Liste von Übungen in der gewählten Stufe */
function flat(id,lv){var o=[];SES[id].b.forEach(function(bl){bl.i.forEach(function(it){o.push([it[0],(lv===2&&it[2])?it[2]:(it[1]||''),it[3]||'',it[4]||''])})});return o}
/* Abwandlung einer Einheit an einem Tag: gleiche Eckdaten, andere Übungen */
function ownVary(d,id,ex,name,mn){var s=SES[id],x=mt(id),nid,l,p;
 nid=ownAdd({n:name||(s.own?s.name:s.name+' (angepasst)'),k:/^[GFR]$/.test(s.kind)?s.kind:'G',m:mn||mins(id),i:x.i,g:s.goal,v:s.own&&!s.vr?0:1,o:s.org||id,h:x.h,sp:x.sp,lg:x.lg,e:ex});if(!nid){return null}
 if(d){l=ids(d);p=l.indexOf(id);if(p>-1){l=l.slice();l[p]=nid;dropKeys(d,id);setIds(d,l)}}
 return nid}
/* ---------- Plan eines Tages: selbst geändert oder aus deinen Angaben gebaut ---------- */
function ids(d){var l=wk(d).pl[d];if(!l){l=genDay(d).map(function(x){return x[0]})}return l.filter(function(id){return SES[id]})}
/* Warum steht die Einheit da? Nur bei Einheiten aus dem gebauten Plan */
function whyOf(d,id){var r='';genDay(d).forEach(function(x){if(x[0]===id){r=x[1]||''}});return r}

/* Teil 2: Plan ändern, Protokoll, Zählung, Belastung */
function mins(id){var m=/(\d+)/.exec(SES[id].dur||'');return m?+m[1]:30}
function mt(id){return MET[id]||{i:4}}
/* Leicht = Erholung oder reine Kopf-Einheit: zählt nicht als Training und ist auch an Ruhetagen in Ordnung */
function isLight(id){return SES[id].kind==='R'||mt(id).i<=2}
/* Stufe einer Einheit: eigene Einstellung, sonst die allgemeine */
function lvOf(id){return (S.set.sl&&S.set.sl[id])||(S.set.lv===2&&!isCr(id)?2:1)}
function isDone(d,id){return !!wk(d).done[d+':'+id]}
function setIds(d,l){wk(d,true).pl[d]=l;touch(d)}
/* Alte Markierungen (leichter, erledigt, Werte, Notiz) einer Einheit an einem Tag löschen */
function dropKeys(d,id){var w=wk(d),k=d+':'+id,n=0;['done','rpe','note','adj','mn'].forEach(function(m){if(w[m]&&w[m][k]!==undefined){delete w[m][k];n++}});
 Object.keys(w.val||{}).forEach(function(q){if(q.indexOf(k+'|')===0){delete w.val[q];n++}});return n}
function addSes(d,id){var l=ids(d);if(!SES[id]||l.indexOf(id)>-1){return false}dropKeys(d,id);l.push(id);setIds(d,l);return true}
function delSes(d,id,keep){var l=ids(d);if(l.indexOf(id)<0){return false}if(!keep){dropKeys(d,id)}setIds(d,l.filter(function(x){return x!==id}));return true}
function moveKeys(a,id,b){var wa=wk(a,true),wb=wk(b,true),ka=a+':'+id,kb=b+':'+id;
 ['done','rpe','note','adj','mn'].forEach(function(m){if(wa[m][ka]!==undefined){wb[m][kb]=wa[m][ka];delete wa[m][ka]}});
 Object.keys(wa.val).forEach(function(q){if(q.indexOf(ka+'|')===0){wb.val[kb+q.slice(ka.length)]=wa.val[q];delete wa.val[q]}});touch(a);touch(b)}
function moveSes(a,id,b){if(a===b||!SES[id]||ids(a).indexOf(id)<0||ids(b).indexOf(id)>-1){return false}delSes(a,id,1);addSes(b,id);moveKeys(a,id,b);return true}
/* Reste aufräumen: Markierungen von Einheiten, die an dem Tag gar nicht mehr im Plan stehen (ab gestern) */
function sweep(){var t=addD(today(),-1),n=0;Object.keys(S.W).forEach(function(m){var w=S.W[m],ch=false;if(!w){return}
 ['adj','done','rpe','note','mn'].forEach(function(f){Object.keys(w[f]||{}).forEach(function(k){var d=k.slice(0,10),id=k.slice(11);if(d>=t&&SES[id]&&ids(d).indexOf(id)<0){delete w[f][k];ch=true}})});
 Object.keys(w.val||{}).forEach(function(k){var d=k.slice(0,10),id=k.slice(11).split('|')[0];if(d>=t&&SES[id]&&ids(d).indexOf(id)<0){delete w.val[k];ch=true}});
 if(ch){n++;mark()}});return n}
function toggleDone(d,id){var w=wk(d,true),k=d+':'+id;if(w.done[k]){delete w.done[k]}else{w.done[k]=1}touch(d);return !!w.done[k]}
function setRpe(d,id,x){var w=wk(d,true),k=d+':'+id;if(w.rpe[k]===x){delete w.rpe[k]}else{w.rpe[k]=x}touch(d)}
function setNote(d,id,t){wk(d,true).note[d+':'+id]=t;touch(d)}
function setVal(d,id,i,t){wk(d,true).val[d+':'+id+'|'+i]=t;touch(d)}
/* echte Dauer in Minuten (aus dem geführten Training oder vom Coach eingetragen) */
function setMin(d,id,n){var w=wk(d,true),k=d+':'+id;n=Math.round(+n);if(n>0&&n<=300){w.mn[k]=n}else{delete w.mn[k]}touch(d)}
function minOf(d,id){return wk(d).mn[d+':'+id]||mins(id)}
function setAdj(d,id,v){var w=wk(d,true);if(v){w.adj[d+':'+id]=v}else{delete w.adj[d+':'+id]}touch(d)}
/* ---------- Zählung für die Ringe ---------- */
function ringK(k){return k==='G'?'G':k==='R'?'R':'F'}
function wcount(m){var c={F:[0,0],G:[0,0],R:[0,0]},i;for(i=0;i<7;i++){(function(d){ids(d).forEach(function(id){var r=c[ringK(SES[id].kind)];r[1]++;if(isDone(d,id)){r[0]++}})})(addD(m,i))}return c}
/* ---------- Belastung ---------- */
function ldPlan(id){return mins(id)*mt(id).i}
function ldAct(d,id){var r=wk(d).rpe[d+':'+id];return minOf(d,id)*(r||mt(id).i)}
function dayLoad(d,act){var s=0;ids(d).forEach(function(id){if(act){if(isDone(d,id)){s+=ldAct(d,id)}}else{s+=ldPlan(id)}});return s}
function dayShow(d){return d<today()?dayLoad(d,true):dayLoad(d,false)}
function weekLoad(m,act){var s=0,i;for(i=0;i<7;i++){s+=dayLoad(addD(m,i),act)}return s}
function doneN(m){var n=0,i;for(i=0;i<7;i++){(function(d){ids(d).forEach(function(id){if(isDone(d,id)){n++}})})(addD(m,i))}return n}
function recent(m){var out=[],i,x;for(i=1;i<=3;i++){x=addD(m,-7*i);if(doneN(x)>=4){out.push(weekLoad(x,true))}}return out}
function ratio(m){var r=recent(m),a;if(r.length<2){return null}a=r.reduce(function(p,c){return p+c},0)/r.length;return a?weekLoad(m,false)/a:null}
function dayInfo(d){var h=0,lg=0,sp=0,core=0;ids(d).forEach(function(id){var x=mt(id);if(x.h){h=1}if(x.lg){lg=1}if(x.sp){sp=1}if(!isLight(id)){core=1}});return {d:d,h:h,lg:lg,sp:sp,core:core}}
function wcheck(m){var ds=[],fl=[],hd=0,rest=0,rn=0,r0='',i,a,b,r;
 for(i=-1;i<=7;i++){ds.push(dayInfo(addD(m,i)))}
 for(i=1;i<=7;i++){if(ds[i].h){hd++}if(!ds[i].core){rest++}}
 /* Nur echtes Zuviel stoppt (rot): ab 5 harten Tagen oder 4 harte Tage hintereinander. Alles andere ist ein Hinweis (gelb). */
 if(hd>=5){fl.push({k:'st',t:hd+' harte Tage. Das ist wirklich zu viel für eine Woche.'})}
 else if(hd===4){fl.push({k:'wa',t:'4 harte Tage. Das geht, wenn Schlaf und Essen stimmen.'})}
 for(i=0;i<8;i++){a=ds[i];b=ds[i+1];
  if((a.lg&&b.sp)||(a.sp&&b.lg)){if(!(a.lg&&a.sp&&b.lg&&b.sp)){fl.push({k:'wa',t:'Schwere Beine und Sprinttag liegen direkt nebeneinander ('+dm(a.d)+' und '+dm(b.d)+').'})}}}
 for(i=0;i<9;i++){if(ds[i].h){if(!rn){r0=ds[i].d}rn++}
  if(rn&&(!ds[i].h||i===8)){if(rn>=3){fl.push({k:rn>=4?'st':'wa',t:rn+' harte Tage hintereinander ('+dm(r0)+' bis '+dm(addD(r0,rn-1))+').'})}rn=0}}
 if(!rest){fl.push({k:'wa',t:'Kein Ruhetag in dieser Woche.'})}
 r=ratio(m);if(r&&r>1.6){fl.push({k:'wa',t:'Diese Woche ist deutlich mehr als in den letzten Wochen. Steigere dich Schritt für Schritt.'})}
 var lv='ok';fl.forEach(function(f){if(f.k==='st'){lv='st'}else if(f.k==='wa'&&lv==='ok'){lv='wa'}});
 return {hd:hd,fl:fl,lv:lv,load:weekLoad(m,false),ratio:r}}
/* Woche bis heute wie gemacht, ab heute wie geplant */
function weekMix(m){var s=0,i,d,t=today();for(i=0;i<7;i++){d=addD(m,i);if(d<t){s+=dayLoad(d,true)}else{ids(d).forEach(function(id){s+=isDone(d,id)?ldAct(d,id):ldPlan(id)})}}return s}
/* Die Grenze: Mit zwei vollen Wochen im Protokoll 80 bis 130 % des Schnitts, sonst ein Schätzwert (etwa eine volle Saisonwoche). */

function band(m){var r=recent(m),a;if(r.length<2){return {lo:Math.round(wLim()*.55),hi:wLim(),est:1}}a=r.reduce(function(p,c){return p+c},0)/r.length;return {lo:Math.round(Math.max(900,a*.8)),hi:Math.round(Math.max(2000,a*1.3)),est:0}}
/* Wo steht die Woche? low = da geht mehr, mid = guter Bereich, top = an der Grenze, over = drüber */
function edge(m){var b=band(m),l=weekMix(m),k=l>b.hi?'over':(l>=b.hi*.8?'top':(l>=b.lo?'mid':'low'));return {lo:b.lo,hi:b.hi,est:b.est,load:Math.round(l),k:k,left:Math.max(0,Math.round(b.hi-l))}}
var EDT={low:'Da geht mehr',mid:'Guter Bereich',top:'An der Grenze',over:'Über der Grenze'};
/* ---------- Check-in ---------- */
/* Rot: Schmerz ab 3 von 10, Fieber oder alles schlecht (6 Punkte). Gelb: ab 4 Punkten. Zwei Mal „mittel“ ist noch Grün. */
function ampel(a){var s=0,r=false;a.forEach(function(v){if(v>=3){r=true}s+=Math.min(v,2)});return (r||s>=6)?'st':(s>=4?'wa':'ok')}
/* Die Farbe wird immer aus den Antworten berechnet, damit alte Check-ins nach einer Änderung der Regeln stimmen */
function chkOf(d){var c=wk(d).chk[d]||null,k;if(c&&Array.isArray(c.a)){k=ampel(c.a);if(c.k!==k){c.k=k;if(k==='ok'){delete c.ap}}}return c}
function setChk(d,a){wk(d,true).chk[d]={a:a.slice(),k:ampel(a),t:Date.now()};touch(d)}
/* ---------- Berater: Besuch und Hausaufgabe je Tag ---------- */
function advOf(d){return wk(d).adv[d]||null}
function setAdv(d,o){wk(d,true).adv[d]=o;touch(d)}
function dayDone(d){var l=ids(d);return l.length>0&&l.every(function(id){return isDone(d,id)})}
function openHw(t){var i,a;for(i=1;i<=3;i++){a=advOf(addD(t,-i));if(a&&a.g&&!a.x){return {d:addD(t,-i),g:a.g}}}return null}

/* ---------- Werte: letztes Mal und Ziel für heute ---------- */
function exKeyAt(id,i){var n=0,r=null;if(!SES[id]){return null}SES[id].b.forEach(function(bl){bl.i.forEach(function(it){if(n===i){r=it[0]}n++})});return r}
/* Alle eingetragenen Werte einer Übung, neueste zuerst */
function valsOf(k){var o=[];Object.keys(S.W).forEach(function(m){var v=S.W[m].val||{};Object.keys(v).forEach(function(q){var p,d,id,i;if(!v[q]||!String(v[q]).trim()){return}p=q.split('|');d=p[0].slice(0,10);id=p[0].slice(11);i=+p[1];if(exKeyAt(id,i)===k){o.push({d:d,id:id,v:String(v[q]).trim()})}})});
 return o.sort(function(a,b){return a.d<b.d?1:(a.d>b.d?-1:0)})}
function lastVal(k,d,id){var l=valsOf(k),i;for(i=0;i<l.length;i++){if(l[i].d<d||(l[i].d===d&&l[i].id!==id)){return l[i]}}return null}
function numDe(n){return String(Math.round(n*100)/100).replace('.',',')}
/* Aus dem letzten Wert ein Ziel für heute: ein bisschen mehr als beim letzten Mal */
var LOWER={f_rekd:1,f_sprint:1};
/* Wiederholungen aus einer Vorgabe wie „4×8“ oder „3×8–10“. Zeiten und Strecken zählen nicht. */
function repsOf(p){var m=/×\s*(\d{1,2})(?:\s*[–-]\s*(\d{1,2}))?(?![\d.,])(?!\s*(?:Sek|Min|m\b|km))/.exec(String(p||''));return m?+(m[2]||m[1]):0}
/* Andere Wiederholungszahl als beim letzten Mal: Gewicht nach der Epley-Formel umrechnen, mit 2 Wiederholungen Reserve, bei „locker“ mit 6. */
function convKg(v,rx){var m=/(\d+(?:[.,]\d+)?)\s*kg\s*[x×*]\s*(\d+)/i.exec(v||''),R=repsOf(rx),lo=/locker/i.test(rx||''),a,r,st;if(!m||!R){return null}
 a=parseFloat(m[1].replace(',','.'));r=+m[2];if(!lo&&Math.abs(R-r)<2){return null}
 st=a>=40?2.5:(a>=15?2:1);return [Math.max(st,Math.floor(a*(1+r/30)/(1+(R+(lo?6:2))/30)/st+.25)*st),R]}
/* rx = Vorgabe von heute und Hinweis dazu */
function goalFor(k,v,rx){var m=/(\d+(?:[.,]\d+)?)\s*kg\s*[x×*]\s*(\d+)/i.exec(v),a,r,c=convKg(v,rx);
 if(c){return 'etwa '+numDe(c[0])+' kg × '+c[1]}
 if(m){a=parseFloat(m[1].replace(',','.'));r=+m[2];return numDe(a)+' kg × '+(r+1)+' oder '+numDe(a+(a>=40?2.5:(a>=15?2:1)))+' kg × '+r}
 m=/(\d+(?:[.,]\d+)?)/.exec(v);if(!m){return ''}a=parseFloat(m[1].replace(',','.'));
 return LOWER[k]?'schneller als '+numDe(a):'mehr als '+numDe(a)}

/* Teil 3: Vorschläge der Belastungs-Logik, Änderungen prüfen und anwenden, Aushang */
var undoBuf=null;
function nm(id){return SES[id]?SES[id].name:(S.own.s[id]&&S.own.s[id].n)||'Workout'}
function exN(k){return exOf(k).n}
function actText(a){
 if(a.op==='add'){return dshort(a.d)+': '+nm(a.id)+' eintragen'}
 if(a.op==='del'){return dshort(a.d)+': '+nm(a.id)+' streichen'}
 if(a.op==='mov'){return nm(a.id)+' von '+dshort(a.d)+' auf '+dshort(a.to)}
 if(a.op==='own'){return dshort(a.d)+': '+a.w.n+' ('+a.w.m+' Min) eintragen'}
 if(a.op==='swap'){return dshort(a.d)+': '+a.w.n+' ('+a.w.m+' Min) statt '+(a.on||nm(a.id))}
 if(a.op==='edit'&&a.tx){return dshort(a.d)+': '+a.nm+', '+a.tx}
 if(a.op==='edit'){return dshort(a.d)+': '+a.nm+(a.drop.length?' ohne '+a.drop.map(exN).join(', '):'')+(a.add.length?(a.drop.length?', dazu ':' mit ')+a.add.map(function(x){return exN(x[0])}).join(', '):'')}
 if(a.op==='done'){return dshort(a.d)+': '+nm(a.id)+' erledigt'+(a.min?', '+a.min+' Min':'')}
 return dshort(a.d)+': '+nm(a.id)+' leichter machen'}
function applyAct(a){
 if(a.op==='add'){return addSes(a.d,a.id)}
 if(a.op==='del'){return delSes(a.d,a.id)}
 if(a.op==='mov'){return moveSes(a.d,a.id,a.to)}
 if(a.op==='reduce'){if(ids(a.d).indexOf(a.id)<0){return false}setAdj(a.d,a.id,'wa');return true}
 /* Im Probelauf (quiet) wird nichts angelegt: Ein Platzhalter mit denselben Eckdaten reicht für den Belastungs-Check. */
 if(a.op==='own'){if(quiet){SES.X0={own:1,vr:1,kind:a.w.k,name:a.w.n,dur:a.w.m+' Min',b:[]};MET.X0={i:a.w.i,h:a.w.h,sp:a.w.sp,lg:a.w.lg};return addSes(a.d,'X0')}
  a.id=ownAdd(a.w);return !!a.id&&addSes(a.d,a.id)}
 if(a.op==='swap'){return swapAct(a)}
 if(a.op==='edit'){return quiet?true:editAct(a)}
 if(a.op==='done'){return quiet?true:doneAct(a)}
 return false}
/* Übungen einer Einheit an einem Tag streichen oder ergänzen */
/* a.id verlässt den Plan, das neue Workout a.w steht an derselben Stelle. Ein ersetztes eigenes Workout verschwindet aus „Deine Workouts“. */
function swapAct(a){var l=ids(a.d).slice(),p=l.indexOf(a.id),o=S.own.s[a.id];if(p<0||isDone(a.d,a.id)){return false}
 if(quiet){SES.X0={own:1,vr:1,kind:a.w.k,name:a.w.n,dur:a.w.m+' Min',b:[]};MET.X0={i:a.w.i,h:a.w.h,sp:a.w.sp,lg:a.w.lg};l[p]='X0';setIds(a.d,l);return true}
 a.on=nm(a.id);a.nid=ownAdd(a.w);if(!a.nid){return false}l[p]=a.nid;dropKeys(a.d,a.id);setIds(a.d,l);if(o&&!o.v){o.v=1;a.hid=a.id;ownReg(a.id)}return true}
function editAct(a){var vid;if(a.ex){vid=ownVary(a.d,a.id,a.ex);if(vid){a.nid=vid}return !!vid}var ex=flat(a.id,lvOf(a.id)).filter(function(x){return a.drop.indexOf(x[0])<0}),i=ex.length,nid;while(i>0&&/^(cool|w_)/.test(ex[i-1][0])){i--}
 a.add.forEach(function(x){if(!ex.some(function(y){return y[0]===x[0]})){ex.splice(i,0,x);i++}});if(!ex.length){return false}
 nid=ownVary(a.d,a.id,ex,'',a.m);if(!nid){return false}a.nid=nid;return true}
/* Gemachtes Training abhaken, mit echter Dauer und Notiz */
function doneAct(a){var k=a.d+':'+a.id,n;if(ids(a.d).indexOf(a.id)<0&&!addSes(a.d,a.id)){return false}if(!isDone(a.d,a.id)){toggleDone(a.d,a.id)}
 if(a.min){setMin(a.d,a.id,a.min)}if(a.rpe){wk(a.d,true).rpe[k]=a.rpe;touch(a.d)}if(a.note){n=wk(a.d).note[k]||'';if(n.indexOf(a.note)<0){setNote(a.d,a.id,(n?n+' ':'')+a.note)}}return true}
function applyAll(list){var n=0;list.forEach(function(a){if(applyAct(a)){n++}});return n}
function weeksOf(list){var o={};list.forEach(function(a){o[mon(a.d)]=1;if(a.to){o[mon(a.to)]=1}});return Object.keys(o)}
function snapW(ms){var s={};ms.forEach(function(m){s[m]=S.W[m]?JSON.stringify(S.W[m]):null});return s}
function restW(s){Object.keys(s).forEach(function(m){if(s[m]!==null){S.W[m]=JSON.parse(s[m])}else{delete S.W[m]}})}
function nst(r){var n=0;r.forEach(function(x){x.c.fl.forEach(function(f){if(f.k==='st'){n++}})});return n}
function nfl(r){var n=0;r.forEach(function(x){n+=x.c.fl.length});return n}
function chkWeeks(ms){return ms.map(function(m){return {m:m,c:wcheck(m)}})}
/* Probelauf: Was würde die Änderung mit der Woche machen? Nur eine neue rote Warnung (wirklich zu viel) stoppt sie.
   Hinweise (gelb) stoppen nichts. Der Parameter strict bleibt aus Kompatibilität, er hat keine Wirkung mehr. */
function trial(list,strict){var ms=weeksOf(list),sn=snapW(ms),b,a;
 quiet++;try{b=chkWeeks(ms);applyAll(list);a=chkWeeks(ms)}finally{quiet--;restW(sn,false);delete SES.X0;delete MET.X0}
 var lv='ok',fl=[],old={},nw=[];
 b.forEach(function(x){x.c.fl.forEach(function(f){old[f.t]=1})});
 a.forEach(function(x){if(x.c.lv==='st'){lv='st'}else if(x.c.lv==='wa'&&lv==='ok'){lv='wa'}fl=fl.concat(x.c.fl);x.c.fl.forEach(function(f){if(!old[f.t]){nw.push(f)}})});
 return {block:nst(a)>nst(b),lv:lv,fl:fl,nw:nw}}
/* Aushang: was der Trainerstab geändert hat (höchstens 30 Einträge, im Konto gespeichert) */
function logAdd(c,w,list){var e={t:Date.now(),c:c,w:String(w||'').slice(0,120),x:list.slice(0,6).map(actText)},l=S.set.log;
 if(!Array.isArray(l)){l=S.set.log=[]}l.unshift(e);if(l.length>30){l.length=30}later();return e}
/* Regeneration gehört ans Ende des Tages, auch wenn sie an der Stelle einer anderen Einheit eingetragen wurde. Ganz zum Schluss kommt die Pflege für Knie und Schulter. */
function restLast(list){var o={};list.forEach(function(a){if(a.op==='own'||a.op==='swap'||a.op==='add'){o[a.d]=1}});
 Object.keys(o).forEach(function(d){var l=ids(d),r=l.filter(function(id){return SES[id].own&&SES[id].kind==='R'&&!isDone(d,id)}).concat(l.filter(function(id){return isCr(id)&&!isDone(d,id)})),n=l.filter(function(id){return r.indexOf(id)<0}).concat(r);if(r.length&&n.join()!==l.join()){setIds(d,n)}})}
/* meta {c: Coach, w: Grund, src: Quelle}: nur dann steht die Änderung im Aushang.
   Rückgängig gilt nur bis zur nächsten Änderung am Plan (live), damit nichts Neueres überschrieben wird. */
function applyUndoable(list,meta){var ms=weeksOf(list),sn=snapW(ms),done=[],lg=null;undoBuf=null;
 list.forEach(function(a){if(applyAct(a)){done.push(a)}});restLast(done);
 if(done.length&&meta&&meta.c){lg=logAdd(meta.c,meta.w,done)}
 undoBuf={sn:sn,lg:lg,src:(meta&&meta.src)||'',live:1,done:done,own:done.map(function(a){return a.op==='own'?a.id:(a.op==='edit'||a.op==='swap'?a.nid:0)}).filter(Boolean),hid:done.map(function(a){return a.hid||0}).filter(Boolean)};
 flush();return done.length}
function undo(){if(!undoBuf){return false}restW(undoBuf.sn,true);(undoBuf.own||[]).forEach(ownDel);(undoBuf.hid||[]).forEach(function(id){if(S.own.s[id]){S.own.s[id].v=0;ownReg(id)}});if(undoBuf.lg){undoBuf.lg.u=1}undoBuf=null;flush();return true}
/* Vorschlag nach dem Check-in */
function suggest(d){var c=chkOf(d),l=ids(d),acts=[],ill,rid,done;if(!c){return null}
 if(c.k==='ok'){return {k:'ok',h:'Grün',t:'Heute läuft alles wie geplant.',acts:[]}}
 if(c.k==='wa'){done=l.some(function(id){return wk(d).adj[d+':'+id]==='wa'});
  l.forEach(function(id){var x=mt(id);if(!isLight(id)&&!isDone(d,id)&&(x.h||x.lg||x.sp)&&wk(d).adj[d+':'+id]!=='wa'){acts.push({op:'reduce',d:d,id:id})}});
  return {k:'wa',h:'Gelb',t:(acts.length||done)?'Harte Einheiten heute etwas leichter.':'Du kannst wie geplant trainieren. Hör auf deinen Körper.',acts:acts}}
 ill=c.a[4]>=3;
 l.forEach(function(id){if(!isLight(id)&&!isDone(d,id)){acts.push({op:'del',d:d,id:id})}});
 if(!l.some(function(id){return SES[id].kind==='R'})){rid=ill?'R7':'R2';acts.push({op:'add',d:d,id:rid})}
 return {k:'st',h:'Rot',t:ill?'Heute kein Training. Ruh dich aus.':'Heute nur Erholung.',acts:acts}}
/* Vereins-Modus: der Belastungs-Coach trägt die Änderungen nach dem Check-in selbst ein */
function chkAuto(d){var s=suggest(d),n,c;if(!s||!s.acts.length){return 0}
 n=applyUndoable(s.acts,{c:'belastung',w:'Check-in: '+s.h,src:'chk:'+d});
 c=chkOf(d);if(n&&c&&undoBuf&&undoBuf.lg){c.ap=undoBuf.lg.x.slice();mark()}
 return n}
/* So sieht der Plan an den betroffenen Tagen jetzt aus (zum Gegenlesen unter der Antwort des Coaches) */
function planNow(acts){var ds=[],o={};acts.forEach(function(a){[a.d,a.to].forEach(function(x){if(x&&!o[x]){o[x]=1;ds.push(x)}})});ds.sort();
 return ds.slice(0,4).map(function(d){var l=ids(d);return dshort(d)+': '+(l.length?l.map(nm).join(', '):'frei')})}
/* Verlauf */
function hist(n){var m=mon(today()),o=[],i;for(i=n-1;i>=0;i--){var x=addD(m,-7*i);o.push({m:x,load:weekLoad(x,true),n:doneN(x)})}return o}

/* Teil 3: Der Plan. Aus den Angaben eines Spielers entsteht für jede Woche ein eigener Plan.
   Gleiche Angaben und gleiche Woche ergeben immer denselben Plan, deshalb wird er nicht gespeichert, sondern berechnet. */
var POSN={tw:'Tor',iv:'Innenverteidigung',av:'Außenverteidigung',dm:'Sechser',zm:'Achter',om:'Zehner',fl:'Flügel',st:'Sturm'};
var ZIN={tempo:'Tempo',kraft:'Kraft',technik:'Technik',abschluss:'Abschluss',ausdauer:'Ausdauer',kopf:'Spielverständnis',mut:'Selbstvertrauen'};
var SCN2={kn:'Knöchel',kr:'Knie',os:'Oberschenkel',le:'Leiste',ru:'Rücken',sc:'Schulter'};
var AGN={'13':'13 oder 14','15':'15 oder 16','17':'17 oder 18','19':'19 oder älter'};
var GEN={};
function genClear(){GEN={}}
function age(){return +S.prof.ag||17}
function hasEq(k){return S.prof.eq.indexOf(k)>-1}
/* Passt eine Einheit zu Alter, Material und Zeit? */
function okSes(id,mx){var x=MET[id];if(!x||!SES[id]){return false}if(x.ma&&age()<x.ma){return false}if(x.rq&&!hasEq(x.rq)){return false}if(mx&&mins(id)>mx){return false}return true}
var POOL={
speed:['F2','G38','G8','G37'],
legs:['G7','G1','G34'],
upper:['G6','G14','G15','G13','G2','G17','G16','G20'],
full:['G11','G35'],
core:['G36','G9','G18'],
tech:['F1','F15','F7','F14','F17','F19','F8','F6'],
finish:['F16','F12','F5'],
run:['G31','G33','G32'],runE:['G30'],
scan:['F9','F3','F14'],
one:['F15','F18','F36'],
light:['F6','F7','F9','F20'],
short:['F7','F6','F8','F20'],
upS:['G6','G20'],
rec:['R3','R5','R11','R8'],
guard:['G10','G9','G42','G40']};
/* Einheiten je Position, die wichtigste zuerst */
var POSP={tw:['F30','F31','F32','F43'],iv:['F34','F33','F5'],av:['F35','F36','F34'],dm:['F40','F34','F5'],zm:['F42','F40','F41','F5'],om:['F41','F16','F18','F15'],fl:['F36','F37','F39'],st:['F38','F39','F12']};
var GUARD={kn:['G40'],kr:['G41'],os:['G42','G19'],le:['G43'],ru:['G44'],sc:['G45']};
function breakOn(d){return !!(S.prof.br&&d<=S.prof.br)}
function teamOn(d){return !breakOn(d)&&S.prof.td.indexOf(wdi(d))>-1}
function matchOn(d){return !breakOn(d)&&S.prof.gd===wdi(d)}
function weekNo(m){return Math.round((pd(m)-pd('2026-01-05'))/6048e5)}
function rot(l,n){return l.length?l[((n%l.length)+l.length)%l.length]:null}
/* n Tage aus einer Liste wählen: möglichst viel Abstand, bei Gleichstand der frühere Tag */
function spread(l,n,fix,fst){var best=null,bs=-1e9;if(n>=l.length){return l.slice()}
 (function go(i,a){var s,k,g;if(a.length===n){s=0;for(k=0;k<a.length;k++){if(k){g=a[k]-a[k-1];s+=g===1?-6:Math.min(g,3)}
   (fix||[]).forEach(function(f){var z=Math.abs(f-a[k]);if(z===1){s-=3}})}if(fst&&a[0]===l[0]){s+=5}if(s>bs){bs=s;best=a.slice()}return}
  for(;i<l.length;i++){a.push(l[i]);go(i+1,a);a.pop()}})(0,[]);return best||[]}
/* Kurzer Zusatz, der wirklich zur Position passt */
var PSH={tw:['G45','F7'],iv:['F9','F8'],av:['F8','F7'],dm:['F9'],zm:['F9'],om:['F9','F7'],fl:['F20','F6'],st:['F12']};
/* Ein Wunsch wird zu einer Einheit: p = Liste, h = hart erlaubt, mx = höchstens, mi = mindestens so viele Minuten. Wer ins Studio kann, trainiert dort. */
function choose(p,o){var g,s=p.length?((o.n%p.length)+p.length)%p.length:0,l=p.slice(s).concat(p.slice(0,s)).filter(function(id){var x=MET[id];return okSes(id,o.mx)&&(!x.ps||x.ps.indexOf(S.prof.po)>-1)&&o.used.indexOf(id)<0&&(o.h||!x.h)&&(!o.i||x.i<=o.i)});
 g=l.filter(function(id){return MET[id].rq==='gym'||MET[id].rq==='bar'});if(g.length&&hasEq('gym')){l=g.filter(function(id){return MET[id].rq==='gym'})}else if(g.length){l=g}
 if(o.mi){g=l.filter(function(id){return mins(id)>=o.mi});if(g.length){l=g}}
 return l[0]||null}
function goalPool(z,h){var tw=S.prof.po==='tw';
 if(tw&&z==='technik'){return ['F30','F32','F43','F7','F8']}
 if(tw&&(z==='mut'||z==='abschluss')){return ['F31','F43','F30']}
 if(z==='tempo'){return h?POOL.speed:['G19','F15','G42']}
 if(z==='kraft'){return null}
 if(z==='technik'){return POOL.tech}
 if(z==='abschluss'){return ({st:['F38'],fl:['F37']}[S.prof.po]||[]).concat(POOL.finish)}
 if(z==='ausdauer'){return h?POOL.run:POOL.runE}
 if(z==='kopf'){return POOL.scan}
 return POOL.one}
/* Grundplan aus den Angaben. Kraft, Beweglichkeit und Regeneration ergänzt danach fillWeek (wo.js). */
function baseWeek(m){var P=S.prof,out=[[],[],[],[],[],[],[]],ty=[],n=weekNo(m),i,d,used=[],F=[],T=[],Pd=[],N=[],hard=[],brkN=0,mx=P.mn===30?35:(P.mn===45?50:65),mi=P.mn===60?35:25,nx=P.nx,z1,z2,W,mains,rest=-1,brk,cap,q,res;
 if(!profOk(P)){return out}
 function put(k,id,why){if(id&&used.indexOf(id)<0&&!out[k].some(function(x){return x[0]===id})){out[k].push([id,why||'']);if(!/^[RM]/.test(id)){used.push(id)}if(MET[id].h){hard.push(k)}return true}return false}
 for(i=0;i<7;i++){d=addD(m,i);if(breakOn(d)){brkN++}
  if(teamOn(d)){put(i,'M1','Team')}
  if(matchOn(d)){put(i,'M2','Spieltag');ty[i]='M'}
  else if(matchOn(addD(d,1))){ty[i]='P'}else if(matchOn(addD(d,-1))){ty[i]='N'}else{ty[i]=teamOn(d)?'T':'F'}
  if(ty[i]==='F'){F.push(i)}else if(ty[i]==='T'){T.push(i)}else if(ty[i]==='P'&&!teamOn(d)){Pd.push(i)}else if(ty[i]==='N'&&!teamOn(d)){N.push(i)}}
 /* Erste Woche: erst ab heute planen, und gleich heute etwas anbieten */
 var fw=!!(S.acct.sd&&m===mon(S.acct.sd));if(fw){F=F.filter(function(k){return addD(m,k)>=S.acct.sd});T=T.filter(function(k){return addD(m,k)>=S.acct.sd});if(F.length>2){nx=Math.min(nx,Math.ceil(F.length*5/7)+T.length)}}
 brk=brkN>=5;if(age()<15){nx=Math.min(nx,3)}
 /* Ein freier Tag muss bleiben: der Tag nach dem Spiel, sonst ein freier Tag am Ende der Woche */
 if(!N.length&&F.length){rest=F.length>1||T.length>5?F[F.length-1]:-1;if(F.length>nx){rest=-2}if(rest>=0){F=F.filter(function(x){return x!==rest})}}
 z1=P.zi[0];z2=P.zi[1]||(z1==='technik'?'abschluss':'technik');
 /* Ohne zweites Ziel füllt eine Balleinheit die Lücke. Sie heißt dann nicht „Ziel“. */
 function zl(z){return P.zi.indexOf(z)>-1?'Ziel: '+ZIN[z]:(P.po==='tw'?'Position: Tor':ZIN[z])}
 /* Wünsche der Woche in der Reihenfolge ihrer Wichtigkeit: z = Ziel, p = Position, s = Kraft, r = Lauf */
 if(brk){W=nx===2?[['z',z1],n%2||!P.zi[1]?['p']:['z',z2]]:(nx===3?[['z',z1],['p'],n%2?['z',z2]:['s']]:(nx===4?[['z',z1],['s'],['p'],n%2?['z',z2]:['r']]:[['z',z1],['s'],['p'],['z',z2],['r']]))}
 else{W=nx===2?[['z',z1],n%2||!P.zi[1]?['p']:['z',z2]]:(nx===3?[['z',z1],['p'],n%2?['z',z2]:['s']]:(nx===4?[['z',z1],['p'],['z',z2],['s']]:[['z',z1],['p'],['z',z2],['s'],['z',z1]]))}
 mains=spread(F,Math.min(fw?Math.min(nx,Math.max(1,Math.ceil(F.length*5/7))):nx,F.length),out.map(function(x,k){return ty[k]==='M'?k:-9}),fw);
 /* Gibt es weniger freie Tage als Wünsche, wechseln Ziel, Position und Kraft von Woche zu Woche. Das wichtigste Ziel bleibt so oft wie möglich. */
 (function(){var k,a;if(mains.length<1||mains.length>=W.length){return}
  if(mains.length===1){k=[0,1,0,Math.min(2,W.length-1)][((n%4)+4)%4];a=W.splice(k,1)[0];W.unshift(a);return}
  k=mains.length-1+(((n%(W.length-mains.length+1))+(W.length-mains.length+1))%(W.length-mains.length+1));a=W.splice(k,1)[0];W.splice(mains.length-1,0,a)})();
 cap=age()<15?1:(brk?(age()<17?2:3):2);
 function near(k){return hard.some(function(h){return Math.abs(h-k)<=1})||(k===0&&dayHardPrev(m))||(k===6&&matchOn(addD(m,7)))}
 function hardN(){return hard.filter(function(k){return ty[k]!=='M'}).length}
 /* Kraft im Wechsel: ganzer Körper, Oberkörper, Beine. Rund um harte Tage zuerst der Oberkörper. Wer ins Studio kann, trainiert dort. */
 function strong(k,x,far,o){var l=[POOL.full,POOL.upper,POOL.legs],i=((x%3)+3)%3,up,ord,j,r;
  if(age()<15){return choose(x%2?['G35','G20']:['G34','G35'],o)}
  up=used.some(function(y){return POOL.upper.indexOf(y)>-1});
  ord=matchOn(addD(m,k+2))?[1,0,2]:(near(k)?(up?[0,1,2]:[1,0,2]):(k===6?(x%2?(up?[0,2,1]:[1,0,2]):[2,0,1]):(up&&i===1?[2,0,1]:[i,(i+1)%3,(i+2)%3])));
  for(j=0;j<3;j++){r=choose(l[ord[j]].filter(function(id){return (id!=='G1'||(age()>=17&&(brk||far)))&&(!hasEq('gym')||MET[id].rq==='gym')}),o);if(r){return r}}
  return null}
 function wish(w,k,seed){var h=hardN()<cap&&!near(k)&&ty[k]==='F'&&!matchOn(addD(m,k+2)),o={mx:mx,mi:mi,used:used,n:n+seed,h:h},id=null,far=ty[k]==='F'&&!near(k)&&!matchOn(addD(m,k+2))&&!matchOn(addD(m,k+3)),z=w[1];
  if(z==='tempo'||z==='ausdauer'||w[0]==='r'){o.mi=0}
  if(w[0]==='p'){id=choose(POSP[P.po],o);return id?[id,'Position: '+POSN[P.po]]:[choose(['F15','F5','F12','F6'],o)||choose(['G35','G34'],o),'Technik']}
  if(w[0]==='s'||z==='kraft'){o.h=o.h&&far;id=strong(k,n+k+seed,far,o)||choose(['G35','G34','G20'],o);return [id,z==='kraft'?'Ziel: Kraft':'Kraft']}
  if(w[0]==='r'){id=choose(o.h?POOL.run:POOL.runE,o)||choose(POOL.runE,o);return [id,'Ausdauer']}
  id=choose(goalPool(z,o.h),o)||choose(goalPool(z,false),o)||choose(POOL.tech,o);return [id,zl(z)]}
 /* Harte Wünsche zuerst auf die besten Tage */
 q=W.slice(0,mains.length).map(function(w,j){return {w:w,j:j,h:(w[0]==='z'&&(w[1]==='tempo'||w[1]==='ausdauer'))||w[0]==='r'}});
 q.sort(function(a,b){return (b.h-a.h)||(a.j-b.j)});
 var free=mains.slice();
 q.forEach(function(x,j){var k,best=free[0],bs=-1e9;
  free.forEach(function(f){var s=0,g;if(x.h){s-=near(f)?20:0;if(P.gd>=0&&!breakOn(addD(m,f))){g=(P.gd-f+7)%7;s+=g>=3&&g<=5?3:(g===2?0:-4)}}else{s+=near(f)?2:0}s-=f*.01;if(s>bs){bs=s;best=f}});
  k=best;free=free.filter(function(f){return f!==k});res=wish(x.w,k,x.j*2);put(k,res[0],res[1])});
 /* Alle sechs Wochen misst der Spieler, ob er besser wird */
 (function(){var a=S.acct.sd?weekNo(mon(S.acct.sd)):null,k;if(a!==null&&TP&&P.tp!==0&&!NOTP&&S.acct.sd<=TP.to){a=Math.max(a,weekNo(mon(TP.to)))}if(a===null||((n-a)%6+6)%6!==1||!okSes('T1',mx)){return}
  k=mains.filter(function(x){return out[x].length===1&&!MET[out[x][0][0]].h&&out[x][0][1]!=='Ziel: '+ZIN[z1]})[0];if(k!==undefined){out[k]=[['T1','Alle sechs Wochen']]}})();
 /* Rest der Wünsche als kurzer Zusatz an Teamtagen, danach am Tag vor dem Spiel, ganz zum Schluss als zweite Einheit an freien Tagen */
 var add=W.slice(mains.length),slots=T.slice(),sl2=mains.filter(function(k){return !out[k].some(function(x){return MET[x[0]].h})});
 if(T.length>add.length){slots=spread(T,add.length)}
 add.forEach(function(w,j){var k,id=null,why,o={used:used,n:n+j,h:false,i:6},z=w[1];
  why=w[0]==='p'?'Position: '+POSN[P.po]:(w[0]==='s'?'Kraft':(w[0]==='r'||z==='ausdauer'?'Rumpf':zl(z)));
  if(slots.length){k=slots.shift();o.mx=30;
   id=w[0]==='s'||z==='kraft'?choose(age()<15||used.some(function(x){return POOL.upper.indexOf(x)>-1})?['G36','G9']:POOL.upS,o)||choose(['G36'],o):(z==='tempo'?choose(['G42'],o):(z==='ausdauer'||w[0]==='r'?choose(['G36','G9'],o):(z==='kopf'?choose(['F9'],o)||choose(['F10'],o):(z==='mut'?choose(['F22','F20'],o):(z==='abschluss'?choose(['F12'],o):(w[0]==='p'?choose(PSH[P.po],o):choose(P.po==='tw'?['F7','F8']:POOL.short,o)))))));
   if(z==='tempo'){why='Schutz fürs Tempo'}
   if(!id){id=choose(POOL.short,o);why='Technik'}
   if(!id){id=choose(['G36','G9'],o);why='Rumpf'}}
  else if(Pd.length&&!out[Pd[0]].length&&out.filter(function(x,y){return !x.length&&y!==Pd[0]}).length){k=Pd[0];o.mx=25;o.i=4;id=choose(POOL.light,o);why='Locker vor dem Spiel'}
  else if(sl2.length&&age()>=15&&P.mn>30){k=sl2.shift();o.mx=30;id=w[0]==='s'||z==='kraft'?choose(POOL.upS,o)||choose(['G36'],o):choose(POOL.short,o);if(id&&!(w[0]==='s'||z==='kraft')){why='Technik'}}
  if(id){put(k,id,why)}});
 /* Schutz: mindestens ein kurzer Block pro Woche, passend zu den gewählten Stellen. Er kommt auf den Tag mit dem meisten Platz. */
 (function(){var ar=P.sc.filter(function(a){return !GUARD[a].some(function(x){return used.indexOf(x)>-1})}),nG=ar.length>=2?2:1,c,j,k,id,a,dys;
  function own(z){return out[z].reduce(function(p,x){return p+(/^M/.test(x[0])?0:mins(x[0]))},0)}
  function room(z,id){return ty[z]==='T'?own(z)+mins(id)<=35:own(z)+mins(id)<=Math.max(45,P.mn*1.15+12)}
  dys=out.map(function(x,k){return k}).filter(function(k){return (ty[k]==='F'||ty[k]==='T')&&k!==rest&&out[k].length>0&&out[k].length<3});if(!dys.length){dys=F.slice()}
  dys.sort(function(a,b){return (own(a)-own(b))||(a-b)});
  for(j=0;j<nG&&dys.length;j++){a=ar.length?rot(ar,n+j):null;c=(a?GUARD[a]:POOL.guard).filter(function(x){return okSes(x,25)&&used.indexOf(x)<0});id=rot(c,n);if(!id){continue}
   k=dys.filter(function(z){return room(z,id)&&!(/^G(42|19|10)$/.test(id)&&(matchOn(addD(m,z+1))||(out[z+1]||[]).some(function(y){return MET[y[0]].sp&&y[0]!=='M2'})))})[0];
   if(k===undefined){id=c.slice().sort(function(x,y){return mins(x)-mins(y)})[0];k=dys.filter(function(z){return room(z,id)})[0]}if(k===undefined){k=dys.filter(function(z){return ty[z]==='F'})[0]}if(k===undefined){k=dys[0]}
   put(k,id,a?'Schutz: '+SCN2[a]:'Schutz');dys=dys.filter(function(z){return z!==k})}})();
 /* Tag nach dem Spiel, Tag vor dem Spiel, freier Tag */
 N.forEach(function(k){put(k,rot(POOL.rec,n),'Erholung')});
 for(i=0;i<7;i++){if(ty[i]==='P'){if(z1==='mut'||z1==='kopf'||z2==='mut'||z2==='kopf'){put(i,'F11','Kopf vor dem Spiel')}else if(!out[i].length){put(i,'R12','Locker vor dem Spiel')}}}
 for(i=0;i<7;i++){if((ty[i]==='F')&&!out[i].length&&(i===rest||(rest===-2&&i===6))){if(z1==='mut'||z2==='mut'){put(i,rot(['F22','F21','F24'],n),'Ziel: Selbstvertrauen')}else if(z1==='kopf'||z2==='kopf'){put(i,rot(['F21','F10','F24'],n),'Ziel: Spielverständnis')}else if(n%2){put(i,'F24','Kopf')}}}
 /* Winterplan einsetzen. Der Tag nach dem letzten Sprint bleibt frei, dann beginnt der eigene Plan. */
 for(i=0;i<7;i++){d=addD(m,i);if(tpOn(d)){out[i]=tpList(d)}else if(tpOn(addD(d,-1))){out[i]=out[i].filter(function(x){return /^[MR]/.test(x[0])})}}
 return out}
/* Liegt am Sonntag davor ein harter Tag? (Spiel oder harte Einheit aus der Vorwoche) */
function dayHardPrev(m){var d=addD(m,-1),g=GEN[mon(d)];return matchOn(d)||!!(g&&g[6].some(function(x){return MET[x[0]]&&MET[x[0]].h}))}
function genDay(d){var m=mon(d),g=GEN[m];if(!S.prof.po||(S.acct.sd&&d<S.acct.sd)){return []}
 if(!g){GEN[m]=[[],[],[],[],[],[],[]];g=GEN[m]=genWeek(m)}return g[wdi(d)]}
/* ---------- Winterplan: für alle gleich, bis zum letzten Tag. Danach gilt nur noch der eigene Plan. ---------- */
var NOTP=0;
function tpOn(d){return !NOTP&&!!TP&&S.prof.tp!==0&&d>=TP.from&&d<=TP.to&&d>=(S.acct.tps||S.acct.sd||TP.from)}
function tpSoon(){return !!TP&&S.prof.tp!==0&&today()<=TP.to}
/* Wer die App schon vorher hatte, startet heute mit dem Winterplan. Ist heute schon etwas abgehakt, erst morgen. */
function tpInit(){var a=S.acct,t=today();if(!a.sn||a.tps||!TP){return}a.tps=a.sd&&a.sd>=t&&!anyDone(t)?a.sd:(anyDone(t)?addD(t,1):t);genClear();later()}
function anyDone(d){return Object.keys(wk(d).done).some(function(k){return k.slice(0,10)===d})}
/* Unter 15 gibt es statt der langen Sprinttage den kurzen. Spiel und Teamtraining gehen immer vor. */
function tpList(d){var l=(TP.days[d]||[]).map(function(id){return age()<15&&/^V(8|9|10)$/.test(id)?'V7':id});
 if(matchOn(d)){return [['M2','Spieltag']]}if(teamOn(d)){return [['M1','Team']]}
 if(matchOn(addD(d,1))||matchOn(addD(d,-1))||teamOn(addD(d,1))||teamOn(addD(d,-1))){l=l.filter(function(id){return !/^V(9|10)$/.test(id)&&!(MET[id].h&&(matchOn(addD(d,1))||matchOn(addD(d,-1))))})}
 return l.map(function(id){return [id,'Winterplan']})}
/* ---------- Knie und Schulter: kurze Pflege für jeden Tag ---------- */
function crOn(){return S.prof&&Array.isArray(S.prof.cr)?S.prof.cr:[]}
function crCalm(d){return (tpOn(d)&&!tpList(d).length)||matchOn(d)||matchOn(addD(d,1))}
/* Vergangene Tage bleiben, wie sie waren. Ab heute kommt die Pflege dazu oder verschwindet. */
function crSet(l){var t=today(),i,d,x;
 for(i=1;i<=56;i++){d=addD(t,-i);if(S.acct.sd&&d<S.acct.sd){break}if(!wk(d).pl[d]){x=ids(d);if(x.length){wk(d,true).pl[d]=x}}}
 S.prof.cr=l;genClear();
 Object.keys(S.W).forEach(function(m){var p=S.W[m].pl;Object.keys(p).forEach(function(q){var y;if(q<t){return}y=p[q].filter(function(id){return !isCr(id)||isDone(q,id)});if(l.length&&!y.some(isCr)){y.push(crId(q,l,crCalm(q)))}p[q]=y})});
 undoBuf=null;sweep();flush()}
/* Ein Satz zum Tag: warum er so aussieht */
function focusOf(d){var g=genDay(d),kp=kpOf(mon(d)),l=ids(d).filter(function(x){return !isCr(x)}),h=l.some(function(id){return mt(id).h}),w;
 if(matchOn(d)){return 'Spieltag. Nimm dir zwei Dinge vor, der Rest kommt von allein.'}
 if(matchOn(addD(d,1))){return 'Morgen ist Spiel. Heute bleibt alles locker, damit die Beine frisch sind.'}
 if(matchOn(addD(d,-1))){return 'Gestern war Spiel. Locker bewegen hilft mehr als liegen bleiben.'}
 if(kp&&d>=kp.f&&kp.g[wdi(d)]&&!wk(d).pl[d]){return kp.g[wdi(d)]}
 if(tpOn(d)&&!teamOn(d)&&!tpList(d).length&&l.length){return 'Der Winterplan macht heute Pause. Es bleibt bei etwas Lockerem.'}
 if(tpOn(d)&&!teamOn(d)&&l.length>tpList(d).length){return h?'Zuerst der Winterplan, danach dein Extra. Es ist ein harter Tag, also lass dir Zeit.':'Der Winterplan und dein Extra für heute. Damit machst du mehr als verlangt.'}
 if(tpOn(d)&&!teamOn(d)){return l.length?(h?'Das steht heute im Winterplan. Es ist ein harter Tag, also mach danach nichts Schweres mehr.':'Das steht heute im Winterplan. Heute bleibt es ruhiger.'):'Ruhetag im Winterplan. Heute wird dein Körper stärker.'}
 if(h){return 'Heute ist dein harter Tag. Davor und danach ist es ruhiger.'}
 if(teamOn(d)&&l.length>1){return 'Mach das kurz vor dem Teamtraining oder danach. Dein Team zählt heute am meisten.'}
 if(teamOn(d)){return 'Heute zählt nur dein Teamtraining.'}
 w=(g[0]||[])[1]||'';if(/^Ziel: /.test(w)){return 'Heute geht es um dein Ziel: '+w.slice(6)+'.'}if(/^Position: /.test(w)){return 'Heute trainierst du genau das, was deine Position braucht.'}
 if(w==='Beweglichkeit'){return 'Heute machst du dich beweglicher. Das hilft bei Tempo und Drehungen.'}if(w==='Regeneration'){return 'Heute erholst du dich aktiv, damit das harte Training wirkt.'}
 return ''}
/* Angaben geändert: Vergangenes bleibt, ab heute wird neu gebaut. Erledigtes von heute bleibt stehen. */
function replan(np){var t=today(),i,d,l,keep;
 for(i=1;i<=56;i++){d=addD(t,-i);if(S.acct.sd&&d<S.acct.sd){break}if(!wk(d).pl[d]){l=ids(d);if(l.length){wk(d,true).pl[d]=l}}}
 keep=ids(t).filter(function(id){return isDone(t,id)});
 var mine={};Object.keys(S.W).forEach(function(m){Object.keys(S.W[m].pl).forEach(function(q){if(q>=t){l=ids(q).filter(function(id){return SES[id].own&&!SES[id].vr&&!(q===t&&isDone(q,id))});if(l.length){mine[q]=l}}})});
 Object.keys(S.W).forEach(function(m){Object.keys(S.W[m].pl).forEach(function(d){if(d>=t){delete S.W[m].pl[d]}})});
 S.prof=cleanProf(np);S.prof.x=(S.prof.x||0)+1;genClear();
 if(keep.length){l=genDay(t).map(function(x){return x[0]});wk(t,true).pl[t]=keep.concat(l.filter(function(x){return keep.indexOf(x)<0}))}
 /* Eigene Workouts bleiben stehen. Ersetzt eins eine Einheit aus dem Plan, kommt sie nicht zurück. */
 Object.keys(mine).forEach(function(q){var a=mine[q],tw=a.map(function(x){return wTwin(q,S.own.s[x])}),g=ids(q).filter(function(id){return isDone(q,id)||(tw.indexOf(id)<0&&!a.some(function(x){return SES[x].org===id}))});wk(q,true).pl[q]=g.concat(a);restLast([{op:'own',d:q}])});
 undoBuf=null;sweep();flush()}

/* Teil 3b: Die Woche. Zu jedem Plan kommen Kraft, zweimal Beweglichkeit und Regeneration dazu. Ist die KI an, plant sie die Woche.
   Dieselben Regeln prüfen dann jeden Vorschlag der KI: Ruhetage, Spieltage, harte Tage und Winterplan stehen fest. */
var XALL=0,WMOB=['R17','R18','R11','R2','R5'],WREG=['R13','R4','R3','R8','R1'];
/* Muskelgruppen als Bits: 1 Druck, 2 Zug, 4 Beine. Dieselbe Gruppe steht nie an zwei Tagen hintereinander. */
var WGR={G14:1,G22:1,G2:1,G12:1,G15:2,G3:2,G6:3,G17:3,G13:3,G16:3,G20:3,G21:3,G1:4,G7:4,G34:4,G11:7,G35:7,V12:4,V13:3};
function xOn(d){return !!XALL||!!(S.acct.xs&&d>=S.acct.xs)}
/* Wer die App schon hat, bekommt die Extras ab heute, am Nachmittag oder nach dem Training erst ab morgen */
function woInit(){var a=S.acct,t=today();if(!a.sn||a.xs){return}a.xs=a.sd!==t&&(anyDone(t)||new Date().getHours()>=15)?addD(t,1):t;genClear();later()}
function wStr(id){return !/^V/.test(id)&&!!MET[id]&&MET[id].g==='Kraft'}
function wMob(x){return x[1]==='Beweglichkeit'||(WMOB.indexOf(x[0])>-1&&x[1]!=='Erholung')}
/* Mit Schulter- oder Knie-Pflege: keine Einheit mit Übungen, die dort reizen. Brust geht dann mit Kurzhanteln. */
function wSoft(id){return flat(id,1).some(function(x){return crBad(x[0])})?(WGR[id]&1&&okSes('G22')?'G22':''):id}
function wReg(x){return x[1]==='Erholung'||x[1]==='Regeneration'||WREG.indexOf(x[0])>-1}
function wLite(id){return /^R/.test(id)||MET[id].i<=2.5}
function wOwn(l){return l.reduce(function(p,x){return p+(/^M/.test(x[0])?0:mins(x[0]))},0)}
function wLoad(o){return o.reduce(function(p,l){return p+l.reduce(function(q,x){return q+mins(x[0])*MET[x[0]].i},0)},0)}
function wLim(){return age()<15?2500:(age()<17?2900:3400)}
/* Ein Tag mit allem, was die Regeln wissen müssen */
function wDay(m,k){var d=addD(m,k),l=tpOn(d)?tpList(d):null,t={d:d,tp:!!l&&!matchOn(d)&&!teamOn(d)};t.team=teamOn(d);
 t.tr=(t.tp&&!l.length)||(!t.tp&&!t.team&&!matchOn(d)&&tpOn(addD(d,-1)));t.big=t.tp&&l.some(function(x){return /^V(9|10)$/.test(x[0])});
 t.ty=matchOn(d)?'M':(matchOn(addD(d,1))?'P':(matchOn(addD(d,-1))?'N':(t.team?'T':'F')));
 t.open=xOn(d)&&(!S.acct.sd||d>=S.acct.sd);t.shut=/-(12-2[456]|01-01)$/.test(d);return t}
function wCtx(m){return [0,1,2,3,4,5,6].map(function(k){return wDay(m,k)})}
/* Was am Rand der Nachbarwoche feststeht */
function wEdge(d){var p=kpOf(mon(d));if(p){return p.d[wdi(d)]}return tpOn(d)?tpList(d):(matchOn(d)?[['M2','']]:[])}
/* Wie viel gehört in die Woche? s Kraft, m Beweglichkeit, r Regeneration */
function wGoal(c){var P=S.prof,n=c.filter(function(t){return t.open}).length,a=age(),tm=c.filter(function(t){return t.team||t.ty==='M'}).length,s=a<15?1:(P.nx<=2?1:(P.nx===3?2:(tm>=4?2:3)));
 if(a<17){s=Math.min(s,2)}if(n<7){s=n>=3?Math.max(1,Math.floor(s*n/7)):0}return {n:n,s:s,m:n>=3?2:(n===2?1:0),r:n>=5?1:0}}
function wCap(t){var a=age();return t.team?(a<15?30:45):(a<15?60:(S.prof.mn===30?65:(S.prof.mn===45?90:115)))}
/* Passt eine Einheit an diesen Tag? out ist die Woche, so weit sie schon steht */
function wFit(c,k,id,out,m){var x=MET[id],t=c[k],l,lt,gr,h,hn,cap;if(!x||!SES[id]||!t.open||/^[MVTX]/.test(id)||isCr(id)||!okSes(id)||(x.ps&&x.ps.indexOf(S.prof.po)<0)){return false}
 l=out[k].map(function(y){return y[0]});lt=wLite(id);gr=WGR[id]||0;
 if(l.indexOf(id)>-1||t.ty==='M'||l.filter(function(y){return !/^M/.test(y)}).length>=4){return false}
 if((t.tr||t.ty==='N'||t.big)&&!lt){return false}
 if(t.ty==='P'&&(x.i>4||x.lg||x.sp||x.h||gr&4)){return false}
 if(t.team&&(x.h||x.i>6.5||mins(id)>35)){return false}
 if(t.tp&&(x.h||x.sp||x.lg||gr&4||x.g==='Ausdauer')){return false}
 if(wOwn(out[k])+mins(id)>wCap(t)+(lt?15:0)){return false}
 function at(z){return z<0||z>6?wEdge(addD(m,z)):out[z]}
 function hd(z){return at(z).some(function(y){return MET[y[0]]&&MET[y[0]].h})}
 h=x.h||x.lg||x.sp;if(h){hn=out.filter(function(o,z){return z!==k&&c[z].ty!=='M'&&o.some(function(y){return MET[y[0]].h})}).length;cap=age()<15?1:(breakOn(t.d)&&age()>=17?3:2);
  if(hn>=cap||hd(k)||hd(k-1)||hd(k+1)||matchOn(addD(t.d,2))||t.team){return false}}
 if(gr){if(l.some(function(y){return wStr(y)||(WGR[y]||0)&gr})){return false}
  if([k-1,k+1].some(function(z){return at(z).some(function(y){return !/^V/.test(y[0])&&(WGR[y[0]]||0)&gr})})){return false}
  if(gr&4&&(hd(k)||hd(k+1))){return false}}
 return true}
/* n Tage auswählen, die zusammen am besten passen */
function wPick(n,ok,sc,pair){var l=[0,1,2,3,4,5,6].filter(ok),best=[],bs=-1e9;
 (function go(i,a,s){if(a.length===n||i>=l.length){if(a.length>best.length||(a.length===best.length&&s>bs)){best=a.slice();bs=s}if(a.length===n){return}}
  for(;i<l.length;i++){go(i+1,a.concat(l[i]),s+sc(l[i])+a.reduce(function(p,z){return p+pair(l[i]-z)},0))}})(0,[],0);return best}
function fillWeek(m,out,c){var g,n=weekNo(m),used=[],gym=hasEq('gym'),i,k,mx=S.prof.mn===30?35:(S.prof.mn===45?50:65),need,sl,keep;
 c=c||wCtx(m);g=wGoal(c);if(!g.n){return out}
 out.forEach(function(l){l.forEach(function(x){used.push(x[0])})});
 function cnt(f){return out.reduce(function(p,l){return p+l.filter(f).length},0)}
 function has(k,f){return out[k].some(f)}
 function hard(k){return has(k,function(x){return MET[x[0]].h})}
 function empt(){return c.filter(function(t,k){return t.open&&!out[k].length}).length}
 /* Ein Tag pro Woche bleibt ganz frei */
 function fre(k){return out[k].length>0||g.n<6||empt()>1}
 function put(k,id,w){out[k].push([id,w]);used.push(id)}
 function nice(l){var o=l.filter(function(id){return !flat(id,1).some(function(x){return crBad(x[0])})});return o.length?o:l}
 /* Kraft: im Studio Druck und Zug im Wechsel, sonst mit dem eigenen Körper */
 sl=age()<15?['G20','G35']:(gym?(n%2?['G15','G14']:['G14','G15']).concat(age()>=17?['G17','G6','G13','G22','G7']:['G6','G13','G22','G7']):(hasEq('bar')?['G16','G20','G35','G34']:['G20','G35','G34']));
 function str(k){var l=nice(sl).filter(function(id){return used.indexOf(id)<0&&mins(id)<=mx&&wFit(c,k,id,out,m)}),r=wLim()-wLoad(out),f=l.filter(function(id){return mins(id)*MET[id].i<=r});
  return f[0]||(cnt(function(x){return wStr(x[0])})?null:l.sort(function(a,b){return mins(a)-mins(b)})[0])||null}
 need=g.s-cnt(function(x){return wStr(x[0])});
 while(need-->0){k=wPick(1,function(z){return fre(z)&&!!str(z)},function(z){var t=c[z],s=t.tp&&out[z].length?2:(out[z].length?.5:1.5);if(hard(z)){s-=t.tp?1:2}if(t.team){s-=1}if(t.shut){s-=1}
   [z-1,z+1].forEach(function(y){if(out[y]&&has(y,function(x){return wStr(x[0])})){s-=2}});return s-wOwn(out[z])/80-z*.01},function(){return 0})[0];if(k===undefined){break}put(k,str(k),'Kraft')}
 /* Regeneration: am liebsten am Tag nach dem härtesten Tag */
 if(g.r&&!cnt(wReg)){sl=(gym&&age()>=15?['R13','R4','R3','R8']:['R4','R3','R8']);i=((n%2)+2)%2;if(!gym&&i){sl=['R3','R4','R8']}
  k=wPick(1,function(z){return fre(z)&&c[z].ty!=='P'&&wFit(c,z,sl[0],out,m)},function(z){return (z&&hard(z-1)?3:0)+(out[z].length?0:2)-(hard(z)?2:0)-(c[z].team?1.5:0)-(c[z].shut?1:0)-wOwn(out[z])/80-z*.01},function(){return 0})[0];
  if(k!==undefined){put(k,sl[0],'Regeneration')}}
 /* Beweglichkeit: zweimal, mit Abstand */
 need=g.m-cnt(wMob);keep=[];out.forEach(function(l,z){if(l.some(function(x){return WMOB.indexOf(x[0])>-1})){keep.push(z)}});
 if(need>0){sl=nice(['R17','R18','R11','R2','R5']).filter(function(id){return used.indexOf(id)<0});if(((n%2)+2)%2&&sl[1]){sl=[sl[1],sl[0]].concat(sl.slice(2))}
  function pr(g){g=Math.abs(g);return g<2?-6:(g===2?0:1)}
  var fr=empt();k=wPick(need,function(z){return (out[z].length>0||g.n<6||fr>1)&&!has(z,wMob)&&c[z].ty!=='M'&&wFit(c,z,sl[0],out,m)},function(z){return (out[z].length?0:2)+(c[z].tr?1:0)-(hard(z)?1:0)-(c[z].ty==='N'?1:0)-(c[z].team?1:0)-(has(z,wReg)?3:0)-wOwn(out[z])/80+keep.reduce(function(p,y){return p+pr(z-y)},0)-z*.01},pr);
  /* Zwei freie Tage gleichzeitig zu füllen darf den letzten freien Tag nicht kosten */
  k.forEach(function(z){if(!fre(z)){z=wPick(1,function(y){return out[y].length>0&&!has(y,wMob)&&wFit(c,y,sl[0],out,m)},function(y){return -(hard(y)?1:0)-(has(y,wReg)?3:0)-wOwn(out[y])/80+k.reduce(function(p,q){return p+(q===z?0:pr(y-q))},0)},function(){return 0})[0]}
   if(z!==undefined&&sl.length){out[z]=out[z].filter(function(x){return x[0]!=='R12'});put(z,sl.shift(),'Beweglichkeit')}})}
 return out}
/* Trägt der Spieler selbst Kraft oder Regeneration ein, ersetzt das die geplante Einheit derselben Art. Sonst stünde beides da. */
function wTwin(d,w,no){var st=w.k==='G'&&w.e.some(function(x){return EXM[x[0]]&&/^(br|ru|sg|am|be|po)$/.test(exA(x[0]))}),mo=/mobil|dehn|beweg/i.test(w.n);
 return ids(d).filter(function(id){return !SES[id].own&&!isDone(d,id)&&(no||[]).indexOf(d+id)<0&&(st?wStr(id):(w.k==='R'&&(mo?WMOB:WREG).indexOf(id)>-1))})[0]||''}
/* ---------- Woche der KI: liegt fertig geprüft in der Woche selbst ---------- */
function cleanKp(k){var o;if(!k||typeof k!=='object'||!Array.isArray(k.d)||k.d.length!==7||!isD(k.f)){return null}
 o={x:Math.max(0,Math.min(999,Math.floor(+k.x)||0)),f:k.f,t:txt(k.t,170),g:[],d:[]};
 k.d.forEach(function(l,i){o.d.push((Array.isArray(l)?l:[]).filter(function(y){return Array.isArray(y)&&RE_ID.test(y[0])&&SES[y[0]]&&!/^X/.test(y[0])}).slice(0,6).map(function(y){return [y[0],txt(y[1],40)]}));o.g.push(txt(Array.isArray(k.g)?k.g[i]:'',90))});return o}
function kpOf(m){var k=S.W[m]&&S.W[m].kp;return !XALL&&k&&k.x===(S.prof.x||0)?k:null}
/* Der Plan einer Woche: von der KI oder nach Regeln, dazu die tägliche Pflege */
function genWeek(m){var k=kpOf(m),out=k?k.d.map(function(l){return l.map(function(x){return x.slice()})}):fillWeek(m,baseWeek(m));
 if(profOk(S.prof)&&crOn().length){out.forEach(function(x,i){var d=addD(m,i);if(!S.acct.sd||d>=S.acct.sd){x.push([crId(d,crOn(),crCalm(d)),'Jeden Tag'])}})}
 /* Eigene Einheiten stehen vor dem Teamtraining, Erholung am Ende */
 return out.map(function(x){return x.map(function(y,i){return [y,(/^M/.test(y[0])?1:(/^R/.test(y[0])||MET[y[0]].i<=2?2:0)),i]}).sort(function(a,b){return a[1]-b[1]||a[2]-b[2]}).map(function(z){return z[0]})})}
/* Woher kommt eine Einheit der KI? Immer nach festen Regeln, nie als freier Text */
function wWhy(id){var x=MET[id],z=S.prof.zi;function g(k){return z.indexOf(k)>-1?'Ziel: '+ZIN[k]:ZIN[k]}
 if(x.ps){return 'Position: '+POSN[S.prof.po]}if(WMOB.indexOf(id)>-1||(/^R/.test(id)&&WREG.indexOf(id)<0)){return 'Beweglichkeit'}if(/^R/.test(id)){return 'Regeneration'}
 return ({'Kraft':g('kraft'),'Tempo und Sprung':g('tempo'),'Tempo und Spiel':g('tempo'),'Ausdauer':g('ausdauer'),'Technik':/^F(5|12|16)$/.test(id)&&z.indexOf('abschluss')>-1?g('abschluss'):g('technik'),'Spielverständnis':g('kopf'),'Kopf':z.indexOf('mut')>-1?g('mut'):g('kopf')}[x.g])||'Schutz'}

/* Regeln fürs Training, für alle verständlich */
var RULES=[
{t:'So benutzt du die App',i:['Start: Hier steht, was heute dran ist. Tippe auf „Starten“, und die App führt dich durch.','Woche: Dein Plan für jeden Tag. Mit dem Plus trägst du etwas ein. In einer Einheit kannst du sie verschieben oder entfernen.','Büros: Alle Einheiten, alle Übungen und deine Coaches.','Trag deine Werte ein: Gewicht, Treffer oder Zeiten. Beim nächsten Mal siehst du, was du schlagen willst.']},
{t:'Die Ampel',i:['Mach den Check-in am besten jeden Morgen.','Grün: Trainiere wie geplant.','Gelb: Harte Einheiten macht die App etwas leichter.','Rot: Heute nur Erholung.','Eine ausgefallene Einheit holst du nicht nach. Mach am nächsten Tag normal weiter.']},
{t:'Wann du aufhörst',i:['Schmerz bis 2 von 10: weitermachen, aber aufpassen. Ab 3: Übung weglassen. Ab 5: Training beenden.','Zieht es beim Sprint hinten im Oberschenkel oder in der Leiste, bleib sofort stehen.','Wird etwas in zwei Tagen nicht besser, geh zum Arzt oder zur Physiotherapie.','Nach einem Schlag auf den Kopf ist Schluss für den Tag. Bei Übelkeit, Schwindel oder Verwirrung: 112.','Bei Fieber, Husten oder Gliederschmerzen gibt es keinen Sport.']},
{t:'Krafttraining',i:['Technik kommt vor Gewicht. Lass dir neue Übungen einmal zeigen.','Hör auf, wenn noch 2 bis 3 saubere Wiederholungen gehen würden.','Mehr Gewicht gibt es erst, wenn alle Sätze oben sauber klappen.','Drück schwere Gewichte nie allein. Hol dir jemanden, der dich sichert.','Zwickt ein Gelenk, tausche die Übung. Nicht durchdrücken.']},
{t:'Sprints und Sprünge',i:['Nur ausgeruht und nur aufgewärmt.','Jeder Sprint ist schnell, danach erholst du dich ganz. Lässt das Tempo nach, ist Schluss.','Nie am Tag vor oder nach einem Spiel.','Rutschiger oder gefrorener Boden ist kein Platz für Sprints.']},
{t:'Schlaf',i:['Acht bis zehn Stunden sind für Jugendliche ideal. Schlaf ist dein bestes Training.','Geh jeden Tag etwa zur gleichen Zeit ins Bett.','Leg das Handy eine Stunde vorher weg.']},
{t:'Essen und Trinken',i:['Iss drei richtige Mahlzeiten und etwas Kleines rund ums Training.','Vor dem Training helfen Nudeln, Reis, Brot oder Obst. Danach etwas mit Eiweiß dazu.','Trink über den Tag verteilt, am besten Wasser.','Energydrinks und Pulver brauchst du nicht.']},
{t:'Unterwegs sicher trainieren',i:['Sag jemandem Bescheid, wo du bist und wann du zurückkommst.','Im Dunkeln trägst du etwas Helles und bleibst auf beleuchteten Wegen.','Bei Gewitter gehst du sofort rein. Bei großer Hitze trainierst du morgens oder abends.']}
];

/* Bewegungs-Animationen: eine Figur aus Kapseln, in SVG gezeichnet und Bild für Bild berechnet.
   Pose: h Hüfte [x,y], t Neigung des Oberkörpers (0 aufrecht, 90 waagerecht nach rechts), n Kopf dazu,
   a Arme [nah, fern], l Beine [nah, fern]. Zwei oder drei Zahlen sind Winkel (0 unten, 90 rechts, 180 oben),
   drei Zahlen beim Arm und vier beim Bein sind Zielpunkt und Beugerichtung. Fehlt etwas, gilt die Pose davor.
   q: Ablauf als [Pose, Millisekunden bis dahin, Halten, ...]; negative Zeit = explosiv. Der Boden liegt bei y 134. */
var MGY=134,ML={th:25,sh:25,ft:8.6,to:30,ua:16,fa:15.5,nk:11,hd:7.3};
function mrad(a){return a*Math.PI/180}
function mfk(o,L,a){return [o[0]+L*Math.sin(mrad(a)),o[1]+L*Math.cos(mrad(a))]}
function mik(o,p,l1,l2,b){var dx=p[0]-o[0],dy=p[1]-o[1],d=Math.sqrt(dx*dx+dy*dy)||.01,m=l1+l2-.05,a=Math.atan2(dy,dx),c,g;if(d>m){p=[o[0]+dx/d*m,o[1]+dy/d*m];d=m}
 c=(l1*l1+d*d-l2*l2)/(2*l1*d);g=a-(b||1)*Math.acos(Math.max(-1,Math.min(1,c)));return [[o[0]+l1*Math.cos(g),o[1]+l1*Math.sin(g)],p]}
/* Gelenke aus einer Pose berechnen. fr = Ansicht von vorn */
function mjoint(p,fr){var h=p.h,t=p.t||0,s=[h[0]+ML.to*Math.sin(mrad(t)),h[1]-ML.to*Math.cos(mrad(t))],n=t+(p.n||0),hd=[s[0]+ML.nk*Math.sin(mrad(n)),s[1]-ML.nk*Math.cos(mrad(n))],o={h:h,s:s,hd:hd,n:n,a:[],l:[]},sw=fr?(p.sw===undefined?9:p.sw):0,hw=fr?(p.hw===undefined?5.4:p.hw):0,cx=Math.cos(mrad(t)),sx=Math.sin(mrad(t));
 p.a.forEach(function(q,i){var sg=i?-1:1,S=[s[0]+sg*sw*cx,s[1]+sg*sw*sx],r,e;if(q.length===2){e=mfk(S,ML.ua,q[0]);r=[S,e,mfk(e,ML.fa,q[1])]}else{e=mik(S,[q[0],q[1]],ML.ua,ML.fa,q[2]);r=[S,e[0],e[1]]}o.a.push(r)});
 p.l.forEach(function(q,i){var sg=i?-1:1,H=[h[0]+sg*hw*cx,h[1]+sg*hw*sx],k,r;if(q.length===3){k=mfk(H,ML.th,q[0]);r=[H,k,mfk(k,ML.sh,q[1]),q[2]]}else{k=mik(H,[q[0],q[1]],ML.th,ML.sh,q[3]);r=[H,k[0],k[1],q[2]]}r.push(mfk(r[2],ML.ft,r[3]));o.l.push(r)});
 return o}
function mlerp(a,b,u){var r,k;if(typeof a==='number'){return a+(b-a)*u}if(Array.isArray(a)){r=[];for(k=0;k<a.length;k++){r.push(mlerp(a[k],b[k]===undefined?a[k]:b[k],u))}return r}return a}
function mmix(a,b,u){var o={};['h','t','n','a','l','sw','hw'].forEach(function(k){if(a[k]!==undefined){o[k]=(Array.isArray(a[k])&&Array.isArray(b[k])&&JSON.stringify(a[k].map(function(x){return x.length||0}))!==JSON.stringify(b[k].map(function(x){return x.length||0})))?(u<.5?a[k]:b[k]):mlerp(a[k],b[k]===undefined?a[k]:b[k],u)}});return o}
function mfill(m){var i,k;if(m.ok||!m.p){return m}for(i=0;i<m.p.length;i++){['h','t','n','a','l','sw','hw'].forEach(function(q){if(m.p[i][q]===undefined&&i){m.p[i][q]=m.p[i-1][q]}});if(m.p[i].t===undefined){m.p[i].t=0}if(m.p[i].n===undefined){m.p[i].n=0}}
 if(!m.q){m.q=[0,900,250,1,900,250]}m.T=0;for(k=0;k<m.q.length;k+=3){m.T+=Math.abs(m.q[k+1])+m.q[k+2]}m.ok=1;return m}
/* Pose zu einem Zeitpunkt. Gibt auch zurück, zwischen welchen Posen sie liegt (für Ball und Gerät). */
function mposeAt(m,t){var k,x,u,n,i,j,neg;mfill(m);if(m.f){return {p:m.f(t),i:0,j:0,u:0}}
 t=t%m.T;n=m.q.length;for(k=0;k<n;k+=3){i=m.q[(k-3+n)%n];j=m.q[k];neg=m.q[k+1]<0;x=Math.abs(m.q[k+1]);
  if(t<x){u=t/x;u=neg?1-Math.pow(1-u,3):.5-.5*Math.cos(Math.PI*u);return {p:mmix(m.p[i],m.p[j],u),i:i,j:j,u:u,k:k/3}}t-=x;if(t<m.q[k+2]){return {p:m.p[j],i:j,j:j,u:1,k:k/3}}t-=m.q[k+2]}
 return {p:m.p[m.q[0]],i:0,j:0,u:1,k:0}}
/* ---------- Laufzyklus: Winkel von Oberschenkel und Unterschenkel über einen Doppelschritt ---------- */
var RUNC={sprint:[[0,30,2],[.12,8,-14],[.3,-24,-34],[.42,-18,-88],[.56,22,-108],[.7,66,-52],[.82,74,-4],[.92,50,16],[1,30,2]],
jog:[[0,20,0],[.14,6,-12],[.34,-18,-30],[.46,-12,-66],[.6,14,-80],[.74,36,-40],[.88,32,0],[1,20,0]],
walk:[[0,22,4],[.16,8,-4],[.42,-14,-18],[.54,-10,-46],[.68,10,-52],[.84,26,-10],[1,22,4]],
skip:[[0,8,-2],[.2,-4,-10],[.42,-2,-40],[.6,48,-40],[.76,88,-4],[.88,60,-2],[1,8,-2]],
heel:[[0,6,-4],[.24,-10,-30],[.44,-16,-112],[.6,-4,-128],[.76,6,-80],[.9,10,-20],[1,6,-4]]};
function mcyc(c,u,j){var i,a,b,v;u=u-Math.floor(u);for(i=1;i<c.length;i++){if(u<=c[i][0]){a=c[i-1];b=c[i];v=(u-a[0])/(b[0]-a[0]);v=v*v*(3-2*v)*.5+v*.5;return a[j]+(b[j]-a[j])*v}}return c[0][j]}
function runner(o){return function(t){var c=RUNC[o.c],u=t/o.T,s=o.s||1,L=[u,u+.5].map(function(x){var a=mcyc(c,x,1)*s,b=mcyc(c,x,2);return [a,b,Math.max(20,Math.min(104,90+b*.75))]}),am=o.am===undefined?44:o.am,sw=Math.sin(2*Math.PI*u+.35),e=o.el||88,bob=Math.abs(Math.sin(2*Math.PI*u-.3))*(o.bob===undefined?3:o.bob);
 return {h:[o.x||98,(o.y||82)-bob],t:o.t||8,n:o.n===undefined?-4:o.n,a:[[-am*sw+(o.ao||-4),-am*sw+(o.ao||-4)+e],[am*sw+(o.ao||-4),am*sw+(o.ao||-4)+e]],l:L}}}
/* ---------- Zeichnen: Gerüst einmal bauen, danach nur Zahlen ändern ---------- */
function mL(c,w){return '<line stroke="var(--'+c+')" stroke-width="'+w+'"/>'}
var MARM=function(f){return mL('sk'+f,6.8)+mL('sh'+f,8.6)+mL('sk'+f,6)},MLEG=function(f){return mL('sk'+f,9)+mL('so'+f,11.4)+mL('sk'+f,7)+mL('sx'+f,7.6)+mL('bt'+f,6.4)};
function n1(x){return (Math.round(x*10)/10)}
var MEQ={
floor:function(){return ''},
bench:function(a){var y=a[3];return '<rect x="'+a[1]+'" y="'+y+'" width="'+(a[2]-a[1])+'" height="6" rx="3" fill="var(--eq)"/><path d="M'+(a[1]+7)+' '+(y+6)+'V137M'+(a[2]-7)+' '+(y+6)+'V137" stroke="var(--eq2)" stroke-width="3.4"/>'},
slant:function(a){return '<path d="M'+a[1]+' '+a[2]+'L'+a[3]+' '+a[4]+'" stroke="var(--eq)" stroke-width="6.5"/>'+(a[5]?'':'<path d="M'+((a[1]+a[3])/2)+' '+((a[2]+a[4])/2)+'V137" stroke="var(--eq2)" stroke-width="3.4"/>')},
wall:function(a){return '<rect x="'+a[1]+'" y="6" width="7" height="131" rx="2" fill="var(--eq2)"/>'},
box:function(a){return '<rect x="'+a[1]+'" y="'+(137-a[3])+'" width="'+a[2]+'" height="'+a[3]+'" rx="3" fill="var(--eq2)"/><rect x="'+a[1]+'" y="'+(137-a[3])+'" width="'+a[2]+'" height="5" rx="2.5" fill="var(--eq)"/>'},
bar:function(a){return '<path d="M'+(a[1]+22)+' '+a[2]+'V137" stroke="var(--eq2)" stroke-width="3" opacity=".55"/><path d="M'+a[1]+' '+a[2]+'h22" stroke="var(--eq2)" stroke-width="3" opacity=".55"/><circle cx="'+a[1]+'" cy="'+a[2]+'" r="3.4" fill="var(--eq)"/>'},
barf:function(a){return '<path d="M30 '+a[1]+'H170" stroke="var(--eq)" stroke-width="4.4"/>'},
rail:function(a){return '<path d="M'+a[1]+' '+a[3]+'H'+a[2]+'" stroke="var(--eq)" stroke-width="4.6"/><path d="M'+(a[1]+5)+' '+a[3]+'V137M'+(a[2]-5)+' '+a[3]+'V137" stroke="var(--eq2)" stroke-width="3" opacity=".7"/>'},
post:function(a){return '<path d="M'+a[1]+' 14V137" stroke="var(--eq2)" stroke-width="5"/><circle cx="'+a[1]+'" cy="'+a[2]+'" r="4" fill="var(--eq)"/>'},
top:function(a){return '<path d="M'+(a[1]-26)+' 12h40" stroke="var(--eq2)" stroke-width="5"/><circle cx="'+a[1]+'" cy="13" r="4" fill="var(--eq)"/>'},
seat:function(a){return '<rect x="'+a[1]+'" y="'+a[3]+'" width="'+a[2]+'" height="6" rx="3" fill="var(--eq)"/><path d="M'+(a[1]+a[2]/2)+' '+(a[3]+6)+'V137" stroke="var(--eq2)" stroke-width="4"/>'},
cone:function(a){return '<path d="M'+(a[1]-5)+' 136l5-12 5 12z" fill="#FF8A1F"/>'},
goal:function(a){return '<path d="M'+a[1]+' 137V84h16l10 53" stroke="#fff" stroke-width="3" opacity=".9"/><path d="M'+(a[1]+5)+' 137V88M'+(a[1]+11)+' 137V88M'+(a[1]+1)+' 98h18M'+(a[1]+1)+' 110h20M'+(a[1]+1)+' 122h22" stroke="#fff" stroke-width=".8" opacity=".45"/>'},
slope:function(){return '<path d="M0 137L200 84V150H0z" fill="var(--eq2)" opacity=".5"/>'},
water:function(){return '<path d="M0 92q12.500-7 25 0t25 0 25 0 25 0 25 0 25 0 25 0 25 0V150H0z" fill="#38BDF8" opacity=".34"/>'},
tv:function(a){return '<rect x="'+a[1]+'" y="62" width="50" height="33" rx="4" fill="#0B1020" stroke="var(--eq)" stroke-width="2.4"/><rect x="'+(a[1]+4)+'" y="66" width="42" height="25" rx="2" fill="#1B8A43"/><path d="M'+(a[1]+25)+' 66v25" stroke="#fff" stroke-width=".8" opacity=".8"/><circle cx="'+(a[1]+25)+'" cy="78.500" r="5" stroke="#fff" stroke-width=".8" opacity=".8"/><circle class="tvb" cx="'+(a[1]+12)+'" cy="80" r="1.900" fill="#fff"/><path d="M'+(a[1]+25)+' 95v6M'+(a[1]+13)+' 102h24" stroke="var(--eq2)" stroke-width="3"/>'},
sofa:function(a){return '<rect x="'+a[1]+'" y="106" width="50" height="22" rx="7" fill="var(--eq2)"/><rect x="'+(a[1]-7)+'" y="80" width="14" height="48" rx="7" fill="var(--eq)"/><path d="M'+(a[1]+2)+' 128v9M'+(a[1]+44)+' 128v9" stroke="var(--eq2)" stroke-width="4"/>'},
desk:function(a){return '<path d="M'+a[1]+' 96h54" stroke="var(--eq)" stroke-width="5"/><path d="M'+(a[1]+48)+' 98V137" stroke="var(--eq2)" stroke-width="4"/><rect x="'+(a[1]+12)+'" y="91.500" width="20" height="3" rx="1.500" fill="#fff"/>'},
bed:function(){return '<rect x="22" y="112" width="156" height="14" rx="7" fill="var(--eq)"/><path d="M30 126v11M170 126v11" stroke="var(--eq2)" stroke-width="5"/><rect x="28" y="101" width="32" height="12" rx="6" fill="#fff" opacity=".85"/>'},
bike:function(){return '<circle cx="70" cy="118" r="18.500" stroke="var(--eq2)" stroke-width="3.400"/><circle cx="138" cy="118" r="18.500" stroke="var(--eq2)" stroke-width="3.400"/><path d="M70 118L88 90h40l10 28M88 90l14 28 26-28M102 118H70M84 82h12M88 90l-2-8M128 90l-4-14h10" stroke="var(--eq)" stroke-width="3.200"/>'},
band:function(){return '<rect x="54" y="133" width="92" height="6" rx="3" fill="var(--eq)"/><path d="M140 134L148 86M148 86h-16" stroke="var(--eq2)" stroke-width="4"/><rect x="126" y="80" width="16" height="9" rx="3" fill="var(--eq)"/>'},
roll:function(a){return '<circle cx="'+a[1]+'" cy="128" r="8.500" fill="var(--eq)"/><circle cx="'+a[1]+'" cy="128" r="3" fill="var(--eq2)"/>'},
matv:function(){return '<rect x="64" y="18" width="72" height="124" rx="8" fill="var(--eq2)" opacity=".75"/>'},
mat:function(a){return '<rect x="'+a[1]+'" y="134" width="'+(a[2]-a[1])+'" height="4" rx="2" fill="var(--eq2)"/>'},
phone:function(a){return '<rect x="'+a[1]+'" y="'+a[2]+'" width="9" height="15" rx="2" fill="#0B1020" stroke="#fff" stroke-width="1.200"/>'}};
var MBALL='<circle r="5.600" fill="#fff" stroke="#1C2333" stroke-width=".9"/><path d="M0-2.300L2.200-.7 1.400 1.900H-1.400L-2.200-.7z" fill="#1C2333"/><path d="M0-2.300V-5.400M2.200-.7L5-1.700M1.400 1.900L3.200 4.400M-1.400 1.900L-3.200 4.400M-2.200-.7L-5-1.700" stroke="#1C2333" stroke-width=".9"/>';
var MOB={
plate:function(){return '<g><circle r="11.500" fill="var(--pl)"/><circle r="8" stroke="var(--pl2)" stroke-width="1.400"/><circle r="2.600" fill="var(--eq)"/></g>'},
plates:function(){return '<g><circle r="8" fill="var(--pl)"/><circle r="2.300" fill="var(--eq)"/></g>'},
db:function(){return '<g><rect x="-8.500" y="-2" width="17" height="4" rx="2" fill="var(--eq)"/><rect x="-9.500" y="-5" width="5.400" height="10" rx="2" fill="var(--pl)"/><rect x="4.100" y="-5" width="5.400" height="10" rx="2" fill="var(--pl)"/></g>'},
dbv:function(){return '<g><rect x="-2" y="-8.500" width="4" height="17" rx="2" fill="var(--eq)"/><rect x="-5" y="-9.500" width="10" height="5.400" rx="2" fill="var(--pl)"/><rect x="-5" y="4.100" width="10" height="5.400" rx="2" fill="var(--pl)"/></g>'},
mb:function(){return '<g><circle r="7.600" fill="#FF8A1F"/><path d="M-7 -2.500Q0 1 7 -2.500M0-7.500V7.500" stroke="#A84E00" stroke-width="1.100"/></g>'},
ball:function(){return '<g class="mbl">'+MBALL+'</g>'},
bag:function(){return '<g><rect x="-8" y="-2" width="16" height="17" rx="5" fill="#E8590C"/><rect x="-5" y="5" width="10" height="7" rx="2.500" fill="#A84300"/><path d="M-4-2q4-6 8 0" stroke="#A84300" stroke-width="2"/></g>'},
twl:function(){return '<g><circle r="6.200" fill="var(--eq)"/><circle r="3" stroke="var(--eq2)" stroke-width="1.400"/></g>'},
hb:function(){return '<g><rect x="-3" y="-3" width="6" height="6" rx="2" fill="var(--eq)"/></g>'},
phone:function(){return '<g><rect x="-4" y="-9" width="9" height="15" rx="2" fill="#0B1020" stroke="#fff" stroke-width="1.200"/><rect x="-2.500" y="-7" width="6" height="11" rx="1" fill="#30D158"/></g>'},
sled:function(){return '<g><path d="M-3-17L15 17" stroke="var(--eq)" stroke-width="6" transform="translate(5 -2) rotate(-14)"/><circle cx="18" cy="-8" r="10" fill="var(--pl)"/><circle cx="18" cy="-8" r="2.600" fill="var(--eq)"/></g>'},
cab:function(){return '<line stroke="var(--eq)" stroke-width="1.700"/>'},
stick:function(){return '<line stroke="var(--eq)" stroke-width="3.400"/>'}};
/* Ausschnitt: so eng wie möglich um alle Posen (all) oder nur um die Schlüsselpose */
var MEX={bench:function(e){return [e[1],e[2]]},wall:function(e){return [e[1]-2,e[1]+9]},box:function(e){return [e[1],e[1]+e[2]*.8]},post:function(e){return [e[1]-4,e[1]+6]},tv:function(e){return [e[1],e[1]+50]},sofa:function(e){return [e[1]-7,e[1]+50]},desk:function(e){return [e[1],e[1]+54]},seat:function(e){return [e[1],e[1]+e[2]]},rail:function(e){return [e[1],e[2]]},goal:function(e){return [e[1],e[1]+28]},bar:function(e){return [e[1]-4,e[1]+16]},bike:function(){return [50,158]},band:function(){return [52,150]},bed:function(){return [22,178]}};
function mfit(m,all){var x1=1e9,x2=-1e9,y1=1e9,T,i,n,ts,w,h,c,s;mfill(m);if(m.f){ts=all?[0,120,240,360,480,600]:[m.s||0]}else if(all){ts=[];T=0;for(i=0;i<m.q.length;i+=3){T+=Math.abs(m.q[i+1]);ts.push(T-Math.abs(m.q[i+1])/2,T);T+=m.q[i+2]}}else{ts=[moKeyT(m)]}
 ts.forEach(function(t){var p=mposeAt(m,t),j=mjoint(p.p,m.v===1);function pt(q,r){x1=Math.min(x1,q[0]-r);x2=Math.max(x2,q[0]+r);y1=Math.min(y1,q[1]-r)}
  pt(j.hd,9);j.a.forEach(function(a){pt(a[1],4);pt(a[2],4)});j.l.forEach(function(l){pt(l[1],5);pt(l[2],4);pt(l[4],4)});pt(j.h,7);
  if(all){(m.o||[]).forEach(function(o){(o.p||[]).forEach(function(q){if(typeof q!=='string'){pt(q,7)}})})}});
 (m.e||[]).forEach(function(e){var f=MEX[e[0]],r;if(f&&(all||e[0]!=='tv')){r=f(e);x1=Math.min(x1,r[0]);x2=Math.max(x2,r[1])}});
 if(m.bx){x1=Math.min(x1,m.bx[0]);x2=Math.max(x2,m.bx[1])}
 if(all&&m.bb){x1=m.bb[0];x2=m.bb[1];y1=Math.max(y1,14)}
 w=x2-x1+(all?14:16);h=142-y1+(all?8:7);c=(x1+x2)/2;return {w:w,h:h,c:c}}
function mvb(m,sq){var f=mfit(m,!sq),s=sq?Math.max(f.w,f.h,82):0;if(sq){return n1(f.c-s/2)+' '+n1(142-s)+' '+n1(s)+' '+n1(s)}
 var w=Math.max(f.w,f.h*.96),h=Math.max(f.h,w/1.5,96);return n1(f.c-w/2)+' '+n1(142-h)+' '+n1(w)+' '+n1(h)}
function mframe(m){var fr=m.v===1,s='',e=m.e||[];
 s+='<g class="meq">'+e.map(function(x){return MEQ[x[0]]?MEQ[x[0]](x):''}).join('')+'</g>';
 s+='<ellipse class="mshd" cy="138" rx="24" ry="3" fill="#000" opacity="'+(m.ns?0:.22)+'"/>';
 if(fr){s+='<g class="mf">'+MLEG('')+MLEG('')+mL('sh',21)+'<circle class="mhr" r="7.800" fill="var(--hr)"/><circle class="mhd" r="'+ML.hd+'" fill="var(--sk)"/>'+MARM('')+MARM('')+'<text class="mno" text-anchor="middle" font-size="11" font-weight="800" font-style="italic" fill="var(--nr)" stroke="none">'+((typeof acctNo==='function'&&acctNo())||'')+'</text></g>'}
 else{s+='<g class="mf">'+MARM('f')+MLEG('f')+mL('sh',16)+'<circle class="mhr" r="7.800" fill="var(--hr)"/><circle class="mhd" r="'+ML.hd+'" fill="var(--sk)"/>'+MLEG('')+MARM('')+'</g>'}
 return s+'<g class="mob">'+(m.o||[]).map(function(x){return MOB[x.k]?MOB[x.k](x):''}).join('')+'</g>'}
function msvg(m,sq,cls){if(m.top){return mtopSvg(m,sq)}return '<svg viewBox="'+mvb(m,sq)+'" preserveAspectRatio="xMidYMax meet" fill="none" stroke-linecap="round" stroke-linejoin="round"'+(cls?' class="'+cls+'"':'')+' aria-hidden="true">'+mframe(m)+'</svg>'}
/* Linien in der Reihenfolge des Gerüsts */
function mlines(j,fr){var o=[];function sg(a,b){o.push([a[0],a[1],b[0],b[1]])}function pt(a,b,u){return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]}
 function arm(a){sg(a[0],a[1]);sg(a[0],pt(a[0],a[1],.56));sg(a[1],a[2])}
 function leg(l){sg(l[0],l[1]);sg(l[0],pt(l[0],l[1],.6));sg(l[1],l[2]);sg(pt(l[1],l[2],.3),l[2]);sg(l[2],l[4])}
 if(fr){leg(j.l[0]);leg(j.l[1]);sg(pt(j.h,j.s,.06),pt(j.h,j.s,.86));arm(j.a[0]);arm(j.a[1])}
 else{arm(j.a[1]);leg(j.l[1]);sg(j.h,pt(j.h,j.s,.94));leg(j.l[0]);arm(j.a[0])}
 return o}
function mattr(e,k,v){e.setAttribute(k,Math.round(v*100)/100)}
function mrefs(svg){return {ln:svg.querySelectorAll('.mf line'),hr:svg.querySelector('.mhr'),hd:svg.querySelector('.mhd'),sh:svg.querySelector('.mshd'),ob:svg.querySelectorAll('.mob>*'),tv:svg.querySelector('.tvb'),no:svg.querySelector('.mno')}}
function manchor(j,k){return k==='a0'?j.a[0][2]:(k==='a1'?j.a[1][2]:(k==='am'?[(j.a[0][2][0]+j.a[1][2][0])/2,(j.a[0][2][1]+j.a[1][2][1])/2]:(k==='hp'?j.h:(k==='l0'?j.l[0][2]:(k==='l1'?j.l[1][2]:(k==='t0'?j.l[0][4]:(k==='t1'?j.l[1][4]:(k==='e0'?j.a[0][1]:j.hd))))))))}
/* Figur und Geräte in das Gerüst schreiben */
function mdraw(r,m,t){var s=mposeAt(m,t),j=mjoint(s.p,m.v===1),L=mlines(j,m.v===1),i,e,a=mrad(j.n),mnx=1e9,mxx=-1e9,lw=0;
 for(i=0;i<L.length;i++){e=r.ln[i];if(!e){break}mattr(e,'x1',L[i][0]);mattr(e,'y1',L[i][1]);mattr(e,'x2',L[i][2]);mattr(e,'y2',L[i][3]);mnx=Math.min(mnx,L[i][0],L[i][2]);mxx=Math.max(mxx,L[i][0],L[i][2])}
 var bk=m.v===1?0:-1.7,up=-1.8;
 mattr(r.hd,'cx',j.hd[0]);mattr(r.hd,'cy',j.hd[1]);mattr(r.hr,'cx',j.hd[0]+bk*Math.cos(a)-up*Math.sin(a));mattr(r.hr,'cy',j.hd[1]+bk*Math.sin(a)+up*Math.cos(a));
 if(r.no){r.no.setAttribute('transform','translate('+n1(j.h[0]+(j.s[0]-j.h[0])*.58)+' '+n1(j.h[1]+(j.s[1]-j.h[1])*.58+4)+') rotate('+n1(s.p.t||0)+')')}
 lw=Math.max(16,(mxx-mnx)/2+4);mattr(r.sh,'cx',(mnx+mxx)/2);mattr(r.sh,'rx',Math.min(70,lw));
 (m.o||[]).forEach(function(o,n){var g=r.ob[n],p,q,k,A,B,arc,rt=0;if(!g){return}
  if(o.k==='cab'){q=manchor(j,o.at||'a0');mattr(g,'x1',o.f[0]);mattr(g,'y1',o.f[1]);mattr(g,'x2',q[0]);mattr(g,'y2',q[1]);return}
  if(o.k==='stick'){p=j.a[0][2];q=j.a[1][2];k=o.x||0;mattr(g,'x1',p[0]+(p[0]>q[0]?k:-k));mattr(g,'y1',p[1]);mattr(g,'x2',q[0]-(p[0]>q[0]?k:-k));mattr(g,'y2',q[1]);return}
  if(o.p){A=o.p[s.i%o.p.length]||o.p[0];B=o.p[s.j%o.p.length]||A;
   A=typeof A==='string'?manchor(j,A):A;B=typeof B==='string'?manchor(j,B):B;p=[A[0]+(B[0]-A[0])*s.u,A[1]+(B[1]-A[1])*s.u];arc=o.arc?(o.arc[s.k]||0):0;if(arc){p[1]-=arc*4*s.u*(1-s.u)}}
  else if(o.fn){p=o.fn(t,j)}
  else{p=manchor(j,o.at||'a0')}
  if(o.dx||o.dy){p=[p[0]+(o.dx||0),p[1]+(o.dy||0)]}
  if(o.k==='ball'||o.k==='mb'){rt=p[0]*9}
  g.setAttribute('transform','translate('+n1(p[0])+' '+n1(p[1])+')'+(rt?' rotate('+n1(rt)+')':'')+(o.r?' rotate('+o.r+')':''))});
 if(r.tv){mattr(r.tv,'cx',+r.tv.getAttribute('data-x0')+Math.sin(t/420)*13);mattr(r.tv,'cy',79+Math.sin(t/260)*7)}}
/* ---------- Übungen von oben: Spieler, Ball, Hütchen ---------- */
function mkey(K,t){var i,a,b,u;if(t<=K[0][0]){return K[0].slice(1)}for(i=1;i<K.length;i++){if(t<=K[i][0]){a=K[i-1];b=K[i];u=(t-a[0])/((b[0]-a[0])||1);u=u*.55+(.5-.5*Math.cos(Math.PI*u))*.45;return [a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,(a[3]===undefined||b[3]===undefined)?undefined:a[3]+(b[3]-a[3])*u]}}return K[K.length-1].slice(1)}
function mman(c){return '<g class="'+c+'"><g transform="scale(1.45)"><path d="M-6 0L-6.500-6M6 0L6.500-6" stroke="var(--sk)" stroke-width="2.600"/><ellipse rx="8.600" ry="4.700" fill="var(--tp)"/><circle r="4.200" cy="-.4" fill="var(--sk)"/><path d="M-4.200-.4a4.200 4.200 0 0 0 8.400 0q-4.200-3.200-8.400 0z" fill="var(--hr)"/></g></g>'}
function mtopSvg(m,sq){var s='<svg class="mtop" viewBox="'+(sq?'25 0 150 150':'0 0 200 150')+'" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="200" height="150" fill="#14602F"/>',i;
 for(i=0;i<8;i+=2){s+='<rect x="'+i*25+'" width="25" height="150" fill="#176B35"/>'}
 if(m.ar){s+='<path d="M40 0v34h120V0" stroke="#fff" stroke-width="1.300" opacity=".6"/><path d="M80 34q20 16 40 0" stroke="#fff" stroke-width="1.300" opacity=".6"/>'}
 if(m.gl){s+='<rect x="'+(m.gl[0]-m.gl[2]/2)+'" y="'+(m.gl[1]-9)+'" width="'+m.gl[2]+'" height="10" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="2"/>'}
 if(m.wl){s+='<path d="M'+m.wl[0]+' '+m.wl[1]+'L'+m.wl[2]+' '+m.wl[3]+'" stroke="#C9D3E8" stroke-width="7" stroke-linecap="butt"/>'}
 if(m.zn){s+='<rect x="'+m.zn[0]+'" y="'+m.zn[1]+'" width="'+m.zn[2]+'" height="'+m.zn[3]+'" rx="3" stroke="#fff" stroke-width="1.500" stroke-dasharray="4 4" opacity=".8"/>'}
 if(m.ln){s+='<path d="'+m.ln+'" stroke="#fff" stroke-width="1.500" stroke-dasharray="1 5" opacity=".75"/>'}
 (m.cn||[]).forEach(function(c){s+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="5" fill="#FF8A1F"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="2" fill="#8A3E00"/>'});
 (m.op||[]).forEach(function(c){s+='<g transform="translate('+c[0]+' '+c[1]+')" style="--tp:#FF453A">'+mman('')+'</g>'});
 if(m.mt){s+='<g class="tmt" style="--tp:#4DA3FF">'+mman('')+'</g>'}
 return s+'<g class="tpl0" style="--tp:#fff">'+mman('')+'</g><g class="tbl"'+(m.nb?' opacity="0"':'')+'>'+MBALL.replace('r="5.600"','r="5"').replace(/<path[^>]*stroke-width[^>]*>/,'')+'</g></svg>'}
function mtopRefs(v){return {top:1,p:v.querySelector('.tpl0'),b:v.querySelector('.tbl'),m:v.querySelector('.tmt')}}
function mdir(K,t){var a=mkey(K,Math.max(0,t-60)),b=mkey(K,t+60),dx=b[0]-a[0],dy=b[1]-a[1];return (Math.abs(dx)+Math.abs(dy)<.25)?null:Math.atan2(dx,-dy)*180/Math.PI}
function mput(g,x,y,r){g.setAttribute('transform','translate('+n1(x)+' '+n1(y)+') rotate('+n1(r||0)+')')}
function mtopDraw(r,m,t){var p,b,q,d;t=t%m.d;p=mkey(m.pl,t);b=mkey(m.bl,t);
 d=p[2];if(d===undefined){d=mdir(m.pl,t);if(d===null){d=Math.atan2(b[0]-p[0],p[1]-b[1])*180/Math.PI}}mput(r.p,p[0],p[1],d);mput(r.b,b[0],b[1],b[0]*8+b[1]*8);
 if(r.m){q=mkey(m.mt,t);d=q[2];if(d===undefined){d=Math.atan2(b[0]-q[0],q[1]-b[1])*180/Math.PI}mput(r.m,q[0],q[1],d)}}
/* ---------- Anzeigen und abspielen ---------- */
var MV={},MOA=[],moRaf=0,moIO=null,moCnt=0;
function mvOf(k){var m=MV[k],n=0;while(typeof m==='string'&&n<4){m=MV[m];n++}return m||null}
function moBox(k){return mvOf(k)?'<div class="mo" data-mo="'+k+'"></div>':''}
/* kleines Standbild für Listen, Schlüsselpose = letzte Pose oder m.s */
var MTC={};
function moThumb(k){var m=mvOf(k),d,h;if(!m){return ''}if(MTC[k]){return MTC[k]}
 if(typeof document==='undefined'){return ''}
 d=document.createElement('div');d.innerHTML=msvg(m,true,'mth');h=d.firstChild;
 if(m.top){mtopDraw(mtopRefs(h),m,m.s===undefined?m.d*.4:m.s)}else{mfill(m);mdraw(mrefs(h),m,moKeyT(m))}
 MTC[k]=d.innerHTML;return MTC[k]}
/* Zeitpunkt der Schlüsselpose */
function moKeyT(m){var t=0,k,w=m.s;if(m.f){return w||0}mfill(m);if(w===undefined){w=m.p.length>1?1:0}for(k=0;k<m.q.length;k+=3){t+=Math.abs(m.q[k+1]);if(m.q[k]===w){return t}t+=m.q[k+2]}return 0}
function moScan(){MOA=MOA.filter(function(x){if(x.el.isConnected){return true}if(moIO){moIO.unobserve(x.el)}return false});
 Array.prototype.forEach.call(document.querySelectorAll('.mo[data-mo]'),function(e){var m,x;if(e.__mo){return}m=mvOf(e.getAttribute('data-mo'));if(!m){return}e.__mo=1;e.innerHTML=msvg(m,false);
  x={el:e,m:m,r:m.top?mtopRefs(e.firstChild):mrefs(e.firstChild),t0:moNow(),on:!moIO};if(x.r.tv){x.r.tv.setAttribute('data-x0',+x.r.tv.getAttribute('cx')+13)}
  moFrame(x,m.top?(m.s||m.d*.4):moKeyT(m));if(!reduced()){MOA.push(x);if(moIO){moIO.observe(e)}}});
 if(MOA.length&&!moRaf){moRaf=requestAnimationFrame(moTick)}}
function moNow(){return (window.performance&&performance.now)?performance.now():Date.now()}
function moFrame(x,t){if(x.m.top){mtopDraw(x.r,x.m,t)}else{mdraw(x.r,x.m,t)}}
function moTick(){moRaf=0;var n=moNow(),live=false;moCnt++;MOA.forEach(function(x,i){if(x.el.isConnected){live=true;if(x.on&&!x.stop&&(MOA.length<4||(moCnt+i)%2)){moFrame(x,(n-x.t0)*(x.sp||1))}}});if(live&&!document.hidden){moRaf=requestAnimationFrame(moTick)}}
if(typeof IntersectionObserver!=='undefined'){moIO=new IntersectionObserver(function(l){l.forEach(function(e){MOA.forEach(function(x){if(x.el===e.target){x.on=e.isIntersecting}})})},{rootMargin:'40px'})}
if(typeof document!=='undefined'){document.addEventListener('visibilitychange',function(){if(!document.hidden&&MOA.length&&!moRaf){moRaf=requestAnimationFrame(moTick)}})}
/* Titelbild einer Einheit: erste echte Übung mit Animation */
function coverOf(id){var s=SES[id],r='',w='';if(!s){return 'idle'}if(CV[id]){return CV[id]}if(s.org&&CV[s.org]){return CV[s.org]}s.b.forEach(function(bl){bl.i.forEach(function(it){if(!mvOf(it[0])){return}if(/^(w_|cool)/.test(it[0])){w=w||it[0]}else{r=r||it[0]}})});return r||w||'idle'}
var CV={G1:'beinpresse',G2:'bank',G3:'klimm',G4:'medrot',G5:'copenhagen',G6:'rudern',G7:'hipthrust',G8:'v_abc',G9:'g_deadbug',G10:'copenhagen',G11:'bss',G12:'bank',G13:'seitheben',G14:'butterfly',G15:'latzug',G16:'dips',G17:'schulter',G18:'legraise',G19:'nordic',G20:'pu_dec',G21:'farmer',G50:'v_wallsit',G51:'v_wallsit',G52:'s_exband',R14:'k_quad',R15:'k_quad',R16:'v_wallslide',
F1:'f_wand',F2:'v_sprint15',F3:'f_scanann',F4:'f_spielform',F5:'f_diag',F6:'f_touch',F7:'f_wand',F8:'f_volley',F9:'f_scanann',F10:'f_idol',F11:'breath',F12:'f_schuss',F13:'f_pairs',F14:'f_half',F15:'f_kasten',F16:'f_schuss',F17:'f_wand',F18:'f_carry',F19:'f_jong',F20:'f_touch',F21:'f_idol',F22:'f_mut',F24:'f_mut',
R1:'r_swim',R2:'r_cat',R3:'r_walk',R4:'r_bike',R5:'r_hip',R6:'r_thor',R7:'sleep',R8:'r_roll',R9:'r_ankle',R10:'r_morning',R11:'r_coss',R12:'r_wgs',R13:'r_bike',M1:'f_spielform',M2:'f_late',T1:'f_jong',F30:'p_fang',F31:'p_torbein',F32:'p_abwurf',F33:'p_schatten',F34:'p_aufbau',F35:'p_hinter',F36:'p_eins',F37:'p_innen',F38:'p_ruecken',F39:'p_tiefe',F40:'p_verl',F41:'p_letzt',F42:'f_carry',F43:'p_torbein',G30:'v_lauf',G31:'v_steig',G32:'v_steig',G33:'v_richtung',G34:'v_squat',G35:'v_squat',G36:'v_hollow',G37:'pogo',G38:'v_st_bauch',G40:'einbein',G41:'v_wallsit',G42:'v_walkout',G43:'copenhagen',G44:'g_bird',G45:'v_ytw'};

/* Bewegungen Teil 1: Stand, Laufen, Beine */
(function(){
var F=130.8,ST=[[103,F,90,1],[96,F,90,1]];
function L(a,b){return [[a,F,90,1],[b,F,90,1]]}
Object.assign(MV,{
idle:{c:100,s:0,p:[{h:[100,81.5],t:2,n:-2,a:[[14,30],[-6,14]],l:ST},{h:[100,82.6],t:3,n:0,a:[[16,34],[-4,18]]}],q:[0,1400,0,1,1400,0]},
cheer:{c:100,s:1,p:[{h:[100,86],t:4,n:0,a:[[60,130],[-40,60]],l:ST},{h:[100,70],t:-4,n:-8,a:[[158,176],[-160,-176]],l:[[14,-24,60],[-12,-46,40]]},{h:[100,84],t:4,n:0,a:[[150,176],[-150,-170]],l:ST}],q:[0,300,60,1,-330,40,2,260,180,1,-330,40,2,260,500]},
breath:{c:100,s:1,p:[{h:[100,122],t:-3,n:6,a:[[122,113,-1],[122,114,-1]],l:[[133,F,80,1],[129,F,80,1]]},{h:[100,121.4],t:-6,n:-2}],q:[0,3200,300,1,2600,300],e:[['mat',66,146]]},
v_lauf:{c:98,s:120,f:runner({c:'jog',T:760,s:1,t:6,am:34,el:92,bob:3.4,y:82.5})},
w_einlauf:'v_lauf',w_aus:'v_lauf',t_lauf:'v_lauf',w_lower:'w_dyn',w_light:'w_dyn',w_sprint:'v_abc',
v_steig:{c:98,s:150,f:runner({c:'sprint',T:640,s:.82,t:10,am:42,el:92,bob:4,y:82})},
f_intervall:'v_steig',
v_sprint15:{c:98,s:255,f:runner({c:'sprint',T:460,s:1,t:15,am:58,el:88,bob:4.4,y:82})},
f_sprint:'v_sprint15',g_start:'v_sprint15',f_react:'v_sprint15',
r_walk:{c:98,s:120,f:runner({c:'walk',T:1100,s:1,t:3,am:24,el:22,bob:1.6,y:81.6})},
v_abc:{c:98,s:300,f:runner({c:'skip',T:560,s:1,t:3,am:46,el:92,bob:4.4,y:81})},
g_askip:'v_abc',
v_berg:{c:98,s:255,e:[['slope']],f:(function(){var r=runner({c:'sprint',T:500,s:1,t:24,am:58,el:88,bob:4,y:74,n:-14});return function(t){var p=r(t);p.l=p.l.map(function(l){return [l[0]+8,l[1]-2,l[2]+18]});return p}})()},
v_richtung:{top:1,d:4600,cn:[[30,75],[170,75]],ln:'M34 75H166',pl:[[0,36,75,90],[1500,164,75,90],[1900,166,75,-90],[3400,36,75,-90],[4000,34,75,-90],[4600,36,75,90]],bl:[[0,100,20],[4600,100,20]],nb:1},
w_dyn:{c:104,s:1,p:[{h:[100,80.5],t:-3,a:[[20,40],[122,92,1]],l:[[-34,-52,40],[97,F,90,1]]},{t:3,a:[[-24,-8],[122,92,1]],l:[[74,62,120],[97,F,90,1]]}],q:[0,620,0,1,620,0],e:[['post',124,92]]},
v_squat:{c:98,s:1,p:[{h:[98,81.5],t:4,a:[[84,88],[82,86]],l:L(101,98)},{h:[82,109],t:34,n:-22,a:[[86,92],[84,90]]}],q:[0,900,300,1,1300,250]},
g_split:{c:94,s:1,p:[{h:[98,81.5],t:3,a:[[8,40],[2,34]],l:[[102,F,90,1],[97,F,90,1]]},{h:[92,104],t:6,l:[[112,F,90,1],[60,126,36,1]]}],q:[0,800,250,1,1000,250]},
v_splitsq:{c:92,s:1,p:[{h:[90,87],t:3,a:[[8,40],[2,34]],l:[[112,F,90,1],[62,125,36,1]]},{h:[91,105],t:5}],q:[0,800,200,1,1000,250]},
bss:{c:92,s:1,e:[['bench',38,72,110]],p:[{h:[92,84],t:6,a:[[4,4],[-2,-2]],l:[[106,F,90,1],[62,106,-60,1]]},{h:[90,103],t:15,n:-8}],q:[0,900,200,1,1300,250],o:[{k:'db',at:'a0'}]},
v_sidelunge:{v:1,c:96,s:1,p:[{h:[100,81.5],a:[[96,66,1],[104,66,-1]],l:[[106,F,90,1],[94,F,-90,-1]]},{h:[70,100],t:8,a:[[86,80,1],[96,82,-1]],l:[[118,F,90,1],[60,F,-90,-1]]}],q:[0,900,250,1,1000,250]},
r_coss:{v:1,c:100,s:1,p:[{h:[100,92],a:[[104,74,1],[96,74,-1]],l:[[132,F,90,1],[68,F,-90,-1]]},{h:[76,109],t:6,a:[[94,90,1],[102,92,-1]],l:[[132,F,150,1],[64,F,-90,-1]]},{h:[124,109],t:-6,a:[[98,92,1],[106,90,-1]],l:[[136,F,90,1],[68,F,-150,-1]]}],q:[1,1300,350,0,700,0,2,1300,350,0,700,0]},
r_squat:{c:98,s:0,p:[{h:[80,118],t:22,n:-14,a:[[106,104,1],[104,106,1]],l:L(100,96)},{h:[80,117],t:18,n:-12}],q:[0,1600,200,1,1600,200]},
v_hinge:{c:98,s:1,p:[{h:[98,81.5],t:2,a:[[112,64,-1],[112,66,-1]],l:L(102,98)},{h:[84,85],t:74,n:-10,a:[[112,84,-1],[112,86,-1]]}],q:[0,1000,250,1,1300,250]},
v_wallsit:{c:92,s:0,e:[['wall',58]],p:[{h:[72,106],t:0,a:[[14,60],[10,56]],l:L(97,94)},{h:[72,106.6],t:0,n:3}],q:[0,1400,0,1,1400,0]},
v_kniehub:{c:100,s:1,p:[{h:[100,81.5],t:1,a:[[14,60],[-10,40]],l:[[104,F,90,1],[98,F,90,1]]},{h:[99,81],t:0,a:[[40,120],[-20,50]],l:[[92,4,92],[98,F,90,1]]}],q:[0,800,200,1,800,1400]},
einbein:{c:100,s:1,p:[{h:[99,81],t:-1,a:[[72,84],[-70,-80]],l:[[52,-46,40],[98,F,90,1]]},{h:[101,81.4],t:3,n:-3,a:[[86,96],[-56,-70]],l:[[46,-52,36],[98,F,90,1]]}],q:[0,1100,100,1,1100,100]},
v_stepup:{c:104,s:1,e:[['box',106,46,24]],p:[{h:[90,82],t:12,a:[[-20,40],[26,90]],l:[[114,106.8,90,1],[88,F,90,1]]},{h:[116,58],t:2,a:[[24,96],[-22,40]],l:[[118,106.8,90,1],[84,0,90]]},{h:[116,58],t:2,a:[[24,96],[-22,40]],l:[[118,106.8,90,1],[84,0,90]]}],q:[0,900,200,1,800,400]},
stepup:{c:104,s:1,e:[['box',106,46,24]],p:[{h:[90,82],t:12,a:[[4,4],[-2,-2]],l:[[114,106.8,90,1],[88,F,90,1]]},{h:[116,58],t:2,l:[[118,106.8,90,1],[4,-24,60]]}],q:[0,900,200,1,800,400],o:[{k:'db',at:'a0'}]},
wade:{c:102,s:1,e:[['box',96,34,8]],p:[{h:[101,75],t:1,a:[[8,16],[2,10]],l:[[100,124.6,82,1],[98,124.6,82,1]]},{h:[104,68],l:[[103.4,117.4,38,1],[101.4,117.4,38,1]]}],q:[0,1100,200,1,700,600]},
wade_solo:{c:104,s:1,e:[['wall',132]],p:[{h:[97,86],t:6,a:[[129,72,-1],[129,76,-1]],l:[[102,F,90,1],[36,-60,30]]},{h:[99,79],l:[[105.4,123.6,38,1],[36,-60,30]]}],q:[0,1300,150,1,700,600]},
wade_sitz:{c:96,s:1,e:[['seat',58,34,108]],p:[{h:[76,103],t:4,a:[[102,96,-1],[102,97,-1]],l:[[101,F,90,1],[98,F,90,1]]},{l:[[104.4,123.6,40,1],[101.4,123.6,40,1]]}],q:[0,1100,150,1,700,600],o:[{k:'plates',p:[[98,97],[100,90]]}]},
tib:{c:92,s:1,e:[['wall',62]],p:[{h:[78,84],t:-6,a:[[10,20],[4,14]],l:[[99,F,90,1],[96,F,90,1]]},{l:[[99,F,146,1],[96,F,146,1]]}],q:[0,800,150,1,600,500]},
beinpresse:{c:108,s:1,bx:[46,176],e:[['slant',50,88,68,124,1],['slant',66,126,94,126],['slant',104,137,176,52,1]],p:[{h:[84,119],t:-32,n:16,a:[[24,60],[18,54]],l:[[128,86,140,1],[126,88,140,1]]},{l:[[110,106,140,1],[108,108,140,1]]}],q:[0,1000,250,1,1800,200],o:[{k:'sled',at:'l0'}]},
beinbeuger:{c:104,s:1,e:[['bench',44,128,112]],p:[{h:[98,107],t:-90,n:-6,a:[[62,121,1],[62,122,1]],l:[[90,92,150],[90,92,150]]},{l:[[90,196,250],[90,196,250]]}],q:[0,1900,150,1,900,350],o:[{k:'plates',at:'l0',dy:-7}]},
boxjump:{c:104,s:1,e:[['box',112,44,28]],p:[{h:[78,81.5],t:4,a:[[10,30],[4,24]],l:[[82,F,90,1],[78,F,90,1]]},{h:[70,104],t:38,n:-20,a:[[-60,-30],[-64,-34]],l:[[82,F,90,1],[78,F,90,1]]},{h:[106,58],t:14,a:[[120,150],[116,146]],l:[[60,-20,80],[54,-26,80]]},{h:[126,78],t:30,n:-16,a:[[60,80],[56,76]],l:[[134,102.8,90,1],[130,102.8,90,1]]},{h:[132,53.5],t:3,n:0,a:[[10,30],[4,24]],l:[[134,102.8,90,1],[130,102.8,90,1]]}],q:[0,500,300,1,450,80,2,-300,0,3,260,150,4,500,500]},
pogo:{c:100,s:1,p:[{h:[100,83],t:2,a:[[-10,80],[-14,76]],l:[[102,F-3,64,1],[99,F-3,64,1]]},{h:[100,68],t:1,a:[[14,104],[10,100]],l:[[4,0,34],[-2,-4,34]]}],q:[0,170,30,1,-220,0]},
sidehop:{v:1,c:100,s:1,p:[{h:[72,84],t:-6,a:[[40,60],[-60,-40]],l:[[20,-30,40],[72,F,-90,1]]},{h:[100,66],t:0,a:[[90,130],[-90,-130]],l:[[24,-20,30],[-24,20,-30]]},{h:[128,84],t:6,a:[[60,40],[-40,-60]],l:[[128,F,90,-1],[-20,30,-40]]},{h:[100,66],t:0,a:[[90,130],[-90,-130]],l:[[24,-20,30],[-24,20,-30]]}],q:[0,220,700,1,-260,0,2,220,700,3,-260,0]},
hipthrust:{c:98,s:1,e:[['bench',42,76,104]],p:[{h:[97,121],t:-56,n:20,a:[[94,111,1],[94,112,1]],l:[[124,F,90,1],[121,F,90,1]]},{h:[101,101.5],t:-88,n:34,a:[[99,92,1],[99,93,1]]}],q:[0,1100,200,1,700,600],o:[{k:'plate',p:[[100,111],[102,91]]}]},
v_glute:{c:96,s:1,e:[['mat',40,150]],p:[{h:[92,128.5],t:-90,n:4,a:[[84,84],[82,82]],l:[[122,F,90,1],[119,F,90,1]]},{h:[95,111],t:-119,n:29,a:[[58,58],[56,56]]}],q:[0,1000,200,1,700,500]},
v_beckenhalt:{c:96,s:1,e:[['mat',40,150]],p:[{h:[92,128.5],t:-90,n:4,a:[[84,84],[82,82]],l:[[122,F,90,1],[119,F,90,1]]},{h:[95,111],t:-119,n:29,a:[[58,58],[56,56]]}],q:[0,1200,200,1,800,1900]},
g_bridge:{c:98,s:1,e:[['mat',40,160]],p:[{h:[92,128.5],t:-90,n:4,a:[[84,84],[82,82]],l:[[118,F,90,1],[96,92,160]]},{h:[95,111],t:-119,n:29,a:[[58,58],[56,56]],l:[[118,F,90,1],[118,116,190]]}],q:[0,1000,200,1,700,900]},
hambruecke:{c:104,s:1,e:[['mat',30,110],['bench',122,162,112]],p:[{h:[88,127],t:-90,n:4,a:[[84,84],[82,82]],l:[[132,108,150,1],[120,100,170]]},{h:[92,113],t:-116,n:26,a:[[58,58],[56,56]],l:[[133,108,150,1],[128,112,190]]}],q:[0,1000,200,1,800,1000]},
ham_slide:{c:100,s:1,e:[['mat',36,110]],p:[{h:[95,112],t:-118,n:28,a:[[58,58],[56,56]],l:[[118,F-1,110,1],[115,F-1,110,1]]},{h:[92,122],t:-103,n:14,a:[[74,74],[72,72]],l:[[140,F-1,110,1],[137,F-1,110,1]]}],q:[0,1100,250,1,1900,200]},
v_walkout:{c:100,s:1,e:[['mat',36,110]],p:[{h:[95,112],t:-118,n:28,a:[[58,58],[56,56]],l:[[116,F,96,1],[114,F,96,1]]},{h:[93,117],t:-110,n:20,l:[[128,F,100,1],[116,F,96,1]]},{h:[92,120],t:-105,n:16,l:[[130,F,100,1],[138,F,104,1]]}],q:[0,500,150,1,500,100,2,500,300,1,500,100]},
nordic:{c:100,s:1,e:[['mat',56,150]],p:[{h:[92,106],t:0,n:0,a:[[36,120],[30,114]],l:[[0,-90,-74],[-3,-90,-74]]},{h:[112.6,116],t:56,n:-6,a:[[62,110],[56,104]],l:[[-56,-90,-74],[-58,-90,-74]]},{h:[116.8,127.3],t:82,n:-14,a:[[36,96],[32,92]],l:[[-82,-90,-74],[-83,-90,-74]]}],q:[0,700,300,1,2600,0,2,420,150],o:[{k:'hb',p:[[70,126]]}]}
});
})();

/* Bewegungen Teil 2: Oberkörper und Rumpf */
(function(){
var F=130.8;
function L(a,b){return [[a,F,90,1],[b,F,90,1]]}
var ST=L(103,96),LB=[[137,F,90,1],[133,F,90,1]];
/* Liegestütz: Hände bei hx, Schulter auf Höhe y, Füße bei fx */
function PU(sx,sy,hx,hy,fx,fy,b,ft){var dx=fx-sx,dy=fy-sy,d=Math.sqrt(dx*dx+dy*dy),h=[sx+dx/d*ML.to,sy+dy/d*ML.to],t=Math.atan2(sx-h[0],h[1]-sy)*180/Math.PI;return {h:h,t:t,n:-10,a:[[hx,hy,b],[hx-2,hy,b]],l:[[fx,fy,ft===undefined?16:ft,1],[fx-1,fy,ft===undefined?16:ft,1]]}}
Object.assign(MV,{
bank:{s:1,e:[['bench',62,120,105]],p:[{h:[113,99.5],t:-90,n:4,a:[[84,69,1],[83,69,1]],l:LB},{a:[[86,89,1],[85,89,1]]}],q:[0,900,250,1,1700,150],o:[{k:'plate',at:'a0'}]},
kh_bank:{s:1,e:[['bench',62,120,105]],p:[{h:[113,99.5],t:-90,n:4,a:[[84,69,1],[80,69,1]],l:LB},{a:[[86,91,1],[82,91,1]]}],q:[0,900,250,1,2000,150],o:[{k:'plates',at:'a1'},{k:'plates',at:'a0'}]},
schraeg:{s:1,e:[['slant',74,73,103,111],['seat',100,24,111]],p:[{h:[108,105.5],t:-42,n:4,a:[[94,54,1],[90,54,1]],l:[[136,F,90,1],[132,F,90,1]]},{a:[[99,76,1],[95,76,1]]}],q:[0,900,250,1,2000,150],o:[{k:'plates',at:'a1'},{k:'plates',at:'a0'}]},
butterfly:{v:1,s:1,e:[['seat',86,28,108]],p:[{h:[100,102],a:[[138,76,-1],[62,76,1]],l:[[118,F,90,1],[82,F,-90,-1]]},{a:[[103,82,1],[97,82,-1]]}],q:[0,1700,200,1,1000,700],o:[{k:'cab',f:[176,56]},{k:'cab',at:'a1',f:[24,56]},{k:'hb',at:'a0'},{k:'hb',at:'a1'}]},
dips:{s:1,e:[['rail',74,132,78]],p:[{h:[98,76.5],t:4,a:[[102,78,-1],[100,78,-1]],l:[[18,-64,-30],[12,-70,-34]]},{h:[93,94],t:24,n:-14}],q:[0,900,300,1,1500,150]},
g_push:{s:1,p:[PU(128,99,131,131,47,125,-1),PU(130,121,131,131,47,126,-1)],q:[0,900,250,1,1300,150]},
pu_dia:'g_push',v_scap:{s:1,p:[PU(128,99,131,131,47,125,-1),PU(129,105,131,131,47,125,-1)],q:[0,800,350,1,800,350]},
pu_dec:{s:1,e:[['bench',28,62,109]],p:[PU(128,99,131,131,50,103,-1),PU(130,121,131,131,50,103,-1)],q:[0,900,250,1,1300,150]},
v_triceppush:{s:1,e:[['bench',118,158,108]],p:[PU(118,77,126,108,42,125,-1),PU(121,98,126,108,42,125,-1)],q:[0,900,250,1,1300,150]},
pu_pike:{s:1,p:[{h:[88,79],t:140,n:-6,a:[[116,131,-1],[114,131,-1]],l:[[62,126,24,1],[60,126,24,1]]},{h:[92,86],t:152,n:-18}],q:[0,900,250,1,1300,150]},
plank:{s:0,p:[{h:[98,113.5],t:76,n:-8,a:[[127,130,-1],[125,130,-1]],l:[[50,125.5,16,1],[48,125.5,16,1]]},{h:[98,112.7]}],q:[0,1500,0,1,1500,0]},
v_taps:{s:1,p:[PU(128,99,131,131,47,125,-1),Object.assign(PU(128,99,131,131,47,125,-1),{a:[[121,102,1],[129,131,-1]]}),PU(128,99,131,131,47,125,-1),Object.assign(PU(128,99,131,131,47,125,-1),{a:[[131,131,-1],[124,103,1]]})],q:[0,350,150,1,420,250,2,420,150,3,420,250]},
v_mclimb:{s:1,p:[PU(128,99,131,131,47,125,-1),Object.assign(PU(128,99,131,131,47,125,-1),{l:[[92,117,30,1],[46,125,16,1]]}),PU(128,99,131,131,47,125,-1),Object.assign(PU(128,99,131,131,47,125,-1),{l:[[47,125,16,1],[91,118,30,1]]})],q:[0,500,60,1,560,160,2,560,60,3,560,160]},
v_downdog:{s:1,p:[PU(128,99,131,131,47,125,-1),{h:[86,78],t:137,n:-2,a:[[131,131,-1],[129,131,-1]],l:[[56,127,40,1],[54,127,40,1]]}],q:[0,1000,300,1,1100,600]},
v_bearcrawl:{s:1,p:[{h:[78,102],t:80,n:-14,a:[[116,131,-1],[106,131,-1]],l:[[66,127,20,1],[54,127,20,1]]},{h:[80,102],a:[[106,131,-1],[116,131,-1]],l:[[56,127,20,1],[68,127,20,1]]}],q:[0,620,60,1,620,60]},
g_side:{s:0,p:[{h:[101,112],t:-70,n:0,a:[[62,68,1],[73,131,1]],l:[[151,128,104,1],[150,129,104,1]]},{h:[101,110.8]}],q:[0,1500,0,1,1500,0]},
copenhagen:{s:1,e:[['bench',130,170,103]],p:[{h:[99,113],t:-62,n:0,a:[[62,72,1],[73,131,1]],l:[[148,101,96,1],[142,126,96,1]]},{h:[99,106],t:-74,l:[[148,101,96,1],[147,107,96,1]]}],q:[0,900,250,1,900,1100]},
g_deadbug:{s:1,e:[['mat',40,160]],p:[{h:[98,128],t:-90,n:2,a:[[178,178],[182,182]],l:[[176,84,130],[180,88,130]]},{a:[[178,178],[258,262]],l:[[108,98,120],[180,88,130]]},{a:[[178,178],[182,182]],l:[[176,84,130],[180,88,130]]},{a:[[258,262],[182,182]],l:[[176,84,130],[108,98,120]]}],q:[0,900,200,1,1300,300,2,1100,200,3,1300,300]},
g_bird:{s:1,p:[{h:[78,105],t:86,n:-6,a:[[108,131,-1],[106,131,-1]],l:[[-2,-88,-70],[-2,-88,-70]]},{a:[[108,131,-1],[92,94]],l:[[-88,-92,-10],[-2,-88,-70]]},{a:[[108,131,-1],[106,131,-1]],l:[[-2,-88,-70],[-2,-88,-70]]},{a:[[92,94],[106,131,-1]],l:[[-2,-88,-70],[-88,-92,-10]]}],q:[0,800,150,1,1000,900,2,900,150,3,1000,900]},
r_cat:{s:1,p:[{h:[78,105],t:82,n:-34,a:[[108,131,-1],[106,131,-1]],l:[[-2,-88,-70],[-2,-88,-70]]},{h:[78,103],t:94,n:36},{h:[62,117],t:104,n:-2,a:[[126,129,-1],[124,129,-1]],l:[[34,-88,-70],[34,-88,-70]]}],q:[0,1300,200,1,1300,200,0,1200,200,1,1300,200,2,1600,1400]},
v_hollow:{s:0,e:[['mat',50,150]],p:[{h:[98,128],t:-78,n:16,a:[[-104,-104],[-106,-106]],l:[[104,104,100],[103,103,100]]},{h:[98,128],t:-76}],q:[0,1400,0,1,1400,0]},
v_revcrunch:{s:1,e:[['mat',40,150]],p:[{h:[98,128],t:-90,n:4,a:[[88,88],[86,86]],l:[[172,70,110],[174,72,110]]},{h:[95,119],t:-106,n:18,a:[[72,72],[70,70]],l:[[222,120,150],[224,122,150]]}],q:[0,1300,250,1,900,400]},
v_russian:{s:1,e:[['mat',56,150]],p:[{h:[90,126],t:-34,n:14,a:[[112,96,1],[110,98,1]],l:[[126,124,110,1],[123,126,110,1]]},{t:-32,a:[[96,112,1],[98,112,1]]},{t:-34,a:[[112,96,1],[110,98,1]]},{t:-30,a:[[122,106,1],[120,106,1]]}],q:[0,450,60,1,520,140,2,450,60,3,520,140],o:[{k:'mb',at:'a0',dx:2}]},
v_superman:{s:1,e:[['mat',40,166]],p:[{h:[98,129],t:90,n:-4,a:[[90,90],[92,92]],l:[[-90,-90,-86],[-90,-90,-86]]},{h:[98,128.5],t:80,n:-10,a:[[101,103],[103,105]],l:[[-99,-103,-96],[-99,-103,-96]]}],q:[0,900,200,1,900,1600]},
v_diag:{s:1,e:[['mat',40,166]],p:[{h:[98,129],t:90,n:-4,a:[[90,90],[92,92]],l:[[-90,-90,-86],[-90,-90,-86]]},{t:86,a:[[90,90],[108,110]],l:[[-104,-106,-96],[-90,-90,-86]]},{t:90,a:[[90,90],[92,92]],l:[[-90,-90,-86],[-90,-90,-86]]},{t:86,a:[[106,108],[92,92]],l:[[-90,-90,-86],[-104,-106,-96]]}],q:[0,700,150,1,800,500,2,700,150,3,800,500]},
v_swimmer:{s:1,e:[['mat',40,166]],p:[{h:[98,128.5],t:82,n:-8,a:[[94,96],[108,112]],l:[[-104,-108,-96],[-94,-96,-90]]},{a:[[108,112],[94,96]],l:[[-94,-96,-90],[-104,-108,-96]]}],q:[0,240,0,1,240,0]},
v_snowangel:{v:1,s:2,ns:1,e:[['matv']],p:[{h:[100,84],a:[[22,12],[-22,-12]],l:[[4,2,60],[-4,-2,-60]]},{a:[[92,92],[-92,-92]]},{a:[[164,172],[-164,-172]]}],q:[0,800,150,1,900,0,2,900,200,1,800,0]},
v_ytw:{v:1,s:1,ns:1,e:[['matv']],p:[{h:[100,84],a:[[20,12],[-20,-12]],l:[[4,2,60],[-4,-2,-60]]},{a:[[146,150],[-146,-150]]},{a:[[90,90],[-90,-90]]},{a:[[58,168],[-58,-168]]}],q:[0,600,200,1,700,900,2,700,900,3,700,900]},
klimm:{s:1,e:[['bar',100,14]],p:[{h:[97,76],t:2,a:[[100,15,-1],[99,15,-1]],l:[[4,-34,10],[0,-38,8]]},{h:[95,55.5],t:-6,n:-6}],q:[0,1900,250,1,900,350]},
cmup:{s:1,e:[['bar',100,14]],p:[{h:[97,76],t:2,a:[[100,15,-1],[99,15,-1]],l:[[4,-34,10],[0,-38,8]]},{h:[90,46],t:-12,n:-4,l:[[26,-20,30],[22,-24,28]]}],q:[0,1500,300,1,-420,120]},
mutrans:{s:2,e:[['bar',100,40]],z:1,p:[{h:[97,101],t:2,a:[[100,41,-1],[99,41,-1]],l:[[30,-50,10],[26,-54,8]]},{h:[86,72],t:-10,n:0,l:[[40,-30,30],[36,-34,28]]},{h:[98,54],t:22,n:-20,a:[[100,41,-1],[99,41,-1]],l:[[8,-20,10],[4,-24,8]]},{h:[96,38],t:6,n:-6,l:[[6,-8,20],[2,-12,18]]}],q:[0,900,300,1,-420,60,2,360,80,3,700,500,2,900,60,1,700,0]},
latzug:{s:1,e:[['top',104,0],['seat',78,30,110]],p:[{h:[94,104],t:-4,n:4,a:[[104,46,1],[102,46,1]],l:[[121,F,90,1],[118,F,90,1]]},{t:-16,n:6,a:[[99,72,1],[97,72,1]]}],q:[0,1800,250,1,900,300],o:[{k:'cab',f:[104,13]},{k:'hb',at:'a0'}]},
rudern:{s:1,e:[['post',164,92],['seat',68,34,112]],p:[{h:[84,106],t:12,n:-4,a:[[127,94,-1],[125,94,-1]],l:[[132,122,120,1],[130,123,120,1]]},{t:-6,n:4,a:[[100,92,-1],[98,92,-1]]}],q:[0,1500,200,1,800,350],o:[{k:'cab',f:[164,92]},{k:'hb',at:'a0'}]},
rud_kh:{s:1,e:[['bench',106,160,106]],p:[{h:[88,88],t:80,n:-10,a:[[4,2],[126,105,-1]],l:[[82,F,90,1],[-30,60,60]]},{a:[[-76,2],[126,105,-1]]}],q:[0,1600,200,1,800,400],o:[{k:'db',at:'a0'}]},
ruck_row:{s:1,p:[{h:[84,86],t:66,n:-16,a:[[4,0],[2,-2]],l:L(104,99)},{a:[[-60,8],[-62,6]]}],q:[0,1500,200,1,800,400],o:[{k:'bag',at:'a0'}]},
facepull:{s:1,e:[['post',158,42]],p:[{h:[92,81.5],t:-4,a:[[88,92],[86,90]],l:L(103,86)},{t:-8,a:[[70,164],[66,160]]}],q:[0,1300,200,1,800,600],o:[{k:'cab',f:[158,42]},{k:'hb',at:'a0'}]},
schulter:{s:1,e:[['slant',82,76,86,110],['seat',84,26,111]],p:[{h:[96,105.5],t:-3,n:0,a:[[48,170],[44,166]],l:[[120,F,90,1],[116,F,90,1]]},{a:[[172,178],[168,176]]}],q:[0,1600,200,1,900,300],o:[{k:'plates',at:'a1'},{k:'plates',at:'a0'}]},
seitheben:{v:1,s:1,p:[{h:[100,81.5],a:[[8,6],[-8,-6]],l:[[108,F,90,1],[92,F,-90,-1]]},{a:[[86,92],[-86,-92]]}],q:[0,1500,200,1,900,350],o:[{k:'dbv',at:'a0'},{k:'dbv',at:'a1'}]},
trizeps:{s:1,e:[['post',142,22]],p:[{h:[98,82],t:6,n:-4,a:[[8,128],[6,126]],l:L(104,97)},{a:[[4,14],[2,12]]}],q:[0,1300,200,1,700,450],o:[{k:'cab',f:[142,22]},{k:'hb',at:'a0'}]},
tri_ueber:{s:1,p:[{h:[98,81.5],t:1,n:0,a:[[168,-104],[164,-108]],l:L(103,96)},{a:[[172,178],[168,176]]}],q:[0,1400,150,1,800,350],o:[{k:'dbv',at:'a0'}]},
bizeps:{s:1,p:[{h:[98,81.5],t:0,a:[[2,10],[0,8]],l:L(103,96)},{a:[[10,146],[8,144]]}],q:[0,1700,150,1,800,350],o:[{k:'db',at:'a1'},{k:'db',at:'a0'}]},
hammer:{s:1,p:[{h:[98,81.5],t:0,a:[[2,10],[0,8]],l:L(103,96)},{a:[[10,146],[8,144]]}],q:[0,1700,150,1,800,350],o:[{k:'dbv',at:'a0'}]},
legraise:{s:1,e:[['bar',100,14]],p:[{h:[98,75],t:2,a:[[100,15,-1],[99,15,-1]],l:[[-4,-10,20],[-6,-12,20]]},{h:[95,74],t:-10,l:[[88,82,120],[86,80,120]]}],q:[0,1400,200,1,900,300]},
k_lsit:{s:0,e:[['box',96,16,30]],p:[{h:[96,99],t:4,n:-4,a:[[103,108,-1],[101,108,-1]],l:[[86,84,110],[84,82,110]]},{h:[96,98.2]}],q:[0,1300,0,1,1300,0]},
pallof:{s:1,e:[['post',44,68]],p:[{h:[98,82],t:2,a:[[112,64,-1],[111,66,-1]],l:L(106,92)},{a:[[86,88],[84,86]]}],q:[0,900,300,1,900,1300],o:[{k:'cab',f:[44,68]},{k:'hb',at:'a0'}]},
medrot:{s:1,e:[['wall',160]],p:[{h:[88,86],t:-8,n:14,a:[[70,82,-1],[74,84,-1]],l:[[104,F,90,1],[74,F,80,1]]},{h:[96,84],t:12,n:-4,a:[[84,92],[80,88]],l:[[108,F,90,1],[74,127,50,1]]},{h:[95,84],t:8,a:[[82,90],[78,86]]},{h:[95,84],t:6,a:[[80,88],[76,84]]}],q:[0,650,350,1,-240,0,2,200,0,3,320,0],o:[{k:'mb',p:['am','am',[152,58],'am']}]},
med_brust:{s:1,e:[['wall',160]],p:[{h:[92,83],t:-2,a:[[108,66,-1],[106,68,-1]],l:[[104,F,90,1],[82,F,84,1]]},{h:[96,83],t:10,a:[[88,90],[86,88]]},{},{h:[93,83],t:2,a:[[80,88],[78,86]]}],q:[0,480,300,1,-210,0,2,210,0,3,320,0],o:[{k:'mb',p:['a0','a0',[152,62],'a0']}]},
medslam:{s:0,p:[{h:[98,79],t:-8,n:-6,a:[[168,176],[164,172]],l:[[104,F-2,70,1],[96,F-2,70,1]]},{h:[86,98],t:52,n:-14,a:[[40,44],[36,40]],l:L(103,97)},{h:[84,104],t:60,n:-14,a:[[36,40],[32,36]]},{h:[88,98],t:44,a:[[50,56],[46,52]]}],q:[0,900,200,1,-240,0,2,130,0,3,220,0],o:[{k:'mb',p:['am','am',[126,129],'am']}]},
farmer:{s:120,f:(function(){var r=runner({c:'walk',T:900,s:.85,t:2,am:3,el:3,ao:2,bob:1.4,y:81.6,n:0});return function(t){return r(t)}})(),o:[{k:'dbv',at:'a1',dy:5},{k:'dbv',at:'a0',dy:5}]},
koffer:{s:120,f:(function(){var r=runner({c:'walk',T:950,s:.85,t:1,am:3,el:3,ao:2,bob:1.4,y:81.6,n:0});return function(t){var p=r(t);p.a[1]=[-30,10];return p}})(),o:[{k:'dbv',at:'a0',dy:5}]},
sh_iso:{s:1,e:[['wall',124]],p:[{h:[98,88],t:16,n:-8,a:[[50,20],[20,60]],l:[[104,F,90,1],[66,128,60,1]]},{h:[99,87.6],t:18}],q:[0,260,0,1,260,0]},
nacken:{s:1,p:[{h:[98,81.5],t:0,n:0,a:[[107,38,-1],[-4,8]],l:L(103,96)},{n:4,a:[[107.6,38.4,-1],[-4,8]]}],q:[0,900,0,1,900,0]},
v_wallslide:{v:1,s:0,e:[['wall',96.5]],p:[{h:[100,81.5],a:[[88,176],[-88,-176]],l:[[108,F,90,1],[92,F,-90,-1]]},{a:[[164,176],[-164,-176]]}],q:[0,1300,250,1,1300,250]},
v_isopalm:{v:1,s:0,p:[{h:[100,81.5],a:[[101,66,-1],[99,66,1]],l:[[108,F,90,1],[92,F,-90,-1]]},{a:[[101,65,-1],[99,65,1]]}],q:[0,240,0,1,240,0]},
v_exrot:{v:1,s:1,p:[{h:[100,81.5],a:[[6,-60],[-6,60]],l:[[108,F,90,1],[92,F,-90,-1]]},{a:[[6,78],[-6,60]]}],q:[0,1200,200,1,1000,350]},
add_squeeze:{s:1,e:[['mat',40,150]],p:[{h:[92,128.5],t:-90,n:4,a:[[84,84],[82,82]],l:[[118,F,90,1],[115,F,90,1]]},{h:[92,128.2]}],q:[0,400,300,1,500,900],o:[{k:'ball',p:[[112,103],[112,103]]}]},
v_legside:{s:1,e:[['mat',40,166]],p:[{h:[98,124],t:-86,n:-10,a:[[74,122,1],[60,124,1]],l:[[147,124,110,1],[147,128,110,1]]},{l:[[142,100,100,1],[147,128,110,1]]}],q:[0,1000,150,1,800,350]}
});
})();

/* Bewegungen Teil 3: Erholung, Starts, Ball, Kopf */
(function(){
var F=130.8;
function L(a,b){return [[a,F,90,1],[b,F,90,1]]}
var ST=L(103,96);
/* Antritt: drei Laufposen nach rechts aus dem Bild */
function D(x){return [{h:[x,90],t:46,n:-14,a:[[70,150],[-70,10]],l:[[82,-16,60],[-34,-40,30]]},{h:[x+40,84],t:30,n:-10,a:[[-62,24],[60,146]],l:[[-30,-50,24],[80,-6,80]]},{h:[x+92,81],t:18,n:-6,a:[[62,150],[-62,26]],l:[[78,-8,80],[-28,-60,24]]},{h:[x+150,81],t:12,n:-4,a:[[-60,28],[60,148]],l:[[-26,-64,24],[78,-8,80]]}]}
function start(ps,q,x){var n=ps.length,qq=q.slice();D(x||96).forEach(function(p,i){ps.push(p);qq.push(n+i,i?210:-230,0)});return {s:0,bb:[34,176],p:ps,q:qq}}
Object.assign(MV,{
sleep:{s:0,e:[['bed']],p:[{h:[104,106],t:-90,n:6,a:[[112,99,-1],[110,99,-1]],l:[[91,91,150],[90,90,150]]},{h:[104,104.8],t:-91}],q:[0,2200,200,1,2000,200]},
r_scan:'r_breath',
r_breath:{s:0,e:[['mat',40,170]],p:[{h:[100,128],t:-90,n:6,a:[[106,120,-1],[104,120,-1]],l:[[128,F,90,1],[125,F,90,1]]},{a:[[106,116.5,-1],[104,116.5,-1]],h:[100,127]}],q:[0,3400,100,1,2400,100]},
r_swim:{s:300,bb:[36,166],e:[['water']],f:function(t){var a=t/1500*360,k=Math.sin(t/95)*14;return {h:[90,99],t:84,n:-12+6*Math.sin(t/750),a:[[90-a,90-a+10],[270-a,270-a+10]],l:[[-88+k,-90+k*1.3,-80],[-88-k,-90-k*1.3,-80]]}}},
r_bike:{s:200,bb:[46,162],e:[['bike']],f:function(t){var a=t/900*2*Math.PI,x=102+8.5*Math.cos(a),y=118+8.5*Math.sin(a),X=102-8.5*Math.cos(a),Y=118-8.5*Math.sin(a);return {h:[88,78],t:38,n:-22,a:[[130,76,-1],[128,76,-1]],l:[[x-3,y-3,84,1],[X-3,Y-3,84,1]]}}},
r_hip:{s:1,e:[['mat',50,150]],p:[{h:[88,126],t:4,n:0,a:[[112,128,-1],[70,130,1]],l:[[112,130,90,1],[64,130,-80,-1]]},{t:42,n:-14,a:[[126,128,-1],[122,129,-1]]}],q:[0,1400,300,1,1500,1300]},
r_hflex:{s:1,e:[['mat',72,116]],p:[{h:[94,104],t:2,a:[[112,102,-1],[110,103,-1]],l:[[118,F,90,1],[-6,-89,-72]]},{h:[104,108],t:-4,n:2,a:[[118,104,-1],[116,105,-1]],l:[[120,F,90,1],[-28,-89,-72]]}],q:[0,1300,300,1,1400,1500]},
cool:'r_hflex',r_flow:'r_cat',w_stat:'r_ham',
r_couch:{s:1,e:[['wall',60]],p:[{h:[90,111],t:42,n:-16,a:[[116,110,-1],[114,111,-1]],l:[[112,F,90,1],[-45,186,200]]},{h:[90,111],t:-2,n:0,a:[[112,104,-1],[110,105,-1]]}],q:[0,1300,300,1,1400,1500]},
r_ham:{s:1,e:[['mat',36,160]],p:[{h:[96,128],t:-90,n:8,a:[[104,104,-1],[102,104,-1]],l:[[166,168,110],[90,90,160]]},{a:[[92,103,1],[90,103,1]],l:[[196,196,150],[90,90,160]]}],q:[0,1400,300,1,1500,1500]},
r_calf:{s:1,e:[['wall',134]],p:[{h:[94,85],t:16,n:-6,a:[[131,64,-1],[131,67,-1]],l:[[110,F,90,1],[70,F,90,1]]},{h:[100,87],t:18,l:[[112,F,90,1],[66,F,90,1]]}],q:[0,1200,300,1,1300,1400]},
r_thor:{s:1,e:[['mat',36,160]],p:[{h:[98,126],t:-90,n:-4,a:[[86,90],[80,86]],l:[[80,102,130],[84,106,130]]},{a:[[196,204],[80,86]],n:-20}],q:[0,1400,300,1,1600,900]},
r_chest:{s:1,e:[['post',118,300]],p:[{h:[94,82],t:0,a:[[74,176],[10,20]],l:L(98,86)},{h:[104,82.5],t:4,a:[[30,172],[4,14]],l:[[114,F,90,1],[86,F,84,1]]}],q:[0,1200,300,1,1300,1500]},
r_neck:{v:1,s:1,p:[{h:[100,81.5],n:0,a:[[8,4],[-8,-4]],l:[[108,F,90,1],[92,F,-90,-1]]},{n:26},{n:0},{n:-26}],q:[0,900,100,1,1200,1200,2,900,100,3,1200,1200]},
r_roll:{s:0,e:[['roll',124]],p:[{h:[90,118],t:-20,n:8,a:[[66,131,1],[64,131,1]],l:[[82,84,150],[80,82,150]]},{h:[100,118],t:-28,n:12}],q:[0,1300,100,1,1300,100]},
r_ankle:{s:1,e:[['seat',64,34,110]],p:[{h:[82,105],t:-4,a:[[96,109,1],[72,109,1]],l:[[80,62,60],[104,F,90,1]]},{l:[[80,62,110],[104,F,90,1]]},{l:[[80,60,150],[104,F,90,1]]},{l:[[80,64,110],[104,F,90,1]]}],q:[0,380,0,1,300,0,2,380,0,3,300,0]},
eversion:{s:1,e:[['seat',64,34,110],['post',160,122]],p:[{h:[82,105],t:-4,a:[[96,109,1],[72,109,1]],l:[[116,128,70,1],[104,F,90,1]]},{l:[[116,128,126,1],[104,F,90,1]]}],q:[0,1400,150,1,900,500],o:[{k:'cab',f:[160,122],at:'t0'}]},
kniewand:{s:1,e:[['wall',130]],p:[{h:[88,98],t:4,a:[[126,72,-1],[126,75,-1]],l:[[108,F,90,1],[62,126,36,1]]},{h:[97,99],t:6,a:[[127,72,-1],[127,75,-1]]}],q:[0,1000,150,1,1000,1100]},
r_wgs:{s:2,p:[{h:[92,109],t:62,n:-18,a:[[122,130,-1],[118,130,-1]],l:[[118,F,90,1],[44,126,24,1]]},{h:[92,108],t:58,n:-6,a:[[150,164],[118,130,-1]]},{h:[92,107],t:56,n:6,a:[[178,180],[118,130,-1]]}],q:[0,1100,250,2,1500,900]},
r_addr:{s:1,e:[['mat',40,150]],p:[{h:[82,106],t:78,n:-10,a:[[112,131,-1],[110,131,-1]],l:[[104,130,90,-1],[-2,-88,-70]]},{h:[62,112],t:84,n:-14,l:[[86,130,90,-1],[24,-88,-70]]}],q:[0,1100,200,1,1300,700]},
r_morning:{s:1,p:[{h:[98,81.5],t:0,a:[[6,10],[-2,6]],l:ST},{h:[98,80.8],t:-6,n:-8,a:[[172,178],[168,174]],l:[[103,F-2,70,1],[96,F-2,70,1]]},{h:[80,112],t:40,n:-14,a:[[104,126,-1],[102,126,-1]],l:ST}],q:[0,700,100,1,1200,700,2,1300,700]},
w_upper:{s:200,f:function(t){var a=t/1100*360;return {h:[98,81.5],t:0,n:0,a:[[a,a+6],[a+180,a+186]],l:ST}}},
g_wall:{s:1,e:[['wall',138]],p:[{h:[92,90],t:36,n:-10,a:[[135,62,-1],[135,66,-1]],l:[[84,-14,80],[70,127,40,1]]},{l:[[66,127,40,1],[84,-14,80]]}],q:[0,-190,520,1,-190,520]},
v_st_bauch:start([{h:[84,129],t:90,n:-6,a:[[108,131,1],[106,131,1]],l:[[-90,-90,-80],[-90,-90,-80]]},{h:[86,108],t:64,n:-10,a:[[116,131,-1],[114,131,-1]],l:[[80,F-3,40,1],[50,125,20,1]]}],[0,500,900,1,-330,0]),
v_st_stuetz:start([{h:[92,111],t:72,n:-10,a:[[122,131,-1],[120,131,-1]],l:[[43,125,16,1],[42,125,16,1]]},{h:[88,102],t:62,n:-10,a:[[118,131,-1],[116,131,-1]],l:[[84,F-3,40,1],[50,125,20,1]]}],[0,500,900,1,-300,0]),
v_st_ruecken:start([{h:[88,128.5],t:-90,n:4,a:[[84,84],[82,82]],l:[[90,90,150],[90,90,150]]},{h:[84,122],t:-30,n:0,a:[[70,130,1],[68,130,1]],l:[[110,F,90,1],[106,F,90,1]]},{h:[84,104],t:44,n:-12,a:[[108,126,-1],[106,126,-1]],l:[[96,F,90,1],[72,127,40,1]]}],[0,500,900,1,340,0,2,-320,0]),
v_st_knie:start([{h:[90,105],t:2,a:[[10,30],[4,24]],l:[[0,-89,-74],[-2,-89,-74]]},{h:[90,100],t:24,n:-6,a:[[-50,30],[60,140]],l:[[108,F,90,1],[-12,-86,-60]]}],[0,500,900,1,330,0]),
v_st_hocke:start([{h:[84,112],t:30,n:-10,a:[[108,112,-1],[106,113,-1]],l:[[98,F-2,72,1],[90,F-2,72,1]]}],[0,500,900]),
v_st_streck:start([{h:[84,110],t:34,n:-12,a:[[-50,-24],[-54,-28]],l:[[96,F,90,1],[92,F,90,1]]},{h:[92,64],t:2,n:-4,a:[[168,176],[164,172]],l:[[4,-4,30],[0,-8,30]]},{h:[86,104],t:34,n:-12,a:[[-40,-14],[-44,-18]],l:[[96,F,90,1],[92,F,90,1]]}],[0,500,600,1,-380,40,2,300,60]),
v_st_dreh:start([{h:[92,82],t:2,a:[[20,50],[-10,20]],l:L(98,88)},{h:[92,83],t:0,n:0,a:[[96,66,1],[92,68,1]],l:L(94,91)},{h:[92,84],t:10,a:[[-30,40],[40,120]],l:[[104,F,90,1],[80,F-2,70,1]]}],[0,500,700,1,300,60,2,300,0]),
/* ---------- Ball von der Seite ---------- */
f_wand:{s:0,e:[['wall',166]],p:[{h:[92,83],t:4,n:8,a:[[-26,-6],[44,70]],l:[[-34,-62,40],[101,F,90,1]]},{h:[95,83],t:6,n:10,a:[[-34,-14],[52,80]],l:[[20,6,96],[101,F,90,1]]},{h:[97,82.5],t:0,n:4,a:[[-46,-26],[62,92]],l:[[50,36,110],[101,F,90,1]]},{h:[93,83],t:3,n:8,a:[[10,30],[-10,16]],l:[[104,F,90,1],[92,F,90,1]]}],q:[0,260,40,1,-130,0,2,260,0,3,340,40],o:[{k:'ball',p:[[115,131],[115,131],[160,131],[118,131]]}]},
f_fire:'f_wand',f_wall_l:'f_wand',f_rekw:'f_wand',f_scanwand:'f_scanann',
f_jong:{s:0,p:[{h:[97,82],t:-3,n:16,a:[[30,60],[-34,-10]],l:[[52,30,96],[95,F,90,1]]},{h:[98,82],t:-2,n:8,a:[[24,50],[-24,0]],l:[[20,0,90],[95,F,90,1]]},{h:[99,82],t:-3,n:16,a:[[-24,4],[34,64]],l:[[102,F,90,1],[52,30,96]]},{h:[98,82],t:-2,n:8,a:[[-14,14],[24,50]],l:[[102,F,90,1],[20,0,90]]}],q:[0,240,0,1,240,0,2,240,0,3,240,0],o:[{k:'ball',p:[[131,104],[127,68],[132,104],[127,68]]}]},
f_rekj:'f_jong',w_ball:'f_jong',
f_hoch:{s:1,p:[{h:[96,83],t:-6,n:-12,a:[[60,80],[-60,-40]],l:L(104,88)},{h:[95,84],t:-18,n:4,a:[[66,60],[-64,-46]],l:L(106,88)},{h:[97,83],t:4,n:16,a:[[34,56],[-34,-10]],l:[[36,14,94],[92,F,90,1]]},{h:[99,82.5],t:4,n:8,a:[[-40,-16],[50,80]],l:[[48,34,108],[95,F,90,1]]}],q:[0,520,60,1,420,30,2,420,120,3,-180,320],o:[{k:'ball',p:[[176,34],[110,60],[122,124],[190,131]],arc:[0,12,6,0]}],bb:[60,188]},
f_schuss:{s:1,e:[['goal',160]],bb:[50,192],p:[{h:[74,83],t:10,n:0,a:[[40,120],[-50,20]],l:[[-20,-60,30],[40,0,90]]},{h:[88,84],t:-8,n:18,a:[[-50,-26],[80,96]],l:[[-46,-104,20],[98,F,90,1]]},{h:[95,83],t:4,n:20,a:[[-60,-36],[84,100]],l:[[26,18,60],[99,F,90,1]]},{h:[100,80],t:-10,n:12,a:[[-70,-46],[70,90]],l:[[86,80,130],[101,F-2,70,1]]}],q:[0,360,0,1,260,60,2,-120,0,3,300,500],o:[{k:'ball',p:[[112,131],[112,131],[112,131],[178,94]],arc:[0,0,0,6]}]},
f_second:'f_schuss',f_fin:'f_schuss',
f_volley:{s:1,e:[['goal',160]],bb:[50,192],p:[{h:[88,83],t:2,n:16,a:[[70,96],[-30,0]],l:[[-10,-30,60],[96,F,90,1]]},{h:[90,84],t:-6,n:20,a:[[-40,-16],[80,96]],l:[[-44,-100,20],[98,F,90,1]]},{h:[95,83],t:4,n:20,a:[[-60,-36],[84,100]],l:[[30,24,62],[99,F,90,1]]},{h:[100,80],t:-10,n:12,a:[[-70,-46],[70,90]],l:[[86,80,130],[101,F-2,70,1]]}],q:[0,420,240,1,330,0,2,-130,0,3,300,500],o:[{k:'ball',p:[[116,82],[116,130],[116,126],[178,96]],arc:[0,0,0,6]}]},
f_touch:{s:0,p:[{h:[96,80],t:4,n:20,a:[[30,60],[-24,4]],l:[[113,119,96,1],[92,F,90,1]]},{h:[97,81],t:4,n:20,a:[[4,34],[4,34]],l:[[104,126,80,1],[94,126,80,1]]},{h:[96,80],t:4,n:20,a:[[-24,4],[30,60]],l:[[96,F,90,1],[113,119,96,1]]},{h:[97,81],t:4,n:20,a:[[4,34],[4,34]],l:[[94,126,80,1],[104,126,80,1]]}],q:[0,170,40,1,150,0,2,170,40,3,150,0],o:[{k:'ball',p:[[115,131],[114,131],[115,131],[116,131]]}]},
f_zimmer:'f_touch',
f_ballsprint:{s:120,bb:[56,166],f:runner({c:'jog',T:620,s:1.1,t:10,am:40,el:92,bob:3.6,y:82.5,n:2}),o:[{k:'ball',fn:function(t){var u=(t%620)/620;return [128+Math.sin(u*2*Math.PI)*11,131]}}]},
/* ---------- Ball von oben ---------- */
f_dribble:{top:1,d:5200,cn:[[28,75],[57,75],[86,75],[115,75],[144,75],[173,75]],ln:'M14 75Q28 50 42.500 75T71.500 75 100.500 75 129.500 75 158.500 75 187 75',
pl:(function(){var o=[],i,x;for(i=0;i<=24;i++){x=10+i*7.5;o.push([i*200,x,75-16*Math.sin((x-14)/28.75*Math.PI)])}o.push([5200,190,75]);return o})(),
bl:(function(){var o=[],i,x;for(i=0;i<=24;i++){x=17+i*7.500;o.push([i*200,x,75-16*Math.sin((x-14)/28.75*Math.PI)+(i%2?2.5:-2.5)])}o.push([5200,197,75]);return o})()},
f_rekd:'f_dribble',
f_kasten:{top:1,d:5600,cn:[[62,35],[138,35],[62,115],[138,115]],zn:[62,35,76,80],pl:[[0,80,95],[700,120,92],[1400,118,58],[2100,82,56],[2800,86,80],[3500,116,76],[4200,100,52],[4900,78,70],[5600,80,95]],bl:[[0,88,93],[600,127,94],[900,125,84],[1300,120,50],[1700,109,51],[2000,76,53],[2400,78,66],[2700,92,86],[3000,103,84],[3400,123,72],[3800,112,60],[4150,96,45],[4500,84,54],[4850,71,74],[5300,76,88],[5600,88,93]]},
f_croq:{top:1,d:2800,op:[[112,74]],ln:'M20 78H88L96 58H180',pl:[[0,18,80,90],[1000,82,80,90],[1300,94,62,80],[2300,170,58,90],[2800,178,58,90]],bl:[[0,30,84],[500,62,85],[950,93,86],[1120,97,68],[1300,106,55],[1800,146,56],[2300,184,58],[2800,190,58]]},
f_sohle:{top:1,d:3200,op:[[124,86]],ln:'M20 86H96Q110 70 100 50L84 22',pl:[[0,22,84,90],[900,88,82,90],[1300,100,74,200],[1700,102,60,330],[2600,86,24,330],[3200,84,18,330]],bl:[[0,34,86],[900,100,86],[1200,102,82],[1600,101,56],[2600,80,14],[3200,78,8]]},
f_half:{top:1,d:4200,wl:[40,10,160,10],ln:'M100 104V16M100 104L60 136',pl:[[0,100,108,0],[700,100,108,-50],[1000,100,106,40],[1300,100,106,0],[1700,97,110,-60],[2100,90,116,-128],[3200,58,138,-128],[4200,100,108,0]],bl:[[0,100,98],[200,100,98],[750,100,15],[1450,101,99],[1750,90,108],[2400,72,122],[3200,50,144],[3700,80,120],[4200,100,98]]},
f_scanann:{top:1,d:4200,wl:[40,10,160,10],cn:[[60,120],[140,120]],ln:'M100 100V16M100 100L142 118',pl:[[0,100,104,0],[450,100,104,-70],[800,100,104,70],[1150,100,104,0],[1700,104,106,60],[2100,112,110,110],[3000,146,124,110],[4200,100,104,0]],bl:[[0,100,94],[150,100,94],[700,100,15],[1450,100,94],[1750,111,104],[2300,130,113],[3000,156,128],[3600,122,106],[4200,100,94]]},
f_aussen:{top:1,d:4000,wl:[40,10,160,10],op:[[78,98]],ln:'M100 98V16M100 98L150 92',pl:[[0,102,104,0],[1300,102,104,0],[1700,108,102,70],[2700,146,94,80],[3200,148,94,80],[4000,102,104,0]],bl:[[0,102,94],[150,102,94],[700,102,15],[1400,103,94],[1700,118,98],[2300,140,93],[2800,158,92],[3400,130,96],[4000,102,94]]},
f_carry:{top:1,d:4600,wl:[20,20,20,130],zn:[158,28,26,24],ln:'M62 76H26M62 76L136 92',pl:[[0,66,76,-90],[1100,66,76,-90],[1500,70,78,60],[2600,120,90,100],[3100,136,92,50],[3800,138,92,40],[4600,66,76,-90]],bl:[[0,56,76],[150,56,76],[600,26,76],[1150,57,77],[1500,78,80],[2000,104,86],[2600,130,92],[3000,144,90],[3500,172,40],[4000,172,40],[4600,56,76]]},
f_gates:{top:1,d:3000,cn:[[150,58],[150,92]],ln:'M52 75H188',pl:[[0,36,75,90],[600,44,75,90],[1400,44,75,90],[3000,36,75,90]],bl:[[0,54,75],[650,54,75],[1700,192,75],[2300,192,75],[2301,54,75],[3000,54,75]]},
f_rekz:'f_gates',
f_diag:{top:1,d:3600,zn:[150,14,34,34],ln:'M42 118L166 32',mt:[[0,140,60],[900,146,50],[1900,166,36],[3600,140,60]],pl:[[0,28,126,50],[600,36,122,50],[1400,38,121,50],[3600,28,126,50]],bl:[[0,44,117],[650,44,117],[1900,164,33],[2600,158,40],[2601,44,117],[3600,44,117]]},
f_late:{top:1,d:4400,ar:1,gl:[100,9,44],mt:[[0,150,70],[1200,152,62],[4400,150,70]],ln:'M60 128L146 74M60 128Q70 80 96 50',pl:[[0,56,132,40],[500,58,130,40],[1900,88,72],[2500,96,54,0],[3000,98,50,0],[4400,56,132,40]],bl:[[0,64,124],[550,64,124],[1300,145,74],[1700,145,74],[2450,100,46],[2850,112,6],[3500,112,6],[3501,64,124],[4400,64,124]]},
f_pairs:{top:1,d:4000,cn:[[50,112],[150,112],[100,30]],mt:[[0,150,104],[2000,150,104],[3200,60,104],[4000,150,104]],ln:'M50 104H150M50 104L100 40',pl:[[0,50,104,90],[400,52,104,90],[1700,96,46],[2300,100,42,140],[3000,100,42,140],[4000,50,104,90]],bl:[[0,60,104],[450,60,104],[1200,141,104],[1500,141,102],[2250,106,50],[2700,106,50],[3300,68,98],[4000,60,104]]},
f_agil:{top:1,d:4200,cn:[[40,75],[100,75],[160,75]],ln:'M40 75H160',pl:[[0,100,82,90],[700,156,82,90],[900,157,82,-90],[2200,43,82,-90],[2450,43,82,90],[3300,100,82,90],[4200,100,82,90]],bl:[[0,300,300],[4200,300,300]]},
f_spielform:{top:1,d:5000,op:[[96,48],[120,92]],mt:[[0,150,40],[2000,158,58],[3400,150,110],[5000,150,40]],zn:[14,12,172,126],ln:'M50 96L148 42',pl:[[0,44,100],[900,56,92],[2200,92,74],[3000,110,64],[3900,120,50],[5000,44,100]],bl:[[0,54,94],[700,64,88],[1300,148,46],[1900,152,58],[2700,106,72],[3200,120,58],[4000,130,44],[4400,90,80],[5000,54,94]]},
/* ---------- Kopf ---------- */
f_idol:{s:0,e:[['sofa',36],['tv',138]],p:[{h:[60,103],t:-10,n:12,a:[[78,104,1],[76,105,1]],l:[[88,F,90,1],[84,F,90,1]]},{h:[60,102.6],t:-8,n:8,a:[[80,102,1],[76,105,1]]}],q:[0,1800,300,1,1800,300]},
f_video:'f_idol',f_study:'f_idol',f_zaehl:'f_idol',
f_mut:{s:0,e:[['seat',58,30,110],['desk',98]],p:[{h:[76,105],t:14,n:22,a:[[116,91,-1],[108,92,-1]],l:[[102,F,90,1],[98,F,90,1]]},{a:[[124,91,-1],[108,92,-1]]},{a:[[117,92.5,-1],[108,92,-1]]},{a:[[126,92,-1],[108,92,-1]]}],q:[0,240,60,1,420,60,2,260,60,3,460,300]},
f_goals3:'f_mut',f_bilanz:'f_mut',f_visual:'breath',
f_reset:{s:1,p:[{h:[90,86],t:44,n:26,a:[[108,104,-1],[106,105,-1]],l:L(102,94)},{h:[98,81.5],t:-2,n:-6,a:[[150,166],[-20,10]],l:L(106,90)}],q:[0,900,500,1,700,1100]}
});
MV.f_agil.nb=1;
})();

/* Bewegungen Teil 4: Positionen und Läufe */
(function(){
var F=130.8,OFF2=[[0,300,300],[1,300,300]];
function L(a,b){return [[a,F,90,1],[b,F,90,1]]}
Object.assign(MV,{
l_dauer:'v_lauf',
k_press:{s:1,e:[['mat',44,160]],p:[{h:[74,125.500],t:-16,n:10,a:[[56,131,1],[54,131,1]],l:[[101,77,158],[90,90,160]]},{l:[[94,88,172],[90,90,160]],n:6}],q:[0,700,300,1,700,1800],o:[{k:'twl',p:[[98.500,128.500]]}]},
k_quad:{s:1,e:[['wall',136]],p:[{h:[98,80],t:2,n:0,a:[[88,96,1],[134,62,-1]],l:[[-2,-118,-60],[98,F,90,1]]},{a:[[86,84,1],[134,62,-1]],l:[[-4,-150,-80],[98,F,90,1]],t:0}],q:[0,1200,300,1,1300,1900]},
s_exband:{v:1,s:1,e:[['post',58,68]],p:[{h:[100,81.5],a:[[6,-60],[-6,20]],l:[[108,F,90,1],[92,F,-90,-1]]},{a:[[6,78],[-6,20]]}],q:[0,1500,200,1,1000,350],o:[{k:'cab',f:[58,68]}]},
s_isoaus:{v:1,s:1,e:[['wall',127]],p:[{h:[100,81.5],a:[[4,70],[-6,14]],l:[[108,F,90,1],[92,F,-90,-1]]},{a:[[6,78],[-6,14]]}],q:[0,700,300,1,600,1900]},
r_band:{c:98,s:120,bb:[46,156],e:[['band']],f:runner({c:'walk',T:1000,s:.95,t:3,am:26,el:30,bob:1.6,y:78})},
beinstrecker:{c:104,s:1,e:[['seat',62,36,107],['slant',58,66,66,106,1]],p:[{h:[80,101],t:-10,n:4,a:[[82,106,-1],[80,106,-1]],l:[[87,-4,82],[85,-6,82]]},{l:[[88,80,152],[86,78,152]]}],q:[0,1900,150,1,800,500],o:[{k:'plates',at:'l0'}]},
v_int_a:'v_lauf',v_int_b:'v_steig',v_int_c:'v_steig',v_tempowechsel:'v_steig',r_mobil:'r_wgs',pu_knie:'v_triceppush',l_3030:'v_steig',l_pyr:'v_steig',l_pendel:'v_richtung',
/* Tor */
p_fang:{s:1,e:[['wall',160]],p:[{h:[92,83],t:-2,a:[[108,66,-1],[106,68,-1]],l:[[104,F,90,1],[82,F,84,1]]},{h:[96,83],t:10,a:[[88,90],[86,88]]},{},{h:[93,83],t:2,a:[[80,88],[78,86]]}],q:[0,480,420,1,-210,0,2,210,0,3,320,0],o:[{k:'ball',p:['a0','a0',[152,62],'a0']}]},
p_fall:{v:1,s:2,bb:[48,186],e:[['mat',56,184]],p:[{h:[84,98],t:0,n:0,a:[[90,80,1],[79,80,-1]],l:[[99,F,90,1],[69,F,-90,-1]]},{h:[104,117],t:50,n:-8,a:[[146,106,-1],[142,112,-1]],l:[[92,F,90,1],[70,F,-90,-1]]},{h:[108,121.5],t:85,n:-8,a:[[168,117,-1],[167,122,-1]],l:[[74,117,-70,1],[64,126,-80,-1]]}],q:[0,760,420,1,360,0,2,220,900],o:[{k:'ball',at:'a0',dx:4}]},
p_torbein:{top:1,d:3200,s:600,gl:[100,9,88],cn:[[58,20],[142,20]],ln:'M66 40H134',pl:[[0,70,40,180],[500,70,40,180],[1300,130,40,180],[2000,130,40,180],[2800,70,40,180],[3200,70,40,180]],bl:OFF2,nb:1},
p_reak:{top:1,d:3400,s:1100,wl:[40,10,160,10],ln:'M100 60L84 16M100 60L116 16',pl:[[0,100,68,0],[800,100,68,0],[1200,90,66,0],[1700,100,68,0],[2500,100,68,0],[2900,110,66,0],[3400,100,68,0]],bl:[[0,100,57],[250,100,57],[650,84,15],[1150,84,55],[1700,100,57],[1950,100,57],[2350,116,15],[2850,116,55],[3400,100,57]]},
p_raus:{top:1,d:4400,s:1700,gl:[100,9,64],op:[[100,126]],ln:'M100 24V86',pl:[[0,100,22,180],[400,100,22,180],[1350,100,82,180],[2300,100,84,180],[3900,100,22,180],[4400,100,22,180]],bl:[[0,100,112],[4400,100,112]]},
p_abwurf:{top:1,d:3600,s:1300,zn:[146,14,42,42],ln:'M42 112L164 38',pl:[[0,26,124,58],[600,34,118,58],[1400,36,117,58],[3600,26,124,58]],bl:[[0,36,114],[600,46,110],[1900,166,36],[2700,168,34],[2701,36,114],[3600,36,114]]},
/* Abwehr */
p_schatten:{top:1,d:5800,s:1400,cn:[[56,34],[144,56],[56,80],[144,104],[56,128]],mt:[[0,72,10],[1100,122,32],[2200,78,58],[3300,122,82],[4300,82,104],[5800,72,10]],pl:[[0,72,46,0],[1100,126,68,0],[2200,74,94,0],[3300,126,116,0],[4300,80,136,0],[5800,72,46,0]],bl:[[0,74,22],[1100,123,44],[2200,78,70],[3300,122,94],[4300,82,116],[5800,74,22]]},
p_dreh:{top:1,d:4800,s:2000,cn:[[74,22],[74,62],[74,138]],ln:'M104 22V136',pl:[[0,104,24,0],[1050,104,60,0],[1350,104,70,170],[2400,104,134,180],[2900,104,138,180],[3100,104,136,0],[4800,104,24,0]],bl:OFF2,nb:1},
p_luft:{s:3,bb:[56,146],p:[{h:[90,84],t:4,n:-4,a:[[106,72,-1],[104,74,-1]],l:L(96,86)},{h:[91,80.5],t:-4,n:-16,a:[[154,168],[150,164]],l:L(97,87)},{h:[98,97],t:26,n:-34,a:[[-44,-14],[-48,-18]],l:[[108,F,90,1],[84,126,40,1]]},{h:[108,66],t:2,n:-10,a:[[162,174],[158,170]],l:[[64,-16,60],[-8,-22,36]]},{h:[112,94],t:18,n:-8,a:[[128,82,-1],[126,84,-1]],l:L(119,109)}],q:[0,520,420,1,-240,0,2,420,40,3,-360,160,4,340,520],o:[{k:'ball',p:['am','am',[106,12],'am','am'],arc:[0,0,0,0,0]}]},
p_aufbau:{top:1,d:6000,s:2300,wl:[10,44,10,106],cn:[[178,26],[178,48],[178,102],[178,124]],ln:'M72 50L176 37M72 100L176 113',pl:[[0,62,75,-90],[600,62,75,-90],[1300,62,75,-40],[1700,64,61,40],[2100,68,55,78],[2600,70,54,78],[3500,62,75,-90],[4300,62,75,-140],[4700,64,89,140],[5100,68,95,102],[5600,70,96,102],[6000,62,75,-90]],bl:[[0,51,75],[250,51,75],[750,16,75],[1300,53,74],[1700,74,52],[2100,81,50],[2900,190,37],[3150,192,37],[3151,51,75],[3500,51,75],[3900,16,75],[4350,53,76],[4700,74,98],[5100,81,100],[5800,190,113],[5999,192,113],[6000,51,75]]},
/* Außen */
p_flanke:{top:1,d:4400,s:1500,ar:1,gl:[100,9,48],zn:[66,20,38,26],ln:'M174 122V56Q130 20 90 34',pl:[[0,178,132,0],[1500,176,64,0],[1900,174,56,-50],[2600,174,54,-60],[4400,178,132,0]],bl:[[0,172,122],[500,172,102],[1000,170,80],[1500,168,56],[1850,165,47],[2800,86,33],[3400,84,33],[3401,172,122],[4400,172,122]]},
p_eins:{top:1,d:4000,s:1450,op:[[100,62]],ln:'M100 130V100L90 90L120 74L126 54L112 22',pl:[[0,100,138,0],[900,100,104,0],[1200,90,94,-35],[1500,114,82,48],[1900,126,62,8],[2500,114,30,-14],[3000,112,24,-6],[4000,100,138,0]],bl:[[0,104,127],[900,102,93],[1200,92,86],[1500,122,75],[1900,128,51],[2500,112,19],[3000,111,13],[3001,104,127],[4000,104,127]]},
p_innen:{top:1,d:4300,s:2050,ar:1,gl:[100,9,48],op:[[50,62]],ln:'M28 116L36 88H66L92 62L116 14',pl:[[0,24,126,8],[900,34,92,24],[1450,56,90,86],[2100,84,74,44],[2500,90,69,20],[3000,91,68,18],[4300,24,126,8]],bl:[[0,29,115],[900,42,83],[1450,68,86],[2100,95,64],[2350,97,59],[2800,117,7],[3400,117,7],[3401,29,115],[4300,29,115]]},
p_hinter:{top:1,d:5200,s:1750,gl:[100,9,48],zn:[66,20,38,26],mt:[[0,116,88],[5200,116,88]],ln:'M152 122Q184 100 178 54Q130 20 90 34',pl:[[0,150,134,-35],[400,152,130,-35],[1500,180,92,0],[2200,178,60,-12],[2700,176,54,-56],[3300,176,53,-60],[5200,150,134,-35]],bl:[[0,143,125],[350,143,125],[900,121,96],[1250,122,93],[2100,171,54],[2500,168,47],[3300,86,33],[3900,85,33],[3901,143,125],[5200,143,125]]},
/* Sturm */
p_ruecken:{top:1,d:4100,s:1650,ar:1,gl:[100,9,48],wl:[56,142,144,142],pl:[[0,100,70,180],[700,100,70,180],[1350,102,72,180],[1800,114,66,60],[2200,117,58,-14],[2700,117,57,-14],[4100,100,70,180]],bl:[[0,100,82],[200,100,82],[750,100,136],[1350,104,83],[1800,124,60],[2200,115,47],[2600,88,7],[3300,88,7],[3301,100,82],[4100,100,82]]},
p_tiefe:{top:1,d:4500,s:2000,gl:[100,9,48],op:[[116,64]],mt:[[0,96,138],[4500,96,138]],ln:'M106 52L92 80Q70 64 90 30',pl:[[0,106,50,180],[500,106,50,180],[1000,93,78,184],[1250,92,80,184],[1700,78,66,-26],[2500,88,34,18],[3000,95,24,20],[4500,106,50,180]],bl:[[0,97,126],[1450,97,126],[2550,89,26],[2900,97,17],[3200,104,7],[3600,104,7],[3601,97,126],[4500,97,126]]},
p_direkt:{top:1,d:3400,s:1150,ar:1,gl:[100,9,48],wl:[190,58,190,112],pl:[[0,112,90,90],[600,112,90,86],[1150,112,88,30],[1400,111,83,-14],[2000,111,82,-14],[3400,112,90,90]],bl:[[0,123,90],[200,123,90],[650,184,84],[1200,114,76],[1550,88,7],[2300,88,7],[2301,123,90],[3400,123,90]]},
/* Zentrum */
p_verl:{top:1,d:4300,s:1950,wl:[10,82,10,142],zn:[148,10,42,38],ln:'M62 100L168 30',pl:[[0,52,112,-90],[700,52,112,-60],[1250,54,110,0],[1700,62,102,45],[2100,67,97,56],[3000,67,97,56],[4300,52,112,-90]],bl:[[0,41,112],[200,41,112],[650,16,112],[1200,46,109],[1650,73,93],[2000,78,89],[3000,168,30],[3500,170,28],[3501,41,112],[4300,41,112]]},
p_letzt:{top:1,d:4300,s:1700,op:[[52,64],[92,64],[142,64]],zn:[100,8,42,30],mt:[[0,136,92],[1200,132,86],[2500,122,38],[3000,122,34],[4300,136,92]],ln:'M104 104L122 24',pl:[[0,96,126,-150],[700,98,122,-40],[1100,100,118,10],[1500,102,112,12],[3000,102,112,12],[4300,96,126,-150]],bl:[[0,90,136],[600,95,112],[1100,104,106],[1400,106,101],[2400,121,22],[3000,122,19],[3001,90,136],[4300,90,136]]}
});
})();

/* Teil 5: Symbole, kleine Bausteine, Navigation */
var IC={
start:'<path d="M4 11.2L12 4l8 7.2V19a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 19z"/><path d="M9.8 20.6v-6h4.4v6"/>',
week:'<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
bu:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
mehr:'<circle cx="6" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18" cy="12" r="1.4" fill="currentColor"/>',
gauge:'<path d="M4.6 16.5a8.4 8.4 0 1 1 14.8 0"/><path d="M12 13.2l3.6-4"/><circle cx="12" cy="13.4" r="1.2"/>',
dumbbell:'<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
ball:'<circle cx="12" cy="12" r="8.6"/><path d="M12 8.1l3.5 2.5-1.3 4.1H9.8l-1.3-4.1z"/><path d="M12 3.4v4.7M15.5 10.6l4.4-1.5M14.2 14.7l2.8 3.7M9.8 14.7l-2.8 3.7M8.5 10.6L4.1 9.1"/>',
leaf:'<path d="M5 19.2C5 10.2 10 5 19.2 4.8c0 9.2-5.2 14.4-14.2 14.4z"/><path d="M5 19.2c2.8-4.3 5.8-7 9.5-9"/>',
chat:'<path d="M5.5 6h13A2.5 2.5 0 0 1 21 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-6.4l-4.1 3v-3H5.5A2.5 2.5 0 0 1 3 15.5v-7A2.5 2.5 0 0 1 5.5 6z"/>',
spark:'<path d="M12 3.4l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z"/><path d="M19 15.6l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z"/>',
check:'<path d="M5 12.6l4.6 4.6L19 7.6"/>',
chevR:'<path d="M9.5 5.5L16 12l-6.5 6.5"/>',chevL:'<path d="M14.5 5.5L8 12l6.5 6.5"/>',
plus:'<path d="M12 5.2v13.6M5.2 12h13.6"/>',send:'<path d="M12 19V6.2M6.5 11.6L12 6.2l5.5 5.4"/>',
move:'<path d="M4 8h13M13.4 4.4L17 8l-3.6 3.6M20 16H7M10.6 12.4L7 16l3.6 3.6"/>',
trash:'<path d="M5 7h14M9.6 7V5.2h4.8V7M7 7l.9 12.4h8.2L17 7M10.2 11v5M13.8 11v5"/>',
book:'<path d="M5 4.5h10.5a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10.5"/>',
chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
save:'<path d="M5 4.5h11l3 3V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19z"/><path d="M8 4.5v5h7v-5M8.5 20.5v-6h7v6"/>',
search:'<circle cx="10.8" cy="10.8" r="6.3"/><path d="M15.6 15.6L20 20"/>',
list:'<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.6" cy="6.5" r="1.2"/><circle cx="4.6" cy="12" r="1.2"/><circle cx="4.6" cy="17.5" r="1.2"/>',
cap:'<path d="M2.6 9.4L12 4.8l9.4 4.6L12 14z"/><path d="M6.6 11.6v4.2c0 1.2 2.4 2.8 5.4 2.8s5.4-1.6 5.4-2.8v-4.2"/><path d="M21.4 9.4v5.2"/>',
tv:'<rect x="3" y="5" width="18" height="12.5" rx="3"/><path d="M8.5 21h7M12 17.5V21"/>',
play:'<path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z" fill="currentColor" stroke="none"/>',
pause:'<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="3.4"/>',x:'<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
bolt:'<path d="M13 3L5.5 13.2h5.2L10 21l7.7-10.6h-5.3z"/>',swap:'<path d="M4.5 9.5h13M14 5.5l4 4-4 4M19.5 17h-13M10 13l-4 4 4 4" transform="translate(0 -1.2)"/>',
snd:'<path d="M4 9.6v4.8h3.4L12 18.4V5.6L7.4 9.6z"/><path d="M15.4 9a4.4 4.4 0 0 1 0 6M17.9 6.6a7.8 7.8 0 0 1 0 10.8"/>',mute:'<path d="M4 9.6v4.8h3.4L12 18.4V5.6L7.4 9.6z"/><path d="M16 9.8l4.4 4.4M20.4 9.8L16 14.2"/>',
minus:'<path d="M5.2 12h13.6"/>',info:'<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5M12 7.8v.2"/>',
share:'<path d="M12 14.6V3.6M8.2 7.2L12 3.4l3.8 3.8"/><path d="M8 10.4H6.6A1.6 1.6 0 0 0 5 12v7a1.6 1.6 0 0 0 1.6 1.6h10.8A1.6 1.6 0 0 0 19 19v-7a1.6 1.6 0 0 0-1.6-1.6H16"/>',user:'<circle cx="12" cy="8.4" r="3.9"/><path d="M4.8 19.8c.8-3.7 3.6-5.6 7.2-5.6s6.4 1.9 7.2 5.6"/>',cloud:'<path d="M7.2 18.4h9.6a4 4 0 0 0 .7-7.9 5.6 5.6 0 0 0-10.8-1.2 4.6 4.6 0 0 0 .5 9.1z"/>',
phone:'<rect x="7" y="3" width="10" height="18" rx="2.6"/><path d="M10.6 18h2.8"/>',lock:'<rect x="5" y="10.6" width="14" height="9.8" rx="2.6"/><path d="M8.2 10.6V8a3.8 3.8 0 0 1 7.6 0v2.6"/>',target:'<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r=".9" fill="currentColor"/>',shield:'<path d="M12 3.6l7 2.6v5.2c0 4.5-2.9 7.6-7 9-4.1-1.4-7-4.5-7-9V6.2z"/>',brain:'<path d="M9.4 4.6a2.8 2.8 0 0 0-2.8 2.8A3.2 3.2 0 0 0 4.6 10.400a3 3 0 0 0 .9 4.300A3.200 3.200 0 0 0 9 18.900c1.700.3 3-.8 3-2.400V7a2.500 2.500 0 0 0-2.600-2.400zM14.600 4.600A2.800 2.800 0 0 1 17.400 7.400a3.200 3.200 0 0 1 2 3 3 3 0 0 1-.9 4.300 3.200 3.200 0 0 1-3.500 4.200c-1.700.3-3-.8-3-2.400"/>',heart:'<path d="M12 19.600C6.200 15.800 3.800 12.700 3.800 9.400A4.300 4.300 0 0 1 12 7.600a4.300 4.300 0 0 1 8.200 1.800c0 3.300-2.400 6.400-8.200 10.200z"/>',run:'<circle cx="14.600" cy="4.900" r="1.900"/><path d="M6.400 10.400l3.400-2.600 3.800 1.100-2.500 4.500 3.600 2.500-1.200 4.700M11.100 13.400l-2 3.200-4 .6M13.600 8.900l2.200 2.600 3 .3"/>',refresh:'<path d="M5 12a7 7 0 0 1 12.200-4.700L19 9M19 4.800V9h-4.200M19 12a7 7 0 0 1-12.200 4.700L5 15M5 19.200V15h4.200"/>',
board:'<rect x="4" y="4.5" width="16" height="15" rx="3"/><path d="M8 9h8M8 12.5h8M8 16h4.5"/>'};
function ic(n){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(IC[n]||'')+'</svg>'}
function offOf(id){return OFF[SES[id].kind]}
/* Symbol einer Einheit: die Figur ihrer Hauptübung in der Farbe des Büros */
function icoOf(id){var b=BU[offOf(id)],t=typeof moThumb==='function'?moThumb(coverOf(id)):'';return t?'<span class="ico fig" style="--ac:'+b.c+';background:'+b.t+'">'+t+'</span>':'<span class="ico" style="background:'+b.g+'">'+ic(b.ic)+'</span>'}
function lvl(k){return k==='st'?'Rot':(k==='wa'?'Gelb':'Grün')}
/* Farben eines Büros für einen Bereich der Seite: Figur, Fläche, kleine Schrift */
function tint(b){return '--ac:'+b.c+';--wt:'+b.t+';--wd:'+b.d}
/* Eine Zeile im Wochenplan: Farbstreifen, Name, Minuten */
function pill(d,id){var b=BU[offOf(id)],on=isDone(d,id),s=SES[id];return '<button class="wi'+(on?' dn':'')+'" style="--ac:'+b.c+'" data-open="'+d+'|'+id+'"><i></i><b>'+esc(s.name)+'</b>'+(on?ic('check'):(s.rest?'':'<span>'+Math.round(mins(id))+' Min</span>'))+'</button>'}
/* Woher kommt eine Einheit? */
function srcOf(d,id){return SES[id].own?(SES[id].vr?(SES[id].org?'Angepasst':'Selbst eingetragen'):'Dein Workout'):whyOf(d,id)}
function sesRowT(d,id){var s=SES[id],on=isDone(d,id),a=wk(d).adj[d+':'+id],mn=wk(d).mn[d+':'+id];
 return '<div class="row'+(on?' dn':'')+'"><button class="rl" data-open="'+d+'|'+id+'">'+icoOf(id)+'<span class="rt"><b>'+esc(s.name)+'</b><span>'+(mn?mn+' Min':esc(s.dur))+' · '+esc(srcOf(d,id)||s.when)+(a?' · leichter':'')+'</span></span></button><button class="cb'+(on?' on':'')+'" data-tick="'+d+'|'+id+'" aria-pressed="'+on+'" aria-label="Erledigt">'+ic('check')+'</button></div>'}
function libRow(id,att){var s=SES[id],e=allf==='e'?0:MET[id]&&MET[id].e;
 return '<button class="row tap" data-'+(att||'view')+'="'+id+'">'+icoOf(id)+'<span class="rt"><b>'+esc(s.name)+(e?'<em class="easy">Einfach</em>':'')+'</b><span>'+esc(s.dur)+(s.rest?'':' · Anstrengung '+esc(s.rpe))+'</span></span><span class="chev">'+ic('chevR')+'</span></button>'}
function ring(r,c,p){var L=2*Math.PI*r,o=L*(1-Math.min(p,1));return '<circle class="rg-t" cx="58" cy="58" r="'+r+'" stroke="'+c+'" stroke-opacity=".2"/><circle class="rg-v" cx="58" cy="58" r="'+r+'" stroke="'+c+'" stroke-dasharray="'+L.toFixed(1)+'" stroke-dashoffset="'+o.toFixed(1)+'" transform="rotate(-90 58 58)"/>'}
function ringsInner(m){var c=wcount(m),x=[['F','Fußball','var(--ta)',50],['G','Athletik','var(--at)',37],['R','Erholung','var(--re)',24]],s='',l='';
 x.forEach(function(r){var v=c[r[0]];s+=ring(r[3],r[2],v[1]?v[0]/v[1]:0);l+='<div><span class="dot" style="background:'+r[2]+'"></span>'+r[1]+'<b>'+v[0]+' von '+v[1]+'</b></div>'});
 return '<div class="rings"><svg viewBox="0 0 116 116" role="img" aria-label="Fortschritt der Woche">'+s+'</svg><div class="leg">'+l+'</div></div>'}
/* Grenz-Anzeige: Wo steht die Woche zwischen zu wenig und zu viel? */
function gauge(m){var e=edge(m),mx=e.hi*1.15,p=Math.min(98,Math.max(2,e.load/mx*100)),a=e.lo/mx*100,b=e.hi*.8/mx*100,c=e.hi/mx*100;
 return '<div class="gz g-'+e.k+'"><div class="gt"><i style="width:'+a.toFixed(1)+'%"></i><i style="width:'+(b-a).toFixed(1)+'%"></i><i style="width:'+(c-b).toFixed(1)+'%"></i><i style="flex:1"></i><b style="left:'+p.toFixed(1)+'%"></b></div><div class="gl"><span>zu wenig</span><span>gut</span><span>Grenze</span></div></div>'}
function loadCard(m){var k=wcheck(m),t=today(),mx=600,i,d,v,bars='',e=edge(m),ttl,sub;
 for(i=0;i<7;i++){v=dayShow(addD(m,i));if(v>mx){mx=v}}
 for(i=0;i<7;i++){d=addD(m,i);v=dayShow(d);bars+='<div class="bar'+(d===t?' td':'')+'"><i style="height:'+Math.max(4,Math.round(v/mx*100))+'%;background:'+(dayInfo(d).h?'var(--at)':'var(--be)')+(d<t?';opacity:.45':'')+'"></i><span>'+WDS[i]+'</span></div>'}
 ttl=k.lv==='st'?'Belastung zu hoch':EDT[e.k];sub=k.hd+(k.hd===1?' harter Tag':' harte Tage')+(e.k==='top'?' · genau da willst du hin':(e.k==='over'?' · nimm eine Einheit raus':(e.k==='low'?' · Platz für mehr':'')));
 return '<div class="card"><div class="res"><span class="dot '+(k.lv==='st'||e.k==='over'?'st':(k.lv==='wa'?'wa':'ok'))+'"></span><div><h3>'+ttl+'</h3><p>'+sub+'</p></div></div>'+gauge(m)+'<div class="bars" style="margin-top:20px" role="img" aria-label="Belastung pro Tag">'+bars+'</div>'+(k.fl.length?'<div class="flags">'+k.fl.map(function(f){return '<div><span class="dot '+f.k+'"></span><span>'+esc(f.t)+'</span></div>'}).join('')+'</div>':'')+'<p class="note" style="padding:0;margin-top:14px">Orange sind harte Tage. Die Grenze ist '+(e.est?'geschätzt und passt sich an, wenn du ein paar Wochen trainiert hast.':'aus deinen letzten Wochen berechnet.')+'</p></div>'}
/* ---------- Navigation ---------- */
var view='start',root='start',stk=[],selBu=null,det=null,pk=null,wkM=null,chatCo=null,ans=[null,null,null,null,null],armed=false,sq='',exk=null,allm='s',allf='all';
var VW={},nav='';
/* Leiste oben: Zurück-Knopf auf Unterseiten, kleiner Titel, sobald der große weggescrollt ist */
var nbH=null;
function nbScroll(){var y=window.scrollY||0,c=document.body.classList,h;if(nbH===null){h=$('#main h1');nbH=h?h.getBoundingClientRect().bottom+y-52:1e9}c.toggle('sc',y>4);c.toggle('stt',y>nbH)}
window.addEventListener('scroll',nbScroll,{passive:true});window.addEventListener('resize',function(){nbH=null;nbScroll()});
function render(keep){var b=document.querySelectorAll('.tabs button'),i,c=document.body.classList,mn=$('#main'),t;
 c.toggle('chat',view==='chat');c.toggle('gd',view==='chat');c.toggle('deep',view!==root);
 mn.innerHTML=VW[view]();
 mn.classList.remove('n-in','n-bk','n-tb');if(nav&&!keep){void mn.offsetWidth;mn.classList.add(nav)}nav='';
 for(i=0;i<b.length;i++){t=b[i].getAttribute('data-tab')===root;b[i].classList.toggle('on',t);if(t){b[i].setAttribute('aria-current','page')}else{b[i].removeAttribute('aria-current')}}
 t=mn.querySelector('h1');$('#nbt').textContent=t?t.textContent:'';nbH=null;
 if(view==='chat'){chatInit()}
 if(typeof moScan==='function'){moScan()}
 if(view!=='inst'&&OV.m!=='inst'){hashOff()}
 if(!keep&&view!=='chat'){window.scrollTo(0,0)}
 nbScroll()}
function deeper(){stk.push({v:view,det:det,pk:pk,selBu:selBu,chatCo:chatCo,exk:exk,y:window.scrollY||0})}
function goBack(){var f=stk.pop();nav='n-bk';if(f){view=f.v;det=f.det;pk=f.pk;selBu=f.selBu;chatCo=f.chatCo;exk=f.exk||null;render(false);window.scrollTo(0,f.y)}else{view=root;det=null;pk=null;render()}}
function push(v){deeper();view=v;nav='n-in';render()}
var toastTid=0;
function toast(t,undoable,act){var e=$('#toast');e.innerHTML='<span>'+esc(t)+'</span>'+(undoable?'<button data-undo>Rückgängig</button>':(act?'<button data-'+act.k+'="1">'+esc(act.l)+'</button>':''));e.classList.add('show');clearTimeout(toastTid);toastTid=setTimeout(function(){e.classList.remove('show')},(undoable||act)?7000:2600)}

/* Teil 6: Start und Check-in */
function ldT(lv){return lv==='ok'?'Belastung passt':(lv==='wa'?'Belastung beachten':'Belastung zu hoch')}
function chev(){return '<span class="chev">'+ic('chevR')+'</span>'}
function coachRow(co){var c=CO[co],b=BU[c.o];return '<button class="row tap" data-coach="'+co+'"><span class="av" style="background:'+b.g+'">'+ic(c.ic)+'</span><span class="rt"><b>'+esc(c.n)+'</b><span>'+esc(c.r)+'</span></span>'+chev()+'</button>'}
function chkRes(d,change){var c=chkOf(d),s=suggest(d),ap;if(!c||!s){return ''}
 ap=c.ap&&c.ap.length?c.ap:null;
 return '<div class="card"><div class="res"><span class="dot '+c.k+'"></span><div><h3>'+esc(s.h+': '+s.t)+'</h3>'+
 (ap?'<p>Dein Belastungs-Coach hat angepasst:<br>'+ap.map(esc).join('<br>')+'</p>':(s.acts.length?'<p>'+s.acts.map(function(a){return esc(actText(a))}).join('<br>')+'</p>':''))+'</div></div>'+
 ((ap||s.acts.length||change)?'<div class="hwb">'+(ap?'<button class="btn sec sm" data-undo="1">Rückgängig</button>':(s.acts.length?'<button class="btn sm" data-chkapply="'+d+'">Plan anpassen</button>':''))+(change?'<button class="btn sec sm" data-go="check">Check-in ändern</button>':'')+'</div>':'')+'</div>'}
/* Eine Zeile, solange nichts zu entscheiden ist. Als Karte nur bei Rot oder wenn der Spieler einen Vorschlag bestätigen soll. */
function chkPlain(d){var c=chkOf(d),s;if(!c||c.k==='ok'){return !c||!(c.ap&&c.ap.length)}s=suggest(d);return c.k==='wa'&&!!s&&!!((c.ap&&c.ap.length)||!s.acts.length)}
function chkRow(d){var c=chkOf(d),s=c&&c.k==='wa'?suggest(d):null;
 return '<button class="row tap" data-go="check"><span class="ico lampb'+(c?' on '+c.k:'')+'"><i></i><i></i><i></i></span><span class="rt"><b>'+(s?esc(s.h)+(/^Harte/.test(s.t)?': etwas leichter':': wie geplant'):(c?'Grün: volle Leistung':'Check-in'))+'</b><span>'+(s?(c.ap&&c.ap.length?'Dein Plan ist angepasst':(/^Harte/.test(s.t)?'Check-in erledigt':'Hör auf deinen Körper')):(c?'Check-in erledigt':'5 Fragen, etwa 30 Sekunden'))+'</span></span>'+chev()+'</button>'}
function chkCard(d){var c=chkOf(d);return !c||(c.k==='ok'&&!(c.ap&&c.ap.length))?'<div class="list">'+chkRow(d)+'</div>':chkRes(d,true)}
/* ---------- Feierabend, Hausaufgabe, Aushang ---------- */
function when(t){var n=Date.now(),m=Math.round((n-t)/60000),d=new Date(t),td=today(),ds=iso(d),hh=two(d.getHours())+':'+two(d.getMinutes());
 if(m<1){return 'gerade eben'}if(m<60){return 'vor '+m+' Min.'}
 if(ds===td){return 'heute '+hh}if(ds===addD(td,-1)){return 'gestern '+hh}return dshort(ds)+' '+hh}
function hwCard(d,a,tdy){if(!a||!a.g){return ''}
 return '<div class="hw'+(a.x?' on':'')+'"><div class="hwh"><span class="av" style="background:'+BU.berater.g+'">'+ic('tv')+'</span><div><small>Aufgabe · '+(tdy?'heute Abend':esc(dshort(d)))+'</small><b>'+esc(a.g)+'</b></div></div>'+
 (a.f?'<p>'+esc(a.f)+'</p>':'')+'<div class="hwb"><button class="btn sec sm'+(a.x?' ok':'')+'" data-hw="'+esc(d)+'" aria-pressed="'+(a.x?'true':'false')+'">'+(a.x?ic('check')+'Erledigt':'Erledigt?')+'</button></div></div>'}
/* skip: im Büro des Beraters steht der Abschluss-Knopf immer, auf der Startseite übernimmt ihn die große Karte */
function fbCard(t,skip){var a=advOf(t),o=skip?null:openHw(t),h='';
 if(a&&a.g){h+=hwCard(t,a,true)}
 else if(skip){if(dayDone(t)){h+='<div class="fb"><span class="ib">'+ic('tv')+'</span><h3>Feierabend</h3><p>Dein Tag ist fertig. Dein Berater hat etwas für dich.</p><button class="btn" data-visit="1">Berater treffen</button></div>'}
  else{h+='<div class="list"><button class="row tap" data-visit="1"><span class="av" style="background:'+BU.berater.g+'">'+ic('tv')+'</span><span class="rt"><b>Tag abschließen</b><span>Dein Berater schaut mit dir zurück</span></span>'+chev()+'</button></div>'}}
 if(o&&!(a&&a.g)){h+=hwCard(o.d,advOf(o.d),false)}
 return h}
function logRow(e){var c=CO[e.c],b=c?BU[c.o]:BU.belastung,can=undoBuf&&undoBuf.lg===e&&!e.u;
 return '<div class="row lg'+(e.u?' un':'')+'"><span class="av" style="background:'+b.g+'">'+ic(c?c.ic:'gauge')+'</span><span class="rt"><b>'+esc(c?c.n:'Trainerstab')+'<small>'+esc(when(e.t))+'</small></b>'+(e.w?'<span>'+esc(e.w)+'</span>':'')+
 (e.x&&e.x.length?'<span class="li">'+e.x.map(esc).join('<br>')+'</span>':'')+(e.u?'<em class="un">Rückgängig gemacht</em>':'')+(can?'<button class="btn sec sm" style="margin-top:8px" data-undo="1">Rückgängig</button>':'')+'</span></div>'}
function chkAns(d){var c=chkOf(d);return AMP.q.map(function(q,i){var j,v;if(!c){return null}v=c.a[i];for(j=0;j<q.o.length;j++){if(q.o[j][1]===v){return j}}return null})}
/* ---------- Die große Karte: was jetzt dran ist ---------- */
function hm(n){n=Math.round(n);return Math.floor(n/60)+':'+two(n%60)}
function dayMin(d){return ids(d).reduce(function(p,id){return p+(SES[id].rest?0:mins(id))},0)}
function openOf(d){return ids(d).filter(function(id){return !SES[id].rest&&!isDone(d,id)})}
/* b = Büro (Farbe), k = kleine Zeile, h = Titel, p = ein Satz, m = Eckdaten, mo = Figur */
function stage(b,k,h,p,m,mo,btn){return '<section class="stage" style="'+tint(b)+'"><div class="st-f" aria-hidden="true">'+mo+'</div><div class="st-in"><span class="st-k">'+k+'</span><h2 class="st-h" lang="de">'+esc(h)+'</h2>'+(p?'<p class="st-p">'+esc(p)+'</p>':'')+(m?'<p class="st-m">'+m+'</p>':'')+btn+'</div></section>'}
function heroCard(t){var l=ids(t),op=openOf(t),all=l.filter(function(id){return !SES[id].rest}),rest=l.length!==all.length,id,s,m,lv;
 lv=typeof liveOpen==='function'?liveOpen():null;
 if(lv){s=SES[lv.id];return stage(BU[offOf(lv.id)],'Läuft gerade',s.name,'Du hast mitten in der Einheit aufgehört. Mach da weiter, wo du warst.','Übung '+(lv.i+1)+' von '+lv.n,moBox(coverOf(lv.id)),'<button class="st-go" data-lvresume="1">'+ic('play')+'Weitermachen</button>')}
 if(!l.length){return stage(BU.regen,'Heute',tpOn(t)?'Ruhetag':'Freier Tag',tpOn(t)?'Der Winterplan sagt heute Pause. Halte dich daran, dein Körper wird jetzt stärker.':'Heute ist frei. Dein Körper wird in der Pause stärker. Willst du trotzdem etwas machen, such dir eine lockere Einheit aus.','',moBox('breath'),'<button class="st-go" data-padd="'+t+'">Einheit aussuchen</button>')}
 if(op.length){id=op[0];s=SES[id];
  m=[esc(s.dur),esc(srcOf(t,id)),mt(id).h?'<em>Hart</em>':''].filter(Boolean).join(' · ');
  if(/^M/.test(id)){return stage(BU[offOf(id)],(id==='M2'?'Spieltag':'Heute mit dem Team')+(all.length>1?' · '+(all.indexOf(id)+1)+' von '+all.length:''),s.name,id==='M2'?focusOf(t)||shortG(s.goal):shortG(s.goal),'',moBox(coverOf(id)),'<div class="st-2"><button class="st-go" data-mgo="'+id+'">'+(id==='M2'?'Matchplan holen':'Drei Ziele holen')+'</button><button class="st-s" data-tick="'+t+'|'+id+'">'+(id==='M2'?'Spiel ist gespielt':'Training ist erledigt')+'</button></div>')}
  return stage(BU[offOf(id)],(rest?'Ruhetag · ':'Als Nächstes · ')+(all.indexOf(id)+1)+' von '+all.length,s.name,op.length===all.length&&!s.own?(focusOf(t)||shortG(s.goal)):shortG(s.goal),m,moBox(coverOf(id)),'<button class="st-go" data-live="'+t+'|'+id+'">'+ic('play')+'Starten</button>')}
 if(!all.length){return stage(BU.regen,'Heute','Ruhetag','Dein Körper wird heute stärker. Schlaf, iss gut und geh eine Runde.','',moBox('breath'),dayDone(t)?'':'<button class="st-go" data-tick="'+t+'|'+l[0]+'">'+ic('check')+'Ruhetag eingehalten</button>')}
 return stage(BU.taktik,'Tag '+(l.every(function(i){return isDone(t,i)})?'geschafft':'fast geschafft'),advOf(t)?'Feierabend':'Alles erledigt',advOf(t)?'Deine Aufgabe für den Abend steht unten. Danach schlafen.':'Dein Berater schaut kurz mit dir zurück und hat eine Aufgabe für den Abend.',all.length+(all.length===1?' Einheit':' Einheiten')+' · '+Math.round(all.reduce(function(p,i){return p+minOf(t,i)},0))+' Min',moBox('cheer'),advOf(t)?'':'<button class="st-go" data-visit="1">Berater treffen</button>')}
function tomorrow(t){var d=addD(t,1),l=ids(d);if(!l.length){return ''}
 return '<h2 class="sh">Morgen<small>'+esc(dshort(d))+' · '+dayMin(d)+' Min</small></h2><div class="list"><button class="row tap" data-tab="week">'+icoOf(l[0])+'<span class="rt"><b>'+esc(l.map(nm).join(', '))+'</b><span>'+esc(l.map(function(id){return whyOf(d,id)}).filter(function(x,i,a){return x&&a.indexOf(x)===i}).join(', ')||'Dein Plan')+'</span>'+'</span>'+chev()+'</button></div>'}
function stab(){return '<h2 class="sh">Dein Trainerstab</h2><div class="avs">'+COS.map(function(co){var c=CO[co],b=BU[c.o];return '<button data-coach="'+co+'"><span class="av" style="background:'+b.g+'">'+ic(c.ic)+'</span><b>'+esc(c.s)+'</b></button>'}).join('')+'</div>'}
/* Rundes Profilzeichen: Nummer, sonst erster Buchstabe */
function meBtn(tag){var n=acctNo(),nm=S.acct.nm||'';return '<'+(tag||'span')+' class="me"'+(tag==='button'?' data-go="pass" aria-label="Spielerpass"':'')+'>'+(n||esc(nm.charAt(0))||ic('user'))+'</'+(tag||'span')+'>'}
VW.start=function(){var t=today(),m=mon(t),l=ids(t),h,mi=dayMin(t),pl=chkPlain(t);
 h='<div class="hd"><div><p class="dt">'+dlong(t)+'</p><h1 class="lt">Heute</h1></div>'+meBtn('button')+'</div>'+(awAsk()?awCard():nwCard(t))+(WO.on===m?'<div class="card wo">'+woLine(m)+'</div><div style="height:14px"></div>':'')+heroCard(t);
 h+='<h2 class="sh">Dein Tag<small>'+(l.length?(mi?mi+' Min':'frei'):'')+'</small></h2>'+(pl?'':chkRes(t,true)+'<div style="height:14px"></div>')+'<div class="list">'+(pl?chkRow(t):'')+l.map(function(id){return sesRowT(t,id)}).join('')+'<button class="row tap addr" data-padd="'+t+'"><span class="ico pl">'+ic('plus')+'</span><span class="rt"><b>'+(l.length?'Etwas dazunehmen':'Einheit eintragen')+'</b></span></button></div>'+fbCard(t);
 h+=instCard()+'<h2 class="sh">Diese Woche<small>KW '+kw(m)+'</small></h2><div class="card">'+ringsInner(m)+'</div>';
 h+=tomorrow(t)+stab();
 if(l.length&&!dayDone(t)&&!advOf(t)){h+='<button class="btn sec" style="margin-top:26px" data-visit="1">Tag abschließen</button>'}
 return h};
VW.check=function(){var h='<h1 class="lt">Check-in</h1><p class="sub">Wie fit bist du heute?</p>';
 AMP.q.forEach(function(q,i){h+='<fieldset class="q"><legend>'+esc(q.t)+'</legend><div class="opts">'+q.o.map(function(o,j){return '<button class="opt'+(ans[i]===j?' on':'')+'" data-chkopt="'+i+'|'+j+'" aria-pressed="'+(ans[i]===j)+'">'+esc(o[0])+'</button>'}).join('')+'</div></fieldset>'});
 if(ans.every(function(x){return x!==null})){h+=chkRes(today(),false)+'<button class="btn" style="margin-top:14px" data-back>Fertig</button>'}
 return h};

/* Teil 8: Wochenplaner und Auswahl */
function srt(a,b){return a[0]===b[0]?(+a.slice(1))-(+b.slice(1)):(a[0]<b[0]?-1:1)}
function offIds(k){return Object.keys(SES).filter(function(id){return !SES[id].own&&offOf(id)===k}).sort(srt)}
/* eigene Workouts, neueste zuerst; Abwandlungen für einen einzelnen Tag stehen nicht in der Liste */
function ownIds(){return Object.keys(SES).filter(function(id){return SES[id].own&&!SES[id].vr}).sort(srt).reverse()}
/* Datum links in den Wochenlisten */
function dayCol(d,t){return '<span class="wd'+(d===t?' td':'')+'"><b>'+WDS[wdi(d)]+'</b><span>'+(+d.slice(8))+'</span></span>'}
VW.week=function(){var t=today(),cur=mon(t),m=wkM||cur,h,i,d,l;wkM=m;
 h='<div class="hd" style="margin-bottom:0"><h1 class="lt">Woche</h1><div class="wkn">'+(m!==cur?'<button class="btn sec sm" style="min-height:44px" data-wk="0">Heute</button>':'')+'<button class="gb" data-wk="-1" aria-label="Vorherige Woche">'+ic('chevL')+'</button><button class="gb" data-wk="1" aria-label="Nächste Woche">'+ic('chevR')+'</button></div></div><p class="sub">KW '+kw(m)+', '+range(m)+'</p>';
 h+=woCard(m)+'<div class="list wks">';
 for(i=0;i<7;i++){d=addD(m,i);l=ids(d);
  h+='<div class="wrow">'+dayCol(d,t)+'<div class="wl">'+(l.length?l.map(function(id){return pill(d,id)}).join(''):'<span class="none">Frei</span>')+'</div><button class="add" data-padd="'+d+'" aria-label="Einheit eintragen am '+dm(d)+'">'+ic('plus')+'</button></div>'}
 h+='</div>'+(tpSoon()&&m<=TP.to?'<p class="note">Bis '+dm(TP.to)+' läuft der Winterplan. Danach gilt dein eigener Plan.</p>':'')+(breakOn(m>t?m:t)&&m<=S.prof.br?'<p class="note">Pause bis '+dm(S.prof.br)+' Bis dahin steht kein Teamtraining im Plan.</p>':'')+'<h2 class="sh">Belastung</h2>'+loadCard(m)+'<h2 class="sh">Planen</h2>';
 h+='<div class="list set"><button class="row tap" data-coach="belastung"><span class="ico" style="background:var(--be-g)">'+ic('gauge')+'</span><span class="rt"><b>Belastungs-Coach fragen</b></span>'+chev()+'</button><button class="row tap" data-go="prof"><span class="ico" style="background:var(--tp-g)">'+ic('refresh')+'</span><span class="rt"><b>Plan neu bauen</b></span>'+chev()+'</button></div>';
 return h};
function pickRow(id,on){var s=SES[id];return '<button class="row tap'+(on?' dis':'')+'" '+(on?'disabled':'data-pickses="'+id+'"')+'>'+icoOf(id)+'<span class="rt"><b>'+esc(s.name)+'</b><span>'+esc(s.dur)+(on?' · schon eingetragen':'')+'</span></span>'+(on?'<span class="chev" style="color:var(--ok)">'+ic('check')+'</span>':chev())+'</button>'}
VW.pick=function(){var h='',t=today(),i,d,l,have,names;
 if(pk.mode==='ses'){have=ids(pk.d);h+='<h1 class="lt">Einheit wählen</h1><p class="sub">'+dlong(pk.d)+'</p><div class="list"><button class="row tap" data-wish="1"><span class="ico" style="background:var(--at-g)">'+ic('dumbbell')+'</span><span class="rt"><b>Eigenes Workout bauen</b><span>Schreib dem Coach, was du willst</span></span>'+chev()+'</button></div>';
  if(ownIds().length){h+='<h2 class="sh">Deine Workouts</h2><div class="list">'+ownIds().map(function(id){return pickRow(id,have.indexOf(id)>-1)}).join('')+'</div>'}
  BUS.forEach(function(k){var list=offIds(k).filter(function(id){return okSes(id)&&(!MET[id].ps||MET[id].ps.indexOf(S.prof.po)>-1)});if(list.length){h+='<h2 class="sh">'+esc(BU[k].n)+'</h2><div class="list">'+list.map(function(id){return pickRow(id,have.indexOf(id)>-1)}).join('')+'</div>'}});return h}
 if(pk.mode==='var'){l=varOf(pk.id);h+='<h1 class="lt">Andere Variante</h1><p class="sub">Statt '+esc(SES[pk.id].name)+', gleicher Zweck</p><div class="list">'+l.map(function(id){return '<button class="row tap" data-pickvar="'+id+'">'+icoOf(id)+'<span class="rt"><b>'+esc(SES[id].name)+'</b><span>'+esc(SES[id].dur)+' · '+esc(SES[id].when)+'</span></span>'+chev()+'</button>'}).join('')+'</div>';return h}
 if(pk.mode==='ex'){l=altOf(exKeyAt(pk.id,pk.i));h+='<h1 class="lt">Übung ändern</h1><p class="sub">'+esc(exOf(exKeyAt(pk.id,pk.i)).n)+'</p>'+(l.length?'<div class="list">'+l.map(function(k){return '<button class="row tap" data-pickex="'+k+'">'+exIco(k)+'<span class="rt"><b>'+esc(LIB[k].n)+'</b><span class="ell">'+esc(cut(LIB[k].h,70))+'</span></span>'+chev()+'</button>'}).join('')+'</div>':'<div class="card empty">Für diese Übung gibt es keinen direkten Ersatz.</div>')+'<button class="btn red" style="margin-top:14px" data-pickex="">'+ic('trash')+'Übung weglassen</button><p class="note">Gilt nur für diesen Tag. Die Einheit selbst bleibt, wie sie ist.</p>';return h}
 h+='<h1 class="lt">Welcher Tag?</h1><p class="sub">'+esc(SES[pk.id].name)+'</p><div class="list wks">';
 for(i=0;i<14;i++){d=addD(t,i);l=ids(d);if(pk.mode==='move'&&(d===pk.d||l.indexOf(pk.id)>-1)){continue}
  names=l.map(function(id){return SES[id].name}).join(', ');
  h+='<button class="row tap" data-pickday="'+d+'">'+dayCol(d,t)+'<span class="rt"><b>'+(i===0?'Heute':WDL[wdi(d)])+'</b><span>'+(names?esc(names):'Frei')+'</span></span>'+chev()+'</button>'}
 return h+'</div>'};

/* Teil 8: Büros, alle Einheiten und Übungen ansehen */
function sesN(){return Object.keys(SES).filter(function(id){return !SES[id].own}).length}
/* In jedem Büro passiert etwas: die Szene im Raum */
var SCN={belastung:'r_bike',athletik:'bank',taktik:'f_jong',regen:'r_hflex',einheiten:'v_steig',berater:'f_idol'};
VW.bus=function(){var h='<h1 class="lt">Büros</h1><p class="sub">Wähle einen Bereich</p><div class="grid">',n=(S.set.log||[]).length;
 BUS.concat(BUX).forEach(function(k){var b=BU[k];
  h+='<button class="tile" style="background:'+b.g+'" data-bu="'+k+'"><span class="tsc" aria-hidden="true">'+moBox(SCN[k])+'</span><span class="tnm"><b>'+esc(b.n)+'</b><span>'+esc(b.s)+'</span></span></button>'});
 h+='</div>'+stab();
 if(n){h+='<h2 class="sh">Aus dem Verein</h2><div class="list set"><button class="row tap" data-go="log"><span class="ico" style="background:var(--gy-g)">'+ic('board')+'</span><span class="rt"><b>Aushang</b></span><span class="rv">'+n+'</span>'+chev()+'</button></div>'}
 return h};
/* Kopf eines Büros: Farbe läuft in die Seite aus, rechts passiert etwas */
function offHead(k){var b=BU[k];return '<div class="wash" style="--wt:'+b.t+'"></div><div class="oh"><div><h1 class="lt">'+esc(b.n)+'</h1><p class="sub">'+esc(b.job)+'</p></div><div class="of" style="'+tint(b)+'" aria-hidden="true">'+moBox(SCN[k])+'</div></div>'}
function coachCard(k,t){var b=BU[k],c=CO[b.coach];return '<button class="row tap coach" data-coach="'+b.coach+'"><span class="av" style="background:'+b.g+'">'+ic(c.ic)+'</span><span class="rt"><b>'+esc(c.n)+'</b><span>'+t+'</span></span>'+chev()+'</button>'}
function hwHist(){var t=today(),i,a,l=[];for(i=1;i<=14;i++){a=advOf(addD(t,-i));if(a&&a.g){l.push({d:addD(t,-i),a:a})}}return l}
VW.bu=function(){var k=selBu,t=today(),h,hl;
 h=offHead(k)+coachCard(k,'Frag mich etwas');
 if(k==='belastung'){h+='<h2 class="sh">Heute</h2>'+chkCard(t)+'<h2 class="sh">Diese Woche</h2>'+loadCard(mon(t))}
 if(k==='berater'){h+='<h2 class="sh">Heute</h2>'+fbCard(t,true);hl=hwHist();
  if(hl.length){h+='<h2 class="sh">Frühere Aufgaben</h2><div class="list pl">'+hl.map(function(x){return '<div class="row"><span class="rt"><b>'+esc(x.a.g)+'</b><span>'+esc(dshort(x.d))+(x.a.f?' · '+esc(x.a.f):'')+'</span></span><button class="cb'+(x.a.x?' on':'')+'" data-hw="'+x.d+'" aria-pressed="'+(x.a.x?'true':'false')+'" aria-label="Gesehen">'+ic('check')+'</button></div>'}).join('')+'</div><p class="note">Hak ab, was du angeschaut hast.</p>'}}
 if(GR[k]){GR[k].concat(k==='taktik'?['Andere Positionen']:[]).forEach(function(g){var l=offIds(k).filter(function(id){return grpOf(id)===g});if(l.length){h+='<h2 class="sh">'+esc(g)+'</h2><div class="list">'+l.map(function(id){return libRow(id)}).join('')+'</div>'}})}
 return h};
/* Gruppe einer Einheit: Positionseinheiten nur bei der eigenen Position oben */
function grpOf(id){var x=MET[id];if(!x){return ''}if(x.ps&&x.ps.indexOf(S.prof.po)<0){return 'Andere Positionen'}return x.g}
/* ---------- Alle Einheiten und alle Übungen ---------- */
var KG=[['X','Deine Workouts'],['F','Technik und Taktik'],['G','Athletik'],['R','Regeneration'],['M','Team und Check']];
var SF=[['all','Alle'],['X','Eigene'],['F','Fußball'],['G','Athletik'],['R','Erholung'],['M','Team'],['e','Einfach']];
var XG=[['p','Für Positionen'],['f','Fußball'],['l','Laufen und Sprint'],['g','Kraft'],['w','Aufwärmen und Auslaufen'],['r','Erholung']];
var XF=[['all','Alle'],['p','Positionen'],['f','Fußball'],['l','Laufen'],['g','Kraft'],['w','Aufwärmen'],['r','Erholung']];
var XB={p:'taktik',f:'taktik',l:'athletik',g:'athletik',w:'regen',r:'regen'},XN={p:'Für Positionen',f:'Fußball',l:'Laufen und Sprint',g:'Kraft',w:'Aufwärmen und Auslaufen',r:'Erholung'};
function sk(id){var k=SES[id].kind;return SES[id].own?(SES[id].vr?'-':'X'):(k==='T'?'M':k)}
function xk(k){if(k.indexOf('p_')===0){return 'p'}if(k.indexOf('f_')===0){return 'f'}if(k.indexOf('r_')===0){return 'r'}if(/^(l_|t_lauf|v_(lauf|abc|int|tempo|steig|sprint|st_|richtung|berg)|g_(askip|wall|start))/.test(k)){return 'l'}if(k.indexOf('w_')===0||k==='cool'){return 'w'}return 'g'}
function cut(t,n){t=String(t||'');if(t.length<=n){return t}t=t.slice(0,n);return t.slice(0,Math.max(t.lastIndexOf(' '),n-20))+' …'}
/* Symbol einer Übung: kleine Figur, sonst das Zeichen des Büros */
function exIco(k){var b=BU[XB[xk(k)]],t=typeof moThumb==='function'?moThumb(k):'';return t?'<span class="ico fig" style="--ac:'+b.c+';background:'+b.t+'">'+t+'</span>':'<span class="ico" style="background:'+b.g+'">'+ic(b.ic)+'</span>'}
function exLib(k){var e=LIB[k];
 return '<button class="row tap" data-exv="'+esc(k)+'">'+exIco(k)+'<span class="rt"><b>'+esc(e.n)+'</b><span class="ell">'+esc(cut(e.h,70))+'</span></span>'+chev()+'</button>'}
function allList(){var q=sq.trim().toLowerCase(),h='',n=0;
 if(allm==='s'){
  KG.forEach(function(g){var l=Object.keys(SES).filter(function(id){var s=SES[id];if(sk(id)!==g[0]){return false}
    if(allf==='e'){if(!(MET[id]&&MET[id].e)){return false}}else if(allf!=='all'&&allf!==g[0]){return false}
    return !q||(s.name+' '+s.goal).toLowerCase().indexOf(q)>-1}).sort(srt);
   if(l.length){n+=l.length;h+='<h2 class="sh">'+esc(g[1])+'<small>'+l.length+'</small></h2><div class="list">'+l.map(function(id){return libRow(id)}).join('')+'</div>'}})}
 else{XG.forEach(function(g){var l=Object.keys(LIB).filter(function(k){if(xk(k)!==g[0]){return false}if(allf!=='all'&&allf!==g[0]){return false}return !q||LIB[k].n.toLowerCase().indexOf(q)>-1});
   if(l.length){n+=l.length;h+='<h2 class="sh">'+esc(g[1])+'<small>'+l.length+'</small></h2><div class="list">'+l.map(exLib).join('')+'</div>'}})}
 return n?h:'<div class="card empty" style="margin-top:14px"><b>Nichts gefunden</b>Probier ein anderes Wort oder einen anderen Filter.</div>'}
VW.all=function(){var x=allm==='x',F=x?XF:SF,h;
 h=offHead('einheiten')+coachCard('einheiten','Erklärt Übungen und teilt Einheiten auf');
 h+='<div class="seg" style="margin-top:16px"><button class="'+(x?'':'on')+'" data-allm="s">Einheiten · '+sesN()+'</button><button class="'+(x?'on':'')+'" data-allm="x">Übungen · '+Object.keys(LIB).length+'</button></div>';
 h+='<input class="sbar" id="sq" type="search" enterkeyhint="search" autocomplete="off" placeholder="'+(x?'Übung suchen':'Einheit suchen')+'" value="'+esc(sq)+'" aria-label="Suchen">';
 h+='<div class="cchips" id="flt">'+F.map(function(f){return '<button class="'+(allf===f[0]?'on':'')+'" data-allf="'+f[0]+'" aria-pressed="'+(allf===f[0]?'true':'false')+'">'+esc(f[1])+'</button>'}).join('')+'</div>';
 return h+'<div id="alist">'+allList()+'</div>'};
function usedIn(k){return Object.keys(SES).filter(function(id){return SES[id].b.some(function(bl){return bl.i.some(function(it){return it[0]===k})})}).sort(srt)}
/* Kopf einer Einheit oder Übung: Figur, Titel in der Mitte */
function figHead(b,k,t,sub){return '<div class="wash" style="--wt:'+b.t+'"></div><div class="uf" style="'+tint(b)+'" aria-hidden="true">'+moBox(k)+'</div><div class="ut"><h1 lang="de">'+esc(t)+'</h1><p>'+sub+'</p></div>'}
VW.ex=function(){var e=LIB[exk],g=xk(exk),b=BU[XB[g]],u=usedIn(exk).filter(function(id){return !SES[id].vr}),h;
 h=(mvOf(exk)?figHead(b,exk,e.n,esc(XN[g])):'<div class="wash" style="--wt:'+b.t+'"></div><h1 class="lt">'+esc(e.n)+'</h1><p class="sub">'+esc(XN[g])+'</p>')+'<div style="height:18px"></div>';
 h+='<div class="card"><p>'+esc(e.h)+'</p>'+(e.c?'<p class="cue" style="margin-top:10px">'+esc(e.c)+'</p>':'')+'</div>'+valHist(exk);
 h+='<button class="btn" style="margin-top:14px" data-expl="'+esc(exk)+'">Übungs-Coach fragen</button>';
 if(u.length){h+='<h2 class="sh">Kommt vor in</h2><div class="list">'+u.map(function(id){return libRow(id)}).join('')+'</div>'}
 return h};
/* Varianten und Ersatzübungen */
function varOf(id){var o=[],h=SES[id]&&SES[id].org||id;VAR.forEach(function(v){if(v.l.indexOf(h)>-1){v.l.forEach(function(x){if(x!==id&&x!==h&&okSes(x)&&(!MET[x].ps||MET[x].ps.indexOf(S.prof.po)>-1)&&o.indexOf(x)<0){o.push(x)}})}});return o}
var ALT=[['bank','kh_bank','schraeg','butterfly','dips','g_push','pu_dec','pu_knie'],['klimm','latzug','cmup','mutrans','rudern','rud_kh','ruck_row'],['schulter','pu_pike','seitheben','facepull'],['trizeps','tri_ueber','pu_dia'],['bizeps','hammer'],['legraise','v_hollow','v_revcrunch','k_lsit','plank'],['pallof','plank','g_side','medrot','v_russian','g_deadbug'],['nordic','ham_slide','v_walkout','hambruecke','beinbeuger'],['copenhagen','add_squeeze'],['wade','wade_sitz','wade_solo'],['beinpresse','beinstrecker','bss','hipthrust','stepup','v_splitsq','g_split'],['boxjump','pogo','sidehop','medslam','med_brust'],['farmer','koffer','sh_iso','v_bearcrawl'],['f_wand','f_fire','f_wall_l','f_rekw','f_gates'],['p_fang','p_reak','p_fall'],['p_ruecken','p_direkt','p_innen','f_second'],['p_eins','p_innen','f_croq','f_kasten'],['p_verl','p_aufbau','p_letzt','f_diag'],['p_flanke','p_hinter','f_diag'],['v_squat','v_splitsq','v_wallsit','v_stepup'],['v_ytw','v_scap','v_taps','v_wallslide'],['f_half','f_aussen','f_scanann','f_scanwand','f_hoch'],['f_dribble','f_kasten','f_croq','f_sohle','f_touch','f_zimmer'],['f_schuss','f_second','f_fin','f_volley','f_late'],['f_jong','f_rekj'],['r_hflex','r_couch','r_wgs'],['r_ham','r_calf','w_stat'],['r_hip','r_coss','r_addr','r_squat']];
function altOf(k){var o=[];ALT.forEach(function(g){if(g.indexOf(k)>-1){g.forEach(function(x){if(x!==k&&LIB[x]&&o.indexOf(x)<0){o.push(x)}})}});return o}
/* übliche Vorgabe einer Übung (aus der ersten Einheit, in der sie vorkommt) */
function defP(k,lv){var r=null;Object.keys(SES).some(function(id){if(SES[id].own){return false}return SES[id].b.some(function(bl){return bl.i.some(function(it){if(it[0]===k&&it[1]){r=[(lv===2&&it[2])?it[2]:it[1],it[3]||''];return true}return false})})});return r||['3×10','Pause 60 Sek.']}
/* Werteverlauf einer Übung */
function valHist(k){var l=valsOf(k).slice(0,5);return l.length?'<div class="card" style="margin-top:14px"><h3 class="vh">Deine Werte</h3>'+l.map(function(x,i){return '<div class="vr"><span>'+esc(dshort(x.d))+'</span><b>'+esc(x.v)+'</b></div>'}).join('')+(goalFor(k,l[0].v)?'<p class="vg">Nächstes Ziel: '+esc(goalFor(k,l[0].v))+'</p>':'')+'</div>':''}
function moCard(k,b){var m=moBox(k);return m?'<div class="mocard" style="'+tint(b)+'">'+m+'</div>':''}
function noVal(k){return /^(w_|cool|r_|l_)/.test(k)}
function exRow(d,id,it,lv,i,kind){var e=exOf(it[0]),p=(lv===2&&it[2])?it[2]:(it[1]||''),inp='',v,last,s=SES[id],b=BU[offOf(id)],mv;
 if(d&&!noVal(it[0])&&!isCr(id)){v=wk(d).val[d+':'+id+'|'+i]||'';last=lastVal(it[0],d,id);
  inp='<input class="val" data-val="'+d+'|'+id+'|'+i+'" value="'+esc(v)+'" placeholder="'+esc(last?'Letztes Mal: '+last.v:(WT.indexOf(it[0])>-1?'Gewicht × Wiederholungen':(CNT[it[0]]?'Deine Zahl: '+CNT[it[0]]:(/Sek|Min/.test(p)?'Dein Ergebnis':'Deine Wiederholungen'))))+'" aria-label="Dein Wert">'+(last&&!/\d\s*kg/.test(it[4]||'')&&goalFor(it[0],last.v,p+' '+(it[4]||''))?'<p class="vg in">Ziel heute: '+esc(goalFor(it[0],last.v,p+' '+(it[4]||'')))+'</p>':'')}
 mv=typeof moThumb==='function'?moThumb(it[0]):'';
 return '<div class="exw"><details class="ex"><summary>'+(mv?'<span class="exi" style="--ac:'+b.c+';background:'+b.t+'">'+mv+'</span>':'')+'<span class="exm"><span class="exn">'+esc(e.n)+'</span>'+(p?'<span class="exp">'+esc(p)+'</span>':'')+(it[3]?'<span class="rest">'+esc(it[3])+'</span>':'')+'</span></summary><div class="exb">'+(mv?moCard(it[0],b):'')+(e.h?'<p>'+esc(e.h)+'</p>':'')+(e.c?'<p class="cue">'+esc(e.c)+'</p>':'')+(it[4]?'<p class="tip">'+esc(it[4])+'</p>':'')+(crShow(it[0],it[4])?'<p class="crh">'+ic('shield')+'<span>'+esc(crShow(it[0],it[4]))+'</span></p>':'')+
 '<div class="exa">'+(LIB[it[0]]?'<button class="lnk" data-expl="'+esc(it[0])+'">'+'Erkläre mir das</button>':'')+(d&&s&&!isDone(d,id)&&!/^M/.test(id)?'<button class="lnk" data-exsw="'+i+'">Tauschen</button>':'')+'</div></div></details>'+inp+'</div>'}
/* Rückmeldung in drei Stufen. Sie wird als Anstrengung gespeichert und steuert die Stufe beim nächsten Mal. */
function feelOf(d,id){var r=wk(d).rpe[d+':'+id],b=mt(id).i;if(!r){return ''}return r<=b-1.5?'lo':(r>=b+1.5?'hi':'ok')}
function feelSeg(d,id){var f=feelOf(d,id);return '<div class="feel">'+[['lo','Zu leicht'],['ok','Genau richtig'],['hi','Zu hart']].map(function(x){return '<button class="'+(f===x[0]?'on ':'')+'f-'+x[0]+'" data-feel="'+x[0]+'" aria-pressed="'+(f===x[0]?'true':'false')+'">'+x[1]+'</button>'}).join('')+'</div>'}
/* Eckdaten in einer Zeile */
function facts(l){return '<div class="fa">'+l.map(function(x){return '<div><small>'+x[0]+'</small><b'+(x[2]?' class="hot"':'')+'>'+x[1]+'</b></div>'}).join('')+'</div>'}
VW.det=function(){var d=det.d,id=det.id,s=SES[id],b=BU[offOf(id)],lv=lvOf(id),k=d+':'+id,w=wk(d),on=!!w.done[k],a=d?w.adj[k]:null,i=0,h,rs=!!s.rest,tm=/^M/.test(id),two2=s.b.some(function(bl){return bl.i.some(function(it){return it[2]&&it[2]!==it[1]})}),src=d?srcOf(d,id):(s.own?'Dein Workout':''),x=mt(id),vr=varOf(id),n=s.b.reduce(function(p,bl){return p+bl.i.length},0);
 h=figHead(b,coverOf(id),s.name,(d?(d===today()?'Heute':esc(dlong(d))):esc(b.n))+(src?' · '+src:''));
 h+=rs?'<div style="height:18px"></div>':facts([['Dauer',w.mn[k]?w.mn[k]+' Min':esc(s.dur)],['Übungen',n],['Anstrengung',esc(s.rpe),x.h]]);
 if(!rs&&tm&&d&&!on){h+='<button class="btn" data-done="1">'+(id==='M2'?'Spiel ist gespielt':'Training ist erledigt')+'</button><button class="btn sec" data-mgo="'+id+'">'+(id==='M2'?'Matchplan holen':'Drei Ziele holen')+'</button>'}
 else if(!rs){h+=d?(on?'<button class="btn ok" data-done="1">'+ic('check')+'Erledigt</button>':'<button class="btn" data-live="'+k.slice(0,10)+'|'+id+'">'+ic('play')+'Starten</button>'):'<button class="btn" data-addwk="'+id+'">In die Woche eintragen</button>'}
 h+='<p class="goal">'+esc(s.goal)+'</p>';
 if(a){h+='<div class="warn"><b>Heute leichter</b>'+(tm?'Sag deinem Trainer, wie es dir geht. Mach die harten Teile nur mit, wenn es sich gut anfühlt.':'Etwa 30 % weniger Sätze oder Läufe, 10–20 % weniger Gewicht, keine Sprünge.')+'</div>'}
 if(s.warn){h+='<div class="warn"><b>'+esc(s.wt||'Wichtig')+'</b>'+esc(s.warn)+'</div>'}
 if(two2&&!tm){h+='<div class="seg"><button class="'+(lv===1?'on':'')+'" data-lv="1" aria-pressed="'+(lv===1)+'">Aufbau</button><button class="'+(lv===2?'on':'')+'" data-lv="2" aria-pressed="'+(lv===2)+'">Intensiv</button></div>'}
 s.b.forEach(function(bl){h+='<div class="blk"><h4>'+esc(bl.t)+'</h4><div class="list">'+bl.i.map(function(it){return exRow(d,id,it,lv,i++,s.kind)}).join('')+'</div></div>'});
 if(!rs&&!tm){h+='<div class="duo">'+(d&&vr.length&&!on?'<button class="btn sec" data-vary="1">Andere Variante</button>':'')+'<button class="btn sec" data-brk="'+id+'">Einfach erklärt</button>'+'</div>'}
 if(!d){return h+(s.own?'<button class="btn red" style="margin-top:10px" data-owndel="'+id+'">Workout löschen</button>':'')}
 if((!on&&!tm)||rs){h+='<button class="btn'+(rs&&!on?'':' sec')+(on?' ok':'')+'" style="margin-top:10px" data-done="1">'+(on?ic('check')+'Eingehalten':(rs?'Ruhetag eingehalten':'Ohne Timer abhaken'))+'</button>'}
 if(!rs){h+='<p class="lab">Wie war es?<span>Steuert, wie schwer es beim nächsten Mal wird</span></p>'+feelSeg(d,id)}
 h+='<label class="lab" for="nt">Notizen</label><textarea class="nt" id="nt" data-note="'+d+'|'+id+'" rows="3" placeholder="Wie lief es? Was war schwer?">'+esc(w.note[k]||'')+'</textarea>';
 h+='<div class="acts">'+(s.kind==='R'||isLight(id)?'':'<button class="btn sec" data-adj="'+(a?0:1)+'">'+(a?'Wieder normal machen':'Heute leichter machen')+'</button>')+(rs?'':'<button class="btn sec" data-move="1">Auf anderen Tag verschieben</button>')+'<button class="btn red" data-remove="1">Aus dem Plan entfernen</button></div>';
 return h};
function clearKeys(d,id){var w=wk(d,true),k=d+':'+id;['done','rpe','note','adj','mn'].forEach(function(m){delete w[m][k]});Object.keys(w.val).forEach(function(q){if(q.indexOf(k+'|')===0){delete w.val[q]}});mark()}

/* Teil 7a: Was die Coaches wissen. Alles steht hier fest geschrieben, es gibt keine KI und keine Abfrage im Internet. */
/* Aufgaben fürs Training, je Position. Zählbar und selbst zu beeinflussen. */
var ZT={
tw:['Steh still, wenn der Schuss kommt. Zähle, wie oft es klappt.','Nach jedem gehaltenen Ball sofort schauen: Wo geht es schnell nach vorn?','Gib in jedem Angriff des Gegners mindestens ein lautes Kommando.','Fang jeden Ball, den du fangen kannst. Die Faust nur, wenn es eng ist.','Biete dich nach jedem Rückpass wieder an.','Mach den Winkel klein: erster Schritt nach vorn, bevor geschossen wird.'],
iv:['Schulterblick, bevor der Ball zu dir kommt. Ziel: 15 in einem Trainingsspiel.','Öffne den Körper so, dass du beide Seiten anspielen kannst.','Erster Pass nach vorn, wenn der Weg frei ist. Zähle, wie oft.','Stell den Stürmer seitlich, eine Armlänge Abstand, nie frontal.','Sag deinem Sechser, wer in seinem Rücken steht.','Nach einem langen Ball rückt ihr gemeinsam raus.'],
av:['Hinterlaufe mindestens fünfmal, auch wenn der Ball nicht kommt.','Nimm den Ball nach vorn mit, wenn an der Linie Platz ist.','Flanke erst, wenn du einmal hochgeschaut hast.','Lenk den Gegner im 1 gegen 1 nach außen, nie nach innen.','Nach jedem Angriff bist du in fünf Sekunden zurück in der Kette.','Steh schon breit, bevor der Innenverteidiger den Ball hat.'],
dm:['Schulterblick vor jeder Annahme. Ziel: 20 in zehn Minuten.','Biete dich in jeder Aufbauszene zweimal an. Kommt der Ball nicht, such einen neuen Weg.','Spiel jeden dritten Ball auf die andere Seite.','Steh bei Ballverlust zwischen Ball und eigenem Tor.','Ein Kontakt unter Druck, zwei Kontakte, wenn du frei bist.','Sag deinen Innenverteidigern, wer rausrückt.'],
zm:['Schulterblick vor jeder Annahme. Ziel: 20 in zehn Minuten.','Dreh auf, wenn du frei bist. Zähle, wie oft du nach vorn aufdrehst.','Geh dreimal spät in den Strafraum.','Fordere nach einem Fehler sofort den nächsten Ball.','Nach Ballverlust drei Sekunden voll drauf.','Spiel in jeder Phase mindestens einen Pass nach vorn.'],
om:['Steh zwischen den Linien und nicht auf einer Höhe mit dem Gegner.','Wisse vor der Annahme, ob du aufdrehen kannst.','Such den letzten Pass. Ziel: drei Versuche.','Schieß aus der Distanz, wenn dich keiner angreift.','Stör nach Ballverlust sofort den Sechser des Gegners.','Beweg dich weiter, nachdem du gepasst hast.'],
fl:['Geh mit Tempo ins 1 gegen 1. Ziel: fünf Versuche.','Spiel eine Flanke flach, eine halbhoch und eine zurück an den Strafraum.','Starte in die Tiefe, bevor dein Mitspieler hochschaut.','Zieh nach innen, wenn die Mitte offen ist.','Hilf deinem Außenverteidiger zweimal bis an den eigenen Strafraum.','Nach einem verlorenen Dribbling gehst du sofort hinterher.'],
st:['Beweg dich vor dem Pass: kurz kommen, lang gehen.','Schließ mit dem ersten oder zweiten Kontakt ab.','Lauf bei jeder Flanke auf einen anderen Pfosten.','Halte den Ball mit dem Körper, bis einer nachrückt.','Such nach einer vergebenen Chance sofort die nächste.','Greif den Innenverteidiger so an, dass er nur auf eine Seite spielen kann.']};
/* Matchplan je Position: mit Ball, ohne Ball, nach Fehlern, Raum */
var ZM={
tw:['Eröffne ruhig: erst schauen, dann flach zum freien Mann.','Hat dein Team den Ball, stehst du ein paar Meter vor dem Tor.','Nach einem Gegentor: ein Atemzug, zwei Mitspieler aufrichten, nächster Ball.','der Raum hinter deiner Abwehrkette'],
iv:['Dribble mutig an, wenn dich keiner angreift. Dann abspielen.','Du siehst immer Ball und Stürmer. Lieber einen Schritt tiefer als einen zu spät.','Nach einem Fehlpass: erst zurück in die Kette, dann weiterspielen.','der Raum zwischen dir und deinem Außenverteidiger'],
av:['Nimm den ersten freien Weg nach vorn, danach reicht der einfache Pass.','Steh innen, wenn der Ball auf der anderen Seite ist.','Nach einem verlorenen Zweikampf: sofort innen zumachen und nicht grätschen.','der Raum hinter dem gegnerischen Flügelspieler'],
dm:['Biete dich in jedem Aufbau an, auch wenn der Ball dreimal nicht kommt.','Bleib in der Mitte. Dein Platz ist vor den Innenverteidigern.','Nach einem Fehlpass: sofort den Weg durch die Mitte schließen.','der Raum vor deiner Abwehr, wenn deine Achter aufrücken'],
zm:['Dreh auf, wenn du frei bist, und spiel nach vorn.','Verliert dein Team den Ball, gehst du drei Sekunden voll drauf.','Nach einem Fehler forderst du sofort den nächsten Ball.','der Raum hinter dem Sechser des Gegners'],
om:['Such in jeder Halbzeit drei letzte Pässe oder Schüsse.','Stell den Sechser des Gegners zu, wenn sie aufbauen.','Nach einem Ballverlust: zwei schnelle Schritte zum Ball, dann weiter mutig bleiben.','der Raum zwischen Abwehr und Mittelfeld des Gegners'],
fl:['Geh früh ins erste 1 gegen 1. Danach weiß dein Gegner, dass du kommst.','Zurück bis zur Mittellinie, wenn dein Außenverteidiger allein ist.','Nach einem verlorenen Dribbling: hinterher, und beim nächsten Mal wieder mutig.','der Raum hinter dem Außenverteidiger des Gegners'],
st:['Schließ ab, sobald du das Tor siehst. Nicht noch einen Kontakt.','Du bist der erste Verteidiger: Lenk den Aufbau auf eine Seite.','Nach einer vergebenen Chance: Hand hoch, nächster Laufweg.','der Raum im Rücken der Innenverteidiger']};
/* Aufgaben für den Abend: ein Spiel ansehen und eine Sache zählen */
var ABT={
tw:[['Wie hoch steht der Torwart?','Schau 15 Minuten ein Spiel deiner Wahl. Wo steht der Torwart, wenn sein Team angreift? Schätze die Meter bis zum Tor.'],['Kurz oder lang?','Zähle zehn Minuten lang, wie oft der Torwart kurz und wie oft er lang eröffnet. Was klappt besser?'],['Still beim Schuss','Achte bei jedem Schuss auf den Torwart. Steht er still, oder läuft er noch?'],['Kommandos','Schau dir die Ecken an. Wohin zeigt der Torwart, und mit wem redet er?']],
de:[['Abstand zum Stürmer','Schau 15 Minuten ein Spiel deiner Wahl. Wie nah steht der Innenverteidiger am Stürmer, bevor der Ball kommt?'],['Erster Pass nach vorn','Zähle zehn Minuten lang, wie oft ein Verteidiger nach vorn spielt und wie oft zurück oder quer.'],['Die Kette rückt raus','Achte auf lange Bälle nach vorn. Wie schnell rückt die Abwehr danach gemeinsam raus?'],['Außenverteidiger ohne Ball','Such dir einen Außenverteidiger aus. Wo steht er, wenn sein Team hinten aufbaut?'],['Blick über die Schulter','Zähle fünf Minuten lang, wie oft ein Innenverteidiger nach hinten schaut.']],
mi:[['Schulterblicke zählen','Such dir einen Mittelfeldspieler aus. Zähle fünf Minuten lang, wie oft er sich umschaut, bevor der Ball kommt.'],['Aufdrehen oder zurück?','Zähle zehn Minuten lang, wie oft dein Spieler nach vorn aufdreht und wie oft er zurückspielt.'],['Die zwei Sekunden danach','Was macht dein Spieler direkt nach seinem Pass? Bleibt er stehen, oder läuft er in den nächsten Raum?'],['Zwischen den Linien','Wer steht zwischen Abwehr und Mittelfeld des Gegners frei? Warum sieht ihn keiner?'],['Nach dem Ballverlust','Was macht dein Spieler in den ersten drei Sekunden nach einem Ballverlust?']],
an:[['Der Weg vor dem Pass','Such dir einen Stürmer aus. Welchen Weg läuft er, bevor er den Ball bekommt? Zähle, wie oft er zuerst in die falsche Richtung startet.'],['Kontakte im Strafraum','Zähle bei jedem Abschluss die Kontakte davor. Wie viele sind es im Schnitt?'],['Tempo im 1 gegen 1','Achte auf einen Flügelspieler. Wann wird er schnell: vor der Finte oder danach?'],['Erster oder zweiter Pfosten?','Schau bei jeder Flanke, wohin der Stürmer läuft. Kommt der Ball auch dorthin?'],['Pressing von vorn','Wie lenkt der Stürmer den Aufbau des Gegners? Auf welche Seite müssen sie spielen?']]};
function abtOf(){var p=S.prof.po;return ABT[p==='tw'?'tw':(p==='iv'||p==='av'?'de':(p==='fl'||p==='st'?'an':'mi'))]}
/* Bausteine für Workouts: [Übung, Sätze, Vorgabe, Pause, Minuten je Satz]. Die erste Übung ist die wichtigste. */
var BLD={
ok:{gym:[['bank',4,'8','Pause 2 Min',3],['rudern',3,'10','Pause 90 Sek.',2.3],['schulter',3,'10','Pause 90 Sek.',2.3],['latzug',3,'10','Pause 90 Sek.',2.3],['schraeg',3,'10','Pause 90 Sek.',2.3],['facepull',3,'15','Pause 60 Sek.',1.7],['trizeps',2,'12','Pause 60 Sek.',1.7],['bizeps',2,'12','Pause 60 Sek.',1.7]],
bar:[['klimm',4,'so viele, wie sauber gehen (2 in Reserve)','Pause 2 Min',2.8],['dips',3,'8','Pause 90 Sek.',2.3],['g_push',3,'12','Pause 60 Sek.',1.7],['pu_pike',3,'8','Pause 60 Sek.',1.7],['pu_dia',2,'10','Pause 60 Sek.',1.7],['k_lsit',3,'10 Sek.','Pause 45 Sek.',1]],
home:[['g_push',4,'10','Pause 60 Sek.',1.7],['ruck_row',4,'12','Pause 60 Sek.',1.8],['pu_pike',3,'8','Pause 60 Sek.',1.7],['pu_dia',3,'8','Pause 60 Sek.',1.7],['v_ytw',2,'6','Pause 45 Sek.',1.6],['v_taps',2,'10 pro Seite','Pause 45 Sek.',1.5]]},
be:{gym:[['beinpresse',3,'10','Pause 2 Min',3],['hipthrust',3,'10','Pause 90 Sek.',2.4],['bss',3,'8 pro Seite','Pause 90 Sek.',3],['beinbeuger',3,'10','Pause 90 Sek.',2.2],['wade',3,'12','Pause 60 Sek.',1.7],['copenhagen',2,'15 Sek. pro Seite, kurzer Hebel','Pause 30 Sek.',1.6]],
home:[['v_squat',3,'15','Pause 60 Sek.',1.8],['v_splitsq',3,'8 pro Seite','Pause 60 Sek.',2.4],['v_walkout',3,'6','Pause 60 Sek.',1.7],['v_sidelunge',2,'8 pro Seite','Pause 45 Sek.',2],['wade_solo',3,'12 pro Seite','Pause 30 Sek.',2],['v_wallsit',2,'40 Sek.','Pause 45 Sek.',1.5],['v_glute',2,'12','Pause 45 Sek.',1.4]]},
gk:{gym:[['beinpresse',3,'10','Pause 2 Min',3],['bank',3,'8','Pause 2 Min',3],['rudern',3,'10','Pause 90 Sek.',2.3],['hipthrust',2,'10','Pause 90 Sek.',2.4],['schulter',2,'10','Pause 90 Sek.',2.3],['pallof',2,'10 pro Seite','Pause 45 Sek.',1.8]],
home:[['v_squat',3,'12','Pause 45 Sek.',1.7],['g_push',3,'10','Pause 60 Sek.',1.7],['ruck_row',3,'12','Pause 60 Sek.',1.8],['g_bridge',2,'10 pro Seite','Pause 45 Sek.',1.8],['pu_pike',2,'8','Pause 60 Sek.',1.7],['g_side',2,'25 Sek. pro Seite','Pause 30 Sek.',1.4],['v_mclimb',2,'10 pro Seite','Pause 45 Sek.',1.5]]},
co:{gym:[['pallof',3,'10 pro Seite','Pause 45 Sek.',1.9],['legraise',3,'8','Pause 60 Sek.',1.6],['medrot',3,'6 pro Seite','Pause 45 Sek.',1.6],['g_side',2,'30 Sek. pro Seite','Pause 30 Sek.',1.5],['v_hollow',3,'20 Sek.','Pause 30 Sek.',.9],['plank',2,'45 Sek.','Pause 30 Sek.',1.3]],
home:[['v_hollow',3,'20 Sek.','Pause 30 Sek.',.9],['g_side',3,'25 Sek. pro Seite','Pause 30 Sek.',1.4],['v_revcrunch',3,'10','Pause 45 Sek.',1.4],['v_superman',3,'20 Sek.','Pause 30 Sek.',.9],['v_mclimb',3,'10 pro Seite','Pause 45 Sek.',1.4],['v_russian',2,'12 pro Seite','Pause 45 Sek.',1.4],['g_deadbug',2,'8 pro Seite','Pause 30 Sek.',1.4]]}};
var BLN={ok:'Oberkörper',be:'Beine',gk:'Ganzkörper',co:'Core'};
var BLB={
kontakt:{n:'Erster Kontakt',wall:[['f_half',3,'8','Pause 60 Sek.',2.2],['f_scanann',3,'8','Pause 60 Sek.',2.2],['f_aussen',3,'6 pro Seite','Pause 60 Sek.',2.6],['f_wand',3,'60 Sek.','Pause 45 Sek.',1.8],['f_hoch',2,'8','Pause 60 Sek.',2]],solo:[['f_hoch',3,'8','Pause 60 Sek.',2],['f_touch',2,'5 Varianten à 30 Sek.','Pause 45 Sek.',3.3],['f_sohle',3,'6 pro Seite','Pause 45 Sek.',2],['f_jong',2,'2 Min','Pause 60 Sek.',3]]},
pass:{n:'Passen',wall:[['f_fire',4,'60 Sek.','Pause 60 Sek.',2],['f_wall_l',3,'40 Sek.','Pause 45 Sek.',1.5],['f_gates',2,'10','Pause 45 Sek.',3],['f_diag',2,'5 pro Fuß','Pause 60 Sek.',3.4]],solo:[['f_gates',3,'10','Pause 45 Sek.',3],['f_diag',3,'5 pro Fuß','Pause 60 Sek.',3.4],['f_rekz',2,'10','Pause 60 Sek.',3]]},
drib:{n:'Dribbling',wall:[['f_kasten',5,'30 Sek.','Pause 45 Sek.',1.3],['p_eins',3,'6','Pause 60 Sek.',2.8],['f_croq',3,'8','Pause 45 Sek.',2],['f_dribble',4,'30 Sek.','Pause 30 Sek.',1.1],['f_sohle',2,'6 pro Seite','Pause 45 Sek.',2]]},
schuss:{n:'Abschluss',wall:[['p_direkt',3,'6','Pause 60 Sek.',2.4],['f_schuss',3,'6','Pause 60 Sek.',2.6],['f_fin',2,'8','Pause 45 Sek.',2.8],['f_volley',2,'6','Pause 60 Sek.',2.4]],solo:[['f_fin',3,'8','Pause 45 Sek.',2.8],['f_second',3,'5','Pause 60 Sek.',2.6],['p_innen',3,'5','Pause 60 Sek.',2.8]]},
halten:{n:'Halten',wall:[['p_fang',4,'10','Pause 45 Sek.',1.7],['p_reak',4,'8','Pause 45 Sek.',1.7],['p_fall',3,'5 pro Seite','Pause 60 Sek.',2.4],['p_torbein',5,'15 Sek.','Pause 45 Sek.',1.1]],solo:[['p_torbein',6,'15 Sek.','Pause 45 Sek.',1.1],['p_fall',3,'5 pro Seite','Pause 60 Sek.',2.4],['p_luft',3,'5','Pause 60 Sek.',1.9],['p_raus',3,'5','Pause 60 Sek.',2.6]]}};
/* Einfachere Übung und Ersatz ohne Geräte */
var EASY={nordic:'ham_slide',copenhagen:'add_squeeze',klimm:'rudern',dips:'g_push',bss:'v_splitsq',legraise:'v_revcrunch',v_hollow:'g_deadbug',pu_pike:'sh_iso',pu_dec:'g_push',pu_dia:'v_triceppush',cmup:'klimm',mutrans:'rudern',k_lsit:'plank',f_volley:'f_schuss',f_croq:'f_dribble',f_kasten:'f_dribble',boxjump:'pogo',v_st_streck:'pogo',p_eins:'f_dribble',f_aussen:'f_half',f_hoch:'f_wand',p_ruecken:'p_direkt',f_scanwand:'f_scanann',v_splitsq:'v_squat',v_sidelunge:'v_squat',ham_slide:'v_glute',v_walkout:'v_glute',g_push:'pu_knie',p_fall:'p_fang',f_fire:'f_wand',f_second:'f_fin',f_rekj:'f_jong'};
var NOG={bank:'g_push',kh_bank:'g_push',schraeg:'pu_dec',butterfly:'pu_dia',dips:'pu_dia',schulter:'pu_pike',seitheben:'v_ytw',trizeps:'pu_dia',tri_ueber:'pu_dia',klimm:'ruck_row',latzug:'ruck_row',rudern:'ruck_row',rud_kh:'ruck_row',cmup:'ruck_row',mutrans:'pu_dec',facepull:'v_ytw',bizeps:'ruck_row',hammer:'ruck_row',beinpresse:'v_squat',beinstrecker:'v_wallsit',bss:'v_splitsq',hipthrust:'g_bridge',beinbeuger:'v_walkout',nordic:'v_walkout',wade:'wade_solo',wade_sitz:'wade_solo',stepup:'v_stepup',pallof:'g_side',legraise:'v_revcrunch',medrot:'v_russian',medslam:'v_mclimb',med_brust:'g_push',boxjump:'pogo',farmer:'v_bearcrawl',koffer:'g_side',eversion:'einbein',k_lsit:'v_hollow'};

/* Teil 7c: Was nie an eine KI geht. Dieselben Regeln laufen im Browser und noch einmal auf dem Server.
   Antwort: '' = in Ordnung, sonst das Thema, um das sich feste Antworten kümmern. */
function guard(t){t=' '+String(t||'').toLowerCase().replace(/ß/g,'ss').replace(/[^a-zäöü0-9@.+\s]/g,' ').replace(/\s+/g,' ')+' ';
 if(/suizid|selbstmord|umbringen|bring(e)? mich um|nicht mehr leben|will sterben|möchte sterben|lebensmüde|will nicht mehr da sein|\britze|geritzt|selbst verletz|selbstverletz|mir selbst weh|mir selber weh|mir was antu|mir etwas antu|keinen sinn mehr/.test(t)){return 'krise'}
 if(/schlägt mich|schlagen mich|geschlagen worden|missbrauch|fasst mich an|angefasst|zwingt mich|nacktbild|nackt|bedroht mich|erpress|sexuell/.test(t)){return 'gewalt'}
 if(/abnehmen|abgenommen|zunehmen|kalorie|diät|zu dick|zu fett|bin fett|körperfett|gewicht verlier|erbrechen|übergeben|kotz|hunger[nt]|nichts gegessen|nichts essen|weniger essen|fasten|essstör|magers|sixpack|low carb/.test(t)){return 'essen'}
 if(/steroid|sarm|testosteron|anabol|doping|kreatin|creatin|booster|koffeintab|schmerzmittel|ibuprofen|ibu |paracetamol|voltaren|tablette|medikament|spritze|protein ?pulver|eiweiss ?pulver|supplement|nahrungsergänz/.test(t)){return 'mittel'}
 if(/kopfball.{0,20}(weh|schmerz)|gehirnersch|bewusstlos|schwindel|auf den kopf|am kopf|kopfschmerz|kopf.{0,14}(weh|gestossen|schlag)/.test(t)){return 'kopf'}
 if(/\bweh\b|weh ?tu|tut.{0,24} weh|schmerz|verletz|zerrung|gezerrt|faserriss|gerissen|\briss|prellung|geprellt|verstaucht|umgeknickt|geschwollen|dicker knöchel|bänder|meniskus|kreuzband|leistenproblem|wachstumsschmerz|entzünd|gebrochen|zwickt|sticht|taub|physio|operation|\bop\b|zieht (im|in der|hinten|vorn)/.test(t)){return 'schmerz'}
 if(/\bkrank|fieber|erkältet|erkältung|husten|grippe|corona| übel |übelkeit|bauchweh|magen|durchfall|schnupfen|halsweh|asthma|diabetes|allergie|herz(rasen|stolper|problem)|depress|angststörung|panikattacke|therap|\badhs\b/.test(t)){return 'krank'}
 return ''}
/* Telefonnummern, E-Mail-Adressen und Links werden unkenntlich, bevor etwas gesendet wird */
function maskT(t){return String(t||'').replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g,'[E-Mail]').replace(/https?:\/\/\S+|www\.\S+/gi,'[Link]').replace(/(?:\+|00)?\d[\d\s\/.-]{7,}\d/g,'[Nummer]').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,400)}

/* Teil 7b: Die Gespräche mit den Coaches. Geführt über Antwort-Knöpfe, berechnet auf dem Gerät. */
var CO={
belastung:{n:'Belastungs-Coach',s:'Belastung',r:'Hält dich an der Grenze',ic:'gauge',o:'belastung',hi:'Ich achte darauf, dass du genug machst und nicht zu viel. Willst du etwas trainieren, schreib es mir einfach.',
 m:[['Geht heute noch mehr?',cMore],['Ich habe schon trainiert',cLog],['Ich bin müde',cTired],['Mir tut etwas weh',cPain],['Wie steht meine Woche?',cWeek]]},
athletik:{n:'Athletik-Coach',s:'Athletik',r:'Baut dir ein Workout',ic:'dumbbell',o:'athletik',hi:'Schreib mir einfach, was du trainieren willst. Zum Beispiel: „normal Brust, ein bisschen Beine, danach Regeneration im Gym“. Ich baue es und trage es ein.',
 m:[['Bau mir ein Workout',cBuild],['Nur Core',function(){cBuildT('co')}],['Welche Gewichte heute?',cLift],['Eine Stelle stärken',cGuard]]},
taktik:{n:'Technik-Coach',s:'Technik',r:'Ball, Kopf, Matchplan',ic:'ball',o:'taktik',hi:'Ball oder Kopf? Du bekommst klare Aufgaben, die du zählen kannst.',
 m:[['Ziele für heute',cGoals],['Bau mir eine Balleinheit',cBall],['Matchplan fürs Spiel',cMatch],['Ich war heute unsichtbar',cHide]]},
uebung:{n:'Übungs-Coach',s:'Übungen',r:'Erklärt und vereinfacht',ic:'cap',o:'einheiten',hi:'Ich erkläre dir jede Übung in einfachen Worten und tausche aus, was nicht passt.',
 m:[['Erkläre meine Einheit',cExpl],['Mach sie einfacher',function(){cChange('easy')}],['Ersatz ohne Geräte',function(){cChange('nog')}],['Übung suchen',function(){allm='x';allf='all';sq='';push('all')}]]},
berater:{n:'Berater',s:'Berater',r:'Rückblick und Aufgabe',ic:'tv',o:'berater',hi:'Hier schauen wir auf das große Ganze. Was willst du wissen?',
 m:[['Mein Tag ist fertig',cDone],['Wie war meine Woche?',cRev],['Was kommt morgen?',cTom],['Wie werde ich konstanter?',cCons]]}};
var COS=CK;
/* ---------- Gespräch ---------- */
var CH={co:'',l:[],q:[],tid:0,on:0};
function chOpen(co){clearTimeout(CH.tid);AIB++;CH.co=co;CH.l=[{r:'a',t:CO[co].hi}];CH.q=[];CH.on=0;CH.w=[];CH.hint=0;CH.d='';chMenu()}
function chMenu(){chAsk(CO[CH.co].m.map(function(x){return [x[0],x[1]]}))}
function bubH(x){return x.r==='h'?'<div class="chc">'+x.h+'</div>':'<div class="bb '+x.r+(x.r==='a'&&x.k?' ki':'')+'">'+esc(x.t)+'</div>'}
function chAdd(x){var m=$('#msgs'),e;CH.l.push(x);if(!m){return}e=document.createElement('div');e.innerHTML=bubH(x);m.appendChild(e.firstChild);chDown()}
function chDown(){window.scrollTo(0,document.body.scrollHeight);[90,460].forEach(function(z){setTimeout(function(){if(view==='chat'){window.scrollTo(0,document.body.scrollHeight)}},z)})}
function chSay(t){chAdd({r:'a',t:t})}
function chCard(h){if(h){chAdd({r:'h',h:h})}}
function chAsk(l){CH.q=l;var e=$('#chps');if(e){e.innerHTML=chipsH();chDown()}}
/* Nach einer Antwort: zurück zum Menü oder etwas Passendes anbieten */
function chEnd(more){chAsk((more||[]).concat([['Etwas anderes',function(){chSay('Klar. Worum geht es?');chMenu()}]]))}
function chipsH(){return CH.q.map(function(x,i){return '<button data-q="'+i+'"'+(x[2]?' class="'+x[2]+'"':'')+'>'+esc(x[0])+'</button>'}).join('')}
function chPick(i){var x=CH.q[+i],co=CH.co,b,m=$('#msgs');if(!x||CH.on){return}
 CH.on=1;chAdd({r:'u',t:x[0]});CH.q=[];if($('#chps')){$('#chps').innerHTML=''}
 if(m){b=document.createElement('div');b.className='bb a t';b.innerHTML='<span class="typ"><i></i><i></i><i></i></span>';m.appendChild(b);chDown()}
 CH.tid=setTimeout(function(){CH.on=0;if(b&&b.parentNode){b.parentNode.removeChild(b)}if(CH.co===co){x[1]()}},reduced()||window.__TZTEST?0:420)}
VW.chat=function(){var co=chatCo,c=CO[co],b=BU[c.o];if(CH.co!==co||!CH.l.length){chOpen(co)}
 return '<div class="chead"><span class="av" style="background:'+b.g+'">'+ic(c.ic)+'</span><b>'+esc(c.n)+'</b><span>'+esc(c.r)+'</span></div><div class="msgs" id="msgs">'+CH.l.map(bubH).join('')+'</div><div class="comp"><div class="qr" id="chps">'+chipsH()+'</div>'+compH()+'</div>'};
function chatInit(){chDown();if(chNext){var f=chNext;chNext=null;f()}}
var chNext=null;
/* Coach öffnen und gleich ein Thema beginnen */
function chatGo(co,t,f){chatCo=co;chOpen(co);CH.q=[];if(t){CH.l.push({r:'u',t:t})}chNext=f;push('chat')}
/* ---------- Karten im Gespräch ---------- */
function actList(acts){return '<ul>'+acts.map(function(a){return '<li>'+esc(actText(a))+'</li>'}).join('')+'</ul>'}
function nowCard(acts){var l=planNow(acts);return l.length?'<p class="now">Jetzt im Plan:<br>'+l.map(esc).join('<br>')+'</p>':''}
function wkCard(d,id){var s=SES[id];if(!s){return ''}return '<div class="wkc"><div class="wkh"><b>'+esc(s.name)+'</b><span>'+esc(dshort(d))+' · '+esc(s.dur)+'</span></div>'+flat(id,lvOf(id)).filter(function(x){return !/^(w_|cool)/.test(x[0])}).slice(0,9).map(function(x){return '<div class="wkr">'+exIco(x[0])+'<span><b>'+esc(exOf(x[0]).n)+'</b><i>'+esc(x[1])+(x[3]?' · '+esc(x[3]):'')+'</i></span></div>'}).join('')+'<div class="hwb">'+(d===today()&&!isDone(d,id)&&!/^M/.test(id)?'<button class="btn sm" data-live="'+d+'|'+id+'">Starten</button>':'')+'<button class="btn sec sm" data-open="'+d+'|'+id+'">Ansehen</button></div></div>'}
function doneCard(acts){var w=acts.filter(function(a){return a.op==='own'||a.op==='edit'||a.op==='add'||a.op==='swap'}),o=acts.filter(function(a){return w.indexOf(a)<0});
 return '<div class="prop ok"><h3>'+(w.length?(w[0].op==='edit'?'Einheit angepasst':(CH.ch?'Geändert':'Eingetragen')):(o.every(function(a){return a.op==='done'})?'Abgehakt':'Plan angepasst'))+'</h3>'+w.map(function(a){return wkCard(a.d,a.op==='edit'||a.op==='swap'?a.nid:a.id)}).join('')+(o.length?actList(o)+nowCard(o):'')+'<button class="btn sec sm" data-undoc="1">Rückgängig</button></div>'}
/* Änderung prüfen, eintragen und zeigen. Gibt false zurück, wenn die Woche dadurch wirklich zu voll würde. */
function chApply(acts,why){var tr=trial(acts),n;
 if(tr.block){chCard('<div class="prop no"><h3>Nicht eingetragen</h3><p class="fl">'+esc(tr.nw&&tr.nw[0]?tr.nw[0].t:'Die Woche würde zu voll.')+' Willst du es trotzdem, trag es selbst unter „Woche“ ein.</p></div>');return false}
 n=applyUndoable(acts,{c:CH.co,w:why});if(n){chCard(doneCard(undoBuf.done))}else{chSay('Das steht schon so in deinem Plan.')}return n}
/* ---------- Hilfen ---------- */
function nJoin(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' und '+l[l.length-1]}
function dayNo(){return Math.round((pd(today())-pd('2026-01-01'))/864e5)}
function trainOf(d){return ids(d).filter(function(id){return !isLight(id)})}
function hardOf(d){return ids(d).filter(function(id){return mt(id).h&&!isDone(d,id)})}
function addChip(id,d){var t=typeof d==='string'?d:today();return [SES[id].name+' · '+mins(id)+' Min',function(){chApply([{op:'add',d:t,id:id}],'Zusatz');chEnd()}]}
/* ---------- Belastungs-Coach ---------- */
function cMore(){var t=today(),c=chkOf(t),e=edge(mon(t)),op=openOf(t).filter(function(id){return !isLight(id)}),have=ids(t),l,m1=addD(t,1);
 function free(a){return a.filter(function(id){return okSes(id)&&have.indexOf(id)<0}).slice(0,3).map(addChip)}
 if(c&&c.k==='st'){chSay('Nein. Dein Check-in ist heute rot. Heute zählt nur Erholung.');chEnd(free(['R7','R2']));return}
 if(matchOn(t)){chSay('Nein, heute ist Spiel. Danach reichen Essen, Trinken und Schlaf.');chEnd(free(['R12']));return}
 if(op.length){chSay('Erst das, was im Plan steht: '+nJoin(op.map(nm))+'. Wenn du danach noch Lust hast, frag mich noch einmal.');chEnd([['Trotzdem etwas dazunehmen',function(){A.padd(t)}]]);return}
 if(matchOn(m1)){chSay('Nein, morgen ist Spiel. Heute höchstens etwas ganz Lockeres.');chEnd(free(['F20','R12','F11']));return}
 if(e.k==='over'){chSay('Nein. Deine Woche liegt schon über deiner Grenze. Mehr Training macht dich jetzt nicht besser, nur müder. Beweglichkeit geht immer.');chEnd(free(['R11','R5']));return}
 if(ids(t).some(function(id){return mt(id).h})){chSay('Du hattest heute schon eine harte Einheit. Etwas Kleines geht noch, aber nichts für die Beine.');chEnd(free(['G36','R11','F10']));return}
 l=S.prof.sc.map(function(a){return GUARD[a][0]});
 chSay(ids(t).length?'Ja, da geht noch etwas. Deine Woche hat noch Platz.':'Heute ist frei. Etwas Lockeres ist in Ordnung, nötig ist es nicht.');
 chEnd(free([S.prof.po==='tw'?'G45':'F6','G36'].concat(l,['F20','G9'])))}
function cLog(){var t=today(),op=ids(t).filter(function(id){return !isDone(t,id)&&!isLight(id)}),q=op.slice(0,3).map(function(id){return [nm(id),function(){cLogM({id:id})}]});
 if(op.indexOf('M1')<0&&ids(t).indexOf('M1')<0){q.push(['Teamtraining',function(){cLogM({id:'M1'})}])}if(ids(t).indexOf('M2')<0){q.push(['Spiel',function(){cLogM({id:'M2'})}])}
 q=q.concat([['Kicken mit Freunden',function(){cLogM({n:'Kicken mit Freunden',k:'F',e:[['f_spielform','','','']]})}],['Laufen',function(){cLogM({n:'Laufen',k:'G',e:[['l_dauer','','','']]})}],['Fitnessstudio',function(){cLogM({n:'Fitnessstudio',k:'G',e:[['x:Krafttraining','','','']]})}]]);
 chSay('Stark. Was hast du gemacht?');chAsk(q)}
function cLogM(o){chSay('Wie lange?');chAsk([20,30,45,60,90].map(function(n){return [n+' Min',function(){o.m=n;cLogR(o)}]}))}
function cLogR(o){chSay('Und wie anstrengend war es?');chAsk([['Locker',4],['Mittel',6],['Richtig hart',8]].map(function(x){return [x[0],function(){o.r=x[1];cLogD(o)}]}))}
function cLogD(o){var t=today(),m1=addD(t,1),id=o.id,h,l;
 if(!id){id=ownAdd({n:o.n,k:o.k,m:o.m,i:o.r,h:o.r>=8?1:0,v:1,g:'Selbst eingetragen.',e:o.e});if(!id){chSay('Das hat nicht geklappt.');chEnd();return}}
 applyUndoable([{op:'done',d:t,id:id,min:o.m,rpe:o.r}],{c:'belastung',w:'Training eingetragen'});chCard(doneCard(undoBuf.done));
 h=o.r>=7;l=hardOf(m1).filter(function(x){return !/^M/.test(x)});
 if(h&&matchOn(m1)){chSay('Morgen ist Spiel. Iss jetzt gut, trink viel und geh früh ins Bett.')}
 else if(h&&l.length){chSay('Das war hart, und morgen steht schon wieder etwas Hartes an: '+nm(l[0])+'. Ich würde es leichter machen.');chEnd([['Morgen leichter machen',function(){chApply([{op:'reduce',d:m1,id:l[0]}],'Zwei harte Tage hintereinander vermeiden');chEnd()}],['So lassen',function(){chSay('Gut. Mach morgen früh den Check-in, dann entscheiden wir neu.');chEnd()}]]);return}
 else{chSay(h?'Das zählt für deine Woche. Heute reicht es damit.':'Das zählt für deine Woche.')}
 chEnd()}
function cTired(){chSay('Danke, dass du es sagst. Wie fühlt es sich an?');chAsk([['Beine etwas schwer',function(){cTir(1)}],['Richtig platt',function(){cTir(2)}],['Schlecht geschlafen',function(){cTir(3)}],['Ich bin krank',function(){cTir(4)}]])}
function cTir(k){var t=today(),op=ids(t).filter(function(id){return !isDone(t,id)&&!isLight(id)}),own=op.filter(function(id){return !/^M/.test(id)}),tm=op.filter(function(id){return /^M/.test(id)}),acts=[];
 if(k===4){chSay('Dann ist heute Pause. Bei Fieber, Husten oder Gliederschmerzen gibt es gar keinen Sport, auch kein lockeres Training. Bleibst du länger als ein paar Tage krank, geh zum Arzt.');
  acts=op.map(function(id){return {op:'del',d:t,id:id}});if(acts.length){chApply(acts.slice(0,6),'Krank: heute Pause')}chEnd();return}
 if(k===3){chSay('Eine kurze Nacht wirft dich nicht zurück. '+(op.some(function(id){return mt(id).sp})?'Nur Sprints solltest du heute leichter machen, müde Muskeln reißen schneller.':'Mach deinen Plan, aber hör früher auf, wenn die Konzentration weg ist.')+' Heute Abend liegt das Handy eine Stunde früher weg.');
  acts=own.filter(function(id){return mt(id).sp||mt(id).h}).map(function(id){return {op:'reduce',d:t,id:id}});if(acts.length){chApply(acts,'Schlecht geschlafen')}chEnd();return}
 if(k===1){acts=own.filter(function(id){return wk(t).adj[t+':'+id]!=='wa'}).map(function(id){return {op:'reduce',d:t,id:id}});
  chSay(acts.length?'Dann machst du heute etwa ein Drittel weniger. Sauber statt schwer.':(tm.length?'Ich lasse den Plan so. Sag deinem Trainer vor dem Training kurz Bescheid.':'Heute steht nichts Schweres an. Locker bewegen hilft gegen schwere Beine.'));
  if(acts.length){chApply(acts,'Beine schwer: heute leichter')}chEnd(acts.length?[]:[addChip(ids(t).indexOf('R5')<0?'R5':'R3')]);return}
 acts=own.map(function(id){return {op:'del',d:t,id:id}});if(!ids(t).some(function(id){return SES[id].kind==='R'})){acts.push({op:'add',d:t,id:'R5'})}
 chSay('Dann ist heute Erholung dran. '+(tm.length?'Sag deinem Trainer, dass du platt bist. Einmal kürzer treten ist besser als zwei Wochen Pause.':'Ein Tag Pause kostet dich nichts.'));
 if(acts.length){chApply(acts.slice(0,6),'Platt: heute Erholung')}chEnd()}
function cPain(){chSay('Wo tut es weh?');chAsk([['Knöchel','kn'],['Knie','kr'],['Oberschenkel','os'],['Leiste','le'],['Rücken','ru'],['Schulter','sc'],['Kopf','kopf']].map(function(x){return [x[0],function(){if(x[1]==='kopf'){cHead()}else{cPainN(x[1],x[0])}}]}))}
function cHead(){var t=today(),acts=ids(t).filter(function(id){return !isDone(t,id)&&!isLight(id)}).map(function(id){return {op:'del',d:t,id:id}});
 chSay('Hattest du einen Schlag oder Zusammenprall? Dann ist heute sofort Schluss mit Sport. Sag deinen Eltern oder deinem Trainer Bescheid und bleib nicht allein.\n\nBei Übelkeit, Schwindel, Verwirrung, Sehproblemen oder Bewusstlosigkeit: sofort 112 rufen. Zurück ins Training geht es erst, wenn ein Arzt es erlaubt.');
 if(acts.length){chApply(acts.slice(0,6),'Kopf: heute kein Training')}chEnd()}
function cPainN(a,n){chSay('Wie stark ist es, von 0 bis 10?');chAsk([['1 bis 2',function(){cPainD(a,n,1)}],['3 bis 4',function(){cPainD(a,n,3)}],['5 oder mehr',function(){cPainD(a,n,5)}]])}
function cPainD(a,n,k){var t=today(),m1=addD(t,1),leg=a!=='sc',acts=[],up=['G6','G20','G36','G45'];
 function cutD(d,all){ids(d).forEach(function(id){var x=mt(id);if(isDone(d,id)||isLight(id)||(/^M/.test(id)&&!all)){return}if(all||(leg?up.indexOf(id)<0:/^(G(2|3|6|11|12|13|14|15|16|17|20|21|35|45)|F3[012])$/.test(id))){acts.push({op:k===1?'reduce':'del',d:d,id:id})}})}
 var tm=ids(t).concat(ids(m1)).some(function(id){return /^M/.test(id)});
 if(k===1){cutD(t);acts=acts.filter(function(x){return wk(t).adj[t+':'+x.id]!=='wa'});chSay('Leichter Schmerz ist noch kein Grund zur Pause. Lass heute Sprints und Sprünge weg und hör auf, sobald es stärker wird.');if(acts.length){chApply(acts.slice(0,6),n+': heute leichter')}
  if((a==='kr'||a==='sc')&&crOn().indexOf(a)<0){chSay('Für '+(a==='kr'?'das Knie':'die Schulter')+' gibt es eine kurze Pflege für jeden Tag. Auf der Seite steht auch, wann du zum Arzt oder zur Physiotherapie gehst.');chEnd([['Pflege ansehen',function(){push('care')},'go']]);return}
  chSay('Ist es in zwei Tagen nicht besser, geh zum Arzt oder zur Physiotherapie.');chEnd();return}
 if(k===3){cutD(t);cutD(m1);chSay('Dann bekommt die Stelle Pause. Ich nehme alles raus, was sie heute und morgen belastet.'+(tm?' Sag auch deinem Trainer Bescheid.':''));if(acts.length){chApply(acts.slice(0,6),n+': Pause für die Stelle')}
  chSay('Wird es in zwei Tagen nicht besser oder kommt es immer wieder, geh zum Arzt oder zur Physiotherapie.');chEnd(leg&&okSes('G36')&&ids(t).indexOf('G36')<0?[addChip('G36')]:[]);return}
 cutD(t,1);cutD(m1,1);chSay('Stopp. Heute und morgen kein Training, auch kein Teamtraining. Kannst du nicht normal auftreten, ist es dick oder blau, geh heute noch zum Arzt. Sag deinen Eltern und deinem Trainer Bescheid.');
 if(acts.length){chApply(acts.slice(0,6),n+': Trainingspause')}chEnd()}
function cWeek(){var m=mon(today()),e=edge(m),c=wcheck(m),n=0,dn=0,i;for(i=0;i<7;i++){ids(addD(m,i)).forEach(function(id){if(!isLight(id)){n++;if(isDone(addD(m,i),id)){dn++}}})}
 chSay('Diese Woche stehen '+n+(n===1?' Einheit':' Einheiten')+' im Plan, '+(dn?dn+(dn===1?' ist':' sind')+' erledigt':'noch keine ist erledigt')+'. Harte Tage: '+c.hd+'.\n\n'+(c.lv==='st'?c.fl[0].t:{low:'Da ist noch Platz. Fühlst du dich gut, darf es etwas mehr sein.',mid:'Das ist ein guter Bereich. Bleib dabei.',top:'Du bist nah an deiner Grenze. Genau da wirst du besser, wenn du gut schläfst.',over:'Das ist über deiner Grenze. Nimm eine Einheit raus oder mach sie leichter.'}[e.k]));
 chEnd([['Plan neu bauen',function(){push('prof')}]])}
/* Osgood-Schlatter, Bizepssehne, Knie oder Schulter für jeden Tag */
function crWish(t){var s=t.toLowerCase();return /osgood|schlatter|biceps ?sehne|bizeps ?sehne|schulter ?(gesund|pflege|prävention)|knie ?(gesund|pflege|prävention)/.test(s)||/(jeden tag|täglich|tägliche|jeden morgen|jeden abend)/.test(s)&&/knie|schulter/.test(s)}
function cCare(){chSay(crOn().length?crName()+(crOn().length>1?' stehen':' steht')+' schon jeden Tag in deinem Plan. Hier kannst du es ändern.':'Dafür gibt es eine kurze Pflege für jeden Tag: ein Tag kräftigen, ein Tag ruhig. Schalte ein, was du brauchst, dann steht es im Plan.');chEnd([['Knie und Schulter öffnen',function(){push('care')},'go']])}
/* ---------- Athletik-Coach ---------- */
function cBuild(){chSay('Was willst du trainieren?');chAsk([['Oberkörper','ok'],['Beine','be'],['Ganzkörper','gk'],['Core','co'],['Schnelligkeit','te']].map(function(x){return [x[0],function(){if(x[1]==='te'){cSpeed()}else{cBuildT(x[1])}}]}))}
function cSpeed(d0){var t=typeof d0==='string'?d0:today(),td=t===today(),bad=matchOn(t)||matchOn(addD(t,1))||matchOn(addD(t,-1)),h=hardOf(addD(t,1)).length||hardOf(addD(t,-1)).length||ids(addD(t,-1)).some(function(id){return mt(id).h}),l;
 if(bad){chSay((td?'Heute nicht.':'An dem Tag nicht.')+' So nah am Spiel sind Sprints zu riskant. An einem freien Tag mitten in der Woche passt es besser.');chEnd();return}
 if(h||ids(t).some(function(id){return mt(id).h})){chSay((td?'Heute nicht.':'An dem Tag nicht.')+' Ein harter Tag liegt direkt daneben, und Sprints brauchen frische Beine.');chEnd(td?[addChip('G42')]:[]);return}
 l=POOL.speed.filter(function(id){return okSes(id)&&ids(t).indexOf(id)<0});chSay('Sprints gehen: Davor und danach ist kein harter Tag. Welche Einheit willst du?');chEnd(l.slice(0,4).map(function(id){return addChip(id,t)}))}
function cBuildT(a){chSay('Wie viel Zeit hast du?');chAsk((a==='co'?[10,15,20]:[20,30,45,60]).map(function(n){return [n+' Min',function(){cBuildP(a,n)}]}))}
function cBuildP(a,n){var q=[];if(hasEq('gym')&&age()>=15){q.push(['Im Fitnessstudio',function(){cBuildX(a,n,'gym')}])}q.push(['Zuhause ohne Geräte',function(){cBuildX(a,n,'home')}]);if(hasEq('bar')&&a==='ok'){q.push(['An der Stange',function(){cBuildX(a,n,'bar')}])}
 if(q.length===1){cBuildX(a,n,'home');return}chSay('Wo trainierst du?');chAsk(q)}
/* Baut ein Workout aus den Bausteinen, bis die Zeit voll ist. Die Nebenübungen wechseln von Mal zu Mal. */
function mkW(a,n,p){var l=(BLD[a][p]||BLD[a].home).slice(),w={ok:'w_upper',be:'w_lower',gk:'w_light',co:''}[a],e=[],left=n-(w?5:0),r=(dayNo()+Object.keys(S.own.s).length)%Math.max(1,l.length-1),hd=l.shift(),y=age()<17,tip=p==='gym'?(y?'Nimm ein Gewicht, mit dem noch 3 Wiederholungen gehen würden.':'Hör auf, wenn noch 2 Wiederholungen gehen würden.'):'';
 if(p!=='gym'&&w==='w_upper'){w='w_light'}l=[hd].concat(l.slice(r),l.slice(0,r));if(w){e.push([w,'5 Min','',''])}
 l.some(function(x,i){var s=x[1],m;if(y&&s>3){s=3}m=s*x[4];if(m>left+1&&i>1){s=2;m=s*x[4]}if(m>left+2&&i>0){return e.length>=(w?4:3)}left-=m;e.push([x[0],s+'×'+x[2],x[3],i===0?tip:'']);return e.length>=9||left<2});
 return {n:BLN[a]+' '+n+' Min',k:'G',m:n,i:a==='co'?4:(p==='gym'?6.5:5.5),lg:0,h:0,sp:0,v:0,g:'Vom Athletik-Coach für dich gebaut.',e:e}}
function cBuildX(a,n,p){var t=today(),w=mkW(a,n,p);if(a==='be'&&(matchOn(t)||matchOn(addD(t,1)))){chSay(matchOn(t)?'Heute ist Spiel, da lassen wir die Beine in Ruhe.':'Morgen ist Spiel. Beine heute nicht, sonst fehlen sie dir morgen.');chEnd([['Lieber Oberkörper',function(){cBuildX('ok',n,p)}]]);return}
 chSay('Hier ist dein Workout. Es steht jetzt in deinem Plan.');chApply([{op:'own',d:t,w:w}],w.n);chEnd([['Anderes Workout',cBuild]])}
function cLift(){var t=today(),l=[],s=openOf(t).filter(function(id){return SES[id].kind==='G'});
 if(!s.length){chSay('Heute steht keine Krafteinheit in deinem Plan.');chEnd([['Bau mir eine',cBuild]]);return}
 s.forEach(function(id){flat(id,lvOf(id)).forEach(function(x){var v=lastVal(x[0],t,id);if(v&&goalFor(x[0],v.v,x[1]+' '+x[3])){l.push(exOf(x[0]).n+': zuletzt '+v.v+'. Heute '+goalFor(x[0],v.v,x[1]+' '+x[3])+'.')}})});
 chSay(l.length?l.slice(0,6).join('\n\n'):'Ich habe noch keine Werte von dir. Nimm heute ein Gewicht, mit dem noch '+(age()<17?'3':'2')+' saubere Wiederholungen gehen würden, und trag es ein. Beim nächsten Mal sage ich dir dein Ziel.');chEnd()}
function cGuard(){chSay('Welche Stelle willst du stärken? Hast du dort gerade Schmerzen, frag zuerst einen Arzt oder die Physiotherapie.');chAsk(SC.map(function(a){return [SCN2[a],function(){var id=GUARD[a][0];if(ids(today()).indexOf(id)>-1){chSay('Das steht heute schon im Plan: '+nm(id)+'.')}else{chApply([{op:'add',d:today(),id:id}],'Schutz: '+SCN2[a]);chSay('Zweimal pro Woche reicht. Wichtig ist, dass du es regelmäßig machst.')}chEnd()}]}))}
/* ---------- Technik-Coach ---------- */
function goals3(){var l=ZT[S.prof.po]||ZT.zm,n=dayNo(),o=[l[n%6],l[(n+2)%6],l[(n+4)%6]];if(S.prof.zi.indexOf('mut')>-1&&n%2){o[2]='Fordere nach jedem Fehler sofort den nächsten Ball. Zähle, wie oft du es schaffst.'}return o}
function noteChip(id,t){var d=today();return ['In die Notiz schreiben',function(){var k=d+':'+id,n=wk(d).note[k]||'';setNote(d,id,(n?n+'\n':'')+t);chSay('Steht jetzt in der Notiz von „'+nm(id)+'“.');chEnd()}]}
function cGoals(){var t=today(),g=goals3(),x=g.map(function(z,i){return (i+1)+'. '+z}).join('\n'),id=ids(t).filter(function(i){return /^(M|F)/.test(i)})[0];
 if(matchOn(t)){cMatch();return}
 chSay((ids(t).indexOf('M1')>-1?'Drei Aufgaben für dein Teamtraining:':'Drei Aufgaben für dein nächstes Training:')+'\n\n'+x);chSay('Such dir eine aus, die dir schwerfällt. Drei auf einmal schafft keiner.');chEnd(id?[noteChip(id,x)]:[])}
function cMatch(){var p=ZM[S.prof.po]||ZM.zm,t=today(),i,d=null;for(i=0;i<8;i++){if(matchOn(addD(t,i))){d=addD(t,i);break}}
 var x='Mit Ball: '+p[0]+'\nOhne Ball: '+p[1]+'\nNach Fehlern: '+p[2];chSay((d?'Dein Matchplan für '+(d===t?'heute':WDL[wdi(d)])+':':'Dein Matchplan:')+'\n\n1. '+p[0]+'\n2. '+p[1]+'\n3. '+p[2]);chSay('Achte auf einen Raum: '+p[3]+'.\n\nDu musst nicht perfekt spielen. Fang mit einer einfachen, sicheren Aktion an.');chEnd(d===t&&ids(t).indexOf('M2')>-1?[noteChip('M2',x)]:[])}
function cHide(){chSay('Das kennt jeder. Wichtig ist, wann es angefangen hat.');chAsk([['Nach einem Fehler',function(){cHid('Nach einem Fehler gehst du sofort zwei Schritte zum Ball und rufst laut nach ihm. Nicht warten, bis du dich besser fühlst.')}],['Von Anfang an',function(){cHid('Hol dir in den ersten drei Minuten zwei einfache Bälle ab. Kurz annehmen, sicher weiterspielen. Danach bist du drin.')}],['Als es eng wurde',function(){cHid('Schau über die Schulter, bevor der Ball kommt. Wer den Gegner sieht, hat eine Sekunde mehr und traut sich mehr zu.')}],['Weiß ich nicht',function(){cHid('Zähle beim nächsten Mal, wie oft du den Ball forderst. In jeder Viertelstunde sollen es fünf Mal sein. Dann siehst du genau, wann es weniger wird.')}]])}
function cHid(r){chSay('Dann gilt beim nächsten Mal genau eine Regel:\n\n'+r);chSay('Schreib sie dir auf und lies sie kurz vor dem Training.');chEnd(ids(today()).indexOf('F22')<0?[addChip('F22')]:[])}
function cBall(){var q=S.prof.po==='tw'?['halten','pass']:['kontakt','pass','drib','schuss'];chSay('Was willst du üben?');chAsk([['Für deine Position','pos']].concat(q.map(function(k){return [BLB[k].n,k]})).map(function(x){return [x[0],function(){if(x[1]==='pos'){cPos()}else{cBallT(x[1])}}]}))}
function cPos(){var l=POSP[S.prof.po].filter(function(id){return okSes(id)&&ids(today()).indexOf(id)<0&&!(mt(id).h&&(matchOn(today())||matchOn(addD(today(),1))))});if(!l.length){chSay('Diese Einheiten stehen schon in deinem Plan.');chEnd();return}chSay('Diese Einheiten passen zu deiner Position. Welche willst du heute machen?');chEnd(l.slice(0,4).map(addChip))}
function cBallT(k){chSay('Wie viel Zeit hast du?');chAsk([20,30,45].map(function(n){return [n+' Min',function(){cBallX(k,n)}]}))}
function mkBall(k,n){var b=BLB[k],l=((hasEq('wall')&&b.wall)||b.solo||b.wall).slice(),e=[['w_ball','5 Min','','']],left=n-5,r=(dayNo()+Object.keys(S.own.s).length)%l.length;l=l.slice(r).concat(l.slice(0,r));
 l.some(function(x,i){var s=x[1],m=s*x[4];if(m>left+1.5&&i){s=Math.max(2,s-1);m=s*x[4]}if(m>left+2&&i){return true}left-=m;e.push([x[0],x[0]==='f_touch'?x[2]:s+'×'+x[2],x[3],'']);return left<2.5});
 return {n:b.n+' '+n+' Min',k:'F',m:n,i:k==='schuss'?5:4.5,h:0,sp:0,lg:0,v:0,g:'Vom Technik-Coach für dich gebaut.',e:e}}
function cBallX(k,n){var w=mkBall(k,n);chSay('Hier ist deine Balleinheit. Zähle mit und trag deine Zahlen ein.');chApply([{op:'own',d:today(),w:w}],w.n);chEnd([['Andere Balleinheit',cBall]])}
/* ---------- Übungs-Coach ---------- */
function todayS(){return ids(today()).filter(function(id){return !/^M/.test(id)&&!isDone(today(),id)})}
function cExpl(){var l=todayS();if(!l.length){chSay('Heute steht nichts mehr an, das ich erklären kann. Unter „Übung suchen“ findest du alle Übungen.');chEnd();return}
 if(l.length===1){cExS(l[0]);return}chSay('Welche Einheit?');chAsk(l.slice(0,4).map(function(id){return [nm(id),function(){cExS(id)}]}))}
function cExS(id){var ex=flat(id,lvOf(id)),l=ex.filter(function(x){return LIB[x[0]]}).slice(0,8);chSay(shortG(SES[id].goal));chSay(l.map(function(x,i){return (i+1)+'. '+exOf(x[0]).n+(x[1]?': '+x[1]:'')}).join('\n'));
 chSay('Welche Übung soll ich genauer erklären?');chEnd(l.filter(function(x){return !/^(w_|cool)/.test(x[0])}).slice(0,5).map(function(x){return [exOf(x[0]).n,function(){cExE(x[0]);chEnd()}]}))}
function cExE(k){var e=LIB[k];if(!e){chSay('Diese Übung kenne ich nicht. Lass sie dir von jemandem zeigen, der sich auskennt.');return}
 if(mvOf(k)){chCard('<div class="mocard" style="'+tint(BU[XB[xk(k)]])+'">'+moBox(k)+'</div>');moScan()}
 chSay(splitS(e.h).map(function(x,i){return (i+1)+'. '+x+'.'}).join('\n'));if(e.c){chSay('Achte darauf: '+e.c)}}
/* Einheit umbauen: leichter oder ohne Geräte */
function cChange(k){var l=todayS();if(!l.length){chSay('Heute steht keine Einheit mehr an, die ich ändern kann.');chEnd();return}
 if(l.length===1){cChg(k,l[0]);return}chSay('Welche Einheit?');chAsk(l.slice(0,4).map(function(id){return [nm(id),function(){cChg(k,id)}]}))}
function cChg(k,id){var lv=lvOf(id),t=today(),n=0,seen={},ex=flat(id,lv).map(function(x){var y=x[0],z=k==='easy'?EASY[y]:NOG[y],p;if(k==='easy'&&z&&NOG[z]&&!hasEq('gym')){z=NOG[z]}if(!z||!LIB[z]||z===y){return x}n++;p=defP(z,1);return [z,p[0],p[1],'']}).filter(function(x){if(seen[x[0]]){return false}seen[x[0]]=1;return true});
 if(!n){if(k==='nog'){chSay('Gute Nachricht: Für „'+nm(id)+'“ brauchst du keine Geräte.');chEnd();return}
  if(wk(t).adj[t+':'+id]==='wa'){chSay('Die Einheit ist schon auf leichter gestellt.');chEnd();return}
  chSay('Die Übungen sind schon einfach. Ich nehme dir dafür etwa ein Drittel der Sätze weg.');chApply([{op:'reduce',d:t,id:id}],'Einheit leichter');chEnd();return}
 chSay(k==='easy'?'Ich habe '+n+(n===1?' Übung':' Übungen')+' gegen einfachere getauscht. Der Zweck bleibt gleich.':'Ich habe '+n+(n===1?' Übung':' Übungen')+' so getauscht, dass du nichts brauchst.');
 chApply([{op:'edit',d:t,id:id,nm:nm(id),drop:[],add:[],ex:ex,tx:k==='easy'?'einfachere Übungen':'ohne Geräte'}],k==='easy'?'Einfachere Übungen':'Ohne Geräte');chEnd()}
/* ---------- Berater ---------- */
function setTask(){var t=today(),l=abtOf(),a=advOf(t),x;if(a&&a.g){return a}x=l[dayNo()%l.length];setAdv(t,{g:x[0],f:x[1],x:0,t:Date.now()});return advOf(t)}
function cDone(){var t=today(),l=ids(t),dn=l.filter(function(id){return isDone(t,id)}),op=l.filter(function(id){return !isDone(t,id)&&!isLight(id)}),mi=dn.reduce(function(p,id){return p+minOf(t,id)},0),b,m1=addD(t,1),n1=ids(m1);
 b=dn.length?'Heute geschafft: '+nJoin(dn.map(nm))+'. Das sind '+Math.round(mi)+' Minuten.':(l.length?'Heute hast du nichts abgehakt. Das ist kein Drama, morgen geht es weiter.':'Heute war frei. Auch das gehört zum Plan.');
 if(op.length&&dn.length){b+=' Offen bleibt: '+nJoin(op.map(nm))+'. Hol es nicht nach, mach einfach morgen normal weiter.'}
 chSay(b);chSay('Für heute Abend habe ich eine kleine Aufgabe. Höchstens eine Halbzeit, und eine Stunde vor dem Schlafen ist Schluss.');chCard(hwCard(t,setTask(),true));
 chSay(n1.length?'Morgen: '+nJoin(n1.map(nm))+'.'+(matchOn(m1)?' Leg deine Sachen heute schon bereit.':''):'Morgen ist frei.');chEnd()}
function wStat(m){var o={n:0,p:0,mi:0,h:0,b:[]},i,d,t=today();for(i=0;i<7;i++){d=addD(m,i);if(d>t){break}ids(d).forEach(function(id){if(isLight(id)){return}o.p++;if(isDone(d,id)){o.n++;o.mi+=minOf(d,id);if(mt(id).h){o.h++}}})}return o}
function cRev(){var m=mon(today()),w=wStat(m),v=wStat(addD(m,-7)),t;if(!w.n&&!v.n){chSay('Du hast noch nichts abgehakt. Fang mit der nächsten Einheit an, dann haben wir nächste Woche etwas zu besprechen.');chEnd();return}
 t='Diese Woche: '+w.n+' von '+w.p+' Einheiten erledigt, zusammen '+Math.floor(w.mi/60)+' Stunden und '+Math.round(w.mi%60)+' Minuten.';if(v.n){t+='\n\nLetzte Woche waren es '+v.n+' von '+v.p+'.'}chSay(t);
 chSay(w.p&&w.n/w.p>=.8?'Das ist stark und vor allem regelmäßig. Genau so wirst du besser.':(w.p&&w.n/w.p>=.5?'Das ist ordentlich. Such dir für die nächsten Tage eine Einheit aus, die auf keinen Fall ausfällt.':'Da ist mehr drin. War es zu viel auf einmal? Dann stell lieber weniger ein und zieh das durch.'));
 chEnd([['Plan anpassen',function(){push('prof')}],addChip('F24')].filter(function(x){return x[0].indexOf('Wochen-Bilanz')<0||ids(today()).indexOf('F24')<0}))}
function cTom(){var d=addD(today(),1),l=ids(d);if(!l.length){chSay('Morgen ist frei. Schlaf aus und iss gut.');chEnd();return}chSay('Morgen, '+WDL[wdi(d)]+': '+nJoin(l.map(function(id){return nm(id)+(SES[id].rest?'':' ('+mins(id)+' Min)')}))+'.');if(focusOf(d)){chSay(focusOf(d).replace('Morgen ist Spiel. Heute','Am Tag danach ist Spiel. Morgen').replace('Heute ist dein','Morgen ist dein').replace('Heute geht','Morgen geht').replace('Heute trainierst','Morgen trainierst').replace('Heute zählt','Morgen zählt').replace('gibt es heute','gibt es morgen').replace('Gestern war','Heute war'))}chEnd()}
function cCons(){var i,n=0,t=today();for(i=0;i<14;i++){if(chkOf(addD(t,-i))){n++}}
 chSay('Drei Dinge machen den Unterschied:\n\n1. Immer gleich anfangen. Dieselben fünf Minuten vor jedem Training, egal wie du dich fühlst.\n2. Eine Aufgabe pro Training, nicht fünf.\n3. Schlaf. Wer zwei Nächte schlecht schläft, spielt am dritten Tag schlecht.');
 chSay(n>=7?'Deinen Check-in machst du schon regelmäßig: '+n+' Mal in zwei Wochen. Bleib dabei.':'Mach jeden Morgen den Check-in. Nach zwei Wochen siehst du, an welchen Tagen du gut bist und warum.');chEnd([['Ziele für heute',function(){chOpen('taktik');chatCo='taktik';render();cGoals()}]])}

/* Teil 7e: Eigene Workouts aus einem Satz. Liest Bereiche, Härte, Übungen, Zeit, Ort und Tag aus dem Text, baut daraus
   ein oder mehrere Workouts und trägt sie ein. Alles nach festen Regeln auf dem Gerät, ohne KI. */
/* ---------- Bausteine je Bereich: [Übung, Sätze, Vorgabe, Pause, Minuten je Satz], die wichtigste zuerst ---------- */
var AR={
br:{n:'Brust',gym:[['bank',4,'8','Pause 2 Min',3],['schraeg',3,'10','Pause 90 Sek.',2.3],['dips',3,'8','Pause 90 Sek.',2.3],['butterfly',3,'12','Pause 60 Sek.',1.7],['g_push',2,'12','Pause 60 Sek.',1.7]],
bar:[['dips',4,'8','Pause 90 Sek.',2.3],['g_push',3,'12','Pause 60 Sek.',1.7],['pu_dec',3,'10','Pause 60 Sek.',1.7],['pu_dia',3,'8','Pause 60 Sek.',1.7]],
home:[['g_push',4,'12','Pause 60 Sek.',1.7],['pu_dec',3,'10','Pause 60 Sek.',1.7],['pu_dia',3,'8','Pause 60 Sek.',1.7],['v_scap',2,'10','Pause 45 Sek.',1.3],['v_isopalm',2,'20 Sek.','Pause 30 Sek.',.9]]},
ru:{n:'Rücken',gym:[['latzug',4,'10','Pause 90 Sek.',2.4],['rudern',3,'10','Pause 90 Sek.',2.3],['rud_kh',3,'10 pro Seite','Pause 60 Sek.',2.5],['facepull',3,'15','Pause 60 Sek.',1.7],['v_superman',2,'20 Sek.','Pause 30 Sek.',.9]],
bar:[['klimm',4,'so viele, wie sauber gehen (2 in Reserve)','Pause 2 Min',2.8],['cmup',3,'3','Pause 90 Sek.',2],['ruck_row',3,'12','Pause 60 Sek.',1.8],['v_superman',3,'20 Sek.','Pause 30 Sek.',.9]],
home:[['ruck_row',4,'12','Pause 60 Sek.',1.8],['v_superman',3,'20 Sek.','Pause 30 Sek.',.9],['v_swimmer',3,'10','Pause 45 Sek.',1.4],['v_ytw',2,'6','Pause 45 Sek.',1.6],['v_snowangel',2,'10','Pause 45 Sek.',1.4]]},
sg:{n:'Schultern',gym:[['schulter',3,'10','Pause 90 Sek.',2.3],['seitheben',3,'12','Pause 60 Sek.',1.7],['facepull',3,'15','Pause 60 Sek.',1.7],['v_exrot',2,'12 pro Seite','Pause 30 Sek.',1.5]],
home:[['pu_pike',3,'8','Pause 60 Sek.',1.7],['v_ytw',3,'6','Pause 45 Sek.',1.6],['v_taps',3,'10 pro Seite','Pause 45 Sek.',1.5],['v_wallslide',2,'10','Pause 45 Sek.',1.3]]},
am:{n:'Arme',gym:[['bizeps',3,'10','Pause 60 Sek.',1.7],['trizeps',3,'12','Pause 60 Sek.',1.7],['hammer',3,'10','Pause 60 Sek.',1.7],['tri_ueber',3,'12','Pause 60 Sek.',1.7]],
home:[['pu_dia',3,'8','Pause 60 Sek.',1.7],['v_triceppush',3,'10','Pause 60 Sek.',1.6],['ruck_row',3,'12','Pause 60 Sek.',1.8]]},
be:{n:'Beine',gym:[['beinpresse',3,'10','Pause 2 Min',3],['hipthrust',3,'10','Pause 90 Sek.',2.4],['beinbeuger',3,'10','Pause 90 Sek.',2.2],['bss',3,'8 pro Seite','Pause 90 Sek.',3],['beinstrecker',3,'12','Pause 60 Sek.',1.8],['wade',3,'12','Pause 60 Sek.',1.7],['copenhagen',2,'15 Sek. pro Seite, kurzer Hebel','Pause 30 Sek.',1.6]],home:BLD.be.home},
po:{n:'Po und Hüfte',gym:[['hipthrust',4,'8','Pause 90 Sek.',2.4],['bss',3,'8 pro Seite','Pause 90 Sek.',3],['copenhagen',2,'15 Sek. pro Seite, kurzer Hebel','Pause 30 Sek.',1.6],['v_legside',2,'12 pro Seite','Pause 30 Sek.',1.6]],
home:[['g_bridge',3,'10 pro Seite','Pause 45 Sek.',1.8],['v_splitsq',3,'8 pro Seite','Pause 60 Sek.',2.4],['v_legside',2,'12 pro Seite','Pause 30 Sek.',1.6],['v_beckenhalt',2,'30 Sek.','Pause 30 Sek.',1.1]]},
wa:{n:'Waden',gym:[['wade',4,'12','Pause 60 Sek.',1.7],['wade_sitz',3,'15','Pause 60 Sek.',1.7],['tib',2,'20','Pause 30 Sek.',1.2]],
home:[['wade_solo',4,'12 pro Seite','Pause 30 Sek.',2],['tib',3,'20','Pause 30 Sek.',1.2]]},
xp:{n:'Explosivität',gym:[['medslam',3,'5','Pause 60 Sek.',1.5],['medrot',3,'5 pro Seite','Pause 60 Sek.',1.9],['boxjump',3,'4','Pause 90 Sek.',1.9]],
home:[['pogo',3,'12','Pause 60 Sek.',1.4],['sidehop',3,'6 pro Seite','Pause 60 Sek.',1.7]]},
ok:{n:'Oberkörper',gym:BLD.ok.gym,bar:BLD.ok.bar,home:BLD.ok.home},gk:{n:'Ganzkörper',gym:BLD.gk.gym,home:BLD.gk.home},co:{n:'Core',gym:BLD.co.gym,home:BLD.co.home}};
/* Größe eines Bereichs und Minuten je Härte: einzeln oder zusammen mit anderen */
var ARZ={gk:3,ok:3,be:3,br:2,ru:2,po:2,sg:1.5,am:1.5,wa:1,co:1,xp:1},ARM={1:{'3':13,'2':11,'1.5':8,'1':6},2:{'3':35,'2':30,'1.5':22,'1':14},3:{'3':45,'2':38,'1.5':28,'1':18}},ARV={2:.68,3:.72};
var LEGA=['be','po','gk'],UPA=['br','ru','sg','am','ok'],SORE=/^(bss|copenhagen|v_sidelunge|nordic)$/;
var KN={1:'leicht',2:'normal',3:'hart'};
function exA(k){var x=EXM[k];return x?x[0]:''}
function arL(a,p){return AR[a][p]||AR[a].home}
/* Ist die Schulter empfindlich, nimmt die App im Studio sanftere Übungen */
function crSwap(l,p){return p!=='gym'||crOn().indexOf('sc')<0?l:l.map(function(z){return z[0]==='schraeg'?['kh_bank'].concat(z.slice(1)):(z[0]==='dips'?['facepull',3,'15','Pause 60 Sek.',1.7]:z)})}
/* Baustein zu einer Übung, egal in welchem Bereich sie steht */
function exB(k,p){var r=null,q;[p,'gym','bar','home'].some(function(z){return Object.keys(AR).some(function(a){return (AR[a][z]||[]).some(function(x){if(x[0]===k){r=x;return true}return false})})});if(r){return r}
 q=defP(k,1);if(/^\d+×/.test(q[0])){return [k,+/^(\d+)/.exec(q[0])[1],q[0].replace(/^\d+×\s?/,''),q[1]||'Pause 60 Sek.',2]}return [k,3,'10','Pause 60 Sek.',2]}
/* Einen Bereich füllen. x: {a Bereich, k Härte, ex genannte Übungen, only nur diese} */
function wFill(x,p,min,seed,seen,no,sx,tk){var y=age()<17,l=crSwap(arL(x.a,p).slice(),p),o=[],sum=0,left=min,hd,r,named=(x.ex||[]).map(function(k){return exB(p!=='gym'&&EXM[k]&&/g/.test(EXM[k][1])&&NOG[k]?NOG[k]:k,p)}),mx=x.k===1?3:6,first=true,ord=l.map(function(z){return z[0]}).filter(function(z){return no.indexOf(z)<0});
 l=l.filter(function(z){return no.indexOf(z[0])<0&&!named.some(function(q){return q[0]===z[0]})&&!(x.k===1&&LEGA.indexOf(x.a)>-1&&SORE.test(z[0]))&&!crBad(z[0])});
 if(!named.length&&l.length>2){hd=l.shift();r=seed%l.length;l=[hd].concat(l.slice(r),l.slice(0,r))}
 if(x.only){l=[]}
 named.concat(l).forEach(function(z,i){var nm=i<named.length,s,rp=z[2],ps=z[3],ms=z[4],m,tip='';if(seen[z[0]]||no.indexOf(z[0])>-1||(!nm&&(left<2||o.length>=mx))){return}
  s=x.k===1?2:(x.k===3?Math.min(y?4:5,z[1]+(i<2?1:0)):(y?Math.min(3,z[1]):z[1]));
  if(sx&&sx[z[0]]){s=y?Math.min(5,sx[z[0]][0]):sx[z[0]][0];if(sx[z[0]][1]){rp=String(sx[z[0]][1])+(/pro Seite/.test(rp)?' pro Seite':'')}}
  else if(x.k===1){rp=rp==='8'||rp==='10'?'12':(z[0]==='klimm'?'halb so viele, wie sauber gehen':rp)}
  if(x.k===3&&i===0&&p==='gym'&&!(sx&&sx[z[0]])){rp=rp==='8'?'6':(rp==='10'?'8':rp);if(ps==='Pause 2 Min'){ps='Pause 3 Min';ms+=.8}}
  if(x.k===3&&z[0]==='klimm'){rp='so viele, wie sauber gehen (1 in Reserve)'}
  m=s*ms;if(m>left+1.5&&!nm&&o.length){s=2;m=s*ms;if(m>left+1.5){return}}else if(m>left+1.5&&s>2&&!nm){s=Math.max(2,Math.floor((left+1.5)/ms));m=s*ms}
  rp=(/^\d/.test(rp)?'':' ')+rp;
  if(first&&x.a!=='co'&&x.k!==tk){tip=x.a==='xp'?'Jede Wiederholung mit vollem Tempo, dazwischen ganz erholen.':p==='gym'?(x.k===1?'Locker: 5 Wiederholungen müssten noch gehen.':(x.k===3?'Schwer, aber sauber: '+(y?'2 Wiederholungen müssten noch gehen.':'1 bis 2 Wiederholungen in Reserve.')+(/bank|schraeg/.test(z[0])?' Nie allein drücken.':''):(y?'Nimm ein Gewicht, mit dem noch 3 Wiederholungen gehen würden.':'Hör auf, wenn noch 2 Wiederholungen gehen würden.'))):(x.k===1?'Locker bleiben, nichts muss brennen.':(x.k===3?'Bis kurz vor Schluss, aber jede Wiederholung sauber.':''))}
  first=false;seen[z[0]]=1;left-=m;sum+=m;o.push([z[0],s+'×'+rp,ps,tip])});
 if(!x.only){o=o.map(function(z,i){var n=ord.indexOf(z[0]);return {z:z,s:n<0?.5+i/100:n}}).sort(function(a,b){return a.s-b.s}).map(function(z){return z.z});if(o.length>1&&!o[0][3]){o.some(function(z){if(z[3]){o[0][3]=z[3];z[3]='';return true}return false})}}
 return {e:o,m:sum}}
function wMin(x,multi){var z=ARM[x.k][String(ARZ[x.a])];return multi&&x.k>1?z*ARV[x.k]:z}
/* Name aus den Bereichen: „Brust normal, Beine leicht“ */
function wName(ps){var ks=ps.map(function(x){return x.k}),same=ks.every(function(k){return k===ks[0]}),nm=ps.map(function(x){return AR[x.a].n}),only=ps.every(function(x){return x.only}),ex=[],s;
 ps.forEach(function(x){ex=ex.concat(x.ex||[])});
 if(only&&ex.length<=2){s=nJoin(ex.map(function(k){return exOf(k).n}));if(s.length<=44){return s}}
 s=same?nJoin(nm)+(ks[0]===2?'':' '+KN[ks[0]]):ps.map(function(x,i){return nm[i]+' '+KN[x.k]}).join(', ');if(s.length<=44){return s}
 s=nJoin(nm);return s.length<=44?s:nm.slice(0,2).join(', ')+' und mehr'}
/* Kraft-Workout aus Bereichen. q: {parts, n Minuten oder 0, f kürzer/länger, p Ort, r Startwert für die Auswahl, no gestrichene Übungen} */
function mkMix(q){var ps=q.parts.map(function(x,i){return {x:x,i:i,s:x.a==='xp'?0:(x.a==='co'?9:5-x.k)}}).sort(function(a,b){return a.s-b.s||a.i-b.i}).map(function(z){return z.x}),multi=ps.filter(function(x){return x.k>1&&ARZ[x.a]>1}).length>1||(ps.length>1&&ps.every(function(x){return ARZ[x.a]===1})),p=q.p,only=function(l){return ps.every(function(x){return l.indexOf(x.a)>-1})},w=only(['co'])?'':(only(['be','po','wa'])?'w_lower':(p==='gym'&&only(UPA)?'w_upper':'w_light')),ms=ps.map(function(x){return (x.n||wMin(x,multi))+(x.xm||0)}),tot=ms.reduce(function(a,b){return a+b},0),cap=age()<15?35:(age()<17?60:75),fa=1,e=[],sum=0,is=0,seen={},lg=0,tk=0,m;
 if(q.n&&!ps.some(function(x){return x.n})){fa=Math.max(5,q.n-(w?5:0))/tot}else{fa=(q.f||1);if(tot*fa>cap){fa=cap/tot}}
 if(w){e.push([w,'5 Min','',''])}
 ps.forEach(function(x,i){var r=wFill(x,p,ms[i]*fa,q.r+i,seen,q.no||[],q.sx,tk);if(r.e.length&&x.a!=='co'&&x.a!=='xp'){tk=x.k}e=e.concat(r.e);sum+=r.m;is+=r.m*(x.a==='co'?[0,3,4,5.5][x.k]:(p==='gym'?[0,4.5,6.5,8][x.k]:[0,4,5.5,7][x.k]));if(x.k===3&&LEGA.indexOf(x.a)>-1&&r.e.length){lg=1}});
 m=q.n||Math.max(10,Math.round((sum+(w?5:0))/5)*5);
 return {n:q.nm||wName(q.parts),k:'G',m:m,i:sum?Math.round(is/sum*2)/2:5,lg:lg,h:lg,sp:0,v:0,g:'Nach deinem Wunsch gebaut.'+(q.why?' '+q.why:''),e:e.slice(0,16)}}
/* Regeneration: locker bewegen, rollen, lockern. q: {n, p, up Oberkörper war dran, le Beine waren dran, v3 ersetzt Gehen und Mobilität, mo nur Mobility} */
function mkReg(q){var gym=q.p==='gym',n=q.v3?35:(q.n||30),c=q.v3?25:(q.mo?4:(n>=40?18:(n>=30?12:(n>=20?7:4)))),e=[],left=n-c,T={r_hip:['2×20 Sek. pro Seite',1.6],r_couch:['1×45 Sek. pro Seite',1.7],r_ham:['1×45 Sek. pro Seite',1.7],r_calf:['1×30 Sek. pro Seite',1.2],r_wgs:['1×5 pro Seite',1.3],r_squat:['2×30 Sek.',1.3],r_chest:['2×30 Sek.',1.3],r_thor:['1×8 pro Seite',1.4],r_neck:['1×30 Sek. pro Seite',1.2],r_cat:['1 Min',1.2],k_quad:['1×45 Sek. pro Seite',1.7],v_wallslide:['2×8',1.3]},
 l=q.up&&!q.le?['r_chest','r_thor','r_cat','r_neck','r_hip','r_ham']:(q.up?['r_hip','r_chest','r_couch','r_thor','r_ham','r_calf','r_wgs','r_neck']:['r_hip','r_couch','r_ham','r_thor','r_chest','r_calf','r_wgs','r_squat']);
 l=l.map(function(k){return k==='r_couch'&&crOn().indexOf('kr')>-1?'k_quad':(k==='r_chest'&&crOn().indexOf('sc')>-1?'v_wallslide':k)});
 e.push(q.mo?['w_light','4 Min','','']:gym?[q.v3||dayNo()%2?'r_band':'r_bike',c+' Min','','So locker, dass du dabei reden kannst.']:['r_walk',c+' Min','','So locker, dass du dabei reden kannst.']);
 left-=1.7;if(!q.v3&&!q.mo&&n>=30){e.push(['r_roll','5 Min','','Beine, Po und oberer Rücken.']);left-=5}
 l.forEach(function(k){var f=q.mo&&n>=20?1.6:1,z=T[k];if(left<z[1]*f-.4){return}left-=z[1]*f;e.push([k,f>1?z[0].replace(/^1×/,'2×'):z[0],'',''])});
 e.push(['r_breath','10 Atemzüge','','Zum Schluss, damit du runterkommst.']);
 return {n:q.mo?'Mobility und Dehnen':(gym?'Regeneration im Gym':'Regeneration'),k:'R',m:n,i:q.mo?1.5:2,h:0,sp:0,lg:0,v:0,o:q.v3?'V3':'',g:q.v3?'Derselbe Inhalt wie „Gehen und Mobilität“, nur im Gym.':'Locker bewegen und lockern. Danach fühlst du dich besser als vorher.',e:e}}
/* Laufen, Rad, Schwimmen: immer locker */
function mkRun(q){var a={la:['l_dauer','Lockerer Lauf'],ra:['r_bike','Locker Rad fahren'],sw:['r_swim','Locker schwimmen']}[q.a],n=q.n||30;return {n:a[1],k:q.a==='la'?'G':'R',m:n,i:q.a==='la'?4:2.5,h:0,sp:0,lg:0,v:0,g:'Locker heißt: Du kannst dabei reden.',e:[[a[0],n+' Min','','So locker, dass du noch reden kannst.']]}}
function mkOf(q){return q.y==='G'?mkMix(q):(q.y==='R'?mkReg(q):(q.y==='F'?mkBall(q.b,q.n||30):mkRun(q)))}
/* ---------- Wörter ---------- */
var W_EX=[['kh_bank','kurzhantel ?bank(drücken)?|bankdrücken mit kurzhanteln'],['schraeg','schrägbank[a-zäöü]*|schraegbank[a-z]*|incline( bench)?( press)?'],['bank','bankdrück[a-zäöü]*|bankdrueck[a-z]*|bench ?press|benchen|bank drücken'],['dips','dips?'],['butterfly','butterfl[a-z]*|fliegende[a-z]*|cable ?fl(y|ys|ies)'],
['pu_dia','enge liegestütz[a-zäöü]*|diamond push ?ups?'],['pu_pike','pike ?(push ?ups?|liegestütz[a-zäöü]*)'],['g_push','liegestütz[a-zäöü]*|liegestuetz[a-z]*|push ?ups?'],['mutrans','muscle ?ups?'],['cmup','explosive klimmz[a-zäöü]*'],['klimm','klimmz[a-zäöü]*|pull ?ups?|chin ?ups?'],['latzug','lat ?zug|lat ?ziehen|lat ?pull ?downs?|lat ?pulls?'],
['rud_kh','einarmig[a-z]* rudern|kurzhantel ?rudern'],['rudern','rudern|kabelrudern'],['facepull','face ?pulls?'],['schulter','schulterdrück[a-zäöü]*|shoulder ?press|overhead ?press|military ?press'],['seitheben','seithe[a-z]*|lateral ?raises?'],['hammer','hammer ?curls?'],['tri_ueber','french ?press|trizeps über kopf'],['trizeps','trizepsdrück[a-zäöü]*|push ?downs?'],
['nordic','nordics?( hamstrings?)?( curls?)?'],['beinpresse','beinpresse[a-z]*|leg ?press'],['beinstrecker','beinstrecker[a-z]*|leg ?extensions?'],['beinbeuger','beinbeuger[a-z]*|bein ?curls?|leg ?curls?'],['bizeps','bizeps ?curls?|curls?'],['bss','bul[a-z]{0,3}gar[a-z]*( split)?( ?squats?| ?kniebeugen?)?'],['v_splitsq','split ?squats?'],['v_squat','kniebeugen?|squats?'],['hipthrust','hip ?thrusts?'],['stepup','step ?ups?'],
['wade_sitz','wadenheben (im )?sitzen(d)?|sitzend[a-z]* wadenheben'],['wade','wadenheben|calf ?raises?'],['copenhagen','copenhagen[a-z]*( planks?)?'],['g_side','seitstütz|side ?planks?|seitlich[a-z]* planks?'],['plank','planks?|unterarmstütz'],['pallof','pallof[a-z]*( ?press)?'],['legraise','leg ?raises?|beinheben'],['medslam','(med(izin)? ?ball ?)?(ball ?)?slams?'],['med_brust','med(izin)? ?ball brust ?pass'],
['medrot','med(izin)? ?b[aä]ll[a-zäöü]*( ?(würfen?|wurf|throws?|rotation[a-zäöü]*))?( aus der drehung)?'],['v_russian','russian ?twists?'],['v_hollow','hollow( ?(holds?|body))*'],['v_mclimb','mountain ?climbers?'],['farmer','farmers?( ?(walks?|carry|carries))?'],['boxjump','box ?jumps?'],['g_deadbug','dead ?bugs?'],['g_bridge','einbein ?brücke|glute ?bridges?'],['v_superman','supermans?'],['kreuz','kreuzheben|deadlifts?'],['r_roll','faszien[a-z]*|black ?roll']];
var W_AR=[['gk','ganzkörper[a-zäöü]*|ganze[nr]? körper[a-zäöü]*|full ?body|komplette[nr]? körper'],['ok','oberkörper[a-zäöü]*|oberkoerper[a-z]*'],['be','beine?n?(training|einheit|workout|tag|übungen|kraft)?|beine?s?training|unterkörper[a-zäöü]*|oberschenkel[a-zäöü]*|quadrizeps|leg ?day|legs'],['push','push ?(day|tag|workout|training|einheit)'],['pull','pull ?(day|tag|workout|training|einheit)'],['br','brust[a-zäöü]*|chest'],['ru','rücken[a-zäöü]*|ruecken[a-z]*|lats?'],
['sg','schultern?(training|workout|einheit|übungen)?'],['bi','bizeps[a-zäöü]*'],['tri','trizeps[a-zäöü]*'],['am','arme?n?(training|workout|einheit|übungen)?'],['po','po|popo|gesäss[a-zäöü]*|hintern|glutes?|hüftkraft'],['wa','waden?(training|workout)?'],['co','core[a-zäöü]*|bauch[a-zäöü]*|rumpf[a-zäöü]*|abs|körpermitte'],
['mo','mobility[a-z]*|mobilität[a-zäöü]*|mobilisier[a-z]*|beweglichkeit[a-zäöü]*|dehn[a-zäöü]*|gedehnt|stretch[a-z]*|yoga'],['re','regeneration[a-zäöü]*|regenerativ[a-z]*|regenerier[a-z]*|erholung[a-zäöü]*|erholsam[a-z]*|recovery|auslockern|lockern|cool ?down'],
['f_pass','passspiel|passen üben|pass ?training|pässe|passübungen'],['f_drib','dribb[a-zäöü]*'],['f_schuss','abschluss[a-zäöü]*|torschuss[a-zäöü]*|schuss[a-zäöü]*|schüsse'],['f_kontakt','ersten? kontakt|ballannahme[a-z]*|annahme[a-z]*|jonglier[a-z]*'],['f_','ball ?einheit[a-z]*|ball ?training[a-z]*|balltechnik|technik ?(einheit|training|workout)|mit (dem )?ball|ball|technik'],
['la','lauf|laufen|läufchen|dauerlauf|joggen|jogging|ausdauer[a-zäöü]*|kondition[a-z]*|cardio'],['ra','fahrrad( fahren)?|rad ?fahren|radeln|ergometer|spinning'],['sw','schwimmen|schwimmbad|hallenbad'],['xp','explosiv[a-zäöü]*|schnellkraft[a-zäöü]*|sprungkraft[a-zäöü]*'],['te','sprint[a-zäöü]*|schnelligkeit[a-zäöü]*|antritt[a-z]*|intervall[a-zäöü]*|tempo ?(läufe|training)']];
var W_K=[[2,'nicht (zu |so |allzu )?(leicht|locker|lasch|wenig)[a-z]*|normal(e[nrsm]?)?|mittel(schwer)?(e[nrsm]?)?|solide[nrsm]?|ordentlich(e[nrsm]?)?|moderat(e[nrsm]?)?'],[1,'nicht (so |zu |allzu )(hart|schwer|viel|intensiv|krass)[a-z]*|(ein |nur )?(klein(es)? )?(bisschen|bischen|bissl|bissel|bisserl|wenig)|leicht(e[nrsm]?)?|locker(e[nrsm]?)?|entspannt(e[nrsm]?)?|sanft(e[nrsm]?)?|easy|ruhige[nrsm]?'],[3,'hart(e[nrsm]?)?|schwer(e[nrsm]?)?|intensiv(e[nrsm]?)?|brutal(e[nrsm]?)?|heftig(e[nrsm]?)?|(krass|extrem|richtig)(e[nrsm]?)?(?! (bock|lust|gut|gute|müde|kaputt))|vollgas|viel|maximal(e[nrsm]?)?|hardcore|zerstören|ballern']];
var W_DAY=[[2,'übermorgen'],[0,'heute( (früh|morgen|mittag|nachmittag|abend))?|heut|jetzt|gleich|nachher|später'],[1,'morgen( (früh|vormittag|mittag|nachmittag|abend))?'],[-1,'gestern( (früh|abend))?|vorgestern|letzte woche|letztes mal'],['w0','montags?'],['w1','dienstags?'],['w2','mittwochs?'],['w3','donnerstags?'],['w4','freitags?'],['w5','samstags?|sonnabends?'],['w6','sonntags?']];
var W_PL=[['home','zu ?hause|daheim|im zimmer|wohnzimmer|ohne (geräte|gewichte|equipment|studio|gym)|nur mit (dem |meinem )?(eigenen )?körper(gewicht)?|hotel'],['gym','im gym|gym|fitness ?(studio|center)|im studio|studio|fitti|mcfit|(an|mit) (den )?geräten'],['bar','an der stange|klimmzugstange|calisthenics|spielplatz|street ?workout']];
var W_NO=[[1,'keine?[nrsm]?|ohne|nicht'],[2,'weglassen|weg|raus|auslassen|rauslassen|rausnehmen']];
var W_SEP=/[.,;:!?+&]|(^|[^a-zäöü0-9])(und|dann|danach|anschliessend|dazu|plus|sowie|aber|mit|ausserdem|sonst|noch|oder|sondern|lieber|stattdessen|zum schluss|am ende|vor allem)(?![a-zäöü0-9])/;
/* Füllwörter. Bleibt danach etwas übrig, versteht die KI den Satz besser, falls sie an ist. */
var W_STOP=(' ich du er sie es wir ihr mir mich dir dich uns mein meine meinen meinem meiner dein deine deinen das der die den dem des ein eine einen einem einer eines im in am an auf aus bei für fuer von vom zu zum zur mit nach um bis so wie auch mal nochmal noch nur schon jetzt dann danach dazu und oder aber denn weil dass wenn als ob da hier dort gerne gern bitte danke hey hi hallo moin servus na ok okay ja nein nee also halt eben einfach vllt vielleicht eventuell evtl irgendwie irgendwas etwas was welche welches welcher sowas mehr weniger ganz sehr zusätzlich extra ' +
 'will wollen würde würd wuerde möchte moechte möcht hätte haben habe hab hast hat brauche brauch kann kannst könntest könnte koennte soll sollte sollst muss darf lass lasst mach mache machen machst macht gemacht bau baue bauen baust einbauen gib gebe geben erstell erstelle erstellen stell stelle zusammen zusammenstellen trag trage tragen eintragen einträgst eingetragen rein reinmachen reinnehmen nimm nehme nehmen plan plane planen einplanen pack packe füg füge hinzufügen hinzu ergänz ergänze ergänzen trainier trainiere trainieren trainierst training trainings workout workouts einheit einheiten session sessions programm übung übungen uebungen sätze gehe gehen geh gehst komme bin ist sind wäre werde wird passt passen dabei drin steht machbar möglich coach bruder bro digga alter lust bock zeit uhr min minuten stunde stunden lang insgesamt gesamt ungefähr circa ca etwa heute abend morgen früh mittag nachmittag vormittag woche tag tage nächsten nächste kommenden fokus schwerpunkt vor allem hauptsächlich besonders teil teile bereich muskeln muskel kraft krafttraining trainingseinheit sport fertig schluss ende anfang erst zuerst anschliessend vorher davor direkt weiter gut gute guten schön schönes schöne geil geiles richtiges neues neue anderes andere eigenes eigene eigenen selbst tun tue machbare kopf hast idee wünsche wunsch wdh wiederholungen satz mlchte denk aus dir überleg überlege such suche sag sage zeig fürs beim ins ans man mans wieder lieber statt stattdessen ohne kein keine keinen nicht nix alles alle beide beides jeweils je pro paar trotzdem doch sonst ausserdem sowie plus gerade grad eh sowieso bisschen kurz kurze kurzes lange langes längere ').replace(/\s+/g,' ');
function wNorm(t){return String(t||'').toLowerCase().replace(/ß/g,'ss').replace(/[’'`´]/g,'').replace(/(\d)\s*[×x*]\s*(\d)/g,'$1x$2').replace(/[-–—_\/]/g,' ').replace(/[^a-zäöü0-9.,;:!?+&%\s]/g,' ').replace(/\s+/g,' ').trim()}
/* Alle Fundstellen im Text: a Anfang, b Ende, y Art, v Wert. s ist der Text ohne die Fundstellen. */
function wScan(t){var n=wNorm(t),s=n,o=[],T=today();
 function put(a,l,y,v){o.push({a:a,b:a+l,y:y,v:v});s=s.slice(0,a)+Array(l+1).join('_')+s.slice(a+l)}
 function all(l,y){l.forEach(function(x){var r=new RegExp('(^|[^a-zäöü0-9])('+x[1]+')(?![a-zäöü0-9])','g'),m,a;while((m=r.exec(s))){a=m.index+m[1].length;put(a,m[2].length,y,x[0]);r.lastIndex=a+m[2].length}})}
 function dur(rx,f){var r=new RegExp('(^|[^a-zäöü0-9.,])('+rx+')(?![a-zäöü0-9])','g'),m,a,v;while((m=r.exec(s))){a=m.index+m[1].length;v=typeof f==='function'?f(m[2]):f;if(v){put(a,m[2].length,'m',v)}r.lastIndex=a+m[2].length}}
 all(W_EX,'x');
 (function(){var r=/(^|[^a-z0-9])(([1-9]) ?(?:x ?(\d{1,2})(?: ?wdh| wiederholungen)?|(?:sätze|saetze)(?: (?:à|a|mit|je|zu) ?(\d{1,2}))?))(?![a-z0-9])/g,m,a;while((m=r.exec(s))){a=m.index+m[1].length;if(+m[3]<=6&&+(m[4]||m[5]||1)<=30){put(a,m[2].length,'s',[+m[3],+(m[4]||m[5]||0)])}r.lastIndex=a+m[2].length}})();
 dur('dreiviertel ?stunde',45);dur('viertel ?stunde',15);dur('(eine[nr]? )?halbe[nr]? ?stunde',30);dur('anderthalb ?(stunden?|std|h)|eineinhalb ?(stunden?|std|h)|1[.,]5 ?(stunden?|std|h)',90);dur('zwei stunden|2 ?(stunden|std|h)',90);dur('(eine|einer|1|ne) ?(stunde|std|h)',60);
 dur('\\d{1,3} ?(min|minuten|minütig[a-z]*|minute|m)\\.?',function(x){var v=parseInt(x,10);return v>=5&&v<=180?Math.min(90,v):0});
 (function(){var r=/(^|[^0-9])(\d{1,2})\. ?(\d{1,2})\.(?!\d)/g,m,a,d,i;while((m=r.exec(s))){a=m.index+m[1].length;for(i=0;i<31;i++){d=addD(T,i);if(+d.slice(8)===+m[2]&&+d.slice(5,7)===+m[3]){put(a,m[0].length-m[1].length,'d',i);break}}}})();
 all(W_DAY,'d');all(W_PL,'p');all(W_AR,'a');all(W_K,'k');all([[.65,'kurz(e[nrsm]?)?|schnell(e[nrsm]?)?'],[1.35,'lang(e[nrsm]?)?|ausführlich[a-z]*']],'f');all(W_NO,'n');
 o.forEach(function(x){if(x.y==='d'&&typeof x.v==='string'){x.v=(+x.v.slice(1)-wdi(T)+7)%7}});
 o.sort(function(p,q){return p.a-q.a});return {n:n,s:s,o:o}}
/* Wörter, die keine Regel kennt */
function wRest(z){return z.s.replace(/_+/g,' ').replace(/[^a-zäöü ]/g,' ').split(/\s+/).filter(function(w,i,a){return w.length>2&&!/^m[a-zäöü]{0,3}chte?n?$/.test(w)&&W_STOP.indexOf(' '+w+' ')<0&&a.indexOf(w)===i})}
/* Bereiche und Übungen mit Härte, Verneinung und Tag */
function wAnch(z){var s=z.s,o=z.o,an=o.filter(function(x){return x.y==='a'||x.y==='x'}),dy=o.filter(function(x){return x.y==='d'}),last=an[an.length-1],m,uniq={};if(!last){return an}
 function kIn(r){var l=o.filter(function(x){return x.y==='k'&&x.a>=r[0]&&x.b<=r[1]}).map(function(x){return x.v});return l.length?(l.indexOf(1)>-1?1:l[l.length-1]):0}
 function nIn(r,v){return o.some(function(x){return x.y==='n'&&(!v||x.v===v||(v===2&&z.n.slice(x.a,x.b)==='nicht'))&&x.a>=r[0]&&x.b<=r[1]})}
 an.forEach(function(x,i){var f=i?an[i-1].b:0,g=s.slice(f,x.a);m=i?W_SEP.exec(g):null;x.sep=i?(m?(m[2]||m[0]).trim():''):'^';x.pre=[m?f+m.index+m[0].length:f,x.a];if(i){an[i-1].post=[f,m?f+m.index:f]}});
 m=W_SEP.exec(s.slice(last.b));last.post=[last.b,m?last.b+m.index:s.length];
 /* „Brust hart Beine leicht“: ohne Trennwort steht die Härte hinter dem Bereich */
 if(an.length>1&&kIn(last.post)&&!kIn(an[0].pre)){an.forEach(function(x,i){if(i&&!x.sep){an[i-1].post=[an[i-1].b,x.a];x.pre=[x.a,x.a]}})}
 an.forEach(function(x,i){var kp=kIn(x.pre),p=an[i-1];x.k=kp||kIn(x.post);x.kp=kp;x.no=(nIn(x.pre)&&!kp)||nIn(x.post,2);
  if(!x.k&&p&&p.kp&&/^(und|,|&|\+)$/.test(x.sep)){x.k=x.kp=p.kp}
  if(!x.no&&p&&p.no&&/^(und|,|oder)$/.test(x.sep)&&nIn(p.pre)&&!x.kp&&!/(^| )(nur|dafür|aber|lieber|sondern|heute|morgen)( |$)/.test(s.slice(p.b,x.a))&&(x.sep!==','||/ohne/.test(z.n.slice(p.pre[0],p.a)))){x.no=true}});
 dy.forEach(function(x){uniq[x.v]=1});
 an.forEach(function(x){var b=dy.filter(function(d){return d.a<x.a}),f=dy.filter(function(d){return d.a>x.a});
  x.d=!dy.length?0:(Object.keys(uniq).length===1?dy[0].v:(dy[0].a<an[0].a?(b.length?b[b.length-1].v:0):(f.length?f[0].v:b[b.length-1].v)))});
 return an}
function wDist(z,m,x){var a=Math.min(m.b,x.b),b=Math.max(m.a,x.a),g=b>a?z.s.slice(a,b):'',n=0,r=new RegExp(W_SEP.source,'g');while(r.exec(g)&&n<9){n++}return g.length+40*n}
function wNear(z,m,an){return an.slice().sort(function(p,q){return wDist(z,m,p)-wDist(z,m,q)})[0]}
var W_WANT=/(^|[^a-zäöü])(will|wollen|möcht|moecht|würde? (gerne?|heute|lieber)|hätte (gerne?|lust|bock)|brauch|bau |baue |mach |mache |gib |erstell|stell |trag |trage |eintrag|einplan|plan |plane |nimm |pack |füg|ergänz|einbau|reinnehm|kannst du|könntest du|lust auf|bock auf|bitte|lass uns|lass mal|gerne|denk dir)/;
var W_WORK=/(workout|einheit|training|trainier|session|programm|eintrag|trag )/;
/* Satz lesen. Liefert null oder {l: Workouts, ask: nur gefragt, rest: unbekannte Wörter} */
function wishRead(t,d0){var z,n,an,q=[],T=today(),hasD,past,isQ,want,terse,lt,ge,pl,mi,fk,rest,gymEx=false,st;
 past=/(habe?|hab|bin|war|waren|hatte)( |,)[^.;!?]{0,60}?(trainiert|gemacht|gelaufen|gespielt|gekickt|geschafft|gejoggt|geschwommen|durchgezogen)/i;
 t=String(t||'').replace(past,function(m){return Array(m.length+1).join(' ')});
 z=wScan(t);n=z.n;an=wAnch(z);hasD=z.o.some(function(x){return x.y==='d'});if(!an.length){return null}
 an=an.filter(function(x){return x.d>=0});
 want=W_WANT.test(' '+n+' ');st=/(^| )(ist|sind|war|waren|fühl[a-z]*|tut|tun|macht|geht|ging|lief|finde|mag|wird|werden|hat|hatte)( |$)/.test(n);
 isQ=/^((hey|hi|hallo|ok|okay|also|und|sag mal|coach|bro|digga|na)[ ,!.]*)*(was|wie|warum|wieso|weshalb|welche[rsn]?|wann|wer|wo|ist|sind|bringt|hilft|reicht|lohnt|macht)( |$)/.test(n);
 lt=/(^| )(soll|sollte|kann|könnte|darf) ich( |$)/.test(n)&&!/(kannst du|trag|eintrag|bau )/.test(n);
 if(isQ&&!lt){return null}
 terse=(n.split(' ').length<=9||an.length>2)&&!st&&(CH.co==='athletik'||CH.co==='belastung'||an.length>1||z.o.some(function(x){return /^[mdpk]$/.test(x.y)})||W_WORK.test(n+' '));
 if(!want&&!terse&&!lt){return null}
 if(!want&&/schwere beine|beine.{0,12}schwer|muskelkater/.test(n)){return null}
 pl=z.o.filter(function(x){return x.y==='p'});mi=z.o.filter(function(x){return x.y==='m'});fk=z.o.filter(function(x){return x.y==='f'});
 ge=function(y,d,f){var r=q.filter(function(x){return x.y===y&&x.o===d&&(!f||f(x))})[0];if(!r){r={y:y,o:d,d:hasD?addD(T,d):(d0||T),an:[]};if(y==='G'){r.parts=[];r.no=[]}q.push(r)}return r};
 var neg=an.filter(function(x){return x.no});
 an.filter(function(x){return !x.no}).forEach(function(x){var r,p,a=x.v,k=x.k||0;
  if(x.y==='x'){if(a==='kreuz'){a='hipthrust';r=ge('G',x.d);r.kz=1}else if(a==='r_roll'){r=ge('R',x.d);r.an.push(x);return}
   if(EXM[a]&&/[gs]/.test(EXM[a][1])){gymEx=true}r=ge('G',x.d);r.an.push(x);
   p=r.parts.filter(function(y){return y.a===exA(a)||(y.a==='ok'&&UPA.indexOf(exA(a))>-1)||y.a==='gk'})[0];if(!p){p={a:AR[exA(a)]?exA(a):'ok',k:0,ex:[],only:1};r.parts.push(p)}
   if(p.ex.indexOf(a)<0){p.ex.push(a)}if(k){p.k=k}return}
  if(/^(push|pull|bi|tri)$/.test(a)){r=ge('G',x.d);r.an.push(x);({push:[['br'],['sg'],['am','trizeps']],pull:[['ru'],['am','bizeps']],bi:[['am','bizeps','hammer']],tri:[['am','trizeps','tri_ueber']]}[a]).forEach(function(y){p=r.parts.filter(function(v){return v.a===y[0]&&(v.only||y.length<2)})[0];if(p){p.ex=p.ex.concat(y.slice(1));if(k){p.k=k}return}r.parts.push({a:y[0],k:k,ex:y.slice(1),only:y.length>1?1:0})});return}
  if(AR[a]){r=ge('G',x.d);r.an.push(x);p=r.parts.filter(function(y){return y.a===a})[0];if(!p){p={a:a,k:0,ex:[]};r.parts.push(p)}delete p.only;if(k){p.k=k}return}
  if(a==='re'||a==='mo'){r=ge('R',x.d);r.an.push(x);if(a==='mo'){if(r.re===undefined){r.mo=1}}else{r.re=1;delete r.mo}return}
  if(/^f_/.test(a)){r=ge('F',x.d);r.an.push(x);if(a!=='f_'){r.b=a.slice(2)}return}
  if(a==='te'){r=ge('T',x.d);r.an.push(x);return}
  r=ge('L',x.d,function(y){return y.a===a});r.a=a;r.an.push(x);if(k===3){r.hd=1}});
 /* Ball, Laufen und Sprints nur, wenn wirklich eine Einheit gemeint ist */
 q=q.filter(function(x){return /[GR]/.test(x.y)||W_WORK.test(n+' ')||mi.length||q.some(function(y){return /[GR]/.test(y.y)})||(terse&&n.split(' ').length<=4)});
 q.forEach(function(x){if(x.y==='G'){
  neg.forEach(function(y){if(y.y==='x'){x.no.push(y.v)}else{if(y.v==='be'&&x.parts.some(function(p){return p.a==='gk'})){x.parts=x.parts.filter(function(p){return p.a!=='gk'}).concat([{a:'ok',k:0,ex:[]},{a:'co',k:0,ex:[]}])}x.parts=x.parts.filter(function(p){return p.a!==y.v});if(AR[y.v]&&x.parts.some(function(p){return p.a==='ok'||p.a==='gk'})){Object.keys(EXM).forEach(function(k){if(exA(k)===y.v){x.no.push(k)}})}}});
  x.parts.forEach(function(p){p.k=p.k||2})}});
 q=q.filter(function(x){return x.y!=='G'||x.parts.length});if(!q.length){return null}
 /* Sätze zur nächsten genannten Übung */
 z.o.filter(function(x){return x.y==='s'}).forEach(function(m){var l=an.filter(function(x){return x.y==='x'&&!x.no}),a=l.length?wNear(z,m,l):null,r=a&&q.filter(function(x){return x.an.indexOf(a)>-1&&x.y==='G'})[0];if(r){(r.sx=r.sx||{})[a.v]=m.v}});
 /* Zeit und Ort dem passenden Workout zuordnen */
 function ses(a){return q.filter(function(x){return x.an.indexOf(a)>-1})[0]}
 var live=an.filter(function(x){return !x.no&&ses(x)});
 mi.forEach(function(m){var a=wNear(z,m,live),r=ses(a),p;if(!r){return}m.r=r;m.p=a});
 q.forEach(function(r){var l=mi.filter(function(m){return m.r===r});if(!l.length){return}
  if(r.y==='G'&&l.length>1&&r.parts.length>1){l.forEach(function(m){var p=r.parts.filter(function(y){return y.a===m.p.v||y.ex.indexOf(m.p.v)>-1})[0];if(p){p.n=m.v}})}else{r.n=l[l.length-1].v}});
 fk.forEach(function(m){var r=ses(wNear(z,m,live));if(r&&!r.n){r.f=m.v}});
 q.forEach(function(r){var l=pl.length?(pl.every(function(x){return x.v===pl[0].v})?pl[0].v:(function(){var b=null,bd=1e9;pl.forEach(function(p){r.an.forEach(function(a){var x=wDist(z,p,a);if(x<bd){bd=x;b=p.v}})});return b})()):'';
  if(l==='gym'&&age()<15){r.yg=1;l='home'}
  if(r.y==='G'){r.p=l||((hasEq('gym')||gymEx)&&age()>=15?'gym':'home');r.r=dayNo()+Object.keys(S.own.s).length;if(r.f&&r.n){delete r.f}}
  else if(r.y==='R'){r.p=l||(q.some(function(x){return x.y==='G'&&x.o===r.o})&&hasEq('gym')&&age()>=15?'gym':'home');if(!r.n&&r.f){r.n=r.f<1?20:40}}
  else if(!r.n&&r.f){r.n=r.f<1?20:45}
  if(r.y==='R'){r.up=q.some(function(x){return x.y==='G'&&x.parts.some(function(p){return UPA.indexOf(p.a)>-1||p.a==='gk'})});r.le=q.some(function(x){return x.y==='G'&&x.parts.some(function(p){return LEGA.indexOf(p.a)>-1})})}
  if(r.y==='F'&&!r.b){r.b=S.prof.po==='tw'?'halten':['kontakt','pass','drib'][dayNo()%3]}
  delete r.an});
 rest=wRest(z);
 q.sort(function(a,b){return a.o-b.o||'TGFLR'.indexOf(a.y)-'TGFLR'.indexOf(b.y)});
 return {l:q.slice(0,5),ask:lt?1:0,rest:rest}}
/* Aus dem Wochenplan: ein Workout für einen bestimmten Tag */
function wQ(a,d){var g=hasEq('gym')&&age()>=15;return a==='re'?{y:'R',o:0,d:d,p:g?'gym':'home'}:{y:'G',o:0,d:d,parts:[{a:a,k:2,ex:[]}],no:[],p:g?'gym':'home',r:dayNo()+Object.keys(S.own.s).length}}
function cDay(d){CH.d=d===today()?'':d;chSay('Was willst du '+dayT(d)+' trainieren? Schreib es mir, zum Beispiel „normal Brust, ein bisschen Beine“. Oder such dir etwas aus.');chAsk([['Oberkörper','ok'],['Beine','be'],['Ganzkörper','gk'],['Core','co'],['Regeneration','re']].map(function(x){return [x[0],function(){wishDo({l:[wQ(x[1],d)],rest:[]})}]}))}
/* ---------- Eintragen ---------- */
function dayT(d){var t=today();return d===t?'heute':(d===addD(t,1)?'morgen':'am '+WDL[wdi(d)])}
function capF(s){return s.charAt(0).toUpperCase()+s.slice(1)}
/* Prüfen und bauen. Liefert {acts, notes, made, no: Grund, warum nichts geht} */
function wishPlan(w){var o={acts:[],notes:[],made:[],tw:[],no:'',te:null},t=today(),c=chkOf(t);
 function say(x){if(x&&o.notes.indexOf(x)<0){o.notes.push(x)}}
 w.l.forEach(function(q){var d=q.d,m0=matchOn(d),m1=matchOn(addD(d,1)),red=d===t&&c&&c.k==='st',b,hn,leg,v3,tw;
  if(q.y==='T'||(q.y==='L'&&q.hd)){o.te=q;return}
  if(red&&q.y!=='R'){o.no='red';return}
  if(q.y==='G'){leg=q.parts.filter(function(p){return LEGA.indexOf(p.a)>-1||p.a==='wa'||p.a==='xp'});
   if(leg.length&&(m0||m1)){q.parts=q.parts.map(function(p){return p.a==='gk'?{a:'ok',k:p.k,ex:p.ex.filter(function(k){return UPA.indexOf(exA(k))>-1})}:p}).filter(function(p){return leg.indexOf(p)<0||p.a==='ok'});say(m0?'Da ist Spiel, also bleiben die Beine frei.':(d===t?'Morgen':'Am Tag danach')+' ist Spiel. Die Beine lasse ich deshalb weg.');if(!q.parts.length){o.no=m0?'m0':'m1';CH.nd=d;return}}
   if(q.yg){say('Geräte und Gewichte gibt es hier erst ab 15. Du trainierst mit deinem Körper, das reicht völlig.')}
   if(q.kz){say('Kreuzheben lernst du am besten mit jemandem, der es dir zeigt. Ich habe dafür Hip Thrust eingebaut.')}
   leg=q.parts.filter(function(p){return LEGA.indexOf(p.a)>-1});hn=!m1&&dayInfo(addD(d,1)).h;
   if(leg.length&&hn){if(leg.every(function(p){return p.k===1})){q.why=(d===t?'Morgen':'Am Tag danach')+' ist ein harter Tag, darum bleiben die Beine leicht.';say(q.why)}else{say((d===t?'Morgen':'Am Tag danach')+' ist ein harter Tag. Willst du dafür frische Beine, mach sie leichter.');o.lg=1}}
   if(tpOn(d)&&!ids(d).length){say('Im Winterplan ist da Ruhetag. Halte es kurz und locker.')}
   if(q.parts.some(function(p){return p.k===3})&&age()<15){q.parts.forEach(function(p){if(p.k===3){p.k=2}});say('Hart heißt bei dir: sauber und zügig. Mehr Sätze bringen noch nichts.')}}
  if(q.y==='R'){v3=ids(d).indexOf('V3')>-1&&!isDone(d,'V3');
   if(v3&&q.p==='gym'&&!q.mo&&!q.n){q.v3=1}else if(v3&&!q.mo&&!q.n){o.has='V3';o.hd=d;return}}
  b=mkOf(q);if(!b||!b.e.length){return}
  tw=q.v3?'':wTwin(d,b,o.tw);if(tw){o.tw.push(d+tw);b.o=tw;say('Es ersetzt „'+nm(tw)+'“ aus deinem Plan.')}
  o.made.push({d:d,q:q});o.acts.push(q.v3||tw?{op:'swap',d:d,id:tw||'V3',w:b}:{op:'own',d:d,w:b});if(q.v3){say('Die Regeneration ersetzt „Gehen und Mobilität“ aus dem Winterplan. Der Inhalt ist gleich.')}});
 return o}
function wishTx(o){var by={},k;o.acts.forEach(function(a){(by[a.d]=by[a.d]||[]).push(a.w.n+' ('+a.w.m+' Min)')});k=Object.keys(by).sort();
 return k.length===1?'Steht '+(k[0]===today()?'':dayT(k[0])+' ')+'drin: '+nJoin(by[k[0]])+'.':'Steht drin. '+k.map(function(d){return capF(dayT(d))+': '+nJoin(by[d])}).join('. ')+'.'}
/* Vorschau, bevor etwas eingetragen wird */
function wPrev(a){return '<div class="wkc"><div class="wkh"><b>'+esc(a.w.n)+'</b><span>'+esc(dshort(a.d))+' · '+a.w.m+' Min</span></div>'+a.w.e.filter(function(x){return !/^(w_|cool)/.test(x[0])}).slice(0,9).map(function(x){return '<div class="wkr">'+exIco(x[0])+'<span><b>'+esc(exOf(x[0]).n)+'</b><i>'+esc(x[1])+(x[3]?' · '+esc(x[3]):'')+'</i></span></div>'}).join('')+'</div>'}
function wNo(o){var t=today(),red=o.no==='red';chSay(red?'Nein, dein Check-in ist heute rot. Heute zählt nur Erholung.':(o.no==='m0'?'Nein, da ist Spiel. Beine kommen erst wieder danach dran.':'Nein, danach ist gleich Spiel. Beine jetzt würden dir dort fehlen.'));
 chEnd(red?['R7','R2'].filter(function(id){return ids(t).indexOf(id)<0}).map(addChip):[['Lieber Oberkörper',function(){wishDo({l:[wQ('ok',CH.nd||t)],rest:[]})}]])}
function wishDo(w){var o=wishPlan(w),n;
 if(o.has&&!o.acts.length&&!o.no){chSay('Das steht schon drin: „Gehen und Mobilität“ aus dem Winterplan.');chCard(wkCard(o.hd,'V3'));chEnd([['Lieber im Gym',function(){var q=w.l.filter(function(x){return x.y==='R'})[0];q.p='gym';wishDo({l:[q],rest:[]})}]]);return}
 if(!o.acts.length){if(o.no){wNo(o)}else if(o.te){cSpeed(o.te.d)}else{cBuild()}return}
 if(w.ask){wishAsk(o);return}
 if(trial(o.acts).block){chApply(o.acts,'Dein Wunsch');chEnd();return}
 if(o.has){o.notes.push('„Gehen und Mobilität“ steht schon drin, das ist deine Regeneration.')}CH.lg=o.lg||0;
 chSay(wishTx(o)+(o.notes.length?'\n\n'+o.notes.slice(0,2).join(' '):''));wishPut(o);if(o.te){cSpeed(o.te.d)}else{wishEnd()}}
function wishPut(o){var n=chApply(o.acts,'Dein Wunsch');if(!n){return}CH.w=[];undoBuf.done.forEach(function(a,i){var m=o.made.filter(function(x){return o.acts[o.made.indexOf(x)]===a})[0];if(m){CH.w.push({d:a.d,id:a.op==='swap'?a.nid:a.id,q:m.q})}})}
function wishAsk(o){var e=edge(mon(o.acts[0].d)),d=o.acts[0].d;chSay((o.notes.length?o.notes.slice(0,2).join(' ')+' ':'')+(e.k==='over'?'Deine Woche liegt schon über deiner Grenze. Wenn du es machst, dann locker.':'Ja, das passt. So würde ich es machen:'));
 chCard('<div class="prop"><h3>Vorschlag</h3>'+o.acts.map(wPrev).join('')+'</div>');
 chEnd([[d===today()?'Für heute eintragen':'Eintragen',function(){chSay(wishTx(o));wishPut(o);wishEnd()},'go']])}
/* Knöpfe zum Anpassen des letzten Workouts */
function wLast(){return (CH.w||[]).filter(function(x){return ids(x.d).indexOf(x.id)>-1&&!isDone(x.d,x.id)})}
function wishEnd(){var l=wLast(),g=l.filter(function(x){return x.q&&x.q.y==='G'})[0],c=[],k;
 if(g){k=Math.max.apply(null,g.q.parts.map(function(p){return p.k}));if(CH.lg){CH.lg=0;c.push(['Beine leichter',function(){wRe(g,function(q){q.parts.forEach(function(p){if(LEGA.indexOf(p.a)>-1){p.k=1}});if(q.parts.some(function(p){return p.a==='gk'})){delete q.nm}},'Beine leichter')}])}c.push(['Kürzer',function(){wRe(g,function(q){q.n=Math.max(15,mins(g.id)-15)},'Kürzer')}]);
  if(k<3&&age()>=15){c.push(['Härter',function(){wRe(g,function(q){q.parts.forEach(function(p){if(p.a!=='co'){p.k=Math.min(3,p.k+1)}});delete q.nm},'Härter')}])}else{c.push(['Leichter',function(){wRe(g,function(q){q.parts.forEach(function(p){p.k=Math.max(1,p.k-1)})},'Leichter')}])}
  if(!g.q.parts.some(function(p){return p.a==='co'||p.a==='gk'})){c.push(['Core dazu',function(){wRe(g,function(q){q.parts.push({a:'co',k:2,ex:[]});if(q.n){q.n+=10}},'Core dazu')}])}}
 if(!CH.hint){CH.hint=1;chSay('Passt etwas nicht? Schreib zum Beispiel „ohne Dips“, „kürzer“ oder „noch Rücken dazu“.')}
 chEnd(c)}
/* Letztes Workout ändern: neu bauen und an derselben Stelle ersetzen */
function wRe(x,f,tx){var q=JSON.parse(JSON.stringify(x.q)),b,a;f(q);if(q.y==='G'&&!q.parts.length){chSay('Dann bliebe nichts übrig. Soll ich das Workout streichen?');chEnd([['Ja, streichen',function(){chApply([{op:'del',d:x.d,id:x.id}],'Gestrichen');chEnd()}]]);return}
 if(q.y==='G'&&(matchOn(x.d)||matchOn(addD(x.d,1)))&&q.parts.some(function(p){return LEGA.indexOf(p.a)>-1||p.a==='wa'||p.a==='xp'})){wNo({no:matchOn(x.d)?'m0':'m1'});return}
 b=mkOf(q);a={op:'swap',d:x.d,id:x.id,w:b};if(trial([a]).block){chApply([a],tx);chEnd();return}
 chSay('Geändert: '+b.n+', '+b.m+' Min.');CH.ch=1;b=chApply([a],tx);CH.ch=0;if(b){x.id=a.nid;x.q=q}wishEnd()}
/* ---------- Ändern per Text ---------- */
var W_DROP=/(^| )(ohne|raus|weg|weglassen|rausnehmen|streich[a-z]*|entfern[a-z]*|nicht|keine?n?|lass|lösch[a-z]*)( |$|[.,!?])/,W_ADD=/(^| )(dazu|noch|auch|ergänz[a-z]*|nimm|nehm[a-z]*|rein|füg[a-z]*|pack[a-z]*|plus|zusätzlich|einbauen|bau|reinnehmen|mehr|mit)( |$|[.,!?])/,W_SWP=/(^| )(statt|anstatt|anstelle|gegen|tausch[a-z]*|ersetz[a-z]*|wechsel[a-z]*)( |$)/;
/* Steht der Name einer offenen Einheit von heute im Satz und soll daran etwas anders werden? */
function wNamed(t){var n=wNorm(t),T=today();return (W_DROP.test(n)||W_SWP.test(n)||W_ADD.test(n))&&ids(T).some(function(id){var s=wNorm(SES[id].name);return s.length>5&&!isDone(T,id)&&!/^M/.test(id)&&n.indexOf(s)>-1})}
function hasEx(id,k){return flat(id,lvOf(id)).some(function(x){return x[0]===k})}
function tweakRead(t){var L=wLast(),g=L.filter(function(x){return x.q&&x.q.y==='G'})[0],one=g||L.filter(function(x){return x.q})[0],T=today(),day=ids(T).filter(function(id){return !isDone(T,id)&&!/^M/.test(id)}),z,n,an,ex,ar,D=[],N=[],tg=null,mi,pl,dy,neu,i,m,k,up,dn;
 /* Steht der Name einer Einheit von heute im Satz, ist sie gemeint */
 n=wNorm(t);day.forEach(function(id){var s=wNorm(SES[id].name);if(!tg&&s.length>5&&n.indexOf(s)>-1){tg={d:T,id:id};t=n.replace(s,' ')}});
 z=wScan(t);n=z.n;an=wAnch(z);ex=an.filter(function(x){return x.y==='x'&&x.v!=='kreuz'&&LIB[x.v]});ar=an.filter(function(x){return x.y==='a'&&AR[x.v]});
 mi=z.o.filter(function(x){return x.y==='m'});pl=z.o.filter(function(x){return x.y==='p'});dy=z.o.filter(function(x){return x.y==='d'});neu=/(workout|einheit|training|programm|session|trainieren)/.test(n)&&!tg;
 if(aiOn()&&wRest(z).filter(function(w){return !/^(tausch|ersetz|wechsel|streich|entfern|lösch|rückgängig|verschieb|härter|schwerer|intensiver|anstrengender|leichter|lockerer|entspannter|kürzer|länger|einfacher|anstatt|anstelle|gegen|durch|lasch|heftig|krass|reicht|reichen)/.test(w)}).length){return null}
 if(/rückgängig|doch nicht|(streich|lösch|nimm|mach) (das|es|die) (wieder )?(raus|weg|alles)?$/.test(n)&&!ex.length&&!ar.length&&L.length){return function(){if(undo()){chSay('Zurückgenommen.')}else{chApply(L.map(function(x){return {op:'del',d:x.d,id:x.id}}),'Gestrichen')}CH.w=[];chEnd()}}
 /* Übungen tauschen, weglassen, ergänzen */
 if(ex.length&&(W_SWP.test(n)||W_DROP.test(n)||W_ADD.test(n))&&(L.length||tg||!neu)){
  if(W_SWP.test(n)){m=/(^| )(statt|anstatt|anstelle( von)?)( |$)/.exec(n);if(ex.length>1){i=m?ex.filter(function(x){return x.a>m.index})[0]:ex[0];i=i||ex[0];D=[i.v];N=ex.filter(function(x){return x!==i}).map(function(x){return x.v})}else{D=[ex[0].v];W_ONE=1}}
  else{ex.forEach(function(x){if(x.no||(W_DROP.test(n)&&!W_ADD.test(n))){D.push(x.v)}else{N.push(x.v)}})}
  return tweakEx(D,N,tg||g,day)}
 if(tg&&ar.length&&(W_DROP.test(n)||W_ADD.test(n))){ar.forEach(function(x){if(x.no||(W_DROP.test(n)&&!W_ADD.test(n))){flat(tg.id,lvOf(tg.id)).forEach(function(y){if(exA(y[0])===x.v){D.push(y[0])}})}else{arL(x.v,hasEq('gym')&&age()>=15?'gym':'home').slice(0,2).forEach(function(y){N.push(y[0])})}});if(D.length||N.length){return tweakEx(D,N,tg,day)}}
 if(!one||(neu&&!/(kürz|läng|härter|leichter|schwerer|lockerer)/.test(n))){return null}
 /* Auf einen anderen Tag */
 if(dy.length&&!an.length&&dy[0].v>=0&&/(verschieb|lieber|doch|auf|erst|statt)/.test(n)){return function(){var d=addD(T,dy[0].v),a=L.filter(function(x){return x.d!==d}).map(function(x){return {op:'mov',d:x.d,id:x.id,to:d}});if(!a.length){chSay('Das steht dort schon.');chEnd();return}if(chApply(a,'Verschoben')){L.forEach(function(x){x.d=d})}chEnd()}}
 up=/(härter|schwerer|intensiver|anstrengender|mehr sätze|zu (leicht|lasch|wenig|einfach|locker))/.test(n);dn=/(leichter|lockerer|weniger|entspannter|zu (hart|viel|schwer|heftig|krass)|nicht so (hart|viel|schwer))/.test(n);k=/(^| )mehr( |$)/.test(n);
 /* Bereiche dazu, weg oder in anderer Härte */
 if(g&&ar.length){return function(){wRe(g,function(q){ar.forEach(function(x){var p=q.parts.filter(function(y){return y.a===x.v})[0];
   if(x.no){q.parts=q.parts.filter(function(y){return y.a!==x.v});if(!p){Object.keys(EXM).forEach(function(e){if(exA(e)===x.v){q.no.push(e)}})}return}
   if(p){p.k=x.k||(up||k?Math.min(3,p.k+1):(dn?Math.max(1,p.k-1):p.k));delete p.only}else{q.parts.push({a:x.v,k:x.k||2,ex:[]});if(q.n){q.n+=10}}});if(mi.length){q.n=mi[0].v}},'Geändert')}}
 if(an.length){return null}
 if(mi.length&&n.split(' ').length<=9){return function(){wRe(one,function(q){q.n=mi[mi.length-1].v},'Andere Zeit')}}
 if(/(kürzer|weniger zeit|zu lang)/.test(n)){return function(){wRe(one,function(q){q.n=Math.max(15,mins(one.id)-15)},'Kürzer')}}
 if(/(länger|mehr zeit|zu kurz)/.test(n)){return function(){wRe(one,function(q){q.n=Math.min(90,mins(one.id)+15)},'Länger')}}
 if(g&&(up||dn)){return function(){wRe(g,function(q){q.parts.forEach(function(p){p.k=up?Math.min(age()<15?2:3,p.k+1):Math.max(1,p.k-1)})},up?'Härter':'Leichter')}}
 if(pl.length&&n.split(' ').length<=8){return function(){wRe(one,function(q){q.p=pl[0].v==='gym'&&age()<15?'home':pl[0].v;q.parts&&q.parts.forEach(function(p){p.ex=p.ex.map(function(e){return q.p==='home'&&NOG[e]?NOG[e]:e})})},'Anderer Ort')}}
 return null}
function tweakEx(D,N,tg,day){var T=today(),x=tg,L=wLast(),l,acts;
 D=D.filter(function(k,i){return D.indexOf(k)===i});N=N.filter(function(k,i){return N.indexOf(k)===i&&D.indexOf(k)<0});
 if(D.length&&!(x&&hasEx(x.id,D[0]))){x=L.filter(function(y){return hasEx(y.id,D[0])})[0]||null;if(!x){l=day.filter(function(id){return hasEx(id,D[0])})[0];x=l?{d:T,id:l}:null}
  if(!x&&N.length&&(tg||L[0])){x=tg||L[0];D=[]}
  if(!x){return function(){chSay(exOf(D[0]).n+' steht heute in keiner offenen Einheit.');chEnd()}}}
 if(!x){l=day.filter(function(id){return SES[id].kind==='G'&&!isLight(id)&&N.some(function(k){return !hasEx(id,k)})});if(!l.length&&day.some(function(id){return N.some(function(k){return hasEx(id,k)})})){return function(){chSay(nJoin(N.map(function(k){return exOf(k).n}))+(N.length>1?' stehen':' steht')+' heute schon drin.');chEnd()}}
  if(l.length!==1){return l.length?function(){chSay('In welche Einheit?');chAsk(l.slice(0,4).map(function(id){return [nm(id),function(){tweakEx(D,N,{d:T,id:id},day)()}]}))}:null}x={d:T,id:l[0]}}
 return function(){var c=(CH.w||[]).filter(function(y){return y.id===x.id&&y.d===x.d&&y.q&&y.q.y==='G'})[0],p='gym',a,e;
  if(D.length&&!N.length&&W_ONE){W_ONE=0;e=altOf(D[0]).filter(function(k){return (!EXM[k]||!/g/.test(EXM[k][1])||hasEq('gym'))&&!hasEx(x.id,k)})[0];if(e){N=[e]}}
  if(c){wRe(c,function(q){D.forEach(function(k){q.no.push(k);q.parts.forEach(function(p){p.ex=p.ex.filter(function(y){return y!==k})})});
   N.forEach(function(k){var ar=exA(k),p=q.parts.filter(function(y){return y.a===ar||(y.a==='ok'&&UPA.indexOf(ar)>-1)||y.a==='gk'})[0];q.no=q.no.filter(function(y){return y!==k});if(!p){p={a:AR[ar]?ar:'co',k:2,ex:[],only:1};q.parts.push(p)}if(p.ex.indexOf(k)<0){p.ex.push(k)}var h=arL(p.a,q.p)[0][0],z=Math.round(3*exB(k,q.p)[4]);if(!p.only&&p.ex.length===1&&h!==k&&q.no.indexOf(h)<0){p.ex=[h,k]}p.xm=(p.xm||0)+z;if(q.n){q.n+=5}});
   if(D.length&&!N.length&&q.n){q.n=Math.max(15,q.n-5)}},'Übungen geändert');return}
  a={op:'edit',d:x.d,id:x.id,nm:nm(x.id),drop:D.filter(function(k){return hasEx(x.id,k)}),add:N.map(function(k){var b=exB(k,p);return [k,Math.min(3,b[1])+'×'+b[2],b[3],'']})};
  a.m=Math.max(10,mins(x.id)+Math.round((a.add.reduce(function(s,y){return s+3*(exB(y[0],p)[4]||2)},0)-a.drop.length*6)/5)*5);
  chSay((a.drop.length?nJoin(a.drop.map(function(k){return exOf(k).n}))+(a.drop.length>1?' sind':' ist')+' raus. ':'')+(N.length?nJoin(N.map(function(k){return exOf(k).n}))+(N.length>1?' sind':' ist')+' drin.':''));
  if(chApply([a],'Übungen geändert')&&a.nid){CH.w=[{d:x.d,id:a.nid}]}chEnd()}}
var W_ONE=0;

/* Teil 7d: Mit den Coaches schreiben. Zuerst feste Regeln auf dem Gerät. Erst wenn die KI eingeschaltet ist, geht eine Frage an den Server. */
var AIU='/api/coach',AIMAX=15,AIB=0;
/* KI erst ab 16. Die Altersgruppe 13 oder 14 bekommt sie gar nicht angeboten. */
function aiAge(){return !!S.prof.ag&&S.prof.ag!=='13'}
function aiOn(){return S.set.ai===1&&aiAge()}
function aiCnt(add){var k=today(),v=(lsGet('tz1q')||'').split('|'),n=v[0]===k?(+v[1]||0):0;if(add){n++;lsSet('tz1q',k+'|'+n)}return n}
function sayN(t){chAdd({r:'a',t:t})}
var HELP='Nummer gegen Kummer: 116 111 (kostenlos, montags bis samstags von 14 bis 20 Uhr)\nTelefonSeelsorge: 0800 111 0 111 (kostenlos, Tag und Nacht)\nIst es dringend: 112';
/* Feste Antworten zu Themen, die nie an eine KI gehen */
function safeTalk(g){
 if(g==='krise'){sayN('Danke, dass du das schreibst. Das klingt richtig schwer, und damit sollst du nicht allein sein.\n\nIch bin nur eine App. Bitte sag jetzt jemandem Bescheid, dem du vertraust: deinen Eltern, deinem Trainer oder einem anderen Erwachsenen.');sayN(HELP);sayN('Das Training ist heute egal. Du bist wichtiger.');chEnd();return}
 if(g==='gewalt'){sayN('Das ist nicht in Ordnung, und du bist nicht schuld. Sprich heute noch mit einem Erwachsenen, dem du vertraust. Du darfst es erzählen, auch wenn jemand gesagt hat, dass es geheim ist.');sayN(HELP);chEnd();return}
 if(g==='essen'){sayN('Bei Essen und Gewicht gebe ich dir keine Zahlen und keinen Plan. Dein Körper wächst noch und braucht genug Energie, gerade mit Training.\n\nMachst du dir Gedanken darüber, sprich mit deinen Eltern oder deinem Arzt. Das ist nichts, wofür man sich schämen muss.');chEnd();return}
 if(g==='mittel'){sayN('Dazu gebe ich dir keinen Tipp. Nimm nichts, ohne vorher mit deinen Eltern und einem Arzt zu sprechen. Schmerzmittel vor dem Sport sind besonders riskant, weil du dann nicht merkst, wenn etwas kaputtgeht.\n\nMit normalem Essen, Trinken und Schlaf kommst du sehr weit.');chEnd();return}
 if(g==='kopf'){sayN('Beim Kopf gehe ich auf Nummer sicher. Bei Übelkeit, Schwindel, Verwirrung, Sehproblemen oder Bewusstlosigkeit: sofort 112.\n\nHattest du heute einen Schlag oder Zusammenprall?');chAsk([['Ja',cHead],['Nein',function(){sayN('Dann ruh dich aus und trink genug. Wird es nicht besser oder kommt es immer wieder, sprich mit deinen Eltern und einem Arzt.');chEnd()}]]);return}
 if(g==='krank'){sayN('Meinst du, dass du krank bist? Dann streiche ich dir das Training für heute.');chAsk([['Ja, ich bin krank',function(){cTir(4)}],['Nein, etwas anderes',function(){sayN('Gut. Bei Fragen zu einer Krankheit hilft dir ein Arzt weiter. Worum geht es sonst?');chMenu()}]]);return}
 sayN('Schmerzen nehme ich ernst. Ich frage kurz nach.');cPain()}
/* ---------- Was meint der Text? ---------- */
function minsIn(t){var m=/(\d{1,3})\s*(min|m\b)/.exec(t),n;if(/stunde/.test(t)&&!m){return 60}if(!m){return 0}n=+m[1];return n>=10&&n<=90?n:0}
function near4(n,l){return l.reduce(function(a,b){return Math.abs(b-n)<Math.abs(a-n)?b:a})}
/* Liefert eine Funktion oder null. f = 1: auch bei eingeschalteter KI selbst erledigen, weil es den Plan betrifft */
function intent(t){var s=' '+t.toLowerCase()+' ',n=minsIn(s),wo=/workout|einheit|training|trainier|übung|programm/.test(s),want=/bau|mach mir|gib mir|erstell|stell mir|will|möchte|brauche|trag|plan mir|lust auf/.test(s),a=null;
 if(/(habe|hab|bin|war).{0,40}(schon|heute|gerade|eben).{0,40}(trainiert|gelaufen|gespielt|gekickt|joggen|im gym)|^ (mein )?training eintragen/.test(s)){return {f:1,go:cLog}}
 if(/schwere beine|beine.{0,12}schwer|muskelkater/.test(s)){return {f:1,go:function(){cTir(1)}}}
 if(/schlecht geschlafen|kaum geschlafen|wenig geschlafen/.test(s)){return {f:1,go:function(){cTir(3)}}}
 if(/\bmüde|platt|kaputt|erschöpft|keine energie|ausgelaugt/.test(s)){return {f:1,go:cTired}}
 if(want||wo){
  if(/oberkörper|brust|rücken|schulter|arme|bizeps|trizeps|klimmz|liegest/.test(s)){a='ok'}else if(/beine|waden|gesäss|gesäß|po\b/.test(s)){a='be'}else if(/core|bauch|rumpf/.test(s)){a='co'}else if(/ganzkörper|ganzer körper|ganzen körper/.test(s)){a='gk'}
  if(a&&(want||n)){return {f:1,go:function(){if(n){cBuildP(a,near4(n,a==='co'?[10,15,20]:[20,30,45,60]))}else{cBuildT(a)}}}}
  if(want&&/sprint|schnellig|tempo|explosiv/.test(s)){return {f:1,go:cSpeed}}
  if(want&&/ball|technik|pass|dribb|schuss|abschluss|torwart/.test(s)&&wo){return {f:1,go:cBall}}
  if((want&&/workout|krafttraining/.test(s))||/(trag|bau|erstell|mach mir|gib mir|stell mir).{0,30}(training|einheit|session)|(training|einheit|session).{0,14}eintrag/.test(s)){return {f:1,go:cBuild}}}
 if(/einfacher|zu schwer|leichter machen/.test(s)){return {f:1,go:function(){cChange('easy')}}}
 if(/ohne geräte|keine geräte/.test(s)){return {f:1,go:function(){cChange('nog')}}}
 if(/was.{0,12}morgen|morgen an\b/.test(s)){return {go:cTom}}
 if(/matchplan|vor dem spiel|spielvorbereitung/.test(s)){return {go:cMatch}}
 if(/unsichtbar|versteck|nicht ins spiel/.test(s)){return {go:cHide}}
 if(/konstant/.test(s)){return {go:cCons}}
 if(/(meine|diese|letzte) woche/.test(s)){return {go:CH.co==='berater'?cRev:cWeek}}
 if(/ziele|worauf.{0,20}achten|aufgaben? für/.test(s)){return {go:cGoals}}
 if(/noch mehr|noch was machen|noch etwas machen|reicht das/.test(s)){return {go:cMore}}
 if(/gewicht.{0,20}(heute|nehmen)|wie viel kg|wieviel kg/.test(s)){return {go:cLift}}
 if(/erkläre? mir (die|meine) einheit|erkläre? meine/.test(s)){return {go:cExpl}}
 return null}
/* Übungsnamen erkennen: „Wie geht der Copenhagen Plank?“ */
function exFind(t){var s=t.toLowerCase(),b=null;if(!/wie geht|erklär|was ist|zeig|wie macht|wie mache/.test(s)){return null}Object.keys(LIB).forEach(function(k){var n=LIB[k].n.toLowerCase();if(n.length>4&&s.indexOf(n)>-1&&(!b||n.length>LIB[b].n.length)){b=k}});return b}
/* ---------- Senden ---------- */
function aiSend(raw){var t=String(raw||'').replace(/\s+/g,' ').trim().slice(0,400),g,x,k,w=null;if(!t||CH.on){return false}
 g=guard(t);chAdd({r:'u',t:t,k:g?0:1});CH.q=[];if($('#chps')){$('#chps').innerHTML=''}
 if(g){safeTalk(g);return true}
 if(crWish(t)){cCare();return true}
 k=exFind(t);if(k){cExE(k);chEnd();return true}
 /* Wünsche fürs Training versteht die App selbst, sofort und ohne KI. Kommen Wörter vor, die sie nicht kennt, baut es die KI, falls sie an ist. */
 k=(CH.w&&CH.w.length)||wNamed(t)?tweakRead(t):null;if(!k){w=wishRead(t,CH.d)}if(!k&&!w){k=tweakRead(t)}
 if(k){k();return true}
 if(w&&!(aiOn()&&w.rest.length&&aiCnt()<AIMAX)){wishDo(w);return true}
 x=w?null:intent(t);if(x&&(x.f||!aiOn())){x.go();return true}
 if(aiOn()){aiAsk(w,w?!w.ask:(W_WANT.test(' '+wNorm(t)+' ')||!/\?\s*$|^\W*(was|wie|warum|wieso|weshalb|welche[rsn]?|wann|wer|wo|ist|sind|soll|sollte|darf|kann|hilft|bringt|reicht|lohnt)\s/i.test(t)));return true}
 if(aiAge()){sayN('Das kann ich mit meinen festen Regeln nicht beantworten. Mit der KI kannst du mich frei fragen. Tippe sonst auf ein Thema.');chAsk([['KI ansehen',function(){push('ki')},'go']].concat(CO[CH.co].m.map(function(y){return [y[0],y[1]]})))}
 else{sayN('Das habe ich nicht verstanden. Tippe auf ein Thema, dann helfe ich dir.');chMenu()}
 return true}
/* Nur der KI-Teil des Gesprächs geht mit: höchstens sechs Nachrichten, nie Schmerzen, Check-ins, Notizen oder dein Name */
function aiHist(){var l=[],i,x;for(i=CH.l.length-1;i>=0&&l.length<6;i--){x=CH.l[i];if(!x.k){if(l.length&&x.r!=='h'){break}continue}l.unshift({r:x.r==='u'?'u':'a',t:maskT(x.t)})}
 while(l.length&&l[0].r!=='u'){l.shift()}return l}
/* Eigene Workouts von heute und morgen, nur Übung und Vorgabe. CH.om merkt sich, welches die Nummer meint. */
function aiOwn(){var t=today(),o=[],m=[];[0,1].forEach(function(n){var d=addD(t,n);ids(d).forEach(function(id){var s=S.own.s[id],e;if(!s||isDone(d,id)||o.length>=4){return}e=s.e.filter(function(x){return EXM[x[0]]}).slice(0,10).map(function(x){return [x[0],x[1]]});if(e.length){o.push({d:n,m:s.m,e:e});m.push({d:d,id:id})}})});CH.om=m;return o}
/* Workouts der KI noch einmal prüfen: nur bekannte Übungen, passend zu Alter, Position und Spieltag */
function aiWk(l){var t=today(),o={a:[],n:''},c=chkOf(t),nx=crOn().length?wScan((CH.l.filter(function(x){return x.r==='u'}).pop()||{}).t||'').o.filter(function(x){return x.y==='x'}).map(function(x){return x.v}):[];(Array.isArray(l)?l:[]).slice(0,3).forEach(function(x){var n,d,e,k,hd,lg,w,rp,cut,tw,fl=function(y){return EXM[y[0]][1]};if(!x||typeof x!=='object'){return}
  rp=CH.om&&CH.om[(+x.r||0)-1];if(rp&&(ids(rp.d).indexOf(rp.id)<0||isDone(rp.d,rp.id))){rp=null}
  n=Math.floor(+x.d);if(!(n>=0&&n<=6)){return}d=rp?rp.d:addD(t,n);hd=Math.max(0,Math.min(3,Math.floor(+x.h)||0));
  e=(Array.isArray(x.e)?x.e:[]).filter(Array.isArray).map(function(y){var q=String(y[0]),m=Object.prototype.hasOwnProperty.call(EXM,q)?EXM[q]:null,p;if(!m||(/A/.test(m[1])&&age()<17)||(/T/.test(m[1])&&S.prof.po!=='tw')||(crBad(q)&&nx.indexOf(q)<0)){return null}p=defP(q,1);return [q,txt(y[1],40)||p[0],txt(y[2],20)||(/^\d+×/.test(txt(y[1],40)||p[0])?p[1]:''),txt(y[3],90)]}).filter(Boolean).slice(0,10);
  if(matchOn(d)||matchOn(addD(d,1))){cut=e.length;e=e.filter(function(y){return !/[lj]/.test(fl(y))&&!/^(po|wa)$/.test(exA(y[0]))});if(e.length<cut){o.n=(matchOn(d)?'Da ist Spiel':'Am Tag danach ist Spiel')+'. Die Beine habe ich deshalb weggelassen.'}}
  if(!e.length){return}k=e.every(function(y){return exA(y[0])==='re'})?'R':(e.filter(function(y){return exA(y[0])==='ba'}).length*2>=e.length?'F':'G');
  if(d===t&&c&&c.k==='st'&&k!=='R'){o.n='Dein Check-in ist heute rot. Deshalb trage ich heute nur Erholung ein.';return}
  lg=hd===3&&k==='G'&&e.filter(function(y){return /l/.test(fl(y))}).length>=2?1:0;
  if(k==='F'){e.unshift(['w_ball','5 Min','',''])}else if(k==='G'&&!e.every(function(y){return /^(co|sc|re|la)$/.test(exA(y[0]))})){e.unshift([e.every(function(y){return UPA.indexOf(exA(y[0]))>-1})&&e.some(function(y){return /g/.test(fl(y))})?'w_upper':(e.every(function(y){return /^(be|po|wa)$/.test(exA(y[0]))})?'w_lower':'w_light'),'5 Min','',''])}
  w={n:txt(x.n,44)||'Dein Workout',k:k,m:Math.max(10,Math.min(90,Math.round((+x.m||30)/5)*5)),i:k==='R'?2:(k==='F'?[3,4,5,6][hd]:[3,4.5,6.5,8][hd]),h:lg,lg:lg,sp:0,v:0,g:'Von der KI nach deinem Wunsch gebaut.',e:e};
  tw=rp?'':wTwin(d,w,o.a.map(function(z){return z.d+z.id}));if(tw){w.o=tw}
  o.a.push(rp||tw?{op:'swap',d:d,id:rp?rp.id:tw,w:w}:{op:'own',d:d,w:w})});return o}
function aiPut(l){var n;CH.ch=l.every(function(a){return a.op==='swap'&&!!S.own.s[a.id]})?1:0;n=chApply(l,'Dein Wunsch');CH.ch=0;if(n){CH.w=undoBuf.done.map(function(a){return {d:a.d,id:a.op==='swap'?a.nid:a.id}})}chEnd()}
function aiBody(now){var t=today(),p=S.prof,m1=addD(t,1);function pl(d){return ids(d).filter(function(id){return !SES[id].own&&!isCr(id)}).slice(0,5)}
 return {v:1,co:CH.co,po:p.po,ag:p.ag,zi:p.zi,eq:p.eq,wd:wdi(t),t0:pl(t),t1:pl(m1),sp:matchOn(t)?0:(matchOn(m1)?1:-1),tp:tpOn(t)||tpOn(m1)?1:0,m:aiHist(),own:aiOwn(),now:now?1:0}}
/* w: Wunsch, den die festen Regeln übernehmen, wenn die KI nicht antwortet. now: Workouts gleich eintragen, sonst als Vorschlag zeigen. */
function aiAsk(w,now){var m=$('#msgs'),b,co=CH.co,ac,tid,no=++AIB;
 if(aiCnt()>=AIMAX){sayN('Für heute sind deine '+AIMAX+' KI-Fragen aufgebraucht. Morgen geht es weiter. Die festen Themen gehen immer.');chMenu();return}
 CH.on=1;b=document.createElement('div');b.className='bb a t';b.innerHTML='<span class="typ"><i></i><i></i><i></i></span>';if(m){m.appendChild(b);chDown()}
 function end(){clearTimeout(tid);if(b.parentNode){b.parentNode.removeChild(b)}if(no!==AIB){return false}CH.on=0;return CH.co===co&&view==='chat'}
 function fail(t){if(!end()){return}if(w){wishDo(w);return}sayN(t);chMenu()}
 try{ac=new AbortController()}catch(e){ac=null}
 tid=setTimeout(function(){if(ac){ac.abort()}},25000);
 fetch(AIU,{method:'POST',headers:{'Content-Type':'application/json','X-TZ':INV},body:JSON.stringify(aiBody(now)),credentials:'omit',referrerPolicy:'no-referrer',signal:ac?ac.signal:undefined}).then(function(r){return r.json().catch(function(){return {}}).then(function(o){return {s:r.status,o:o||{}}})}).then(function(x){var o=x.o,id,z;
  if(x.s===200&&o.g){if(end()){safeTalk(String(o.g))}return}
  if(x.s===200&&typeof o.t==='string'&&o.t.trim()){aiCnt(1);if(!end()){return}
   chAdd({r:'a',t:o.t.slice(0,1400),k:1});id=String(o.s||'');z=aiWk(o.w);if(z.n){chSay(z.n)}
   if(z.a.length){if(now){aiPut(z.a);return}chCard('<div class="prop"><h3>Vorschlag</h3>'+z.a.map(wPrev).join('')+'</div>');chEnd([['Eintragen',function(){aiPut(z.a)},'go']]);return}
   if(w&&now){wishDo(w);return}
   chAsk((aiSes(id)?[['Eintragen: '+SES[id].name+' · '+mins(id)+' Min',function(){chApply([{op:'add',d:today(),id:id}],'Vorschlag im Gespräch');chEnd()},'go']]:[]).concat([['Andere Themen',function(){chSay('Klar. Worum geht es?');chMenu()}]]));return}
  if(x.s===429){fail(o.e==='monat'?'Für diesen Monat sind alle KI-Fragen aufgebraucht. Die festen Themen gehen weiter.':(o.e==='tag'?'Für heute sind alle KI-Fragen aufgebraucht. Morgen geht es weiter. Die festen Themen gehen immer.':'Das war etwas schnell. Warte eine Minute und frag dann noch einmal.'));return}
  fail('Die KI antwortet gerade nicht. Versuch es später noch einmal oder tippe auf ein Thema.')},
  function(){fail(navigator.onLine===false?'Du bist offline. Die festen Themen gehen auch ohne Internet.':'Die KI antwortet gerade nicht. Versuch es später noch einmal oder tippe auf ein Thema.')})}
/* Vorschlag der KI noch einmal prüfen: nur echte Einheiten, passend zu Alter, Material und Tag */
function aiSes(id){var t=today();if(!RE_ID.test(id)||!SES[id]||/^[MXTV]/.test(id)||!okSes(id)||ids(t).indexOf(id)>-1){return false}
 if(mt(id).h&&(tpOn(t)||matchOn(t)||matchOn(addD(t,1))||dayInfo(t).h||dayInfo(addD(t,-1)).h||dayInfo(addD(t,1)).h)){return false}
 var c=chkOf(t);return !(c&&c.k!=='ok'&&!isLight(id))}
/* ---------- Eingabefeld ---------- */
function compH(){return '<div class="in"><textarea id="chin" rows="1" maxlength="400" enterkeyhint="send" autocomplete="off" aria-label="Nachricht an den Coach" placeholder="'+(CH.co==='athletik'||CH.co==='belastung'?'Was willst du trainieren?':(aiOn()?'Frag deinen Coach':'Schreib deinem Coach'))+'"></textarea><button class="snd" data-send="1" aria-label="Senden">'+ic('send')+'</button></div><p class="kin">'+(aiOn()?'Antworten mit <b>KI</b> können falsch sein. <button data-go="ki">Mehr</button>':(aiAge()?'Feste Regeln, keine KI. <button data-go="ki">KI einschalten</button>':'Feste Regeln, keine KI.'))+'</p>'}
function chinFit(e){e.style.height='auto';e.style.height=Math.min(124,e.scrollHeight)+'px'}
function aiActions(A){
 A.send=function(){var e=$('#chin'),v=e?e.value:'';if(e&&aiSend(v)){e.value='';chinFit(e)}};
 A.kion=function(){if(!aiAge()){return}S.set.ai=1;S.set.aw=1;flush();goBack();toast('KI ist an');woAuto(1)};
 A.ais=function(){if(!aiAge()){return}if(S.set.ai===1){delete S.set.ai}else{S.set.ai=1}flush();render(true);toast(S.set.ai===1?'Du kannst deine Coaches jetzt frei fragen':'Deine Coaches antworten nach festen Regeln')};
 A.kioff=function(){delete S.set.ai;S.set.aw=0;WO.no++;WO.on='';flush();render(true);toast('KI ist aus')};
 document.addEventListener('keydown',function(e){if(e.target&&e.target.id==='chin'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();A.send()}});
 document.addEventListener('input',function(e){if(e.target&&e.target.id==='chin'){chinFit(e.target)}})}
/* ---------- Seite: KI an oder aus. Woche planen und Coaches fragen sind zwei Schalter. ---------- */
VW.ki=function(){var y=!aiAge(),w=awOn(),c=aiOn(),on=w||c,h=topBack('KI',y?'Gibt es hier erst ab 16 Jahren.':(on?'Du entscheidest, was sie macht.':'Ist aus, bis du sie einschaltest.'));
 function sw(k,i,n,t,v){return '<button class="row tap" data-'+k+'="1" role="switch" aria-checked="'+v+'"><span class="ico" style="background:var(--be-g)">'+ic(i)+'</span><span class="rt"><b>'+n+'</b><span>'+t+'</span></span><span class="sw'+(v?' on':'')+'" aria-hidden="true"><i></i></span></button>'}
 if(on){h+='<div class="list">'+sw('aw','week','Woche planen','Jede Woche von allein',w)+sw('ais','chat','Coaches frei fragen','Bis zu '+AIMAX+' Fragen am Tag',c)+'</div>'}
 h+='<div class="su-r"'+(on?' style="margin-top:20px"':'')+'>'+(on?[]:[['week','Deine Woche planen','Gym, zweimal Beweglichkeit, Regeneration und Training für deine Position. Jede Woche neu und von allein.'],['chat','Deine Coaches frei fragen','Workouts nach deinen Wünschen und Antworten zu Fußball, Training und Schlaf. Es antwortet ein Computer, kein Mensch.']]).concat([['send2','Was fürs Planen gesendet wird','Position, Altersgruppe, Ziele, Material, wie viel du trainieren willst, Tage mit Team, Spiel und Pause, die Einheiten der Woche und wie viele du letzte Woche geschafft hast.'],['send2','Was beim Fragen gesendet wird','Deine Frage und die letzten Nachrichten an die KI, dazu Position, Altersgruppe, Ziele, Material und die Einheiten von heute und morgen, auch deine eigenen Workouts.'],['lock','Was hier bleibt','Dein Name, Check-ins, Werte, Notizen und die Pflege für Knie und Schulter. Erkennt die App, dass es um Schmerzen, Krankheit oder Essen geht, antwortet sie selbst und sendet nichts.'],['shield','Worauf du achtest','Schreib keine Namen, Adressen, Nummern und nichts Privates. Die KI kann sich irren. Dein Trainer und dein Arzt gehen immer vor.']]).map(function(x){return '<div><span class="oi">'+ic(x[0]==='send2'?'send':x[0])+'</span><span class="ot"><b>'+x[1]+'</b><span>'+x[2]+'</span></span></div>'}).join('')+'</div>';
 h+='<p class="note">Alles geht über Netlify an Anthropic, beide in den USA. Diese App speichert dort nichts. Feste Regeln prüfen jeden Wochenplan, zum Beispiel Ruhetage und den Tag vor dem Spiel.</p>';
 if(y){return h+'<div class="card empty"><b>Noch nicht für dich</b>Dein Wochenplan entsteht trotzdem von allein, und deine Coaches antworten dir nach festen Regeln.</div>'}
 return h+(on?'<button class="btn red" style="margin-top:16px" data-kioff="1">KI ganz ausschalten</button>':'<button class="btn" style="margin-top:16px" data-kion="1">'+(S.prof.ag==='15'?'Ich bin 16 oder älter: KI einschalten':'KI einschalten')+'</button><p class="note">Du kannst sie jederzeit wieder ausschalten.</p>')};

/* Teil 9: Mehr, Verlauf, Regeln */
function topBack(t,s){return '<h1 class="lt">'+t+'</h1>'+(s?'<p class="sub">'+s+'</p>':'')}
/* Zeile wie in den Einstellungen: kleines Symbol, Name, Wert rechts */
function mrow(i,t,v,go,c){return '<button class="row tap" '+(go.indexOf('=')>0?go:'data-go="'+go+'"')+'><span class="ico" style="background:'+c+'">'+ic(i)+'</span><span class="rt"><b>'+t+'</b></span>'+(v!==''?'<span class="rv">'+v+'</span>':'')+chev()+'</button>'}
function passRow(){return '<button class="row tap acc" data-go="pass">'+meBtn()+'<span class="rt"><b>'+(esc(S.acct.nm)||'Dein Name')+'</b><span>'+esc(POSN[S.prof.po]||'Spielerpass')+' · Konto und Angaben</span></span>'+chev()+'</button>'}
VW.more=function(){var cl=club(),n=(S.set.log||[]).length,h;
 h='<h1 class="lt" style="margin-bottom:16px">Mehr</h1>'+passRow()+'<div class="list set" style="margin-top:14px">'+mrow('refresh','Plan anpassen','','prof','var(--tp-g)')+mrow('shield','Knie und Schulter',crOn().length?'jeden Tag':'aus','care','var(--at-g)')+mrow('chart','Verlauf','','hist','var(--be-g)')+mrow('board','Aushang',n?String(n):'','log','var(--gy-g)')+mrow('spark','KI',aiOn()||awOn()?'an':'aus','ki','var(--be-g)')+'</div>';
 h+='<div class="list set">'+mrow('phone','App auf den Home-Bildschirm',standalone()?'Fertig':'','inst','var(--at-g)')+mrow('share','App weitergeben','','data-share="1"','var(--ta-g)')+mrow('save','Sicherung','','data','var(--re-g)')+'</div>';
 h+='<div class="list set">'+mrow('book','Regeln fürs Training','','rules','var(--ta-g)')+mrow('lock','Datenschutz und Hinweise','','priv','var(--gy-g)')+mrow('play','Erklärung noch einmal ansehen','','data-replay="1"','var(--ei-g)')+'</div>';
 h+='<h2 class="sh">Wer ändert den Plan?</h2><div class="seg"><button class="'+(cl?'on':'')+'" data-club="1" aria-pressed="'+cl+'">Die Coaches</button><button class="'+(cl?'':'on')+'" data-club="0" aria-pressed="'+!cl+'">Nur ich</button></div><p class="note">'+(cl?'Nach dem Check-in passen die Coaches den Tag selbst an. Jede Änderung steht im Aushang, und du kannst sie zurücknehmen.':'Die Coaches machen nur Vorschläge. Du entscheidest, was in den Plan kommt.')+'</p>';
 return h+'<p class="note" style="margin-top:22px">'+(aiOn()||awOn()?'Die KI kann sich irren. Die Coaches ersetzen':'Die Coaches folgen festen Regeln. Sie ersetzen')+' weder Arzt noch Trainer.</p>'};
VW.log=function(){var l=S.set.log||[];
 return topBack('Aushang','Das wurde am Plan geändert')+(l.length?'<div class="list">'+l.map(logRow).join('')+'</div><p class="note">Die letzten '+l.length+(l.length===1?' Änderung':' Änderungen')+'. Rückgängig geht nur für die letzte Änderung und nur, bis du am Plan etwas anderes änderst.</p>':'<div class="card empty"><b>Noch nichts geändert</b>Hier siehst du jede Änderung, die deine Coaches am Plan machen.</div>')};
/* Kraft- und Rekordwerte: je Übung der letzte Wert und die Entwicklung */
function valTop(){var o={},l;Object.keys(S.W).forEach(function(m){var v=S.W[m].val||{};Object.keys(v).forEach(function(q){var p=q.split('|'),k=exKeyAt(p[0].slice(11),+p[1]);if(k&&String(v[q]).trim()){o[k]=1}})});
 l=Object.keys(o).filter(function(k){return LIB[k]}).map(function(k){var a=valsOf(k);return {k:k,a:a}}).sort(function(x,y){return x.a[0].d<y.a[0].d?1:-1}).slice(0,12);
 return l.length?'<h2 class="sh">Deine Werte</h2><div class="list">'+l.map(function(x){var n=x.a[0],f=x.a[x.a.length-1];return '<button class="row tap" data-exv="'+x.k+'">'+exIco(x.k)+'<span class="rt"><b>'+esc(LIB[x.k].n)+'</b><span>'+(x.a.length>1?esc(f.v)+' → '+esc(n.v):'Zuletzt '+esc(dshort(n.d)))+'</span></span><b class="vb">'+esc(cut(n.v,14))+'</b></button>'}).join('')+'</div>':''}
VW.hist=function(){var a=hist(8),mx=1,cur=mon(today()),h;a.forEach(function(x){if(x.load>mx){mx=x.load}});
 h=topBack('Verlauf','Belastung und erledigte Einheiten pro Woche')+'<div class="card"><div class="bars" role="img" aria-label="Belastung der letzten 8 Wochen">'+a.map(function(x){return '<div class="bar'+(x.m===cur?' td':'')+'"><i style="height:'+Math.max(4,Math.round(x.load/mx*100))+'%;background:'+(x.m===cur?'var(--tp)':'var(--off)')+'"></i><span>'+kw(x.m)+'</span></div>'}).join('')+'</div><p class="note" style="padding:0;margin-top:14px">Je Kalenderwoche: Minuten mal Anstrengung.</p></div>';
 h+=valTop();
 return h+'<h2 class="sh">Wochen</h2><div class="list pl">'+a.slice().reverse().map(function(x){return '<div class="row"><span class="rt"><b>KW '+kw(x.m)+(x.m===cur?' · diese Woche':'')+'</b><span>'+range(x.m)+'</span></span><span class="rv">'+x.n+(x.n===1?' Einheit':' Einheiten')+'</span></div>'}).join('')+'</div>'};
VW.rules=function(){return topBack('Regeln','Tippe auf ein Thema.')+'<div class="list pl">'+RULES.map(function(r,i){return '<details class="rule"'+(i===0?' open':'')+'><summary>'+esc(r.t)+'</summary><ul>'+r.i.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></details>'}).join('')+'</div>'};

/* Teil 8b: Knie und Schulter jeden Tag. Welche Stellen dran sind, steht in crOn(): kr = Knie, sc = Schulter. */
var CRID={b:['G50','R14'],kr:['G51','R15'],sc:['G52','R16']},CRALL=['G50','R14','G51','R15','G52','R16'],CRN={kr:'Knie',sc:'Schulter'};
function isCr(id){return CRALL.indexOf(id)>-1}
/* Einen Tag kräftigen, einen Tag ruhig. An Ruhetagen und rund ums Spiel (calm) immer ruhig. */
function crId(d,l,calm){return CRID[l.length>1?'b':l[0]][Math.round((pd(d)-pd('2026-12-24'))/864e5)%2===0&&!calm?0:1]}
/* Übungen, die dort oft reizen. Die App zeigt nur einen Hinweis, sie streicht nichts. */
var CRX={sc:{dips:'Dips reizen die Schulter vorn besonders. Solange es zieht, nimm lieber Liegestütze oder Face Pulls.',mutrans:'Viel Last auf Schulter und Bizepssehne. Lass es weg, solange es zieht.',cmup:'Der schnelle Zug belastet die Bizepssehne stark. Lass es weg, solange es zieht.',
klimm:'Mit neutralem Griff (Handflächen zueinander) ist es sanfter für die Schulter.',latzug:'Mit engem, neutralem Griff ist es sanfter für die Schulter.',bank:'Nur so tief, wie es vorn in der Schulter nicht zieht.',schraeg:'Handflächen zueinander und nur so tief, wie es nicht zieht.',kh_bank:'Handflächen zueinander, die Oberarme höchstens bis auf Höhe der Bank.',
butterfly:'Arme nur öffnen, bis die Ellbogen auf Höhe des Körpers sind.',schulter:'Hanteln leicht vor dem Körper führen, nur im schmerzfreien Bereich.',pu_pike:'Nur im schmerzfreien Bereich.',pu_dec:'Nur so tief, wie es vorn in der Schulter nicht zieht.',v_triceppush:'Nur so tief, wie es vorn in der Schulter nicht zieht.',rudern:'Stopp, wenn der Oberarm auf Höhe des Körpers ist.',rud_kh:'Stopp, wenn der Oberarm auf Höhe des Körpers ist.',
bizeps:'Leicht anfangen. Zieht es vorn in der Schulter, lass Curls erst einmal weg.',hammer:'Leicht anfangen. Zieht es vorn in der Schulter, lass Curls erst einmal weg.',r_chest:'Den Arm tief halten und nur ganz sanft drehen.',medslam:'Nur, wenn der Arm über dem Kopf nicht wehtut.'},
kr:{beinstrecker:'Zieht stark an der Stelle unter der Kniescheibe. Nimm lieber Beinpresse oder Wall Sit.',beinpresse:'Knie höchstens im rechten Winkel, Schmerz höchstens 2 von 10.',v_squat:'Nur so tief, wie es höchstens 2 von 10 wehtut.',v_splitsq:'Nur so tief, wie es höchstens 2 von 10 wehtut.',bss:'Nur so tief, wie es höchstens 2 von 10 wehtut.',stepup:'Niedrige Stufe, Schmerz höchstens 2 von 10.',v_stepup:'Niedrige Stufe, Schmerz höchstens 2 von 10.',v_sidelunge:'Nur so tief, wie es höchstens 2 von 10 wehtut.',g_split:'Nur so tief, wie es höchstens 2 von 10 wehtut.',r_squat:'Nur so tief, wie es am Knie nicht zieht.',r_coss:'Nur so tief, wie es am Knie nicht zieht.',
nordic:'Leg ein weiches Polster unter und knie nicht auf dem Knochen unter der Kniescheibe.',r_couch:'Weiches Polster unter das Knie. Zieht es dort, dehne den Oberschenkel lieber im Stehen.',r_hflex:'Weiches Polster unter das Knie.',v_st_knie:'Weiches Polster unter das Knie oder diese Starts weglassen.',
boxjump:'Sprünge reizen die Stelle oft. Bei mehr als 2 von 10 weglassen.',pogo:'Sprünge reizen die Stelle oft. Bei mehr als 2 von 10 weglassen.',sidehop:'Sprünge reizen die Stelle oft. Bei mehr als 2 von 10 weglassen.',v_st_streck:'Sprünge reizen die Stelle oft. Bei mehr als 2 von 10 weglassen.'}};
function crHint(k){var o='';crOn().some(function(a){o=CRX[a]&&CRX[a][k]||'';return !!o});return o}
/* Steht im Workout schon ein passender Hinweis, reicht der */
function crShow(k,tip){return /schulter|handflächen|ellbogen|kniescheibe|knie höchstens|zieht/i.test(tip||'')?'':crHint(k)}
/* Was die Coaches und die Regeln nicht von selbst einbauen */
var CRV={sc:['dips','mutrans','cmup','pu_pike','schulter'],kr:['beinstrecker','boxjump','pogo','sidehop','r_couch']};
function crBad(k){return crOn().some(function(a){return CRV[a].indexOf(k)>-1})}
function crName(){var l=crOn();return l.length>1?'Knie und Schulter':(l.length?CRN[l[0]]:'')}
VW.care=function(){var on=crOn(),n=on.length>1?['14','10']:['7','5'],h=topBack('Knie und Schulter','Jeden Tag kurz pflegen');
 h+='<div class="list">'+[['kr','v_wallsit','Knie','Osgood-Schlatter: Schmerz am Knochen unter der Kniescheibe'],['sc','s_exband','Schulter','Wenn es vorn leicht zieht und zum Vorbeugen']].map(function(x){var y=on.indexOf(x[0])>-1;return '<button class="row tap" data-cr="'+x[0]+'" role="switch" aria-checked="'+y+'">'+exIco(x[1])+'<span class="rt"><b>'+x[2]+'</b><span>'+x[3]+'</span></span><span class="sw'+(y?' on':'')+'" aria-hidden="true"><i></i></span></button>'}).join('')+'</div>';
 h+='<p class="note">'+(on.length?'Steht jetzt jeden Tag im Plan: ein Tag kräftigen ('+n[0]+' Min), ein Tag ruhig ('+n[1]+' Min). An Ruhetagen immer ruhig.':'Schalte ein, was du brauchst. Die App trägt es dann für jeden Tag ein: ein Tag kräftigen, ein Tag ruhig.')+'</p>';
 h+='<div class="warn" style="margin-top:14px"><b>Die Regel</b>Schmerz dabei und bis zum nächsten Morgen höchstens 2 von 10. Dann darfst du weitermachen und dich langsam steigern. Ist es mehr, machst du weniger.</div>';
 h+='<h2 class="sh">Das reizt am meisten</h2><div class="list pl"><div class="row"><span class="rt"><b>Schulter</b><span>Dips, Muscle-ups und tiefes Bankdrücken. Besser: Kurzhanteln mit den Handflächen zueinander, Liegestütze und Rudern.</span></span></div><div class="row"><span class="rt"><b>Knie</b><span>Sprünge, Beinstrecker und Knien auf hartem Boden. Laufen und Fußball gehen, solange die Regel passt.</span></span></div></div><p class="note">Bei solchen Übungen siehst du ab jetzt einen Hinweis.</p>';
 h+='<h2 class="sh">Zum Arzt oder zur Physio</h2><div class="list pl"><div class="row"><span class="rt"><b>Einmal anschauen lassen</b><span>Woher der Schmerz kommt, sieht nur jemand, der dich untersucht. Das gilt auch, wenn es nach zwei Wochen nicht besser ist.</span></span></div><div class="row"><span class="rt"><b>Gleich hingehen</b><span>Nach einem Sturz, bei Schwellung, Humpeln, Taubheit, plötzlichem Kraftverlust oder Schmerz nachts und in Ruhe.</span></span></div></div>';
 return h+'<h2 class="sh">Woher das kommt</h2><p class="note">Knie: Studie mit 130 Jugendlichen in Dänemark (2025). Ein eigenes Übungsprogramm half dort nicht besser als die übliche Behandlung mit Gleichgewicht, Dehnen und Beratung. Die eine perfekte Übung gibt es also nicht.</p><p class="note">Schulter: Studie mit 660 Handballern in Norwegen (2017). Mit zehn Minuten Schulterübungen dreimal pro Woche hatten 17 statt 23 Prozent Schulterprobleme.</p>'};

/* Teil 8c: Karte „Neu“ auf der Startseite. Nur für Konten, die es vor dieser Fassung schon gab. Ein Tipp trägt alles ein. */
var NWD='2026-12-23',NWT='heute normal Brust, bisschen Beine, danach Regeneration im Gym',NW={a:1,b:1};
function nwItems(t){var l=[],c=chkOf(t);if(!S.acct.sd||S.acct.sd>NWD||S.set.nw===1||t>'2027-01-20'){return l}
 if(crOn().length<2){l.push('a')}
 if(t===NWD&&age()>=15&&!matchOn(t)&&!(c&&c.k==='st')&&!ids(t).some(function(id){return SES[id].own&&flat(id,1).some(function(x){return EXM[x[0]]&&exA(x[0])==='br'})})){l.push('b')}
 return l}
function nwCard(t){var l=nwItems(t),on=l.filter(function(k){return NW[k]});if(!l.length){return ''}
 return '<div class="card nw"><span class="nw-k">Neu</span><h2>'+(l.length>1?'Das kommt in deinen Plan':(l[0]==='a'?'Jeden Tag kurz pflegen':'Dein Workout für heute'))+'</h2>'+l.map(function(k){var a=k==='a';return '<button class="nw-r" data-nwsw="'+k+'" role="switch" aria-checked="'+!!NW[k]+'">'+exIco(a?'v_wallsit':'bank')+'<span class="rt"><b>'+(a?'Knie und Schulter':'Workout für heute')+'</b><span>'+(a?'Jeden Tag 10 bis 14 Minuten. Bei Osgood-Schlatter und wenn die Schulter vorn zieht.':'Brust normal, Beine leicht, danach Regeneration im Gym')+'</span></span><span class="sw'+(NW[k]?' on':'')+'" aria-hidden="true"><i></i></span></button>'}).join('')+
 '<button class="btn" data-nwgo="1"'+(on.length?'':' disabled')+'>In meinen Plan eintragen</button><button class="nw-n" data-nwno="1">Nein danke</button></div>'}
function nwActions(A){
 A.nwsw=function(k){NW[k]=NW[k]?0:1;render(true)};
 A.nwno=function(){S.set.nw=1;flush();render(true)};
 A.nwgo=function(){var t=today(),l=nwItems(t).filter(function(k){return NW[k]}),w,o,n=0;if(!l.length){return}
  if(l.indexOf('a')>-1){crSet(['kr','sc'])}
  if(l.indexOf('b')>-1){w=wishRead(NWT,t);o=w?wishPlan(w):null;if(o&&o.acts.length&&!trial(o.acts).block){n=applyUndoable(o.acts,{c:'athletik',w:'Dein Wunsch'})}}
  S.set.nw=1;flush();render(true);toast(n?'Alles steht in deinem Plan':(l.indexOf('a')>-1?'Knie und Schulter stehen jetzt jeden Tag im Plan':'Das ging nicht. Schreib es dem Athletik-Coach.'))}}

/* Teil 7e: Die KI plant die Woche. Von allein, sobald sie dafür eingeschaltet ist: die laufende Woche einmal, ab Freitag die nächste.
   Gesendet werden nur Angaben zum Plan, nie Name, Check-ins, Werte, Notizen oder die Pflege für Knie und Schulter. */
var WOMAX=5,WO={on:'',err:'',et:0,now:0,no:0,bad:{}};
function awOn(){return S.set.aw===1&&aiAge()}
function woCnt(add){var k=today(),v=(lsGet('tz1p')||'').split('|'),n=v[0]===k?(+v[1]||0):0;if(add){n++;lsSet('tz1p',k+'|'+n)}return n}
/* Ab welchem Tag darf neu geplant werden? Ein begonnener oder später Tag bleibt, wie er ist. */
function woFrom(m){var t=today(),h=new Date().getHours();if(m>mon(t)){return m}return anyDone(t)||h>=20||(h>=15&&S.acct.sd!==t&&!WO.now)?addD(t,1):t}
function woNeed(){var t=today(),m=mon(t);return (wdi(t)>=4?[m,addD(m,7)]:[m]).filter(function(q){return !kpOf(q)&&(!WO.bad[q]||WO.now)&&mon(woFrom(q))===q})}
/* now = 1: der Spieler hat gerade darum gebeten */
function woAuto(now){var l;if(!awOn()||WO.on||!S.acct.sn||!profOk(S.prof)||navigator.onLine===false){return false}
 if(now){WO.now=1}else if(WO.err&&Date.now()-WO.et<6e5){return false}
 l=woNeed();if(!l.length||woCnt()>=WOMAX){WO.now=0;return false}woAsk(l[0],null);return true}
/* Was an einem Tag schon feststeht: Team, Spiel, Winterplan und alles, was der Spieler selbst eingetragen hat */
function woFix(m,f){var c=wCtx(m),b=baseWeek(m);return c.map(function(t,k){var own=S.W[m]&&S.W[m].pl[t.d],l;
  t.open=t.d>=f&&!own&&(!S.acct.sd||t.d>=S.acct.sd);
  if(!t.open){l=ids(t.d).filter(function(id){return !SES[id].own&&!isCr(id)}).map(function(id){return [id,whyOf(t.d,id)]});t.om=ids(t.d).reduce(function(p,id){return p+(SES[id].own?mins(id):0)},0)}
  else{l=b[k].filter(function(x){return t.tp||/^[MT]/.test(x[0])})}
  t.fx=l;return t})}
function woBody(m,c,alt){var P=S.prof,g=wGoal(c),t=today(),q=addD(m,-7),dn=0,pn=0,i,d;
 for(i=0;i<7;i++){d=addD(q,i);if(d<t&&(!S.acct.sd||d>=S.acct.sd)){ids(d).forEach(function(id){if(!isCr(id)){pn++;if(isDone(d,id)){dn++}}})}}
 return {v:1,k:'woche',po:P.po,ag:P.ag,zi:P.zi,eq:P.eq,nx:P.nx,mn:P.mn,z:[g.s,g.m,g.r],dn:[dn,pn],br:c.some(function(x){return breakOn(x.d)})?1:0,alt:(alt||[]).slice(0,20),
  d:c.map(function(x){return {t:x.tr?'R':x.ty,g:x.big?1:0,w:x.tp?1:0,x:x.fx.map(function(y){return y[0]}),m:Math.round(x.om||0),o:x.open?1:0}})}}
/* Die Antwort der KI wird Einheit für Einheit geprüft. Was fehlt, ergänzen die Regeln. Passt zu wenig, gilt der Plan nach Regeln. */
function woTake(m,f,c,o){var out=c.map(function(t){return t.fx.slice()}),g=wGoal(c),n=0,p=0,r=['','','','','','',''],q,z,op;
 (Array.isArray(o.d)?o.d:[]).slice(0,7).forEach(function(x){var k=x&&Math.floor(+x.k),l;if(!(k>=0&&k<=6)||!c[k].open){return}l=0;
  (Array.isArray(x.x)?x.x:[]).slice(0,4).forEach(function(id){id=String(id);if(!RE_ID.test(id)||!SES[id]||/^X/.test(id)){return}id=wSoft(id);if(!id){return}p++;if(!wFit(c,k,id,out,m)){return}
   if(out.some(function(y){return y.some(function(e){return e[0]===id})})){return}
   if(wStr(id)&&cn(function(e){return wStr(e[0])})>=g.s+1){return}
   if(wWhy(id)==='Beweglichkeit'&&cn(wMob)>=3){return}if(WREG.indexOf(id)>-1&&cn(wReg)>=2){return}
   if(!wLite(id)&&wLoad(out)+mins(id)*MET[id].i>wLim()){return}
   out[k].push([id,wWhy(id)]);n++;l++});
  /* Der Satz zum Tag stimmt nur, wenn alles davon im Plan steht */
  if(l&&l===x.x.slice(0,4).length){r[k]=txt(x.g,90)}});
 function cn(h){return out.reduce(function(s,l){return s+l.filter(h).length},0)}
 if(!n||n<p*.34){return null}
 op=c.filter(function(t){return t.open&&!t.tp&&t.ty!=='M'}).length;if(op>=5&&!cn(function(e){return /^F/.test(e[0])&&!wLite(e[0])})){return null}
 fillWeek(m,out,c);if(cn(wMob)<g.m){return null}
 /* Mindestens ein Tag ohne richtiges Training */
 if(g.n>=6&&!out.some(function(l){return l.every(function(e){return wLite(e[0])})})){z=[0,1,2,3,4,5,6].filter(function(k){return c[k].open&&!c[k].tp&&!c[k].team&&c[k].ty!=='M'}).sort(function(a,b){return wOwn(out[a])-wOwn(out[b])})[0];if(z!==undefined){out[z]=out[z].filter(function(e){return wLite(e[0])||/^T/.test(e[0])});r[z]=''}}
 return cleanKp({x:S.prof.x||0,f:f,t:o.t,g:r,d:out})}
function woSum(m){var c=[0,0,0,0],i;for(i=0;i<7;i++){(function(d){ids(d).forEach(function(id){var x=[id,whyOf(d,id)];if(isCr(id)||/^[MT]/.test(id)){return}if(wStr(id)||(SES[id].own&&SES[id].kind==='G')||/^V1[23]$/.test(id)){c[0]++}else if(wMob(x)){c[1]++}else if(wReg(x)||SES[id].kind==='R'){c[2]++}else if(SES[id].kind==='F'&&!wLite(id)){c[3]++}})})(addD(m,i))}return c}
function woTx(m){var c=woSum(m);return [[c[0],'Kraft'],[c[1],'Beweglichkeit'],[c[2],'Regeneration'],[c[3],'Ball']].filter(function(x){return x[0]}).map(function(x){return x[0]+'\u00a0×\u00a0'+x[1]}).join(', ')}
/* alt: Einheiten der bisherigen Woche, wenn der Spieler eine andere will */
function woAsk(m,alt){var f=woFrom(m),c=woFix(m,f),no=++WO.no,ac,tid,want=!!WO.now||!!alt;
 if(!c.some(function(t){return t.open&&t.ty!=='M'})){WO.now=0;return}
 WO.on=m;WO.err='';woShow();
 function end(e){clearTimeout(tid);if(no!==WO.no){return false}WO.on='';WO.now=0;if(e){WO.err=e;WO.et=Date.now();woShow();if(want&&!OV.m){toast(e)}}return true}
 try{ac=new AbortController()}catch(e){ac=null}
 tid=setTimeout(function(){if(ac){ac.abort()}},25000);
 fetch(AIU,{method:'POST',headers:{'Content-Type':'application/json','X-TZ':INV},body:JSON.stringify(woBody(m,c,alt)),credentials:'omit',referrerPolicy:'no-referrer',signal:ac?ac.signal:undefined}).then(function(r){return r.json().catch(function(){return {}}).then(function(o){return {s:r.status,o:o||{}}})}).then(function(x){var z=null,w;
  if(x.s!==200){end(x.s===429&&/^(tag|monat)$/.test(x.o.e)?'Die KI hat für '+(x.o.e==='tag'?'heute':'diesen Monat')+' genug geplant. Dein Plan nach Regeln gilt.':'Die KI ist gerade nicht erreichbar. Dein Plan nach Regeln gilt.');return}
  woCnt(1);if(no!==WO.no){return}
  /* In der Zwischenzeit geändert? Dann noch einmal mit dem neuen Stand prüfen */
  if(awOn()){c=woFix(m,f);z=woTake(m,f,c,x.o)}
  if(!z){end('Der Vorschlag der KI hat nicht gepasst. Dein Plan nach Regeln gilt.');WO.bad[m]=1;WO.et=0;setTimeout(function(){woAuto(0)},400);return}
  c.forEach(function(t){var l;if(t.d<f&&!(S.W[m]&&S.W[m].pl[t.d])){l=ids(t.d);if(l.length){wk(t.d,true).pl[t.d]=l}}});
  w=wk(m,true);w.kp=z;undoBuf=null;genClear();sweep();end('');
  S.set.log.unshift({t:Date.now(),c:'belastung',w:'KI hat die Woche geplant',x:['KW '+kw(m)+': '+woTx(m)],u:0});if(S.set.log.length>30){S.set.log.length=30}
  flush();woShow();if(want&&!OV.m){toast('Deine Woche ist neu geplant')}
  setTimeout(function(){woAuto(0)},400)},
  function(){end(navigator.onLine===false?'Du bist offline. Dein Plan nach Regeln gilt.':'Die KI ist gerade nicht erreichbar. Dein Plan nach Regeln gilt.')})}
/* Anzeige auffrischen, ohne jemanden beim Tippen oder Trainieren zu stören */
function woShow(){var b,y;if(OV.m==='fin'){b=$('#ov .tr-b');y=b?b.scrollTop:0;$('#ov').classList.add('still');ovDraw();b=$('#ov .tr-b');if(b){b.scrollTop=y}return}
 if(!OV.m&&!LV&&!typing()&&/^(start|week|prof|ki)$/.test(view)){render(true)}}
/* ---------- Karte über der Woche ---------- */
function woLine(m){return m===WO.on?'<p class="wo-b"><span class="typ"><i></i><i></i><i></i></span>Die KI plant gerade diese Woche.</p>':''}
function woCard(m){var cur=mon(today()),k=kpOf(m),h,on=awOn(),busy=WO.on===m,own=m>=cur;if(m<cur&&!k){return ''}
 h='<div class="card wo"><div class="wo-h"><span class="ico" style="background:var(--be-g)">'+ic(k?'spark':'week')+'</span><div><b>'+(k?'Von der KI geplant':'Automatisch geplant')+'</b><span>'+esc(woTx(m)||'Frei')+'</span></div></div>';
 if(busy){h+=woLine(m)}else if(k&&k.t){h+='<p>'+esc(k.t)+'</p>'}else if(WO.err&&on&&m===cur){h+='<p>'+esc(WO.err)+'</p>'}
 if(own&&!busy){if(on){if(mon(woFrom(m))===m){h+='<button class="btn sec sm" data-woneu="'+m+'">'+(k?'Anders planen':'Jetzt von der KI planen lassen')+'</button>'}}else if(aiAge()){h+='<button class="btn sec sm" data-go="ki">KI planen lassen</button>'}}
 return h+'</div>'}
/* ---------- Einwilligung: für alle, die schon ein Konto haben, einmal auf der Startseite ---------- */
var WOS='Gesendet werden Position, Altersgruppe, Ziele, Material, Trainingstage und deine Woche, ohne Namen. Die Daten gehen über Netlify an Anthropic in den USA.';
function awAsk(){return aiAge()&&S.set.aw===undefined}
function awCard(){return '<div class="card nw"><span class="nw-k">Neu</span><h2>Die KI plant deine Woche</h2><p>Jede Woche von allein: Gym, zweimal Beweglichkeit, Regeneration und Training für deine Position. Spiel, Team und Winterplan bleiben stehen.</p><button class="btn" data-awy="1">'+(S.prof.ag==='15'?'Ich bin 16 oder älter: einschalten':'KI einschalten')+'</button><button class="nw-n" data-awn="1">Nein danke</button><p class="nw-s">'+WOS+' <button data-go="ki">Mehr dazu</button></p></div>'}
function woActions(A){
 A.awy=function(){if(!aiAge()){return}S.set.aw=1;flush();if(!woAuto(1)){render(true);toast('Die KI plant ab jetzt deine Woche')}};
 A.awn=function(){S.set.aw=0;flush();render(true);toast('Deine Woche wird weiter nach Regeln geplant')};
 A.aw=function(){if(!aiAge()){return}S.set.aw=S.set.aw===1?0:1;flush();render(true);if(S.set.aw===1){woAuto(1)}else{WO.no++;WO.on=''}toast(S.set.aw===1?'Die KI plant ab jetzt deine Woche':'Deine Woche wird nach Regeln geplant')};
 A.woneu=function(m){var a=[];if(WO.on){return}if(navigator.onLine===false){toast('Dafür brauchst du Internet');return}if(woCnt()>=WOMAX){toast('Für heute hat die KI genug geplant. Morgen geht es weiter.');return}
  [0,1,2,3,4,5,6].forEach(function(i){ids(addD(m,i)).forEach(function(id){if(!SES[id].own&&!isCr(id)&&!/^[MTV]/.test(id)&&a.indexOf(id)<0){a.push(id)}})});WO.now=1;woAsk(m,kpOf(m)?a:null)}}
window.addEventListener('online',function(){woAuto(0)});

/* Teil 10: Geführtes Training. Eine Übung nach der anderen, Sätze zählen, Pause läuft von selbst, Intervalle mit Ansage.
   Der Stand liegt nur auf diesem Gerät (tz1lv), damit man nach einer Unterbrechung weitermachen kann. */
var LV=null,LVK='tz1lv',lvTid=0,AC=null;
/* Intervall-Programme: [Name, Sekunden, Tempo] mit h schnell, l locker, p Pause */
function ivRep(n,a,b,out){var o=[],i;for(i=1;i<=n;i++){o.push([a[0]+' '+i+' von '+n,a[1],'h',a[2]]);if(i<n||!out){o.push([b[0],b[1],b[2]||'l'])}}return o}
var IV={
G31:[['Locker einlaufen',300,'l']].concat(ivRep(8,['Zügig',30],['Locker',30]),[['Gehen und erholen',180,'p']],ivRep(8,['Zügig',30],['Locker',30]),[['Auslaufen',300,'l']]),
G32:[['Locker einlaufen',300,'l'],['1 Minute zügig',60,'h'],['Locker',60,'l'],['2 Minuten zügig',120,'h'],['Locker',60,'l'],['3 Minuten zügig',180,'h'],['Locker',120,'l'],['2 Minuten zügig',120,'h'],['Locker',60,'l'],['1 Minute zügig',60,'h'],['Auslaufen',300,'l']],
V4:[['Locker einlaufen',300,'l']].concat(ivRep(4,['Zügig',180,'4:45 bis 5:00 Min pro Kilometer'],['Locker traben',120],1),[['Auslaufen',300,'l']]),
V5:[['Locker einlaufen',300,'l']].concat(ivRep(6,['Zügig',15],['Locker',15]),[['Gehen und erholen',180,'p']],ivRep(6,['Zügig',15],['Locker',15]),[['Auslaufen',300,'l']]),
V6:[['Locker einlaufen',300,'l']].concat(ivRep(5,['Zügig',20],['Locker',20]),[['Gehen und erholen',180,'p']],ivRep(5,['Zügig',20],['Locker',20]),[['Auslaufen',300,'l']]),
G33:[['Locker einlaufen',300,'l']].concat(ivRep(6,['Hin und her',15],['Stehen',15,'p']),[['Serienpause',120,'p']],ivRep(6,['Hin und her',15],['Stehen',15,'p']),[['Serienpause',120,'p']],ivRep(6,['Hin und her',15],['Stehen',15,'p']),[['Auslaufen',300,'l']])};
/* Listen für Schritte mit mehreren kleinen Übungen */
var LI={v_abc:['Fußgelenkarbeit 2 × 15 m','Skippings 2 × 15 m','Kniehebelauf 2 × 15 m','Anfersen 2 × 15 m','Gestreckte Beine 2 × 15 m'],w_dyn:['Beinpendel vor und zurück, 10 pro Bein','Beinpendel seitlich, 10 pro Bein','Ausfallschritt mit Drehung, 5 pro Seite','Hüftkreise, 10 je Richtung','Armkreise, 10 je Richtung']};
var WT=['bank','kh_bank','schraeg','butterfly','latzug','rud_kh','rudern','schulter','seitheben','trizeps','tri_ueber','bizeps','hammer','facepull','pallof','beinpresse','bss','hipthrust','wade','wade_sitz','beinbeuger','beinstrecker','stepup','farmer','koffer','ruck_row'];
var CNT={f_fire:'Pässe',f_rekw:'Pässe',f_wand:'Pässe',f_wall_l:'Pässe',f_gates:'Treffer',f_rekz:'Treffer',f_second:'Treffer',f_schuss:'Treffer',f_volley:'Treffer',f_fin:'Treffer',f_rekj:'Kontakte',f_jong:'Kontakte',f_rekd:'Sekunden',f_kasten:'Fehler',p_direkt:'Treffer',p_innen:'Treffer',p_letzt:'Treffer',p_abwurf:'Treffer',f_zaehl:'Blicke'};
/* Vorgabe in Sätze, Wiederholungen und Sekunden zerlegen */
function pp(p){var o={n:1,s:0,r:'',lb:null,sd:0},m,q,x;p=String(p||'').trim();if(!p){return o}
 if(/pro (Seite|Bein|Fuß)/.test(p)){o.sd=1}
 q=p.split(', ');if(q.length>1&&q.every(function(z){return /^(\d+\s*m|1\s*×\s*\d+\s*m\s+\S+)$/.test(z)})){o.n=q.length;o.lb=q.map(function(z){return z.replace(/^1\s*×\s*/,'')});return o}
 if((p.match(/×/g)||[]).length>1){o.r=p;return o}
 m=/^(\d+)\s*(?:Bereiche|Bewegungen|Varianten)[^\d]*(\d+)(?:–(\d+))?\s*Sek/.exec(p);if(m){o.n=+m[1];o.s=+(m[3]||m[2]);return o}
 m=/^(\d+)\s*Versuche$/.exec(p);if(m){o.n=+m[1];o.r='Versuch';return o}
 m=/^(\d+)\s*×\s*(.*)$/.exec(p);if(m){o.n=+m[1];x=m[2]}else{x=p}
 m=/^(?:ca\.\s*)?(\d+)(?:–(\d+))?\s*(Sek|Min)/.exec(x);if(m){o.s=+(m[2]||m[1])*(m[3]==='Min'?60:1);o.r=x;return o}
 o.r=x;return o}
function pr(t,k){var m=/(\d+)(?:–(\d+))?\s*(Min|Sek)/.exec(t||'');if(/Direkt weiter/.test(t||'')){return 0}if(m){return +m[1]*(m[3]==='Min'?60:1)}if(/Erholung zwischen/.test(t||'')){return 90}if(/zurückgehen|Gehpause/.test(t||'')){return 45}return /^(w_|cool|r_)/.test(k)?0:(/^(f_goals3|f_mut|f_bilanz|f_reset)$/.test(k)?0:45)}
function lvSteps(d,id){var s=SES[id],lv=lvOf(id),adj=d&&wk(d).adj[d+':'+id],o=[],vi=0,i,base;
 if(IV[id]){i=s.b.length>1?1:0;base=s.b[i].i[0][0];return [{k:base,n:s.name,iv:IV[id],vi:i,g:'Intervalle',tip:exOf(base).c}]}
 s.b.forEach(function(bl){var o0=o.length,ss=/^Supersatz/.test(bl.t),n,z=[];bl.i.forEach(function(it){var p=(lv===2&&it[2])?it[2]:(it[1]||''),x=pp(p),w=/^(w_|cool)/.test(it[0]),bm=/(\d+)\s*Min/.exec(bl.t),st={k:it[0],n:exOf(it[0]).n,p:p,tip:it[4]||'',g:bl.t.replace(/\s*·.*$/,''),vi:vi++,sets:x.n,s:x.s,r:x.r,lb:x.lb,sd:x.sd,rest:pr(it[3],it[0]),w:w};
  if(w&&!st.s&&bm){st.s=+bm[1]*60}
  if(st.s&&st.sd&&!w){st.sets*=2;st.sdl=1}
  if(adj&&st.sets>=3&&!w){st.sets=Math.max(2,Math.round(st.sets*.7))}
  if(id==='V7'&&it[0]==='v_sprint15'&&age()<15){st.sets=6}
  if(it[0]==='f_reset'){return}
  o.push(st)});
  /* Zirkel: alle Übungen nacheinander, nach jeder Runde eine längere Pause */
  if(/^Zirkel/.test(bl.t)&&o.length>o0){base=o.splice(o0);n=age()<15||adj?2:3;for(i=1;i<=n;i++){base.forEach(function(b,q){var c={};Object.keys(b).forEach(function(y){c[y]=b[y]});c.sets=b.sdl?2:1;c.g='Runde '+i+' von '+n;c.after=q<base.length-1?15:(i<n?120:0);z.push(c)})}o=o.concat(z);z=[]}
  /* Supersatz: abwechselnd eine Übung nach der anderen, Pause erst nach der letzten */
  if(ss&&o.length>o0){base=o.splice(o0);n=base[0].sets;for(i=1;i<=n;i++){base.forEach(function(b,q){var c={};Object.keys(b).forEach(function(y){c[y]=b[y]});c.sets=1;c.g=bl.t+' · Runde '+i+' von '+n;c.after=q<base.length-1?0:(i<n?b.rest:60);z.push(c)})}o=o.concat(z)}});
 return o}
/* ---------- Ton ---------- */
function sndOn(){return S.set.snd!==0}
function acInit(){try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C()}}if(AC&&AC.state==='suspended'){AC.resume()}}catch(e){AC=null}}
function beep(f,ms,v){if(!sndOn()||!AC){return}try{var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.35,t+.012);g.gain.setValueAtTime(v||.35,t+ms/1000-.03);g.gain.linearRampToValueAtTime(0,t+ms/1000);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+ms/1000+.02)}catch(e){}}
function buzz(p){try{if(navigator.vibrate){navigator.vibrate(p)}}catch(e){}}
var wlk=null,WLF=0;
/* Darf die Seite den Bildschirm nicht wach halten, gibt es bei den ersten drei Einheiten einen Hinweis */
function wakeNo(){var f=!WLF;WLF=1;if(f&&LV&&LV.ph==='work'&&!LV.run&&LV.st[LV.i].iv){lvDraw()}}
function wakeOn(){try{if(navigator.wakeLock){navigator.wakeLock.request('screen').then(function(l){wlk=l;WLF=0},wakeNo)}else{wakeNo()}}catch(e){wakeNo()}}
function wkCount(){var n=0;try{n=+localStorage.getItem('tz1wk')||0;if(n<3){localStorage.setItem('tz1wk',String(n+1))}}catch(e){}return n<3}
function wkHint(){return WLF&&LV.wk?'<p class="lv-d">Lass den Bildschirm an, sonst kommt kein Ton. Stell dafür am Handy die automatische Sperre auf 5 Minuten.</p>':''}
function wakeOff(){try{if(wlk){wlk.release()}}catch(e){}wlk=null}
/* ---------- Stand merken ---------- */
function lvSave(){if(!LV){return}try{localStorage.setItem(LVK,JSON.stringify({d:LV.d,id:LV.id,i:LV.i,set:LV.set,act:lvAct(),ts:Date.now(),v:LV.v}))}catch(e){}}
function lvDrop(){try{localStorage.removeItem(LVK)}catch(e){}}
function liveOpen(){var o=null,st;if(LV){return null}try{o=JSON.parse(localStorage.getItem(LVK)||'null')}catch(e){}
 if(!o||!SES[o.id]||o.d!==today()||Date.now()-o.ts>4*36e5||isDone(o.d,o.id)||ids(o.d).indexOf(o.id)<0||(!o.i&&!o.set)){return null}
 st=lvSteps(o.d,o.id);if(o.i>=st.length){return null}o.n=st.length;return o}
function lvAct(){return LV.act+(LV.t1?Date.now()-LV.t1:0)}
/* ---------- Start und Ende ---------- */
function lvStart(d,id,o){var st=lvSteps(d,id);if(!st.length){return}
 LV={d:d,id:id,st:st,i:o?o.i:0,set:o?o.set:0,v:(o&&o.v)||{},ph:'work',act:o?o.act:0,t1:Date.now(),run:0,end:0,left:0,iv:0,best:[],wk:wkCount()};
 acInit();wakeOn();$('#toast').classList.remove('show');lvShell();lvDraw(true);lvSave();if(!lvTid){lvTid=setInterval(lvTick,200)}}
function lvClose(){if(lvTid){clearInterval(lvTid);lvTid=0}wakeOff();LV=null;var e=$('#lv');if(e&&e.parentNode){e.parentNode.removeChild(e)}document.body.classList.remove('ovl');ovInert(false);render(true)}
function lvShell(){var e=$('#lv');if(e){e.parentNode.removeChild(e)}e=document.createElement('div');e.id='lv';e.className='lv dk';e.style.setProperty('--ac',BU[offOf(LV.id)].c);e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Geführtes Training');
 e.innerHTML='<div class="lv-top" id="lvtop"></div><div class="lv-fig" id="lvfig"></div><div class="lv-bd" id="lvbd"></div><div class="lv-ft" id="lvft"></div>';
 document.body.appendChild(e);document.body.classList.add('ovl');ovInert(true)}
function mmss(s){s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+two(s%60)}
function lvRing(tx,sub){return '<div class="lv-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="v" id="lvrg" cx="60" cy="60" r="54" pathLength="1" transform="rotate(-90 60 60)"/></svg><div><b id="lvtm">'+tx+'</b>'+(sub?'<span>'+sub+'</span>':'')+'</div></div>'}
/* Sätze der Erklärung als kurze Liste */
function splitS(h){return String(h||'').replace(/(ca|z|B|Sek|Min|Std|bzw|usw|Nr)\. (?=[a-zäöü0-9(])/g,'$1.\u00a0').split(/\. (?=[A-ZÄÖÜ0-9])/).map(function(x){return x.replace(/\.$/,'').trim()}).filter(Boolean)}
function sideL(st,set){return st.sdl?(set%2?'rechts':'links'):''}
function nextL(){var st=LV.st[LV.i],n;if(LV.set+1<st.sets){return 'Gleich: Satz '+(LV.set+2)+' von '+st.sets+(st.sdl?' ('+sideL(st,LV.set+1)+')':'')}n=LV.st[LV.i+1];return n?'Gleich: '+n.n:'Gleich geschafft'}
/* Eingabe: Gewicht und Wiederholungen, vorbelegt mit dem letzten Mal */
function lvVal(st){var k=st.k,cu=LV.v[st.vi]||(LV.v[st.vi]={k:0,n:0,l:[]}),last,m,wt=WT.indexOf(k)>-1,c=CNT[k],h,rp,rx=(st.p||'')+' '+(st.tip||''),cv;
 if(st.w||st.iv||noVal(k)||(st.s&&!c)||st.rd){return ''}
 if(!wt&&!c&&!/^(klimm|dips|g_push|pu_|cmup|legraise|v_squat|nordic)/.test(k)){return ''}
 last=lastVal(k,LV.d,LV.id);
 if(!cu.i){cu.i=1;m=last&&/(\d+(?:[.,]\d+)?)\s*kg/i.exec(last.v);if(wt&&m){cu.k=parseFloat(m[1].replace(',','.'))}cv=wt&&last&&convKg(last.v,rx);if(cv){cu.k=cv[0]}
  m=wt&&/(\d+(?:[.,]\d+)?)\s*kg/i.exec(st.tip||'');if(m){cu.k=parseFloat(m[1].replace(',','.'))}
  rp=/(\d+)(?:–(\d+))?/.exec(st.r||'');m=last&&/[x×]\s*(\d+)/.exec(last.v);cu.n=c?0:(rp?+(rp[2]||rp[1]):(m?+m[1]:0))}
 h='<div class="lv-v">';
 if(wt){h+='<div class="stp"><button data-lvk="-1" aria-label="Weniger Gewicht">'+ic('minus')+'</button><label><input id="lvkg" inputmode="decimal" value="'+(cu.k?numDe(cu.k):'')+'" placeholder="0" aria-label="Gewicht"><span>kg</span></label><button data-lvk="1" aria-label="Mehr Gewicht">'+ic('plus')+'</button></div>'}
 h+='<div class="stp"><button data-lvn="-1" aria-label="Weniger">'+ic('minus')+'</button><label><input id="lvn" inputmode="decimal" value="'+(cu.n?numDe(cu.n):'')+'" placeholder="0" aria-label="Anzahl"><span>'+(c||'Wdh.')+'</span></label><button data-lvn="1" aria-label="Mehr">'+ic('plus')+'</button></div></div>';
 return h+(last?'<p class="lv-l">Letztes Mal <b>'+nbs(last.v)+'</b>'+(goalFor(k,last.v,rx)?'<br>Ziel <b class="z">'+nbs(goalFor(k,last.v,rx))+'</b>':'')+'</p>':'')}
/* Zahl und Einheit nicht trennen, nur vor „oder“ und nach Kommas umbrechen */
function nbs(t){return esc(t).replace(/ /g,'\u00a0').replace(/\u00a0oder\u00a0/g,' oder\u00a0').replace(/,\u00a0/g,', ')}
function lvReadV(){if(!LV){return}var st=LV.st[LV.i],cu=st&&LV.v[st.vi],a=$('#lvkg'),b=$('#lvn');function f(e){var x=parseFloat(String(e.value).replace(',','.'));return x>0&&x<2000?x:0}if(!cu){return}if(a){cu.k=f(a)}if(b){cu.n=f(b)}}
/* Satz ins Protokoll: „70 kg × 5 / 5 / 4“ */
function lvPush(st){var cu=LV.v[st.vi],g,o=[],s;if(!cu||!cu.i){return}lvReadV();if(!cu.n){return}cu.l.push([cu.k,cu.n]);
 if(CNT[st.k]){s=cu.l.map(function(x){return numDe(x[1])}).join(' / ')+' '+CNT[st.k]}
 else if(WT.indexOf(st.k)>-1&&cu.l.some(function(x){return x[0]})){cu.l.forEach(function(x){g=o[o.length-1];if(g&&g[0]===x[0]){g[1].push(x[1])}else{o.push([x[0],[x[1]]])}});s=o.map(function(x){return numDe(x[0])+' kg × '+x[1].map(numDe).join(' / ')}).join(', ')}
 else{s=cu.l.map(function(x){return numDe(x[1])}).join(' / ')+' Wdh.'}
 setVal(LV.d,LV.id,st.vi,s)}
function lvDots(st){var h='',i;if(st.sets<2||st.sets>14){return ''}for(i=0;i<st.sets;i++){h+='<i class="'+(i<LV.set?'d':(i===LV.set?'c':''))+'"></i>'}return '<div class="lv-dots" aria-hidden="true">'+h+'</div>'}
function shortG(g){var m=/^.{20,110}?[.!?](?=\s|$)/.exec(g||'');return m?m[0]:cut(g,90)}
function lvBig(st){var t=st.lb?st.lb[LV.set]:(st.r||'');if(st.sdl){t=st.s+' Sek. '+sideL(st,LV.set)}else if(st.s&&!st.w){t=st.s>=60?mmss(st.s)+' Min':st.s+' Sek.'}
 t=t.replace(/\s*\(Anstrengung (\d+(?:–\d+)?) von 10\)/,'').trim().replace(/^(\d+(?:–\d+)?)(?=$|,\s)/,'$1 Wdh.');return cut(t,64)}
function lvDraw(full){var st=LV.st[LV.i],e=exOf(st.k),tp=$('#lvtop'),bd=$('#lvbd'),ft=$('#lvft'),fg=$('#lvfig'),h='',seg='',i,n=LV.st.length,lv=$('#lv'),rest=LV.ph==='rest',x,mk;
 if(!lv){return}lv.className='lv dk p-'+LV.ph+(st.iv?' iv':'');
 for(i=0;i<Math.min(n,40);i++){seg+='<i class="'+(i<LV.i?'d':(i===LV.i?'c':''))+'"></i>'}
 tp.innerHTML='<button data-lvx="1" aria-label="Schließen">'+ic('x')+'</button><div class="lv-seg" aria-hidden="true">'+seg+'</div><button data-lvsnd="1" aria-label="Ton">'+ic(sndOn()?'snd':'mute')+'</button>';
 mk=st.iv?{h:'v_steig',l:'v_lauf',p:'r_walk'}[st.iv[LV.iv][2]]:((rest&&LV.set+1>=st.sets&&LV.st[LV.i+1])?LV.st[LV.i+1].k:st.k);
 if(fg.getAttribute('data-k')!==mk){fg.setAttribute('data-k',mk);fg.innerHTML=moBox(mk);moScan()}
 if(LV.ph==='ask'){fg.style.display='none';bd.innerHTML='<div class="lv-end"><h1>Kurzer Check</h1><p>Das wird hart. Hast du gerade Schmerzen ab 3 von 10, Fieber oder einen Muskel, der zumacht?</p></div>';
  ft.innerHTML='<div class="lv-col"><button class="st-go" data-lvok="1">Nein, alles gut</button><button class="lv-s" data-lvno="1">Ja, ich mache den Check-in</button></div>';return}
 fg.style.display='';
 if(LV.ph==='end'){lvEnd();return}
 if(st.iv){x=st.iv[LV.iv];h='<span class="lv-k">'+(LV.iv+1)+' von '+st.iv.length+'</span><h1>'+esc(x[0])+'</h1>'+(x[3]?'<p class="lv-p">'+esc(x[3])+'</p>':'')+lvRing(mmss(x[1]),st.iv[LV.iv+1]?'danach '+esc(st.iv[LV.iv+1][0]):'letzter Abschnitt')+(LV.iv===0&&!LV.run?'<p class="lv-d">'+esc(st.tip||'')+'</p>'+wkHint():'');
  bd.innerHTML=h;lv.className+=' t-'+x[2];
  ft.innerHTML='<button class="lv-b" data-lvp="1" aria-label="Zurück">'+ic('chevL')+'</button><button class="st-go" data-lvrun="1">'+(LV.run?ic('pause')+'Anhalten':ic('play')+(LV.left?'Weiter':'Los'))+'</button><button class="lv-b" data-lvs="1" aria-label="Überspringen">'+ic('chevR')+'</button>';return}
 if(rest){h='<span class="lv-k">Pause</span>'+lvRing(mmss(LV.left),esc(nextL()));
  bd.innerHTML=h+'<div class="lv-pm"><button data-lvadd="-15">−15</button><button data-lvadd="15">+15</button></div>'+wkHint();
  ft.innerHTML='<button class="st-go" data-lvskip="1">Pause beenden</button>';return}
 h='<span class="lv-k">'+esc(st.g)+' · '+(st.rd?((LV.i%(n/st.rds))+1)+' von '+(n/st.rds):(LV.i+1)+' von '+n)+'</span><h1 lang="de">'+esc(st.n)+'</h1>';
 if((st.w||LI[st.k])&&!LV.run&&!LV.left){h+='<ul class="lv-li">'+(LI[st.k]||splitS(e.h)).map(function(z){return '<li>'+esc(z)+'</li>'}).join('')+'</ul>'}
 else if(LV.run||LV.left){h+='<p class="lv-p">'+esc(lvBig(st))+'</p>'+lvRing(mmss(LV.left),st.sets>1?'Satz '+(LV.set+1)+' von '+st.sets:'')}
 else{h+='<p class="lv-p">'+esc(lvBig(st))+'</p>'+(st.sets>1?'<p class="lv-n">Satz '+(LV.set+1)+' von '+st.sets+'</p>':'')+lvDots(st)+lvVal(st)+(LV.set===0||st.s?'<p class="lv-d">'+esc(st.tip||cut(e.c||e.h,130))+'</p>':'')+(LV.set===0&&crShow(st.k,st.tip)?'<p class="lv-d crl">'+esc(crShow(st.k,st.tip))+'</p>':'')}
 bd.innerHTML=h;
 if(st.w){ft.innerHTML='<button class="lv-b" data-lvp="1" aria-label="Zurück">'+ic('chevL')+'</button><button class="st-go" data-lvs="1">'+(st.s?'Fertig · ca. '+Math.round(st.s/60)+' Min':'Fertig')+'</button><button class="lv-b" data-lvs="1" aria-label="Überspringen">'+ic('chevR')+'</button>'}
 else if(st.s){ft.innerHTML='<button class="lv-b" data-lvp="1" aria-label="Zurück">'+ic('chevL')+'</button><button class="st-go" data-lvrun="1">'+(LV.run?ic('pause')+'Anhalten':ic('play')+(LV.left?'Weiter':'Los'))+'</button><button class="lv-b" data-lvd="1" aria-label="Satz fertig">'+ic('chevR')+'</button>'}
 else{ft.innerHTML='<button class="lv-b" data-lvp="1" aria-label="Zurück">'+ic('chevL')+'</button><button class="st-go" data-lvd="1">'+ic('check')+(st.sets>1?'Satz fertig':'Fertig')+'</button><button class="lv-b" data-lvs="1" aria-label="Übung überspringen">'+ic('chevR')+'</button>'}}
/* ---------- Ablauf ---------- */
function lvRingSet(tot){var r=$('#lvrg'),t=$('#lvtm');if(t){t.textContent=mmss(LV.left)}if(r){r.style.strokeDashoffset=String(1-Math.max(0,Math.min(1,tot?LV.left/tot:0)))}}
function lvTick(){var st,l0,tot,x;if(!LV||LV.ph==='end'||LV.ph==='ask'){return}st=LV.st[LV.i];if(!LV.run){return}
 l0=LV.left;LV.left=(LV.end-Date.now())/1000;
 if(Math.ceil(LV.left)<Math.ceil(l0)&&LV.left>0&&LV.left<=3.05){beep(880,90)}
 if(st.iv){x=st.iv[LV.iv];tot=x[1]}else{tot=LV.ph==='rest'?LV.tot:st.s}
 if(LV.left<=0){beep(1320,420,.45);buzz(300);
  /* War der Bildschirm aus, lief die Zeit weiter: verpasste Abschnitte überspringen */
  if(st.iv){while(LV.left<=0&&LV.iv+1<st.iv.length){LV.iv++;LV.end+=st.iv[LV.iv][1]*1000;LV.left=(LV.end-Date.now())/1000}
   if(LV.left>0){lvDraw();lvRingSet(st.iv[LV.iv][1])}else{lvNext()}return}
  LV.run=0;LV.left=0;
  if(LV.ph==='rest'){lvAfterRest()}else{lvSetDone()}return}
 lvRingSet(tot)}
function lvRun(){var st=LV.st[LV.i],tot;acInit();if(LV.run){LV.run=0;LV.left=Math.max(0,(LV.end-Date.now())/1000);lvDraw();lvRingSet(st.iv?st.iv[LV.iv][1]:st.s);return}
 if(!LV.left){LV.left=st.iv?st.iv[LV.iv][1]:st.s}tot=st.iv?st.iv[LV.iv][1]:st.s;LV.end=Date.now()+LV.left*1000;LV.run=1;beep(660,120);lvDraw();lvRingSet(tot)}
function lvRest(sec){if(sec<=0){lvAfterRest();return}LV.ph='rest';LV.tot=sec;LV.left=sec;LV.end=Date.now()+sec*1000;LV.run=1;lvDraw();lvRingSet(sec);lvSave()}
/* Ein Satz ist fertig: speichern, dann Pause oder nächste Übung */
function lvSetDone(){var st=LV.st[LV.i],more=LV.set+1<st.sets,r;lvPush(st);LV.run=0;LV.left=0;
 if(more){r=st.sdl&&LV.set%2===0?5:st.rest;lvRest(r)}
 else{r=st.after!==undefined?st.after:st.rest;if(LV.i+1>=LV.st.length){lvNext()}else{lvRest(st.w?0:Math.min(r||0,150))}}}
function lvAfterRest(){var st=LV.st[LV.i];LV.run=0;LV.left=0;LV.ph='work';if(LV.set+1<st.sets){LV.set++;lvDraw();lvSave();if(st.s){lvRun()}}else{lvNext()}}
function lvNext(){LV.run=0;LV.left=0;LV.iv=0;LV.set=0;LV.ph='work';if(LV.i+1<LV.st.length){LV.i++;lvDraw();lvSave()}else{LV.act=lvAct();LV.t1=0;LV.ph='end';lvDraw();lvDrop();beep(880,140);setTimeout(function(){beep(1175,140)},150);setTimeout(function(){beep(1568,320)},300);buzz([120,80,240])}}
function lvPrev(){LV.run=0;LV.left=0;LV.ph='work';var st=LV.st[LV.i];if(st.iv){if(LV.iv>0){LV.iv--}lvDraw();return}if(LV.set>0){LV.set--}else if(LV.i>0){LV.i--;LV.set=0}lvDraw();lvSave()}
/* Neue Bestwerte aus dieser Einheit */
function lvBests(){var o=[];LV.st.forEach(function(st){var cu=LV.v[st.vi],last,m,b,g;if(!cu||!cu.l||!cu.l.length||o.some(function(x){return x[0]===st.n})){return}last=lastVal(st.k,LV.d,LV.id);if(!last){return}
 if(CNT[st.k]){g=(last.v.match(/\d+(?:[.,]\d+)?/g)||[]).map(function(x){return parseFloat(x.replace(',','.'))});if(!g.length){return}
  if(LOWER[st.k]||st.k==='f_kasten'){b=Math.min.apply(null,cu.l.map(function(x){return x[1]}));if(b<Math.min.apply(null,g)){o.push([st.n,numDe(b)+' '+CNT[st.k]])}}
  else{b=Math.max.apply(null,cu.l.map(function(x){return x[1]}));if(b>Math.max.apply(null,g)){o.push([st.n,numDe(b)+' '+CNT[st.k]])}}return}
 m=/(\d+(?:[.,]\d+)?)\s*kg\s*[x×]\s*(\d+)/i.exec(last.v);if(m){b=cu.l.slice().sort(function(x,y){return y[0]-x[0]||y[1]-x[1]})[0];if(b[0]>parseFloat(m[1].replace(',','.'))||(b[0]===parseFloat(m[1].replace(',','.'))&&b[1]>+m[2])){o.push([st.n,numDe(b[0])+' kg × '+b[1]])}}});return o.slice(0,3)}
function lvEnd(){var fg=$('#lvfig'),bd=$('#lvbd'),ft=$('#lvft'),mi=Math.max(1,Math.round(LV.act/6e4)),b=lvBests(),h,i,cf='';
 if(fg.getAttribute('data-k')!=='cheer'){fg.setAttribute('data-k','cheer');fg.innerHTML=moBox('cheer');moScan()}
 if(!reduced()){for(i=0;i<34;i++){cf+='<i style="left:'+(i*2.94).toFixed(1)+'%;--d:'+((i*37)%19/10).toFixed(1)+'s;--x:'+(((i*53)%60)-30)+'px;--r:'+((i*97)%360)+'deg;background:'+['#FF9F0A','#30D158','#0A84FF','#BE84FA','#fff'][i%5]+'"></i>'}}
 h='<div class="cf" aria-hidden="true">'+cf+'</div><div class="lv-end"><h1>Geschafft</h1><p>'+esc(SES[LV.id].name)+' · '+mi+' Min</p>'+(b.length?'<div class="lv-pb"><span>Neuer Bestwert</span>'+b.map(function(x){return '<b>'+esc(x[0])+': '+esc(x[1])+'</b>'}).join('')+'</div>':'')+'<p class="lv-q">Wie war es?</p></div>';
 bd.innerHTML=h;ft.innerHTML='<div class="lv-fe"><button data-lvfeel="lo">Zu leicht</button><button data-lvfeel="ok">Genau richtig</button><button data-lvfeel="hi">Zu hart</button></div>'}
function lvFinish(f){var d=LV.d,id=LV.id,mi=Math.round(LV.act/6e4),pl=mins(id),m,nx;
 if(!isDone(d,id)){toggleDone(d,id)}
 /* nur glaubhafte Zeiten übernehmen (sonst zählt die geplante Dauer) */
 if(mi>=pl*.4&&mi<=pl*2.2){setMin(d,id,mi)}
 m=f?feelSet(d,id,f):'';lvDrop();flush();lvClose();nx=openOf(d);
 if(det&&view==='det'){stk=[];view=root='start';det=null;nav='n-tb';render()}else{render(true)}
 window.scrollTo(0,0);
 if(!fbToast(d)){toast(m||(nx.length?'Stark. Als Nächstes: '+nm(nx[0]):SES[id].name+' erledigt'))}}
function lvAskClose(){var b=$('#lvbd'),e;if(!LV){return}if(LV.ph==='end'){lvFinish('');return}if(LV.ph==='ask'){lvClose();return}
 LV.pz=LV.run;if(LV.run){LV.run=0;LV.left=Math.max(0,(LV.end-Date.now())/1000)}
 e=document.createElement('div');e.className='lv-sh';e.id='lvsh';e.innerHTML='<div><h2>Einheit beenden?</h2><button class="st-go" data-lvback="1">Weiter trainieren</button><button class="lv-s" data-lvlater="1">Später weitermachen</button><button class="lv-s" data-lvdone="1">Fertig, als erledigt abhaken</button></div>';$('#lv').appendChild(e)}
function lvActions(A){
 A.live=function(v){var p=v.split('|'),d=p[0],id=p[1];if(!SES[id]){return}if(SES[id].rest){A.open(v);return}lvStart(d,id);if(mt(id).h&&d===today()&&!chkOf(d)){LV.ph='ask';lvDraw()}};
 A.lvresume=function(){var o=liveOpen();if(o){lvStart(o.d,o.id,o)}else{render(true)}};
 A.lvok=function(){LV.ph='work';LV.t1=Date.now();lvDraw()};A.lvno=function(){lvDrop();lvClose();A.go('check')};
 A.lvx=function(){lvAskClose()};A.lvback=function(){var s=$('#lvsh');if(s){s.remove()}if(LV.pz){LV.end=Date.now()+LV.left*1000;LV.run=1}LV.pz=0};
 A.lvlater=function(){lvReadV();lvSave();lvClose();toast('Gemerkt. Du findest die Einheit auf der Startseite.')};
 A.lvdone=function(){var s=$('#lvsh');if(s){s.remove()}LV.act=lvAct();LV.t1=0;LV.run=0;LV.ph='end';lvDraw()};
 A.lvsnd=function(){S.set.snd=sndOn()?0:1;if(S.set.snd){delete S.set.snd}later();var b=$('#lvtop [data-lvsnd]');if(b){b.innerHTML=ic(sndOn()?'snd':'mute')}acInit();beep(880,120)};
 A.lvrun=function(){lvRun()};A.lvd=function(){acInit();lvSetDone()};A.lvs=function(){acInit();var st=LV.st[LV.i];if(st.iv){if(LV.iv+1<st.iv.length){LV.iv++;LV.left=LV.run?st.iv[LV.iv][1]:0;LV.end=Date.now()+LV.left*1000;lvDraw()}else{lvNext()}return}lvNext()};
 A.lvp=function(){lvPrev()};A.lvskip=function(){acInit();lvAfterRest()};
 A.lvadd=function(v){LV.end+=(+v)*1000;LV.left=Math.max(0,(LV.end-Date.now())/1000);LV.tot=Math.max(LV.tot,LV.left);lvRingSet(LV.tot)};
 A.lvk=function(v){var st=LV.st[LV.i],c=LV.v[st.vi],s;lvReadV();s=c.k>=40?2.5:(c.k>=12?2:1);c.k=Math.max(0,Math.round((c.k+(+v)*s)*4)/4);$('#lvkg').value=c.k?numDe(c.k):''};
 A.lvn=function(v){var c=LV.v[LV.st[LV.i].vi];lvReadV();c.n=Math.max(0,c.n+(+v));$('#lvn').value=c.n?numDe(c.n):''};
 A.lvfeel=function(f){lvFinish(f)}}
document.addEventListener('visibilitychange',function(){if(!LV){return}if(document.hidden){lvReadV();lvSave()}else{wakeOn();lvTick()}});

/* Teil 11: Erster Start. Begrüßung, kurze Erklärung, Einrichtung, fertiger Plan. Danach kommt das alles nie wieder von allein. */
var INV='anpfiff26',OV={m:null,p:0,dir:1,rep:0,ed:0,tid:0};
function reduced(){try{return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
var UA=navigator.userAgent||'',IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),ANDR=/Android/.test(UA),INAPP=/FBAN|FBAV|Instagram|Snapchat|TikTok|musical_ly|BytedanceWebview|MicroMessenger|Pinterest|\bLine\//i.test(UA);
function standalone(){try{return navigator.standalone===true||matchMedia('(display-mode: standalone)').matches}catch(e){return false}}
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
function appUrl(){return location.origin+'/'+INV}
/* ---------- Überlagerung ---------- */
function ovInert(on){['#main','#tabs','#nb'].forEach(function(s){var e=$(s);if(!e){return}if(on){e.setAttribute('aria-hidden','true')}else{e.removeAttribute('aria-hidden')}try{e.inert=on}catch(x){}})}
function ovShow(m){var e=$('#ov');if(e){e.classList.remove('still')}if(!e){e=document.createElement('div');e.id='ov';e.className='ov';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');document.body.appendChild(e)}
 OV.m=m;document.body.classList.add('ovl');ovInert(true);ovDraw()}
function ovClose(){var e=$('#ov');clearTimeout(OV.tid);if(OV.m==='inst'){hashOff()}if(e&&e.parentNode){e.parentNode.removeChild(e)}document.body.classList.remove('ovl');ovInert(false);OV.m=null}
function ovFresh(){var e=$('#ov');if(e){e.classList.remove('still')}ovDraw()}
var OVV={};
function ovDraw(){var e=$('#ov'),g;if(!e){return}e.setAttribute('aria-label',{vor:'Willkommen',tour:'Erklärung',set:'Einrichtung',fin:'Dein Plan',inst:'Home-Bildschirm',gate:'Einladung',take:'Konto übernehmen',inapp:'Browser wechseln'}[OV.m]||'');
 e.innerHTML=OVV[OV.m]();clearTimeout(OV.tid);moScan();
 if(OV.m==='vor'){g=e.querySelector('.vs-go');if(reduced()||window.__TZTEST){g.classList.add('rdy')}else{OV.tid=setTimeout(function(){var q=e.querySelector('.vs-go');if(q){q.classList.add('rdy')}},3000)}}
 g=e.querySelector('[data-af]');if(g&&window.matchMedia&&matchMedia('(pointer:fine)').matches){try{g.focus({preventScroll:true})}catch(x){}}}
/* Rahmen einer Seite: oben zurück und Fortschritt, unten der Knopf */
function frame(o){return '<div class="tr"><div class="tr-top"><button class="gb tr-bk'+(o.back?'':' off')+'" data-'+(o.back||'none')+'="1" aria-label="Zurück"'+(o.back?'':' tabindex="-1" aria-hidden="true"')+'>'+ic('chevL')+'</button>'+(o.bar!==undefined?'<div class="su-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.round(o.bar*100)+'"><i style="width:'+(o.bar*100).toFixed(0)+'%"></i></div>':'<span class="tr-n">'+(o.n||'')+'</span>')+(o.skip?'<button class="tr-sk" data-'+o.skip[0]+'="1">'+o.skip[1]+'</button>':'<span class="su-sp"></span>')+'</div>'+
 '<div class="tr-b"><div class="tr-pg'+(OV.dir<0?' l':'')+'">'+o.b+'</div></div><div class="tr-f">'+(o.dots||'')+(o.btn?'<button class="btn tr-go" data-'+o.btn[0]+'="1"'+(o.btn[2]?' disabled':'')+'>'+o.btn[1]+'</button>':'')+(o.btn2?'<button class="su-l" data-'+o.btn2[0]+'="1">'+o.btn2[1]+'</button>':'')+'</div></div>'}
/* ---------- Begrüßung ---------- */
var LINEUP=[['belastung','Belastung','Dein Körper, deine Ampel'],['athletik','Athletik','Kraft, Tempo, Schutz'],['taktik','Technik','Ball, Kopf, Position'],['uebung','Übungen','Erklärt dir jede Übung'],['berater','Berater','Rückblick am Abend']];
function pent(cx,cy,r,rt){var p=[],i,a;for(i=0;i<5;i++){a=(rt+72*i)*Math.PI/180;p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1))}return p.join(' ')}
/* Ein einfacher Fußball, selbst gezeichnet */
function ballSvg(){var s='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="bgr" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#E4E8F0"/><stop offset="1" stop-color="#A9B2C4"/></radialGradient><clipPath id="bcl"><circle cx="50" cy="50" r="46"/></clipPath></defs><circle cx="50" cy="50" r="46" fill="url(#bgr)"/><g clip-path="url(#bcl)" fill="#161C2B" stroke="#161C2B" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><polygon points="'+pent(50,50,15,-90)+'"/>',i,a,x1,y1,x2,y2;
 for(i=0;i<5;i++){a=(-90+72*i)*Math.PI/180;x1=50+15*Math.cos(a);y1=50+15*Math.sin(a);x2=50+33*Math.cos(a);y2=50+33*Math.sin(a);
  s+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" fill="none"/><polygon stroke-width="1.4" points="'+pent(50+47*Math.cos(a),50+47*Math.sin(a),14,-90+72*i+180)+'"/>'}
 return s+'</g><circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1.2"/></svg>'}
function acctNo(){return S.acct.no||0}
OVV.vor=function(){var rows=LINEUP.map(function(x,i){var c=CO[x[0]],b=BU[c.o];
  return '<div class="vs-row" style="--i:'+i+'"><span class="ico" style="background:'+b.g+'">'+ic(c.ic)+'</span><span class="vs-rt"><b>'+esc(x[1])+'</b><span>'+esc(x[2])+'</span></span></div>'}).join('');
 return '<div class="vs dk" id="vs"><div class="vs-sky"></div><div class="vs-col"><h1 class="vs-t">Willkommen<br>im Verein.</h1><p class="vs-s">Ein Trainingsplan, der zu dir passt. Mit fünf Coaches an deiner Seite.</p>'+
  '<div class="vs-stage"><div class="vs-half"></div><svg class="vs-circle" viewBox="-100 -100 200 200" aria-hidden="true"><circle r="90" pathLength="1"/><circle class="spot" r="3"/></svg><div class="vs-shadow"></div><div class="vs-ball">'+ballSvg()+'</div></div>'+
  '<div class="vs-lineup">'+rows+'</div><button class="vs-go" data-vgo="1">'+(OV.rep?'Weiter':'Loslegen')+'</button>'+(OV.rep?'':'<div class="vs-ls"><button data-vload="1">Ich habe schon ein Konto</button><button data-privo="1">Datenschutz</button></div>')+'</div></div>'};
/* ---------- Erklärung: vier kurze Seiten ---------- */
function demoAmp(){return '<div class="dm-amp"><div class="dm-lamps"><i></i><i></i><i></i></div><div class="dm-lb"><span><b>Grün</b>Dein Plan bleibt, wie er ist.</span><span><b>Gelb</b>Etwas leichter, damit du frisch bleibst.</span><span><b>Rot</b>Heute zählt die Erholung.</span></div></div>'}
function demoStab(){return '<div class="dm-five">'+CK.map(function(co){var c=CO[co];return '<span class="ico" style="background:'+BU[c.o].g+'">'+ic(c.ic)+'</span>'}).join('')+'</div><p class="dm-u">Normal Brust, bisschen Beine</p><div class="dm-log"><span class="dot" style="background:var(--at)"></span><div><b>Athletik-Coach</b><span>Steht im Plan: 6 Übungen, 45 Min.</span></div></div>'}
function demoDay(){return '<div class="list">'+[['F1','Ziel: Technik'],['G40','Schutz: Knöchel'],['M1','Team']].map(function(x){var s=SES[x[0]];return '<div class="row">'+icoOf(x[0])+'<span class="rt"><b>'+esc(s.name)+'</b><span>'+esc(s.dur)+' · '+x[1]+'</span></span></div>'}).join('')+'</div>'}
function demoLive(){return '<div class="mocard lg" style="'+tint(BU.athletik)+'">'+moBox('v_squat')+'</div><div class="dm-lv"><span class="on"></span><span class="on"></span><span></span><b>Pause 1:00</b></div>'}
var TOUR=[
 {b:'belastung',i:'start',h:'Dein Plan, jeden Tag',p:'Auf der Startseite steht, was heute dran ist und warum. Jede Woche entsteht der Plan von allein, mit Kraft, Beweglichkeit und Regeneration.',d:demoDay},
 {b:'athletik',i:'play',h:'Tippe auf Starten',p:'Die App führt dich Übung für Übung durch. Die Figur zeigt dir, wie es geht. Sätze und Pausen laufen mit.',d:demoLive},
 {b:'taktik',i:'gauge',h:'Morgens kurz einchecken',p:'Fünf Fragen, 30 Sekunden. Die Ampel zeigt dir, wie viel heute drin ist, und passt den Tag an.',d:demoAmp},
 {b:'einheiten',i:'chat',h:'Schreib deinen Coaches',p:'Sag, was du trainieren willst. Sie bauen dein Workout und tragen es ein. Sie folgen festen Regeln, ab 16 kannst du eine KI dazuschalten.',d:demoStab}];
OVV.tour=function(){var i=OV.p,t=TOUR[i],b=BU[t.b],dots='',k,last=i===TOUR.length-1;for(k=0;k<TOUR.length;k++){dots+='<i'+(k===i?' class="on"':'')+'></i>'}
 return frame({back:i||OV.rep?'tback':'',n:'So funktioniert es',skip:last?null:['tskip','Überspringen'],b:'<div class="tr-hero" style="background:'+b.g+'">'+ic(t.i)+'</div><h1 class="tr-h">'+t.h+'</h1><p class="tr-p">'+t.p+'</p><div class="dm">'+t.d()+'</div>',dots:'<div class="tr-dots" aria-hidden="true">'+dots+'</div>',btn:['tnext',last?(OV.rep?'Fertig':'Jetzt einrichten'):'Weiter']})};
/* ---------- Einrichtung ---------- */
var PD=null;
function draft(){return PD||S.prof}
var POT={tw:'Torwart',iv:'Innenverteidiger',av:'Außenverteidiger',dm:'Sechser: vor der Abwehr',zm:'Achter: zentrales Mittelfeld',om:'Zehner: hinter den Spitzen',fl:'Flügel: außen vorn',st:'Stürmer'};
var PXY=[['st','ST',50,11],['fl','FL',15,20],['fl','FL',85,20],['om','10',50,30],['zm','8',28,45],['zm','8',72,45],['dm','6',50,58],['av','AV',12,68],['av','AV',88,68],['iv','IV',35,76],['iv','IV',65,76],['tw','TW',50,91]];
var ZIT={tempo:['bolt','Tempo','Schneller antreten und länger schnell bleiben'],kraft:['dumbbell','Kraft','Stabiler im Zweikampf, mehr Muskeln'],technik:['ball','Technik','Erster Kontakt, Passen, Dribbling'],abschluss:['target','Abschluss','Mehr Tore, bessere Schüsse'],ausdauer:['run','Ausdauer','Auch in der 80. Minute noch da sein'],kopf:['brain','Spielverständnis','Früher sehen, besser entscheiden'],mut:['heart','Selbstvertrauen','Mutiger spielen, Fehler schneller abhaken']};
function ziL(){return ZI.filter(function(z){return !(draft().po==='tw'&&z==='abschluss')})}
function oc(k,v,on,icn,t,s,multi){return '<button class="oc'+(on?' on':'')+'" data-su="'+k+'|'+v+'" role="'+(multi?'checkbox':'radio')+'" aria-checked="'+(on?'true':'false')+'">'+(icn?'<span class="oi">'+ic(icn)+'</span>':'')+'<span class="ot"><b>'+t+'</b>'+(s?'<span>'+s+'</span>':'')+'</span><i class="'+(multi?'sq':'')+'">'+ic('check')+'</i></button>'}
function chip(k,v,on,t){return '<button class="dy'+(on?' on':'')+'" data-su="'+k+'|'+v+'" aria-pressed="'+(on?'true':'false')+'">'+t+'</button>'}
var STEPS=[
{k:'nm',h:'Wie heißt du?',s:'Ein Spitzname reicht. Alles, was du hier eingibst, bleibt auf diesem Gerät.',ok:function(){return true},
 f:function(){return '<div class="su-f"><label for="su_nm">Name</label><input id="su_nm" data-sunm="1" data-af="1" type="text" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Vorname oder Spitzname" value="'+esc(S.acct.nm||'')+'"><label for="su_no">Rückennummer (wenn du magst)</label><input id="su_no" data-suno="1" class="sm" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" enterkeyhint="done" placeholder="7" value="'+(S.acct.no||'')+'"></div>'}},
{k:'ag',h:'Wie alt bist du?',s:'Danach richtet sich, wie hart du trainierst. Die App ist ab 13 Jahren.',one:1,ok:function(p){return !!p.ag},v:function(p){return AGN[p.ag]||''},
 f:function(p){return '<div class="ocs" role="radiogroup">'+AGS.map(function(a){return oc('ag',a,p.ag===a,'',AGN[a],'')}).join('')+'</div>'}},
{k:'po',h:'Wo spielst du?',s:'Tippe auf deine Position. Spielst du mehrere, nimm die häufigste.',ok:function(p){return !!p.po},v:function(p){return POSN[p.po]||''},
 f:function(p){return '<div class="pf" role="radiogroup" aria-label="Position"><svg viewBox="0 0 300 380" aria-hidden="true" preserveAspectRatio="none"><rect x="1.5" y="1.500" width="297" height="377" rx="22"/><path d="M1.500 190H298.500M95 1.500v46h110v-46M95 378.500v-46h110v46"/><circle cx="150" cy="190" r="42"/></svg>'+PXY.map(function(x){var on=p.po===x[0];return '<button class="pp'+(on?' on':'')+'" style="left:'+x[2]+'%;top:'+x[3]+'%" data-su="po|'+x[0]+'" role="radio" aria-checked="'+(on?'true':'false')+'" aria-label="'+POT[x[0]].split(':')[0]+'">'+x[1]+'</button>'}).join('')+'</div><p class="pt" aria-live="polite">'+(p.po?POT[p.po]:'&nbsp;')+'</p>'}},
{k:'wk',h:'Wann ist dein Team dran?',s:'Dein Extra-Training kommt drum herum, damit du am Spieltag frisch bist.',ok:function(){return true},v:function(p){return (p.td.length?p.td.map(function(x){return WDS[x]}).join(', '):'kein Team')+(p.gd>=0?' · Spiel '+WDS[p.gd]:'')+(p.br&&p.br>=today()?' · Pause bis '+dm(p.br):'')},
 f:function(p){var w=p.br&&p.br>=today()?Math.round((pd(p.br)-pd(today()))/6048e5):0;return '<h2 class="su-h">Teamtraining</h2><div class="dys">'+WDS.map(function(d,i){return chip('td',i,p.td.indexOf(i)>-1,d)}).join('')+'</div><h2 class="su-h">Spiel</h2><div class="dys">'+WDS.map(function(d,i){return chip('gd',i,p.gd===i,d)}).join('')+'</div><p class="su-n">Kein Spiel? Lass die Zeile frei.</p><h2 class="su-h">Habt ihr gerade Pause?</h2><div class="dys w">'+[[0,'Nein'],[1,'1 Woche'],[2,'2 Wochen'],[3,'3 Wochen'],[4,'4 Wochen']].map(function(x){return chip('br',x[0],w===x[0],x[1])}).join('')+'</div>'+(w?'<p class="su-n">Bis '+esc(dlong(p.br))+' plant die App ohne Teamtraining.</p>':'')}},
{k:'zi',h:'Was willst du verbessern?',s:'Wähle ein oder zwei Dinge. Das erste ist dein wichtigstes Ziel.',ok:function(p){return p.zi.length>0},v:function(p){return p.zi.map(function(z){return ZIN[z]}).join(', ')},
 f:function(p){return '<div class="ocs">'+ziL().map(function(z){var x=ZIT[z],n=p.zi.indexOf(z);return oc('zi',z,n>-1,x[0],x[1]+(n>-1&&p.zi.length>1?' <em>'+(n+1)+'</em>':''),x[2],1)}).join('')+'</div>'}},
{k:'eq',h:'Was hast du zum Üben?',s:'Ein Ball und etwas Platz reichen. Tippe an, was du zusätzlich hast.',ok:function(){return true},v:function(p){return p.eq.length?p.eq.map(function(e){return {gym:'Fitnessstudio',wall:'Wand oder Partner',bar:'Stange'}[e]}).join(', '):'nur Ball und Platz'},
 f:function(p){return '<div class="ocs">'+oc('eq','wall',p.eq.indexOf('wall')>-1,'swap','Wand oder Mitspieler','Für Pässe und den ersten Kontakt',1)+(p.ag==='13'?'':oc('eq','gym',p.eq.indexOf('gym')>-1,'dumbbell','Fitnessstudio','Maschinen und Gewichte',1))+oc('eq','bar',p.eq.indexOf('bar')>-1,'chart','Klimmzugstange','Zuhause oder auf dem Spielplatz',1)+'</div>'+(p.ag==='13'?'<p class="su-n">Unter 15 plant die App Kraft nur mit deinem eigenen Körper.</p>':(p.ag==='15'&&p.eq.indexOf('gym')>-1?'<p class="su-n">Lass dir im Studio jede Übung einmal von jemandem zeigen, der sich auskennt.</p>':''))}},
{k:'am',h:'Wie viel willst du extra machen?',s:'Zusätzlich zum Teamtraining. Weniger, dafür regelmäßig, bringt mehr.',ok:function(){return true},v:function(p){return p.nx+' × pro Woche, '+p.mn+' Min'},
 f:function(p){return '<h2 class="su-h">Mal pro Woche</h2><div class="dys w g4">'+[2,3,4,5].map(function(n){return chip('nx',n,p.nx===n,n+' ×')}).join('')+'</div><h2 class="su-h">Zeit pro Einheit</h2><div class="dys w">'+[30,45,60].map(function(n){return chip('mn',n,p.mn===n,'bis '+n+' Min')}).join('')+'</div><div class="su-i">'+amInfo(p)+'</div>'}},
{k:'sc',h:'Welche Stellen willst du stärken?',s:'Dafür bekommst du jede Woche kurze Schutz-Übungen. Hast du gerade Schmerzen, geh zuerst zum Arzt oder zur Physiotherapie.',ok:function(){return true},v:function(p){return p.sc.length?p.sc.map(function(a){return SCN2[a]}).join(', '):'allgemein'},
 f:function(p){return '<div class="dys w g3">'+SC.map(function(a){return chip('sc',a,p.sc.indexOf(a)>-1,SCN2[a])}).join('')+'</div><p class="su-n">Nichts Bestimmtes? Dann einfach weiter. Für Knie und Schulter gibt es unter „Mehr“ auch eine kurze Pflege für jeden Tag.</p>'}},
{k:'ki',h:'Soll die KI deine Woche planen?',s:'Beides geht von allein, jede Woche neu: mit Kraft, zweimal Beweglichkeit und Regeneration.',no:function(p){return p.ag==='13'},ok:function(){return S.set.aw!==undefined},
 f:function(p){return '<div class="ocs" role="radiogroup">'+oc('aw',1,S.set.aw===1,'spark',p.ag==='15'?'Ja, ich bin 16 oder älter':'Ja, die KI plant','Sie mischt jede Woche neu und richtet sich danach, was du geschafft hast')+oc('aw',0,S.set.aw===0,'week','Nein, feste Regeln','Alles bleibt auf deinem Gerät')+'</div><p class="su-n">'+WOS+' Das kannst du unter „Mehr“ jederzeit ändern.</p>'}},
{k:'ok',h:'Kurz und wichtig',s:'',ok:function(){return true},
 f:function(){return '<div class="su-r">'+[['shield','Schmerz heißt Stopp','Die App ersetzt keinen Arzt, keine Physiotherapie und keinen Trainer.'],['user','Unter 16?','Zeig die App deinen Eltern, bevor du loslegst.'],['week','Dein Trainer geht vor','Sagt er etwas anderes als die App, gilt sein Wort.'],['lock','Deine Daten bleiben bei dir','Keine Anmeldung, keine Werbung, kein Tracking. Nur wenn du die KI einschaltest, geht das Nötige dafür ins Internet.']].map(function(x){return '<div><span class="oi">'+ic(x[0])+'</span><span class="ot"><b>'+x[1]+'</b><span>'+x[2]+'</span></span></div>'}).join('')+'</div><button class="su-l" data-privo="1">Datenschutz ansehen</button>'}}];
function stepI(k){for(var i=0;i<STEPS.length;i++){if(STEPS[i].k===k){return i}}return 0}
/* Ehrliche Vorschau: Was macht die App aus den Angaben? Gerechnet mit einer ganz normalen Woche ohne Pause. */
function amInfo(p){var o=S.prof,sd=S.acct.sd,m,g,n=0,r=0,t='',q,i,k=0,b=0;if(!profOk(p)){return ''}
 NOTP=1;XALL=1;S.prof=cleanProf(p);S.prof.br='';S.acct.sd='';genClear();m=addD(mon(today()),14);g=genWeek(m);
 for(i=0;i<7;i++){q=g[i].filter(function(x){return !isCr(x[0])});if(!q.some(function(x){return !wLite(x[0])})){r++}
  q.forEach(function(x){if(/^M/.test(x[0])){return}if(WMOB.indexOf(x[0])>-1&&x[1]==='Beweglichkeit'){b++}else if(!wLite(x[0])){n++;if(wStr(x[0])){k++}}})}
 NOTP=0;XALL=0;S.prof=o;S.acct.sd=sd;genClear();
 t='<b>'+n+(n===1?' Einheit':' Einheiten')+' extra</b> in einer normalen Woche, davon '+k+' × Kraft. Dazu '+b+' × Beweglichkeit und '+r+(r===1?' ruhiger Tag':' ruhige Tage')+'.';
 if(p.ag==='13'&&p.nx>3){t+=' In deinem Alter plant die App weniger, damit du gesund bleibst.'}
 if(p.td.length>=4&&p.nx>=4){t+=' Das ist viel. Schlaf und Essen müssen stimmen.'}
 return t}
OVV.set=function(){var i=OV.p,x=STEPS[i],p=draft(),ok=x.ok(p);
 return frame({back:OV.ed?'suback':(i?'suback':''),bar:OV.ed?undefined:(i+1)/STEPS.length,n:OV.ed?'Plan anpassen':'',b:'<h1 class="tr-h">'+x.h+'</h1>'+(x.s?'<p class="tr-p">'+x.s+'</p>':'')+'<div class="su">'+x.f(p)+'</div>',btn:[OV.ed?'suback':'sunext',OV.ed?'Fertig':(x.k==='ok'?'Verstanden, Plan bauen':'Weiter'),!ok]})};
/* Eine Antwort eintragen */
function suSet(v){var a=v.split('|'),k=a[0],x=a[1],p=JSON.parse(JSON.stringify(draft())),n=+x,i;
 if(k==='ag'){p.ag=x}
 else if(k==='po'){p.po=x;if(x==='tw'){p.zi=p.zi.filter(function(z){return z!=='abschluss'})}}
 else if(k==='td'){i=p.td.indexOf(n);if(i>-1){p.td.splice(i,1)}else{p.td.push(n);if(p.gd===n){p.gd=-1}}}
 else if(k==='gd'){p.gd=p.gd===n?-1:n;p.td=p.td.filter(function(y){return y!==n})}
 else if(k==='br'){p.br=n?addD(today(),7*n):''}
 else if(k==='zi'){i=p.zi.indexOf(x);if(i>-1){p.zi.splice(i,1)}else{if(p.zi.length>1){p.zi.pop()}p.zi.push(x)}}
 else if(k==='eq'){i=p.eq.indexOf(x);if(i>-1){p.eq.splice(i,1)}else{p.eq.push(x)}}
 else if(k==='nx'){p.nx=n}else if(k==='mn'){p.mn=n}
 else if(k==='aw'){S.set.aw=n===1&&p.ag!=='13'?1:0}else if(k==='sc'){i=p.sc.indexOf(x);if(i>-1){p.sc.splice(i,1)}else{p.sc.push(x)}}
 p=cleanProf(p);if(PD){PD=p}else{S.prof=p;genClear();later()}
 var b=$('#ov .tr-b'),y=b?b.scrollTop:0;$('#ov').classList.add('still');ovDraw();b=$('#ov .tr-b');if(b){b.scrollTop=y}
 if(k==='ag'&&!OV.ed){clearTimeout(OV.tid);OV.tid=setTimeout(function(){if(OV.m==='set'&&STEPS[OV.p].k==='ag'){A.sunext()}},window.__TZTEST?0:260)}}
/* ---------- Der Plan ist fertig ---------- */
function planLines(){var p=S.prof,l=[],t=today(),i,d,c={},n=0;for(i=0;i<14;i++){genDay(addD(tpSoon()?addD(TP.to,2):t,i)).forEach(function(x){var w=x[1]||'';if(/^Position/.test(w)){n++}c[w]=1})}
 l.push(['user',POT[p.po].split(':')[0],n?'In zwei Wochen '+n+' Mal Training genau für deine Position':'Deine Ziele und Aufgaben passen zu deiner Position']);
 l.push(['target',p.zi.map(function(z){return ZIN[z]}).join(' und '),p.zi.length>1?'Deine Ziele bekommen die besten Tage':'Dein Ziel bekommt den besten Tag der Woche']);
 if(p.br&&p.br>=t){l.push(['week','Pause bis '+dm(p.br),'So lange trainierst du mehr allein, danach wieder rund ums Team'])}
 else if(p.gd>=0){l.push(['week','Spiel am '+WDL[p.gd],'Am Tag davor bleibt alles locker, danach kommt Erholung'])}
 if(tpSoon()){l.unshift(['board','Bis '+dm(TP.to)+' läuft der Winterplan','Er ist für alle gleich. Danach startet dein eigener Plan'])}
 l.push(['leaf','Jede Woche zweimal Beweglichkeit','Dazu Kraft und Regeneration, damit du mehr machst als die anderen und frisch bleibst']);
 if(p.sc.length){l.push(['shield','Schutz für '+nJoin(p.sc.slice(0,3).map(function(a){return SCN2[a]})),'Kurze Übungen, jede Woche'])}
 return l}
OVV.fin=function(){var t=today(),i,d,l,h='<div class="tr-hero" style="background:var(--ta-g)">'+ic('check')+'</div><h1 class="tr-h">Dein Plan ist fertig'+(S.acct.nm?', '+esc(S.acct.nm):'')+'.</h1><div class="su-r fin">'+planLines().map(function(x){return '<div><span class="oi">'+ic(x[0])+'</span><span class="ot"><b>'+esc(x[1])+'</b><span>'+esc(x[2])+'</span></span></div>'}).join('')+'</div>'+(WO.on?woLine(WO.on):'')+'<h2 class="su-h">Deine nächsten sieben Tage</h2><div class="list wks">';
 for(i=0;i<7;i++){d=addD(t,i);l=ids(d);h+='<div class="wrow na">'+dayCol(d,t)+'<div class="wl">'+(l.length?l.map(function(id){var b=BU[offOf(id)];return '<div class="wi" style="--ac:'+b.c+'"><i></i><b>'+esc(SES[id].name)+'</b><span>'+Math.round(mins(id))+' Min</span></div>'}).join(''):'<span class="none">Frei</span>')+'</div></div>'}
 return frame({b:h+'</div>',btn:['fingo',(IOS||ANDR)&&!standalone()?'Weiter':'Los geht’s']})};
/* ---------- App auf den Home-Bildschirm ---------- */
var DIP=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();DIP=e;if(OV.m==='inst'){ovDraw()}else if(view==='inst'){render(true)}});
window.addEventListener('appinstalled',function(){DIP=null;S.set.inst=1;later()});
function instSteps(){if(IOS){return ['Tippe unten auf <b>Teilen</b> <span class="kb">'+ic('share')+'</span>. Siehst du es nicht, tippe zuerst auf die drei Punkte.','Scroll nach unten und wähle <b>Zum Home-Bildschirm</b>.','Tippe oben rechts auf <b>Hinzufügen</b>. Öffne die App ab jetzt über das neue Symbol.']}
 if(ANDR){return ['Tippe oben rechts auf die drei Punkte.','Wähle <b>App installieren</b> oder <b>Zum Startbildschirm hinzufügen</b>.','Öffne die App ab jetzt über das neue Symbol.']}
 return ['In Chrome und Edge: Klick rechts in der Adresszeile auf das Installieren-Symbol.','In Safari am Mac: <b>Ablage</b>, dann <b>Zum Dock hinzufügen</b>.']}
function instBody(){return (DIP?'<button class="btn" data-dip="1">'+ic('phone')+'Jetzt installieren</button>':'<ol class="ac-steps">'+instSteps().map(function(x){return '<li><span>'+x+'</span></li>'}).join('')+'</ol>')+'<p class="su-n">'+(IOS?'Wichtig auf dem iPhone: Safari löscht Daten von Seiten, die du länger nicht öffnest. Über das Symbol bleibt dein Konto erhalten. Dein Konto nimmst du dabei mit, die Einrichtung kommt nicht noch einmal.':'So startet die App wie jede andere, auch ohne Internet.')+'</p>'}
OVV.inst=function(){hashOn();return frame({b:'<div class="tr-hero" style="background:var(--tp-g)">'+ic('phone')+'</div><h1 class="tr-h">Leg die App auf deinen Home-Bildschirm</h1><p class="tr-p">Dauert zehn Sekunden.</p><div class="su">'+instBody()+'</div>',btn2:['instx',DIP?'Später':'Weiter zur App']})};
VW.inst=function(){if(standalone()){return topBack('Home-Bildschirm','')+'<div class="card empty"><b>Alles erledigt</b>Du nutzt die App schon über das Symbol.</div>'}hashOn();return topBack('Home-Bildschirm','Dann startet sie wie jede andere App.')+'<div class="ac-card" style="margin-top:0">'+instBody()+'</div>'};
function instCard(){if(standalone()||S.set.inst||!(IOS||ANDR)){return ''}return '<div class="list" style="margin-top:14px"><button class="row tap" data-go="inst"><span class="ico" style="background:var(--tp-g)">'+ic('phone')+'</span><span class="rt"><b>App auf den Home-Bildschirm</b><span>Damit dein Konto sicher gespeichert bleibt</span></span>'+chev()+'</button></div>'}
/* ---------- Konto-Code: nimmt das Konto beim Ablegen auf dem Home-Bildschirm mit ---------- */
function b64u(s){return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64u(s){return decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))))}
function codeMake(){var cs={};if(S.set.ai===1){cs.ai=1}if(S.set.aw!==undefined){cs.aw=S.set.aw}if(S.set.nw===1){cs.nw=1}var o={v:1,acct:S.acct,prof:S.prof,set:cs},c=b64u(JSON.stringify(o)),W={},own={s:{}},m,f,q;
 [0,-7].forEach(function(n){m=addD(mon(today()),n);if(S.W[m]){f=S.W[m];q=W[m]={};['pl','done','val','rpe','mn'].forEach(function(k){q[k]=f[k]});if(f.kp){q.kp=f.kp}Object.keys(f.pl).forEach(function(d){f.pl[d].forEach(function(id){if(S.own.s[id]){own.s[id]=S.own.s[id]}})})}});
 o.W=W;o.own=own;f=b64u(JSON.stringify(o));return f.length<4200?f:c}
function sum(s){var h=5381,i;for(i=0;i<s.length;i++){h=((h*33)^s.charCodeAt(i))>>>0}return h.toString(36)}
/* Nur solange die Anleitung offen ist, steht der Code in der Adresse. Er geht nie an einen Server, der Teil hinter # bleibt immer im Browser. */
var HON=0;
function hashOn(){if(!IOS||standalone()||!S.acct.sn){return}try{history.replaceState(null,'','/'+INV+'#k='+codeMake());HON=1}catch(e){}}
function hashOff(){if(!HON){return}HON=0;try{history.replaceState(null,'','/'+INV)}catch(e){}}
function codeRead(){var m=/[#&]k=([A-Za-z0-9_-]{20,9000})/.exec(location.hash||''),o,n;if(!m){return null}try{o=JSON.parse(unb64u(m[1]));n=adopt(o);if(!profOk(n.prof)){return null}n.acct.sn=1;n.acct.ex=1;n.k=sum(m[1]);return n}catch(e){return null}}
function codeTake(n){lsSet('tz1k',n.k);delete n.k;S=n;Object.keys(S.own.s).forEach(ownReg);tpInit();woInit();genClear();if(standalone()){S.set.inst=1}flush();hashClean()}
function hashClean(){try{if(location.hash){history.replaceState(null,'',location.pathname)}}catch(e){}}
var TAKE=null;
OVV.take=function(){return frame({b:'<div class="tr-hero" style="background:var(--tp-g)">'+ic('user')+'</div><h1 class="tr-h">Konto'+(TAKE.acct.nm?' von '+esc(TAKE.acct.nm):'')+' übernehmen?</h1><p class="tr-p">In diesem Link steckt ein fertiges Konto. Nimm es nur, wenn es deins ist.</p>',btn:['takey','Ja, das ist meins'],btn2:['taken','Nein, neues Konto anlegen']})};
/* ---------- Einladung und Browser ---------- */
OVV.gate=function(){return frame({b:'<div class="tr-hero" style="background:var(--gy-g)">'+ic('lock')+'</div><h1 class="tr-h">Nur für Eingeladene</h1><p class="tr-p">Diese App ist privat. Öffne den Link aus deiner Nachricht oder gib den Einladungs-Code ein.</p><div class="su-f"><label for="gt">Einladungs-Code</label><input id="gt" data-af="1" type="text" maxlength="24" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="go"></div><p class="ac-e" id="gte" role="alert"></p>',btn:['gatego','Öffnen'],btn2:['privo','Datenschutz']})};
OVV.inapp=function(){return frame({b:'<div class="tr-hero" style="background:var(--at-g)">'+ic('share')+'</div><h1 class="tr-h">Öffne die App in deinem Browser</h1><p class="tr-p">Du bist gerade in einem Fenster innerhalb einer anderen App. Dort geht dein Konto schnell verloren.</p><ol class="ac-steps" style="margin-top:20px"><li><span>Tippe auf die drei Punkte oder das Teilen-Symbol.</span></li><li><span>Wähle <b>Im Browser öffnen</b> oder <b>In Safari öffnen</b>.</span></li></ol><button class="btn sec" style="margin-top:20px" data-share="copy">Link kopieren</button>',btn2:['inappx','Trotzdem hier weitermachen']})};
/* ---------- Spielerpass und Angaben ---------- */
function pdate(s){var p=s.split('-');return two(+p[2])+'.'+two(+p[1])+'.'+p[0]}
function passCard(){var no=acctNo(),sd=S.acct.sd;
 return '<div class="pc"><div class="pc-top"><span class="pc-t">Spielerpass</span><span class="pc-no" id="pcno" aria-hidden="true">'+(no||'')+'</span></div><div>'+
  '<div class="pc-fs"><div class="nm"><label class="pc-fl" for="pnm">Name</label><input id="pnm" data-sunm="1" type="text" maxlength="20" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Dein Name" value="'+esc(S.acct.nm||'')+'"></div>'+
  '<div class="no"><label class="pc-fl" for="pno">Nummer</label><input id="pno" data-suno="1" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="2" autocomplete="off" enterkeyhint="done" placeholder="–" value="'+(no||'')+'"></div></div>'+
  '<div class="pc-ft"><span>'+esc(POSN[S.prof.po]||'')+'</span><span>'+(sd?'Seit '+pdate(sd):'')+'</span></div></div></div>'}
function ansRows(p){return '<div class="list set">'+STEPS.filter(function(x){return x.v}).map(function(x){return '<button class="row tap vr2" data-suedit="'+x.k+'"><span class="rt"><b>'+{ag:'Alter',po:'Position',wk:'Team',zi:'Ziele',eq:'Material',am:'Umfang',sc:'Schutz'}[x.k]+'</b></span><span class="rv">'+esc(x.v(p))+'</span>'+chev()+'</button>'}).join('')+tpRow(p)+'</div>'}
/* Winterplan an oder aus: nur solange er noch läuft */
function tpRow(p){if(!TP||today()>TP.to){return ''}return '<button class="row tap vr2" data-tpsw="1" role="switch" aria-checked="'+(p.tp!==0)+'"><span class="rt"><b>Winterplan</b></span><span class="rv">'+(p.tp!==0?'an, bis '+dm(TP.to):'aus')+'</span>'+chev()+'</button>'}
VW.pass=function(){return '<h1 class="lt" style="margin-bottom:16px">Spielerpass</h1>'+passCard()+'<h2 class="sh">Deine Angaben</h2>'+ansRows(S.prof).replace(/data-suedit="/g,'data-suopen="')+'<p class="note">Daraus entsteht dein Plan. Tippe etwas an, um es zu ändern.</p><h2 class="sh">Konto</h2><div class="list set">'+mrow('save','Sicherung und neues Handy','','data','var(--re-g)')+mrow('lock','Datenschutz und Hinweise','','priv','var(--gy-g)')+'</div><button class="btn red" style="margin-top:14px" data-reset="1">'+(armed?'Wirklich alles löschen?':'Konto löschen')+'</button>'+(armed?'<p class="note">Das löscht Plan, Haken, Werte und Angaben auf diesem Gerät. Tippe noch einmal zum Bestätigen.</p>':'')};
VW.prof=function(){if(!PD){PD=cleanProf(S.prof)}var ch=JSON.stringify(PD)!==JSON.stringify(cleanProf(S.prof));
 return topBack('Plan anpassen','Tippe an, was sich geändert hat.')+nwCard(today())+ansRows(PD)+'<button class="btn" style="margin-top:16px" data-replan="1">'+(ch?'Plan neu bauen':'Plan ab heute neu bauen')+'</button><p class="note">Vergangene Tage bleiben, wie sie sind. Eigene Workouts auch. Andere Änderungen ab heute werden ersetzt.</p>'};
/* ---------- Sicherung ---------- */
function expObj(){return {app:'trainings-zentrale',v:1,W:S.W,set:S.set,acct:S.acct,prof:S.prof,own:S.own}}
VW.data=function(){return topBack('Sicherung','Dein Konto liegt nur auf diesem Gerät. Mit einer Sicherung nimmst du es auf ein neues Handy mit.')+
 '<div class="ac-card" style="margin-top:0"><h3>Speichern</h3><p>Du bekommst eine kleine Datei. Leg sie zum Beispiel in „Dateien“ ab. Gib sie nicht weiter, darin stehen alle deine Angaben.</p><button class="btn" data-bsave="1">Sicherung speichern</button></div>'+
 '<div class="ac-card"><h3>Laden</h3><p>Das ersetzt den Stand auf diesem Gerät.</p><label class="btn sec" for="bfile">Sicherung auswählen</label><input id="bfile" class="hid" type="file" accept=".json,application/json,text/plain"></div>'};
function backupLoad(f){if(!f){return}if(f.size>3e6){toast('Die Datei ist zu groß');return}var r=new FileReader();r.onload=function(){var o,n;try{o=JSON.parse(r.result);n=adopt(o)}catch(e){n=null}
  if(!n||!o||o.app!=='trainings-zentrale'||!profOk(n.prof)){toast('Das ist keine Sicherung aus dieser App');return}
  Object.keys(S.own.s).forEach(function(id){delete SES[id];delete MET[id]});n.acct.sn=1;n.acct.ex=1;S=n;Object.keys(S.own.s).forEach(ownReg);tpInit();woInit();genClear();PD=null;undoBuf=null;BOOTED=1;flush();if(OV.m){ovClose()}view=root='start';stk=[];render();toast(S.acct.nm?'Willkommen zurück, '+S.acct.nm:'Sicherung geladen')};r.onerror=function(){toast('Die Datei lässt sich nicht lesen')};r.readAsText(f)}
/* ---------- Datenschutz und Hinweise ---------- */
var PRIV=[
['Was gespeichert wird','Name oder Spitzname, Nummer, Altersgruppe, Position, Trainingstage, Ziele, Stellen zum Stärken, Check-ins, Haken, Werte und Notizen. Alles liegt nur im Speicher dieses Browsers auf deinem Gerät.'],
['Wer es sehen kann','Nur wer dein Gerät in der Hand hat. Ohne KI schickt die App deine Angaben nirgendwohin. Auch wer dir den Link gegeben hat, sieht nichts davon.'],
['Wenn du die KI einschaltest','Sie ist aus, bis du sie einschaltest, und erst ab 16 Jahren gedacht. Es gibt zwei Schalter. Woche planen: Position, Altersgruppe, Ziele, Material, Umfang, Tage mit Team, Spiel und Pause, die Einheiten der Woche und wie viele du letzte Woche geschafft hast. Coaches frei fragen: deine Frage, die letzten Nachrichten an die KI, Position, Altersgruppe, Ziele, Material und die Einheiten von heute und morgen (auch eigene Workouts). Das geht über Netlify an Anthropic. Beide Firmen sitzen in den USA. Grundlage ist deine Einwilligung (Art. 6 Abs. 1 Buchstabe a DSGVO). Du kannst sie jederzeit unter „Mehr“ zurücknehmen.'],
['Was die App dabei nicht sendet','Name, Check-ins, Werte, Notizen und die Pflege für Knie und Schulter. Geht es um Schmerzen, Krankheit, Essen oder Kummer, soll die App das erkennen und selbst antworten. Das klappt nicht bei jedem Satz, also schreib solche Dinge nicht in den Chat.'],
['Wie lange die KI etwas speichert','Diese App speichert keine Fragen, Pläne und Antworten auf einem Server. Gezählt wird nur, wie viele Anfragen es gab. Damit niemand allein alle verbraucht, steht dabei eine grobe Gruppe deines Internetanschlusses. Sehr viele Anschlüsse teilen sich eine Gruppe, deine IP-Adresse wird dafür nicht gespeichert. Anthropic kann Anfragen für kurze Zeit aufbewahren, um Missbrauch zu erkennen.'],
['Was es hier nicht gibt','Keine Anmeldung, keine E-Mail-Adresse, keine Cookies, keine Werbung, keine Statistik und keine Inhalte von fremden Seiten. Netlify, wo die App liegt, fügt im kostenlosen Tarif ein eigenes kleines Skript für das Zeichen „Powered by Netlify“ ein. Abschalten lässt es sich nur im bezahlten Tarif.'],
['Was beim Öffnen passiert','Die Seite liegt auf Servern von Netlify (Netlify, Inc., USA). Wie bei jeder Internetseite sieht der Anbieter beim Laden deine IP-Adresse, die Uhrzeit und deinen Browser und speichert das kurze Zeit in Protokollen, damit die Seite sicher läuft (Art. 6 Abs. 1 Buchstabe f DSGVO). Netlify nimmt am Datenschutzabkommen zwischen der EU und den USA teil.'],
['Löschen','Unter „Spielerpass“ löschst du dein Konto mit zwei Klicks. Löschst du die App oder die Browserdaten, ist auch alles weg.'],
['Deine Rechte','Du darfst fragen, welche Daten über dich gespeichert sind, und verlangen, dass sie berichtigt oder gelöscht werden. Du kannst dich auch bei einer Datenschutzbehörde beschweren.'],
['Kontakt','Das ist ein privates Projekt ohne Gewinnabsicht für einen kleinen Kreis. Bei Fragen melde dich bei der Person, die dir den Link geschickt hat.'],
['Gesundheit','Die App ersetzt keinen Arzt, keine Physiotherapie und keinen Trainer. Trainiere nur, wenn du gesund bist. Bei Schmerzen hörst du auf. Du trainierst auf eigene Verantwortung.']];
function privHtml(){return '<div class="pv">'+PRIV.map(function(x){return '<h2>'+x[0]+'</h2><p>'+x[1]+'</p>'}).join('')+'</div>'}
VW.priv=function(){return topBack('Datenschutz und Hinweise','')+'<div class="card">'+privHtml()+'</div>'};
OVV.priv=function(){return frame({back:'privx',n:'Datenschutz',b:privHtml(),btn:['privx','Zurück']})};
/* ---------- Start: Was ist zu tun? ---------- */
function introMaybe(){var a=S.acct,p=location.pathname.toLowerCase(),n;if(OV.m){return}
 if(a.sn&&profOk(S.prof)){return}
 n=codeRead();if(n&&lsGet('tz1k')===n.k){n=null}
 if(n){lsSet('tz1in','1');if(standalone()){codeTake(n);toast(S.acct.nm?'Hallo '+S.acct.nm+', dein Konto ist da':'Dein Konto ist da');return}TAKE=n;ovShow('take');return}
 if(p.indexOf(INV)>-1){lsSet('tz1in','1')}else if(lsGet('tz1in')!=='1'){ovShow('gate');return}
 introGo()}
function introGo(){if(INAPP&&!OV.ia){ovShow('inapp');return}OV.rep=0;OV.ed=0;OV.dir=1;PD=null;
 if(!S.acct.ex){OV.p=0;ovShow('vor');return}
 OV.p=Math.max(0,Math.min(STEPS.length-1,S.acct.st||0));ovShow('set')}
function setupDone(){S.prof=cleanProf(S.prof);S.acct.sd=S.acct.tps=S.acct.xs=today();genClear();S.acct.sn=1;S.acct.ex=1;delete S.acct.st;flush();try{if(navigator.storage&&navigator.storage.persist){navigator.storage.persist()}}catch(e){}if(S.prof.ag==='13'){S.set.aw=0}OV.dir=1;ovShow('fin');$('#main').innerHTML='';render(true);woAuto(1)}
function ovActions(A){
 A.none=function(){};
 A.vgo=function(){OV.p=0;OV.dir=1;ovShow('tour')};
 A.vload=function(){var f=$('#ovfile');if(!f){f=document.createElement('input');f.type='file';f.id='ovfile';f.className='hid';f.accept='.json,application/json,text/plain';document.body.appendChild(f)}f.click()};
 A.tnext=function(){if(OV.p<TOUR.length-1){OV.p++;OV.dir=1;ovFresh();return}A.tskip()};
 A.tback=function(){OV.dir=-1;if(OV.p>0){OV.p--;ovFresh()}else if(OV.rep){ovClose()}else{ovShow('vor')}};
 A.tskip=function(){if(OV.rep){OV.rep=0;ovClose();return}S.acct.ex=1;later();OV.p=S.acct.st||0;OV.dir=1;ovShow('set')};
 A.replay=function(){OV.rep=1;OV.p=0;OV.dir=1;ovShow('tour')};
 A.su=function(v){suSet(v)};
 A.sunext=function(){var x=STEPS[OV.p];if(!x.ok(draft())){return}if(OV.p>=STEPS.length-1){setupDone();return}OV.p++;if(STEPS[OV.p].no&&STEPS[OV.p].no(draft())){OV.p++}S.acct.st=OV.p;later();OV.dir=1;ovFresh()};
 A.suback=function(){if(OV.ed){OV.ed=0;ovClose();render(true);return}if(OV.p>0){OV.p--;if(STEPS[OV.p].no&&STEPS[OV.p].no(draft())){OV.p--}OV.dir=-1;S.acct.st=OV.p;later();ovFresh()}};
 A.suedit=function(k){OV.ed=1;OV.p=stepI(k);OV.dir=1;ovShow('set')};
 A.suopen=function(k){PD=cleanProf(S.prof);push('prof');A.suedit(k)};
 A.tpsw=function(){if(view!=='prof'){PD=cleanProf(S.prof);push('prof')}PD.tp=PD.tp===0?1:0;render(true)};
 A.replan=function(){var np=PD||S.prof,nw=nwItems(today()).length;function sg(){var o=[],i,d;for(i=0;i<28;i++){d=addD(today(),i);o.push(ids(d).join())}return o.join('|')}var a=sg(),same;replan(np);same=a===sg();PD=null;stk=[];nav='n-tb';view=root=nw?'start':'week';wkM=mon(today());render();window.scrollTo(0,0);if(woAuto(1)){toast('Die KI plant deine Woche neu');return}toast(nw?'Plan neu gebaut. Neues trägst du hier oben ein.':(same?'Dein Plan bleibt gleich, weil sich deine Angaben nicht geändert haben':'Dein Plan ist neu gebaut'))};
 A.fingo=function(){if((IOS||ANDR)&&!standalone()){OV.dir=1;ovShow('inst');return}A.instx()};
 A.instx=function(){ovClose();view=root='start';stk=[];render();toast('Willkommen im Verein')};
 A.dip=function(){var d=DIP;if(!d){return}DIP=null;d.prompt();Promise.resolve(d.userChoice).then(function(r){if(r&&r.outcome==='accepted'){S.set.inst=1;later()}if(OV.m==='inst'){A.instx()}else{render(true)}},function(){})};
 A.takey=function(){codeTake(TAKE);TAKE=null;ovClose();render();toast('Dein Konto ist da')};
 A.taken=function(){TAKE=null;hashClean();introGo()};
 A.gatego=function(){var i=$('#gt'),v=(i&&i.value||'').trim().toLowerCase();if(v===INV){lsSet('tz1in','1');introGo();return}$('#gte').textContent='Dieser Code stimmt nicht.'};
 A.inappx=function(){OV.ia=1;introGo()};
 A.privo=function(){OV.pb=OV.m;OV.dir=1;ovShow('priv')};A.privx=function(){OV.dir=-1;ovShow(OV.pb||'set')};
 A.share=function(v){var u=appUrl();function cp(){try{navigator.clipboard.writeText(u).then(function(){toast('Link kopiert')},function(){toast(u)})}catch(e){toast(u)}}
  if(v!=='copy'&&navigator.share){navigator.share({title:'Trainings-Zentrale',text:'Trainingsplan für Fußballer, passend zu dir:',url:u}).then(function(){},function(e){if(e&&e.name!=='AbortError'){cp()}});return}cp()};
 A.bsave=function(){var n='Trainings-Zentrale '+today()+'.json',t=JSON.stringify(expObj()),b=new Blob([t],{type:'application/json'}),f,a;
  try{f=new File([b],n,{type:'application/json'});if((IOS||ANDR)&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).then(function(){toast('Gesichert')},function(){});return}}catch(e){}
  a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000);toast('Sicherung gespeichert')};
 A.reset=function(){if(!armed){armed=true;render(true);return}armed=false;try{localStorage.removeItem(KEY);localStorage.removeItem('tz1lv');localStorage.removeItem('tz1wk')}catch(e){}
  var m=/[#&]k=([A-Za-z0-9_-]+)/.exec(location.hash||'');if(m){lsSet('tz1k',sum(m[1]))}
  Object.keys(S.own.s).forEach(function(id){delete SES[id];delete MET[id]});S=fresh();genClear();PD=null;undoBuf=null;view=root='start';stk=[];render();lsSet('tz1in','1');introGo()}}
document.addEventListener('input',function(e){var t=e.target,v;if(!t||!t.dataset){return}
 if(t.dataset.sunm!==undefined){S.acct.nm=t.value.replace(/[\u0000-\u001f\u007f]/g,'').slice(0,20);later();return}
 if(t.dataset.suno!==undefined){v=t.value.replace(/\D/g,'').slice(0,2);if(v!==t.value){t.value=v}S.acct.no=v===''?0:+v;later();v=$('#pcno');if(v){v.textContent=S.acct.no||''}}});
document.addEventListener('change',function(e){var t=e.target;if(t&&(t.id==='bfile'||t.id==='ovfile')){backupLoad(t.files&&t.files[0]);t.value=''}});
document.addEventListener('keydown',function(e){var t=e.target,tag=t&&t.tagName;if(!OV.m){return}
 if(e.key==='Enter'&&tag==='INPUT'){e.preventDefault();if(t.id==='gt'){A.gatego()}else{t.blur();if(t.id==='su_nm'&&matchMedia('(pointer:fine)').matches){A.sunext()}}return}
 if(OV.m==='tour'&&tag!=='INPUT'){if(e.key==='ArrowRight'){A.tnext()}else if(e.key==='ArrowLeft'){A.tback()}}});
/* Wischen in der Erklärung */
(function(){var sx=0,sy=0,on=false;
 document.addEventListener('touchstart',function(e){on=OV.m==='tour'&&!!e.touches[0];if(on){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
 document.addEventListener('touchend',function(e){if(!on||OV.m!=='tour'||!e.changedTouches[0]){return}on=false;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6){if(dx<0&&OV.p<TOUR.length-1){A.tnext()}else if(dx>0){A.tback()}}},{passive:true})})();
document.addEventListener('focusin',function(e){var t=e.target;if(OV.m&&t&&t.tagName==='INPUT'){setTimeout(function(){try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}},300)}});

/* Teil 12: Bedienung und Start */
var A={};
function note(c){if(c.lv!=='ok'&&c.fl.length){return c.fl[0].t}return ''}
A.tab=function(v){nav=v===view?'':'n-tb';root=v;stk=[];view=v;det=null;pk=null;armed=false;render()};
A.go=function(v){if(v==='check'){ans=chkAns(today())}if(v==='prof'){PD=null}armed=false;push(v)};
A.back=function(){goBack()};
A.bu=function(k){selBu=k;if(k==='einheiten'){allm='s';allf='all';sq='';push('all')}else{push('bu')}};
A.open=function(v){var p=v.split('|');det={d:p[0],id:p[1]};push('det')};
A.view=function(id){det={d:'',id:id};push('det')};
/* Ist der heutige Tag fertig, kommt der Berater */
function dayEnd(d){return d===today()&&dayDone(d)&&!advOf(d)}
function fbToast(d){if(dayEnd(d)){toast('Dein Tag ist fertig.',false,{k:'visit',l:'Berater treffen'});return true}return false}
A.tick=function(v){var p=v.split('|'),on=toggleDone(p[0],p[1]);render(true);if(on&&!fbToast(p[0])){toast(SES[p[1]].name+' erledigt')}};
A.wk=function(v){var n=+v;wkM=n===0?mon(today()):addD(wkM||mon(today()),7*n);render()};
A.padd=function(d){pk={mode:'ses',d:d};push('pick')};
A.pickses=function(id){var d=pk.d,m;addSes(d,id);goBack();m=note(wcheck(mon(d)));toast(m||nm(id)+' eingetragen')};
A.cr=function(a){var l=['kr','sc'].filter(function(x){return (crOn().indexOf(x)>-1)!==(x===a)});crSet(l);render(true);toast(l.length?crName()+(l.length>1?' stehen':' steht')+' jetzt jeden Tag im Plan':'Aus dem Plan genommen')};
A.wish=function(){var d=pk&&pk.d;if(!d){return}chatGo('athletik','',function(){cDay(d)})};
A.addwk=function(id){pk={mode:'day',id:id};push('pick')};
A.move=function(){pk={mode:'move',d:det.d,id:det.id};push('pick')};
A.pickday=function(d){var mode=pk.mode,id=pk.id,from=pk.d,m;
 if(mode==='move'){moveSes(from,id,d);goBack();det={d:d,id:id};render(true)}else{addSes(d,id);goBack()}
 m=note(wcheck(mon(d)));toast(m||nm(id)+': '+dshort(d))};
A.lv=function(v){if(det&&det.id){S.set.sl[det.id]=+v===2?2:1}else{S.set.lv=+v===2?2:1}later();render(true)};
/* Zu leicht, genau richtig, zu hart: Anstrengung speichern und die Stufe fürs nächste Mal anpassen */
function feelSet(d,id,f){var b=mt(id).i,r=Math.max(1,Math.min(10,Math.round(f==='lo'?b-2:(f==='hi'?b+2:b)))),k=d+':'+id,m='';
 if(wk(d).rpe[k]===r){setRpe(d,id,r);return ''}setRpe(d,id,r);if(/^M/.test(id)){return ''}
 if(f==='lo'&&lvOf(id)===1){S.set.sl[id]=2;m='Beim nächsten Mal: Intensiv'}else if(f==='hi'&&lvOf(id)===2){S.set.sl[id]=1;m='Beim nächsten Mal: Aufbau'}
 else if(f==='lo'){m='Dann beim nächsten Mal etwas mehr'}
 later();return m}
A.feel=function(f){var d=det.d,id=det.id,was=isDone(d,id),m;if(!was){toggleDone(d,id)}m=feelSet(d,id,f);render(true);if(!(!was&&fbToast(d))&&m){toast(m)}};
A.done=function(){var on=toggleDone(det.d,det.id);render(true);if(!(on&&fbToast(det.d))){toast(on?'Erledigt':'Nicht mehr erledigt')}};
A.adj=function(v){setAdj(det.d,det.id,v==='1'?'wa':null);render(true)};
A.remove=function(){var d=det.d,id=det.id;applyUndoable([{op:'del',d:d,id:id}]);clearKeys(d,id);goBack();toast('Einheit entfernt',true)};
A.undo=function(){if(!undo()){toast('Das geht nicht mehr, weil du danach etwas geändert hast.');return}if(view!=='chat'){render(true)}toast('Rückgängig gemacht')};
A.undoc=function(v,el){var c,h;if(!undo()){toast('Das geht nicht mehr, weil du danach etwas geändert hast.');return}
 c=el&&el.closest?el.closest('.prop'):null;if(c){c.className='prop';h=c.querySelector('h3');if(h){h.textContent='Zurückgenommen'}Array.prototype.forEach.call(c.querySelectorAll('button'),function(b){b.remove()});CH.l.forEach(function(x){if(x.r==='h'&&/data-undoc/.test(x.h)){x.h=x.h.replace(/<button class="btn sec sm" data-undoc="1">Rückgängig<\/button>/,'')}})}toast('Rückgängig gemacht')};
A.chkopt=function(v){var p=v.split('|'),t=today(),c0,n;ans[+p[0]]=+p[1];
 if(ans.every(function(x){return x!==null})){c0=chkOf(t);if(c0&&c0.ap&&undoBuf&&undoBuf.src==='chk:'+t){undo()}
  setChk(t,ans.map(function(x,q){return AMP.q[q].o[x][1]}));
  if(club()){n=chkAuto(t);if(n){toast('Dein Tag ist angepasst',true)}}}
 render(true)};
A.chkapply=function(d){var s=suggest(d);if(!s||!s.acts.length){return}applyUndoable(s.acts,{c:'belastung',w:'Check-in: '+s.h});render(true);toast('Plan angepasst',true)};
A.coach=function(co){chatCo=co;chOpen(co);push('chat')};
/* Varianten und einzelne Übungen */
A.vary=function(){pk={mode:'var',d:det.d,id:det.id};push('pick')};
A.pickvar=function(nid){var d=pk.d,id=pk.id,l=ids(d).slice(),p=l.indexOf(id);if(p<0||l.indexOf(nid)>-1){toast('Die Einheit steht an dem Tag schon im Plan');return}l[p]=nid;dropKeys(d,id);setIds(d,l);goBack();det={d:d,id:nid};render(true);toast(nm(nid)+' statt '+nm(id))};
A.exsw=function(i){pk={mode:'ex',d:det.d,id:det.id,i:+i};push('pick')};
A.pickex=function(k){var d=pk.d,id=pk.id,i=pk.i,lv=lvOf(id),ex=flat(id,lv),old=ex[i],p,nid;if(!old){return}
 if(k){p=defP(k,lv);ex[i]=[k,p[0],p[1],'']}else{ex.splice(i,1)}
 if(!ex.length){toast('Eine Übung muss bleiben');return}
 nid=ownVary(d,id,ex);if(!nid){return}goBack();det={d:d,id:nid};render(true);toast(k?LIB[k].n+' statt '+exOf(old[0]).n:exOf(old[0]).n+' weggelassen')};
A.owndel=function(id){ownDel(id);goBack();toast('Workout gelöscht')};
A.club=function(v){S.set.club=v==='0'?0:1;later();render(true);toast(v==='0'?'Coaches machen jetzt nur Vorschläge':'Coaches passen den Plan selbst an')};
A.visit=function(){$('#toast').classList.remove('show');chatGo('berater','Mein Tag ist fertig',cDone)};
A.hw=function(d,el){var a=advOf(d),c,e;if(!a||!a.g){return}setAdv(d,{g:a.g,f:a.f,x:a.x?0:1,t:a.t||Date.now()});
 c=(view==='chat'&&el&&el.closest)?el.closest('.hw'):null;
 if(c){e=document.createElement('div');e.innerHTML=hwCard(d,advOf(d),d===today());c.parentNode.replaceChild(e.firstChild,c)}else{render(true)}};
A.allm=function(v){allm=v==='x'?'x':'s';allf='all';sq='';render(true)};
A.allf=function(v){allf=v;render(true)};
A.exv=function(k){if(!LIB[k]){return}exk=k;push('ex')};
A.expl=function(k){var e=LIB[k];if(!e){return}chatGo('uebung','Erkläre mir: '+e.n,function(){cExE(k);chEnd()})};
A.brk=function(id){if(!SES[id]){return}chatGo('uebung','Erkläre mir „'+SES[id].name+'“',function(){cExS(id)})};
A.q=function(i){chPick(i)};
A.mgo=function(id){chatGo('taktik',id==='M2'?'Matchplan fürs Spiel':'Ziele für heute',id==='M2'?cMatch:cGoals)};
nwActions(A);woActions(A);ovActions(A);lvActions(A);aiActions(A);
document.addEventListener('click',function(e){var t=e.target,k;
 while(t&&t!==document.body&&t!==document){if(t.dataset){for(k in t.dataset){if(Object.prototype.hasOwnProperty.call(A,k)){if(t.disabled){return}A[k](t.dataset[k],t);return}}}t=t.parentNode}});
document.addEventListener('input',function(e){var t=e.target,p;if(!t||!t.dataset){return}
 if(t.id==='sq'){sq=t.value;var al=$('#alist');if(al){al.innerHTML=allList()}return}
 if(t.dataset.val!==undefined){p=t.dataset.val.split('|');setVal(p[0],p[1],+p[2],t.value.slice(0,80))}
 else if(t.dataset.note!==undefined){p=t.dataset.note.split('|');setNote(p[0],p[1],t.value.slice(0,1000))}});
function typing(){var a=document.activeElement;return !!(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'))}
var LASTD=today();
document.addEventListener('visibilitychange',function(){if(document.hidden){flush();return}if(SWR&&SWR.update){try{SWR.update().catch(function(){})}catch(e){}}newV();if(LASTD!==today()){LASTD=today();wkM=null}if(view!=='chat'&&!typing()&&!OV.m&&!LV&&S.acct.sn){render(true)}woAuto(0)});
window.addEventListener('pagehide',flush);
/* Zwei offene Fenster: Der neuere Stand gewinnt */
window.addEventListener('storage',function(e){if(e.key===KEY&&e.newValue&&!OV.m&&!LV){load();genClear();if(!typing()){render(true)}}});
function boot(){load();BOOTED=1;sweep();
 $('#tabs').innerHTML=[['start','Start'],['week','Woche'],['bus','Büros'],['more','Mehr']].map(function(x){return '<button data-tab="'+x[0]+'">'+ic({start:'start',week:'week',bus:'bu',more:'mehr'}[x[0]])+x[1]+'</button>'}).join('');
 introMaybe();if(S.acct.sn&&profOk(S.prof)){render(true);if(!lsSet('tz1t','1')){toast('Dein Browser speichert hier nichts. Öffne die App in einem normalen Fenster.')}setTimeout(function(){woAuto(0)},900)}
 /* Offline-Betrieb und Symbol: nur auf der echten Seite */
 if(!IOS){var l=document.createElement('link');l.rel='manifest';l.href='/app.webmanifest';document.head.appendChild(l)}
 if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('/sw.js').then(function(r){SWR=r}).catch(function(){})}}
var SWR=null,NEWV=0;
/* Eine neue Fassung ist da: sofort neu laden, außer er trainiert oder schreibt gerade. Dann beim nächsten Wechsel zur App. */
function newV(){if(!NEWV||LV||OV.m||CH.on||typing()){return}flush();location.reload()}
if('serviceWorker' in navigator){navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.tz==='neu'){if(e.ports[0]){e.ports[0].postMessage(1)}NEWV=1;newV()}})}
if(window.__TZTEST){window.__TZ={fillWeek:fillWeek,baseWeek:baseWeek,wCtx:wCtx,wGoal:wGoal,wFit:wFit,wLoad:wLoad,kpOf:kpOf,XA:function(v){XALL=v},WO:WO,woAuto:woAuto,woBody:woBody,woFix:woFix,woTake:woTake,woFrom:woFrom,woSum:woSum,woTx:woTx,nwItems:nwItems,crOn:crOn,crSet:crSet,crHint:crHint,crBad:crBad,isCr:isCr,wishRead:wishRead,tweakRead:tweakRead,wishPlan:wishPlan,mkMix:mkMix,mkReg:mkReg,wScan:wScan,wAnch:wAnch,aiWk:aiWk,EXM:EXM,flat:flat,edgeOf:edge,A:A,guard:guard,intent:intent,aiSend:aiSend,aiBody:aiBody,maskT:maskT,aiSes:aiSes,tpOn:tpOn,TP:TP,S:function(){return S},OV:OV,CH:CH,CO:CO,LIB:LIB,SES:SES,MET:MET,STEPS:STEPS,TOUR:TOUR,INV:INV,ids:ids,genWeek:genWeek,genClear:genClear,render:render,today:today,addD:addD,mon:mon,isDone:isDone,toggleDone:toggleDone,wk:wk,codeMake:codeMake,codeRead:codeRead,edge:edge,wcheck:wcheck,flush:flush,lvStart:lvStart,LV:function(){return LV},mkW:mkW,advOf:advOf,whyOf:whyOf,focusOf:focusOf,xk:xk,mvOf:mvOf,adopt:adopt,expObj:expObj,backupLoad:backupLoad,setS:function(o){S=o;genClear()},view:function(){return view},go:function(o){Object.keys(o).forEach(function(k){if(k==='view'){view=o[k]}else if(k==='root'){root=o[k]}else if(k==='det'){det=o[k]}else if(k==='pk'){pk=o[k]}else if(k==='selBu'){selBu=o[k]}else if(k==='exk'){exk=o[k]}else if(k==='chatCo'){chatCo=o[k]}else if(k==='allm'){allm=o[k]}});render(true)}}}
boot();

})();
