// The rounds of WordForge, written for this game. Each round is one word to forge:
// a clue (a short definition), the two fragments that fuse into the target word,
// four decoy fragments, and the trap words: other fusions of the six tiles that
// are real words but do not match the clue. A fused pair that is neither the
// target nor a listed trap is "not a word" by the game's rules.
export const ROUNDS = [
  { target: 'SUNFLOWER', clue: 'a tall garden plant that turns its face to the sun', a: 'SUN', b: 'FLOWER', decoys: ['LIGHT', 'SHINE', 'DAY', 'BEAM'], traps: ['SUNLIGHT', 'SUNSHINE', 'SUNDAY', 'SUNBEAM', 'DAYLIGHT'] },
  { target: 'BUTTERFLY', clue: 'an insect with bright wings that was once a caterpillar', a: 'BUTTER', b: 'FLY', decoys: ['CUP', 'MILK', 'SCOTCH', 'CAKE'], traps: ['BUTTERCUP', 'BUTTERMILK', 'BUTTERSCOTCH', 'BUTTERCAKE', 'CUPCAKE'] },
  { target: 'RAINBOW', clue: 'an arc of colours in the sky after rain', a: 'RAIN', b: 'BOW', decoys: ['DROP', 'COAT', 'FALL', 'STORM'], traps: ['RAINDROP', 'RAINCOAT', 'RAINFALL', 'RAINSTORM'] },
  { target: 'MOONLIGHT', clue: 'the pale light the moon sends down at night', a: 'MOON', b: 'LIGHT', decoys: ['BEAM', 'SHINE', 'CAKE', 'WALK'], traps: ['MOONBEAM', 'MOONSHINE', 'MOONCAKE', 'MOONWALK', 'CAKEWALK'] },
  { target: 'STARFISH', clue: 'a sea creature with five arms, shaped like a star', a: 'STAR', b: 'FISH', decoys: ['DUST', 'LIGHT', 'BOARD', 'SHIP'], traps: ['STARDUST', 'STARLIGHT', 'STARBOARD', 'STARSHIP'] },
  { target: 'SEAHORSE', clue: 'a small sea creature that swims upright, with a curled tail', a: 'SEA', b: 'HORSE', decoys: ['SHELL', 'SIDE', 'SICK', 'WEED'], traps: ['SEASHELL', 'SEASIDE', 'SEASICK', 'SEAWEED'] },
  { target: 'FIREFLY', clue: 'a beetle that glows in the dark on summer nights', a: 'FIRE', b: 'FLY', decoys: ['WORK', 'HOUSE', 'PLACE', 'MAN'], traps: ['FIREWORK', 'FIREHOUSE', 'FIREPLACE', 'FIREMAN', 'WORKHOUSE', 'WORKPLACE', 'WORKMAN'] },
  { target: 'SNOWMAN', clue: 'a figure made of packed snow, with a carrot for a nose', a: 'SNOW', b: 'MAN', decoys: ['FLAKE', 'BALL', 'STORM', 'DROP'], traps: ['SNOWFLAKE', 'SNOWBALL', 'SNOWSTORM', 'SNOWDROP'] },
  { target: 'POPCORN', clue: 'kernels that burst into white puffs when heated', a: 'POP', b: 'CORN', decoys: ['STAR', 'EYE', 'GUN', 'SONG'], traps: ['POPSTAR', 'POPEYE', 'POPGUN', 'POPSONG'] },
  { target: 'CUPCAKE', clue: 'a small cake baked in a cup, often with frosting on top', a: 'CUP', b: 'CAKE', decoys: ['BOARD', 'RING', 'TOP', 'TOWN'], traps: ['CUPBOARD'] },
  { target: 'BOOKWORM', clue: 'someone who loves reading so much they live in books', a: 'BOOK', b: 'WORM', decoys: ['MARK', 'SHOP', 'SHELF', 'CASE'], traps: ['BOOKMARK', 'BOOKSHOP', 'BOOKSHELF', 'BOOKCASE'] },
  { target: 'HONEYMOON', clue: 'a holiday a couple takes right after their wedding', a: 'HONEY', b: 'MOON', decoys: ['BEE', 'COMB', 'POT', 'DEW'], traps: ['HONEYBEE', 'HONEYCOMB', 'HONEYPOT', 'HONEYDEW'] },
  { target: 'WATERFALL', clue: 'water that pours down from a high rock', a: 'WATER', b: 'FALL', decoys: ['MELON', 'PROOF', 'FRONT', 'WAY'], traps: ['WATERMELON', 'WATERPROOF', 'WATERFRONT', 'WATERWAY'] },
  { target: 'THUNDERSTORM', clue: 'a storm with loud bangs and flashes in the sky', a: 'THUNDER', b: 'STORM', decoys: ['BOLT', 'CLOUD', 'HEAD', 'BIRD'], traps: ['THUNDERBOLT', 'THUNDERCLOUD', 'THUNDERHEAD', 'THUNDERBIRD'] },
  { target: 'KEYBOARD', clue: 'the thing you type on to write on a computer', a: 'KEY', b: 'BOARD', decoys: ['HOLE', 'WORD', 'NOTE', 'STONE'], traps: ['KEYHOLE', 'KEYWORD', 'KEYNOTE', 'KEYSTONE'] },
  { target: 'LADYBUG', clue: 'a small red beetle with black spots', a: 'LADY', b: 'BUG', decoys: ['BIRD', 'FINGER', 'SLIPPER', 'LUCK'], traps: ['LADYBIRD', 'LADYFINGER', 'LADYSLIPPER', 'LADYLUCK'] },
  { target: 'DRAGONFLY', clue: 'a long, thin insect with four clear wings that hunts over water', a: 'DRAGON', b: 'FLY', decoys: ['FRUIT', 'TREE', 'FIRE', 'BLOOD'], traps: ['DRAGONFRUIT', 'DRAGONTREE', 'DRAGONFIRE', 'DRAGONBLOOD', 'FIREFLY'] },
  { target: 'JELLYFISH', clue: 'a soft sea animal with a bell body and stinging tentacles', a: 'JELLY', b: 'FISH', decoys: ['BEAN', 'ROLL', 'SHOT', 'SIDE'], traps: ['JELLYBEAN', 'JELLYROLL', 'JELLYSHOT'] },
  { target: 'PINEAPPLE', clue: 'a spiky tropical fruit with sweet yellow flesh', a: 'PINE', b: 'APPLE', decoys: ['CONE', 'TREE', 'NUT', 'GROVE'], traps: ['PINECONE', 'PINETREE', 'PINENUT', 'APPLETREE'] },
  { target: 'STRAWBERRY', clue: 'a small red fruit with its seeds on the outside', a: 'STRAW', b: 'BERRY', decoys: ['BOSS', 'HAT', 'MAN', 'CAKE'], traps: ['STRAWBOSS', 'STRAWHAT', 'STRAWMAN', 'BOSSMAN'] },
  { target: 'BLACKBIRD', clue: 'a common garden bird, the male all black with a yellow beak', a: 'BLACK', b: 'BIRD', decoys: ['BOARD', 'OUT', 'BERRY', 'SMITH'], traps: ['BLACKBOARD', 'BLACKOUT', 'BLACKBERRY', 'BLACKSMITH'] },
  { target: 'BLUEBERRY', clue: 'a small round blue fruit that grows on bushes', a: 'BLUE', b: 'BERRY', decoys: ['BELL', 'BIRD', 'GRASS', 'PRINT'], traps: ['BLUEBELL', 'BLUEBIRD', 'BLUEGRASS', 'BLUEPRINT'] },
  { target: 'FOOTBALL', clue: 'a game played with a ball kicked around a field', a: 'FOOT', b: 'BALL', decoys: ['STEP', 'PRINT', 'NOTE', 'PATH'], traps: ['FOOTSTEP', 'FOOTPRINT', 'FOOTNOTE', 'FOOTPATH'] },
  { target: 'BASEBALL', clue: 'a game with a bat, a ball, and four bases', a: 'BASE', b: 'BALL', decoys: ['MENT', 'LINE', 'BOARD', 'CAMP'], traps: ['BASEMENT', 'BASELINE', 'BASEBOARD', 'BASECAMP'] },
  { target: 'BASKETBALL', clue: 'a game where you shoot a ball through a high hoop', a: 'BASKET', b: 'BALL', decoys: ['CASE', 'WEAVE', 'WORK', 'MAKER'], traps: ['BASKETCASE', 'BASKETWEAVE', 'BASKETWORK', 'BASKETMAKER', 'CASEWORK'] },
  { target: 'SUNSHINE', clue: 'bright light from the sun on a clear day', a: 'SUN', b: 'SHINE', decoys: ['FLOWER', 'LIGHT', 'DAY', 'BEAM'], traps: ['SUNFLOWER', 'SUNLIGHT', 'SUNDAY', 'SUNBEAM', 'DAYLIGHT'] },
  { target: 'DAYDREAM', clue: 'a pleasant dream you have while awake', a: 'DAY', b: 'DREAM', decoys: ['LIGHT', 'BREAK', 'TIME', 'CARE'], traps: ['DAYLIGHT', 'DAYBREAK', 'DAYTIME', 'DAYCARE', 'BREAKTIME'] },
  { target: 'NIGHTMARE', clue: 'a frightening dream that wakes you up', a: 'NIGHT', b: 'MARE', decoys: ['FALL', 'CAP', 'LIGHT', 'BIRD'], traps: ['NIGHTFALL', 'NIGHTCAP', 'NIGHTLIGHT', 'NIGHTBIRD'] },
  { target: 'HEADPHONE', clue: 'you wear these over your ears to hear music alone', a: 'HEAD', b: 'PHONE', decoys: ['BAND', 'LINE', 'ROOM', 'WORK'], traps: ['HEADBAND', 'HEADLINE', 'HEADROOM', 'HEADWORK'] },
  { target: 'TOOTHBRUSH', clue: 'a small brush you use to clean your teeth', a: 'TOOTH', b: 'BRUSH', decoys: ['ACHE', 'PASTE', 'PICK', 'FAIRY'], traps: ['TOOTHACHE', 'TOOTHPASTE', 'TOOTHPICK', 'TOOTHFAIRY'] },
  { target: 'RAINCOAT', clue: 'a waterproof coat you wear in the rain', a: 'RAIN', b: 'COAT', decoys: ['BOW', 'DROP', 'FALL', 'STORM'], traps: ['RAINBOW', 'RAINDROP', 'RAINFALL', 'RAINSTORM'] },
  { target: 'MOONBEAM', clue: 'a single shaft of light from the moon', a: 'MOON', b: 'BEAM', decoys: ['LIGHT', 'SHINE', 'CAKE', 'WALK'], traps: ['MOONLIGHT', 'MOONSHINE', 'MOONCAKE', 'MOONWALK', 'CAKEWALK'] },
  { target: 'STARSHIP', clue: 'a great ship that sails between the stars', a: 'STAR', b: 'SHIP', decoys: ['FISH', 'DUST', 'LIGHT', 'BOARD'], traps: ['STARFISH', 'STARDUST', 'STARLIGHT', 'STARBOARD'] },
  { target: 'SEASHELL', clue: 'the hard empty home of a sea creature, found on the beach', a: 'SEA', b: 'SHELL', decoys: ['HORSE', 'SIDE', 'SICK', 'WEED'], traps: ['SEAHORSE', 'SEASIDE', 'SEASICK', 'SEAWEED'] },
  { target: 'FIREWORK', clue: 'a rocket that bursts into coloured sparks in the night sky', a: 'FIRE', b: 'WORK', decoys: ['FLY', 'BALL', 'PLACE', 'MAN'], traps: ['FIREFLY', 'FIREBALL', 'FIREPLACE', 'FIREMAN', 'WORKPLACE', 'WORKMAN'] },
  { target: 'SNOWFLAKE', clue: 'a tiny crystal of ice that falls from winter clouds', a: 'SNOW', b: 'FLAKE', decoys: ['MAN', 'BALL', 'STORM', 'DROP'], traps: ['SNOWMAN', 'SNOWBALL', 'SNOWSTORM', 'SNOWDROP'] },
  { target: 'BUTTERCUP', clue: 'a small yellow wildflower with shiny petals', a: 'BUTTER', b: 'CUP', decoys: ['FLY', 'MILK', 'SCOTCH', 'CAKE'], traps: ['BUTTERFLY', 'BUTTERMILK', 'BUTTERSCOTCH', 'BUTTERCAKE', 'CUPCAKE'] },
  { target: 'HONEYCOMB', clue: 'wax cells in a hive where bees store honey', a: 'HONEY', b: 'COMB', decoys: ['MOON', 'BEE', 'POT', 'DEW'], traps: ['HONEYMOON', 'HONEYBEE', 'HONEYPOT', 'HONEYDEW'] },
  { target: 'WATERMELON', clue: 'a big green fruit with red juicy flesh and black seeds', a: 'WATER', b: 'MELON', decoys: ['FALL', 'PROOF', 'FRONT', 'WAY'], traps: ['WATERFALL', 'WATERPROOF', 'WATERFRONT', 'WATERWAY'] },
  { target: 'THUNDERBOLT', clue: 'a sudden flash of lightning with a great crack of thunder', a: 'THUNDER', b: 'BOLT', decoys: ['STORM', 'CLOUD', 'HEAD', 'BIRD'], traps: ['THUNDERSTORM', 'THUNDERCLOUD', 'THUNDERHEAD', 'THUNDERBIRD'] },
  { target: 'KEYHOLE', clue: 'the little hole you put a key into to unlock a door', a: 'KEY', b: 'HOLE', decoys: ['BOARD', 'WORD', 'NOTE', 'STONE'], traps: ['KEYBOARD', 'KEYWORD', 'KEYNOTE', 'KEYSTONE'] },
  { target: 'LADYBIRD', clue: 'in Britain, the name for a small red beetle with black spots', a: 'LADY', b: 'BIRD', decoys: ['BUG', 'FINGER', 'SLIPPER', 'LUCK'], traps: ['LADYBUG', 'LADYFINGER', 'LADYSLIPPER', 'LADYLUCK'] },
  { target: 'DRAGONFRUIT', clue: 'a bright pink fruit with white flesh and black seeds', a: 'DRAGON', b: 'FRUIT', decoys: ['FLY', 'TREE', 'FIRE', 'BLOOD'], traps: ['DRAGONFLY', 'DRAGONTREE', 'DRAGONFIRE', 'DRAGONBLOOD', 'FIREFLY'] },
  { target: 'JELLYBEAN', clue: 'a small bean-shaped sweet with a hard coloured shell', a: 'JELLY', b: 'BEAN', decoys: ['FISH', 'ROLL', 'SHOT', 'SIDE'], traps: ['JELLYFISH', 'JELLYROLL', 'JELLYSHOT'] },
  { target: 'PINECONE', clue: 'the woody cone that falls from a pine tree', a: 'PINE', b: 'CONE', decoys: ['APPLE', 'TREE', 'NUT', 'GROVE'], traps: ['PINEAPPLE', 'PINETREE', 'PINENUT', 'APPLETREE'] },
  { target: 'BLACKBOARD', clue: 'a dark board teachers write on with chalk', a: 'BLACK', b: 'BOARD', decoys: ['BIRD', 'OUT', 'BERRY', 'SMITH'], traps: ['BLACKBIRD', 'BLACKOUT', 'BLACKBERRY', 'BLACKSMITH'] },
  { target: 'BLUEBIRD', clue: 'a small songbird with a bright blue back', a: 'BLUE', b: 'BIRD', decoys: ['BERRY', 'BELL', 'GRASS', 'PRINT'], traps: ['BLUEBERRY', 'BLUEBELL', 'BLUEGRASS', 'BLUEPRINT'] },
  { target: 'FOOTPRINT', clue: 'the mark your foot leaves in soft ground', a: 'FOOT', b: 'PRINT', decoys: ['BALL', 'STEP', 'NOTE', 'PATH'], traps: ['FOOTBALL', 'FOOTSTEP', 'FOOTNOTE', 'FOOTPATH'] },
];

/** Every word the game counts as a real word: all targets and all traps. */
export const KNOWN_WORDS = new Set();
for (const round of ROUNDS) {
  KNOWN_WORDS.add(round.target);
  for (const trap of round.traps) KNOWN_WORDS.add(trap);
}
