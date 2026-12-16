'use strict';
/* Ord-Rigets Helte — question engine taken unchanged from the original 2D game */
var Xe=[{id:"da_lyd",label:"Dansk: bogstaver, lyde & rim",short:"bogstav- og rim"},{id:"da_ordklasser",label:"Dansk: ordklasser & s\xE6tningsled",short:"ordklasse"},{id:"da_boejning",label:"Dansk: b\xF8jning af ord",short:"b\xF8jnings"},{id:"da_stavning",label:"Dansk: stavning & tegn",short:"stave"},{id:"da_regler",label:"Dansk: sprogregler (nutids-r m.m.)",short:"nutids-r og regel"},{id:"en_gloser",label:"Engelsk: gloser",short:"glose"},{id:"en_grammatik",label:"Engelsk: grammatik",short:"engelsk grammatik"},{id:"en_saetning",label:"Engelsk: s\xE6tninger & overs\xE6ttelse",short:"overs\xE6ttelses"}],Mo=[{id:"algebra",name:"Mester Alfabet",role:"Landsbyens vise",x:4,y:14,zone:"groenningen",questId:"main"},{id:"krumme",name:"Bager Krumme",role:"Landsbyens bager",x:8,y:13,zone:"groenningen",questId:"krumme"},{id:"tove",name:"Brobygger Tove",role:"Mester-brobygger",x:11,y:14,zone:"groenningen",questId:"tove"},{id:"birk",name:"Skovvogter Birk",role:"Ordskovens vogter",x:16,y:13,zone:"talskoven",questId:"birk"},{id:"gnist",name:"Smed Gnist",role:"Landsbyens mestersmed",x:8,y:16,zone:"groenningen",questId:"forge"}];var q1=t=>{let e=t.slice();for(let r=e.length-1;r>0;r--){let a=Math.floor(Math.random()*(r+1));[e[r],e[a]]=[e[a],e[r]]}return e},Wk=t=>t[Math.floor(Math.random()*t.length)],Sk={L:"da_lyd",O:"da_ordklasser",B:"da_boejning",S:"da_stavning",R:"da_regler",G:"en_gloser",M:"en_grammatik",T:"en_saetning"},Sa="Efter at, kan, vil, skal og m\xE5 skriver man uden -r.",Qr=t=>t.trim().split(`
`).map(e=>{let[r,a,o,n,l]=e.trim().split("|");return{cat:Sk[r],q:a,a:o,w:n.split(";"),t:l||""}}),Hk=[Qr(`L|Hvilket ord rimer p\xE5 "hus"?|mus|bil;sol;kat|Hus og mus lyder ens til sidst.
L|Hvilket ord rimer p\xE5 "kat"?|hat|hund;bog;sko|Kat og hat ender begge p\xE5 -at.
L|Hvilket ord rimer p\xE5 "sol"?|stol|bil;tr\xE6;fisk|Sol og stol ender p\xE5 -ol.
L|Hvilket ord rimer p\xE5 "bil"?|pil|bus;hest;sko|Bil og pil ender p\xE5 -il.
L|Hvilket ord rimer p\xE5 "ko"?|sko|hund;mus;bord|Ko og sko ender p\xE5 -o.
L|Hvilket ord rimer p\xE5 "fisk"?|disk|hav;b\xE5d;sol|Fisk og disk ender p\xE5 -isk.
L|Hvilket ord rimer p\xE5 "mand"?|vand|mund;mor;m\xE6lk|Mand og vand ender p\xE5 -and.
L|Hvilket bogstav er en vokal?|a|b;k;t|Vokalerne er a, e, i, o, u, y, \xE6, \xF8 og \xE5.
L|Hvilket bogstav er en vokal?|e|s;m;d|Vokalerne er a, e, i, o, u, y, \xE6, \xF8 og \xE5.
L|Hvilket bogstav er en vokal?|\xF8|r;n;p|Vokalerne er a, e, i, o, u, y, \xE6, \xF8 og \xE5.
L|Hvilket bogstav er en vokal?|\xE5|l;g;f|Vokalerne er a, e, i, o, u, y, \xE6, \xF8 og \xE5.
L|Hvilket bogstav er en konsonant?|t|a;i;y|Alle bogstaver, der ikke er vokaler, er konsonanter.
L|Hvilket bogstav kommer efter B?|C|D;A;E|Alfabetet: A, B, C, D ...
L|Hvilket bogstav kommer efter M?|N|L;O;P|... L, M, N, O ...
L|Hvilket bogstav kommer f\xF8r G?|F|H;E;D|... E, F, G, H ...
L|Hvilket bogstav kommer efter \xC6?|\xD8|\xC5;Z;Y|Alfabetet slutter med X, Y, Z, \xC6, \xD8, \xC5.
L|Hvor mange stavelser er der i "banan"?|2|1;3;4|Klap det: ba-nan.
L|Hvor mange stavelser er der i "elefant"?|3|2;4;1|Klap det: e-le-fant.
L|Hvor mange stavelser er der i "kat"?|1|2;3;4|Kat er kun \xE9t klap.
L|Hvilket ord starter med samme lyd som "sol"?|sko|bil;kat;mor|Sol og sko starter begge med s.
L|Hvilket ord kommer f\xF8rst i alfabetet?|abe|bil;hest;ugle|A kommer f\xF8r B, H og U.
S|Hvilket ord skal skrives med stort bogstav?|Emma|hund;bord;kage|Navne p\xE5 personer skrives med stort.
S|Hvilket ord skal skrives med stort bogstav?|Danmark|skole;tr\xE6;m\xE6lk|Navne p\xE5 lande skrives med stort.
S|Hvad skal der st\xE5 til sidst? "Hvor bor du"|?|.;,;:|Et sp\xF8rgsm\xE5l slutter med sp\xF8rgsm\xE5lstegn.
S|Hvad skal der st\xE5 til sidst? "Jeg har en kat"|.|?;,;:|En almindelig s\xE6tning slutter med punktum.
S|Hvilket ord er stavet rigtigt?|skole|skolle;sgole;skol|Det staves s-k-o-l-e.
S|Hvilket ord er stavet rigtigt?|hund|hunn;hundt;hun|Det staves h-u-n-d. D'et siger man n\xE6sten ikke.
S|Hvilket ord er stavet rigtigt?|mor|moor;m\xE5r;morr|Det staves m-o-r.
O|Hvilket ord er en ting?|bord|l\xF8be;glad;hurtig|Et bord er en ting. Ting kaldes navneord.
O|Hvilket ord er en ting?|bold|hoppe;sjov;r\xF8d|En bold er en ting. Ting kaldes navneord.
O|Hvilket ord er noget, man g\xF8r?|hoppe|stol;bl\xE5;\xE6ble|At hoppe er noget, man g\xF8r. Det kaldes et udsagnsord.
O|Hvilket ord er noget, man g\xF8r?|synge|sko;stor;sol|At synge er noget, man g\xF8r. Det kaldes et udsagnsord.
B|En bil, to ...|biler|bils;bilene;bil|\xC9n bil, flere biler.
B|En hund, to ...|hunde|hunds;hunder;hund|\xC9n hund, flere hunde.
B|En kage, to ...|kager|kages;kagee;kage|\xC9n kage, flere kager.`),Qr(`O|Hvilket ord er et till\xE6gsord (beskriver noget)?|stor|l\xF8be;hus;og|Till\xE6gsord fort\xE6ller, hvordan noget er.
O|Hvilket ord er et till\xE6gsord (beskriver noget)?|glad|spise;bil;under|Till\xE6gsord fort\xE6ller, hvordan noget er.
O|Hvilket ord er et udsagnsord?|spiser|bord;gr\xF8n;under|Udsagnsord er noget, man g\xF8r.
O|Hvilket ord er et navneord?|skov|synge;s\xF8d;hurtigt|Man kan sige "en skov", s\xE5 det er et navneord.
O|Find udsagnsordet: "Hunden l\xF8ber i parken."|l\xF8ber|Hunden;i;parken|L\xF8ber er det, hunden g\xF8r.
O|Find navneordet: "Den lille pige synger."|pige|lille;synger;Den|Man kan sige "en pige".
O|Find till\xE6gsordet: "Jeg har en r\xF8d cykel."|r\xF8d|har;cykel;Jeg|R\xF8d beskriver cyklen.
O|Find udsagnsordet: "Mormor bager boller."|bager|Mormor;boller;ingen af dem|Bager er det, mormor g\xF8r.
B|Hvad skal der st\xE5? "___ hus"|et|en|Det hedder et hus.
B|Hvad skal der st\xE5? "___ bil"|en|et|Det hedder en bil.
B|Hvad skal der st\xE5? "___ \xE6ble"|et|en|Det hedder et \xE6ble.
B|Hvad skal der st\xE5? "___ blyant"|en|et|Det hedder en blyant.
B|Hvad skal der st\xE5? "___ bord"|et|en|Det hedder et bord.
B|En mus, mange ...|mus|muser;musse;muse|Mus hedder det samme i flertal.
B|Et barn, to ...|b\xF8rn|barner;barne;barns|\xC9t barn, flere b\xF8rn.
B|En bog, to ...|b\xF8ger|boger;bogs;boge|\xC9n bog, flere b\xF8ger.
B|En fod, to ...|f\xF8dder|foder;f\xF8der;fods|\xC9n fod, to f\xF8dder.
B|En mand, to ...|m\xE6nd|manner;m\xE6nder;mands|\xC9n mand, flere m\xE6nd.
B|Hvad hedder "en kat" i bestemt form?|katten|katen;kate;kattet|En kat bliver til katten.
B|Hvad hedder "et hus" i bestemt form?|huset|husen;husset;huse|Et hus bliver til huset.
B|Hvad hedder "en dreng" i bestemt form?|drengen|drenget;drengene;drenge|En dreng bliver til drengen.
B|I dag leger jeg. I g\xE5r ___ jeg.|legede|leger;legte;lege|Leger bliver til legede i datid.
B|I dag spiser jeg. I g\xE5r ___ jeg.|spiste|spisede;spiser;spist|Spiser bliver til spiste i datid.
B|I dag l\xF8ber jeg. I g\xE5r ___ jeg.|l\xF8b|l\xF8bte;l\xF8bede;l\xF8ber|L\xF8ber bliver til l\xF8b i datid.
B|I dag synger jeg. I g\xE5r ___ jeg.|sang|syngede;sunget;synger|Synger bliver til sang i datid.
B|I dag g\xE5r jeg. I g\xE5r ___ jeg.|gik|g\xE5ede;g\xE5et;g\xE5r|G\xE5r bliver til gik i datid.
B|I dag skriver jeg. I g\xE5r ___ jeg.|skrev|skrivede;skrevet;skriver|Skriver bliver til skrev i datid.
S|Hvilken s\xE6tning er skrevet rigtigt?|Jeg bor i Odense.|jeg bor i odense.;Jeg bor i odense.;jeg bor i Odense.|Stort bogstav i starten af s\xE6tningen og i bynavne.
S|Hvilket ord er stavet rigtigt?|hvem|vem;hvemm;vhem|Hv-ordene starter med hv: hvem, hvad, hvor.
S|Hvilket ord er stavet rigtigt?|cykel|sykel;cykkel;cyckel|Det staves c-y-k-e-l.
S|Hvilket ord er stavet rigtigt?|pige|pie;pikke;pigge|Det staves p-i-g-e.
S|Hvilket ord er stavet rigtigt?|hjem|jem;hj\xE6m;hjemm|Hjem staves med stumt h: hj.
S|Hvilket ord er stavet rigtigt?|skildpadde|skilpadde;skildpade;skjildpadde|Der er et stumt d: skild-padde.
L|Hvilket ord er det modsatte af "varm"?|kold|v\xE5d;h\xF8j;stor|Varm og kold er mods\xE6tninger.
L|Hvilket ord er det modsatte af "lys"?|m\xF8rk|hvid;klar;sol|Lys og m\xF8rk er mods\xE6tninger.`),Qr(`R|Jeg vil gerne ___ dansk.|l\xE6re|l\xE6rer|${Sa}
R|Hun ___ engelsk i skolen.|l\xE6rer|l\xE6re|Her er det nutid, s\xE5 der skal -r p\xE5.
R|Vi skal ___ fodbold.|spille|spiller|${Sa}
R|Han ___ p\xE5 guitar hver dag.|spiller|spille|Her er det nutid, s\xE5 der skal -r p\xE5.
R|Det er sjovt at ___.|l\xF8be|l\xF8ber|${Sa}
R|Min bror ___ meget hurtigt.|l\xF8ber|l\xF8be|Her er det nutid, s\xE5 der skal -r p\xE5.
R|Kan du ___ mig?|h\xF8re|h\xF8rer|${Sa}
R|Mor ___ aftensmad.|laver|lave|Her er det nutid, s\xE5 der skal -r p\xE5.
B|Stor, st\xF8rre, ...|st\xF8rst|storest;st\xF8rrest;mest stor|Stor, st\xF8rre, st\xF8rst.
B|God, ..., bedst|bedre|godere;gode;bedste|God, bedre, bedst.
B|Lille, mindre, ...|mindst|lillest;mindrest;mest lille|Lille, mindre, mindst.
B|Gammel, ..., \xE6ldst|\xE6ldre|gamlere;gammelere;\xE6ldste|Gammel, \xE6ldre, \xE6ldst.
B|Mange, flere, ...|flest|mangest;flerest;mest|Mange, flere, flest.
B|Et ___ hus (gr\xF8n)|gr\xF8nt|gr\xF8n;gr\xF8nne;gr\xF8nnt|Ved et-ord f\xE5r till\xE6gsordet ofte et -t.
B|De ___ biler (r\xF8d)|r\xF8de|r\xF8d;r\xF8dt;r\xF8dde|I flertal f\xE5r till\xE6gsordet et -e.
B|En ___ hund (s\xF8d)|s\xF8d|s\xF8dt;s\xF8de;s\xF8dd|Ved en-ord bruges grundformen.
B|Et ___ \xE6ble (stor)|stort|stor;store;storre|Ved et-ord f\xE5r till\xE6gsordet ofte et -t.
R|Det er ___ bog. (den er min)|min|mit;mine;mig|En bog: min bog.
R|Det er ___ hus. (det er mit)|mit|min;mine;mig|Et hus: mit hus.
R|Jeg kan se ___ derovre.|dem|de|Pr\xF8v med "ham": Jeg kan se ham. S\xE5 hedder det dem.
R|___ kommer p\xE5 bes\xF8g i morgen.|De|Dem|Pr\xF8v med "han": Han kommer. S\xE5 hedder det de.
R|Katten ___ i sofaen og sover.|ligger|l\xE6gger|Ligge = v\xE6re ned. L\xE6gge = placere noget.
R|Jeg ___ bogen p\xE5 bordet.|l\xE6gger|ligger|L\xE6gge = placere noget. Ligge = v\xE6re ned.
R|Har du ___ s\xF8skende?|nogen|nogle|I sp\xF8rgsm\xE5l bruger man ofte nogen.
R|Jeg har ___ gode venner.|nogle|nogen|Nogle betyder et antal (flere end \xE9n).
O|Hvilket ord er et sammensat ord?|fodbold|bold;sparke;hurtig|Fod + bold = fodbold.
O|Hvilket ord er et sammensat ord?|regnjakke|jakke;regne;v\xE5d|Regn + jakke = regnjakke.
O|Hvilket ord er et forholdsord?|under|glad;spise;hus|Forholdsord fort\xE6ller, hvor noget er: under, p\xE5, i.
O|Hvilket ord er et stedord?|hun|hus;hoppe;h\xF8j|Stedord st\xE5r i stedet for et navn: jeg, du, han, hun.
O|Hvilket ord er et bindeord?|og|op;ost;ond|Bindeord binder ord og s\xE6tninger sammen: og, men, fordi.
O|Hvilket ord er et biord?|ikke|bil;bl\xE5;bage|Ikke, aldrig, altid og ofte er biord.
S|Hvilket ord er stavet rigtigt?|desv\xE6rre|desv\xE6re;desv\xE6rer;disv\xE6rre|Des + v\xE6rre = desv\xE6rre.
S|Hvilket ord er stavet rigtigt?|selvf\xF8lgelig|self\xF8lgelig;selvf\xF8lgeli;selvf\xF8ligt|Selv + f\xF8lge + lig.`),Qr(`O|Find grundleddet: "Om morgenen spiser drengen havregryn."|drengen|spiser;havregryn;Om morgenen|Sp\xF8rg: Hvem spiser? Drengen.
O|Find grundleddet: "I g\xE5r fandt Mikkel en hundehvalp."|Mikkel|I g\xE5r;fandt;en hundehvalp|Sp\xF8rg: Hvem fandt? Mikkel.
O|Find udsagnsleddet: "Min s\xF8ster har l\xE6st bogen."|har l\xE6st|Min s\xF8ster;bogen;har|Udsagnsleddet kan v\xE6re flere ord: har l\xE6st.
O|Find genstandsleddet: "Anna k\xF8bte en ny cykel."|en ny cykel|Anna;k\xF8bte;ny|Sp\xF8rg: Hvad k\xF8bte Anna? En ny cykel.
O|Hvilken ordklasse er "p\xE5"?|forholdsord|biord;bindeord;stedord|P\xE5 fort\xE6ller om forholdet mellem ting.
O|Hvilken ordklasse er "fordi"?|bindeord|forholdsord;biord;stedord|Fordi binder to s\xE6tninger sammen.
O|Hvilken ordklasse er "aldrig"?|biord|bindeord;till\xE6gsord;stedord|Aldrig siger noget om, hvorn\xE5r: et biord.
O|Hvilken ordklasse er "syv"?|talord|navneord;till\xE6gsord;biord|Tal er talord.
O|Hvilken ordklasse er "smukt" i "et smukt hus"?|till\xE6gsord|biord;navneord;udsagnsord|Smukt beskriver huset.
R|Det er sv\xE6rt at ___ en beslutning.|tr\xE6ffe|tr\xE6ffer|${Sa}
R|Hvad har du t\xE6nkt dig at ___?|lave|laver|${Sa}
R|Det, du ___, er rigtigt.|siger|sige|Her er det nutid: du siger.
R|Han begyndte pludselig at ___.|gr\xE6de|gr\xE6der|${Sa}
R|Han gik ned ___ trappen.|ad|af|Ad bruges om vejen, man f\xF8lger.
R|Hun grinede ___ vittigheden.|ad|af|Det hedder at grine ad noget.
R|Bogen er skrevet ___ en dansk forfatter.|af|ad|Af bruges om, hvem der gjorde noget.
R|Jeg m\xF8dte ___ i byen.|dem|de|Pr\xF8v med "ham": Jeg m\xF8dte ham. S\xE5 hedder det dem.
R|___, der kommer for sent, f\xE5r ingen kage.|De|Dem|Pr\xF8v med "han": Han, der kommer ... S\xE5 hedder det de.
R|Mads cyklede hjem p\xE5 ___ cykel. (Mads' egen)|sin|hans|N\xE5r det er grundleddets egen ting, bruger man sin.
R|Peter tog jakken p\xE5 ___. (sin egen krop)|sig|ham|N\xE5r det er ham selv, bruger man sig.
S|Hvilket ord er stavet rigtigt?|interessant|interresant;interesant;intresant|\xC9t r og to s'er: interessant.
S|Hvilket ord er stavet rigtigt?|egentlig|egenlig;eintlig;egentli|Der er et stumt t: egentlig.
S|Hvilken s\xE6tning har komma det rigtige sted?|Jeg g\xE5r hjem, fordi jeg er tr\xE6t.|Jeg g\xE5r, hjem fordi jeg er tr\xE6t.;Jeg g\xE5r hjem fordi, jeg er tr\xE6t.;Jeg, g\xE5r hjem fordi jeg er tr\xE6t.|Kommaet s\xE6ttes foran leds\xE6tningen, der starter med fordi.
S|Hvilken s\xE6tning har komma det rigtige sted?|Da vi kom hjem, var der kage.|Da vi, kom hjem var der kage.;Da vi kom, hjem var der kage.;Da vi kom hjem var, der kage.|Kommaet s\xE6ttes efter leds\xE6tningen "Da vi kom hjem".
B|Hvad hedder "et \xF8je" i flertal?|\xF8jne|\xF8jer;\xF8jene;\xF8jner|Et \xF8je, to \xF8jne.
B|Hvad hedder "en ko" i flertal bestemt form?|k\xF8erne|koerne;k\xF8ene;koene|En ko, flere k\xF8er, alle k\xF8erne.
L|Hvad er det modsatte af "positiv"?|negativ|neutral;glad;sur|Positiv og negativ er mods\xE6tninger.`)],Fl=t=>t.trim().split(`
`).map(e=>e.trim().split(",").map(r=>r.split("="))),Nk=[Fl(`hund=dog,kat=cat,fisk=fish,hest=horse,fugl=bird,ko=cow,gris=pig,and=duck
r\xF8d=red,bl\xE5=blue,gr\xF8n=green,gul=yellow,sort=black,hvid=white,lyser\xF8d=pink
\xE9n=one,to=two,tre=three,fire=four,fem=five,seks=six,ti=ten
hej=hello,farvel=goodbye,tak=thank you,ja=yes,nej=no
sol=sun,\xE6ble=apple,bold=ball,hus=house,mor=mum,far=dad,bil=car`),Fl(`bror=brother,s\xF8ster=sister,bedstemor=grandmother,bedstefar=grandfather,mor=mother,far=father
br\xF8d=bread,m\xE6lk=milk,ost=cheese,vand=water,kage=cake,is=ice cream,\xE6g=egg
hoved=head,h\xE5nd=hand,fod=foot,\xF8je=eye,\xF8re=ear,n\xE6se=nose,mund=mouth
mandag=Monday,tirsdag=Tuesday,onsdag=Wednesday,torsdag=Thursday,fredag=Friday,l\xF8rdag=Saturday,s\xF8ndag=Sunday
bog=book,blyant=pencil,l\xE6rer=teacher,stol=chair,bord=table,skole=school
sko=shoes,jakke=jacket,bukser=trousers,kjole=dress,sokker=socks,tr\xF8je=sweater`),Fl(`l\xF8be=run,sv\xF8mme=swim,spise=eat,sove=sleep,l\xE6se=read,skrive=write,synge=sing,danse=dance,drikke=drink
regn=rain,sne=snow,vind=wind,sky=cloud,varm=hot,kold=cold
by=town,skov=forest,strand=beach,have=garden,k\xF8kken=kitchen,bibliotek=library,butik=shop
glad=happy,trist=sad,stor=big,lille=small,hurtig=fast,langsom=slow,sulten=hungry,tr\xE6t=tired,bange=scared,sjov=funny`),Fl(`frihed=freedom,fremtid=future,venskab=friendship,viden=knowledge,sundhed=health,eventyr=adventure,g\xE5de=riddle
vigtig=important,farlig=dangerous,nysgerrig=curious,\xE6rlig=honest,stolt=proud,misundelig=jealous,modig=brave
forklare=explain,beslutte=decide,forbedre=improve,undg\xE5=avoid,opdage=discover,overleve=survive,forst\xE5=understand`)],Ak=[Qr(`T|Hvad betyder "good morning"?|godmorgen|godnat;goddag;farvel|Good morning = godmorgen.
T|Hvad betyder "How are you?"|Hvordan har du det?|Hvad hedder du?;Hvor bor du?;Hvor gammel er du?|How are you? = Hvordan har du det?
T|Hvad betyder "What is your name?"|Hvad hedder du?|Hvor bor du?;Hvordan har du det?;Hvor gammel er du?|Name = navn.
T|Hvad betyder "I like dogs"?|Jeg kan lide hunde.|Jeg har en hund.;Jeg er en hund.;Hunde kan lide mig.|Like = kan lide.`),Qr(`M|I ___ a girl.|am|is;are;be|Det hedder: I am.
M|She ___ my sister.|is|am;are;be|Det hedder: she is, he is, it is.
M|They ___ happy.|are|is;am;be|Det hedder: we are, you are, they are.
M|Hvad skal der st\xE5? "___ apple"|an|a|Foran vokallyd bruger man an.
M|Hvad skal der st\xE5? "___ dog"|a|an|Foran konsonantlyd bruger man a.
M|One cat, two ...|cats|cat;cates;cat's|I flertal s\xE6tter man oftest -s p\xE5.
T|Hvordan siger man "Jeg hedder Emma"?|My name is Emma.|My name are Emma.;Me name Emma.;I hedder Emma.|My name is ... = Jeg hedder ...
T|Hvad betyder "How old are you?"|Hvor gammel er du?|Hvordan har du det?;Hvor bor du?;Hvad hedder du?|How old = hvor gammel.
T|Hvordan siger man "Jeg er otte \xE5r"?|I am eight years old.|I have eight years.;I am eight year.;Me is eight years.|P\xE5 engelsk siger man: I am ... years old.`),Qr(`M|She ___ to school every day.|goes|go;going;gone|Ved he, she og it f\xE5r verbet -s i nutid.
M|I ___ football on Mondays.|play|plays;playing;played|Ved I, you, we og they er der ingen -s.
M|___ he like pizza?|Does|Do;Is;Are|Ved he, she og it sp\xF8rger man med does.
M|___ you like pizza?|Do|Does;Is;Am|Ved I, you, we og they sp\xF8rger man med do.
M|One child, two ...|children|childs;childes;childrens|Child er uregelm\xE6ssigt: children.
M|One mouse, two ...|mice|mouses;mices;mousees|Mouse er uregelm\xE6ssigt: mice.
M|One foot, two ...|feet|foots;feets;footes|Foot er uregelm\xE6ssigt: feet.
M|There ___ three dogs in the garden.|are|is;am;be|Ved flere bruger man there are.
M|We ___ watching TV right now.|are|is;am;be|Det hedder: we are.
T|Hvad betyder "I am hungry"?|Jeg er sulten.|Jeg er vred.;Jeg er tr\xE6t.;Jeg har travlt.|Hungry = sulten.
T|Hvordan sp\xF8rger man "Hvor bor du?"|Where do you live?|Where are you live?;Where you live?;Who do you live?|Where do you live? = Hvor bor du?
M|The cat is ___ the table. (under)|under|on;in;behind|Under = under.
M|The ball is ___ the box. (i)|in|on;at;under|In = i.`),Qr(`M|Yesterday I ___ to the cinema.|went|goed;go;gone|Go er uregelm\xE6ssigt: go, went, gone.
M|Last week she ___ a big whale.|saw|seed;see;seen|See er uregelm\xE6ssigt: see, saw, seen.
M|He ___ a new phone yesterday.|bought|buyed;buy;boughted|Buy er uregelm\xE6ssigt: buy, bought, bought.
M|We ___ pizza last night.|ate|eated;eat;eaten|Eat er uregelm\xE6ssigt: eat, ate, eaten.
M|Big, bigger, ...|biggest|bigest;more big;most big|Big, bigger, biggest.
M|Good, ..., best|better|gooder;more good;best|Good, better, best.
M|Bad, worse, ...|worst|baddest;worser;most bad|Bad, worse, worst.
M|He ___ like fish.|doesn't|don't;isn't;not|Ved he, she og it: doesn't.
M|If it rains, we ___ stay inside.|will|would;are;was|If + nutid, s\xE5 will.
T|Hvordan overs\xE6tter man "Jeg gl\xE6der mig til sommerferien"?|I'm looking forward to the summer holidays.|I glad me to the summer holidays.;I'm happy me for the summer holidays.;I look forward the summer holidays.|At gl\xE6de sig til = to look forward to.
T|Hvad betyder "eventually"?|til sidst|eventuelt;m\xE5ske;aldrig|Pas p\xE5: eventually betyder til sidst, ikke eventuelt.
T|Hvad betyder "actually"?|faktisk|aktuelt;nu;altid|Pas p\xE5: actually betyder faktisk.`)];function _k(t){let e=[];return Nk[t].forEach(r=>{r.forEach(([a,o])=>{let n=q1(r.filter(c=>c[1]!==o)).slice(0,3),l=c=>c[0].toUpperCase()+c.slice(1);Math.random()<.55?e.push({cat:"en_gloser",q:`Hvad hedder "${a}" p\xE5 engelsk?`,a:o,w:n.map(c=>c[1]),t:`${l(a)} hedder ${o} p\xE5 engelsk.`,say:o}):e.push({cat:"en_gloser",q:`Hvad betyder "${o}"?`,a,w:n.map(c=>c[0]),t:`${l(o)} betyder ${a}.`,say:o})})}),e}var og=(t,e)=>t==="en"?[...Ak[e],..._k(e)]:Hk[e],G1={2:{easy:[0],medium:[0,1],hard:[1]},3:{easy:[1],medium:[1,2],hard:[2]},4:{easy:[2],medium:[2,3],hard:[3]}},Vk={da:{plus_minus_easy:"da_lyd",mult_div:"da_ordklasser",minus_missing:"da_boejning",tables:"da_stavning",div_half_double:"da_regler"},en:{plus_minus_easy:"en_gloser",mult_div:"en_grammatik",minus_missing:"en_gloser",tables:"en_gloser",div_half_double:"en_saetning"}},Zl=[],Ek=t=>{var e;return((e=Xe.find(r=>r.id===t))==null?void 0:e.label)||"Sprog"};function Qe(t,e="medium",r={}){let a=(t==null?void 0:t.subject)==="en"?"en":"da",o=G1[t==null?void 0:t.grade]?t.grade:2,{ghost:n=null,focus:l=null,adaptive:c=!1,mathStats:h=null}=r,s=[];G1[o][e==="easy"||e==="hard"?e:"medium"].forEach(b=>{s=s.concat(og(a,b))});let v=null;if(n&&n.id&&Math.random()<.85&&(v=n.id),!v&&c&&h&&Math.random()<.35){let b=qn(h,a,1)[0];b&&(v=b.id)}if(!v&&l&&Math.random()<.6&&(v=Vk[a][l]||null),v){let b=s.filter(N=>N.cat===v);if(b.length<4)for(let N=0;N<=Math.max(...G1[o].hard);N++)b=b.concat(og(a,N).filter(D=>D.cat===v));b.length&&(s=b)}let L=s.filter(b=>!Zl.includes(b.q)),M=Wk(L.length?L:s);Zl.push(M.q),Zl.length>25&&Zl.shift();let w=q1(M.w.filter(b=>b!==M.a)).slice(0,3);return{question:M.q,answer:M.a,displayAnswer:M.a,choices:q1([M.a,...w]),category:Ek(M.cat),statCat:M.cat,tip:M.t,say:M.say||null,allowDecimal:!1}}function qn(t,e,r=2){if(!t)return[];let a=e==="en"?"en_":"da_",o=[];return Xe.filter(n=>n.id.startsWith(a)).forEach(n=>{var h;let l=(h=t.categories)==null?void 0:h[n.id];if(!l)return;let c=l.correct+l.wrong;c>=5&&l.wrong>=2&&l.correct/c<.8&&o.push({kind:"category",id:n.id,key:`c_${n.id}`,label:n.short||n.label,acc:l.correct/c,total:c})}),o.sort((n,l)=>n.acc-l.acc||l.total-n.total),o.slice(0,r)}function yo(t,e){let r=String(e!=null?e:"").trim();if(!r||!t)return null;if(t.choices)return r===String(t.answer);let a=parseFloat(r.replace(/\./g,"").replace(",","."));return Number.isNaN(a)?null:Math.abs(a-t.answer)<.001}function wo(t,e,r){var a;return t!=null&&t.choices?e==="Backspace"?"":/^[1-9]$/.test(e)&&(a=t.choices[Number(e)-1])!=null?a:r:null}function ng(t,e){try{let r=window.speechSynthesis;if(!r)return;r.cancel();let a=r.getVoices(),o=(n,l)=>{let c=n.replace(/___/g," prik prik prik ").replace(/["()]/g," ").trim();if(!c)return;let h=new SpeechSynthesisUtterance(c);h.lang=l,h.rate=.9;let s=a.find(v=>v.lang.replace("_","-").toLowerCase().startsWith(l.slice(0,2)));s&&(h.voice=s),r.speak(h)};if(e&&t.includes(e)){let[n,...l]=t.split(e);o(n,"da-DK"),o(e,"en-GB"),o(l.join(e),"da-DK")}else o(t,"da-DK")}catch{}}
/* ---------- glue for the 3D game ---------- */
// fa(): same call shape as the math engine in Ord-Rigets Helte 3D
function fa(grade, diff = 'medium', opts = {}) { return Qe({ subject: (typeof G !== 'undefined' && G && G.subject === 'en') ? 'en' : 'da', grade }, diff, opts); }
// ad(): display helper (numbers with Danish comma, words unchanged)
function ad(t) { return typeof t === 'number' ? (Number.isInteger(t) ? String(t) : String(Math.round(t * 100) / 100).replace('.', ',')) : String(t); }
// read a question aloud (Danish, with the English word in an English voice)
const readAloud = (text, say) => ng(text, say);
