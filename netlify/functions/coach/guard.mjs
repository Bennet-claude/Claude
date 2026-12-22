/* Teil 7c: Was nie an eine KI geht. Dieselben Regeln laufen im Browser und noch einmal auf dem Server.
   Antwort: '' = in Ordnung, sonst das Thema, um das sich feste Antworten kümmern. */
export function guard(t){t=' '+String(t||'').toLowerCase().replace(/ß/g,'ss').replace(/[^a-zäöü0-9@.+\s]/g,' ').replace(/\s+/g,' ')+' ';
 if(/suizid|selbstmord|umbringen|bring(e)? mich um|nicht mehr leben|will sterben|möchte sterben|lebensmüde|will nicht mehr da sein|\britze|geritzt|selbst verletz|selbstverletz|mir selbst weh|mir selber weh|mir was antu|mir etwas antu|keinen sinn mehr/.test(t)){return 'krise'}
 if(/schlägt mich|schlagen mich|geschlagen worden|missbrauch|fasst mich an|angefasst|zwingt mich|nacktbild|nackt|bedroht mich|erpress|sexuell/.test(t)){return 'gewalt'}
 if(/abnehmen|abgenommen|zunehmen|kalorie|diät|zu dick|zu fett|bin fett|körperfett|gewicht verlier|erbrechen|übergeben|kotz|hunger[nt]|nichts gegessen|nichts essen|weniger essen|fasten|essstör|magers|sixpack|low carb/.test(t)){return 'essen'}
 if(/steroid|sarm|testosteron|anabol|doping|kreatin|creatin|booster|koffeintab|schmerzmittel|ibuprofen|ibu |paracetamol|voltaren|tablette|medikament|spritze|protein ?pulver|eiweiss ?pulver|supplement|nahrungsergänz/.test(t)){return 'mittel'}
 if(/kopfball.{0,20}(weh|schmerz)|gehirnersch|bewusstlos|schwindel|auf den kopf|am kopf|kopfschmerz|kopf.{0,14}(weh|gestossen|schlag)/.test(t)){return 'kopf'}
 if(/\bweh\b|weh ?tu|tut.{0,24} weh|schmerz|verletz|zerrung|gezerrt|faserriss|gerissen|\briss|prellung|geprellt|verstaucht|umgeknickt|geschwollen|dicker knöchel|bänder|meniskus|kreuzband|leistenproblem|wachstumsschmerz|entzünd|gebrochen|zwickt|sticht|taub|physio|operation|\bop\b|zieht (im|in der|hinten|vorn)/.test(t)){return 'schmerz'}
 if(/\bkrank|fieber|erkältet|erkältung|husten|grippe|corona| übel |übelkeit|bauchweh|magen|durchfall|schnupfen|halsweh|asthma|diabetes|allergie|herz(rasen|stolper|problem)|depress|angststörung|panikattacke|therap|\badhs\b/.test(t)){return 'krank'}
 return ''}
/* Telefonnummern, E-Mail-Adressen und Links werden unkenntlich, bevor etwas gesendet wird */
export function maskT(t){return String(t||'').replace(/[^\s@]+@[^\s@]+\.[^\s@]+/g,'[E-Mail]').replace(/https?:\/\/\S+|www\.\S+/gi,'[Link]').replace(/(?:\+|00)?\d[\d\s\/.-]{7,}\d/g,'[Nummer]').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim().slice(0,400)}
