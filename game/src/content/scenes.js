export const SCENE_ORDER = ['porch', 'kitchen', 'corridor', 'room13', 'alley', 'rooftop'];

export const SCENES = {
  porch: {
    title: 'Front porch',
    subtitle: 'serambi · lamplight, jasmine, rain on tile',
    floorY: 585,
    entryX: 225,
    palette: { sky: '#061d22', wall: '#2c5145', shadow: '#102d2d', warm: '#d99a43', paint: '#52796b' },
    hotspots: [
      {
        id: 'stormDrain', label: 'storm drain', kind: 'object', x: 48, y: 544, w: 206, h: 66, walkX: 205,
        look: 'Runoff should cover everything down there, but a small brass edge keeps catching the porch lamp. It is shaped like a key bow.',
        clue: { id: 'brass-in-drain', chain: 'locked-room', text: 'A brass key glints inside the front storm drain, too deep for fingers.' },
      },
      {
        id: 'jasminePlanter', label: 'jasmine planter', kind: 'object', x: 1006, y: 398, w: 164, h: 176, walkX: 1038,
        look: 'The jasmine is flattened on one side, as if someone stood here listening at the wall. Red cotton thread is knotted around a snapped stem.',
        clue: { id: 'thread-at-jasmine', chain: 'signal', text: 'A length of red thread was tied to the crushed jasmine, fresh enough to survive the rain.' },
      },
      {
        id: 'motorbike', label: 'Damas’s motorbike', kind: 'object', x: 742, y: 418, w: 230, h: 142, walkX: 804,
        look: 'The seat is dry beneath the awning. The tires are not. Pale clay clings to both treads, the kind found only behind the house.',
        clue: { id: 'clay-on-tires', chain: 'paper-oil', text: 'Damas’s bike went down the back alley tonight even though he says he only just came home.' },
      },
      {
        id: 'surveyNotice', label: 'survey notice', kind: 'object', x: 500, y: 226, w: 96, h: 142, walkX: 535,
        look: 'A sealed-survey notice for six in the morning. Rain has blurred the buyer’s name, but not the words PREMISES MUST APPEAR UNOCCUPIED.',
        clue: { id: 'survey-at-dawn', chain: 'house', text: 'The survey notice expects the kost to look empty at 06:00. Someone needed Aksa gone before dawn.' },
      },
      {
        id: 'rainGauge', label: 'pencil rain gauge', kind: 'object', x: 106, y: 274, w: 70, h: 190, walkX: 142,
        look: 'Three pencil lines are nailed into the doorpost. The water is past the top line, and the newest mark is labelled in Ibu Tien’s hand: ROOF.',
        clue: { id: 'rain-over-roofline', chain: 'house', text: 'Ibu Tien measured the rain above the roofline mark; the whole house is listening to the water.' },
      },
      {
        id: 'kwhMeter', label: 'token electricity meter', kind: 'object', x: 430, y: 210, w: 62, h: 118, walkX: 462,
        look: 'The prepaid meter blinks 03.2 kWh. Behind its cracked cover is a thermal receipt: token bought at 01:17, when everyone claims to have been asleep.',
        clue: { id: 'token-at-one-seventeen', chain: 'current', text: 'Someone bought an electricity token at 01:17 and hid the receipt behind the porch meter.' },
      },
      {
        id: 'wovenBench', label: 'woven bench', kind: 'object', x: 262, y: 458, w: 204, h: 102, walkX: 332,
        look: 'The rattan seat is still depressed in the middle. A mosquito coil has burned down beside a cup of tea nobody finished.',
        clue: { id: 'someone-waited', chain: 'house', text: 'Someone waited on the porch long enough for a full mosquito coil to burn away.' },
      },
      {
        id: 'ibuTien', label: 'Ibu Tien', kind: 'character', character: 'tien', x: 356, y: 408, w: 112, h: 170, walkX: 320,
        when: (state) => !state.flags.endingReached,
        look: 'Ibu Tien holds the rent ledger inside her shawl. She has the alert stillness of a woman counting footsteps in the rain.',
      },
      {
        id: 'frontGate', label: 'front gate', kind: 'object', x: 1176, y: 232, w: 78, h: 342, walkX: 1156,
        look: 'The gate is padlocked from inside, but the chain is wet on the street side and nearly dry where it touches the latch. Someone opened it after the rain began, then closed it carefully.',
        clue: { id: 'gate-opened-after-rain', chain: 'house', text: 'The front gate was opened after the rain began, then locked again from inside.' },
      },
      { id: 'frontDoor', label: 'front door', kind: 'exit', target: 'corridor', x: 594, y: 232, w: 150, h: 338, walkX: 642 },
      { id: 'kitchenArch', label: 'kitchen arch', kind: 'exit', target: 'kitchen', x: 8, y: 254, w: 112, h: 322, walkX: 88 },
    ],
  },

  kitchen: {
    title: 'Communal kitchen',
    subtitle: 'dapur bersama · steam, enamel, ginger smoke',
    floorY: 592,
    entryX: 180,
    palette: { sky: '#082523', wall: '#3e5d4e', shadow: '#16312f', warm: '#e0a44d', paint: '#70826c' },
    hotspots: [
      {
        id: 'spiceCabinet', label: 'spice cabinet', kind: 'object', x: 132, y: 132, w: 252, h: 194, walkX: 270,
        look: 'Turmeric, coriander, dried lime. Behind the tins is Ibu Tien’s repair box: tape, screws, and one ceramic fuse wrapped in newspaper.',
        clue: { id: 'repair-box-fuse', chain: 'current', text: 'The spice cabinet hides a repair box with one intact ceramic fuse.' },
      },
      {
        id: 'riceCooker', label: 'rice cooker', kind: 'object', x: 468, y: 374, w: 254, h: 158, walkX: 586,
        look: 'The cooker clicks from warm to warm, though nobody admits to starting rice this late. Ginger steam fogs the underside of the shelf.',
        clue: { id: 'rice-still-warm', chain: 'house', text: 'Someone cooked rice after midnight and never came back to serve it.' },
      },
      {
        id: 'sinkTap', label: 'brass sink tap', kind: 'object', x: 320, y: 332, w: 138, h: 160, walkX: 392,
        look: 'The tap drops water into a plastic cup at steady intervals. Two misses, one hit. It is almost the rhythm the gutter makes.',
        clue: { id: 'tap-rhythm', chain: 'signal', text: 'The kitchen tap and back gutter both fall into a two-one rhythm when the rain eases.' },
      },
      {
        id: 'utensilRack', label: 'utensil rack', kind: 'object', x: 750, y: 124, w: 238, h: 198, walkX: 835,
        look: 'Ladles and satay skewers tick against the wall. One long bamboo pole has been tucked horizontally through the rack, clean at both ends.',
        clue: { id: 'pole-in-rack', chain: 'signal', text: 'A bamboo laundry pole is hidden in plain sight among the kitchen utensils.' },
      },
      {
        id: 'galonStand', label: 'galon water stand', kind: 'object', x: 148, y: 386, w: 102, h: 156, walkX: 218,
        look: 'The blue galon sweats onto a folded newspaper. The topmost ring of cups is dry except one, washed recently and turned upside down too late to drip clean.',
        clue: { id: 'one-cup-washed-late', chain: 'house', text: 'One kitchen cup was washed late and hurriedly, as if someone erased a small trace.' },
      },
      {
        id: 'mortarPestle', label: 'cobek and ulekan', kind: 'object', x: 738, y: 378, w: 126, h: 84, walkX: 790,
        look: 'The stone cobek holds turmeric gold and a pale crescent of coconut oil. Whoever ground the paste wiped the pestle but not the rim.',
        clue: { id: 'oil-in-cobek', chain: 'paper-oil', text: 'Coconut oil was handled in the kitchen tonight; the cobek rim still carries a pale crescent of it.' },
      },
      {
        id: 'icebox', label: 'old icebox', kind: 'object', x: 952, y: 252, w: 154, h: 306, walkX: 990,
        look: 'The icebox door is dense with rent magnets and fruit stickers. Inside, beside half a cabbage, sits a cloudy bottle of coconut oil.',
        clue: { id: 'oil-in-icebox', chain: 'paper-oil', text: 'There is coconut oil in the communal icebox, thick enough to loosen a rusted hinge.' },
      },
      {
        id: 'charcoalBrazier', label: 'charcoal brazier', kind: 'object', x: 682, y: 466, w: 126, h: 102, walkX: 736,
        look: 'The charcoal is only warm, not dead. Wet fingerprints darken the rim where someone shook rain from their sleeves.',
        clue: { id: 'warm-brazier', chain: 'paper-oil', text: 'The brazier was used recently by someone wet enough to leave fingerprints on its rim.' },
      },
      {
        id: 'damasKitchen', label: 'Damas', kind: 'character', character: 'damas', x: 886, y: 414, w: 108, h: 170, walkX: 858,
        when: (state) => !state.flags.tapeHeard && !state.flags.cartOiled,
        look: 'Damas has a towel over his shoulder and the expression of a man deciding which lie is least wet.',
      },
      { id: 'frontArch', label: 'front archway', kind: 'exit', target: 'porch', x: 8, y: 250, w: 108, h: 330, walkX: 88 },
      { id: 'stairsUp', label: 'stairs to rooms', kind: 'exit', target: 'corridor', x: 210, y: 492, w: 128, h: 100, walkX: 270 },
      { id: 'rearDoor', label: 'rear doorway', kind: 'exit', target: 'alley', x: 1114, y: 246, w: 126, h: 332, walkX: 1148 },
    ],
  },

  corridor: {
    title: 'Upstairs corridor',
    subtitle: 'lorong · tube light, damp slippers, numbered doors',
    floorY: 596,
    entryX: 175,
    palette: { sky: '#071d23', wall: '#29494b', shadow: '#102b30', warm: '#d9ad62', paint: '#476b67' },
    hotspots: [
      {
        id: 'fuseBox', label: 'fuse box', kind: 'object', x: 124, y: 232, w: 128, h: 168, walkX: 238,
        look: 'The box is older than the stair rail. One ceramic cradle is empty, its screws bright from years of worried thumbs.',
        clue: { id: 'empty-fuse-cradle', chain: 'current', text: 'The corridor fuse box is missing the ceramic fuse that feeds Room 13’s desk and the roof light.' },
      },
      {
        id: 'electricMeter', label: 'scratchy kWh meter', kind: 'object', x: 260, y: 236, w: 44, h: 104, walkX: 292,
        look: 'The meter wheel ticks once, hesitates, then ticks again. Fresh screwdriver arcs scar the seal; someone wanted the roof circuit to look accidentally dead.',
        clue: { id: 'meter-seal-scratched', chain: 'current', text: 'The upstairs electricity meter seal was opened recently with a small screwdriver.' },
      },
      {
        id: 'noticeBoard', label: 'notice board', kind: 'object', x: 314, y: 204, w: 188, h: 174, walkX: 405,
        look: 'Laundry rotation, room rules, a surveyor’s card. Four empty pinholes make a small constellation beside the word ROOF.',
        clue: { id: 'surveyor-card', chain: 'house', text: 'The surveyor’s card on the notice board is newer than the house rules around it.' },
      },
      {
        id: 'laundryLine', label: 'laundry line', kind: 'object', x: 424, y: 122, w: 346, h: 122, walkX: 610,
        look: 'Half-dry shirts breathe in the corridor light. One hanger is missing, and the remaining wire hangers have been pushed apart in a hurry.',
        clue: { id: 'missing-hanger', chain: 'locked-room', text: 'A wire hanger is missing from the corridor laundry line.' },
      },
      {
        id: 'slipperRack', label: 'slipper rack', kind: 'object', x: 748, y: 502, w: 176, h: 90, walkX: 822,
        look: 'Aksa’s outdoor sandals are gone. His formal shoes remain polished, side by side, too clean for the weather outside.',
        clue: { id: 'aksa-sandals-gone', chain: 'house', text: 'Aksa left in outdoor sandals but without his formal shoes; he meant to come back.' },
      },
      {
        id: 'wetFootprints', label: 'wet footprints', kind: 'object', x: 520, y: 548, w: 220, h: 60, walkX: 626,
        look: 'Sandal prints cross from the back stairs toward Room 13, stop at the threshold, then turn toward the roof door. The returning steps are lighter, as if someone carried less weight.',
        clue: { id: 'footprints-turn-roofward', chain: 'roof', text: 'Wet sandal prints lead from Room 13 toward the roof stair, not toward the front door.' },
      },
      {
        id: 'tubeLight', label: 'flickering tube light', kind: 'object', x: 500, y: 82, w: 264, h: 76, walkX: 620,
        look: 'The tube pops awake, hesitates, then remembers itself. Each dim moment makes the brass 13 seem nearer than the other doors.',
      },
      {
        id: 'wallCalendar', label: 'wall calendar', kind: 'object', x: 796, y: 212, w: 108, h: 154, walkX: 842,
        look: 'Tomorrow is circled in blue pencil. Beneath it someone has written DO NOT OPEN GATE, then scratched the sentence nearly through.',
        clue: { id: 'do-not-open-gate', chain: 'house', text: 'The calendar warning—do not open the gate—was written and then violently scratched out.' },
      },
      {
        id: 'ningrumCorridor', label: 'Ningrum', kind: 'character', character: 'ningrum', x: 904, y: 414, w: 108, h: 170, walkX: 866,
        when: (state) => !state.flags.roofUnlocked,
        look: 'Ningrum still wears her clinic raincoat. She watches Room 13 as if waiting for a pulse under the door.',
      },
      { id: 'stairsDown', label: 'stairs to kitchen', kind: 'exit', target: 'kitchen', x: 10, y: 526, w: 202, h: 140, walkX: 124 },
      { id: 'porchDoor', label: 'door to porch', kind: 'exit', target: 'porch', x: 8, y: 270, w: 86, h: 256, walkX: 72 },
      { id: 'door13', label: 'Room 13 door', kind: 'exit', target: 'room13', x: 584, y: 218, w: 166, h: 356, walkX: 652 },
      { id: 'roofDoor', label: 'roof stair door', kind: 'exit', target: 'rooftop', x: 1076, y: 212, w: 136, h: 362, walkX: 1118 },
    ],
  },

  room13: {
    title: 'Room 13',
    subtitle: 'kamar Aksa · a narrow room holding its breath',
    floorY: 602,
    entryX: 180,
    palette: { sky: '#071e23', wall: '#354d42', shadow: '#142c2b', warm: '#d79c47', paint: '#5c7263' },
    hotspots: [
      {
        id: 'narrowBed', label: 'narrow bed', kind: 'object', x: 110, y: 404, w: 342, h: 160, walkX: 335,
        look: 'The blanket is tucked tight except at the foot, where someone dug underneath and forgot to smooth it back.',
        clue: { id: 'bed-disturbed', chain: 'locked-room', text: 'Only the foot of Aksa’s bed was disturbed, as if he hid something low and close.' },
      },
      {
        id: 'tapeDeck', label: 'cassette deck', kind: 'object', x: 724, y: 382, w: 190, h: 104, walkX: 790,
        look: 'A cassette deck with clean buttons and no power light. The tape well is empty, but the pressure pad has fresh dust missing from it.',
        clue: { id: 'deck-used-recently', chain: 'current', text: 'Aksa used the cassette deck recently; the power failure is the only reason it is silent.' },
      },
      {
        id: 'looseTile', label: 'loose floor tile', kind: 'object', x: 474, y: 552, w: 154, h: 70, walkX: 548,
        look: 'One tile rises a fingernail above its neighbours. Its dark seam is too narrow to read by the room’s weak light.',
        clue: { id: 'tile-too-dark', chain: 'current', text: 'The loose tile hides something, but the seam is too dark to make it out.' },
      },
      {
        id: 'wardrobeMirror', label: 'mirrored wardrobe', kind: 'object', x: 986, y: 188, w: 178, h: 364, walkX: 1040,
        look: 'A crack forks down the mirror. One palm-sized shard near the bottom has already loosened, its sharp edge wrapped in plaster cloth.',
        clue: { id: 'loose-mirror-shard', chain: 'current', text: 'A wrapped mirror shard is loose in Aksa’s wardrobe door.' },
      },
      {
        id: 'barredWindow', label: 'barred window', kind: 'object', x: 504, y: 134, w: 194, h: 210, walkX: 565,
        look: 'Rain beads every iron bar except the middle one. Through the gap you can see the wedang cart lamp burning in the alley.',
        clue: { id: 'middle-bar-dry', chain: 'signal', text: 'The middle window bar is dry though rain hits all the others; someone touched it again and again.' },
      },
      {
        id: 'radioDesk', label: 'radio desk', kind: 'object', x: 670, y: 274, w: 246, h: 114, walkX: 760,
        look: 'A radio chassis, a tide table, and three sketches of the roof pulley share the desk. Aksa annotated one wire: VOICE BEFORE LIGHT.',
        clue: { id: 'voice-before-light', chain: 'signal', text: 'Aksa’s radio sketch says VOICE BEFORE LIGHT—the cassette must be heard before the roof signal can make sense.' },
      },
      {
        id: 'batikShirt', label: 'batik shirt', kind: 'object', x: 922, y: 222, w: 58, h: 128, walkX: 944,
        look: 'A brown-and-indigo batik shirt hangs too neatly for a boy who left in a hurry. Its sleeve is damp only at the cuff, the exact height of the window latch.',
        clue: { id: 'batik-cuff-damp', chain: 'signal', text: 'Aksa’s batik cuff is damp at window-latch height; he leaned out toward the cart light repeatedly.' },
      },
      {
        id: 'rentReceiptTin', label: 'receipt tin', kind: 'object', x: 654, y: 510, w: 118, h: 66, walkX: 704,
        look: 'A biscuit tin of rent receipts sits open under the desk. The newest copies are not receipts at all, but careful duplicates of the buyer’s survey instructions.',
        clue: { id: 'copied-survey-instructions', chain: 'house', text: 'Aksa copied the buyer’s survey instructions and hid the copies in his receipt tin.' },
      },
      {
        id: 'ceilingLeak', label: 'ceiling leak', kind: 'object', x: 364, y: 96, w: 184, h: 168, walkX: 445,
        look: 'The stain overhead has grown a dark shoreline. Every seventh drop misses the bucket and lands closer to the loose tile.',
      },
      {
        id: 'photoShelf', label: 'photograph shelf', kind: 'object', x: 142, y: 192, w: 224, h: 120, walkX: 300,
        look: 'Aksa keeps three photographs: the kost before the repaint, his mother beside a radio, and the tenants lined up under the roof tank.',
        clue: { id: 'tenants-photograph', chain: 'house', text: 'In Aksa’s photograph every tenant stands beneath the roof tank, including people the buyer claims never lived here.' },
      },
      { id: 'roomDoor', label: 'door to corridor', kind: 'exit', target: 'corridor', x: 8, y: 228, w: 112, h: 350, walkX: 90 },
    ],
  },

  alley: {
    title: 'Back alley',
    subtitle: 'gang belakang · banana leaves, cart canvas, pale clay',
    floorY: 608,
    entryX: 170,
    palette: { sky: '#061a20', wall: '#264238', shadow: '#102827', warm: '#cc833e', paint: '#49684f' },
    hotspots: [
      {
        id: 'bananaTree', label: 'banana tree', kind: 'object', x: 70, y: 108, w: 254, h: 438, walkX: 236,
        look: 'The banana leaves slap rain sideways. Deep inside the purple flower something red glints, too smooth to be a petal.',
        clue: { id: 'red-in-banana-flower', chain: 'signal', text: 'A curved piece of red glass is lodged inside the banana flower.' },
      },
      {
        id: 'wedangCart', label: 'wedang cart', kind: 'object', x: 730, y: 380, w: 294, h: 190, walkX: 838,
        look: 'The ginger-drink cart waits under patched canvas. Its side winch is rusted open-mouthed, missing nothing but movement and a little care.',
        clue: { id: 'rusted-cart-winch', chain: 'paper-oil', text: 'The wedang cart’s winch is rusted stiff; oil could free the detachable crank.' },
      },
      {
        id: 'cartLamp', label: 'cart lamp', kind: 'object', x: 826, y: 326, w: 82, h: 74, walkX: 838,
        look: 'A little tin lamp hangs from the cart awning. Its clear lens is screwed into a rim made to come loose without tools.',
        clue: { id: 'clear-lens-cart', chain: 'signal', text: 'The wedang cart lamp has a removable clear lens sized like a signal lens.' },
      },
      {
        id: 'orangeCat', label: 'orange cat', kind: 'object', x: 516, y: 540, w: 138, h: 78, walkX: 568,
        look: 'The orange cat is dry only on the side facing the cart lamp. It stares at the banana flower, then at you, offended by your slowness.',
      },
      {
        id: 'gutterPipe', label: 'gutter pipe', kind: 'object', x: 1076, y: 92, w: 96, h: 468, walkX: 1070,
        look: 'Between sheets of water, the pipe answers itself: two clicks, one click, three. The rhythm is too regular for loose metal.',
        clue: { id: 'gutter-two-one-three', chain: 'signal', text: 'The gutter clicks two-one-three when runoff ebbs, the same rhythm hidden in the kitchen tap.' },
      },
      {
        id: 'chalkWall', label: 'chalk marks', kind: 'object', x: 528, y: 242, w: 166, h: 190, walkX: 605,
        look: 'Chalk tallies climb the bricks: two strokes, a space, one, a space, three. A fourth group has been rubbed into a white wing.',
        clue: { id: 'chalk-two-one-three', chain: 'signal', text: 'The alley chalk sequence reads 2 · 1 · 3; a fourth instruction was deliberately smeared away.' },
      },
      {
        id: 'crateStack', label: 'crate stack', kind: 'object', x: 272, y: 452, w: 134, h: 130, walkX: 330,
        look: 'Tea crates lean beneath plastic. Fresh heel marks scar the top crate, and a bamboo pole has been shoved behind the stack.',
        clue: { id: 'pole-behind-crates', chain: 'signal', text: 'A bamboo pole is stashed behind the tea crates.' },
      },
      {
        id: 'clayFootprints', label: 'pale clay footprints', kind: 'object', x: 608, y: 574, w: 210, h: 52, walkX: 678,
        look: 'Pale clay prints cross the dark cement in both directions. One set is deep and hurried; the other pauses exactly where the cart lamp throws its brightest square.',
        clue: { id: 'clay-crossing-lamp', chain: 'paper-oil', text: 'Pale clay footprints cross the alley twice and pause in the cart lamp’s brightest patch.' },
      },
      {
        id: 'backGate', label: 'back gate', kind: 'object', x: 1200, y: 224, w: 66, h: 354, walkX: 1168,
        look: 'The alley gate is chained but not locked. A fresh notch in the paint lines up with a motorbike mirror, narrow enough for one rider who knew the turn well.',
        clue: { id: 'backgate-bike-notch', chain: 'paper-oil', text: 'The back gate paint is freshly notched at motorbike-mirror height.' },
      },
      {
        id: 'damasAlley', label: 'Damas', kind: 'character', character: 'damas', x: 1004, y: 414, w: 96, h: 170, walkX: 976,
        when: (state) => state.flags.tapeHeard || state.flags.cartOiled,
        look: 'Damas stands between you and the cart with the guilty diligence of a man guarding a secret he no longer likes.',
      },
      { id: 'backDoor', label: 'back door', kind: 'exit', target: 'kitchen', x: 398, y: 268, w: 130, h: 314, walkX: 446 },
    ],
  },

  rooftop: {
    title: 'Rooftop',
    subtitle: 'atap · wet concrete over the waking city',
    floorY: 600,
    entryX: 190,
    palette: { sky: '#071b27', wall: '#233f45', shadow: '#102c33', warm: '#dda44e', paint: '#45636a' },
    hotspots: [
      {
        id: 'waterTank', label: 'water tank', kind: 'object', x: 86, y: 188, w: 258, h: 326, walkX: 260,
        look: 'The tank hums with stored rain. Someone chalked a small 13 low on its side where only a person crouching here would see it.',
        clue: { id: 'thirteen-on-tank', chain: 'signal', text: 'A chalk 13 on the water tank confirms Aksa used the roof as the last part of his plan.' },
      },
      {
        id: 'roofWinch', label: 'roof winch', kind: 'object', x: 594, y: 382, w: 142, h: 132, walkX: 638,
        look: 'The laundry winch has been bolted to a taller frame. Its empty socket is hexagonal, polished clean while everything around it rusts.',
        clue: { id: 'winch-socket', chain: 'roof', text: 'The roof winch needs a detachable crank with a hexagonal tooth.' },
      },
      {
        id: 'signalLantern', label: 'signal lantern', kind: 'object', x: 714, y: 238, w: 122, h: 184, walkX: 762,
        look: 'A folding lantern frame hangs at the mast. Its three panels are empty, and one corner of the frame has split like dry bamboo.',
        clue: { id: 'lantern-incomplete', chain: 'signal', text: 'The roof lantern needs red and clear lenses, plus thread to bind its cracked frame.' },
      },
      {
        id: 'antennaMast', label: 'antenna mast', kind: 'object', x: 932, y: 114, w: 124, h: 366, walkX: 950,
        look: 'The antenna wire trembles though the air is still. It has been twisted into a crude aerial pointing toward the district archive.',
        clue: { id: 'antenna-archive', chain: 'signal', text: 'Aksa bent the roof antenna toward the district archive, not toward any broadcast tower.' },
      },
      {
        id: 'laundryPulley', label: 'laundry pulley', kind: 'object', x: 402, y: 124, w: 146, h: 156, walkX: 470,
        look: 'The pulley rope runs through a new steel ring. It is rigged for lifting more than wet shirts, and the knots are Aksa’s neat double loops.',
        clue: { id: 'pulley-rigged', chain: 'roof', text: 'The laundry pulley was re-rigged to lift the lantern mast cleanly above the roofline.' },
      },
      {
        id: 'parapetCity', label: 'parapet overlook', kind: 'object', x: 452, y: 510, w: 344, h: 84, walkX: 610,
        look: 'Wet roofs step down toward the main road. Somewhere beyond them the survey office sleeps behind blue shutters.',
      },
      {
        id: 'supplyTarp', label: 'supply tarp', kind: 'object', x: 166, y: 500, w: 174, h: 82, walkX: 260,
        look: 'Under the tarp: rope ends, dry cloth, a thermos cap, and the clean rectangular absence of something lantern-sized.',
        clue: { id: 'lantern-was-hidden', chain: 'roof', text: 'A lantern-sized shape was hidden beneath the roof tarp until very recently.' },
      },
      {
        id: 'drainageSpout', label: 'drainage spout', kind: 'object', x: 30, y: 486, w: 112, h: 98, walkX: 116,
        look: 'The spout gulps roof water in a steady two-one rhythm. Someone has tied a red thread around its bracket, then cut the thread flush.',
        clue: { id: 'thread-cut-at-spout', chain: 'signal', text: 'A second piece of red thread was tied to the roof drainage spout and cut flush.' },
      },
      {
        id: 'pigeonNest', label: 'pigeon nest', kind: 'object', x: 1026, y: 432, w: 78, h: 92, walkX: 1010,
        look: 'The pigeons have abandoned the stairwell ledge for the night. Their nest holds wire twists, one brass shaving, and no eggs—only the warm hollow of recent bodies.',
      },
      {
        id: 'ningrumRooftop', label: 'Ningrum', kind: 'character', character: 'ningrum', x: 846, y: 408, w: 108, h: 170, walkX: 830,
        when: (state) => state.flags.roofUnlocked && !state.flags.endingReached,
        look: 'Ningrum followed you into the rain without being asked. Her nurse’s eyes keep measuring the distance to the road.',
      },
      { id: 'stairwell', label: 'roof stairwell', kind: 'exit', target: 'corridor', x: 1092, y: 238, w: 132, h: 340, walkX: 1120 },
    ],
  },
};

export function hotspotsFor(sceneId, state) {
  const scene = SCENES[sceneId];
  if (!scene) return [];
  return scene.hotspots.filter((hotspot) => !hotspot.when || hotspot.when(state));
}

export function hotspotDefinition(sceneId, hotspotId) {
  return SCENES[sceneId]?.hotspots.find((hotspot) => hotspot.id === hotspotId) ?? null;
}

export function sceneCounts() {
  const sceneTotal = SCENE_ORDER.length;
  let hotspots = 0;
  let objects = 0;
  let characters = 0;
  let exits = 0;
  for (const sceneId of SCENE_ORDER) {
    for (const hotspot of SCENES[sceneId].hotspots) {
      hotspots += 1;
      if (hotspot.kind === 'object') objects += 1;
      if (hotspot.kind === 'character') characters += 1;
      if (hotspot.kind === 'exit') exits += 1;
    }
  }
  return { scenes: sceneTotal, hotspots, objects, characters, exits };
}
