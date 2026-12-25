// Interactive Bible Timeline - additional people and events
//
// Loaded after data.js. Most of the figures here have no ages or dates in the
// text, so their years are best guesses placed by genealogy and context.
// Those entries carry dateCertainty "estimated" (see data-details.js for the
// reasoning shown to readers).

(function (BT) {
  "use strict";

  const NT_ERAS = { "nt-gospels": 1, "early-church": 1 };

  // P(id, name, birth, death, era, category, book, references, description, extra)
  //   extra: p parents, s spouses, c children, tags, reign [start, end],
  //          cert (default "estimated"), age (textual age), t testament
  function P(id, name, b, d, era, cat, book, refs, desc, x) {
    x = x || {};
    const o = {
      id, name, birthYear: b, deathYear: d, textualAge: x.age || null,
      dateCertainty: x.cert || "estimated", era, category: cat,
      testament: x.t || (NT_ERAS[era] ? "NT" : "OT"),
      book, references: refs, description: desc, tags: x.tags || []
    };
    if (x.p) o.parents = x.p;
    if (x.s) o.spouses = x.s;
    if (x.c) o.children = x.c;
    if (x.reign) { o.reignStart = x.reign[0]; o.reignEnd = x.reign[1]; }
    BT.people.push(o);
  }

  // ---------- Primeval ----------
  P("cush", "Cush", -2340, -1950, "primeval", "patriarch", "Genesis", ["Genesis 10:6-8"],
    "Eldest son of Ham. In the Table of Nations he is the ancestor of the peoples south of Egypt (Nubia / Ethiopia) and the father of Nimrod.",
    { cert: "textual", p: ["ham"], c: ["nimrod"], tags: ["table-of-nations"] });
  P("canaan", "Canaan", -2335, -1950, "primeval", "patriarch", "Genesis", ["Genesis 9:18-27", "Genesis 10:15-19"],
    "Son of Ham, cursed by Noah after Ham's dishonor of his father. Ancestor of the Canaanite peoples - Sidonians, Hittites, Jebusites, Amorites - who held the land later promised to Abraham.",
    { cert: "textual", p: ["ham"], tags: ["table-of-nations", "canaanites"] });
  P("nimrod", "Nimrod", -2300, -2100, "primeval", "foreign-king", "Genesis", ["Genesis 10:8-12", "1 Chronicles 1:10", "Micah 5:6"],
    "'A mighty hunter before the LORD'. The first empire-builder in Genesis: his kingdom began at Babel, Erech and Akkad in Shinar and reached to Nineveh. Often linked by tradition with the tower of Babel.",
    { cert: "legendary", p: ["cush"], tags: ["babel", "mesopotamia"] });
  P("nahor", "Nahor (brother of Abraham)", -2005, -1870, "patriarchal", "patriarch", "Genesis", ["Genesis 11:26-29", "Genesis 22:20-24", "Genesis 24:10"],
    "Brother of Abraham who stayed behind in Mesopotamia. Through his wife Milcah he was grandfather of Rebekah and Laban, so the wives of Isaac and Jacob both came from his household.",
    { p: ["terah"], tags: ["haran", "genealogy"] });
  P("haran", "Haran", -2010, -1960, "patriarchal", "patriarch", "Genesis", ["Genesis 11:26-31"],
    "Brother of Abraham and father of Lot, Milcah and Iscah. He died young in Ur of the Chaldeans, before his father Terah set out for Canaan.",
    { p: ["terah"], c: ["lot"], tags: ["ur", "genealogy"] });

  // ---------- Patriarchal ----------
  P("melchizedek", "Melchizedek", -2030, -1940, "patriarchal", "priest", "Genesis", ["Genesis 14:18-20", "Psalm 110:4", "Hebrews 5-7"],
    "King of Salem (Jerusalem) and 'priest of God Most High'. Met Abram with bread and wine after the battle of the kings, blessed him and received a tenth of the spoil. With no recorded genealogy, he becomes in Psalm 110 and Hebrews the model of an eternal royal priesthood.",
    { tags: ["priest-king", "salem", "type-of-christ"] });
  P("keturah", "Keturah", -1900, -1820, "patriarchal", "matriarch", "Genesis", ["Genesis 25:1-6", "1 Chronicles 1:32-33"],
    "Wife (or concubine) Abraham took late in life. Bore six sons, including Midian - ancestor of the Midianites among whom Moses later lived.",
    { s: ["abraham"], tags: ["midianites"] });
  P("laban", "Laban", -1855, -1735, "patriarchal", "patriarch", "Genesis", ["Genesis 24:29-60", "Genesis 29-31"],
    "Brother of Rebekah; an Aramean herdsman of Paddan-aram. Tricked Jacob into marrying Leah before Rachel, then kept him working for twenty years. The two parted with a boundary covenant at Mizpah.",
    { c: ["leah", "rachel"], tags: ["haran", "aramean"] });
  P("job", "Job", -1900, -1720, "patriarchal", "other", "Job", ["Job 1-42", "Ezekiel 14:14", "James 5:11"],
    "Blameless man of the land of Uz whose wealth, children and health are stripped away in a test of his integrity. After long debates with three friends, God answers him out of the whirlwind and restores him twofold. His patriarch-style wealth in herds and his long life are why he is usually set in the age of Abraham.",
    { cert: "legendary", tags: ["wisdom", "suffering", "uz"] });
  P("asenath", "Asenath", -1745, -1670, "patriarchal", "matriarch", "Genesis", ["Genesis 41:45-52", "Genesis 46:20"],
    "Daughter of Potiphera, priest of On (Heliopolis). Given to Joseph as wife by Pharaoh; mother of Manasseh and Ephraim.",
    { s: ["joseph"], c: ["manasseh-joseph", "ephraim"], tags: ["egypt"] });
  P("manasseh-joseph", "Manasseh (son of Joseph)", -1718, -1630, "patriarchal", "patriarch", "Genesis", ["Genesis 41:51", "Genesis 48"],
    "Firstborn of Joseph and Asenath, born in Egypt before the famine. Adopted by Jacob as a tribal head, though Jacob crossed his hands to give the greater blessing to the younger Ephraim. His tribe settled on both sides of the Jordan.",
    { p: ["joseph", "asenath"], tags: ["twelve-tribes", "egypt"] });
  P("ephraim", "Ephraim", -1716, -1625, "patriarchal", "patriarch", "Genesis", ["Genesis 41:52", "Genesis 48", "1 Chronicles 7:20-27"],
    "Younger son of Joseph, blessed by Jacob ahead of his brother. His tribe became so dominant that the prophets use 'Ephraim' as a name for the whole Northern Kingdom. Joshua was an Ephraimite.",
    { p: ["joseph", "asenath"], tags: ["twelve-tribes", "egypt"] });
  P("tamar-judah", "Tamar (daughter-in-law of Judah)", -1750, -1680, "patriarchal", "matriarch", "Genesis", ["Genesis 38", "Ruth 4:12", "Matthew 1:3"],
    "Widow of Judah's sons Er and Onan. Denied the levirate marriage owed her, she disguised herself and conceived twins by Judah himself, who conceded 'she is more righteous than I'. One of five women named in Matthew's genealogy of Jesus.",
    { c: ["perez"], tags: ["messianic-line"] });
  P("perez", "Perez", -1728, -1650, "patriarchal", "patriarch", "Genesis", ["Genesis 38:27-30", "Genesis 46:12", "Ruth 4:18"],
    "Twin son of Judah and Tamar who 'broke through' ahead of his brother Zerah. Head of the leading clan of Judah and ancestor of David.",
    { p: ["judah", "tamar-judah"], c: ["hezron"], tags: ["messianic-line"] });
  P("hezron", "Hezron", -1712, -1630, "patriarchal", "patriarch", "Genesis", ["Genesis 46:12", "Ruth 4:18-19", "1 Chronicles 2:5-24"],
    "Son of Perez, listed among those who went down to Egypt with Jacob. Father of Ram and Caleb's line; a link in the royal genealogy.",
    { p: ["perez"], c: ["ram"], tags: ["messianic-line", "egypt"] });
  P("kohath", "Kohath", -1715, -1582, "patriarchal", "patriarch", "Exodus", ["Genesis 46:11", "Exodus 6:16-18", "Numbers 3:27-31"],
    "Second son of Levi, lived 133 years. His clan, the Kohathites, carried the ark and the holiest furnishings of the tabernacle. Ancestor of Moses, Aaron and Korah.",
    { cert: "textual", age: 133, p: ["levi"], c: ["amram"], tags: ["levite"] });

  // ---------- Egypt / Exodus ----------
  P("ram", "Ram", -1440, -1370, "exodus", "patriarch", "Ruth", ["Ruth 4:19", "1 Chronicles 2:9-10", "Matthew 1:3-4"],
    "Named only in genealogies, between Hezron and Amminadab in the line of Judah. He stands for the long, largely unrecorded generations of the sojourn in Egypt.",
    { p: ["hezron"], c: ["amminadab"], tags: ["messianic-line", "egypt"] });
  P("amminadab", "Amminadab", -1370, -1290, "exodus", "patriarch", "Ruth", ["Exodus 6:23", "Ruth 4:19-20", "Matthew 1:4"],
    "Father of Nahshon and of Elisheba, the wife of Aaron - so the royal line of Judah and the priestly line of Levi were joined by marriage in his household.",
    { p: ["ram"], c: ["nahshon"], tags: ["messianic-line"] });
  P("nahshon", "Nahshon", -1310, -1245, "exodus", "patriarch", "Numbers", ["Exodus 6:23", "Numbers 1:7", "Numbers 7:12-17", "Ruth 4:20"],
    "Prince of the tribe of Judah at the Exodus; brother-in-law of Aaron. First of the tribal leaders to bring his offering at the dedication of the altar. Jewish tradition makes him the first to step into the Red Sea.",
    { p: ["amminadab"], c: ["salmon"], tags: ["messianic-line", "tribal-leader"] });
  P("hur", "Hur", -1330, -1245, "exodus", "other", "Exodus", ["Exodus 17:10-12", "Exodus 24:14", "Exodus 31:2"],
    "Companion of Moses and Aaron. With Aaron he held up Moses' hands during the battle with Amalek at Rephidim, and was left in charge of the camp while Moses was on Sinai. Grandfather of the craftsman Bezalel.",
    { tags: ["judah", "amalek"] });
  P("bezalel", "Bezalel", -1285, -1210, "exodus", "other", "Exodus", ["Exodus 31:1-11", "Exodus 35:30 - 38:22"],
    "Master craftsman of Judah, 'filled with the Spirit of God' in skill and design. Made the ark of the covenant, the lampstand and the furnishings of the tabernacle, assisted by Oholiab of Dan.",
    { tags: ["craftsman", "tabernacle", "judah"] });
  P("korah", "Korah", -1320, -1245, "exodus", "other", "Numbers", ["Numbers 16", "Numbers 26:9-11", "Jude 11"],
    "Kohathite Levite, cousin of Moses and Aaron, who led 250 chiefs in rebellion against their leadership. The earth opened and swallowed the rebels. His sons survived, and their descendants wrote a group of the Psalms.",
    { tags: ["levite", "rebellion"] });
  P("gershom", "Gershom", -1305, -1220, "exodus", "other", "Exodus", ["Exodus 2:22", "Exodus 18:3", "Judges 18:30"],
    "Firstborn of Moses and Zipporah, born in Midian and named 'a stranger there'. His descendants served as priests for the tribe of Dan.",
    { p: ["moses", "zipporah"], tags: ["midian", "levite"] });
  P("eliezer", "Eliezer (son of Moses)", -1300, -1215, "exodus", "other", "Exodus", ["Exodus 18:4", "1 Chronicles 23:15-17"],
    "Second son of Moses and Zipporah, named 'my God is help' for the deliverance from Pharaoh's sword.",
    { p: ["moses", "zipporah"], tags: ["midian", "levite"] });
  P("balak", "Balak", -1270, -1205, "exodus", "foreign-king", "Numbers", ["Numbers 22-24", "Joshua 24:9", "Micah 6:5", "Revelation 2:14"],
    "King of Moab who, terrified by Israel's approach, hired the seer Balaam to curse them. Each attempt produced a blessing instead.",
    { tags: ["moab"] });
  P("achan", "Achan", -1255, -1209, "conquest", "other", "Joshua", ["Joshua 7", "Joshua 22:20"],
    "Judahite who secretly kept a robe, silver and gold from the devoted spoil of Jericho. Israel was routed at Ai until he was found out by lot and stoned in the Valley of Achor ('trouble').",
    { tags: ["jericho", "ai", "judgment"] });
  P("salmon", "Salmon", -1250, -1170, "conquest", "patriarch", "Ruth", ["Ruth 4:20-21", "1 Chronicles 2:11", "Matthew 1:4-5"],
    "Son of Nahshon; of the generation that entered Canaan. Matthew records that he married Rahab of Jericho and fathered Boaz.",
    { p: ["nahshon"], s: ["rahab"], c: ["boaz"], tags: ["messianic-line"] });

  // ---------- Judges ----------
  P("eglon", "Eglon", -1195, -1150, "judges", "foreign-king", "Judges", ["Judges 3:12-25"],
    "King of Moab who, with Ammon and Amalek, held Israel under tribute for eighteen years from Jericho, the City of Palms. Assassinated in his cool upper room by the left-handed Ehud.",
    { tags: ["moab", "oppressor"] });
  P("sisera", "Sisera", -1175, -1125, "judges", "other", "Judges", ["Judges 4-5", "Psalm 83:9"],
    "Commander of the army of Jabin, king of Hazor, with nine hundred iron chariots. Routed by Deborah and Barak when the Kishon flooded; fled on foot and was killed in his sleep by Jael.",
    { tags: ["canaanite", "commander", "oppressor"] });
  P("jael", "Jael", -1160, -1090, "judges", "other", "Judges", ["Judges 4:17-22", "Judges 5:24-27"],
    "Wife of Heber the Kenite. Gave the fleeing Sisera milk and shelter, then drove a tent peg through his temple - fulfilling Deborah's word that the honor would go to a woman. 'Most blessed of women' in Deborah's song.",
    { tags: ["kenite", "heroine"] });
  P("abimelech", "Abimelech (son of Gideon)", -1115, -1077, "judges", "other", "Judges", ["Judges 8:31", "Judges 9"],
    "Son of Gideon by a concubine of Shechem. Murdered seventy of his brothers on one stone and had himself made king at Shechem - Israel's first, failed experiment with kingship. Reigned three years; killed by a millstone a woman dropped from the tower of Thebez.",
    { p: ["gideon"], tags: ["shechem", "usurper"] });
  P("delilah", "Delilah", -1095, -1040, "judges", "other", "Judges", ["Judges 16:4-21"],
    "Woman of the Valley of Sorek loved by Samson. Bribed by the Philistine lords with 1,100 pieces of silver each, she pressed him until he revealed that his strength lay in his uncut Nazirite hair.",
    { tags: ["philistines", "betrayal"] });
  P("elimelech", "Elimelech", -1185, -1132, "judges", "other", "Ruth", ["Ruth 1:1-3", "Ruth 4:3"],
    "Ephrathite of Bethlehem, husband of Naomi. Took his family to Moab to escape famine and died there, as did his sons Mahlon and Chilion.",
    { s: ["naomi"], tags: ["bethlehem", "moab"] });
  P("obed", "Obed", -1118, -1045, "judges", "patriarch", "Ruth", ["Ruth 4:13-22", "Matthew 1:5", "Luke 3:32"],
    "Son of Boaz and Ruth, nursed by Naomi - 'a restorer of life'. Father of Jesse and grandfather of David.",
    { p: ["boaz", "ruth"], c: ["jesse"], tags: ["messianic-line", "bethlehem"] });
  P("jesse", "Jesse", -1090, -1012, "judges", "patriarch", "1 Samuel", ["Ruth 4:22", "1 Samuel 16-17", "Isaiah 11:1"],
    "Bethlehemite farmer and father of eight sons, the youngest of whom Samuel anointed king. Already 'old, advanced in years' when David fought Goliath. Isaiah's 'shoot from the stump of Jesse' became a title of the Messiah.",
    { p: ["obed"], c: ["david"], tags: ["messianic-line", "bethlehem"] });

  // ---------- United Monarchy ----------
  P("abner", "Abner", -1075, -1005, "united-monarchy", "other", "2 Samuel", ["1 Samuel 14:50", "1 Samuel 26", "2 Samuel 2-3"],
    "Cousin of Saul and commander of his army. After Gilboa he set Ish-bosheth on the throne, then negotiated to bring all Israel over to David - and was murdered at the gate of Hebron by Joab. David wept at his grave.",
    { cert: "approximate", tags: ["commander", "benjaminite"] });
  P("ish-bosheth", "Ish-bosheth (Eshbaal)", -1047, -1003, "united-monarchy", "king-israel", "2 Samuel", ["2 Samuel 2:8 - 4:12", "1 Chronicles 8:33"],
    "Surviving son of Saul, made king over the northern tribes at Mahanaim by Abner while David reigned in Hebron. Forty years old at his accession; assassinated on his bed by two of his own captains.",
    { cert: "approximate", p: ["saul"], reign: [-1010, -1003], tags: ["king", "house-of-saul"] });
  P("michal", "Michal", -1045, -975, "united-monarchy", "queen", "1 Samuel", ["1 Samuel 18:20-28", "1 Samuel 19:11-17", "2 Samuel 6:16-23"],
    "Younger daughter of Saul and David's first wife. Lowered David from a window to save him from her father; later given to another man, then reclaimed. Despised David for dancing before the ark, and died childless.",
    { p: ["saul"], s: ["david"], tags: ["house-of-saul"] });
  P("mephibosheth", "Mephibosheth", -1015, -960, "united-monarchy", "other", "2 Samuel", ["2 Samuel 4:4", "2 Samuel 9", "2 Samuel 19:24-30"],
    "Son of Jonathan, five years old when Saul and Jonathan fell; lamed in both feet when his nurse dropped him in flight. David, keeping his covenant with Jonathan, restored Saul's lands to him and seated him at the king's table.",
    { cert: "approximate", p: ["jonathan"], tags: ["house-of-saul", "covenant-kindness"] });
  P("goliath", "Goliath", -1060, -1020, "united-monarchy", "other", "1 Samuel", ["1 Samuel 17", "1 Samuel 21:9"],
    "Philistine champion from Gath, over nine feet tall in the Hebrew text (about six and a half in the Dead Sea Scrolls and Septuagint). Defied Israel for forty days in the Valley of Elah until felled by a stone from David's sling.",
    { tags: ["philistines", "giant", "gath"] });
  P("joab", "Joab", -1045, -969, "united-monarchy", "other", "2 Samuel", ["2 Samuel 2-3", "2 Samuel 11", "2 Samuel 18-20", "1 Kings 2:28-34"],
    "David's nephew and ruthless commander-in-chief. Took Jerusalem, won David's wars, and killed Abner, Absalom and Amasa against the king's wishes. Backed Adonijah for the throne and was executed at the altar on Solomon's order.",
    { cert: "approximate", tags: ["commander", "judah"] });
  P("abigail", "Abigail", -1035, -980, "united-monarchy", "matriarch", "1 Samuel", ["1 Samuel 25", "2 Samuel 3:3"],
    "Discerning wife of the boorish Nabal of Carmel. Her quick gift and wise speech kept David from bloodshed; after Nabal's death she became David's wife and bore his son Chileab.",
    { s: ["david"], tags: ["wisdom"] });
  P("ahinoam", "Ahinoam of Jezreel", -1035, -985, "united-monarchy", "matriarch", "1 Samuel", ["1 Samuel 25:43", "2 Samuel 3:2"],
    "Wife of David during his outlaw years and mother of his firstborn, Amnon.",
    { s: ["david"], c: ["amnon"], tags: [] });
  P("uriah", "Uriah the Hittite", -1030, -990, "united-monarchy", "other", "2 Samuel", ["2 Samuel 11", "2 Samuel 23:39", "Matthew 1:6"],
    "One of David's thirty mighty men and first husband of Bathsheba. Refused to go home to his wife while the army was in the field; David had him placed in the front line at Rabbah to die.",
    { s: ["bathsheba"], tags: ["mighty-men", "hittite"] });
  P("ahithophel", "Ahithophel", -1060, -975, "united-monarchy", "other", "2 Samuel", ["2 Samuel 15:12", "2 Samuel 16:20 - 17:23"],
    "David's counselor, whose advice was 'as if one consulted the word of God'. Probably Bathsheba's grandfather. Joined Absalom's revolt and hanged himself when his counsel was rejected.",
    { tags: ["counselor", "absalom-revolt"] });
  P("amnon", "Amnon", -1005, -978, "united-monarchy", "other", "2 Samuel", ["2 Samuel 3:2", "2 Samuel 13"],
    "David's firstborn and heir. Raped his half-sister Tamar; two years later Absalom had him killed at a sheep-shearing feast.",
    { cert: "approximate", p: ["david", "ahinoam"], tags: ["house-of-david"] });
  P("tamar", "Tamar (daughter of David)", -998, -940, "united-monarchy", "other", "2 Samuel", ["2 Samuel 13"],
    "Daughter of David and full sister of Absalom. Violated and cast out by her half-brother Amnon, she lived 'a desolate woman' in Absalom's house.",
    { p: ["david"], tags: ["house-of-david"] });
  P("adonijah", "Adonijah", -997, -969, "united-monarchy", "other", "1 Kings", ["2 Samuel 3:4", "1 Kings 1-2"],
    "Fourth son of David. Proclaimed himself king as David lay dying, supported by Joab and Abiathar; outmaneuvered by Nathan and Bathsheba. Executed by Solomon after asking for Abishag.",
    { cert: "approximate", p: ["david"], tags: ["house-of-david", "succession"] });
  P("zadok", "Zadok", -1040, -955, "united-monarchy", "priest", "1 Kings", ["2 Samuel 15:24-29", "1 Kings 1:32-45", "1 Kings 2:35", "Ezekiel 44:15"],
    "Priest descended from Eleazar. Stayed loyal to David through Absalom's revolt and anointed Solomon at Gihon. Sole high priest once Abiathar was deposed; the 'sons of Zadok' held the office until the Maccabean age.",
    { tags: ["high-priest", "anointer"] });
  P("abiathar", "Abiathar", -1040, -960, "united-monarchy", "priest", "1 Samuel", ["1 Samuel 22:20-23", "2 Samuel 15:24-36", "1 Kings 2:26-27"],
    "Only priest to escape Saul's massacre at Nob. Carried the ephod for David through his outlaw years and served as priest beside Zadok. Banished to Anathoth for backing Adonijah, ending the house of Eli.",
    { tags: ["high-priest", "nob", "house-of-eli"] });
  P("gad-seer", "Gad the seer", -1055, -975, "united-monarchy", "prophet", "1 Samuel", ["1 Samuel 22:5", "2 Samuel 24:11-19", "1 Chronicles 29:29"],
    "Prophet who joined David in the wilderness. After the census he offered David the choice of three punishments, then told him to build an altar on the threshing floor of Araunah - the future temple mount.",
    { tags: ["prophet", "seer"] });
  P("asaph", "Asaph", -1035, -955, "united-monarchy", "other", "Psalms", ["1 Chronicles 16:4-7", "1 Chronicles 25:1-2", "Psalms 50, 73-83"],
    "Levite appointed by David as chief of the musicians before the ark, sounding the cymbals. Twelve psalms bear his name, and his guild sang in the temple for centuries.",
    { tags: ["levite", "psalmist", "musician"] });
  P("hiram", "Hiram of Tyre", -1000, -936, "united-monarchy", "foreign-king", "1 Kings", ["2 Samuel 5:11", "1 Kings 5", "1 Kings 9:10-28"],
    "Phoenician king and trading partner of David and Solomon. Supplied the cedar, cypress and craftsmen for the palace and the temple, and joined Solomon in a Red Sea fleet to Ophir.",
    { cert: "approximate", reign: [-980, -947], tags: ["phoenicia", "tyre", "temple"] });
  P("queen-of-sheba", "Queen of Sheba", -975, -920, "united-monarchy", "queen", "1 Kings", ["1 Kings 10:1-13", "2 Chronicles 9:1-12", "Matthew 12:42"],
    "Ruler of a spice-trading kingdom in south Arabia (or Ethiopia). Came to test Solomon with hard questions and left 'breathless' at his wisdom and court. Jesus calls her 'the queen of the South'.",
    { tags: ["sheba", "wisdom", "trade"] });

  // ---------- Divided Monarchy ----------
  P("shishak", "Shishak (Shoshenq I)", -985, -922, "divided-monarchy", "foreign-king", "1 Kings", ["1 Kings 11:40", "1 Kings 14:25-26", "2 Chronicles 12:1-9"],
    "Libyan founder of Egypt's 22nd Dynasty. Sheltered the fugitive Jeroboam, then in Rehoboam's fifth year invaded and carried off the temple treasures and Solomon's gold shields. His own victory relief at Karnak lists the towns he took.",
    { cert: "firm", reign: [-943, -922], tags: ["egypt", "pharaoh", "world-history"] });
  P("ahijah", "Ahijah the Shilonite", -990, -905, "divided-monarchy", "prophet", "1 Kings", ["1 Kings 11:29-39", "1 Kings 14:1-18"],
    "Prophet of Shiloh who tore his new cloak into twelve pieces and gave ten to Jeroboam, announcing the division of the kingdom. In blind old age he foretold the fall of Jeroboam's house.",
    { tags: ["prophet", "shiloh"] });
  P("ben-hadad-ii", "Ben-Hadad II (Hadadezer)", -905, -842, "divided-monarchy", "foreign-king", "1 Kings", ["1 Kings 20", "2 Kings 6:24 - 8:15"],
    "King of Aram-Damascus; by turns enemy and ally of Ahab. Besieged Samaria twice, fought beside Ahab against Assyria at Qarqar, and was smothered on his sickbed by Hazael.",
    { cert: "approximate", reign: [-880, -842], tags: ["aram", "damascus"] });
  P("micaiah", "Micaiah son of Imlah", -900, -845, "divided-monarchy", "prophet", "1 Kings", ["1 Kings 22:1-28", "2 Chronicles 18"],
    "Lone prophet who contradicted four hundred court prophets, telling Ahab he saw 'all Israel scattered like sheep without a shepherd'. Imprisoned on bread and water; proved right at Ramoth-gilead.",
    { tags: ["prophet"] });
  P("naaman", "Naaman", -885, -830, "divided-monarchy", "other", "2 Kings", ["2 Kings 5", "Luke 4:27"],
    "Commander of the army of Aram, and a leper. On the word of a captive Israelite girl he sought out Elisha, washed seven times in the Jordan and was healed, confessing that 'there is no God in all the earth but in Israel'.",
    { tags: ["aram", "healing", "commander"] });
  P("mesha", "Mesha of Moab", -880, -820, "divided-monarchy", "foreign-king", "2 Kings", ["2 Kings 3"],
    "Sheep-breeding king of Moab who rebelled after Ahab's death. His own account survives on the Mesha Stele (Moabite Stone), which names Omri, Israel, and the God of Israel by name.",
    { cert: "approximate", tags: ["moab", "archaeology"] });
  P("hazael", "Hazael", -880, -796, "divided-monarchy", "foreign-king", "2 Kings", ["1 Kings 19:15", "2 Kings 8:7-15", "2 Kings 10:32", "2 Kings 13:3-22"],
    "Court official who murdered Ben-Hadad and seized the throne of Damascus, as Elisha tearfully foresaw. Stripped Israel of Transjordan and took tribute from Judah. Probably the author of the Tel Dan stele with its mention of the 'House of David'.",
    { cert: "firm", reign: [-842, -796], tags: ["aram", "damascus", "archaeology"] });
  P("jehoiada", "Jehoiada", -925, -795, "divided-monarchy", "priest", "2 Kings", ["2 Kings 11-12", "2 Chronicles 22:10 - 24:16"],
    "High priest who, with his wife Jehosheba, hid the infant Joash from Athaliah for six years, then crowned him in the temple and guided his reign. Died at 130 and was buried among the kings.",
    { cert: "approximate", age: 130, tags: ["high-priest", "regent"] });
  P("zechariah-israel", "Zechariah (king of Israel)", -785, -752, "divided-monarchy", "king-israel", "2 Kings", ["2 Kings 14:29", "2 Kings 15:8-12"],
    "Son of Jeroboam II and last king of Jehu's line, fulfilling the promise of four generations. Reigned six months; struck down in public by Shallum.",
    { cert: "firm", p: ["jeroboam-ii"], reign: [-753, -752], tags: ["king", "assassinated"] });
  P("shallum", "Shallum", -790, -752, "divided-monarchy", "king-israel", "2 Kings", ["2 Kings 15:10-15"],
    "Conspirator who killed Zechariah and reigned one month in Samaria before Menahem cut him down.",
    { cert: "firm", reign: [-752, -752], tags: ["king", "usurper", "assassinated"] });
  P("pekahiah", "Pekahiah", -770, -740, "divided-monarchy", "king-israel", "2 Kings", ["2 Kings 15:22-26"],
    "Son of Menahem. Reigned two years before his officer Pekah killed him in the citadel of Samaria with fifty Gileadites.",
    { cert: "firm", p: ["menahem"], reign: [-742, -740], tags: ["king", "assassinated"] });
  P("shalmaneser-v", "Shalmaneser V", -760, -722, "divided-monarchy", "foreign-king", "2 Kings", ["2 Kings 17:3-6", "2 Kings 18:9-11"],
    "King of Assyria who imprisoned Hoshea for withholding tribute and besieged Samaria for three years. The city fell at about the time of his death; his successor Sargon II claimed the victory.",
    { cert: "firm", reign: [-727, -722], tags: ["assyria", "world-history"] });
  P("merodach-baladan", "Merodach-Baladan", -765, -694, "divided-monarchy", "foreign-king", "Isaiah", ["2 Kings 20:12-19", "Isaiah 39"],
    "Chaldean chieftain who twice seized the throne of Babylon from Assyria. Sent envoys to congratulate Hezekiah on his recovery - and to recruit an ally; Hezekiah showed them all his treasures, and Isaiah foretold exile to Babylon.",
    { cert: "firm", reign: [-722, -710], tags: ["babylon", "world-history"] });
  P("hilkiah", "Hilkiah", -680, -610, "divided-monarchy", "priest", "2 Kings", ["2 Kings 22:3 - 23:4", "2 Chronicles 34:8-22"],
    "High priest under Josiah. During the temple repairs of 622 BC he found 'the Book of the Law', which set off the king's great reform.",
    { cert: "approximate", tags: ["high-priest", "josiah-reform"] });
  P("huldah", "Huldah", -670, -605, "divided-monarchy", "prophet", "2 Kings", ["2 Kings 22:14-20", "2 Chronicles 34:22-28"],
    "Prophetess living in Jerusalem's Second Quarter, wife of the keeper of the royal wardrobe. Consulted about the newly found scroll, she confirmed its warnings and promised Josiah he would not see the disaster.",
    { cert: "approximate", tags: ["prophet", "josiah-reform"] });
  P("baruch", "Baruch son of Neriah", -640, -570, "divided-monarchy", "other", "Jeremiah", ["Jeremiah 32:12-16", "Jeremiah 36", "Jeremiah 43:1-7", "Jeremiah 45"],
    "Scribe and loyal companion of Jeremiah. Wrote the prophet's oracles at dictation, read them in the temple, and rewrote the scroll after Jehoiakim burned it. Taken to Egypt with Jeremiah. Clay seal impressions bearing his name have surfaced, though their authenticity is disputed.",
    { cert: "approximate", tags: ["scribe", "jeremiah"] });
  P("gedaliah", "Gedaliah", -630, -586, "exile", "other", "2 Kings", ["2 Kings 25:22-26", "Jeremiah 39:14 - 41:18"],
    "Judean noble appointed governor at Mizpah by Nebuchadnezzar after Jerusalem fell. Protected Jeremiah and urged the survivors to settle down. Murdered within months by Ishmael, a royal prince, after which the remnant fled to Egypt.",
    { cert: "approximate", tags: ["governor", "mizpah"] });

  // ---------- Exile and return ----------
  P("shadrach", "Shadrach (Hananiah)", -620, -550, "exile", "other", "Daniel", ["Daniel 1", "Daniel 2:17", "Daniel 3"],
    "Young Judean noble deported in 605 BC and trained for Nebuchadnezzar's court alongside Daniel. With Meshach and Abednego he refused to bow to the golden image and came out of the furnace unharmed.",
    { tags: ["babylon", "fiery-furnace"] });
  P("meshach", "Meshach (Mishael)", -620, -550, "exile", "other", "Daniel", ["Daniel 1", "Daniel 3"],
    "Companion of Daniel in Babylon. One of the three who told the king, 'our God is able to deliver us ... but if not, we will not serve your gods'.",
    { tags: ["babylon", "fiery-furnace"] });
  P("abednego", "Abednego (Azariah)", -620, -550, "exile", "other", "Daniel", ["Daniel 1", "Daniel 3"],
    "Companion of Daniel in Babylon and third of the three thrown into the furnace, where a fourth figure 'like a son of the gods' was seen walking with them.",
    { tags: ["babylon", "fiery-furnace"] });
  P("amel-marduk", "Evil-Merodach (Amel-Marduk)", -600, -560, "exile", "foreign-king", "2 Kings", ["2 Kings 25:27-30", "Jeremiah 52:31-34"],
    "Son and successor of Nebuchadnezzar. In his accession year he released Jehoiachin after thirty-seven years in prison and gave him a seat at the royal table - the hopeful note on which Kings ends.",
    { cert: "firm", p: ["nebuchadnezzar"], reign: [-562, -560], tags: ["babylon", "world-history"] });
  P("nabonidus", "Nabonidus", -620, -535, "exile", "foreign-king", "Daniel", ["Daniel 5 (background)"],
    "Last king of Babylon; an eccentric devotee of the moon-god who spent ten years at the oasis of Tema, leaving his son Belshazzar as regent - which is why Belshazzar could offer Daniel only the 'third' place in the kingdom. Not named in the Bible.",
    { cert: "firm", c: ["belshazzar"], reign: [-556, -539], tags: ["babylon", "world-history"] });
  P("shealtiel", "Shealtiel", -598, -545, "exile", "other", "1 Chronicles", ["1 Chronicles 3:17", "Ezra 3:2", "Matthew 1:12"],
    "Son of the exiled king Jehoiachin, born in Babylon. Named as father of Zerubbabel, he carries the Davidic line through the exile.",
    { p: ["jehoiachin"], c: ["zerubbabel"], tags: ["davidic-line", "babylon"] });
  P("vashti", "Vashti", -515, -460, "post-exile", "queen", "Esther", ["Esther 1", "Esther 2:1"],
    "Queen of Ahasuerus (Xerxes). Deposed for refusing to display herself before the king's drunken banquet, which opened the way for Esther.",
    { s: ["xerxes"], tags: ["persia"] });
  P("haman", "Haman the Agagite", -525, -473, "post-exile", "other", "Esther", ["Esther 3-7", "Esther 9:24-25"],
    "Grand vizier of Xerxes. Enraged that Mordecai would not bow, he cast lots (purim) to fix a day for destroying every Jew in the empire. Hanged on the gallows he had built for Mordecai.",
    { cert: "approximate", tags: ["persia", "purim", "villain"] });
  P("sanballat", "Sanballat the Horonite", -495, -410, "post-exile", "other", "Nehemiah", ["Nehemiah 2:10", "Nehemiah 4", "Nehemiah 6"],
    "Governor of Samaria and leading opponent of Nehemiah's rebuilding of the walls, by mockery, threat and plot. Known from the Elephantine papyri of 407 BC, which mention his sons.",
    { cert: "approximate", tags: ["samaria", "opposition", "archaeology"] });

  // ---------- Second Temple ----------
  P("mattathias", "Mattathias", -230, -166, "second-temple", "priest", "1 Maccabees", ["1 Maccabees 2"],
    "Priest of Modein who refused the royal order to sacrifice to pagan gods, killed the king's officer and fled to the hills with his five sons - the spark of the Maccabean revolt. Not in the Protestant canon, but essential background to the New Testament world.",
    { cert: "approximate", c: ["judas-maccabee", "simon-maccabee"], tags: ["hasmonean", "revolt", "deuterocanon"] });
  P("simon-maccabee", "Simon Maccabee (Thassi)", -200, -134, "second-temple", "priest", "1 Maccabees", ["1 Maccabees 13-16"],
    "Last surviving son of Mattathias. In 142 BC he won full independence from the Seleucids and was acclaimed high priest, commander and leader 'forever, until a trustworthy prophet should arise' - founding the Hasmonean dynasty.",
    { cert: "firm", p: ["mattathias"], reign: [-142, -134], tags: ["hasmonean", "high-priest", "deuterocanon"] });
  P("herod-archelaus", "Herod Archelaus", -23, 18, "second-temple", "foreign-king", "Matthew", ["Matthew 2:22"],
    "Son of Herod the Great, ethnarch of Judea, Samaria and Idumea. So brutal that Joseph avoided Judea and settled in Nazareth; Augustus deposed him in AD 6 and Judea came under Roman prefects.",
    { cert: "firm", t: "NT", p: ["herod-the-great"], reign: [-4, 6], tags: ["herodian", "rome"] });
  P("philip-tetrarch", "Philip the Tetrarch", -26, 34, "second-temple", "foreign-king", "Luke", ["Luke 3:1", "Matthew 16:13"],
    "Son of Herod the Great; mild ruler of the lands north-east of Galilee. Rebuilt Paneas as Caesarea Philippi, where Peter made his confession, and raised Bethsaida to a city.",
    { cert: "firm", t: "NT", p: ["herod-the-great"], reign: [-4, 34], tags: ["herodian", "rome"] });
  P("quirinius", "Quirinius", -51, 21, "second-temple", "foreign-king", "Luke", ["Luke 2:1-2", "Acts 5:37"],
    "Roman senator and governor of Syria. His census of AD 6 is firmly dated and provoked the revolt of Judas the Galilean; how it relates to the enrollment at Jesus' birth is a classic historical puzzle.",
    { cert: "firm", t: "NT", tags: ["rome", "census", "syria"] });

  // ---------- Gospels ----------
  P("mary-magdalene", "Mary Magdalene", -5, 55, "nt-gospels", "other", "John", ["Luke 8:1-3", "Mark 15:40-47", "John 20:1-18"],
    "Woman of Magdala from whom Jesus cast out seven demons. Followed and supported him from Galilee, stood by the cross, watched the burial, and was the first to see the risen Jesus - 'apostle to the apostles'. Nothing in the text identifies her as a prostitute.",
    { tags: ["disciple", "resurrection-witness", "galilee"] });
  P("nicodemus", "Nicodemus", -30, 45, "nt-gospels", "other", "John", ["John 3:1-21", "John 7:50-52", "John 19:39-42"],
    "Pharisee and member of the Sanhedrin who came to Jesus by night and heard that one must be 'born again'. Later spoke up for a fair hearing, and brought about seventy-five pounds of myrrh and aloes for Jesus' burial.",
    { tags: ["pharisee", "sanhedrin"] });
  P("joseph-arimathea", "Joseph of Arimathea", -25, 50, "nt-gospels", "other", "Mark", ["Matthew 27:57-60", "Mark 15:42-46", "Luke 23:50-53", "John 19:38-42"],
    "Wealthy member of the council and secret disciple who had not consented to the verdict. Asked Pilate for Jesus' body and laid it in his own new rock-cut tomb.",
    { tags: ["sanhedrin", "burial"] });
  P("zacchaeus", "Zacchaeus", -10, 55, "nt-gospels", "other", "Luke", ["Luke 19:1-10"],
    "Chief tax collector of Jericho, rich and short, who climbed a sycamore-fig to see Jesus. Welcomed him home, gave half his goods to the poor and repaid fourfold anyone he had cheated.",
    { tags: ["tax-collector", "jericho"] });
  P("barabbas", "Barabbas", 0, 50, "nt-gospels", "other", "Mark", ["Matthew 27:15-26", "Mark 15:6-15", "John 18:39-40"],
    "Insurrectionist and murderer held for execution. Released by Pilate at the crowd's demand in place of Jesus.",
    { tags: ["passion", "insurrection"] });
  P("simon-cyrene", "Simon of Cyrene", -5, 55, "nt-gospels", "other", "Mark", ["Mark 15:21", "Luke 23:26", "Romans 16:13"],
    "North African Jew, in from the country for Passover, whom the soldiers forced to carry Jesus' cross. Mark names his sons Alexander and Rufus as people his readers knew.",
    { tags: ["passion", "cyrene"] });
  P("cleopas", "Cleopas", -10, 60, "nt-gospels", "other", "Luke", ["Luke 24:13-35"],
    "One of two disciples joined by the unrecognized risen Jesus on the road to Emmaus; they knew him 'in the breaking of the bread'.",
    { tags: ["disciple", "resurrection-witness", "emmaus"] });
  P("salome-herodias", "Salome (daughter of Herodias)", 14, 62, "nt-gospels", "other", "Mark", ["Matthew 14:6-11", "Mark 6:21-28"],
    "The unnamed girl whose dance so pleased Herod Antipas that he swore to give her anything; prompted by her mother she asked for the head of John the Baptist. Her name comes from Josephus.",
    { cert: "approximate", p: ["herodias"], tags: ["herodian"] });

  // ---------- Early church ----------
  P("gamaliel", "Gamaliel", -15, 52, "early-church", "other", "Acts", ["Acts 5:34-39", "Acts 22:3"],
    "Most respected Pharisee of his generation, grandson of Hillel and teacher of Saul of Tarsus. Advised the Sanhedrin to leave the apostles alone: 'if it is of God, you will not be able to overthrow them'.",
    { cert: "approximate", tags: ["pharisee", "sanhedrin", "rabbi"] });
  P("philip-evangelist", "Philip the Evangelist", 5, 75, "early-church", "other", "Acts", ["Acts 6:5", "Acts 8", "Acts 21:8-9"],
    "One of the Seven chosen with Stephen. Took the gospel to Samaria, baptized the Ethiopian court official on the Gaza road, and settled in Caesarea with four prophesying daughters.",
    { tags: ["the-seven", "evangelist", "samaria"] });
  P("ananias-damascus", "Ananias of Damascus", -5, 60, "early-church", "other", "Acts", ["Acts 9:10-19", "Acts 22:12-16"],
    "Devout disciple sent in a vision to the blinded persecutor Saul. Laid hands on him - 'Brother Saul' - restored his sight and baptized him.",
    { tags: ["disciple", "damascus"] });
  P("cornelius", "Cornelius", -5, 60, "early-church", "other", "Acts", ["Acts 10", "Acts 11:1-18"],
    "Centurion of the Italian Cohort at Caesarea; a God-fearing Gentile. Prompted by an angel he sent for Peter, and the Spirit fell on his household as Peter spoke - the decisive opening of the church to Gentiles.",
    { tags: ["centurion", "gentile", "caesarea"] });
  P("tabitha", "Tabitha (Dorcas)", 0, 60, "early-church", "other", "Acts", ["Acts 9:36-42"],
    "Disciple at Joppa 'full of good works', who made clothing for widows. Raised from death by Peter.",
    { tags: ["disciple", "joppa", "raised"] });
  P("lydia", "Lydia", 10, 75, "early-church", "other", "Acts", ["Acts 16:11-15", "Acts 16:40"],
    "Dealer in purple cloth from Thyatira, living in Philippi. The first recorded convert in Europe; her house became the meeting place of the Philippian church.",
    { tags: ["philippi", "merchant"] });
  P("priscilla", "Priscilla (Prisca)", 10, 68, "early-church", "other", "Acts", ["Acts 18:1-3", "Acts 18:24-26", "Romans 16:3-5"],
    "Tentmaker who, with her husband Aquila, worked beside Paul in Corinth and Ephesus and 'risked their necks' for him. Usually named first of the pair; together they instructed Apollos.",
    { s: ["aquila"], tags: ["tentmaker", "teacher", "corinth"] });
  P("aquila", "Aquila", 5, 68, "early-church", "other", "Acts", ["Acts 18:1-3", "1 Corinthians 16:19", "2 Timothy 4:19"],
    "Jew from Pontus expelled from Rome under Claudius. With Priscilla he hosted Paul in Corinth and later led house churches in Ephesus and Rome.",
    { s: ["priscilla"], tags: ["tentmaker", "corinth"] });
  P("apollos", "Apollos", 10, 75, "early-church", "other", "Acts", ["Acts 18:24-28", "1 Corinthians 1:12", "1 Corinthians 3:4-6"],
    "Eloquent Alexandrian Jew, 'mighty in the Scriptures'. Taught more accurately by Priscilla and Aquila, he became a powerful preacher in Corinth. 'I planted, Apollos watered, but God gave the growth.'",
    { tags: ["teacher", "alexandria", "corinth"] });
  P("gallio", "Gallio", -5, 65, "early-church", "foreign-king", "Acts", ["Acts 18:12-17"],
    "Proconsul of Achaia and brother of the philosopher Seneca. Threw out the case against Paul in Corinth. An inscription at Delphi dates his term to AD 51-52 - the firmest anchor for the chronology of Paul.",
    { cert: "firm", tags: ["rome", "corinth", "archaeology"] });
  P("felix", "Antonius Felix", 5, 62, "early-church", "foreign-king", "Acts", ["Acts 23:23 - 24:27"],
    "Freedman who rose to be procurator of Judea. Heard Paul's defense at Caesarea, trembled at talk of judgment, and kept him in custody two years hoping for a bribe.",
    { cert: "approximate", reign: [52, 59], tags: ["rome", "governor", "caesarea"] });
  P("festus", "Porcius Festus", 10, 62, "early-church", "foreign-king", "Acts", ["Acts 25-26"],
    "Felix's successor as procurator. When he proposed a trial in Jerusalem, Paul appealed to Caesar. Died in office.",
    { cert: "approximate", reign: [59, 62], tags: ["rome", "governor", "caesarea"] });
  P("herod-agrippa-ii", "Herod Agrippa II", 27, 93, "early-church", "foreign-king", "Acts", ["Acts 25:13 - 26:32"],
    "Great-grandson of Herod the Great and last of the dynasty. Heard Paul with his sister Bernice: 'In a short time would you persuade me to be a Christian?' Sided with Rome in the Jewish War.",
    { cert: "firm", p: ["herod-agrippa-i"], reign: [50, 93], tags: ["herodian", "rome"] });
  P("phoebe", "Phoebe", 15, 75, "early-church", "other", "Romans", ["Romans 16:1-2"],
    "Deacon of the church at Cenchreae, Corinth's eastern port, and patron of many. Almost certainly the bearer of Paul's letter to Rome.",
    { tags: ["deacon", "corinth", "patron"] });
  P("philemon", "Philemon", 5, 70, "early-church", "other", "Philemon", ["Philemon"],
    "Well-to-do believer of Colossae who hosted a church in his house. Paul's shortest letter asks him to take back his runaway slave Onesimus 'no longer as a slave but as a beloved brother'.",
    { tags: ["colossae", "house-church"] });
  P("onesimus", "Onesimus", 30, 95, "early-church", "other", "Philemon", ["Philemon 10-21", "Colossians 4:9"],
    "Slave who ran from Philemon, met Paul in prison and became a believer - 'my very heart'. Sent home carrying Paul's appeal. Early tradition knows an Onesimus who became bishop of Ephesus.",
    { tags: ["colossae", "slave"] });
  P("caligula", "Caligula (Gaius)", 12, 41, "early-church", "foreign-king", "(background)", ["background to Acts 9-12"],
    "Third Roman emperor. His order to set up his statue in the Jerusalem temple (AD 40) nearly caused a revolt and was dropped only at his assassination. Not named in the New Testament.",
    { cert: "firm", age: 28, reign: [37, 41], tags: ["rome", "emperor", "world-history"] });
  P("vespasian", "Vespasian", 9, 79, "early-church", "foreign-king", "(background)", ["background to Luke 21:20-24"],
    "General sent by Nero to crush the Jewish revolt; subdued Galilee and Judea before being hailed emperor in AD 69. Founder of the Flavian dynasty and builder of the Colosseum.",
    { cert: "firm", age: 69, c: ["titus-emperor", "domitian"], reign: [69, 79], tags: ["rome", "emperor", "jewish-war", "world-history"] });
  P("titus-emperor", "Titus (emperor)", 39, 81, "early-church", "foreign-king", "(background)", ["background to Mark 13:1-2"],
    "Son of Vespasian. Took Jerusalem and burned the temple in AD 70; the Arch of Titus in Rome shows the menorah carried in triumph. Emperor when Vesuvius buried Pompeii.",
    { cert: "firm", age: 41, p: ["vespasian"], reign: [79, 81], tags: ["rome", "emperor", "jewish-war", "world-history"] });
  P("domitian", "Domitian", 51, 96, "early-church", "foreign-king", "(background)", ["background to Revelation 1:9"],
    "Younger son of Vespasian, styled 'lord and god'. Early Christian writers place John's exile to Patmos and the book of Revelation late in his reign.",
    { cert: "firm", age: 44, p: ["vespasian"], reign: [81, 96], tags: ["rome", "emperor", "persecutor", "world-history"] });

  // =============================================================
  // ADDITIONAL EVENTS
  // =============================================================
  // E(id, name, year, endYear, category, testament, references, description, extra)
  function E(id, name, year, endYear, cat, t, refs, desc, x) {
    x = x || {};
    BT.events.push({
      id, name, year, endYear, dateCertainty: x.cert || "approximate",
      category: cat, testament: t, references: refs, description: desc,
      participants: x.who || [], location: x.loc || null, tags: x.tags || []
    });
  }

  E("binding-of-isaac", "Binding of Isaac", -1885, null, "event", "OT", ["Genesis 22"],
    "Abraham is told to offer his son on a mountain in Moriah; a ram caught in a thicket is given in Isaac's place. 'The LORD will provide.'",
    { who: ["abraham", "isaac"], loc: "Mount Moriah", tags: ["covenant", "sacrifice"] });
  E("jacob-to-egypt", "Jacob's family settles in Egypt", -1710, null, "event", "OT", ["Genesis 46-47", "Exodus 12:40"],
    "Seventy members of Jacob's household move to Goshen in the second year of famine. Israel will stay in Egypt some 430 years.",
    { who: ["jacob", "joseph", "judah"], loc: "Goshen, Egypt", tags: ["egypt", "famine"] });
  E("burning-bush", "The burning bush", -1251, null, "event", "OT", ["Exodus 3-4"],
    "At Horeb God reveals the name YHWH - 'I AM WHO I AM' - and sends Moses back to Egypt.",
    { who: ["moses"], loc: "Mount Horeb (Sinai)", tags: ["calling", "divine-name"] });
  E("jericho", "Fall of Jericho", -1210, null, "battle", "OT", ["Joshua 6"],
    "After seven days of marching round the city with the ark, the walls collapse at the trumpet blast. Rahab's household is spared.",
    { who: ["joshua", "rahab", "achan"], loc: "Jericho", tags: ["conquest"] });
  E("deborah-victory", "Deborah and Barak defeat Sisera", -1125, null, "battle", "OT", ["Judges 4-5"],
    "The tribes muster on Mount Tabor; a storm floods the Kishon and bogs down Sisera's chariots. Celebrated in the Song of Deborah.",
    { who: ["deborah", "barak", "sisera", "jael"], loc: "Mount Tabor / River Kishon", tags: ["judges"] });
  E("ark-captured", "Ark captured; Shiloh falls", -1050, null, "battle", "OT", ["1 Samuel 4-6", "Jeremiah 7:12"],
    "The Philistines defeat Israel at Ebenezer and seize the ark. Eli and his sons die the same day. Plagues force the Philistines to send the ark back seven months later.",
    { who: ["eli", "hophni", "phinehas-eli", "samuel"], loc: "Ebenezer / Shiloh", tags: ["ark", "philistines"] });
  E("david-goliath", "David kills Goliath", -1022, null, "battle", "OT", ["1 Samuel 17"],
    "A shepherd boy with a sling brings down the Philistine champion in the Valley of Elah and comes to national attention.",
    { who: ["david", "goliath", "saul"], loc: "Valley of Elah", tags: ["philistines"] });
  E("absalom-revolt", "Absalom's revolt", -976, -975, "event", "OT", ["2 Samuel 15-18"],
    "David's son has himself crowned at Hebron and David flees Jerusalem. The revolt ends in the forest of Ephraim, where Joab kills Absalom as he hangs caught in an oak.",
    { who: ["david", "absalom", "joab", "ahithophel", "zadok"], loc: "Hebron / Jerusalem / Mahanaim", tags: ["house-of-david"] });
  E("shishak-invasion", "Shishak plunders Jerusalem", -926, null, "battle", "OT", ["1 Kings 14:25-26", "2 Chronicles 12"],
    "Pharaoh Shoshenq I sweeps through Judah and Israel in Rehoboam's fifth year and strips the temple of its gold. Recorded on his own relief at Karnak.",
    { who: ["shishak", "rehoboam"], loc: "Jerusalem", cert: "firm", tags: ["egypt", "archaeology"] });
  E("mount-carmel", "Elijah on Mount Carmel", -865, null, "event", "OT", ["1 Kings 18"],
    "After three years of drought, Elijah challenges 450 prophets of Baal. Fire falls on his drenched altar; the people cry 'The LORD, he is God!' and the rain returns.",
    { who: ["elijah", "ahab", "jezebel"], loc: "Mount Carmel", tags: ["baal-worship", "drought"] });
  E("jehu-revolt", "Jehu's revolt", -841, null, "event", "OT", ["2 Kings 9-10"],
    "Anointed at Elisha's word, Jehu kills the kings of Israel and Judah in one day, has Jezebel thrown down, and wipes out the house of Ahab and the worshipers of Baal. The same year he pays tribute to Assyria.",
    { who: ["jehu", "joram-israel", "ahaziah-judah", "jezebel", "elisha"], loc: "Jezreel / Samaria", cert: "firm", tags: ["omrides", "baal-worship"] });
  E("jonah-nineveh", "Jonah preaches at Nineveh", -765, null, "event", "OT", ["Jonah 1-4", "2 Kings 14:25"],
    "The runaway prophet finally delivers his message and the great city repents, to his dismay. Set in the reign of Jeroboam II, during a period of Assyrian weakness.",
    { who: ["jonah", "jeroboam-ii"], loc: "Nineveh", tags: ["assyria", "repentance"] });
  E("uzziah-earthquake", "Earthquake in the days of Uzziah", -760, null, "event", "OT", ["Amos 1:1", "Zechariah 14:5"],
    "A great earthquake, remembered for centuries, dates the preaching of Amos. Excavations at Hazor, Gezer and elsewhere show mid-8th-century quake damage.",
    { who: ["uzziah", "amos"], loc: "Israel and Judah", tags: ["archaeology"] });
  E("first-deportation", "First deportation to Babylon", -605, null, "judgment", "OT", ["Daniel 1:1-7", "2 Kings 24:1"],
    "After Carchemish, Nebuchadnezzar makes Judah a vassal and takes hostages from the nobility - among them Daniel and his three friends.",
    { who: ["nebuchadnezzar", "jehoiakim", "daniel", "shadrach", "meshach", "abednego"], loc: "Jerusalem / Babylon", tags: ["exile", "babylon"] });
  E("deportation-597", "Jehoiachin and 10,000 exiled", -597, null, "judgment", "OT", ["2 Kings 24:10-17", "Ezekiel 1:1-3"],
    "Jerusalem surrenders on 16 March 597 BC (dated by the Babylonian Chronicle). The young king, the court, the craftsmen and the priest Ezekiel are deported.",
    { who: ["jehoiachin", "nebuchadnezzar", "ezekiel", "zedekiah"], loc: "Jerusalem / Babylon", cert: "firm", tags: ["exile", "babylon"] });
  E("lions-den", "Daniel in the lions' den", -538, null, "event", "OT", ["Daniel 6"],
    "Now an old man and a chief minister under the new Persian regime, Daniel keeps praying toward Jerusalem in defiance of a royal edict and is preserved overnight among the lions.",
    { who: ["daniel"], loc: "Babylon", tags: ["persia", "faithfulness"] });
  E("purim", "Esther saves her people; first Purim", -473, null, "deliverance", "OT", ["Esther 8-9"],
    "On the day Haman's lot had chosen, the Jews of the Persian empire defend themselves. The feast of Purim has marked the reversal ever since.",
    { who: ["esther", "mordecai", "haman", "xerxes"], loc: "Susa", tags: ["persia", "purim"] });
  E("temple-rededication", "Temple rededicated (Hanukkah)", -164, null, "construction", "OT", ["1 Maccabees 4:36-59", "John 10:22"],
    "Three years to the day after Antiochus IV defiled it, Judas Maccabeus cleanses the temple and relights the lampstand. Jesus later walks in the temple at this Feast of Dedication.",
    { who: ["judas-maccabee", "antiochus-iv"], loc: "Jerusalem", cert: "firm", tags: ["hanukkah", "hasmonean"] });
  E("herods-temple", "Herod begins rebuilding the Temple", -20, 64, "construction", "NT", ["John 2:20", "Mark 13:1-2"],
    "Herod the Great doubles the temple platform and rebuilds the sanctuary in white stone and gold. 'Forty-six years' into the work by Jesus' ministry; finished only a few years before Rome destroyed it.",
    { who: ["herod-the-great"], loc: "Jerusalem", cert: "firm", tags: ["temple", "herodian"] });
  E("jesus-at-twelve", "Jesus in the Temple at twelve", 8, null, "event", "NT", ["Luke 2:41-52"],
    "After Passover the boy Jesus stays behind, listening to the teachers and asking questions. 'Did you not know that I must be in my Father's house?'",
    { who: ["jesus", "mary", "joseph-husband-of-mary"], loc: "Jerusalem", tags: ["childhood"] });
  E("john-beheaded", "John the Baptist beheaded", 29, null, "event", "NT", ["Mark 6:14-29", "Matthew 14:1-12"],
    "Imprisoned at Machaerus for denouncing Herod Antipas's marriage, John is executed at a birthday banquet.",
    { who: ["john-baptist", "herod-antipas", "herodias", "salome-herodias"], loc: "Machaerus", tags: ["martyr"] });
  E("resurrection", "Resurrection", 30, null, "event", "NT", ["Matthew 28", "Mark 16", "Luke 24", "John 20-21", "1 Corinthians 15:3-8"],
    "On the first day of the week the tomb is found empty. Jesus appears to Mary Magdalene, to Peter, to the Twelve, and to more than five hundred at once.",
    { who: ["jesus", "mary-magdalene", "peter", "john-apostle", "thomas", "cleopas"], loc: "Jerusalem / Galilee", tags: ["resurrection"] });
  E("james-martyred", "James beheaded; Peter freed from prison", 44, null, "event", "NT", ["Acts 12"],
    "Herod Agrippa I executes James son of Zebedee and arrests Peter, who is led out of prison by an angel. Agrippa dies suddenly at Caesarea the same year.",
    { who: ["james-zebedee", "peter", "herod-agrippa-i"], loc: "Jerusalem", cert: "firm", tags: ["martyr", "persecution"] });
  E("gospel-to-europe", "The gospel reaches Europe", 50, null, "event", "NT", ["Acts 16:6-40"],
    "Answering a vision of a Macedonian, Paul crosses the Aegean. Lydia is baptized at Philippi, and an earthquake opens the jail.",
    { who: ["paul", "silas", "timothy", "luke", "lydia"], loc: "Philippi", tags: ["mission"] });
  E("jewish-war", "First Jewish-Roman War", 66, 73, "event", "NT", ["Luke 21:20-24", "Matthew 24:1-2"],
    "Revolt against Rome breaks out in Judea. Vespasian reduces Galilee; Titus takes Jerusalem in AD 70; the last rebels die at Masada in 73.",
    { who: ["vespasian", "titus-emperor", "herod-agrippa-ii"], loc: "Judea", cert: "firm", tags: ["rome", "jewish-war"] });
  E("peter-paul-martyred", "Peter and Paul martyred in Rome", 65, 67, "event", "NT", ["2 Timothy 4:6-8", "John 21:18-19", "1 Clement 5"],
    "By early and consistent tradition both apostles die in Rome under Nero - Peter crucified, Paul, as a Roman citizen, beheaded.",
    { who: ["peter", "paul", "nero"], loc: "Rome", tags: ["martyr", "persecution"] });

  // World history
  E("giza-pyramids", "Great Pyramids of Giza built", -2580, -2500, "world-event", "OT", [],
    "Khufu, Khafre and Menkaure raise their pyramids. They were already over five hundred years old in the age of Abraham.",
    { loc: "Giza, Egypt", cert: "firm", tags: ["world-history", "egypt"] });
  E("code-of-hammurabi", "Code of Hammurabi", -1754, null, "world-event", "OT", [],
    "The Babylonian king publishes 282 case laws on a basalt stele. Its form and many of its cases invite comparison with the laws of Exodus 21-23.",
    { who: ["hammurabi"], loc: "Babylon", cert: "firm", tags: ["world-history", "law"] });
  E("merneptah-stele", "Merneptah Stele names 'Israel'", -1208, null, "world-event", "OT", [],
    "A victory inscription of Pharaoh Merneptah boasts 'Israel is laid waste, his seed is not' - the earliest mention of Israel outside the Bible, and a fixed point for dating the settlement in Canaan.",
    { who: ["merneptah"], loc: "Thebes, Egypt", cert: "firm", tags: ["world-history", "archaeology"] });
  E("first-olympics", "First Olympic Games", -776, null, "world-event", "OT", [],
    "The traditional date of the first games at Olympia, and the starting point of the Greek calendar of Olympiads.",
    { loc: "Olympia, Greece", tags: ["world-history", "greece"] });
  E("marathon", "Battle of Marathon", -490, null, "world-event", "OT", [],
    "Athens turns back the invasion force of Darius I - the same Darius under whom the Second Temple had just been completed.",
    { who: ["darius-i"], loc: "Marathon, Greece", cert: "firm", tags: ["world-history", "greece", "persia"] });
  E("socrates", "Death of Socrates", -399, null, "world-event", "OT", [],
    "The Athenian philosopher drinks hemlock, a generation after Malachi and Nehemiah. Plato and Aristotle follow.",
    { loc: "Athens", cert: "firm", tags: ["world-history", "greece", "philosophy"] });
  E("punic-wars", "Punic Wars: Rome defeats Carthage", -264, -146, "world-event", "OT", [],
    "Three wars leave Rome master of the western Mediterranean and free to turn east toward Greece, Syria and eventually Judea.",
    { loc: "Western Mediterranean", cert: "firm", tags: ["world-history", "rome"] });
  E("qin-china", "Qin unifies China", -221, null, "world-event", "OT", [],
    "Qin Shi Huang becomes the first emperor of a unified China and links the northern frontier walls - while the Ptolemies rule Judea.",
    { loc: "China", cert: "firm", tags: ["world-history", "china"] });
})(typeof BibleTimeline !== "undefined" ? BibleTimeline : require("./data.js"));
