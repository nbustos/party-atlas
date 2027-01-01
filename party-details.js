/* Brief historical context and organisation websites, keyed by country and card abbreviation.
 * A missing website means no link has been curated, not that no website exists.
 */
(function (root) {
const details = {
  us: {
    DEM: ["The Democratic Party traces its origins to the coalition around Andrew Jackson in the 1820s. It became associated with the New Deal in the 1930s.", [["Democratic Party", "https://democrats.org/"]]],
    GOP: ["The Republican Party was founded in 1854 in opposition to the expansion of slavery. Abraham Lincoln was its first president.", [["Republican Party", "https://gop.com/"]]]
  },
  cn: {
    CCP: ["Founded in 1921, the Chinese Communist Party established the People's Republic of China in 1949. This chart also includes non-party deputies.", [["Chinese Communist Party", "http://www.12371.cn/"]]],
    PWDP: ["The party was founded in 1930 and has historical roots among medical and public-health professionals."],
    JS: ["The Jiusan Society grew out of a group of scholars and scientists in the 1940s and was formally established in 1946."],
    CDL: ["Founded in 1941, the China Democratic League historically drew support from educators and intellectuals."],
    CAPD: ["Founded in 1945, the association has historical ties to education, culture and publishing."],
    RCCK: ["Founded in 1948, the committee emerged from a left-wing current within the Chinese Nationalist Party."],
    "3 others": ["This combined segment represents three distinct parties in China's multi-party cooperation system, not a single organisation."]
  },
  de: {
    "CDU/CSU": ["The CDU and the Bavarian CSU were founded after the Second World War and have long formed a joint parliamentary group.", [["CDU", "https://www.cdu.de/"], ["CSU", "https://www.csu.de/"]]],
    AfD: ["Founded in 2013, the AfD initially focused on opposition to eurozone bailouts before shifting toward immigration and nationalism.", [["AfD", "https://www.afd.de/"]]],
    SPD: ["The SPD traces its roots to the German labour movement of the 19th century and adopted its current name in 1890.", [["SPD", "https://www.spd.de/"]]],
    Greens: ["The Greens emerged from environmental and peace movements; the present party was formed through a 1993 merger with Alliance 90.", [["Alliance 90/The Greens", "https://www.gruene.de/"]]],
    Linke: ["Die Linke was formed in 2007 by a merger of the PDS and the Electoral Alternative for Labour and Social Justice.", [["Die Linke", "https://www.die-linke.de/"]]],
    SSW: ["Founded in 1948, the SSW represents Danish and Frisian minority interests in Schleswig-Holstein.", [["SSW", "https://www.ssw.de/"]]],
    BSW: ["The Sahra Wagenknecht Alliance was founded in 2024 after a split from Die Linke.", [["BSW", "https://bsw-vg.de/"]]],
    FDP: ["The FDP was founded in 1948 and has participated in federal coalitions with both major German parties.", [["FDP", "https://www.fdp.de/"]]]
  },
  jp: {
    LDP: ["The LDP was formed in 1955 by the merger of two conservative parties and has governed Japan for much of the period since.", [["Liberal Democratic Party", "https://www.jimin.jp/"]]],
    CRA: ["The alliance was formed in 2026 by members of the Constitutional Democratic Party and Komeito."],
    Ishin: ["The Japan Innovation Party grew out of an Osaka-based regional reform movement.", [["Japan Innovation Party", "https://o-ishin.jp/"]]],
    DPFP: ["The current Democratic Party for the People was formed in 2020 after a reorganisation of opposition parties.", [["Democratic Party for the People", "https://new-kokumin.jp/"]]],
    Sansei: ["Sanseitō was founded in 2020 and won national parliamentary representation in 2022.", [["Sanseitō", "https://www.sanseito.jp/"]]],
    Mirai: ["Team Mirai was founded in 2025 around a platform emphasising technology and digital governance.", [["Team Mirai", "https://team-mir.ai/"]]],
    JCP: ["Founded in 1922, the Japanese Communist Party survived decades of repression before becoming a legal party after the Second World War.", [["Japanese Communist Party", "https://www.jcp.or.jp/"]]],
    AoP: ["Historical details for the Association of Patriots have not been established."]
  },
  gb: {
    Lab: ["Labour was founded in 1900 as the Labour Representation Committee to give the trade union movement a parliamentary voice.", [["Labour Party", "https://labour.org.uk/"]]],
    Con: ["The Conservatives developed from the Tory tradition and took their modern party name in the 19th century.", [["Conservative Party", "https://www.conservatives.com/"]]],
    LD: ["The Liberal Democrats were formed in 1988 by the merger of the Liberal Party and the Social Democratic Party.", [["Liberal Democrats", "https://www.libdems.org.uk/"]]],
    Reform: ["The party was launched in 2018 as the Brexit Party and adopted the Reform UK name in 2021.", [["Reform UK", "https://www.reformparty.uk/"]]],
    SNP: ["The SNP was founded in 1934 through a merger of Scottish nationalist parties.", [["Scottish National Party", "https://www.snp.org/"]]],
    SF: ["Sinn Féin was founded in 1905 and has undergone several splits and reorganisations in Irish politics.", [["Sinn Féin", "https://www.sinnfein.ie/"]]],
    Green: ["The Green Party of England and Wales became a separate party in 1990 after the UK-wide Green Party split into regional parties.", [["Green Party of England and Wales", "https://greenparty.org.uk/"]]],
    PC: ["Plaid Cymru was founded in 1925 to advance Welsh national and cultural interests.", [["Plaid Cymru", "https://www.partyof.wales/"]]],
    DUP: ["The Democratic Unionist Party was founded in 1971 by Ian Paisley and Desmond Boal.", [["Democratic Unionist Party", "https://mydup.com/"]]],
    IA: ["The Independent Alliance was formed in 2024 by independent MPs in the House of Commons."],
    SDLP: ["The SDLP was founded in 1970 and played a role in the Northern Ireland peace process.", [["SDLP", "https://www.sdlp.ie/"]]],
    YP: ["Your Party was launched in 2025 as a new left-wing political movement."],
    APNI: ["The Alliance Party was founded in 1970 to offer a cross-community alternative in Northern Ireland.", [["Alliance Party", "https://www.allianceparty.org/"]]],
    UUP: ["The Ulster Unionist Party traces its origins to the Ulster Unionist Council established in 1905.", [["Ulster Unionist Party", "https://www.uup.org/"]]],
    TUV: ["Traditional Unionist Voice was founded in 2007 by Jim Allister.", [["Traditional Unionist Voice", "https://tuv.org.uk/"]]],
    RB: ["Restore Britain is associated with MP Rupert Lowe; further historical details have not been established."]
  },
  in: {
    BJP: ["The BJP was founded in 1980 and grew out of the Bharatiya Jana Sangh and the Janata Party tradition.", [["Bharatiya Janata Party", "https://www.bjp.org/"]]],
    NDA: ["The National Democratic Alliance is a coalition formed in 1998; this card combines smaller member parties."],
    INC: ["Founded in 1885, Congress became a central organisation in India's independence movement.", [["Indian National Congress", "https://inc.in/"]]],
    INDIA: ["The Indian National Developmental Inclusive Alliance was formed in 2023; this card combines opposition partners."],
    TDP: ["The Telugu Desam Party was founded in 1982 by actor N. T. Rama Rao in Andhra Pradesh.", [["Telugu Desam Party", "https://www.telugudesam.org/"]]],
    SP: ["The Samajwadi Party was founded in 1992 by Mulayam Singh Yadav and is rooted in Uttar Pradesh.", [["Samajwadi Party", "https://www.samajwadiparty.in/"]]],
    AITC: ["Mamata Banerjee founded the Trinamool Congress in 1998 after leaving the Indian National Congress.", [["All India Trinamool Congress", "https://aitcofficial.org/"]]]
  },
  fr: {
    RN: ["Founded as the National Front in 1972, the party adopted the name National Rally in 2018.", [["National Rally", "https://rassemblementnational.fr/"]]],
    EPR: ["Emmanuel Macron launched the movement in 2016 as En Marche; it was renamed Renaissance in 2022.", [["Renaissance", "https://parti-renaissance.fr/"]]],
    LFI: ["Jean-Luc Mélenchon launched France Unbowed in 2016.", [["France Unbowed", "https://lafranceinsoumise.fr/"]]],
    PS: ["The modern Socialist Party was founded in 1969 and united much of the French left at the 1971 Épinay congress.", [["Socialist Party", "https://www.parti-socialiste.fr/"]]],
    LR: ["The Republicans adopted their current name in 2015, succeeding the Union for a Popular Movement.", [["The Republicans", "https://republicains.fr/"]]],
    ECO: ["This parliamentary group brings together ecologists and allies; its members include the party now known as Les Écologistes.", [["Les Écologistes", "https://lesecologistes.fr/"]]],
    MoDem: ["François Bayrou founded the Democratic Movement in 2007.", [["MoDem", "https://www.mouvementdemocrate.fr/"]]],
    HOR: ["Former prime minister Édouard Philippe founded Horizons in 2021.", [["Horizons", "https://horizonsleparti.fr/"]]],
    LIOT: ["LIOT is a parliamentary group of regionalist, centrist and independent deputies, established in 2022."],
    UDR: ["The Union of the Right for the Republic was launched in 2024 around Éric Ciotti."],
    GDR: ["The Democratic and Republican Left is a parliamentary group including French Communist Party deputies and allies.", [["French Communist Party", "https://www.pcf.fr/"]]]
  },
  it: {
    FdI: ["Brothers of Italy was founded in 2012 and has roots in Italy's post-war national-conservative tradition.", [["Brothers of Italy", "https://www.fratelli-italia.it/"]]],
    PD: ["The Democratic Party was founded in 2007 through a merger of centre-left parties.", [["Democratic Party", "https://partitodemocratico.it/"]]],
    Lega: ["The League grew out of the Northern League, established in the early 1990s as a federation of regionalist movements.", [["League", "https://legaonline.it/"]]],
    FI: ["The current Forza Italia was founded in 2013, taking the name of Silvio Berlusconi's earlier party.", [["Forza Italia", "https://forzaitalia.it/"]]],
    M5S: ["The Five Star Movement was founded in 2009 by Beppe Grillo and Gianroberto Casaleggio.", [["Five Star Movement", "https://www.movimento5stelle.eu/"]]],
    Az: ["Carlo Calenda founded Azione in 2019.", [["Azione", "https://www.azione.it/"]]],
    AVS: ["The Greens and Left Alliance was formed in 2022 by the Green Europe and Italian Left parties."],
    FN: ["Historical details for Futuro Nazionale have not been established."],
    NM: ["Noi Moderati was formed in 2022 as an alliance of centrist groups in Italy's centre-right coalition.", [["Noi Moderati", "https://www.noimoderati.it/"]]],
    IV: ["Matteo Renzi founded Italia Viva in 2019 after leaving the Democratic Party.", [["Italia Viva", "https://www.italiaviva.it/"]]]
  },
  ru: {
    ER: ["United Russia was founded in 2001 through a merger of pro-government political movements.", [["United Russia", "https://er.ru/"]]],
    KPRF: ["The Communist Party of the Russian Federation was founded in 1993 after the Soviet Union's dissolution.", [["Communist Party of the Russian Federation", "https://kprf.ru/"]]],
    LDPR: ["The LDPR was founded in the late Soviet period and was long led by Vladimir Zhirinovsky.", [["Liberal Democratic Party of Russia", "https://ldpr.ru/"]]],
    NL: ["New People was founded in 2020 and entered the State Duma in 2021.", [["New People", "https://newpeople.ru/"]]],
    SR: ["A Just Russia was established in 2006 through a merger of parties and later incorporated additional groups.", [["A Just Russia", "https://spravedlivo.ru/"]]],
    Yabloko: ["Yabloko emerged from a liberal electoral bloc created in 1993.", [["Yabloko", "https://www.yabloko.ru/"]]]
  },
  br: {
    PL: ["The Liberal Party adopted its current name in 2019; its organisation has earlier roots in the Party of the Republic.", [["Liberal Party", "https://pl.org.br/"]]],
    "PT fed.": ["The Brazil of Hope federation brings together the Workers' Party, Communist Party of Brazil and Green Party.", [["Workers' Party", "https://pt.org.br/"]]],
    UP: ["This combined grouping brings together União Brasil and Progressistas."],
    PSD: ["The present Social Democratic Party was founded in 2011.", [["Social Democratic Party", "https://psd.org.br/"]]],
    REP: ["Republicanos was founded in 2005 and adopted its current name in 2019.", [["Republicanos", "https://republicanos10.org.br/"]]],
    MDB: ["The MDB traces its history to the opposition movement permitted under Brazil's military government in the 1960s.", [["Brazilian Democratic Movement", "https://mdb.org.br/"]]],
    PODE: ["Podemos adopted its current name in 2017, having previously operated as the National Labour Party.", [["Podemos", "https://podemos.org.br/"]]],
    PSOL: ["PSOL and Rede Sustentabilidade formed an electoral federation in 2022.", [["PSOL", "https://psol50.org.br/"], ["Rede Sustentabilidade", "https://redesustentabilidade.org.br/"]]],
    PSB: ["The Brazilian Socialist Party was re-established in 1985 during Brazil's return to democracy.", [["Brazilian Socialist Party", "https://psb40.org.br/"]]],
    PSDB: ["The PSDB and Cidadania formed a party federation in 2022.", [["PSDB", "https://www.psdb.org.br/"]]],
    NOVO: ["Novo was founded in 2011 and registered as a political party in 2015.", [["Novo", "https://novo.org.br/"]]],
    SD: ["This card combines parties in the Solidarity Renewal federation; further historical details have not been established."],
    PDT: ["Leonel Brizola founded the Democratic Labour Party in 1979 during the transition away from military rule.", [["Democratic Labour Party", "https://pdt.org.br/"]]],
    AVA: ["Avante was founded in 1989 and adopted its current name in 2017.", [["Avante", "https://avante.org.br/"]]],
    "MISSÃO": ["Missão is associated with the Free Brazil Movement; further historical details have not been established."]
  },
  ca: {
    LPC: ["The Liberal Party traces its roots to the 19th-century Reform and Clear Grit movements.", [["Liberal Party of Canada", "https://liberal.ca/"]]],
    CPC: ["The present Conservative Party was formed in 2003 by a merger of the Canadian Alliance and Progressive Conservative Party.", [["Conservative Party of Canada", "https://www.conservative.ca/"]]],
    BQ: ["The Bloc Québécois was formed in 1991 to represent Quebec sovereignty in federal politics.", [["Bloc Québécois", "https://www.blocquebecois.org/"]]],
    NDP: ["The NDP was founded in 1961 by the Co-operative Commonwealth Federation and the Canadian Labour Congress.", [["New Democratic Party", "https://www.ndp.ca/"]]],
    GPC: ["The Green Party of Canada was founded in 1983.", [["Green Party of Canada", "https://www.greenparty.ca/"]]]
  },
  au: {
    ALP: ["The Labor Party emerged from the Australian labour movement in the 1890s.", [["Australian Labor Party", "https://www.alp.org.au/"]]],
    "L/NP": ["The Liberal and National parties have cooperated as a federal coalition for much of Australia's modern political history.", [["Liberal Party", "https://www.liberal.org.au/"], ["The Nationals", "https://nationals.org.au/"]]],
    ON: ["Pauline Hanson's One Nation was founded in 1997.", [["Pauline Hanson's One Nation", "https://www.onenation.org.au/"]]],
    GRN: ["The Australian Greens were formed as a national federation in 1992, building on earlier state green parties.", [["Australian Greens", "https://greens.org.au/"]]],
    KAP: ["Bob Katter founded Katter's Australian Party in 2011.", [["Katter's Australian Party", "https://kattersaustralianparty.org.au/"]]],
    CA: ["Centre Alliance originated as the Nick Xenophon Team and adopted its current name in 2018."]
  },
  mx: {
    Morena: ["Morena began as a movement led by Andrés Manuel López Obrador and was registered as a party in 2014.", [["Morena", "https://morena.org/"]]],
    PAN: ["The National Action Party was founded in 1939 as an opposition party.", [["National Action Party", "https://www.pan.org.mx/"]]],
    PVEM: ["Mexico's Green Party was established in the 1980s and adopted its current name in the 1990s.", [["Ecologist Green Party", "https://www.partidoverde.org.mx/"]]],
    PT: ["Mexico's Labour Party was founded in 1990.", [["Labour Party", "https://partidodeltrabajo.org.mx/"]]],
    PRI: ["The PRI traces its origins to the National Revolutionary Party founded in 1929 and governed Mexico for much of the 20th century.", [["Institutional Revolutionary Party", "https://pri.org.mx/"]]],
    MC: ["Citizens' Movement adopted its current name in 2011; it was previously known as Convergencia.", [["Citizens' Movement", "https://movimientociudadano.mx/"]]]
  },
  es: {
    PP: ["The People's Party was founded in 1989 as a reorganisation of the Popular Alliance.", [["People's Party", "https://www.pp.es/"]]],
    PSOE: ["The PSOE was founded in 1879 by Pablo Iglesias and other members of the Spanish labour movement.", [["Spanish Socialist Workers' Party", "https://www.psoe.es/"]]],
    Vox: ["Vox was founded in 2013 by former members of the People's Party.", [["Vox", "https://www.voxespana.es/"]]],
    ERC: ["The Republican Left of Catalonia was founded in 1931.", [["Republican Left of Catalonia", "https://www.esquerra.cat/"]]],
    FA: ["Historical details for Frente Amplio have not been established."],
    Bildu: ["EH Bildu was formed in 2012 as a coalition of Basque nationalist left parties.", [["EH Bildu", "https://ehbildu.eus/"]]],
    Junts: ["Junts per Catalunya was founded as a party in 2020, following an earlier electoral alliance of the same name.", [["Junts per Catalunya", "https://junts.cat/"]]],
    AA: ["Adelante Andalucía emerged as an Andalusian left-wing electoral alliance in 2018.", [["Adelante Andalucía", "https://adelanteandalucia.org/"]]],
    "Comp.": ["Compromís is a Valencian coalition whose constituent parties include Més and Iniciativa.", [["Compromís", "https://compromis.net/"]]],
    PNV: ["The Basque Nationalist Party was founded in 1895 by Sabino Arana.", [["Basque Nationalist Party", "https://www.eaj-pnv.eus/"]]],
    BNG: ["The Galician Nationalist Bloc was founded in 1982 as a coalition of Galician nationalist groups.", [["Galician Nationalist Bloc", "https://bng.gal/"]]],
    CC: ["The Canarian Coalition was founded in 1993 as an alliance of parties in the Canary Islands.", [["Canarian Coalition", "https://coalicioncanaria.org/"]]],
    UPN: ["The Navarrese People's Union was founded in 1979.", [["Navarrese People's Union", "https://www.upn.org/"]]],
    Més: ["Ara Més is rooted in the Balearic Islands; further historical details have not been established."],
    Podemos: ["Podemos was founded in 2014 after the emergence of Spain's anti-austerity protest movements.", [["Podemos", "https://podemos.info/"]]]
  },
  kr: {
    DPK: ["The Democratic Party is part of a succession of South Korean liberal parties that have repeatedly merged and reorganised.", [["Democratic Party of Korea", "https://theminjoo.kr/"]]],
    PPP: ["The People Power Party adopted its current name in 2020 after a merger of conservative parties.", [["People Power Party", "https://www.peoplepowerparty.kr/"]]],
    RKP: ["Cho Kuk founded the Rebuilding Korea Party in 2024 ahead of the legislative election.", [["Rebuilding Korea Party", "https://rebuildingkoreaparty.kr/"]]],
    Reform: ["The Reform Party was founded in 2024 by former members of South Korea's major parties."]
  },
  tr: {
    AKP: ["The Justice and Development Party was founded in 2001 by politicians including Recep Tayyip Erdoğan.", [["Justice and Development Party", "https://www.akparti.org.tr/"]]],
    "YENİ": ["New Party is associated with Özgür Özel; further historical details have not been established."],
    DEM: ["The Peoples' Equality and Democracy Party adopted its current name in 2023, following earlier pro-Kurdish political movements.", [["DEM Party", "https://demparti.org.tr/"]]],
    MHP: ["The Nationalist Movement Party adopted its current name in 1969.", [["Nationalist Movement Party", "https://www.mhp.org.tr/"]]],
    CHP: ["The Republican People's Party traces its origins to the movement led by Mustafa Kemal Atatürk and was founded in 1923.", [["Republican People's Party", "https://chp.org.tr/"]]],
    "İYİ": ["The Good Party was founded in 2017 by Meral Akşener and other former members of the MHP.", [["Good Party", "https://iyiparti.org.tr/"]]],
    Left: ["This card combines representatives of several left-wing parties, including TİP, EMEP and DBP."],
    "HP/DSP": ["This card combines representatives of HÜDA PAR and the Democratic Left Party."]
  },
  id: {
    "PDI-P": ["PDI-P was established in 1999 under Megawati Sukarnoputri following a split in the Indonesian Democratic Party.", [["PDI-P", "https://pdiperjuangan.id/"]]],
    Golkar: ["Golkar grew out of a functional-groups organisation established in 1964 and became the main political vehicle of the New Order.", [["Golkar", "https://www.golkar.or.id/"]]],
    Gerindra: ["The Great Indonesia Movement Party was founded in 2008.", [["Gerindra", "https://partaigerindra.or.id/"]]],
    NasDem: ["NasDem was founded in 2011, growing out of the National Democrat movement.", [["NasDem", "https://partainasdem.id/"]]],
    PKB: ["The National Awakening Party was founded in 1998 with support from figures in Nahdlatul Ulama.", [["National Awakening Party", "https://pkb.id/"]]],
    PKS: ["The Prosperous Justice Party traces its origins to the Justice Party established in 1998.", [["Prosperous Justice Party", "https://pks.id/"]]],
    PAN: ["The National Mandate Party was founded in 1998 during Indonesia's reform era.", [["National Mandate Party", "https://pan.or.id/"]]],
    PD: ["The Democratic Party was founded in 2001 and became the political vehicle of Susilo Bambang Yudhoyono.", [["Democratic Party", "https://www.demokrat.or.id/"]]]
  },
  nl: {
    D66: ["Democrats 66 was founded in 1966 with an initial focus on political and democratic reform.", [["Democrats 66", "https://d66.nl/"]]],
    VVD: ["The VVD was founded in 1948 through a merger of liberal political groups.", [["VVD", "https://www.vvd.nl/"]]],
    PRO: ["Historical details for Progressief Nederland have not been established."],
    PVV: ["Geert Wilders founded the Party for Freedom in 2006.", [["Party for Freedom", "https://www.pvv.nl/"]]],
    CDA: ["The Christian Democratic Appeal was formed in 1980 through the merger of three Christian-democratic parties.", [["Christian Democratic Appeal", "https://www.cda.nl/"]]],
    JA21: ["JA21 was founded in 2020 by former members of Forum for Democracy.", [["JA21", "https://ja21.nl/"]]],
    DNA: ["Historical details for De Nederlandse Alliantie have not been established."],
    FvD: ["Forum for Democracy began as a think tank and became a political party in 2016.", [["Forum for Democracy", "https://fvd.nl/"]]],
    BBB: ["The Farmer–Citizen Movement was founded in 2019 amid protests over agricultural and nitrogen policy.", [["Farmer–Citizen Movement", "https://boerburgerbeweging.nl/"]]],
    SP: ["The Socialist Party grew out of a Maoist organisation founded in the early 1970s.", [["Socialist Party", "https://www.sp.nl/"]]],
    PvdD: ["The Party for the Animals was founded in 2002.", [["Party for the Animals", "https://www.partijvoordedieren.nl/"]]],
    DENK: ["DENK was founded in 2015 by two former Labour Party MPs.", [["DENK", "https://www.bewegingdenk.nl/"]]],
    CU: ["The Christian Union was formed in 2000 by a merger of two Protestant parties.", [["Christian Union", "https://www.christenunie.nl/"]]],
    SGP: ["The Reformed Political Party was founded in 1918 and is the Netherlands' oldest existing political party.", [["Reformed Political Party", "https://sgp.nl/"]]],
    "50+": ["50PLUS was founded in 2009 to represent older voters.", [["50PLUS", "https://50pluspartij.nl/"]]],
    Volt: ["Volt Netherlands is part of Volt Europa, a pan-European political movement founded in 2017.", [["Volt Netherlands", "https://voltnederland.org/"]]],
    Keijzer: ["The Keijzer group is listed separately in this parliamentary snapshot; further historical details have not been established."]
  },
  ch: {
    SVP: ["The Swiss People's Party was formed in 1971 through a merger of farmers' and democratic parties.", [["Swiss People's Party", "https://www.svp.ch/"]]],
    SP: ["The Social Democratic Party of Switzerland was founded in 1888.", [["Social Democratic Party", "https://www.sp-ps.ch/"]]],
    Centre: ["The Centre was formed in 2021 by a merger of the Christian Democratic People's Party and Conservative Democratic Party.", [["The Centre", "https://die-mitte.ch/"]]],
    FDP: ["FDP.The Liberals was formed in 2009 by a merger of Switzerland's Free Democratic and Liberal parties.", [["FDP.The Liberals", "https://www.fdp.ch/"]]],
    Greens: ["The national Green Party of Switzerland was founded in 1983.", [["Swiss Greens", "https://gruene.ch/"]]],
    GLP: ["The Green Liberal Party was founded nationally in 2007 after emerging from the Zurich Greens.", [["Green Liberal Party", "https://grunliberale.ch/"]]],
    EVP: ["The Evangelical People's Party was founded in 1919.", [["Evangelical People's Party", "https://www.evppev.ch/"]]],
    EDU: ["The Federal Democratic Union was founded in 1975.", [["Federal Democratic Union", "https://www.edu-schweiz.ch/"]]],
    MCG: ["The Geneva Citizens' Movement was founded in 2005.", [["Geneva Citizens' Movement", "https://www.mcge.ch/"]]],
    Lega: ["The Ticino League was founded in 1991 as a regional party in the canton of Ticino.", [["Ticino League", "https://lega-dei-ticinesi.ch/"]]]
  }
};
if (typeof module !== "undefined" && module.exports) module.exports = details;
else root.PARTY_DETAILS = details;
})(typeof window !== "undefined" ? window : globalThis);
