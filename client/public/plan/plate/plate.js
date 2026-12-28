"use strict";
(() => {
  const $ = document.getElementById("app"), KAM = "27658829664";
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  const bt = (c, x, f) => { const b = el("button", c, x); b.type = "button"; b.onclick = f; return b; };
  const logo = () => { const a = el("span", "lg", "Kam"); a.append(el("i", "", "Life")); return a; };
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const mem = { get() { try { return JSON.parse(localStorage.getItem("kl-plate") || "null"); } catch (e) { return null; } }, set(v) { try { localStorage.setItem("kl-plate", JSON.stringify(v)); } catch (e) {} } };

  const F = {};
  `chicken|Chicken breast fillets|Chicken breast|chicken|p|165|31||1.35|kg|95||meat|2||q|1
thigh|Chicken thighs or drumsticks|Chicken pieces|thigh|p|215|25||1.75|kg|42||frz|1|||1
roast|Whole chicken|Roast chicken|rotis|p|200|27||1.8|kg|49||meat|1|||1
rotis|Cooked rotisserie chicken|Rotisserie chicken|rotis|p|190|27||1.6|kg|||meat|2||q|1
wings|Chicken wings|Chicken wings|wings|p|254|27||1.9|kg|100||meat|2|||1
cmince|Chicken mince|Chicken mince|mince|p|175|23||1.3|kg|86||meat|2||q|1
turkey|Turkey mince|Turkey mince|mince|p|170|27||1.3|kg|||meat|3||q|1
livers|Chicken livers|Chicken livers|livers|p|165|25||1.4|kg|37||frz|1|||1
gizzards|Chicken gizzards|Chicken gizzards|gizzards|p|150|27||1.6|kg|||frz|1|||1
mince|Lean beef mince|Beef mince|mince|p|215|26||1.35|kg|125||meat|2||q|1
stew|Stewing beef|Beef stew|stew|p|215|30||1.5|kg|130||meat|2|||1
shin|Beef shin|Beef shin|stew|p|200|31||1.8|kg|||meat|2|||1
steak|Rump steak|Rump steak|steak|p|200|29||1.35|kg|215|250|meat|3||q|1
sirloin|Sirloin steak|Sirloin|steak|p|230|28||1.35|kg|240|270|meat|3||q|1
fillet|Beef fillet|Beef fillet|steak|p|200|29||1.3|kg||490|meat|3||q|1
wors|Boerewors|Boerewors|wors|p|300|18||1.3|kg|120||meat|2|||1
mogodu|Tripe, cleaned|Mogodu|mogodu|p|95|13||1.8|kg|||meat|1|||1
oxtail|Oxtail|Oxtail|stew|p|260|28||2.2|kg|||meat|3|||1
lamb|Lamb chops|Lamb chops|lamb|p|280|26||1.7|kg|300|330|meat|3||q|1
ostrich|Ostrich steak or mince|Ostrich|steak|p|155|29||1.35|kg|150||meat|3||q|1
venison|Venison steak|Venison|steak|p|158|30||1.35|kg|260|260|meat|3||q|1
pork|Pork chops or steaks|Pork chop|pork|p|230|27||1.5|kg|80||meat|2||q|1
porkfil|Pork fillet|Pork fillet|pork|p|145|26||1.3|kg|109||meat|3||q|1
bacon|Back bacon|Bacon|bacon|p|215|25||1.6|kg|||fri|3||bqo|1
ham|Lean ham or gammon|Ham|ham|p|120|19||1|kg|||fri|3||bqo|1
russian|Russians or viennas|Russian|russian|p|290|12||1|kg|||fri|1||bqo|1
hake|Hake fillets, no crumbs|Hake|hake|p|92|20||1.25|kg|85|270|frz|2|fish|q|2
basa|Basa fillets|Basa|hake|p|110|18||1.25|kg||290|fish|2|fish|q|2
snoek|Snoek|Snoek|hake|p|160|25||1.4|kg|||fish|2|fish||2
kingklip|Kingklip|Kingklip|hake|p|100|21||1.25|kg|||fish|3|fish|q|2
salmon|Salmon portions|Salmon|salmon|p|205|22||1.2|kg|900|900|fish|3|fish|bq|2
trout|Trout|Trout|salmon|p|180|22||1.2|kg||860|fish|3|fish|bq|2
prawns|Prawns, peeled|Prawns|prawns|p|100|22||1.2|kg|510|510|fish|3|shell|q|2
tuna|Tuna in water, 170g tin|Tuna|tuna|p|116|26||1|tin:120|23||shelf|2|fish|bq|2
pilchards|Pilchards in tomato, 400g tin|Pilchards|pilchards|p|125|17||1|tin:400|28.45||shelf|1|fish|bq|2
sardines|Sardines, tin|Sardines|pilchards|p|200|24||1|tin:90|||shelf|1|fish|bq|2
eggs|Eggs|Eggs|eggs|p|72|6.3|egg|1|each|2.31||fri|1|egg|bqS|3
beans|Sugar beans, dry|Beans|beans|p|130|8.8||.42|kg|38.62||shelf|1||b|3
bakedbeans|Baked beans, 400g tin|Baked beans|bakedbeans|p|94|5||1|tin:400|||shelf|1||bqo|3
lentils|Lentils, dry|Lentils|lentils|p|116|9||.4|kg|40||shelf|1|||3
chickpeas|Chickpeas|Chickpeas|chickpeas|p|164|8.9||.45|kg|||shelf|2|||3
soya|Soya mince, dry|Soya mince|soya|p|110|14||.35|kg|||shelf|1|soy|q|3
tofu|Tofu, firm|Tofu|tofu|p|145|16||1|kg|||fri|3|soy|q|3
milk|Low fat milk|Milk|milk|x|50|3.4|250:a cup|1|L|16.5||fri|1|milk|MS|4
amasi|Amasi|Amasi|amasi|x|62|3.2|250:a cup|1|L|15.96||fri|1|milk|MS|4
yoghurt|Plain yoghurt, 1kg|Yoghurt|yoghurt|x|65|5|200:a small bowl|1|kg|45||fri|2|milk|MS|4
hpyog|High-protein yoghurt|High-protein yoghurt|yoghurt|x|65|10|200:a tub|1|kg|||fri|3|milk|MS|4
cottage|Smooth cottage cheese, 250g|Cottage cheese|cottage|x|90|12|125:half a tub|1|pack:250|40||fri|2|milk|S|4
cheese|Cheddar or gouda|Cheese|cheese|x|400|25|30:two slices|1|kg|180||fri|2|milk|S|4
plantmilk|Soya or almond milk|Soya or almond milk|milk|x|35|2|250:a cup|1|L|||shelf|3|soy,nuts|M|4
whey|Whey protein powder|Protein shake|shake|x|400|80|30:one scoop in water|1|kg|600||shelf|3|milk|S|4
pap|Maize meal|Pap|pap|c|130|2.9||.28|kg|9.64||shelf|1||b|5
phuthu|Maize meal for phuthu|Phuthu|phuthu|c|165|3.6||.38|kg|9.64||shelf|1|||5
rice|White rice|Rice|rice|c|130|2.7||.36|kg|13.08||shelf|1|||5
brownrice|Brown rice|Brown rice|brownrice|c|123|2.7||.4|kg|30||shelf|2|||5
basmati|Basmati rice|Basmati rice|rice|c|125|3||.36|kg|80|80|shelf|3|||5
samp|Samp|Samp|samp|c|112|2.6||.4|kg|||shelf|1|||5
potato|Potatoes|Potatoes|potato|c|87|1.9||1.1|kg|10.45||veg|1||q|5
sweetpotato|Sweet potatoes|Sweet potato|sweetpotato|c|90|1.9||1.15|kg|24||veg|2||q|5
airchips|Potatoes for air-fryer chips|Air-fryer chips|chips|c|150|2.8||1.6|kg|10.45||veg|1||q|5
mielie|Mielies|Mielies|mielie|c|96|3.4||1.8|kg|||veg|1||q|5
pasta|Pasta|Pasta|pasta|c|155|5.6||.43|kg|||shelf|1|gluten|q|5
wwpasta|Whole wheat pasta|Whole wheat pasta|pasta|c|145|5.8||.43|kg|50||shelf|2|gluten|q|5
couscous|Couscous|Couscous|couscous|c|112|3.8||.4|kg|||shelf|2|gluten|q|5
quinoa|Quinoa|Quinoa|couscous|c|120|4.4||.36|kg|||shelf|3||q|5
dumpling|Flour for dumplings|Dumplings|dumpling|c|230|7||.62|kg|||shelf|1|gluten||5
roti|Wraps or rotis|Wrap or roti|roti|c|150|4.5|wrap|1|pk:6|||bread|2|gluten|bq|5
bread|Brown bread|Brown bread|bread|c|98|3.8|slice|1|pk:18|16.21||bread|1|gluten|bqP|6
seeded|Seeded low GI bread|Seeded bread|seeded|c|95|4.6|slice|1|pk:18|39|39|bread|2|gluten|bqP|6
rye|Rye bread|Rye bread|rye|c|85|3|slice|1|pk:14|55|55|bread|3|gluten|bqP|6
sourdough|Sourdough|Sourdough|sourdough|c|100|3.9|slice|1|pk:14|30|30|bread|3|gluten|bqP|6
oats|Rolled oats|Oats|oats|c|375|13|dry|1|kg|32||shelf|1|gluten|B|6
weetbix|Weet-Bix|Weet-Bix|weetbix|c|67|2.3|biscuit|1|pk:24|43||shelf|2|gluten|B|6
mabele|Mabele porridge|Mabele|mabele|c|350|10|dry|1|kg|||shelf|1||B|6
muesli|Muesli, no sugar added|Muesli|muesli|c|370|10|dry|1|kg|||shelf|3|gluten,nuts|B|6
pronutro|ProNutro|ProNutro|oats|c|390|16|dry|1|kg|90||shelf|2|gluten,soy|B|6
spinach|Spinach|Spinach|spinach|v|25|2.9||1.15|bunch:300|12.92||veg|1||b|7
morogo|Morogo|Morogo|morogo|v|25|2.5||1.15|bunch:300|||veg|1|||7
kale|Kale|Kale|kale|v|35|2.9||1.15|bunch:200|||veg|3|||7
cabbage|Cabbage|Cabbage|cabbage|v|25|1.3||1.15|head:1200|19.72||veg|1|||7
broccoli|Broccoli|Broccoli|broccoli|v|35|2.4||1.1|kg|73|73|veg|2|||7
cauliflower|Cauliflower|Cauliflower|cauliflower|v|25|1.9||1.2|kg|70|70|veg|2|||7
carrots|Carrots|Carrots|carrots|v|38|.8||1.1|kg|20|20|veg|1|||7
beetroot|Beetroot|Beetroot|beetroot|v|44|1.7||1.2|kg|11.5||veg|1|||7
greenbeans|Green beans|Green beans|greenbeans|v|35|1.9||1.1|kg|74|85|veg|2|||7
peas|Frozen peas|Peas|peas|v|78|5.2||1|kg|||frz|1|||7
mixedveg|Frozen mixed veg|Mixed veg|mixedveg|v|60|2.8||1|kg|31||frz|1|||7
stirfry|Frozen stir-fry veg|Stir-fry veg|stirfry|v|35|1.8||1|kg|58||frz|2|||7
salad|Salad leaves, tomato, cucumber|Green salad|salad|v|18|1.1||1|kg|||veg|2|||7
tomato|Tomatoes and onions|Tomato|tomato|v|30|1.1||1.1|kg|24.5||veg|1||b|7
chakalaka|Onions, peppers, carrots|Chakalaka|chakalaka|v|60|1.8||1.1|kg|||veg|1|||7
mushrooms|Mushrooms|Mushrooms|mushrooms|v|28|3.1||1.3|kg|150|160|veg|3||b|7
peppers|Peppers|Peppers|peppers|v|30|1||1.1|kg|100||veg|2||b|7
cucumber|Cucumber|Cucumber|cucumber|v|15|.7||1|head:350|11||veg|1|||7
marrow|Baby marrow|Baby marrow|marrow|v|18|1.2||1.1|kg|75|86|veg|2|||7
asparagus|Asparagus|Asparagus|asparagus|v|22|2.4||1.15|kg|390||veg|3|||7
butternut|Butternut|Butternut|butternut|v|45|1||1.25|kg|14.22||veg|1|||7
pumpkin|Pumpkin|Pumpkin|pumpkin|v|26|1||1.3|kg|||veg|1|||7
gem|Gem squash|Gem squash|gem|v|25|1||1.5|kg|||veg|1|||7
banana|Bananas|Banana|banana|x|105|1.3|1:one|1|each:170|19.94||fruit|1||FG|8
apple|Apples|Apple|apple|x|85|.4|1:one|1|each:160|32||fruit|1||F|8
orange|Oranges or naartjies|Orange|orange|x|65|1.2|1:one|1|each:180|24||fruit|1||F|8
pear|Pears|Pear|pear|x|95|.6|1:one|1|each:170|||fruit|2||F|8
mango|Mangoes|Mango|mango|x|120|1.6|1:one small|1|each:300|63|63|fruit|2||FG|8
pineapple|Pineapple|Pineapple|pineapple|x|50|.5|150:a small bowl|1.8|kg|||fruit|1||FG|8
pawpaw|Pawpaw|Pawpaw|pawpaw|x|43|.5|180:a small bowl|1.5|kg|||fruit|1||F|8
watermelon|Watermelon|Watermelon|watermelon|x|30|.6|250:a bowl|1.6|kg|14||fruit|1||F|8
grapes|Grapes|Grapes|grapes|x|69|.7|120:a handful|1|kg|||fruit|2||FG|8
strawberries|Strawberries|Strawberries|strawberries|x|32|.7|150:a small bowl|1|kg|200|225|fruit|3||F|8
blueberries|Blueberries|Blueberries|blueberries|x|57|.7|100:a handful|1|kg|235|355|fruit|3||F|8
avocado|Avocados|Avocado|avocado|x|160|2|60:about a third|1.5|each:240|13||fruit|2||S|9
peanutbutter|Peanut butter, no sugar added|Peanut butter|peanutbutter|x|595|24|20:one big spoon|1|kg|101.15||shelf|1|peanut|S|9
peanuts|Peanuts|Peanuts|peanuts|x|585|25|30:a small handful|1|kg|||shelf|1|peanut|S|9
almonds|Almonds or mixed nuts|Almonds|almonds|x|600|20|30:a small handful|1|kg|275||shelf|3|nuts,peanut|S|9
biltong|Lean biltong|Biltong|biltong|x|250|50|40:a handful|1|kg|450||meat|3||S|9
hummus|Hummus|Hummus|hummus|x|240|7|50:two spoons|1|kg|||fri|3||S|9
ricecakes|Rice cakes|Rice cakes|ricecakes|x|35|.7|2:two|1|pk:14|||shelf|2||G|9
popcorn|Popcorn kernels|Popcorn|popcorn|x|385|12|25:a big bowl|1|kg|||shelf|1||S|9
darkchoc|Dark chocolate, 70%|Dark chocolate|darkchoc|x|580|8|20:two blocks|1|kg|||shelf|3|milk|S|9
proteinbar|Protein bars|Protein bar|proteinbar|x|210|20|1:one|1|each|||shelf|3|milk,nuts,soy|S|9`.split("\n").forEach(l => { const [id, n, sh, pic, g, k, pp, u, raw, buy, price, pw, ai, tier, al, fl, grp] = l.split("|"), [by, w] = buy.split(":"); F[id] = { n, s: sh, pic, g, k: +k, p: +pp, raw: +raw, buy: by, w: +w || 0, price: +price || 0, pw: +pw || 0, ai, tier: +tier, al: al ? al.split(",") : [], fl, grp: +grp }; if (g === "x") { const [q, lab] = u.split(":"); F[id].q = +q; F[id].lab = lab; if (by === "each" || by === "pk") F[id].each = "piece"; } else if (u === "dry") F[id].dry = 1; else if (u) F[id].each = u; });
  Object.entries({ rotis: 80, turkey: 140, gizzards: 45, shin: 120, mogodu: 60, oxtail: 220, ham: 130, bacon: 160, russian: 70, snoek: 120, kingklip: 300, sardines: 22, bakedbeans: 17, chickpeas: 45, soya: 110, tofu: 180, hpyog: 70, plantmilk: 32, samp: 18, mielie: 20, pasta: 28, couscous: 60, quinoa: 150, dumpling: 17, roti: 38, mabele: 25, muesli: 110, morogo: 12, kale: 25, peas: 45, salad: 70, chakalaka: 30, pumpkin: 18, gem: 22, pear: 30, pineapple: 20, pawpaw: 28, grapes: 60, peanuts: 70, hummus: 130, ricecakes: 28, popcorn: 35, darkchoc: 350, proteinbar: 35 }).forEach(([k, v]) => { if (!F[k].price) { F[k].price = v; F[k].est = true; } });
  F.avocado.each = "";
  const has = (k, c) => F[k].fl.includes(c);
  const TIP = {"thigh": "Read the back of the bag. “Brine 15%” means part of what you pay for is salt water.", "chicken": "Family packs cost less a kilo. Split it into bags of two and freeze.", "eggs": "Compare the price per egg, not per box. Medium or large, it doesn’t matter.", "mince": "“Lean” or “extra lean” on the label. Ordinary mince is cheaper, but half of it stays in the pan as fat.", "livers": "One of the cheapest proteins in the shop. Look for the 250g tubs.", "pilchards": "Tomato or chilli, not in oil. House brands are the same fish.", "tuna": "In water, not oil. Check the drained weight, not the tin weight.", "hake": "Plain fillets. Crumbed and battered ones have half the fish and double the calories.", "beans": "Dry ones are the cheapest. Tinned: rinse them, it takes salt off.", "pap": "The 5kg bag is cheaper a kilo than the 1kg.", "rice": "Any rice works. Brown isn’t magic, it only keeps you full a bit longer.", "samp": "Buy samp and beans together, cook one pot.", "potato": "Keep the skin on.", "sweetpotato": "Smaller ones cook faster.", "bread": "“Brown bread”, first ingredient whole wheat if you can. Freeze half.", "oats": "Plain rolled oats. The flavoured sachets have sugar and a small portion.", "spinach": "Too much? Boil, squeeze and freeze it flat.", "cabbage": "One head feeds you the whole week.", "chakalaka": "Tinned is fine. Go for the one with the least oil.", "morogo": "Fresh or dried, both count.", "butternut": "Whole is cheaper than cut. The cut one saves you 15 minutes.", "tomato": "Soft ones are cheaper and perfect for relish.", "amasi": "Plain. The flavoured ones have added sugar.", "banana": "Buy some green, some yellow, so they don’t all go ripe the same day.", "peanutbutter": "Ingredients: peanuts, maybe salt. Nothing else.", "avocado": "Press near the stem. Soft there means ready today."};
  Object.assign(TIP, { steak: "Look for a cherry red colour and a thin line of fat. Ask for 200g pieces.", sirloin: "Trim the fat strip after cooking, not before.", lamb: "Loin chops have the most meat for the bone.", salmon: "Frozen portions cost less than the fresh counter and are just as good.", prawns: "Peeled and deveined saves you the work. Check the weight without the ice.", yoghurt: "Plain. Fruit yoghurt can have three spoons of sugar in a small tub.", hpyog: "Look for 15g protein or more in a tub.", whey: "20g protein or more in a scoop, and short ingredients.", biltong: "Lean, sliced. Go easy if your blood pressure is high, it’s salty.", wors: "Beef wors with the least fat on the label.", russian: "Now and then. They’re mostly fat and salt.", cottage: "Low fat, plain.", cheese: "Slice it yourself. Grated goes too fast.", blueberries: "Frozen ones cost less.", mixedveg: "Frozen is as good as fresh, and it never goes off.", bread: "“Brown bread” or whole wheat first on the label. Freeze half.", muesli: "Under 10g sugar per 100g.", almonds: "Weigh a handful once. 30g is smaller than you think." });
  const TA = [
    ["Nando’s", [], [["Quarter chicken, spicy rice", 520, 42], ["Quarter chicken, Nando’s salad", 370, 41], ["Quarter chicken, small chips", 600, 41], ["Livers and a roll", 415, 34, 88]], "Garlic roll with cheese is 711 on its own. PERinaise and creamy dip are over 230 each.", "Take the skin off and you drop about 80. The peri-peri sauce is fine."],
    ["KFC", ["gluten", "milk", "egg"], [["Streetwise Two, small chips", 540, 28, 50], ["Two pieces, mini loaf", 520, 28], ["Zinger burger, no chips", 460, 22, 61]], "Boxes and buckets “for one”. Chips and the drink do the damage, not the chicken.", "Peel half the skin off. Eat the chicken first, then see if you still want the chips."],
    ["McDonald’s", ["gluten", "milk", "egg"], [["Two cheeseburgers, no chips", 620, 32, 50], ["6 nuggets, small chips", 570, 21], ["Big Mac, no chips", 545, 27, 60], ["McChicken, no chips", 435, 18, 60]], "The large meal. Chips and a cooldrink nearly double it. A McFlurry is a second supper.", "Order the burger on its own and drink a Zero."],
    ["Chicken Licken", ["gluten", "milk", "egg"], [["Two pieces, no toast", 420, 34, 52], ["6 Hotwings", 420, 28, 44]], "Soul Fries on top of wings. Pick one.", "Wings feel small but the skin adds up. Six is the number."],
    ["Steers or a burger place", ["gluten", "milk", "egg"], [["Single burger, side salad", 550, 28], ["Grilled chicken burger, no chips", 480, 32]], "Double patties, cheese, onion rings and the thick shake.", "Sauce on the side. Dip, don’t pour."],
    ["Pizza", ["gluten", "milk"], [["3 slices of a medium, chicken and mushroom", 650, 32], ["2 slices and a salad", 460, 22]], "Triple-decker, stuffed crust, and extra cheese.", "Take your slices out, close the box, put it in the fridge. Then sit down."],
    ["Kota", ["gluten", "milk", "egg"], [["Half a kota with egg and russian", 700, 24], ["Quarter loaf, egg, atchar, no chips", 620, 22]], "A full one is around 1 400. That’s most of your day in one hand.", "Share it, or keep half for tomorrow. Ask for egg instead of polony."],
    ["Bunny chow", ["gluten"], [["Quarter bean bunny", 650, 24], ["Quarter chicken bunny", 720, 36]], "The half loaf. And a second roti on the side.", "Eat the curry and the lid. Leave the bottom of the bread."],
    ["Shisanyama", [], [["Chicken or steak, one fist of pap, chakalaka", 600, 45], ["One piece of wors, pap, salad", 620, 26]], "Fatty chops, two pieces of wors, and the creamy salads.", "Meat first, then the chakalaka, pap last. Drink water between beers."],
    ["Mogodu or sit-down plate", [], [["Mogodu, one fist of pap, morogo", 560, 34], ["Beef stew, samp, cabbage", 620, 36]], "Two starches on one plate. Rice OR pap.", "Ask for half the starch and double the cabbage. They’ll do it."],
    ["Seven colours", ["milk", "egg"], [["Chicken, one starch, all the plain veg", 650, 38]], "Potato salad, beetroot in sugar, coleslaw and creamed spinach all on one plate.", "Pick ONE creamy thing. The rest of the plate is yours."],
    ["Amagwinya", ["gluten"], [["Two with mince", 700, 24], ["One with mince, one boiled egg", 420, 20]], "Four with polony and atchar. Each one is about 270 before the filling.", "Fill them with something that has protein, or you’re hungry by 11."],
    ["Fish and chips", ["fish", "gluten"], [["Big piece of hake, half the chips", 700, 35], ["Grilled fish, salad", 400, 38]], "The russian on the side and the extra packet of chips.", "Vinegar, lemon, salt. Not mayo."],
    ["Chinese", ["gluten", "egg"], [["Beef or chicken stir-fry, one fist of rice", 600, 34], ["Chicken and veg noodles, half the box", 520, 28]], "Anything “sweet and sour” or in batter.", "It’s a box for two. Close it at half."],
    ["Curry and roti", ["gluten"], [["Chicken curry, one roti", 650, 36], ["Bean curry, one fist of rice", 480, 18]], "Two rotis AND rice. Samoosas while you wait.", "One roti or one rice. Lots of sambals."],
    ["Garage shop", ["gluten", "milk"], [["Biltong, 50g, and a banana", 250, 28], ["Chicken mayo sandwich", 450, 22], ["Drinking yoghurt and a naartjie", 260, 10]], "Pies. A steak pie is around 500, with very little steak in it.", "Biltong first. Then check if you still want the pie."],
    ["Cake and sweets", ["gluten", "milk", "egg"], [["One slice, sitting down", 380, 4], ["A small chocolate bar", 230, 3]], "Eating it out of the box, standing up.", "Have it after a real meal, not instead of one. Then it stays one slice."],
    ["Drinks", [], [["Water, Zero, black coffee, rooibos", 0, 0], ["Dry wine, one glass", 120, 0], ["Light beer, 330ml", 95, 1], ["Cider, 330ml", 190, 0], ["Coke, 500ml", 210, 0]], "Juice counts too. A 500ml juice has about the same sugar as a Coke.", "One alcohol, one water. And eat before you go, not after."]
  ];
  const TKP = { "Nando’s": "tk_peri", "KFC": "tk_fried", "McDonald’s": "tk_burger", "Chicken Licken": "tk_wings", "Steers or a burger place": "tk_burger", "Pizza": "tk_pizza", "Kota": "tk_kota", "Bunny chow": "tk_bunny", "Shisanyama": "tk_braai", "Mogodu or sit-down plate": "mogodu", "Seven colours": "rotis", "Amagwinya": "tk_vetkoek", "Fish and chips": "tk_fish", "Chinese": "tk_noodles", "Curry and roti": "tk_curry", "Garage shop": "tk_pie", "Cake and sweets": "tk_cake", "Drinks": "tk_cola" };
  const TAN = n => TA.find(x => x[0] === n);
  const SHOPS = {
    "Shoprite or Boxer": "chicken, eggs, tins, beans and maize meal cost the least here.",
    "Checkers": "good meat and dairy, and check Xtra Savings before you pay.",
    "Pick n Pay": "everything on the list is here. Swipe Smart Shopper.",
    "Spar": "good if it’s close. Bulk meat and tins usually cost less in a bigger shop.",
    "Woolworths": "matured steak, salmon, prawns, berries, and veg that’s already washed.",
    "Food Lover’s": "fruit and veg by the kilo, and a proper butchery."
  };
  const ALLERGY = [["egg", "Eggs"], ["milk", "Milk"], ["fish", "Fish"], ["shell", "Prawns and shellfish"], ["peanut", "Peanuts"], ["nuts", "Other nuts"], ["soy", "Soya"], ["gluten", "Wheat or gluten"]];
  const HEALTH = [["preg", "Pregnant or breastfeeding"], ["sugar", "Diabetes"], ["heart", "High blood pressure or heart"], ["meds", "I take medicine every day"], ["kidney", "Kidney problems"], ["food", "I’ve struggled with eating"]];
  const near = (v, s) => Math.round(v / s) * s, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), nf = n => Math.round(n).toLocaleString("en-US").replace(/,/g, " ");

  function targets(a) {
    const bmi = a.kg / (a.cm / 100) ** 2, bmr = 10 * a.kg + 6.25 * a.cm - 5 * a.age + (a.sex === "m" ? 5 : -161), hold = bmr * ({ sit: 1.4, mix: 1.52, feet: 1.65 }[a.move] || 1.45);
    const safe = a.health.some(h => h === "preg" || h === "sugar") || bmi < 20, cut = safe ? 1 : a.goal === "build" ? 1.06 : a.goal === "both" ? .85 : .8;
    const kcal = near(Math.max(a.sex === "m" ? 1600 : 1400, Math.max(hold * cut, bmr)), 10);
    const ref = Math.min(a.kg, 25 * (a.cm / 100) ** 2 + .25 * Math.max(0, a.kg - 25 * (a.cm / 100) ** 2));
    return { kcal, protein: near(ref * (a.goal === "lose" ? 1.6 : 1.8) * (a.lvl > 2 && !safe ? .8 : 1), 5), safe };
  }
  const can = (a, k) => a.eat.includes(k) && !(k === "livers" && a.health.includes("preg")) && !F[k].al.some(x => a.al.includes(x));
  const usable = (a, g) => Object.keys(F).filter(k => F[k].g === g && can(a, k));
  const purse = a => { if (a.tight || a.lvl || a.money === 0) return 0; const m = [1500, 3000, 6000, 10000, 15000][a.money == null ? 1 : a.money] / (a.people || 1); return m < 1400 ? 0 : m < 3500 ? 1 : 2; };
  const per = k => { const f = F[k], unit = f.each ? f.price / (f.w > 1 ? f.w : 1) : f.w ? f.price / f.w * f.raw : f.price / 1000 * f.raw; return f.g === "p" ? unit * (f.each ? 20 / f.p : 2000 / f.p) : f.g === "c" ? unit * (f.each ? 200 / f.k : 20000 / f.k) : f.g === "v" ? unit * 130 : f.buy === "each" ? f.price * (f.w ? f.w / 1000 : 1) : unit * f.q; };
  const cheap = (l, n) => l.slice().sort((x, y) => per(x) - per(y)).slice(0, n);
  const byPurse = (a, l) => { const w = purse(a), v = k => w === 0 ? F[k].tier : w === 2 ? -F[k].tier : Math.abs(F[k].tier - 2); return l.slice().sort((x, y) => v(x) - v(y)); };
  function order(a, g) {
    let l = usable(a, g); if (g === "c") l = l.filter(k => !has(k, "B"));
    if (g === "c") { const m = l.filter(k => !has(k, "P")); if (m.length) l = m; }
    if (g === "p") { const m = l.filter(k => !has(k, "o") && k !== "eggs"); if (m.length > 1) l = m; else if (l.length > 1) l = l.filter(k => !has(k, "o")).length ? l.filter(k => !has(k, "o")) : l; }
    if (g === "p" && l.includes("livers")) { const m = l.filter(k => k !== "livers"); l = m.length ? m : can(a, "eggs") ? ["eggs"] : l; }
    if (a.cook === "no" && !(a.lvl > 2)) { const q = l.filter(k => has(k, "q")); if (q.length > 1) l = q; }
    if (a.lvl > 1) l = cheap(l, 3);
    l = byPurse(a, l); if (purse(a) === 0) { const c = l.filter(k => F[k].tier < 3); if (c.length > 1) l = c; }
    if (g === "p") { const cst = k => F[k].price ? (F[k].each ? 20 / F[k].p * F[k].price : F[k].w ? 2000 / F[k].p / F[k].w * F[k].price : 2 / F[k].p * F[k].raw * F[k].price) : 6 + F[k].tier * 3, kind = k => F[k].grp > 1 ? F[k].grp : F[k].ai === "frz" || ["chicken", "roast", "rotis", "wings", "cmince", "turkey"].includes(k) ? 0 : 1, bags = {}; if (purse(a) === 0) l.sort((x, y) => cst(x) - cst(y)); l.forEach(k => { (bags[kind(k)] = bags[kind(k)] || []).push(k); }); const ks = [...new Set(l.map(kind))], q = []; while (q.length < l.length) ks.forEach(z => { if (bags[z].length) q.push(bags[z].shift()); }); l = q; }
    const o = []; while (l.length) { const last = o.length && F[o[o.length - 1]].pic, i = Math.max(0, l.findIndex(k => F[k].pic !== last)); o.push(l.splice(i, 1)[0]); } return o;
  }
  function thrift(a) { return order(a, "v"); }
  function fill(a, t, share, p, c, v) {
    const o = {}, need = t.protein * share, room = t.kcal * share - 40;
    if (p) { const f = F[p]; o[p] = f.each ? clamp(Math.round(need / f.p), 2, 4) : near(clamp(need / f.p * 100, 90, F[p].grp === 3 ? 260 : 220), 10); }
    if (v) o[v] = has(v, "b") ? 100 : 130;
    const used = Object.keys(o).reduce((s, k) => s + kc(k, o[k]), 0);
    if (c) { const f = F[c], left = Math.max(0, room - used); o[c] = f.each ? clamp(Math.round(left / f.k), 1, 4) : f.dry ? near(clamp(left / f.k * 100, 30, 80), 10) : near(clamp(left / f.k * 100, 80, 380), 10); }
    return o;
  }
  const kc = (k, q) => F[k].each ? F[k].k * q : F[k].k * q / 100, pr = (k, q) => F[k].each ? F[k].p * q : F[k].p * q / 100;
  const total = o => Object.keys(o).reduce((s, k) => [s[0] + kc(k, o[k]), s[1] + pr(k, o[k])], [0, 0]);
  function snack(a, t, i) {
    const xs = a.lvl > 1 ? cheap(usable(a, "x"), 3) : usable(a, "x"), P = byPurse(a, xs.filter(k => has(k, "S"))), R1 = byPurse(a, xs.filter(k => has(k, "F"))), o = {}, l = [];
    if (P.length) l.push(P[i % P.length]); else if (can(a, "eggs")) l.push("eggs"); if (R1.length) l.push(R1[i % R1.length]); if (!l.length) return null;
    l.forEach(k => { o[k] = F[k].q || 2; }); if (t.kcal < 1600 && l.length > 1 && F[l[0]].k * (F[l[0]].q > 9 ? F[l[0]].q / 100 : F[l[0]].q) > 150) delete o[l[1]]; return { o, i };
  }
  function level(day, t) {
    const ms = ["breakfast", "lunch", "supper"], sum = () => ms.reduce((x, m) => x + total(day[m].o)[0] + 40, 0) + (day.snack ? total(day.snack.o)[0] * (day.snack.twice ? 2 : 1) : 0);
    for (let n = 0; n < 6; n++) { const f = t.kcal / sum(); if (f > .96 && f < 1.05) return; ms.forEach(m => Object.keys(day[m].o).forEach(k => { const F1 = F[k], q = day[m].o[k]; if (day[m].bowl || F1.g === "v" || F1.g === "x" || F1.each) return; day[m].o[k] = near(clamp(q * f, F1.dry ? 30 : 80, F1.dry ? 100 : F1.g === "p" ? 300 : 520), 10); })); if (n === 2 && t.kcal / sum() > 1.06 && day.snack) day.snack.twice = true; }
  }
  const DAYS = { 0: [], 2: [2, 4], 3: [1, 3, 5], 4: [1, 2, 4, 5] };
  function preGym(a, i) {
    const xs = a.lvl > 1 ? cheap(usable(a, "x").filter(k => has(k, "F")), 1) : usable(a, "x"), G = xs.filter(k => has(k, "G")), R1 = G.length ? G : xs.filter(k => has(k, "F")), P = a.when === "early" ? [] : xs.filter(k => ["yoghurt", "amasi", "milk", "hpyog", "peanutbutter", "whey", "biltong"].includes(k)), B = usable(a, "c").filter(k => has(k, "P")), o = {};
    if (R1.length) o[R1[i % R1.length]] = F[R1[i % R1.length]].q; else if (B.length) o[B[i % B.length]] = 1; else if (usable(a, "c").includes("potato")) o.potato = 150; else return snack(a, { kcal: 1500 }, i) ? { ...snack(a, { kcal: 1500 }, i), pre: true } : null;
    if (P.length && i % 2) { const k = P[Math.floor(i / 2) % P.length]; o[k] = F[k].q; } return { o, i, pre: true };
  }
  const AFTER = { early: "breakfast", mid: "lunch", late: "supper", night: "supper" };
  const money = a => a.ideas || a.money == null ? 0 : [1500, 3000, 6000, 10000, 0][a.money] / 4.33;
  const spend = (p, a) => basket(p, a).reduce((x, y) => x + (y.cost || 0), 0) + p.days.reduce((x, d) => x + ["lunch", "supper"].reduce((z, m) => z + (d[m] && d[m].ta ? (TAN(d[m].ta)[2][d[m].oi || 0][3] || 60) : 0), 0), 0) * (a.people || 1);
  function build(a) {
    const cap = money(a); let best = null; for (let lvl = 0; lvl < 4; lvl++) { const b = { ...a, lvl }, p = week(b); p.lvl = lvl; p.cost = spend(p, b); if (!best || p.cost < best.cost) best = p; if (!cap || p.cost <= cap * 1.05) return p; } return best;
  }
  const worth = (q, a) => a.goal === "build" ? q[2] * 10 + q[1] / 100 : q[1] ? q[2] / q[1] * 1000 - Math.max(0, q[1] - 600) / 4 : 999;
  const ranked = (n, a) => TAN(n)[2].map((q, i) => [q, i]).filter(([q]) => !(/^Livers/.test(q[0]) && a.health.includes("preg"))).sort((x, y) => worth(y[0], a) - worth(x[0], a)), bestOf = (n, a) => ranked(n, a)[0][1];
  function week(a) {
    const t = targets(a); const P = order(a, "p"), C = order(a, "c"), V = thrift(a), pick = (l, i) => l.length ? l[i % l.length] : null, days = [];
    const all = usable(a, "p"), bp = byPurse(a, all.filter(k => has(k, "b") && !has(k, "o"))).sort((x, y) => (y === "eggs") - (x === "eggs")), bb = usable(a, "c").filter(k => has(k, "b")), bc = byPurse(a, bb.filter(k => has(k, "P")).length ? bb.filter(k => has(k, "P")) : bb), cer = byPurse(a, usable(a, "c").filter(k => has(k, "B"))), bv = V.filter(k => has(k, "b")), wet = usable(a, "x").filter(k => has(k, "M")), fr = byPurse(a, usable(a, "x").filter(k => has(k, "F"))), nut = usable(a, "x").filter(k => ["peanutbutter", "almonds", "peanuts"].includes(k));
    const taks = a.ta.filter(x => x !== "Cake and sweets" && x !== "Drinks" && !TAN(x)[1].some(z => a.al.includes(z))), slots = a.times && taks.length ? [[4, "supper"]] : [], wk = Math.floor(Date.now() / 6048e5);
    taks.sort((x, y) => worth(ranked(y, a)[0][0], a) - worth(ranked(x, a)[0][0], a)); taks.splice(3); if (a.lvl > 1) { taks.sort((x, y) => (TAN(x)[2][0][3] || 60) - (TAN(y)[2][0][3] || 60)); cer.splice(0, 9, ...cheap(cer, 1)); wet.splice(0, 9, ...cheap(wet, 1)); fr.splice(0, 30, ...cheap(fr, 1)); nut.splice(0, 9); bp.splice(0, 30, ...cheap(bp, 2)); bc.splice(0, 30, ...cheap(bc, 1)); }
    const step = a.cook === "daily" ? 1 : 2, sup = d => [d === 2 && can(a, "livers") ? "livers" : pick(P, Math.floor(d / step)), pick(C, Math.floor(d / step)), pick(V, d)];
    for (let d = 0; d < 7; d++) {
      const day = {}, two = t.kcal > 2100;
      if (cer.length && (d % 3 === 1 || !bp.length || !bc.length && d % 2)) { const c = cer[Math.floor(d / 3) % cer.length], o = {}; o[c] = F[c].each ? 3 : 50; if (wet.length) { const w = wet[Math.floor(d / 3) % wet.length]; o[w] = F[w].q; } if (fr.length) o[fr[d % fr.length]] = F[fr[d % fr.length]].q; if (can(a, "whey")) o.whey = 30; else if (nut.length) o[nut[0]] = Math.min(F[nut[0]].q, 20); else if (can(a, "eggs")) o.eggs = 1; day.breakfast = { o, bowl: true }; }
      else { const e = bp.length ? bp[(d % 3 === 2 && bp.length > 1) ? 1 + Math.floor(d / 3) % (bp.length - 1) : 0] : pick(P, d), c = bc.length ? bc[Math.floor(d / 3) % bc.length] : pick(C, d); day.breakfast = { o: fill(a, t, .25, e, c, pick(bv, d + 2)) }; if (can(a, "avocado") && purse(a) === 2 && d % 3 === 2) day.breakfast.o.avocado = 60; }
      const l = d ? sup(d - 1) : [pick(P, 1), pick(C, 1), pick(V, 1)]; day.lunch = { o: fill(a, t, .31, ...l), left: d > 0 };
      const s = snack(a, t, d); if (s) { day.snack = s; if (two) day.snack.twice = true; }
      day.supper = { o: fill(a, t, .31, ...sup(d)) };
      if ((DAYS[a.gym] || []).includes((new Date().getDay() + d) % 7)) { const g = preGym(a, d); day.gym = AFTER[a.when] || "supper"; if (g) { g.twice = day.snack ? day.snack.twice : false; day.snack = g; } }
      slots.forEach(([w, m], i) => { if (w === (new Date().getDay() + 6 + d) % 7 && taks.length) { const n = taks[a.lvl > 1 ? 0 : wk % taks.length]; day[m] = { ta: n, oi: bestOf(n, a), o: {} }; }; });
      if (!Object.values(day).some(x => x && x.ta)) level(day, t);
      days.push(day);
    }
    return { t, days };
  }
  const half = v => { const w = Math.floor(v), h = Math.round((v - w) * 2) / 2; return h === 1 ? String(w + 1) : (w || h ? (w || "") + (h ? "½" : "") : "½"); };
  function amount(k, q) {
    const f = F[k]; if (f.g === "x") { const m = q / f.q; return m === 1 || f.q > 9 ? (m === 1 ? f.lab : m < 1 ? "a small one" : "a big one") + (f.q > 9 ? ", " + q + (f.buy === "L" ? "ml" : "g") : "") : String(q); }
    if (f.each) return q + " " + f.each + (q === 1 ? "" : "s"); if (f.dry) return half(q / 40) + (q > 40 ? " cups" : " cup") + ", " + q + "g dry";
    if (k === "pilchards") return (q <= 140 ? "a third of a tin" : q <= 220 ? "half a tin" : "a full tin") + ", " + q + "g"; if (k === "tuna") return half(q / 120) + (["½", "1"].includes(half(q / 120)) ? " tin" : " tins") + ", drained";
    if (f.g === "v") return "fill the rest of the plate"; if (f.grp === 3) return half(q / 150) + (q > 160 ? " fists" : " fist") + ", " + q + "g cooked";
    const u = f.g === "p" ? 100 : 150, w = f.g === "p" ? "palm" : "fist", h = half(q / u); return h + " " + w + (h === "1" || h === "½" ? "" : "s") + ", " + q + "g cooked";
  }
  const HOW = {
    eggs: ["Boiled, scrambled or fried in one teaspoon of oil.", ["Boil six at once, 9 minutes. They keep a week in the fridge.", "Scramble with tomato, onion and a little chilli."]],
    chicken: ["Pan or oven, any spice you like. Taste first, then salt.", ["Slice it thin and it cooks in 6 minutes.", "Lemon, garlic, paprika. Leave it 20 minutes before the pan.", "No pink inside, and the juice runs clear."]],
    thigh: ["Oven or air fryer. Take most of the skin off.", ["200 degrees, 40 minutes. Air fryer, 25.", "Stew it: onion, tomato, curry powder, half a cup of water, 35 minutes.", "Leave the skin on while it cooks, then take it off."]],
    mince: ["Drain the fat, then add onion and tomato.", ["Brown it dry, no oil. Tip the fat out.", "Onion, garlic, tomato, curry powder. 20 minutes.", "Grate a carrot in. More food, hardly any calories."]],
    livers: ["Onions, peri-peri, ten minutes. Don’t overcook them.", ["Rinse them and dry them well.", "Onions first until soft, then the livers on high heat.", "Peri-peri and lemon at the end."]],
    pilchards: ["Heat them with onion and chilli. Eat the bones too.", ["Fry an onion in one teaspoon of oil.", "Whole tin in, chilli, 5 minutes.", "Or mash with egg and make fish cakes in the pan."]],
    tuna: ["Drain it. Lemon and black pepper, one spoon of mayo.", ["Chop an onion and tomato into it.", "Warm it with rice and peas for a quick pilaf."]],
    hake: ["Pan, lemon, five minutes a side.", ["Dry it with a paper towel first, then it won’t stick.", "Spice, one teaspoon of oil, 5 minutes a side.", "From frozen: foil, oven, 25 minutes."]],
    beans: ["Soak overnight, or open a tin and rinse it.", ["Soak, throw the water away, boil about an hour.", "Onion, tomato, curry powder.", "Cook the whole packet and freeze it in cups."]]
  };
  Object.assign(HOW, { roast: HOW.thigh, cmince: HOW.mince, turkey: HOW.mince, sardines: HOW.pilchards, basa: HOW.hake, kingklip: HOW.hake, lentils: ["Boil 25 minutes, no soaking.", ["Onion, garlic, curry powder, tin of tomato.", "Mix half lentils, half mince. It goes twice as far."]],
    steak: ["Hot pan, salt just before, let it rest five minutes.", ["Take it out of the fridge 20 minutes before.", "3 minutes a side for medium, on high heat.", "Rest it, then slice it against the grain."]], prawns: ["Garlic, lemon, chilli. Four minutes.", ["Dry them well.", "Hot pan, one teaspoon of oil, 2 minutes a side.", "They’re done when they curl and turn pink."]], salmon: ["Skin side down first. Eight minutes.", ["Skin side down, 5 minutes, don’t touch it.", "Turn it, 2 to 3 minutes.", "Or the air fryer: 180 degrees, 9 minutes."]], lamb: ["Grill or braai. Trim the fat on your plate.", ["Rosemary, garlic, lemon.", "4 minutes a side, hot.", "Stand it on the fat edge for a minute at the end."]], pork: ["Pan or braai, no pink inside.", ["Trim the fat strip.", "4 to 5 minutes a side.", "Mustard and lemon instead of a sweet marinade."]], wors: ["Braai or oven, not the pan with oil.", ["Don’t prick it.", "Oven: 200 degrees, 20 minutes on a rack so the fat drips off."]], stew: ["Slow. Onion, carrots, stock, two hours.", ["Brown the meat first, in two batches.", "Onion, tomato, a little water, lid on, low heat.", "Skim the fat off the top."]], mogodu: ["Clean it well, then cook it slowly, about three hours.", ["Boil it, pour that water off, start again.", "Onion, a little curry powder, salt at the end.", "Skim the fat off the top."]], gizzards: ["Boil until soft, then fry with onion.", ["Boil about an hour.", "Onion, tomato, peri-peri in the pan."]] });
  ["sirloin", "fillet", "ostrich", "venison"].forEach(k => { HOW[k] = HOW.steak; }); HOW.trout = HOW.salmon; HOW.porkfil = HOW.pork; HOW.shin = HOW.oxtail = HOW.stew;
  const swapList = (a, k, meal) => { const f = F[k]; if (f.g === "x") { const c = has(k, "F") ? "F" : has(k, "M") && meal === "breakfast" ? "M" : "S"; return usable(a, "x").filter(x => has(x, c)); } if (f.g === "c" && has(k, "B")) return usable(a, "c").filter(x => has(x, "B")); let l = usable(a, f.g); if (f.g === "c") l = l.filter(x => !has(x, "B") && (meal !== "breakfast" || has(x, "b") || ["potato", "sweetpotato"].includes(x))); if (f.g === "p" && meal !== "breakfast") { const m = l.filter(x => !has(x, "o")); if (m.length) l = m; } return l.includes(k) ? l : [k, ...l]; };
  function basket(plan, a = A) {
    const q = {}; plan.days.forEach(d => ["breakfast", "lunch", "snack", "supper"].forEach(m => { if (d[m] && (d[m].pre || !(plan.skip || []).includes(m))) Object.keys(d[m].o).forEach(k => { q[k] = (q[k] || 0) + d[m].o[k] * (m === "snack" && d[m].twice ? 2 : 1); }); }));
    return Object.keys(F).filter(k => q[k]).map(k => {
      const f = F[k], v = q[k] * (a.people || 1), cost0 = a.shop === "Woolworths" && purse(a) && f.pw || f.price; let n, w;
      if (k === "eggs") { n = Math.ceil(v / 6) * 6; w = String(n); } else if (f.buy === "each" && f.w) { const c = Math.ceil(k === "avocado" ? v * f.raw / f.w * 1.05 : v); w = String(c); n = k === "avocado" ? c : c * f.w / 1000; } else if (f.buy === "each") { n = Math.ceil(v); w = String(n); }
      else if (f.buy === "pk") { n = Math.ceil(v / f.w); w = f.each === "slice" ? n + (n === 1 ? " loaf" : " loaves") : n + (n === 1 ? " pack" : " packs"); } else if (f.buy === "tin") { n = Math.ceil(v / f.w); w = n + (n === 1 ? " tin" : " tins"); } else if (f.buy === "pack") { n = Math.ceil(v / f.w); w = n + (n === 1 ? " tub" : " tubs"); }
      else if (f.w) { n = Math.max(1, Math.ceil(v * f.raw / f.w)); w = k === "cucumber" ? String(n) : n + " " + (f.buy === "bunch" ? (n === 1 ? "bunch" : "bunches") : (n === 1 ? "head" : "heads")); }
      else if (f.buy === "L") { n = Math.max(1, Math.ceil(v / 1000)); w = n + "L"; } else { n = Math.max(.25, Math.ceil(v * f.raw / 1000 * 4) / 4); w = n < 1 ? n * 1000 + "g" : String(n).replace(".", ",") + "kg"; }
      return { k, w, cost: cost0 ? n * cost0 : null };
    });
  }

  let A = { goal: "", sex: "f", age: "", cm: "", kg: "", move: "", gym: null, when: "", ideas: false, al: [], health: [], other: "", eat: [], more: "", people: 1, ta: [], times: null, cook: "", money: null, shop: "" }, step = 0, plan = null, D = 0, M = "breakfast", tabAt = 0, have = {};
  const save = () => mem.set({ v: 4, A, plan, have });
  const top = () => window.scrollTo(0, 0);
  const pic = (n, c) => { const i = el("img", c); i.src = "f/" + n + ".webp"; i.alt = ""; return i; };
  function scene(n, c) { const d = el("div", "scene " + (c || "")), i = el("img"); i.src = "s/" + n + ".webp"; i.alt = ""; d.append(i, el("i", "st1"), el("i", "st2"), el("i", "st3")); return d; }
  function plateBox(cls, list) { const p = el("div", "pl " + (cls || "")), q = el("div", "q"); q.append(pic("plate", "base")); p.append(q); put(q, list); tilt(p, q); return p; }
  function tilt(p, q) { if (calm) return; const go = (x, y) => { q.style.setProperty("--rx", (-y * 9).toFixed(2) + "deg"); q.style.setProperty("--ry", (x * 13).toFixed(2) + "deg"); q.style.setProperty("--mx", (x * 10).toFixed(1) + "px"); }; p.addEventListener("pointermove", e => { const b = p.getBoundingClientRect(); go((e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1); }); p.addEventListener("pointerleave", () => go(0, 0)); }
  function put(q, list, tk) {
    [...q.querySelectorAll(".fd")].forEach(x => x.remove()); const drink = k => ["milk", "amasi", "plantmilk", "whey"].includes(k), bowl = list.some(k => has(k, "B")), xs = list.filter(k => F[k].g === "x"), dish = list.some(k => F[k].g !== "x"); let side = 0, on = 0; const z = { v: 0, c: 1, p: 2, x: 3 };
    if (tk) { const m = pic(tk, "fd one"); q.append(m); return; }
    list.slice().sort((x, y) => z[F[x].g] - z[F[y].g]).forEach((k, i) => { let c; if (F[k].g !== "x") c = bowl ? F[k].g === "c" ? "bw" : "s2" : F[k].g; else if (drink(k)) c = "gl"; else if (!dish) c = xs.filter(x => !drink(x)).length > 1 ? "h" + on++ : "one"; else c = "s" + (side++ + (bowl ? 1 : 0)); const m = pic(F[k].pic, "fd " + c); m.alt = F[k].s; m.style.animationDelay = i * 120 + "ms"; q.append(m); });
  }
  let spin = 0;
  function welcome() {
    $.textContent = ""; const w = el("div", "wel"), b = el("div", "bt"), sets = [["chicken", "pap", "chakalaka"], ["steak", "sweetpotato", "broccoli"], ["pilchards", "rice", "cabbage"], ["salmon", "potato", "asparagus"], ["mogodu", "samp", "spinach"], ["eggs", "bread", "tomato"]], pl = plateBox("", sets[0]); w.append(scene("kitchen", "full"), logo(), pl);
    b.append(el("h1", "", "Build your plate."), el("p", "", "Tap what you eat. I build your week, your shopping list and your report."), bt("go", "Build my week", () => { A.ideas = false; step = 1; ask(); }), bt("alt", "Just give me ideas", () => { A.ideas = true; step = 4; ask(); }), el("small", "", "Two minutes. Your answers stay on your phone.")); w.append(b); $.append(w); top();
    clearInterval(spin); let n = 0; if (!calm) spin = setInterval(() => { if (!pl.isConnected) return clearInterval(spin); n = (n + 1) % sets.length; put(pl.querySelector(".q"), sets[n]); }, 2600);
  }
  const GR = [["Meat and chicken", 1], ["Fish", 2], ["Eggs and beans", 3], ["Dairy", 4], ["Starch", 5], ["Bread and breakfast", 6], ["Veg", 7], ["Fruit", 8], ["Snacks", 9]];
  function forMe() { const free = k => !F[k].al.some(x => A.al.includes(x)), w = purse(A), S0 = [["thigh", "eggs", "pilchards", "livers", "beans", "wors", "pap", "rice", "samp", "potato", "bread", "oats", "cabbage", "spinach", "tomato", "carrots", "butternut", "chakalaka", "banana", "orange", "apple", "amasi", "peanutbutter", "milk"], ["chicken", "thigh", "mince", "eggs", "hake", "tuna", "stew", "wors", "pap", "rice", "potato", "sweetpotato", "bread", "oats", "spinach", "broccoli", "carrots", "chakalaka", "greenbeans", "butternut", "tomato", "banana", "apple", "grapes", "yoghurt", "amasi", "peanutbutter", "milk"], ["chicken", "sirloin", "salmon", "prawns", "lamb", "mince", "ostrich", "eggs", "sweetpotato", "basmati", "quinoa", "potato", "pap", "rye", "sourdough", "oats", "muesli", "broccoli", "asparagus", "mushrooms", "salad", "greenbeans", "butternut", "spinach", "tomato", "blueberries", "strawberries", "mango", "banana", "hpyog", "cottage", "almonds", "biltong", "avocado", "milk"]][w]; const l = S0.filter(free); [["p", ["beans", "lentils", "thigh"]], ["c", ["potato", "rice"]], ["v", ["cabbage", "carrots"]]].forEach(([g, z]) => z.forEach(k => { if (l.filter(x => F[x].g === g).length < 3 && free(k) && !l.includes(k)) l.push(k); })); return l; }
  const N = 8;
  function ask() {
    $.textContent = ""; const s = el("div", "qs"), t = el("div", "top"), g = el("div", "pg"), body = el("div", "st"), f = el("div", "ft"), er = el("p", "er"); er.setAttribute("role", "alert");
    t.append(logo(), bt("", "Back", () => { if (A.ideas) { if (step === 4) { A.ideas = false; return welcome(); } step = step === 6 ? 5 : 4; return ask(); } step--; step ? ask() : welcome(); })); for (let i = A.ideas ? 4 : 1; i <= (A.ideas ? 6 : N); i++) g.append(el("i", i <= step ? "on" : "")); s.append(t, g, body);
    s.prepend(scene({ 1: "goal", 2: "kitchen", 3: "gym", 4: "careful", 5: "bag", 6: "spread", 7: "takeaway", 8: "cook" }[step])); s.className = "qs q" + step;
    const head = (a, b) => body.append(el("h2", "", a), el("p", "hs", b)), next = () => { step++; if (A.ideas && step === 5) step = 6; save(); step > (A.ideas ? 6 : N) ? make() : ask(); };
    const one = (list, key, auto) => { const o = el("div", "op"); list.forEach(([v, n, d]) => { const b = bt(A[key] === v ? "on" : "", n, () => { A[key] = v; [...o.children].forEach(x => { x.className = x === b ? "on" : ""; x.setAttribute("aria-pressed", x === b); }); if (auto) setTimeout(next, calm ? 0 : 210); else check(); }); b.setAttribute("aria-pressed", A[key] === v); if (d) b.append(el("span", "", d)); o.append(b); }); body.append(o); };
    const many = (list, key) => { const o = el("div", "ch"); list.forEach(([v, n]) => { const b = bt(A[key].includes(v) ? "on" : "", n, () => { const i = A[key].indexOf(v); i < 0 ? A[key].push(v) : A[key].splice(i, 1); b.className = i < 0 ? "on" : ""; b.setAttribute("aria-pressed", i < 0); check(); }); b.setAttribute("aria-pressed", A[key].includes(v)); o.append(b); }); body.append(o); };
    let ok = () => true; const go = bt("go", "Next", () => { const r = ok(); if (r === true) next(); else er.textContent = r; }), check = () => { er.textContent = ""; };
    let bar = true;
    if (step === 1) { head("What are we doing?", "Pick the one that sounds like you."); one([["both", "Lose fat, build muscle", "Smaller waist, keep your shape"], ["lose", "Just lose weight", "Fat first, muscle later"], ["build", "Build muscle", "I’m not trying to get smaller"]], "goal", true); bar = !!A.goal; ok = () => !!A.goal || "Pick one first."; }
    if (step === 2) {
      head("Tell me about you.", "Your plate is measured from this."); const nl = el("label", "fi tx", "Your name"), nb = el("b"), ni = el("input"); ni.type = "text"; ni.maxLength = 30; ni.autocomplete = "given-name"; ni.value = A.name || ""; ni.oninput = () => { A.name = ni.value.trim(); }; nb.append(ni); nl.append(nb); body.append(nl); const o = el("div", "ch"); [["f", "Woman"], ["m", "Man"]].forEach(([v, n]) => { const b = bt(A.sex === v ? "on" : "", n, () => { A.sex = v; [...o.children].forEach(x => { x.className = x === b ? "on" : ""; }); }); o.append(b); }); body.append(o);
      const inp = (key, n, u) => { const l = el("label", "fi", n), b = el("b"), i = el("input"); i.type = "text"; i.inputMode = "decimal"; i.value = A[key]; i.autocomplete = "off"; i.oninput = () => { A[key] = parseFloat(i.value.replace(",", ".")) || ""; check(); }; b.append(i, u); l.append(b); return l; }, w = el("div", "two"); w.append(inp("kg", "Weight", "kg"), inp("cm", "Height", "cm")); body.append(w, inp("age", "Age", "years"), el("p", "sm", "Don’t know your height? 163cm is about average for a woman, 171cm for a man."), el("h3", "", "What’s your day like?")); one([["sit", "Mostly sitting"], ["mix", "A bit of both"], ["feet", "On my feet all day"]], "move");
      ok = () => { if (A.cm && A.cm < 3) A.cm = Math.round(A.cm * 100); return !(A.kg >= 35 && A.kg <= 260) ? "Check your weight, in kg." : !(A.cm >= 130 && A.cm <= 215) ? "Check your height, in cm. Like 165." : !(A.age >= 10 && A.age <= 95) ? "Check your age." : !A.move ? "Pick what your day is like." : true; };
    }
    if (step === 3) { head("When do you train?", "Food around the gym changes with the time."); one([[0, "Not yet", "No problem. Your food starts first"], [2, "2 days a week"], [3, "3 days a week"], [4, "4 days a week"]], "gym"); body.append(el("h3", "", "What time?")); one([["early", "Early, before work"], ["mid", "Around lunch"], ["late", "After work"], ["night", "After 7 at night"]], "when"); ok = () => A.gym == null ? "Pick how many days." : A.gym && !A.when ? "Pick a time." : true; }
    if (step === 4) { head("Anything I must be careful of?", "Nothing? Just press next."); body.append(el("h3", "", "Allergies")); many(ALLERGY, "al"); const l = el("label", "fi tx", "Another allergy? Type it"), b = el("b"), i = el("input"); i.type = "text"; i.maxLength = 80; i.value = A.other; i.oninput = () => { A.other = i.value; }; b.append(i); l.append(b); body.append(l, el("h3", "", "Your health")); many(HEALTH, "health"); }
    if (step === 5) { head("What do you spend on food?", "In a month, for the house, takeaways included."); one([[0, "Under R1 500"], [1, "R1 500 to R3 000"], [2, "R3 000 to R6 000"], [3, "R6 000 to R10 000"], [4, "More than R10 000"]], "money"); body.append(el("h3", "", "How many people eat?")); const o = el("div", "ch ppl"); [1, 2, 3, 4, 5, 6].forEach(n => { const b = bt(A.people === n ? "on" : "", n === 1 ? "Just me" : String(n), () => { A.people = n; [...o.children].forEach(x => { x.className = x === b ? "on" : ""; }); }); o.append(b); }); body.append(o, el("h3", "", "Where do you shop?")); one(Object.keys(SHOPS).map(k => [k, k]), "shop"); ok = () => A.money == null ? "Pick what you spend." : !A.shop ? "Pick your shop." : true; }
    if (step === 6) {
      head("What do you eat?", "Tap everything you eat. Your plates use only these."); const tabs = el("div", "tabs"), se = el("input"), wrap = el("div", "pk"); se.type = "search"; se.placeholder = "Search, like mogodu"; se.setAttribute("aria-label", "Search for a food"); se.className = "sea";
      const pickb = bt("alt pfm", "", () => { if (A.eat.length) { A.eat = []; } else A.eat = forMe(); draw(); }); const lab = () => { pickb.textContent = A.eat.length ? "Clear, start again" : "I’m not sure, pick for me"; go.textContent = "Next"; };
      const free = k => !F[k].al.some(x => A.al.includes(x)); A.eat = A.eat.filter(free);
      const tray = el("div", "tray"), mini = () => { tray.textContent = ""; if (A.eat.length) { const d = el("div", "mp"); d.append(pic("plate")); A.eat.slice(-3).forEach((k, i) => d.append(pic(F[k].pic, "m" + i))); tray.append(d, el("b", "", A.eat.length + (A.eat.length === 1 ? " food" : " foods") + " picked")); } }, fly = m => { if (calm) return; const a = m.getBoundingClientRect(), t = go.getBoundingClientRect(), c = m.cloneNode(); c.className = "fly"; c.style.cssText = ""; Object.assign(c.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" }); document.body.append(c); c.animate([{ transform: "none", opacity: 1 }, { transform: "translate(" + (t.left + 36 - a.left - a.width / 2) + "px," + (t.top - 40 - a.top - a.height / 2) + "px) scale(.34)", opacity: .9 }], { duration: 430, easing: "cubic-bezier(.4,0,.3,1)" }).onfinish = () => c.remove(); };
      f.prepend(tray);
      const draw = () => { wrap.textContent = ""; tabs.textContent = ""; const q = se.value.trim().toLowerCase(); GR.forEach(([n, g]) => { const l = byPurse({ ...A }, Object.keys(F).filter(k => F[k].grp === g && free(k) && (!q || (F[k].s + " " + F[k].n).toLowerCase().includes(q)))); if (!l.length) return; const h3 = el("h3", "", n); tabs.append(bt("", n, () => { window.scrollTo({ top: h3.getBoundingClientRect().top + window.scrollY - 118, behavior: calm ? "auto" : "smooth" }); })); const o = el("div", "fg"); l.forEach(k => { const b = bt(A.eat.includes(k) ? "on" : "", "", () => { const i = A.eat.indexOf(k); i < 0 ? A.eat.push(k) : A.eat.splice(i, 1); b.className = i < 0 ? "on" : ""; if (i < 0) fly(m); mini(); b.setAttribute("aria-pressed", i < 0); lab(); check(); }), m = pic(F[k].pic); m.loading = "lazy"; b.setAttribute("aria-pressed", A.eat.includes(k)); b.append(m, F[k].s); o.append(b); }); wrap.append(h3, o); }); mini(); if (!wrap.children.length) wrap.append(el("p", "hs", "Not on the list yet. Type it at the bottom and Kam will see it.")); lab(); };
      se.oninput = draw; const l2 = el("label", "fi tx", "Something missing? Type it"), b2 = el("b"), i2 = el("input"); i2.type = "text"; i2.maxLength = 200; i2.value = A.more; i2.oninput = () => { A.more = i2.value; }; b2.append(i2); l2.append(b2); body.append(pickb, se, tabs, wrap, l2); draw();
      ok = () => { const c = g => usable(A, g).length, m = c("p") < 2 ? "Tap at least two proteins, like chicken and eggs." : !usable(A, "c").some(k => !has(k, "B")) ? "Tap at least one starch, like pap or potatoes." : c("v") < 2 ? "Tap at least two veg you can live with." : ""; return m || true; };
    }
    if (step === 7) { head("Which takeaways do you buy?", "Tap what you really buy. Your week gets ONE, and I tell you what to order."); { const o = el("div", "fg"); TA.filter(x => x[0] !== "Drinks").forEach(x => { const b = bt(A.ta.includes(x[0]) ? "on" : "", "", () => { const i = A.ta.indexOf(x[0]); i < 0 ? A.ta.push(x[0]) : A.ta.splice(i, 1); b.className = i < 0 ? "on" : ""; b.setAttribute("aria-pressed", i < 0); check(); }); b.setAttribute("aria-pressed", A.ta.includes(x[0])); b.append(pic(TKP[x[0]]), x[0]); o.append(b); }); body.append(o); } body.append(el("h3", "", "How often do you buy them now?")); one([[0, "Never"], [1, "Once a week"], [2, "Two or three times a week"], [3, "Four times a week or more"]], "times"); ok = () => A.times == null ? "Pick how often." : A.times && !A.ta.length ? "Tap the ones you buy." : true; }
    if (step === 8) { head("How do you cook?", "Be honest. I build around it."); go.textContent = "Build my plates"; one([["batch", "Cook twice a week", "One pot, it feeds me for two days"], ["daily", "I cook most days"], ["no", "I hardly cook", "Eggs, tins, microwave, cooked chicken"]], "cook", true); bar = !!A.cook; ok = () => !!A.cook || "Pick one first."; }
    f.append(go, er); if (bar) s.append(f); $.append(s); top();
  }
  function stop(h, p) { $.textContent = ""; const s = el("div", "stop"); s.append(scene("kitchen", "full"), logo(), el("h1", "", h), el("p", "", p)); const a = el("a", "go", "Talk to Kam on WhatsApp"); a.href = "https://wa.me/" + KAM + "?text=" + encodeURIComponent("Hi Kam, I did the plate builder. Can we talk about my food first?"); a.target = "_blank"; a.rel = "noopener"; s.append(a, bt("alt", "Go back", () => { step = A.ideas ? 4 : A.age < 18 ? 2 : 4; ask(); })); $.append(s); top(); }
  function make() {
    if (A.ideas) A.tight = false; A = { ...A, goal: A.goal || "both", age: A.age || 30, cm: A.cm || 163, kg: A.kg || 72, move: A.move || "mix", gym: A.gym || 0, cook: A.cook || "daily", money: A.money == null ? 1 : A.money, shop: A.shop || "Checkers", times: A.times || 0 };
    if (A.age < 18) return stop("Let’s talk first.", "You’re under 18, so your body is still growing. Get your parent or guardian, and we talk about your food together.");
    if (A.health.includes("kidney")) return stop("Your doctor goes first.", "With kidney problems, the amount of protein matters a lot. Ask your doctor or a dietitian what’s right for you, then we build around that.");
    if (A.health.includes("food")) return stop("Thank you for telling me.", "No numbers and no lists for now. We talk first, you and me. Please speak to a doctor or someone you trust too.");
    A.tight = false; plan = build(A); A.tight = plan.lvl > 0; plan.d0 = new Date().setHours(0, 0, 0, 0); plan.skip = []; have = {}; D = 0; M = "breakfast"; save();
    const m = el("div", "mk"), h = el("h2", "", "Checking what you like."), lunch = Object.keys(plan.days[0].lunch.o); m.append(scene("kitchen", "full"), plateBox("", lunch.length ? lunch : ["chicken"]), h); $.textContent = ""; $.append(m); top(); if (calm) return ready();
    setTimeout(() => { h.textContent = A.ideas ? "Putting plates together." : "Measuring your portions."; }, 900); setTimeout(() => { h.textContent = "Writing your shopping list and report."; }, 1800); setTimeout(ready, 2700);
  }
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MN = { breakfast: "Breakfast", lunch: "Lunch", snack: "Snack", supper: "Supper" };
  function show(i) { tabAt = i; $.textContent = ""; [plates, shop, takeaway, goal, report][i](); const n = el("nav"), p = el("i"); p.style.transform = "translateX(" + i * 100 + "%)"; n.append(p); ["Plates", "Shop", "Eat out", "Goal", "Report"].forEach((t, j) => { const b = bt(j === i ? "on" : "", t, () => { const y = j; p.style.transform = "translateX(" + y * 100 + "%)"; [...n.querySelectorAll("button")].forEach((x, q) => { x.className = q === y ? "on" : ""; }); setTimeout(() => show(y), calm ? 0 : 190); }); if (j === i) b.setAttribute("aria-current", "page"); n.append(b); }); $.append(n); top(); }
  const LOW = t => /^(Weet|Pro)/.test(t) ? t : t.toLowerCase();
  const dayOf = i => { const t = new Date(plan.d0); t.setDate(t.getDate() + i); return t; }, todayAt = () => Math.round((new Date().setHours(0, 0, 0, 0) - new Date(plan.d0).setHours(0, 0, 0, 0)) / 864e5);
  let box = null;
  const orderLine = q => (A.ideas ? "" : q[1] ? "about " + nf(q[1]) + " calories, " + q[2] + "g protein" : "nothing to count") + (q[3] ? (A.ideas ? "about R" : ", about R") + q[3] : "");
  const taT = me => { const q = TAN(me.ta)[2][me.oi || 0]; return [q[1], q[2]]; };
  function dayTotal(d) { return ["breakfast", "lunch", "snack", "supper"].reduce((s, m) => { const x = plan.days[d][m]; if (!x || plan.skip.includes(m) && !x.pre) return s; const v = x.ta ? taT(x) : total(x.o), n = m === "snack" && x.twice ? 2 : 1; return [s[0] + v[0] * n + (m === "snack" || x.ta || x.bowl ? 0 : 40), s[1] + v[1] * n]; }, [0, 0]); }
  const noCoffee = () => A.health.some(h => ["preg", "heart", "meds"].includes(h));
  const PREW = () => (A.when === "early" ? "Something small, 20 to 30 minutes before. If your stomach says no, take it with you and eat well after." : A.when === "mid" ? "About an hour before you train. Lunch comes after." : "About an hour before you train, so you don’t arrive empty.") + (noCoffee() ? "" : A.when === "early" || A.when === "mid" ? " A cup of black coffee is all the pre-workout you need." : " Skip the coffee this late, your sleep does more for you.") + (plan.days[D].snack.twice ? " Have the same thing once more in the day." : "");
  function plates() {
    const h = el("div", "day"), tp = el("div", "tp"), ds = el("div", "ds"), ms = el("div", "ms"), sh = el("div", "sh"); tp.append(logo(), bt("", "Change my answers", () => { if (A.ideas) return welcome(); step = 1; ask(); })); h.append(tp, ds, ms);
    plan.days.forEach((d, i) => { const t = dayOf(i); const b = bt((i === D ? "on" : "") + (Object.values(d).some(x => x && x.ta) ? " tk" : ""), i === todayAt() ? "Today" : WD[t.getDay()], () => { D = i; paint(); }); b.append(el("b", "", t.getDate())); ds.append(b); });
    Object.keys(MN).forEach(m => { if (m === "snack" && !plan.days.some(d => d.snack)) return; const b = bt(m === M ? "on" : "", MN[m], () => { M = m; paint(); }); b.dataset.m = m; ms.append(b); });
    const sumd = el("p", "sumd"); h.append(sumd); box = plateBox("big", []); $.append(scene("kitchen", "stage"), h, box, sh); const q = box.querySelector(".q");
    function paint() {
      [...ds.children].forEach((b, i) => { b.className = b.className.replace(/\bon\b/, "").trim() + (i === D ? " on" : ""); }); [...ms.children].forEach(b => { b.className = b.dataset.m === M ? "on" : ""; }); sh.textContent = ""; sumd.textContent = "";
      if (!A.ideas) { const [dk, dp] = dayTotal(D); sumd.append(el("b", "", nf(near(dk, 10))), " calories, ", el("b", "", Math.round(dp) + "g"), " protein today"); } else sumd.append("Tap a food to change it");
      [...ms.children].forEach(b => { if (b.dataset.m === "snack") b.textContent = plan.days[D].gym ? "Before gym" : "Snack"; });
      const me = plan.days[D][M], off = plan.skip.includes(M) && !(me && me.pre), gym = plan.days[D].gym;
      if (off || !me) { put(q, []); sh.append(el("h2", "", "No " + MN[M].toLowerCase() + "."), el("p", "why", "Fine. The food moved to your other meals."), Object.assign(el("div", "acts"))); sh.lastChild.append(bt("alt", "Bring " + MN[M].toLowerCase() + " back", () => { plan.skip = plan.skip.filter(x => x !== M); resize(); })); return; }
      if (me.ta) { const x = TAN(me.ta), tp2 = TKP[me.ta]; put(q, [], tp2); sh.append(el("h2", "", me.ta + " today."), el("p", "why", "Tap what you’ll order.")); const o = el("div", "op or"); ranked(me.ta, A).forEach(([q, i], j) => { const b = bt((me.oi || 0) === i ? "on" : "", q[0], () => { me.oi = i; save(); paint(); }); b.append(el("span", "", (j ? "" : BEST() + ", ") + orderLine(q))); o.append(b); }); sh.append(o); const n = el("p", "nt"); n.append(el("b", "", "Leave: "), x[3]); const n2 = el("p", "nt"); n2.append(el("b", "", "The trick: "), x[4]); sh.append(n, n2); if (A.al.length || A.other) sh.append(el("p", "nt", "Tell them about your allergy before you order.")); const ac = el("div", "acts"); ac.append(bt("alt", "I’d rather eat at home", () => { const P = order(A, "p"), C = order(A, "c"), V = usable(A, "v"), g = l => l.length ? l[(D + 1) % l.length] : null; plan.days[D][M] = { o: fill(A, plan.t, .31, g(P), g(C), g(V)) }; save(); paint(); })); sh.append(ac); return; }
      const ks = Object.keys(me.o); put(q, ks); const main = ks.filter(k => F[k].g !== "x").sort((a, b) => "pcv".indexOf(F[a].g) - "pcv".indexOf(F[b].g)), names = main.concat(ks.filter(k => F[k].g === "x")).map((k, i) => i ? LOW(F[k].s) : F[k].s); sh.append(el("h2", "", M === "snack" && !names.length ? "" : names.length > 1 ? names.slice(0, -1).join(", ") + " and " + names[names.length - 1] + "." : names[0] + "."));
      const [k0, p0] = total(me.o); if (!A.ideas) sh.append(el("p", "kc", nf(near(k0 + (M === "snack" || me.bowl ? 0 : 40), 10)) + " calories, " + Math.round(p0) + "g protein"));
      const p = ks.find(k => F[k].g === "p"); sh.append(el("p", "why", me.bowl ? "One bowl. The milk or yoghurt goes in, the fruit on top." : me.pre ? PREW() : gym === M ? "After the gym. This is the plate that builds, so don’t skip it. Within two hours is fine." : M === "lunch" && me.left ? "You cooked this last night. It just goes in the lunchbox." : M === "snack" ? me.twice ? "Have this twice, morning and afternoon." : "Between lunch and supper, before you get too hungry." : p && HOW[p][0] || "Ten minutes, and you’re done."));
      const it = el("div", "it"); ks.slice().sort((a, b) => "pcvx".indexOf(F[a].g) - "pcvx".indexOf(F[b].g)).forEach(k => { const l = swapList(A, k, M), sw = l.length > 1; const b = bt("", "", () => { if (!sw) return; const opt = l.filter(z => z === k || !me.o[z]), n = opt[(opt.indexOf(k) + 1) % opt.length], g = F[k].g, cur = x => ks.find(z => F[z].g === x) || null; if (M === "snack" || me.bowl || g === "x") { const o = {}; ks.forEach(z => { if (z === k) o[n] = F[n].q || (F[n].each ? (F[n].dry ? 50 : n === "eggs" ? 2 : 3) : F[n].dry ? 50 : me.o[k]); else o[z] = me.o[z]; }); me.o = o; } else { const xs = ks.filter(z => F[z].g === "x"), keep = xs.map(z => [z, me.o[z]]); me.o = fill(A, scaled(), M === "breakfast" ? .25 : .31, g === "p" ? n : cur("p"), g === "c" ? n : cur("c"), g === "v" ? n : cur("v")); keep.forEach(([z, q]) => { me.o[z] = q; }); } me.left = false; save(); paint(); }), i = el("img"), d = el("div"); i.src = "f/" + F[k].pic + ".webp"; i.alt = ""; d.append(el("b", "", F[k].s), el("span", "", amount(k, me.o[k]))); b.append(i, d); if (sw) b.append(el("em", "", "Swap")); else b.disabled = true; it.append(b); }); sh.append(it);
      if (p && HOW[p]) { const dh = el("details"), ul = el("ul", "hw"); HOW[p][1].forEach(x => ul.append(el("li", "", x))); dh.append(el("summary", "", "How do I make it?"), ul); sh.append(dh); }
      const ac = el("div", "acts"); if (M !== "snack") ac.append(bt("alt", "Give me another idea", () => { me.n = (me.n || 0) + 1; const P = M === "breakfast" ? usable(A, "p").filter(k => has(k, "b")) : order(A, "p"), C = M === "breakfast" ? usable(A, "c").filter(k => has(k, "b")) : order(A, "c"), V = order(A, "v").filter(k => M !== "breakfast" || has(k, "b")), was = ks.join(), g = (l, x) => l.length ? l[(me.n + D + x) % l.length] : null; let o; for (let z = 0; z < 9; z++) { o = fill(A, scaled(), M === "breakfast" ? .25 : .31, g(P.length ? P : order(A, "p"), z), g(C.length ? C : order(A, "c"), Math.floor((me.n + z) / 2)), g(V, z)); if (Object.keys(o).join() !== was) break; } me.o = o; me.bowl = false; me.left = false; save(); paint(); }));
      if (M === "snack") ac.append(bt("alt", me.pre ? "Something else before gym" : "Give me another snack", () => { const s = me.pre ? preGym(A, me.i + 1) : snack(A, plan.t, me.i + 1), t2 = me.twice; plan.days[D].snack = { ...s, twice: t2 }; save(); paint(); })); if (M === "breakfast" || M === "snack" && !me.pre) ac.append(bt("alt", M === "breakfast" ? "I don’t eat breakfast" : "I don’t snack", () => { plan.skip.push(M); resize(); })); sh.append(ac);
      if (D === 0 && M === "breakfast") warn(sh);
    }
    function resize() { ["breakfast", "lunch", "supper"].forEach(m => plan.days.forEach(d => { const x = d[m]; if (!x || x.ta || plan.skip.includes(m) || x.bowl) return; const g = c => Object.keys(x.o).find(k => F[k].g === c) || null; x.o = fill(A, scaled(), m === "breakfast" ? .25 : .31, g("p"), g("c"), g("v")); })); save(); paint(); }
    paint();
  }
  function scaled() { const s = { breakfast: .25, snack: .13 }, lost = (plan.skip || []).reduce((x, m) => x + (s[m] || 0), 0), k = 1 / (1 - lost); return { ...plan.t, kcal: plan.t.kcal * k, protein: plan.t.protein * k }; }
  function warn(sh) { const say = (b, t) => { const n = el("p", "nt"); n.append(el("b", "", b), t); sh.append(n); }; if (A.other) say("Your allergy, " + A.other + ". ", "I can’t check every label for that one. Read the back of every packet, and tell Kam."); else if (A.al.length) say("Your allergy. ", "I took those foods out. Still read the label, some tins and sauces hide it."); if (A.health.includes("preg")) say("Pregnant or breastfeeding. ", "We don’t cut your food now. Show this to your doctor or midwife first."); if (A.health.includes("heart")) say("Blood pressure or heart. ", "Go easy on salt, stock cubes, polony and tins. No strong coffee or pre-workout powder before you ask your doctor."); if (A.health.includes("meds")) say("Your medicine. ", "Some medicines change with food, or when you lose weight. Show this to your pharmacist or clinic."); if (A.health.includes("sugar")) say("Diabetes. ", "I’m not cutting your food here. Show this to your doctor or clinic first, more so if you take insulin or tablets, because training can drop your sugar."); }
  const list = () => basket(plan), shopNote = () => purse(A) === 0 && A.shop === "Woolworths" ? "too expensive for this week’s money. Do the main shop at Shoprite or Boxer." : SHOPS[A.shop];
  const AIS = [["fruit", "Fruit"], ["veg", "Veg"], ["meat", "Meat counter"], ["fish", "Fish"], ["fri", "Fridge"], ["bread", "Bread"], ["shelf", "Shelves"], ["frz", "Freezer"]];
  function shop() {
    const l = list(), w = purse(A), h = el("div", "hd shp"), s = el("div", "sh"), cost = l.reduce((a, x) => a + (x.cost || 0), 0), un = l.filter(x => x.cost == null), bud = A.ideas ? 0 : [1500, 3000, 6000, 10000, 0][A.money] / 4.33;
    h.append(scene("bag"), logo(), el("h1", "", "Your shop.")); const cnt = el("p"), bar = el("div", "bar"), fill2 = el("i"); bar.append(fill2); h.append(cnt, bar); const count = () => { const n = l.filter(x => have[x.k]).length; cnt.textContent = n === l.length ? "All done. Go cook 👌" : n ? n + " of " + l.length + " in the trolley" : "7 days, " + (A.people > 1 ? A.people + " people, " : "one person, ") + l.length + " things"; fill2.style.transform = "scaleX(" + n / l.length + ")"; }; count();
    const t = el("div", "tot"), tb = el("b", "", "About R" + nf(near(cost, 10))); t.append(tb, el("span", "", (un.length ? "plus " + un.length + (un.length === 1 ? " thing" : " things") + " with no price yet" : "for the week") + (bud ? cost > bud * 1.05 ? ". Your budget is about R" + nf(near(bud, 50)) + " a week." : ". Your budget is about R" + nf(near(bud, 50)) + " a week." : "."))); s.append(t); if (bud && cost > bud * 1.05 && purse(A)) { t.append(bt("go fit", "Make it fit my budget", () => { A.tight = true; const sk = plan.skip, d0 = plan.d0; plan = build(A); plan.skip = sk; plan.d0 = d0; have = {}; save(); show(1); })); } else if (bud && cost > bud * 1.05) t.append(el("span", "", "This is the cheapest week from the foods you picked."));
    AIS.forEach(([a, n]) => { const row = l.filter(x => F[x.k].ai === a); if (!row.length) return; s.append(el("h3", "ai", n)); const g = el("div", "tr"); row.forEach(x => { const f = F[x.k], b = bt(have[x.k] ? "on" : "", "", () => { have[x.k] = !have[x.k]; b.className = have[x.k] ? "on" : ""; b.setAttribute("aria-pressed", !!have[x.k]); count(); save(); }), i = el("img"), d = el("div"); i.src = "f/" + f.pic + ".webp"; i.alt = ""; b.setAttribute("aria-pressed", !!have[x.k]); d.append(el("b", "", f.n), el("span", "", x.w + (x.cost ? ", about R" + nf(x.cost) : ""))); b.append(i, d, el("i")); g.append(b); }); s.append(g); });
    const ac = el("div", "acts"), a1 = el("a", "go", "Send my list to WhatsApp"), set = () => { a1.href = "https://wa.me/?text=" + encodeURIComponent(text()); }; a1.target = "_blank"; a1.rel = "noopener"; a1.onpointerdown = a1.onfocus = set; set(); ac.append(a1, bt("alt", "Open my full report", () => show(4)), bt("alt", "Change my foods", () => { step = 6; ask(); })); s.append(ac);
    const D2 = (q, xs) => { const d = el("details", "tw"); d.append(el("summary", "", q)); xs.forEach(x => { if (Array.isArray(x)) { const p = el("p"); p.append(el("b", "", x[0] + ": "), x[1]); d.append(p); } else d.append(el("p", "", x)); }); return d; }, meatIn = l.some(x => F[x.k].ai === "meat"), fishIn = l.some(x => F[x.k].ai === "fish");
    s.append(el("h2", "sp", "Good to know"));
    s.append(D2("Where to buy it", [[A.shop, shopNote()]].concat(w === 2 ? [meatIn ? ["Steak and lamb", "a good butcher cuts it to the size you ask, 200g a piece. Woolworths if you want it packed and matured."] : null, fishIn ? ["Salmon and prawns", "Woolworths freezer, or a fish shop on a day they get stock."] : null, ["Berries, cut veg, salad", "Woolworths. It’s washed, so you’ll really eat it."], ["Yoghurt, eggs, cheese", "Checkers. Same thing, less money."]].filter(Boolean) : w === 1 ? [["Chicken, mince, eggs, dairy", "Checkers or Pick n Pay, on the card price."], ["Veg and fruit", "Food Lover’s or a street trader. Fresher and cheaper."], ["No time this week", "Woolworths cooked chicken and washed spinach."]] : [["Chicken, eggs, tins, beans, maize meal", "Shoprite or Boxer, one trip."], ["Veg and fruit", "The street trader. Go late in the day, prices drop."]])));
    s.append(D2("What to check on the label", l.filter(x => TIP[x.k]).map(x => [F[x.k].s, TIP[x.k]])));
    s.append(D2(A.cook === "no" ? "Fifteen minutes when you get home" : "Your cooking day", A.cook === "no" ? ["Boil six eggs while you unpack.", "Cut the veg now, not when you’re hungry.", "Put what’s quick at the front."] : ["Two proteins at the same time: one in the oven, one in a pot.", "One big pot of starch. In the fridge within an hour of cooking.", "Pack tomorrow’s lunch BEFORE you dish up supper.", "Cooked food keeps 3 days in the fridge. Freeze the rest, and heat it until it steams."]));
    if (w === 2) s.append(D2("Get the most out of a bigger budget", ["Spend it on protein and fresh veg first. That’s what changes your body.", "Buy steak, salmon and prawns in single portions and freeze them. Supper is ten minutes.", "Two fish suppers a week, one of them salmon or trout.", "Pay for cut and washed veg if it means you’ll eat it.", "Expensive food still counts. Nuts, avo, cheese and olive oil add up fast."]));
    else { const pc = Object.keys(F).filter(k => F[k].g === "p" && F[k].price && can(A, k)).map(k => { const f = F[k], q = f.each ? 20 / f.p : 20 / f.p * 100; return [F[k].s, "R" + Math.round(f.each ? q * f.price : f.w ? q / f.w * f.price : q * f.raw / 1000 * f.price), 0]; }).sort((a, b) => +a[1].slice(1) - +b[1].slice(1)); if (pc.length > 1) s.append(D2("Your cheapest protein", ["For about one palm, 20g of protein:"].concat(pc))); s.append(D2("How to spend less", ["Look at the price per kilo, the small numbers on the shelf label.", "Take the house brand for tins, oats, rice, beans and maize meal.", "Buy meat on special and freeze it.", "Eat before you shop."])); }
    s.append(el("p", "sm", "Prices are averages from South African shops and surveys, June to December 2026, worked out from bigger packs. Where we had none, we estimated. Your shop will differ. Oil, salt and spices are not counted.")); $.append(h, s);
  }
  const text = () => "*My KamLife shop, 7 days*" + (A.people > 1 ? " for " + A.people : "") + "\n\n" + AIS.map(([a, n]) => { const r2 = list().filter(x => F[x.k].ai === a && !have[x.k]); return r2.length ? "*" + n + "*\n" + r2.map(x => "• " + F[x.k].n + ", " + x.w).join("\n") : ""; }).filter(Boolean).join("\n\n");
  const BUD = ["under R1 500", "R1 500 to R3 000", "R3 000 to R6 000", "R6 000 to R10 000", "more than R10 000"], TIMES = ["", "once", "two or three times", "four or more times"], R0 = n => "R" + nf(near(n, 10));
  const whole = () => spend(plan, { ...A, lvl: A.tight ? 1 : 0 });
  const names = (l, all) => l.map(x => all.find(z => z[0] === x)[1]);
  const mine = () => "Hi Kam, " + (A.name ? A.name + " here. My" : "my") + " food report is ready 👌\n\n" + (A.ideas ? "I was looking for ideas." : "*Goal:* " + ({ both: "Lose fat, build muscle", lose: "Lose weight", build: "Build muscle" })[A.goal] + "\n*Me:* " + A.kg + "kg, " + A.cm + "cm, " + A.age + "\n*A day:* " + nf(plan.t.kcal) + " calories, " + plan.t.protein + "g protein\n*Training:* " + (A.gym ? A.gym + " days a week" : "not yet") + "\n*Food money:* " + BUD[A.money] + " a month, " + (A.people || 1) + (A.people > 1 ? " people" : " person") + "\n*My week costs:* about " + R0(whole())) + (A.times && A.ta.length ? "\n*Takeaways:* " + "I buy them " + TIMES[A.times] + " a week now" : "") + (A.al.length || A.other ? "\n*Allergies:* " + names(A.al, ALLERGY).concat(A.other || []).join(", ") : "") + (A.health.length ? "\n*Health:* " + names(A.health, HEALTH).join(", ") : "") + (A.more ? "\n*Not on the list:* " + A.more : "") + "\n\nTap to open my report:\n" + link();
  const BEST = () => A.ideas ? "Best choice" : A.goal === "build" ? "Best for building muscle" : A.goal === "lose" ? "Best for losing weight" : "Best for losing fat";
  const byGoal = l => l.slice().sort((x, y) => (x[0] === "Drinks") - (y[0] === "Drinks") || (x[0] === "Cake and sweets") - (y[0] === "Cake and sweets") || worth(ranked(y[0], A)[0][0], A) - worth(ranked(x[0], A)[0][0], A));
  function takeaway() {
    const h = el("div", "hd"), s = el("div", "sh"), mineT = byGoal(TA.filter(x => A.ta.includes(x[0]))), rest = byGoal(TA.filter(x => !A.ta.includes(x[0]))); h.append(scene("takeaway"), logo(), el("h1", "", "Standing there now?"), el("p", "", A.ideas ? "Tap the place. I tell you what to order." : "The best ones for your goal are at the top. Tap a place."));
    const card = x => { const d = el("details", "tw"), bad = x[1].filter(z => A.al.includes(z)); { const sm = el("summary", "tks"); sm.append(pic(TKP[x[0]]), el("span", "", x[0])); d.append(sm); } if (bad.length) d.append(el("p", "nt", "Careful. It usually has " + bad.map(z => ALLERGY.find(q => q[0] === z)[1].toLowerCase()).join(" and ") + " in it. Rather choose another place.")); else { const u = el("div", "od"); (x[0] === "Drinks" ? x[2].map(q => [q]) : ranked(x[0], A)).forEach(([q], j) => { const v = el("div"); v.append(el("b", "", q[0]), el("span", "", (j || x[0] === "Drinks" || x[0] === "Cake and sweets" ? "" : BEST() + ", ") + orderLine(q))); u.append(v); }); const a = el("p"), b = el("p"); a.append(el("b", "", "Leave: "), x[3]); b.append(el("b", "", "The trick: "), x[4]); d.append(u, a, b); } d.addEventListener("toggle", () => { if (d.open) s.querySelectorAll("details").forEach(o => { if (o !== d) o.open = false; }); }); return d; };
    if (mineT.length) { s.append(el("h2", "", "Yours")); mineT.forEach(x => s.append(card(x))); s.append(el("h2", "sp", "The rest")); } rest.forEach(x => s.append(card(x)));
    const rl = el("div", "wh"); rl.append(el("h3", "", "It works anywhere")); ["Protein first. Order the meat, then decide on the rest.", "One of these, not two: chips, bread, or a cold drink with sugar.", "Sauce on the side.", "Small or single. You can always go back, and you won’t."].forEach(x => rl.append(el("p", "", x))); s.append(rl);
    const n = el("p", "nt"); n.append(el("b", "", "The next day: "), "the scale can go up for 2 or 3 days. That’s salt and water, not fat. Your next plate is a normal plate. Don’t skip meals to make up for it."); s.append(n); if (A.al.length || A.other) s.append(el("p", "nt", "Always tell them about your allergy before you order. They fry a lot of things in the same oil.")); s.append(el("p", "sm", "Numbers are estimates. Nando’s, KFC and McDonald’s come from published figures, the rest we worked out from what’s in it. Branches and portions differ.")); $.append(h, s);
  }
  function goal() {
    const h = el("div", "hd"), s = el("div", "sh"), t = plan.t, cut = !t.safe && A.goal !== "build", wt = near(clamp(A.kg * 30, 1500, 2500), 250) / 1000, box2 = (a, l, me) => { const w = el("div", "wh" + (me ? " me" : "")); w.append(el("h3", "", a)); l.filter(Boolean).forEach(x => w.append(el("p", "", x))); s.append(w); };
    h.append(scene("goal"), logo(), el("h1", "", t.safe && !A.ideas ? "Eat well, steady." : { both: "Lose fat, build muscle.", lose: "Lose weight.", build: "Build muscle." }[A.goal]), el("p", "", A.ideas ? "The things that matter, and the things that catch people." : "Your numbers, why they work, and what catches people."));
    if (!A.ideas) { const u = el("div", "big3"); [[nf(t.kcal), "calories a day"], [t.protein + "g", "protein a day"], [String(wt).replace(".", ",") + "L", "water a day"]].forEach(([a, b]) => { const d = el("div"); d.append(el("b", "", a), b); u.append(d); }); s.append(u); }
    box2("Why it works", [A.ideas ? null : cut ? "You eat a bit less than you burn, so your body uses fat for the rest. Not starving, just less." : A.goal === "build" && !t.safe ? "You eat a little more than you burn, so there’s something to build with." : "You eat about what you burn. No cutting.", "Protein protects your muscle while the fat goes. It also keeps you full.", A.gym ? "Your " + A.gym + " gym days tell your body to KEEP the muscle. Food alone can’t do that." : "Training tells your body to keep the muscle. Start with two days when you’re ready.", "Spread it: one to two palms of protein at each meal works better than one big piece at night."], true);
    if (A.gym) box2("Food around the gym", [{ early: "Before: a banana, or nothing if your stomach says no. After: breakfast, with real protein.", mid: "Before: something small an hour before. After: your lunch.", late: "Before: something small around 4. After: supper. Eating late does not make you fat, eating too much does.", night: "Before: something small around 6. After: supper, even if it’s 9. Don’t go to bed empty after training." }[A.when], noCoffee() ? "Before you use coffee or pre-workout powder, ask your doctor or pharmacist." : A.when === "early" || A.when === "mid" ? "Pre-workout: a cup of black coffee 45 to 60 minutes before does the main job of the tub. It’s the caffeine." : "Leave coffee and pre-workout powder at night. Bad sleep makes you hungrier tomorrow.", "Protein powder is only food in a tub. Buy it if you can’t reach your protein, not because you must.", "Water: drink before, and take a bottle with you."]);
    box2("Things to look out for", ["Oil. One tablespoon is about 120 calories. Use a teaspoon, or a spray.", "Drinks. A 500ml Coke is about 210 calories and you’re still hungry.", "Mayo, atchar and sauces. One spoon, not a pour.", "“Healthy” things: granola, juice, fruit yoghurt, nuts from the packet. Good food, but easy to eat double.", "Tasting while you cook, and finishing the kids’ plates. It counts.", "Friday to Sunday. Five good days can disappear in two."]);
    box2("The scale lies sometimes", [A.sex === "f" ? "Before your period you hold water. It goes again." : null, "Salt, a late supper or a hard leg day can all push it up.", "Look at three things: the scale once a week, your waist, and how your clothes fit."]);
    box2("No structure? Start here", ["Week one: protein at every meal. Nothing else.", "Week two: add the veg, half the plate.", "Week three: take the sugar out of your drinks.", "Missed a day? The next plate is a normal plate. Don’t start over on Monday."]);
    box2("When to stop and ask", ["Dizzy, no energy, period stopped, or losing very fast: eat more and tell Kam. If it carries on, see a doctor.", "This is a guide from your coach, not medical advice."]); if (A.al.length || A.other || A.health.length) warn(s);
    s.append(el("p", "sm", "Portions and calories are estimates. Kam changes them from how your weeks go.")); $.append(h, s);
  }
  const IDX = Object.keys(F), SHK = Object.keys(SHOPS), b36 = n => Math.round(n).toString(36), HOME = "https://www.kamlife.co.za/plan/plate/";
  function link(to) {
    const a = [3, A.name || "", A.goal, A.sex, A.age, A.cm, A.kg, A.move, A.gym || 0, A.when, A.al.join("."), A.health.join("."), A.other, A.eat.map(k => b36(IDX.indexOf(k))).join("."), A.more, A.people || 1, A.ta.map(x => TA.findIndex(z => z[0] === x)).join("."), A.times || 0, A.cook, A.money, SHK.indexOf(A.shop), (A.ideas ? "1" : "0") + (plan.lvl || 0), (plan.skip || []).join("."), Math.round(plan.d0 / 6e4)].map(x => String(x == null ? "" : x).replace(/[|]/g, " "));
    const d = plan.days.map(x => ["breakfast", "lunch", "snack", "supper"].map(m => { const v = x[m]; if (!v) return ""; return (v.ta ? "T" + TA.findIndex(z => z[0] === v.ta) + "." + (v.oi || 0) : Object.keys(v.o).map(k => b36(IDX.indexOf(k)) + "-" + b36(v.o[k])).join(".")) + ":" + (v.bowl ? "b" : "") + (v.twice ? "w" : "") + (v.pre ? "p" : "") + (v.left ? "l" : ""); }).concat(x.gym || "").join(",")).join(";");
    return HOME + (to || "#r=") + btoa(String.fromCharCode(...new TextEncoder().encode(a.concat(d).join("|")))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function open(h) {
    const v = new TextDecoder().decode(Uint8Array.from(atob(h.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0))).split("|"), sp = x => x ? x.split(".") : [], n = i => +v[i]; if (v[0] !== "3" || v.length !== 25) throw new Error("old");
    A = { ...A, name: v[1], goal: v[2], sex: v[3], age: n(4), cm: n(5), kg: n(6), move: v[7], gym: n(8), when: v[9], al: sp(v[10]), health: sp(v[11]), other: v[12], eat: sp(v[13]).map(x => IDX[parseInt(x, 36)]).filter(Boolean), more: v[14], people: n(15), ta: sp(v[16]).map(x => TA[+x]).filter(Boolean).map(x => x[0]), times: n(17), cook: v[18], money: n(19), shop: SHK[n(20)] || SHK[0], ideas: v[21][0] === "1", lvl: 0 }; const lvl = +v[21][1] || 0; A.tight = lvl > 0;
    plan = { t: targets({ ...A, lvl }), lvl, skip: sp(v[22]), d0: n(23) * 6e4, days: v[24].split(";").map(x => { const c = x.split(","), d = {}; ["breakfast", "lunch", "snack", "supper"].forEach((m, i) => { if (!c[i]) return; const [b, f] = c[i].split(":"), y = { o: {} }; if (b[0] === "T") { const [t, o] = b.slice(1).split("."); y.ta = TA[+t][0]; y.oi = +o; } else b.split(".").forEach(z => { const [k, q] = z.split("-"); y.o[IDX[parseInt(k, 36)]] = parseInt(q, 36); }); if (f.includes("b")) y.bowl = true; if (f.includes("w")) y.twice = true; if (f.includes("p")) y.pre = true; if (f.includes("l")) y.left = true; d[m] = y; }); if (c[4]) d.gym = c[4]; return d; }) };
  }
  const toKam = (c, t) => { const a = el("a", c, t); a.target = "_blank"; a.rel = "noopener"; const set = () => { a.href = "https://wa.me/" + KAM + "?text=" + encodeURIComponent(mine()); }; a.onpointerdown = a.onfocus = set; set(); return a; };
  function ready() {
    $.textContent = ""; const w = el("div", "wel fin"), b = el("div", "bt"), d = plan.days[0], o = d.supper && d.supper.o && Object.keys(d.supper.o).length ? Object.keys(d.supper.o) : Object.keys(d.lunch.o); w.append(scene("kitchen", "full"), logo(), plateBox("", o)); b.append(el("h1", "", (A.name ? A.name + ", your" : "Your") + " week is ready."), el("p", "", "Send it to Kam first, so he sees your numbers, your foods and your shopping."), toKam("go", "Send it to Kam"), bt("alt", "Show me my plates", () => show(0))); w.append(b); $.append(w); top();
  }
  const order4 = d => { const l = ["breakfast", "lunch", "supper"], at = d.snack && d.snack.pre && d.gym ? l.indexOf(d.gym) : 2; l.splice(at, 0, "snack"); return l; };
  function kamNotes(s) {
    const she = A.sex === "f" ? "She" : "He", Her = A.sex === "f" ? "Her" : "His", they = A.sex === "f" ? "her" : "him", cap = money(A), cost = whole(), over = cap && cost > cap * 1.05, tk = plan.days.reduce((n, d) => n + ["lunch", "supper"].filter(m => d[m] && d[m].ta).length, 0), d = el("section", "kam"), p = (b, t) => { const x = el("p"); x.append(el("b", "", b + " "), t); d.append(x); };
    d.append(el("h2", "", "Kam, read this first"));
    if (A.al.length || A.other) p("Allergies:", names(A.al, ALLERGY).concat(A.other || []).join(", ") + "." + (A.other ? " I can’t check that last one, so you must." : " I took those foods out."));
    if (A.health.length) p("Health:", names(A.health, HEALTH).join(", ") + ". Doctor or clinic first, before " + she.toLowerCase() + " changes anything.");
    if (!A.ideas) p("What " + she.toLowerCase() + " wants:", ({ both: "lose fat and build muscle", lose: "lose weight", build: "build muscle" })[A.goal] + ". That’s about " + nf(plan.t.kcal) + " calories and " + plan.t.protein + "g protein a day.");
    if (cap) p("Money:", she + " has about " + R0(cap) + " a week. This week costs about " + R0(cost) + ". " + (!over ? "It fits." : plan.lvl === 3 ? "It’s the cheapest week I can build from the foods " + she.toLowerCase() + " picked. Ask " + they + " what " + she.toLowerCase() + " really spends, or add cheaper foods like beans, lentils, pap and chicken pieces." : "It does NOT fit."));
    if (A.times && A.ta.length) p("Takeaways:", she + " buys them " + TIMES[A.times] + " a week now. " + (tk > 1 ? "This week still has " + tk + ". That’s too many." : tk ? Her + " week has ONE, on Friday." : Her + " week has none.") + (A.times > 1 ? " Fix this first, before anything else." : ""));
    if (A.cook === "no") p("Cooking:", she + (plan.lvl > 2 ? " hardly cooks, but the cheap foods need one big pot, twice a week. Tell " + they + " that." : " hardly cooks, so most of these meals are quick."));
    if (A.more) p("Not on our list:", A.more);
    const ac = el("div", "acts"); if (over && plan.lvl !== 3 || tk > 1) ac.append(bt("go", "Fix " + (A.sex === "f" ? "her" : "his") + " week", () => { plan = build(A); A.tight = plan.lvl > 0; plan.d0 = new Date().setHours(0, 0, 0, 0); plan.skip = []; $.textContent = ""; report(); top(); }));
    else { const a = el("a", "go", "Send " + they + " this week"); a.target = "_blank"; a.rel = "noopener"; a.href = "https://wa.me/?text=" + encodeURIComponent((A.name ? A.name + ", your" : "Your") + " food for the week is ready 👌\n\n" + (A.ideas ? "" : nf(plan.t.kcal) + " calories and " + plan.t.protein + "g protein a day. About " + R0(cost) + " for the week.\n\n") + "Open it, shop from the list, and tell me on Sunday how it went.\n\n" + link("#w=")); ac.append(a); }
    d.append(ac, el("p", "sm", "Then on Sunday " + she.toLowerCase() + " sends you " + Her.toLowerCase() + " weight and how it went. Change ONE thing for the next week.")); s.append(d);
  }
  function herWeek(s) {
    const d = el("section", "kam"), p = (b, t) => { const x = el("p"); x.append(el("b", "", b + " "), t); d.append(x); }, i = plan.days.findIndex(x => ["lunch", "supper"].some(m => x[m] && x[m].ta)), v = i < 0 ? null : ["lunch", "supper"].map(m => plan.days[i][m]).find(x => x && x.ta);
    d.append(el("h2", "", "Do this, in this order")); p("1. Shop once.", A.ideas ? "Only what’s on your list." : "Only what’s on your list, about " + R0(whole()) + (v ? " with your takeaway" : "") + ".");
    if (A.cook === "daily") p("2. Cook supper.", "Make enough for tomorrow’s lunch."); else p("2. Cook twice.", "One big pot today, one in the middle of the week."); p("3. Eat your plates.", "Don’t like something? Tap Swap. Don’t skip it."); if (v) p("4. One takeaway.", dayOf(i).toLocaleDateString("en-ZA", { weekday: "long" }) + ", " + v.ta + ". " + TAN(v.ta)[2][v.oi || 0][0] + "."); else p("4. No takeaways this week.", "If you get stuck, look at Eat out before you order.");
    p("5. Sunday, tell Kam.", "Your weight and how the week went. That’s how he fixes the next one."); const a = el("a", "alt", "Tell Kam how my week went"); a.target = "_blank"; a.rel = "noopener"; a.href = "https://wa.me/" + KAM + "?text=" + encodeURIComponent("Hi Kam, " + (A.name ? A.name + " here. " : "") + "My week is done 👌\n\nMy weight now: \nDays I ate my plates: \nTakeaways I bought: \nThe hard part: "); const ac = el("div", "acts"); ac.append(a); d.append(ac); s.append(d);
  }
  function report() {
    const h = el("div", "hd rp"), s = el("div", "sh rep"), t = plan.t, sec = (n, f) => { if (f) { const d = el("details", "tw fold"); d.append(el("summary", "", n)); s.append(d); return d; } const d = el("section"); d.append(el("h2", "", n)); s.append(d); return d; }, line = (d, a, b) => { const p = el("p"); p.append(el("b", "", a + ": "), b); d.append(p); }, cost = list().reduce((a, x) => a + (x.cost || 0), 0), goalN = { both: "Lose fat, build muscle", lose: "Lose weight", build: "Build muscle" }[A.goal];
    h.append(scene("bag"), logo(), el("h1", "", (A.name ? A.name + "’s" : view === "kam" ? A.sex === "f" ? "Her" : "His" : "Your") + (A.name || view === "kam" ? " food report." : " food week.")), el("p", "", dayOf(0).toLocaleDateString("en-ZA", { day: "numeric", month: "long" }) + " to " + dayOf(6).toLocaleDateString("en-ZA", { day: "numeric", month: "long" })));
    if (view === "kam") kamNotes(s); else herWeek(s); if (view !== "kam" && (A.health.length || A.al.length || A.other)) { const d = sec("Be careful"); d.className = "alert"; if (A.al.length || A.other) line(d, "Allergies", A.al.map(x => ALLERGY.find(z => z[0] === x)[1]).concat(A.other || []).join(", ")); if (A.health.length) line(d, "Health", A.health.map(x => HEALTH.find(z => z[0] === x)[1]).join(", ") + ". Doctor or clinic first."); }
    if (!A.ideas) { const d = sec("The numbers"), u = el("div", "big3"); [[nf(t.kcal), "calories a day"], [t.protein + "g", "protein a day"], [R0(whole()), "for 7 days"]].forEach(([a, b]) => { const x = el("div"); x.append(el("b", "", a), b); u.append(x); }); d.append(u); line(d, "Goal", goalN); line(d, "Body", (A.sex === "f" ? "Woman" : "Man") + ", " + A.age + ", " + A.kg + "kg, " + A.cm + "cm"); line(d, "Training", A.gym ? A.gym + " days a week, " + { early: "early morning", mid: "around lunch", late: "after work", night: "after 7 at night" }[A.when] : "not yet"); line(d, "Food money", BUD[A.money] + " a month, " + A.people + (A.people > 1 ? " people, " : " person, ") + A.shop); line(d, "Cooking", { batch: "twice a week", daily: "most days", no: "hardly cooks" }[A.cook]); if (A.times) line(d, "Takeaways", A.ta.join(", ") + ", " + TIMES[A.times] + " a week now"); }
    if (view === "kam") { const d = sec("Foods " + (A.sex === "f" ? "she" : "he") + " picked", 1); GR.forEach(([n, g]) => { const l = A.eat.filter(k => F[k].grp === g); if (l.length) line(d, n, l.map((k, i) => i ? LOW(F[k].s) : F[k].s).join(", ")); }); }
    { const d = sec("What to eat, day by day", 1); plan.days.forEach((x, i) => { const c = el("div", "rd"), [k, p] = dayTotal(i); c.append(el("h3", "", dayOf(i).toLocaleDateString("en-ZA", { weekday: "long" }) + (x.gym ? ", gym day" : ""))); if (!A.ideas) c.append(el("p", "kc", nf(near(k, 10)) + " calories, " + Math.round(p) + "g protein")); order4(x).forEach(m => { const v = x[m]; if (!v || plan.skip.includes(m) && !v.pre) return; const row = el("div", "rm"), im = el("div", "ri"), tx = el("div"), ks = Object.keys(v.o); if (v.ta) im.append(pic(TKP[v.ta])); else ks.slice(0, 3).forEach(q => im.append(pic(F[q].pic))); tx.append(el("b", "", v.pre ? "Before gym" : MN[m] + (x.gym === m ? ", after gym" : "")), el("span", "", v.ta ? v.ta + ": " + TAN(v.ta)[2][v.oi || 0][0] : ks.map(q => q === "eggs" ? amount(q, v.o[q]) : LOW(F[q].s) + " (" + (F[q].g === "v" ? "half the plate" : amount(q, v.o[q])) + ")").join(", ") + (v.twice ? ". Have it twice" : ""))); row.append(im, tx); c.append(row); }); d.append(c); }); }
    { const d = sec("What to buy, and how", 1); d.append(el("p", "", "About " + R0(cost) + " for " + (A.people > 1 ? A.people + " people" : "one person") + (whole() - cost > 5 ? ", and about " + R0(whole() - cost) + " for takeaways" : "") + ".")); AIS.forEach(([a, n]) => { const l = list().filter(x => F[x.k].ai === a); if (!l.length) return; d.append(el("h3", "", n)); l.forEach(x => { const f = F[x.k], row = el("div", "rb"), tx = el("div"); tx.append(el("b", "", f.n)); if (TIP[x.k]) tx.append(el("span", "", TIP[x.k])); const am = el("em", "", x.w); if (x.cost) am.append(el("small", "", "R" + nf(x.cost))); row.append(pic(f.pic), tx, am); d.append(row); }); }); }
    { const d = sec("Where to buy it", 1), w = purse(A); line(d, A.shop, shopNote()); (w === 2 ? [["Steak and lamb", "a good butcher cuts it to 200g a piece."], ["Fish, berries, cut veg", "Woolworths."], ["Yoghurt, eggs, cheese", "Checkers. Same thing, less money."]] : w === 1 ? [["Chicken, mince, eggs, dairy", "Checkers or Pick n Pay, on the card price."], ["Veg and fruit", "Food Lover’s or a street trader."]] : [["Chicken, eggs, tins, beans, maize meal", "Shoprite or Boxer, one trip."], ["Veg and fruit", "the street trader, late in the day."]]).forEach(([a, b]) => line(d, a, b)); }
    { const d = sec("How to cook it", 1), ps = [...new Set(plan.days.flatMap(x => ["breakfast", "lunch", "supper"].flatMap(m => x[m] ? Object.keys(x[m].o) : [])))].filter(k => HOW[k]), seen = new Set(); ps.forEach(k => { if (seen.has(HOW[k])) return; seen.add(HOW[k]); line(d, F[k].s, HOW[k][0] + " " + HOW[k][1].join(" ")); }); line(d, "Cooking day", "two proteins at once, one big pot of starch, into the fridge within an hour. It keeps 3 days."); }
    if (A.gym) { const d = sec("Around the gym", 1); d.append(el("p", "", { early: "Before: a banana, or nothing if your stomach says no. After: breakfast, with real protein.", mid: "Before: something small an hour before. After: lunch.", late: "Before: something small around 4. After: supper.", night: "Before: something small around 6. After: supper, even if it’s 9." }[A.when]), el("p", "", noCoffee() ? "No coffee or pre-workout powder before you ask your doctor or pharmacist." : A.when === "early" || A.when === "mid" ? "Pre-workout: a cup of black coffee 45 to 60 minutes before." : "Leave coffee and pre-workout powder at night. Sleep does more.")); }
    if (A.ta.length) { const d = sec("When you buy takeaways", 1); A.ta.forEach(n => { const x = TAN(n); if (x[1].some(z => A.al.includes(z))) return line(d, n, "careful, it usually has something you’re allergic to."); line(d, n, ranked(n, A).slice(0, 2).map(([q]) => q[0] + (A.ideas ? "" : " (" + q[1] + " calories)")).join(", or ") + ". Leave: " + x[3]); }); }
    { const d = sec("Look out for these", 1); ["Oil: one tablespoon is about 120 calories. Use a teaspoon.", "Drinks: a 500ml Coke is about 210 calories and you’re still hungry.", "Sauces, mayo and atchar: one spoon.", "Salt, a late supper or a hard leg day push the scale up. That’s water, not fat.", "Dizzy, no energy, or losing very fast: eat more, and tell Kam."].forEach(x => d.append(el("p", "", x))); d.append(el("p", "sm", "Suggestions from your coach, not rules and not medical advice. Calories and prices are estimates.")); }
    const ac = el("div", "acts"); if (!view) ac.append(toKam("go", "Send it to Kam")); if (view === "her") ac.append(bt("go", "Open my plates", () => { view = false; $.className = ""; have = {}; save(); try { history.replaceState(null, "", location.pathname); } catch (e) {} D = clamp(todayAt(), 0, 6); show(0); })); ac.append(bt("alt", "Save it as a PDF", () => { s.querySelectorAll("details").forEach(x => { x.open = true; }); window.print(); })); s.append(ac); $.append(h, s);
  }
  let view = false; const inn = location.hash.match(/^#([rw])=([\w-]+)/);
  if (inn) { try { open(inn[2]); view = inn[1] === "r" ? "kam" : "her"; } catch (e) { view = false; } }
  const old = view ? null : mem.get(); if (view) { $.textContent = ""; $.className = "ro"; report(); }
  else if (old && old.v === 4 && old.plan && old.A && old.plan.days) { A = { ...A, ...old.A }; plan = old.plan; have = old.have || {}; if (todayAt() > 6 || todayAt() < 0 || plan.lvl == null) { const sk = plan.skip; plan = build(A); A.tight = plan.lvl > 0; plan.d0 = new Date().setHours(0, 0, 0, 0); plan.skip = sk; have = {}; save(); } D = todayAt(); show(0); } else welcome();
  window.KLPLATE = { build, spend, money, targets, basket, F, can, forMe, link, open, purse, set: a => { A = { ...A, ...a }; }, TA };
})();
