"use strict";
(function (root) {
  const S = {
    hip: { m: "Glutes", feel: "Your glutes, at the top.", re: /hip thrust|glute bridge|pull through/i },
    split: { m: "Quads and glutes", feel: "Your front leg does the work.", re: /split squat|step-up/i },
    press: { m: "Quads and glutes", feel: "The front of your thighs and your glutes.", re: /leg press$|leg press \(|goblet|hack squat|front squat|bodyweight squat/i },
    rdl: { m: "Hamstrings", feel: "A big stretch at the back of your thighs.", re: /romanian/i },
    curl: { m: "Hamstrings", feel: "The back of your thighs.", re: /leg curl/i },
    ext: { m: "Quads", feel: "The front of your thighs.", re: /leg extension|lunge/i },
    calf: { m: "Calves", feel: "Your calves, all the way up.", sets: 4, re: /calf/i },
    kick: { m: "Glutes", feel: "One glute at a time.", re: /kickback/i },
    ohp: { m: "Shoulders", feel: "The front and side of your shoulders.", re: /shoulder press|upright row|pike/i },
    side: { m: "Shoulders", feel: "The side of your shoulders.", re: /lateral raise/i },
    rear: { m: "Shoulders", feel: "The back of your shoulders.", re: /rear delt|face pull|pull-apart/i },
    chest: { m: "Chest", feel: "Your chest pushing.", re: /chest press|floor press|incline push/i },
    fly: { m: "Chest", feel: "A stretch, then a squeeze across your chest.", re: /pec|fly/i },
    row: { m: "Back", feel: "Between your shoulder blades.", re: /upper back row|bent-over|wide-grip/i },
    pull: { m: "Back", feel: "The sides of your back pulling down.", re: /pulldown/i },
    lat: { m: "Back", feel: "The sides of your back.", re: /row/i },
    bi: { m: "Biceps", feel: "The front of your arms.", re: /biceps|hammer|curl/i },
    tri: { m: "Triceps", feel: "The back of your arms.", re: /triceps|pushdown/i },
    abs: { m: "Abs", feel: "Your tummy, not your neck.", re: /crunch|leg raise/i }
  };
  const H = {
    hip: ["Upper back supported, feet flat, shins straight up at the top.", "Drive through your heels and lift your hips.", "Squeeze HARD for one second, then lower slowly."],
    split: ["Back foot up, front foot a big step forward.", "Drop straight down until your front thigh is flat.", "Push through your front heel to stand."],
    press: ["Hold the weight at your chest, feet shoulder-width.", "Sit down between your knees, chest TALL.", "Push the floor away and stand up."],
    rdl: ["Weight against your thighs, soft knees.", "Push your hips BACK and slide the weight down your legs.", "Stop when your hamstrings are tight. Stand tall and squeeze."],
    curl: ["Pad just above your heels.", "Pull your heels to your bum.", "Hold one second, then let it back SLOWLY."],
    ext: ["Knees in line with the machine’s hinge.", "Straighten your legs fully.", "Hold one second, then lower slowly."],
    lunge: ["Stand tall, step one foot back.", "Drop your back knee towards the floor.", "Push through your front heel to come up."],
    calf: ["Balls of your feet on the edge, heels low.", "Go up as HIGH as you can.", "Hold one second, then sink into the stretch."],
    kick: ["Cuff on your ankle, lean forward slightly.", "Push your heel back and up.", "Squeeze, then bring it back under control."],
    chest: ["Hands at chest height, shoulders back.", "Push until your arms are almost straight.", "Come back slowly until you feel the stretch."],
    push: ["Hands a bit wider than your shoulders, body straight.", "Lower your chest until it almost touches.", "Push away and keep your tummy tight."],
    fly: ["Soft elbows, chest tall.", "Bring your hands together like a hug.", "Open slowly until you feel the stretch."],
    row: ["Chest tall, wide grip.", "Pull to your chest with your elbows OUT.", "Squeeze your shoulder blades, then stretch forward."],
    bend: ["Hips back, back flat, weight hanging.", "Pull your elbows up and back.", "Squeeze your shoulder blades, then lower slowly."],
    lat: ["Chest tall, close grip.", "Pull to your waist with your elbows TUCKED in.", "Stretch all the way forward."],
    one: ["One hand on a chair, back flat.", "Pull the weight to your hip, not your chest.", "Lower until your arm is long. Do both sides."],
    pull: ["Grip just wider than your shoulders.", "Pull to your upper chest, elbows down.", "Let it up slowly until your arms are long."],
    ohp: ["Weights at ear height, tummy tight.", "Push straight up.", "Lower slowly back to your ears."],
    pike: ["Hands on the floor, hips HIGH, like an upside-down V.", "Lower the top of your head towards the floor.", "Push back up."],
    up: ["Stand tall, hands close together.", "Pull your elbows up to shoulder height.", "Lower slowly."],
    side: ["Stand tall, soft elbows.", "Lift out to the side, up to shoulder height.", "Lower slowly. Don’t swing."],
    rear: ["Soft elbows, chest proud.", "Open your arms wide.", "Come back slowly."],
    bi: ["Elbows pinned to your sides.", "Curl all the way up.", "Lower for a slow count of two."],
    tri: ["Elbows pinned to your sides.", "Push down until your arms are straight.", "Come up slowly to 90 degrees."],
    front: ["Stand tall, soft elbows, tummy tight.", "Lift straight in front, up to shoulder height.", "Lower slowly. Don’t swing."],
    over: ["Weight behind your head, elbows pointing forward.", "Straighten your arms up.", "Lower slowly until you feel the stretch."]
  };
  const NO = { hip: "Don’t arch your lower back to get higher.", split: "Don’t push off your back foot.", press: "Don’t let your knees cave in.", rdl: "Don’t turn it into a squat. Your knees hardly move.", curl: "Don’t let the weight drop back.", ext: "Don’t swing the weight.", calf: "Don’t bounce.", kick: "Don’t arch your back to kick higher.", chest: "Don’t let your shoulders roll forward.", fly: "Don’t turn it into a press.", row: "Don’t lean back to pull.", pull: "Don’t pull behind your neck.", lat: "Don’t shrug your shoulders.", ohp: "Don’t arch your back.", side: "Too heavy if you have to swing.", rear: "Don’t pull with your neck.", bi: "Don’t swing your body.", tri: "Don’t let your elbows drift.", abs: "Don’t let your lower back lift off the floor." };
  const TELL = {
    hipthrust: ["Upper back on the bench, bar across your hips, feet flat.", "Drive through your heels and lift your hips.", "Squeeze HARD for one second, then lower slowly."],
    hipthrustdb: ["Upper back on the bench, dumbbell on your hips, feet flat.", "Drive through your heels and lift your hips.", "Squeeze HARD for one second, then lower slowly."],
    split: ["Back foot up, front foot a big step forward.", "Drop straight down until your front thigh is flat.", "Push through your front heel. Finish one leg, then swap."],
    splitchair: ["Back foot on the chair, front foot a big step forward.", "Drop straight down until your front thigh is flat.", "Push through your front heel. Finish one leg, then swap."],
    lunge: ["Stand tall, step one foot back.", "Drop your back knee towards the floor.", "Push through your front heel to come up. Do both legs."],
    lungedb: ["Stand tall, a dumbbell in each hand, step one foot back.", "Drop your back knee towards the floor.", "Push through your front heel to come up. Do both legs."],
    hack: ["Back flat on the pad, shoulders under the pads, feet a bit forward.", "Sit down slowly until your thighs are flat.", "Drive up through your whole foot. Don’t lock your knees."],
    cablesquat: ["Low pulley. Hold the handle at your chest, feet shoulder-width.", "Sit down between your knees, chest TALL.", "Push the floor away and stand up."],
    frontsquat: ["Dumbbells on your shoulders, elbows UP, feet shoulder-width.", "Sit down between your knees, chest TALL.", "Push the floor away and stand up."],
    rdlcable: ["Low pulley, bar against your thighs, soft knees.", "Push your hips BACK and slide the bar down your legs.", "Stop when your hamstrings are tight. Stand tall and squeeze."],
    rdlband: ["Stand on the band, hands at your thighs, soft knees.", "Push your hips BACK and let your hands go down your legs.", "Stop when your hamstrings are tight. Stand tall and squeeze."],
    legcurl: ["Sit back, legs long, pad just above your heels.", "Pull your heels down and back, under the seat.", "Hold one second, then let it back SLOWLY."],
    lyingcurl: ["Face down, knees just off the edge, pad just above your heels.", "Pull your heels to your bum. Hips stay DOWN.", "Hold one second, then let it back SLOWLY."],
    legext: ["Back against the seat, pad on your shins, knees in line with the hinge.", "Straighten your legs fully.", "Hold one second, then lower slowly."],
    calf: ["Balls of your feet on the edge, heels low. Hold on to something.", "Go up as HIGH as you can.", "Hold one second, then sink into the stretch."],
    kickback: ["Low pulley, cuff on your ankle. Hold the machine, lean forward a little.", "Push your heel back and up.", "Squeeze, then bring it back slowly. Finish one leg, then swap."],
    floorpress: ["On your back, knees bent, dumbbells above your chest.", "Lower until your elbows touch the floor.", "Push back up until your arms are almost straight."],
    bandrow: ["Sit tall, legs long, band around your feet.", "Pull to your chest with your elbows OUT.", "Squeeze your shoulder blades, then stretch forward."],
    bandrowclose: ["Sit tall, legs long, band around your feet.", "Pull to your waist with your elbows TUCKED in.", "Squeeze, then stretch all the way forward."],
    bandpull: ["Band over the top of a CLOSED door. Pull it once to check it holds.", "Pull down to your upper chest, elbows down.", "Let it up slowly until your arms are long."],
    pushdownband: ["Band over the top of a CLOSED door. Pull it once to check it holds.", "Elbows pinned. Push down until your arms are straight.", "Come up slowly to 90 degrees."],
    shoulderpress: ["Back against the pad, handles at ear height, tummy tight.", "Push straight up.", "Lower slowly back to your ears."],
    upright: ["Low pulley. Stand tall, hands close together on the bar.", "Pull your elbows up to shoulder height.", "Lower slowly."],
    lateralcable: ["Low pulley. Stand side-on, take the handle in your far hand.", "Lift out to the side, up to shoulder height. Soft elbow.", "Lower slowly. Finish one arm, then swap."],
    lateralband: ["Stand on the band, one end in each hand.", "Lift out to the side, up to shoulder height.", "Lower slowly. Don’t swing."],
    rearfly: ["Sit facing the pad, chest against it, arms in front.", "Open your arms wide with soft elbows.", "Come back slowly."],
    rearflydb: ["Hips back, back flat, dumbbells hanging under your chest.", "Open your arms wide with soft elbows.", "Come back slowly. Your back stays still."],
    rearflybottle: ["Hips back, back flat, bottles hanging under your chest.", "Open your arms wide with soft elbows.", "Come back slowly. Your back stays still."],
    pullapart: ["Stand tall, band in front of your chest, arms long.", "Pull it apart until your arms are open wide.", "Come back slowly."],
    hammer: ["Thumbs UP, elbows pinned to your sides.", "Curl all the way up.", "Lower for a slow count of two."],
    hammerbottle: ["Thumbs UP, elbows pinned to your sides.", "Curl all the way up.", "Lower for a slow count of two."],
    curlcable: ["Low pulley, palms up, elbows pinned to your sides.", "Curl all the way up.", "Lower for a slow count of two."],
    curlband: ["Stand on the band, palms up, elbows pinned to your sides.", "Curl all the way up.", "Lower for a slow count of two."],
    pushdown: ["High pulley, stand close, elbows pinned to your sides.", "Push down until your arms are straight.", "Come up slowly to 90 degrees."],
    ropepush: ["High pulley, a rope end in each hand, elbows pinned.", "Push down until your arms are straight.", "Come up slowly to 90 degrees."],
    ropeover: ["Back to the machine, rope behind your head, one foot forward.", "Elbows point forward. Straighten your arms up.", "Lower slowly until you feel the stretch."],
    pulldown: ["Pad tight on your thighs, grip just wider than your shoulders.", "Pull to your upper chest, elbows down.", "Let it up slowly until your arms are long."]
  };
  const V = [
    ["hip", "g", "Hip thrust", "hipthrust"], ["hip", "d", "Dumbbell hip thrust", "hipthrustdb"], ["hip", "m", "Cable pull-through", "pullthrough", ["Back to the pulley, cable between your legs.", "Push your hips back until your hamstrings stretch.", "Drive your hips forward and squeeze HARD."]], ["hip", "n", "Single-leg glute bridge", "bridge", ["On your back, one foot flat, other leg up.", "Drive through your heel and lift your hips.", "Squeeze for one second. Do both sides."]],
    ["split", "g", "Bulgarian split squat", "split"], ["split", "d", "Dumbbell split squat", "split"], ["split", "n", "Chair split squat", "splitchair"], ["split", "d", "Step-up", "stepup", ["Whole foot on the step.", "Push through that heel and stand all the way up.", "Step down slowly. Finish one side first."]],
    ["press", "g", "Leg press", "legpress", ["Feet shoulder-width, middle of the plate. Bum stays down.", "Lower until your knees are at 90 degrees or just past.", "Push through your HEELS. Stop before your knees lock."]], ["press", "g", "Hack squat", "hack", ["Back flat on the pad, feet a bit forward.", "Sit down slowly.", "Drive up through your whole foot."]], ["press", "m", "Cable goblet squat", "cablesquat"], ["press", "d", "Goblet squat", "goblet"], ["press", "d", "Dumbbell front squat", "frontsquat"], ["press", "n", "Squat, three seconds down", "squat", ["Feet shoulder-width, arms out in front.", "Count THREE seconds down, chest tall.", "Stand up fast. Wear your backpack when it gets easy."]],
    ["rdl", "gd", "Dumbbell Romanian deadlift", "rdl"], ["rdl", "m", "Cable Romanian deadlift", "rdlcable"], ["rdl", "b", "Band Romanian deadlift", "rdlband"], ["rdl", "n", "Backpack Romanian deadlift", "rdlbag"],
    ["curl", "g", "Leg curl", "legcurl"], ["curl", "m", "Leg curl", "lyingcurl"], ["curl", "n", "Towel leg curl", "towelcurl", ["On your back, heels on a towel, smooth floor.", "Hips UP, slide your heels out slowly.", "Pull them back in. Hips stay high."]], ["curl", "n", "One-leg towel curl, harder", "towelcurl1", ["Same set-up, but one foot in the air.", "Slide your heel out slowly, hips UP.", "Pull it back in. Do both sides."]],
    ["ext", "g", "Leg extension", "legext"], ["ext", "m", "Leg extension", "legext"], ["ext", "d", "Dumbbell reverse lunge", "lungedb", H.lunge], ["ext", "n", "Reverse lunge", "lunge", H.lunge],
    ["calf", "g", "Calf raise on the leg press", "calfpress"], ["calf", "d", "Dumbbell calf raise", "calfdb"], ["calf", "mn", "Standing calf raise on a step", "calf"],
    ["kick", "gm", "Cable glute kickback", "kickback"], ["kick", "n", "Single-leg glute bridge", "bridge", ["On your back, one foot flat, other leg up.", "Drive through your heel and lift your hips.", "Squeeze for one second. Do both sides."]],
    ["chest", "g", "Machine chest press", "chestpress"], ["chest", "m", "Seated chest press", "chestpress"], ["chest", "d", "Dumbbell floor press", "floorpress"], ["chest", "n", "Push-up on a table", "pushtable", H.push],
    ["fly", "g", "Pec deck", "pecdeck"], ["fly", "m", "Butterfly", "pecdeck"], ["fly", "n", "Push-up on a chair", "pushchair", H.push],
    ["row", "g", "Upper back row", "rowwide"], ["row", "m", "Seated row, wide bar", "rowwide"], ["row", "d", "Bent-over dumbbell row", "bentrow", H.bend], ["row", "b", "Band row", "bandrow"], ["row", "n", "Backpack row", "bagrow", H.bend],
    ["pull", "g", "Lat pulldown", "pulldown"], ["pull", "m", "Lat pulldown", "pulldown"], ["pull", "b", "Band pulldown", "bandpull"], ["pull", "d", "One-arm dumbbell row", "onearm", H.one], ["pull", "n", "One-arm backpack row", "onearmbag", H.one],
    ["lat", "g", "Close-grip row", "rowclose"], ["lat", "m", "Seated row, close grip", "rowclose"], ["lat", "d", "One-arm dumbbell row", "onearm", H.one], ["lat", "b", "Band row, elbows tucked", "bandrowclose"], ["lat", "n", "Backpack row, elbows tucked", "bagrowclose", ["Hips back, back flat, backpack hanging.", "Pull it to your waist with your elbows TUCKED in.", "Squeeze, then lower slowly."]],
    ["ohp", "g", "Machine shoulder press", "shoulderpress"], ["ohp", "d", "Dumbbell shoulder press", "dbpress"], ["ohp", "m", "Cable upright row", "upright", H.up], ["ohp", "n", "Pike push-up, harder", "pike", H.pike],
    ["side", "gm", "Cable lateral raise", "lateralcable"], ["side", "d", "Dumbbell lateral raise", "lateral"], ["side", "b", "Band lateral raise", "lateralband"], ["side", "n", "Lateral raise with 2L bottles", "lateralbottle"],
    ["rear", "g", "Rear delt fly", "rearfly"], ["rear", "m", "Face pull", "facepull", ["Rope on the top pulley, step back.", "Pull to your FACE, elbows high.", "Squeeze your shoulder blades, then back slowly."]], ["rear", "d", "Dumbbell rear delt fly", "rearflydb"], ["rear", "b", "Band pull-apart", "pullapart"], ["rear", "n", "Rear delt fly with 2L bottles", "rearflybottle"],
    ["bi", "g", "Cable curl", "curlcable"], ["bi", "m", "Cable curl", "curlcable"], ["bi", "d", "Dumbbell curl", "curldb"], ["bi", "d", "Hammer curl", "hammer"], ["bi", "b", "Band curl", "curlband"], ["bi", "n", "Backpack curl", "curlbag"],
    ["tri", "g", "Triceps pushdown", "pushdown"], ["tri", "m", "Triceps pushdown", "pushdown"], ["tri", "d", "Overhead dumbbell extension", "overhead", H.over], ["tri", "b", "Band pushdown", "pushdownband"], ["tri", "n", "Close-hands push-up", "pushclose", ["Hands close together, on your knees if you need to.", "Lower with your elbows TUCKED in.", "Push up and squeeze the back of your arms."]],
    ["pull", "d", "Dumbbell pullover", "pullover", ["On your back, dumbbells over your chest.", "Lower them behind your head, arms almost straight.", "Pull back over your chest."]], ["ohp", "n", "Backpack shoulder press", "ohpbag", ["Hold the bag by its sides, at your chest.", "Push straight up.", "Lower slowly back to your chest."]],
    ["abs", "gmdbn", "Lying leg raise", "legraise", ["Lie flat, hands next to you, lower back pressed DOWN.", "Lift both legs together until they’re above your hips.", "Three seconds down. Stop before your heels touch the floor."]], ["abs", "gmdbn", "Crunch", "crunch", ["On your back, knees bent, hands on your thighs.", "Curl your ribs towards your hips until your hands reach your knees.", "Squeeze for one second, then down SLOWLY."]],
    ["curl", "g", "Lying leg curl", "lyingcurl", ["Face down, knees just off the edge, pad just above your heels.", "Pull your heels to your bum. Hips stay DOWN.", "Hold one second, then let it back SLOWLY."], 1],
    ["chest", "g", "Lying chest press", "benchpress", ["Flat on your back, handles level with your chest.", "Push until your arms are almost straight.", "Come back slowly until you feel the stretch."], 1],
    ["fly", "g", "Cable fly", "cablefly", ["Stand between the cables, one step forward, soft elbows.", "Bring your hands together like a hug.", "Open slowly until you feel the stretch."], 1],
    ["lat", "gm", "Cable row, sitting on the floor", "rowfloor", ["Sit tall, feet against the machine, knees soft.", "Pull to your waist with your elbows TUCKED in.", "Stretch all the way forward."], 1],
    ["press", "gd", "Barbell squat", "bbsquat", ["Bar on your upper back, not on your neck. Feet shoulder-width.", "Sit down between your knees, chest TALL.", "Push the floor away and stand up."], 1], ["press", "gd", "Dumbbell sumo squat", "sumodb", ["Feet wide, toes out, one dumbbell between your legs.", "Drop straight down, knees over your toes.", "Push the floor away and squeeze at the top."], 1], ["press", "n", "Sumo squat, three seconds down", "sumo", ["Feet wide, toes out.", "Count THREE seconds down, knees over your toes.", "Stand up fast and squeeze."], 1],
    ["rdl", "gd", "Barbell Romanian deadlift", "bbrdl", 0, 1], ["hip", "n", "Glute bridge", "bridge2", ["On your back, feet flat and close to your bum.", "Drive through your heels and lift your hips.", "Squeeze HARD for two seconds, then lower slowly."], 1], ["kick", "n", "Kick back on hands and knees", "donkey", ["Hands under your shoulders, knees under your hips.", "Knee stays bent. Push your heel to the ceiling.", "Squeeze at the top, then down slowly. Do both sides."], 1], ["calf", "gmdbn", "One-leg calf raise", "calf1", ["Ball of one foot on the edge, the other foot in the air.", "Go up as HIGH as you can.", "Hold one second, then sink into the stretch. Do both sides."], 1],
    ["chest", "gd", "Dumbbell bench press", "benchdb", ["Flat on the bench, feet on the floor.", "Push until your arms are almost straight.", "Come back slowly until you feel the stretch."], 1], ["chest", "gd", "Barbell bench press", "bbpress", ["Flat on the bench, shoulders back. Somebody close by if it’s heavy.", "Bar down slowly to the middle of your chest.", "Push straight up."], 1], ["chest", "n", "Push-up on the floor", "pushfloor", H.push, 1], ["fly", "gd", "Dumbbell chest fly", "flydb", ["Flat on the bench, dumbbells above your chest.", "Open wide with soft elbows until you feel the stretch.", "Close them like a hug and squeeze."], 1],
    ["row", "gd", "Barbell row", "bbrow", H.bend, 1], ["row", "n", "Bent-over row with 2L bottles", "rowbottle", H.bend, 1], ["pull", "gm", "Straight-arm pulldown", "straightarm", ["High pulley, one step back, lean forward a little.", "Arms long. Pull the bar down to your thighs.", "Back up slowly until you feel the stretch."], 1],
    ["ohp", "gd", "Barbell shoulder press", "bbohp", ["Bar at your collarbones, tummy tight.", "Push straight up.", "Lower slowly back to your collarbones."], 1], ["ohp", "n", "Shoulder press with 2L bottles", "pressbottle", 0, 1],
    ["bi", "gm", "Rope hammer curl", "ropecurl", ["Rope on the low pulley, thumbs up.", "Elbows PINNED. Curl all the way up.", "Lower for a slow count of two."], 1], ["bi", "gd", "Barbell curl", "bbcurl", 0, 1], ["bi", "gd", "Dumbbell curl, one arm at a time", "curlalt", ["A dumbbell in each hand, elbows pinned.", "Curl one all the way up, then the other.", "Lower for a slow count of two."], 1], ["bi", "n", "Curl with 2L bottles", "curlbottle", 0, 1], ["bi", "n", "Hammer curl with 2L bottles", "hammerbottle", 0, 1],
    ["tri", "gm", "Rope pushdown", "ropepush", 0, 1], ["tri", "gm", "Overhead rope extension", "ropeover", H.over, 1], ["tri", "gd", "Lying dumbbell extension", "lyingext", ["On your back, dumbbells up, elbows to the ceiling.", "Lower them next to your ears. Elbows stay STILL.", "Straighten your arms and squeeze."], 1], ["tri", "gd", "Dumbbell triceps kickback", "trikick", ["Hips back, back flat, elbows high next to your body.", "Straighten your arms back and squeeze.", "Come back slowly. Only your hands move."], 1], ["tri", "n", "Backpack overhead extension", "overbag", H.over, 1],
    ["calf", "mdbn", "Calf raise on the floor", "calffloor", ["Stand tall, feet under your hips.", "Go up as HIGH as you can.", "Hold TWO seconds, then down slowly."], 1], ["lat", "d", "Dumbbell row, elbows tucked", "bentrowclose", ["Hips back, back flat, palms facing each other.", "Pull to your waist with your elbows TUCKED in.", "Squeeze, then lower slowly."], 1], ["pull", "gm", "Lat pulldown, close grip", "pulldownclose", ["Hands close, palms facing you.", "Pull to your upper chest, elbows down.", "Let it up slowly until your arms are long."], 1], ["pull", "n", "Backpack pullover", "pulloverbag", ["On your back, bag over your chest, hands on its sides.", "Lower it behind your head, arms almost straight.", "Pull back over your chest."], 1],
    ["ohp", "d", "Dumbbell upright row", "uprightdb", ["Dumbbells against your thighs, palms facing you.", "Pull your elbows up to shoulder height.", "Lower slowly."], 1], ["ohp", "n", "Backpack upright row", "uprightbag", ["Both hands on the top handle.", "Pull your elbows up to shoulder height.", "Lower slowly."], 1], ["ohp", "d", "Dumbbell front raise", "frontraise", H.front, 1], ["ohp", "n", "Front raise with 2L bottles", "frontbottle", H.front, 1],
    ["bi", "gd", "Hammer curl across your body", "crosshammer", ["Thumbs up, elbows pinned.", "Curl one arm across to your other shoulder.", "Lower for a slow count of two, then swap."], 1], ["bi", "gm", "Cable curl, palms down", "curlrev", ["Palms facing DOWN, go lighter.", "Elbows PINNED. Curl all the way up.", "Lower for a slow count of two."], 1], ["press", "n", "Backpack sumo squat", "sumobag", ["Feet wide, toes out, bag between your legs.", "Drop straight down, knees over your toes.", "Push the floor away and squeeze at the top."], 1]
  ].map(([s, e, n, v, how, spare]) => ({ s, e, n, v, how: TELL[v] || how || H[s], spare }));
  const FULL = "Full body", UP = "Upper body", LOW = "Lower body";
  const T = {
    f3: [[FULL, "hip split curl chest row side bi"], [FULL, "rdl ext calf pull ohp tri bi"], [FULL, "press kick calf fly lat rear tri"]],
    m3: [[FULL, "chest pull press curl side tri calf"], [FULL, "ohp row rdl ext fly bi calf"], [FULL, "lat split hip curl side bi tri"]],
    f4: [[LOW, "hip split curl ext calf"], [UP, "pull chest row side tri bi"], [LOW, "press rdl curl ext calf"], [UP, "lat fly pull ohp bi tri"]],
    m4: [[UP, "chest pull row ohp tri bi"], [LOW, "press rdl ext curl calf"], [UP, "fly lat pull side bi tri"], [LOW, "split hip curl ext calf"]],
    f2: [[FULL, "press curl calf pull chest side bi"], [FULL, "hip ext calf row fly ohp tri"]],
    m2: [[FULL, "chest pull press curl calf side tri"], [FULL, "ohp row fly rdl ext calf bi"]]
  };
  const FOCUS = { g: ["hip", "kick", "split", "press", "rdl"], b: ["row", "pull", "lat", "side", "ohp", "rear"], a: ["bi", "tri"] };
  const PLACE = { g: "At the gym", m: "Home multi-gym", d: "Home dumbbells", b: "Home bands", n: "Home, no equipment" };
  const sum = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 1296; return h.toString(36).padStart(2, "0"); };
  const KIT = [["lp", "Leg press"], ["hs", "Hack squat"], ["lc", "Leg curl"], ["le", "Leg extension"], ["cp", "Chest press"], ["sp", "Shoulder press"], ["pd", "Pec deck"], ["pl", "Lat pulldown"], ["sr", "Seated row"], ["cb", "Cables"], ["bb", "Barbell or Smith"], ["bn", "Bench"], ["db", "Dumbbells"], ["bd", "Bands"], ["st", "Step or box"]];
  const ALL = KIT.map(k => k[0]), GYM = ALL.filter(k => k !== "bd"), MULTI = ["lc", "le", "cp", "pd", "pl", "sr", "cb"];
  const NEEDS = { hipthrust: "bb bn", hipthrustdb: "db bn", pullthrough: "cb", split: "db bn", stepup: "db st", legpress: "lp", hack: "hs", cablesquat: "cb", goblet: "db", frontsquat: "db", rdl: "db", rdlcable: "cb", rdlband: "bd", legcurl: "lc", lyingcurl: "lc", legext: "le", lungedb: "db", calfpress: "lp", calfdb: "db", kickback: "cb", chestpress: "cp", benchpress: "cp", cablefly: "cb", rowfloor: "cb", floorpress: "db", pecdeck: "pd", rowwide: "sr", bentrow: "db", bandrow: "bd", pulldown: "pl", bandpull: "bd", onearm: "db", rowclose: "sr", bandrowclose: "bd", shoulderpress: "sp", dbpress: "db", upright: "cb", lateralcable: "cb", lateral: "db", lateralband: "bd", rearfly: "pd", facepull: "cb", rearflydb: "db", pullapart: "bd", curlcable: "cb", curldb: "db", hammer: "db", curlband: "bd", pushdown: "cb", overhead: "db", pullover: "db", pushdownband: "bd", bbsquat: "bb", sumodb: "db", bbrdl: "bb", benchdb: "db bn", bbpress: "bb bn", flydb: "db bn", bbrow: "bb", straightarm: "cb", bbohp: "bb", ropecurl: "cb", bbcurl: "bb", curlalt: "db", ropepush: "cb", ropeover: "cb", lyingext: "db", trikick: "db", bentrowclose: "db", pulldownclose: "pl", uprightdb: "db", frontraise: "db", crosshammer: "db", curlrev: "cb" };
  const kitOf = eq => { if (Array.isArray(eq)) return eq; const k = new Set(); if (eq.includes("g")) GYM.forEach(x => k.add(x)); if (eq.includes("m")) MULTI.forEach(x => k.add(x)); if (eq.includes("d")) ["db", "bn", "st"].forEach(x => k.add(x)); if (eq.includes("b")) k.add("bd"); return [...k]; };
  const can = (v, kit) => (NEEDS[v.v] || "").split(" ").every(n => !n || kit.includes(n) || (n === "bn" && v.e !== "g" && !BENCH.includes(v.v)));
  function choices(slot, c) {
    const kit = c.kit, order = c.gym ? "gdmbn" : MULTI.some(k => kit.includes(k)) ? "mdbn" : "dbn", out = [];
    order.split("").forEach(e => V.forEach((v, i) => { if (v.s === slot && v.e.includes(e) && can(v, kit) && !(c.no || []).includes(i) && !out.some(o => o.n === v.n)) out.push(v); }));
    if (slot === "rdl" && kit.includes("db")) out.sort((a, b) => (b.v === "rdl") - (a.v === "rdl"));
    const body = V.filter((v, i) => v.s === slot && v.e.includes("n") && !(c.no || []).includes(i));
    if (c.body) return body.filter(v => !BAG.test(v.v));
    if (c.gym) { const g = out.filter(v => v.e !== "n"), best = g.filter(v => !NOTGYM.includes(v.v)); return best.length ? best : g; }
    if (slot === "hip" && kit.includes("bb") && kit.includes("bn") && !(c.no || []).includes(0)) out.unshift(V[0]);
    const l = out.length ? out : body, real = l.filter(v => !BAG.test(v.v));
    return ["db", "bd", "bb", ...MULTI].some(k => kit.includes(k)) && real.length ? real : l;
  }
  const BAG = /bag|bottle/, BENCH = ["hipthrustdb", "benchdb", "bbpress", "flydb"], MAX = 8, NOTGYM = ["lateral", "calfdb", "calffloor"];
  const NEAR = { hip: ["kick", "rdl"], kick: ["hip", "split"], split: ["ext", "press"], press: ["split", "ext"], ext: ["press", "split"], rdl: ["curl", "hip"], curl: ["rdl", "hip"], chest: ["fly"], fly: ["chest"], row: ["lat", "pull"], lat: ["row", "pull"], pull: ["lat", "row"], side: ["ohp", "rear"], ohp: ["side"], rear: ["row", "lat"], tri: [], bi: [] };
  const WEAK = { tri: ["chest"], bi: ["lat", "row", "pull"], rear: ["side", "ohp"], ohp: ["rear", "chest"] };
  const BEST = { side: ["upright", "shoulderpress"], ext: ["legpress", "hack", "lungedb"], split: ["stepup", "lungedb", "goblet"], pull: ["rowclose", "straightarm", "onearm"], press: ["hack", "legpress", "goblet"], hip: ["pullthrough", "hipthrustdb"], ohp: ["dbpress", "upright"], row: ["rowclose", "bentrow"], lat: ["rowfloor", "rowwide", "onearm"], tri: ["ropepush", "ropeover"], bi: ["ropecurl", "curldb"], chest: ["benchpress", "chestpress", "benchdb"], fly: ["cablefly", "flydb"], curl: ["lyingcurl", "legcurl", "rdlcable"] };
  function other(slot, c, man, day) {
    const l = [slot, ...(NEAR[slot] || [])].flatMap(s => choices(s, c)), out = [], first = c.gym && BEST[slot]; if (first) l.sort((a, b) => (first.indexOf(a.v) + 99) % 99 - (first.indexOf(b.v) + 99) % 99);
    const add = v => { if (shown(v, c) !== man && !(day || []).includes(shown(v, c)) && !out.some(o => o.v === v.v)) out.push(v); }; l.forEach(add);
    if (out.length < 3) (WEAK[slot] || []).flatMap(s => choices(s, c)).forEach(v => { if (out.length < 4) add(v); });
    if (c.gym && out.length < 2) [slot, ...(NEAR[slot] || [])].flatMap(s => choices(s, floor(c))).forEach(v => { if (out.length < 3) add(v); });
    if (!c.gym && out.length < 4) V.filter((v, i) => v.s === slot && v.e.includes("n") && !BAG.test(v.v) && !(c.no || []).includes(i)).forEach(v => { if (out.length < 5) add(v); });
    return out.slice(0, MAX).map(a => ({ id: V.indexOf(a), man: shown(a, c), ...say(a, c), feel: S[a.s].feel, no: NO[a.s], muscle: S[a.s].m }));
  }
  const settle = (l, c) => l.map(i => ({ ...i, alts: other(i.slot, c, i.man, l.map(x => x.man)) }));
  const shown = (v, c) => v.v === "split" && !c.gym && !(c.kit || []).includes("bn") ? "splitdb" : v.v;
  const say = (v, c) => c.gym ? { name: v.n.replace(" on a step", ""), how: v.how.map(x => x.replace("on a chair", "on a bench")) } : { name: v.n, how: v.how };
  function item(slot, v, c, sets) { return { slot, id: V.indexOf(v), man: shown(v, c), ...say(v, c), feel: S[slot].feel, no: NO[slot], muscle: S[slot].m, sets: sets || S[slot].sets || 3, alts: [] }; }
  const DB = {
    2: [[FULL, "goblet rdl floorpress onearm lateral overhead calfdb"], [FULL, "split hipthrustdb floorpress onearm dbpress curldb calfdb"]],
    3: [[FULL, "goblet rdl floorpress onearm lateral overhead calfdb"], [FULL, "split hipthrustdb floorpress bentrow rearflydb curldb overhead"], [FULL, "frontsquat rdl dbpress onearm lateral calfdb hammer"]],
    4: [[UP, "floorpress onearm dbpress overhead curldb"], [LOW, "goblet rdl lungedb hipthrustdb calfdb"], [UP, "floorpress onearm lateral overhead curldb"], [LOW, "split hipthrustdb rdl lungedb calfdb"]]
  };
  const SUB = { curl: ["rdl", "hip"], kick: ["hip"], fly: ["chest"], side: ["ohp", "rear"], rear: ["row"], ext: ["press", "split"], press: ["split"], split: ["press"], hip: ["rdl"], rdl: ["hip"] };
  const place = cfg => { const gym = cfg.kit ? !!cfg.gym : (cfg.eq || "").includes("g"), kit = cfg.kit || kitOf(cfg.eq || ""); return { kit: gym ? kit.filter(k => k !== "bd") : kit, gym, no: cfg.no || [] }; }, floor = c => ({ ...c, kit: [...new Set([...c.kit, "db", "bn", "st"])] });
  function build(cfg, now) {
    const ctx = place(cfg), month = (now || new Date()).getMonth();
    const n = cfg.days === 4 && month === 11 && !cfg.keep ? 3 : cfg.days, week = {};
    const own = !ctx.gym && ctx.kit.includes("db") && MULTI.filter(k => ctx.kit.includes(k)).length < 3 && DB[n];
    const days = (own || T[cfg.sex + n]).map(([title, slots]) => {
      const seen = new Set(), said = slots.split(" "), all = own ? said.map(m => V.find(v => v.v === m && v.e.includes("d")).s) : said, first = all.map(s => (choices(s, ctx)[0] || {}).n);
      const l = all.map((s, si) => {
        let c = choices(s, ctx).filter(v => !seen.has(v.n)), at = s; if (own && c.some(v => v.v === said[si])) c = c.filter(v => v.v === said[si]);
        const weights = !ctx.gym && (MULTI.some(k => ctx.kit.includes(k)) || ["db", "bd"].some(k => ctx.kit.includes(k))); if (weights && c.length && c.every(v => v.e === "n")) for (const q of SUB[s] || []) { const o = choices(q, ctx).filter(v => v.e !== "n" && !seen.has(v.n) && !first.includes(v.n)); if (o.length) { c = o; at = q; break; } }
        if (!c.length) for (const q of SUB[s] || []) { c = choices(q, ctx).filter(v => !seen.has(v.n) && !first.includes(v.n)); if (c.length) { at = q; break; } }
        if (!c.length && ctx.gym) for (const q of [s, ...(SUB[s] || NEAR[s] || [])]) { c = choices(q, floor(ctx)).filter(v => !seen.has(v.n) && !first.includes(v.n)); if (c.length) { at = q; break; } }
        if (!c.length && !ctx.gym) c = V.filter((v, i) => v.s === s && v.e.includes("n") && !seen.has(v.n) && !ctx.no.includes(i)).sort((a, b) => BAG.test(a.v) - BAG.test(b.v));
        if (!c.length) return null;
        const main = c.filter(v => !v.spare && !/harder/.test(v.n)), same = main.filter(v => v.e === main[0].e), v = same.length ? same[(week[s] || 0) % same.length] : c[0];
        week[s] = (week[s] || 0) + 1; seen.add(v.n);
        return item(at, v, ctx, (FOCUS[cfg.focus] || []).includes(s) ? 4 : 0);
      }).filter(Boolean);
      return { title, items: settle(l, ctx) };
    });
    return { sex: cfg.sex, name: cfg.name || "", place: ctx.gym ? PLACE.g : MULTI.filter(k => ctx.kit.includes(k)).length > 2 ? PLACE.m : ctx.kit.includes("db") ? PLACE.d : ctx.kit.includes("bd") ? PLACE.b : ctx.kit.length ? "At home" : PLACE.n, gym: ctx.gym, days };
  }
  const okDay = d => d && Array.isArray(d.x) && d.x.length, isPlan = l => Array.isArray(l) && l.length > 0 && l.every(okDay);
  const LEGS = ["hip", "split", "press", "rdl", "curl", "ext", "calf", "kick"], kind = l => { const a = l.some(i => LEGS.includes(i.slot)), b = l.some(i => !LEGS.includes(i.slot) && i.slot !== "abs"); return a && b ? FULL : a ? LOW : UP; };
  function exact(cfg, l) {
    const ctx = place(cfg);
    return { ...build({ ...cfg, days: Math.min(4, Math.max(2, l.length)) }), days: l.map(d => { const seen = new Set(); const items = settle(d.x.map(([i, sets, reps]) => {
      const v = V[i]; if (!v || seen.has(v.n)) return null; seen.add(v.n); return { ...item(v.s, v, ctx, sets), ...(reps ? { range: reps } : {}) };
    }).filter(Boolean), ctx); return { title: kind(items), items }; }) };
  }
  function home(cfg, days) {
    const c = { kit: [], body: true, no: cfg.no || [] };
    return days.map(d => { const l = d.items.map(i => i.slot), legs = l.some(s => LEGS.includes(s)), up = l.some(s => !LEGS.includes(s) && s !== "abs"), seen = new Set(), out = [];
      const add = s => { const v = choices(s, c).find(x => !seen.has(x.n) && !/harder/.test(x.n)); if (v) { seen.add(v.n); out.push(item(s, v, c, 3)); } };
      l.forEach(add); (up ? ["chest", "fly", "tri"] : []).concat(legs ? ["press", "ext", "hip"] : [], ["abs", "abs"]).forEach(s => { if (out.length < 5) add(s); });
      return { title: d.title, items: settle(out, c) }; });
  }
  const written = p => p.days.map(d => ({ t: d.title, x: d.items.map(i => i.range ? [i.id, i.sets, i.range] : [i.id, i.sets]) })), fits = (slot, cfg) => choices(slot, { kit: cfg.kit || kitOf(cfg.eq || ""), gym: !!cfg.gym, no: [] });
  const clean = x => String(x || "").replace(/[^\p{L}' -]/gu, "").trim().slice(0, 20);
  function encode(cfg) {
    const kit = cfg.kit || kitOf(cfg.eq || ""), mask = ALL.reduce((m, k, i) => m + (kit.includes(k) ? 2 ** i : 0), 0), gym = cfg.kit ? !!cfg.gym : (cfg.eq || "").includes("g");
    const b = cfg.sex + cfg.days + (cfg.focus || "o") + (cfg.keep ? "k" : "s") + (gym ? "g" : "h") + mask.toString(36).padStart(3, "0") + (cfg.no || []).map(i => i.toString(36).padStart(2, "0")).join(""), name = clean(cfg.name);
    return "#p-" + b + sum(b) + (name ? "-" + encodeURIComponent(name) : "");
  }
  function decode(hash) {
    let name = ""; const nm = /^#[tp]-[0-9a-z]+(?:-(.{1,80}))?$/.exec(hash || ""); try { name = clean(decodeURIComponent((nm && nm[1]) || "")); } catch { name = ""; }
    const old = /^#t-(([fm])([234])([gbao])([ks])([gmdbn]{1,4}))([0-9a-z]{2})(?:-|$)/.exec(hash || "");
    if (old && sum(old[1]) === old[7]) return { sex: old[2], days: +old[3], focus: old[4] === "o" ? "" : old[4], keep: old[5] === "k", eq: old[6].replace("n", ""), name };
    const m = /^#p-(([fm])([234])([gbao])([ks])([gh])([0-9a-z]{3})((?:[0-9a-z]{2})*))([0-9a-z]{2})(?:-|$)/.exec(hash || "");
    if (!m || sum(m[1]) !== m[9]) return null; const mask = parseInt(m[7], 36);
    return { sex: m[2], days: +m[3], focus: m[4] === "o" ? "" : m[4], keep: m[5] === "k", gym: m[6] === "g", kit: ALL.filter((_, i) => Math.floor(mask / 2 ** i) % 2), no: (m[8].match(/../g) || []).map(x => parseInt(x, 36)), name };
  }
  const NAMES = [[/lying chest press/, "benchpress"], [/chest press/, "chestpress"], [/floor press/, "floorpress"], [/pulldown/, "pulldown"], [/upper back row/, "rowwide"], [/one.arm.*row/, "onearm"], [/bent-over/, "bentrow"], [/upright/, "upright"], [/row.*sit on the floor/, "rowfloor"], [/row/, "rowclose"], [/dumbbell shoulder press/, "dbpress"], [/shoulder press/, "shoulderpress"], [/overhead/, "overhead"], [/pushdown/, "pushdown"], [/hammer/, "hammer"], [/dumbbell biceps/, "curldb"], [/biceps/, "curlcable"], [/calf.*leg press/, "calfpress"], [/dumbbell.*calf|calf.*dumbbell/, "calfdb"], [/calf/, "calf"], [/leg press/, "legpress"], [/dumbbell romanian/, "rdl"], [/romanian/, "rdlcable"], [/leg extension/, "legext"], [/^lying leg curl/, "lyingcurl"], [/leg curl/, "legcurl"], [/dumbbell rear delt/, "rearflydb"], [/rear delt/, "rearfly"], [/face pull/, "facepull"], [/pec|fly/, "pecdeck"], [/dumbbell lateral/, "lateral"], [/lateral/, "lateralcable"], [/hack/, "hack"], [/hip thrust.*floor/, "bridgedb"], [/dumbbell hip thrust/, "hipthrustdb"], [/hip thrust/, "hipthrust"], [/split squat/, "split"], [/kickback/, "kickback"], [/cable goblet/, "cablesquat"], [/goblet/, "goblet"], [/front squat/, "frontsquat"], [/pull through/, "pullthrough"], [/reverse lunge/, "lungedb"], [/step-up/, "stepup"]];
  function enrich(name, sets, key) {
    const slot = Object.keys(S).find(s => S[s].re.test(name)), low = name.toLowerCase(), hit = NAMES.find(n => n[0].test(low)); if (!slot || !hit) return null;
    const man = hit[1] === "legcurl" && key.startsWith("multi") ? "lyingcurl" : hit[1], eq = key.startsWith("gym") ? "g" : key.startsWith("db") ? "d" : "md", own = V.find(v => v.v === man);
    return { slot, name: name.replace(/\s*\(.*$/, ""), note: (/\(([^)]*)\)/.exec(name) || [])[1] || "", man, how: own && own.s === slot ? say(own, { gym: eq === "g" }).how : H[slot], feel: S[slot].feel, no: NO[slot], muscle: S[slot].m, sets, alts: other(slot, { kit: kitOf(eq), gym: eq === "g" }, man) };
  }
  const HITS = { hip: ["Glutes", "Hamstrings"], split: ["Quads", "Glutes"], press: ["Quads", "Glutes"], rdl: ["Hamstrings", "Glutes"], ohp: ["Shoulders", "Triceps"], rear: ["Shoulders", "Back"], chest: ["Chest", "Triceps"], row: ["Back", "Biceps"], pull: ["Back", "Biceps"], lat: ["Back", "Biceps"] };
  Object.keys(S).forEach(k => { S[k].hits = HITS[k] || [S[k].m]; });
  root.KAMLIFE_BUILD = { build, exact, home, written, isPlan, LEGS, fits, encode, decode, enrich, library: V, slots: S, KIT, GYM, kitOf };
})(typeof window === "undefined" ? globalThis : window);
