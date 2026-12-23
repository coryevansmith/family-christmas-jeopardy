/* Smith Family Game Night — Non-Spoiler Practice / Test Hub Datasets (?mode=test) */
(function () {
  window.SFTestData = {
    jeopardy: {
      categories: [
      { id: "animals", title: "Animals & Nature", clues: [
        { value: 100, q: "Which mammal is known as the 'King of the Jungle' even though it mostly lives in grassy savannas?", a: "The lion", correctChoice: "The lion", choices: ["The tiger", "The lion", "The cheetah", "The gorilla"] },
        { value: 200, q: "What is the largest living land animal on Earth?", a: "The African elephant", correctChoice: "The African elephant", choices: ["The white rhinoceros", "The giraffe", "The African elephant", "The hippopotamus"] },
        { value: 300, q: "How many legs does a spider have?", a: "Eight", correctChoice: "Eight", choices: ["Six", "Eight", "Ten", "Twelve"] },
        { value: 400, q: "Which ocean creature has three hearts and blue blood?", a: "The octopus", correctChoice: "The octopus", choices: ["The jellyfish", "The octopus", "The dolphin", "The sea turtle"] },
        { value: 500, q: "What is a group of flamingos officially called?", a: "A flamboyance", correctChoice: "A flamboyance", choices: ["A parade", "A flamboyance", "A dazzle", "A prism"] }
      ]},
      { id: "myths", title: "True or False: Everyday Myths", clues: [
        { value: 100, q: "True or False: Bananas grow on trees.", a: "False! Banana plants are actually giant herbs, not trees.", correctChoice: "False", choices: ["True", "False"] },
        { value: 200, q: "True or False: Honey is the only food that basically never spoils when stored sealed.", a: "True! Archaeologists have found edible honey in ancient tombs.", correctChoice: "True", choices: ["True", "False"] },
        { value: 300, dailyDouble: true, q: "True or False: Goldfish only have a three-second memory.", a: "False! Goldfish can actually remember things for months.", correctChoice: "False", choices: ["True", "False"] },
        { value: 400, q: "True or False: Lightning never strikes the same place twice.", a: "False! Tall buildings like the Empire State Building get hit dozens of times a year.", correctChoice: "False", choices: ["True", "False"] },
        { value: 500, q: "True or False: Peanuts are botanically legumes, not true nuts.", a: "True! They grow underground like beans and peas.", correctChoice: "True", choices: ["True", "False"] }
      ]},
      { id: "space", title: "Space & Science", clues: [
        { value: 100, q: "Which planet in our solar system is famous for its bright, wide ring system?", a: "Saturn", correctChoice: "Saturn", choices: ["Mars", "Venus", "Saturn", "Mercury"] },
        { value: 200, q: "What gas do plants absorb from the air to make food during photosynthesis?", a: "Carbon dioxide", correctChoice: "Carbon dioxide", choices: ["Oxygen", "Nitrogen", "Carbon dioxide", "Helium"] },
        { value: 300, q: "Which planet is known as the Red Planet because of iron oxide dust on its surface?", a: "Mars", correctChoice: "Mars", choices: ["Jupiter", "Mars", "Neptune", "Mercury"] },
        { value: 400, q: "What is the hardest naturally occurring mineral on Earth?", a: "Diamond", correctChoice: "Diamond", choices: ["Quartz", "Granite", "Diamond", "Topaz"] },
        { value: 500, q: "Roughly how long does it take sunlight to travel from the Sun to Earth?", a: "About 8 minutes", correctChoice: "About 8 minutes", choices: ["About 8 seconds", "About 8 minutes", "About 45 minutes", "About 2 hours"] }
      ]},
      { id: "food", title: "Food & Pizza", clues: [
        { value: 100, q: "Which classic pizza topping is the most popular across the United States?", a: "Pepperoni", correctChoice: "Pepperoni", choices: ["Mushrooms", "Pepperoni", "Olives", "Anchovies"] },
        { value: 200, q: "Which country is the birthplace of modern Neapolitan pizza?", a: "Italy", correctChoice: "Italy", choices: ["France", "Greece", "Italy", "Spain"] },
        { value: 300, q: "Guacamole is primarily made from which mashed green fruit?", a: "Avocado", correctChoice: "Avocado", choices: ["Kiwi", "Avocado", "Lime", "Cucumber"] },
        { value: 400, q: "What spicy dip often served at Texas parties gets its name from the Spanish word for cheese?", a: "Queso", correctChoice: "Queso", choices: ["Salsa", "Queso", "Mole", "Chimichurri"] },
        { value: 500, q: "Which spice gives traditional yellow mustard and many curries their bright golden color?", a: "Turmeric", correctChoice: "Turmeric", choices: ["Paprika", "Turmeric", "Cumin", "Cardamom"] }
      ]},
      { id: "sports", title: "Sports & Games", clues: [
        { value: 100, q: "In basketball, how many points is a shot made from behind the curved arc worth?", a: "3 points", correctChoice: "3 points", choices: ["1 point", "2 points", "3 points", "4 points"] },
        { value: 200, q: "How many players from one soccer team are allowed on the field at the same time?", a: "11", correctChoice: "11", choices: ["9", "10", "11", "12"] },
        { value: 300, q: "In bowling, what is it called when you knock down all ten pins with a single roll?", a: "A strike", correctChoice: "A strike", choices: ["A spare", "A strike", "A split", "A turkey"] },
        { value: 400, dailyDouble: true, q: "In baseball, how many innings are in a standard regulation game?", a: "9 innings", correctChoice: "9 innings", choices: ["7 innings", "8 innings", "9 innings", "10 innings"] },
        { value: 500, q: "In chess, which piece is the only one allowed to jump over other pieces?", a: "The knight", correctChoice: "The knight", choices: ["The bishop", "The rook", "The knight", "The queen"] }
      ]},
      { id: "movies", title: "Movies & TV", clues: [
        { value: 100, q: "In the movie 'Finding Nemo,' what city is printed on the diver's goggles that Marlin follows?", a: "Sydney, Australia", correctChoice: "Sydney", choices: ["Melbourne", "Sydney", "Auckland", "Brisbane"] },
        { value: 200, q: "What is the name of the friendly yellow sponge who lives in a pineapple under the sea?", a: "SpongeBob SquarePants", correctChoice: "SpongeBob SquarePants", choices: ["Patrick Star", "SpongeBob SquarePants", "Squidward", "Plankton"] },
        { value: 300, q: "In the 'Star Wars' saga, what green, tiny Jedi Master trains Luke Skywalker on Dagobah?", a: "Yoda", correctChoice: "Yoda", choices: ["Obi-Wan", "Yoda", "Mace Windu", "Grogu"] },
        { value: 400, q: "In 'Jurassic Park,' scientists recreate dinosaurs by extracting DNA from what preserved insect?", a: "A mosquito in amber", correctChoice: "A mosquito in amber", choices: ["A beetle in ice", "A mosquito in amber", "An ant in clay", "A dragonfly in salt"] },
        { value: 500, q: "Which movie won the very first Academy Award for Best Animated Feature in 2002?", a: "Shrek", correctChoice: "Shrek", choices: ["Monsters, Inc.", "Shrek", "Toy Story 2", "Ice Age"] }
      ]}
    ],
      finalJeopardy: { category: "World Geography", clue: "Although it sits in South America and is famous for its massive rainforest, this river carries more water than any other river on Earth.", answer: "The Amazon River" }
    },
    feud: {
      rounds: [
      { q: "Top pizza toppings everyone argues over", a: [["Pepperoni", 38], ["Mushrooms", 22], ["Pineapple", 16], ["Extra Cheese", 11], ["Olives", 8], ["Sausage", 5]] },
      { q: "Things you do right after waking up in the morning", a: [["Check Phone", 34], ["Brush Teeth", 26], ["Use the Bathroom", 18], ["Drink Coffee / Water", 12], ["Stretch / Yawn", 6], ["Hit Snooze", 4]] },
      { q: "Things you're guaranteed to find in a kitchen junk drawer", a: [["Batteries", 31], ["Pens / Markers", 24], ["Rubber Bands", 17], ["Scissors", 13], ["Old Keys", 9], ["Takeout Menus / Coupons", 6]] },
      { q: "Favorite weekend vacation spots", a: [["The Beach", 36], ["Mountains / Cabin", 24], ["Theme Park", 17], ["Big City Trip", 11], ["Lake House", 7], ["Camping", 5]] },
      { q: "Things people forget to pack for a road trip", a: [["Phone Charger", 35], ["Toothbrush", 25], ["Sunglasses", 16], ["Snacks / Water", 11], ["Jacket / Hoodie", 8], ["Swimsuit", 5]] },
      { q: "Best side orders at a burger restaurant", a: [["French Fries", 44], ["Onion Rings", 23], ["Tater Tots", 14], ["Milkshake", 9], ["Loaded Fries", 6], ["Side Salad", 4]] },
      { q: "Reasons someone might be running late", a: [["Traffic", 36], ["Slept Through Alarm", 25], ["Lost Keys / Phone", 16], ["Kids Taking Forever", 12], ["Coffee Line", 7], ["Bad Weather", 4]] },
      { q: "Animals people love to see at the zoo", a: [["Lions", 29], ["Elephants", 23], ["Penguins", 18], ["Giraffes", 14], ["Monkeys / Gorillas", 10], ["Red Pandas", 6]] },
      { q: "Classic Saturday morning breakfast foods", a: [["Pancakes", 33], ["Eggs & Bacon", 27], ["Waffles", 18], ["Cereal", 10], ["French Toast", 7], ["Breakfast Tacos", 5]] },
      { q: "Things you might accidentally drop on the floor", a: [["Your Phone", 34], ["Food / Crumbs", 26], ["Keys", 17], ["TV Remote", 11], ["Coins", 7], ["Spoon / Fork", 5]] },
      { q: "Best games to play on a rainy afternoon", a: [["Board Games", 31], ["Video Games", 27], ["Card Games", 19], ["Jigsaw Puzzle", 11], ["Trivia", 7], ["Hide and Seek", 5]] },
      { q: "Things you hear people shout at a sports game", a: [["Defense!", 32], ["Go! / Run!", 24], ["Come on, Ref!", 19], ["Shoot!", 13], ["Touchdown! / Goal!", 8], ["Pass the ball!", 4]] }
    ]
    },
    wheel: {
      puzzles: [
      { cat: "Classic Snack", text: "PEANUT BUTTER AND JELLY" },
      { cat: "Movie Quote", text: "MAY THE FORCE BE WITH YOU" },
      { cat: "Weekend Tradition", text: "SATURDAY MORNING CARTOONS" },
      { cat: "Dinner Plan", text: "PIZZA DELIVERY NIGHT" },
      { cat: "Outdoor Fun", text: "SUMMER ROAD TRIP" },
      { cat: "Texas Favorite", text: "BRISKET AND TATER TOTS" },
      { cat: "Music Vibe", text: "ROLL DOWN THE WINDOWS" },
      { cat: "Family Time", text: "BOARD GAME CHAMPION" },
      { cat: "Coffee Order", text: "ICED CARAMEL LATTE" },
      { cat: "Science Fact", text: "ORBITING THE PLANET MARS" },
      { cat: "Sports Moment", text: "BUZZER BEATER THREE POINTER" },
      { cat: "Kitchen Classic", text: "FRESH BAKED CHOCOLATE CHIP COOKIES" },
      { cat: "Vacation Spot", text: "SUNSET ON THE BEACH" },
      { cat: "Tech Life", text: "LOW BATTERY WARNING" },
      { cat: "Fun Phrase", text: "BETTER LATE THAN NEVER" }
    ]
    },
    price: {
      heroLabel: "EVERYDAY TEST SHOWCASE",
      catalog: [{"id":"t-tide","cat":"Laundry","icon":"🧺","bg":"#5c2e16","title":"Tide PODS with Downy Freshness (57 Ct)","clue":"April Fresh scent 3-in-1 laundry detergent pacs.","price":19.94,"url":"https://www.walmart.com/ip/Tide-PODS-Laundry-Detergent-Pacs-with-a-Touch-of-Downy-Freshness-3X-Cleaning-Power-57-Count/18929723160","img":"https://i5.walmartimages.com/seo/Tide-Power-PODS-with-Downy-Soft-Boosters-Laundry-Detergent-Pacs-April-Fresh-Scent-57-Count_491297c4-d980-4308-bce2-545fcb878c73.4a422f0b73ff93157b20e6058d0c4e17.jpeg"},{"id":"t-bounty","cat":"Household","icon":"🧻","bg":"#283c4f","title":"Bounty Select-A-Size Paper Towels (4 Triple)","clue":"White absorbent select-a-size kitchen towel rolls.","price":18.9,"url":"https://www.walmart.com/ip/Bounty-Select-A-Size-Paper-Towels-White-4-Triple-Rolls/248500481","img":"https://storage.googleapis.com/images-prs-prd-c7e7986.prs.prd.v8.commerce.mi9cloud.com/product-images/detail/00030772160091_20"},{"id":"t-dawn","cat":"Kitchen","icon":"🫧","bg":"#1a3f5c","title":"Dawn Ultra Liquid Dish Soap (28 oz)","clue":"Original blue scent grease-fighting dishwashing liquid.","price":5.25,"url":"https://www.walmart.com/ip/Dawn-Ultra-Dish-Soap-Dishwashing-Liquid-Original-Scent-28-fl-oz/843280151","img":"https://i5.walmartimages.com/asr/b4425d1a-ee78-488a-95e3-5fc76e4d445d.51bcb365a99475ec682fe488e2f4f9c7.jpeg"},{"id":"t-charmin","cat":"Household","icon":"🛁","bg":"#4f2222","title":"Charmin Ultra Strong TP (12 Mega Rolls)","clue":"2-ply household bath tissue mega roll pack.","price":14.97,"url":"https://www.walmart.com/ip/CHRM-STRG-5-12MR-198CT-PDQ-US/20576970733","img":"https://images.thdstatic.com/productImages/66e1172e-f64b-4612-834c-c7b498c2220a/svn/charmin-toilet-paper-003077213445-64_600.jpg"},{"id":"t-gvtp","cat":"Household","icon":"📦","bg":"#1e3d35","title":"Great Value Soft & Strong TP (18 Mega)","clue":"Store-brand 18 mega roll toilet paper pack.","price":14.62,"url":"https://www.walmart.com/ip/Great-Value-Soft-Strong-Premium-Toilet-Paper-18-Mega-Rolls/535976344","img":"https://i5.walmartimages.com/seo/Great-Value-Soft-Strong-2-Ply-Toilet-Paper-18-Mega-Rolls-380-Sheets-per-Roll_181e956c-b5eb-4cf0-a9f3-57edf7a6c2a0.9310c45280730bc1d836610f689075ab.jpeg"},{"id":"t-glad","cat":"Household","icon":"🗑️","bg":"#2b3440","title":"Glad ForceFlex Trash Bags (13 Gal, 110 Ct)","clue":"Drawstring tall kitchen bags with Febreze Fresh Clean scent.","price":21.97,"url":"https://www.walmart.com/ip/Glad-ForceFlex-13-Gallon-Drawstring-Tall-Kitchen-Trash-Bags-Febreze-Fresh-Clean-Scent-110-Bags/24553273","img":"https://d3koznjjgilbyx.cloudfront.net/lowesfoods/product_images/0001258778554.jpg"},{"id":"t-duracell","cat":"Everyday Tech","icon":"🔋","bg":"#4d3616","title":"Duracell Coppertop AA Batteries (6 Ct)","clue":"Long-lasting alkaline double-A battery pack.","price":11.44,"url":"https://www.walmart.com/ip/Duracell-Coppertop-AA-Batteries-Power-Boost-Ingredients-6-Count-Pack-Double-Battery-Long-lasting-Power-Alkaline-AA-Battery-Household-Office-Devices/2097800314","img":"https://images.thdstatic.com/productImages/68061f51-aed3-4788-9a6c-fb4767a5abc9/svn/duracell-aa-batteries-004133331635-64_600.jpg"},{"id":"t-lysol","cat":"Cleaning","icon":"🧽","bg":"#1c4238","title":"Lysol Disinfecting Wipes (80 Ct)","clue":"Multi-surface antibacterial cleaning wipes canister.","price":4.97,"url":"https://www.walmart.com/ip/Lysol-Disinfectant-Wipes-Multi-Surface-Antibacterial-Cleaning-Wipes-For-Disinfecting-and-Cleaning-Coconut-Sea-Minerals-80-Count/791682327","img":"https://res.cloudinary.com/guest-supply/image/upload/f_auto,w_auto/Website/Product%20Images/0022216_1"},{"id":"t-ziploc","cat":"Kitchen","icon":"🥪","bg":"#1d3a54","title":"Ziploc Gallon Storage Bags (19 Ct)","clue":"Everyday sealable gallon-size pantry & fridge bags.","price":16.31,"url":"https://www.walmart.com/ip/Ziploc-Storage-Bags-Gallon-19-Count/821355524","img":"https://i5.walmartimages.com/seo/Ziploc-Storage-Bags-Gallon-19-Count_4159a44a-8313-4de7-a2aa-1de3bc34bb49.4345a6f5ea856abe8a403adfc22373e3.jpeg"},{"id":"t-swiffer","cat":"Cleaning","icon":"🧹","bg":"#25452b","title":"Swiffer Sweeper Pet Dry Cloths (10 Ct)","clue":"Heavy duty dry floor cloths with Febreze Odor Defense.","price":12.99,"url":"https://www.walmart.com/ip/Swiffer-Sweeper-Pet-Heavy-Duty-Dry-Sweeping-Cloths-with-Febreze-Odor-Defense-10-count/999915852","img":"https://target.scene7.com/is/image/Target/GUEST_d75ef1d9-a309-407b-b334-664c31478199"},{"id":"t-duster","cat":"Cleaning","icon":"🪶","bg":"#283d4a","title":"Swiffer 360 Pet Duster Refills (11 Ct)","clue":"Heavy duty fluffy duster refills with Febreze scent.","price":14.94,"url":"https://www.walmart.com/ip/Swiffer-Pet-Heavy-Duty-Duster-Refills-Febreze-Odor-Defense-11-Ct/244412765","img":"https://i5.walmartimages.com/seo/Swiffer-Dusters-Pet-Refills-11-Count_284d6fa2-e546-4f90-8ad1-1fee16b83525.8a4de433b5a029da949b0275e2fa7f04.jpeg"},{"id":"t-oreo","cat":"Grocery","icon":"🍪","bg":"#1d2738","title":"OREO Chocolate Sandwich Cookies (13.29 oz)","clue":"Classic standard pack of creme-filled chocolate cookies.","price":3.96,"url":"https://www.walmart.com/ip/OREO-Chocolate-Sandwich-Cookies-13-29-oz/1052966595","img":"https://i5.walmartimages.com/seo/OREO-Chocolate-Sandwich-Cookies-13-29-oz_0c0a7e5a-1b55-4295-892e-8000c7e82091.768b59f3877d9bb2c413420259005289.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF"},{"id":"t-cheerios","cat":"Grocery","icon":"🥣","bg":"#594414","title":"General Mills Cheerios Cereal (14 oz)","clue":"Original toasted whole-grain oat breakfast cereal box.","price":11.9,"url":"https://www.walmart.com/ip/General-Mills-Cheerios-Cereal-14-oz/10311272","img":"https://i5.walmartimages.com/asr/c02ccb68-edaa-41ac-98a0-bb404126ac36.3c3414e180f708ad7d814a521849e3df.jpeg"},{"id":"t-postit","cat":"Office","icon":"📝","bg":"#4f4518","title":"Post-it Notes & Page Markers (450 Sheets)","clue":"Assorted sizes and bright colors sticky-note combo pack.","price":6.46,"url":"https://www.walmart.com/ip/Post-it-Combo-Pack-Assorted-Sizes-Colors-450-Sheets-Total/45924306","img":"https://i5.walmartimages.com/seo/Post-it-Combo-Pack-Assorted-Sizes-Colors-450-Sheets-Total_a603b957-16aa-43ff-a03a-da21b704f93d.386bf18adb96077262885b0227244278.jpeg"},{"id":"t-logi","cat":"Everyday Tech","icon":"🖱️","bg":"#2a3038","title":"Logitech Full Size Wireless Mouse","clue":"2.4 GHz optical wireless computer mouse in Silver.","price":16.88,"url":"https://www.walmart.com/ip/Logitech-Full-Size-Wireless-Mouse-Silver/14953821440","img":"https://www.logitech.com/content/dam/logitech/en/products/mice/m330-wireless-silent-mouse/2024-update/gallery/m330-wireless-mouse-top-view-grey-gallery-01.png"},{"id":"t-anker","cat":"Everyday Tech","icon":"🔌","bg":"#1b3040","title":"Anker PowerCore 10K Power Bank","clue":"Compact 10,000mAh USB-C fast-charging portable battery.","price":25.99,"url":"https://www.walmart.com/ip/Anker-Power-Bank-PowerCore-10K-Compact-Travel-Ready-10-000mAh-Battery-Pack-PowerIQ-Charging-Technology-5V-3A-High-Speed-Charging-USB-C-Input-Output-B/2336019107","img":"https://cdn.shopify.com/s/files/1/0493/9834/9974/files/USB-C_Input_and_Output_Black_-01.png?v=1763975109"}]
    },
    draw: {
      words: [
      "Cat", "Rocket", "Pizza", "Guitar", "Bicycle", "Volcano", "Dinosaur", "Taco",
      "Airplane", "Butterfly", "Castle", "Dolphin", "Elephant", "Hamburger", "Jellyfish",
      "Kangaroo", "Lighthouse", "Mountain", "Octopus", "Pancake", "Rainbow", "Skateboard",
      "Submarine", "Sunflower", "Telescope", "Treasure", "Umbrella", "Waterfall", "Robot"
    ]
    },
    bingo: {
      items: [
      { id: "pizza", emo: "🍕", lbl: "Pizza" }, { id: "taco", emo: "🌮", lbl: "Taco" },
      { id: "burger", emo: "🍔", lbl: "Burger" }, { id: "donut", emo: "🍩", lbl: "Donut" },
      { id: "icecream", emo: "🍦", lbl: "Ice Cream" }, { id: "cat", emo: "🐱", lbl: "Cat" },
      { id: "dog", emo: "🐶", lbl: "Dog" }, { id: "dino", emo: "🦖", lbl: "Dinosaur" },
      { id: "rocket", emo: "🚀", lbl: "Rocket" }, { id: "guitar", emo: "🎸", lbl: "Guitar" },
      { id: "soccer", emo: "⚽", lbl: "Soccer" }, { id: "bball", emo: "🏀", lbl: "Basketball" },
      { id: "bike", emo: "🚲", lbl: "Bicycle" }, { id: "sun", emo: "☀️", lbl: "Sunshine" },
      { id: "rainbow", emo: "🌈", lbl: "Rainbow" }, { id: "cactus", emo: "🌵", lbl: "Cactus" },
      { id: "dolphin", emo: "🐬", lbl: "Dolphin" }, { id: "volcano", emo: "🌋", lbl: "Volcano" },
      { id: "camera", emo: "📷", lbl: "Camera" }, { id: "headph", emo: "🎧", lbl: "Headphones" },
      { id: "trophy", emo: "🏆", lbl: "Trophy" }, { id: "balloon", emo: "🎈", lbl: "Balloon" },
      { id: "plane", emo: "✈️", lbl: "Airplane" }, { id: "frog", emo: "🐸", lbl: "Frog" },
      { id: "moon", emo: "🌙", lbl: "Moon" }
    ]
    }
  };
})();
