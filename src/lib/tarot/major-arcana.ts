import type { MajorArcanaCard } from "./types";

export const MAJOR_ARCANA: MajorArcanaCard[] = [
  {
    id: "the-fool",
    name: "The Fool",
    arcana: "major",
    number: 0,
    numeral: "0",
    keywords: {
      upright: ["beginnings", "innocence", "spontaneity", "free spirit"],
      reversed: ["recklessness", "naivety", "poor judgment", "stagnation"],
    },
    meaning: {
      upright:
        "The Fool signals the start of a new journey, full of optimism, wonder, and unlimited potential. Trust in the unknown and take that leap of faith, even if you cannot see where the path leads.",
      reversed:
        "You may be acting recklessly or refusing to look before you leap. Alternatively, fear of the unknown is holding you back from an important new beginning.",
    },
    description:
      "A young person stands at the edge of a cliff, gazing upward at the sky with a white rose in one hand and a small bundle on a stick in the other. A small white dog leaps at their heels, and snow-capped mountains rise in the distance.",
  },
  {
    id: "the-magician",
    name: "The Magician",
    arcana: "major",
    number: 1,
    numeral: "I",
    keywords: {
      upright: ["willpower", "manifestation", "resourcefulness", "skill"],
      reversed: ["manipulation", "untapped potential", "trickery", "illusion"],
    },
    meaning: {
      upright:
        "You have all the tools and resources you need to manifest your desires. Channel your willpower and focus to turn your vision into reality through deliberate, skilled action.",
      reversed:
        "Your talents may be going to waste, or someone is using their skills to deceive. Look honestly at whether you are manipulating a situation or failing to use your gifts.",
    },
    description:
      "A figure stands before a table bearing a cup, pentacle, sword, and wand. One hand points to the sky and the other to the earth. Above his head floats an infinity symbol, and red roses and white lilies surround him.",
  },
  {
    id: "the-high-priestess",
    name: "The High Priestess",
    arcana: "major",
    number: 2,
    numeral: "II",
    keywords: {
      upright: ["intuition", "mystery", "inner knowledge", "the subconscious"],
      reversed: ["secrets", "withdrawal", "silence", "blocked intuition"],
    },
    meaning: {
      upright:
        "The High Priestess calls you to look inward and trust your intuition. Hidden knowledge is available to you if you quiet the conscious mind and listen to the deeper voice within.",
      reversed:
        "You may be ignoring your intuition or keeping secrets that need to come to light. There is a disconnect between your inner knowing and your outward actions.",
    },
    description:
      "A serene woman sits between two pillars, one black and one white, marked B and J. She wears a crown of the moon's phases and holds a scroll labeled TORA. A veil decorated with pomegranates hangs behind her, and a crescent moon rests at her feet.",
  },
  {
    id: "the-empress",
    name: "The Empress",
    arcana: "major",
    number: 3,
    numeral: "III",
    keywords: {
      upright: ["abundance", "nurturing", "fertility", "nature"],
      reversed: ["dependence", "smothering", "creative block", "neglect"],
    },
    meaning: {
      upright:
        "The Empress embodies fertile creativity, sensual abundance, and maternal care. This is a time of growth and flourishing; nurture your projects and relationships and let beauty surround you.",
      reversed:
        "You may be neglecting self-care or smothering those around you with excessive attention. Creative energy feels blocked, or you are overly dependent on others for your sense of worth.",
    },
    description:
      "A regal woman reclines on a throne of cushions amid a lush, golden wheat field. She wears a crown of twelve stars and a gown patterned with pomegranates. A heart-shaped shield bearing the symbol of Venus rests beside her, and a forest and stream flow in the background.",
  },
  {
    id: "the-emperor",
    name: "The Emperor",
    arcana: "major",
    number: 4,
    numeral: "IV",
    keywords: {
      upright: ["authority", "structure", "stability", "leadership"],
      reversed: ["tyranny", "rigidity", "domination", "inflexibility"],
    },
    meaning: {
      upright:
        "The Emperor represents solid foundations, clear authority, and disciplined leadership. Establish order and structure in your life, and take command of your situation with confidence and rational thought.",
      reversed:
        "Authority has become overbearing, either in yourself or someone around you. Excessive control and rigidity are stifling growth; find a way to balance power with compassion.",
    },
    description:
      "A stern, bearded figure sits upon a stone throne carved with ram's heads. He wears armor beneath a red robe and holds an ankh scepter in one hand and an orb in the other. Barren mountains rise behind him under an orange sky.",
  },
  {
    id: "the-hierophant",
    name: "The Hierophant",
    arcana: "major",
    number: 5,
    numeral: "V",
    keywords: {
      upright: ["tradition", "spiritual guidance", "conformity", "education"],
      reversed: ["rebellion", "unorthodoxy", "personal beliefs", "restriction"],
    },
    meaning: {
      upright:
        "The Hierophant points to established traditions, spiritual teachings, and shared cultural values. Seek wisdom from a trusted mentor or institution, and honor the knowledge that has been passed down.",
      reversed:
        "You are questioning convention and forging your own spiritual or philosophical path. Rigid dogma no longer serves you, and it is time to trust your own inner authority.",
    },
    description:
      "A robed religious figure sits between two grey pillars, raising one hand in blessing while holding a triple-cross scepter. Two acolytes kneel before him, and two crossed keys lie at his feet. He wears an elaborate triple crown.",
  },
  {
    id: "the-lovers",
    name: "The Lovers",
    arcana: "major",
    number: 6,
    numeral: "VI",
    keywords: {
      upright: ["love", "harmony", "partnership", "choices"],
      reversed: ["disharmony", "imbalance", "misalignment", "indecision"],
    },
    meaning: {
      upright:
        "The Lovers speaks to deep connection, alignment of values, and meaningful choice. A significant relationship or decision is before you; choose with both your heart and your highest principles.",
      reversed:
        "There is a lack of harmony in a relationship or an inner conflict about an important choice. Misaligned values are creating tension; honest self-examination is needed before moving forward.",
    },
    description:
      "A nude man and woman stand beneath the archangel Raphael, who spreads his arms in blessing. Behind the woman grows the Tree of Knowledge with a serpent coiled around it; behind the man stands the Tree of Life with twelve flames. A volcanic mountain rises between them.",
  },
  {
    id: "the-chariot",
    name: "The Chariot",
    arcana: "major",
    number: 7,
    numeral: "VII",
    keywords: {
      upright: ["determination", "willpower", "triumph", "control"],
      reversed: ["lack of direction", "aggression", "scattered energy", "defeat"],
    },
    meaning: {
      upright:
        "The Chariot charges forward through obstacles with sheer force of will. You can achieve victory by harnessing opposing forces and maintaining unwavering focus on your goal.",
      reversed:
        "You feel pulled in different directions and lack the focus to move forward. Aggression or force alone will not win this battle; you must regain inner discipline before you can advance.",
    },
    description:
      "An armored figure stands in a stone chariot beneath a starry canopy, holding no reins. Two sphinxes, one black and one white, sit before the chariot. The warrior wears a crown topped with a star, and a city skyline stretches behind him.",
  },
  {
    id: "strength",
    name: "Strength",
    arcana: "major",
    number: 8,
    numeral: "VIII",
    keywords: {
      upright: ["courage", "patience", "compassion", "inner strength"],
      reversed: ["self-doubt", "weakness", "insecurity", "raw emotion"],
    },
    meaning: {
      upright:
        "True strength is found not in brute force but in quiet courage, patience, and compassion. Gently tame your inner fears and impulses; your soft power is more potent than you realize.",
      reversed:
        "Self-doubt and insecurity are undermining your confidence. You may be giving in to fear or trying to overpower a situation that calls for a gentler touch.",
    },
    description:
      "A woman calmly opens the jaws of a lion, not with force but with gentle assurance. An infinity symbol floats above her head. She wears a white robe adorned with flowers, and a lush green landscape extends behind her.",
  },
  {
    id: "the-hermit",
    name: "The Hermit",
    arcana: "major",
    number: 9,
    numeral: "IX",
    keywords: {
      upright: ["solitude", "introspection", "inner guidance", "wisdom"],
      reversed: ["isolation", "loneliness", "withdrawal", "lost direction"],
    },
    meaning: {
      upright:
        "The Hermit invites you to withdraw from the noise of the world and seek answers within. Solitude and quiet reflection will illuminate the path forward and deepen your understanding of yourself.",
      reversed:
        "Healthy solitude has turned into painful isolation, or you are avoiding necessary self-reflection. You may be wandering without purpose; seek a guiding light, whether from within or from a trusted source.",
    },
    description:
      "An aged, cloaked figure stands atop a snowy mountain peak, holding a lantern containing a six-pointed star in one hand and a long staff in the other. The background is a vast, dark grey sky, and he looks down at the path below.",
  },
  {
    id: "wheel-of-fortune",
    name: "Wheel of Fortune",
    arcana: "major",
    number: 10,
    numeral: "X",
    keywords: {
      upright: ["cycles", "fate", "turning point", "destiny"],
      reversed: ["bad luck", "resistance to change", "stagnation", "setbacks"],
    },
    meaning: {
      upright:
        "The Wheel turns, bringing change, opportunity, and the unfolding of destiny. Embrace the natural cycles of life; what rises must fall and what falls will rise again. Fortune is shifting in your favor.",
      reversed:
        "You may be resisting an inevitable change or feeling caught in a cycle of misfortune. External forces seem beyond your control, but how you respond to setbacks will define the outcome.",
    },
    description:
      "A great wheel floats in the sky, inscribed with alchemical symbols and the letters T-A-R-O. A sphinx holding a sword sits atop the wheel, a serpent descends on the left, and Anubis rises on the right. Four winged creatures read books in the corners of the card.",
  },
  {
    id: "justice",
    name: "Justice",
    arcana: "major",
    number: 11,
    numeral: "XI",
    keywords: {
      upright: ["fairness", "truth", "accountability", "law"],
      reversed: ["dishonesty", "injustice", "avoidance", "bias"],
    },
    meaning: {
      upright:
        "Justice demands honesty, accountability, and fair dealing. The consequences of your actions are coming due; if you have acted with integrity, the outcome will be just. Seek truth above all.",
      reversed:
        "Something is out of balance, and dishonesty or avoidance of responsibility is at the root. You may be refusing to see the truth or experiencing an unjust situation that calls for courage to address.",
    },
    description:
      "A crowned figure sits on a throne between two pillars, holding an upright sword in the right hand and a set of balanced scales in the left. A purple veil hangs behind the throne, and the figure's expression is impartial and unwavering.",
  },
  {
    id: "the-hanged-man",
    name: "The Hanged Man",
    arcana: "major",
    number: 12,
    numeral: "XII",
    keywords: {
      upright: ["surrender", "new perspective", "letting go", "pause"],
      reversed: ["stalling", "resistance", "martyrdom", "indecision"],
    },
    meaning: {
      upright:
        "The Hanged Man asks you to surrender, pause, and see the world from an entirely different angle. By releasing the need to control, you gain profound insight and spiritual clarity.",
      reversed:
        "You are resisting a necessary sacrifice or stalling when action is needed. Playing the martyr or clinging to old ways of thinking keeps you stuck in a pattern that no longer serves you.",
    },
    description:
      "A man hangs upside down from a living T-shaped tree, suspended by one foot. His free leg is bent behind the other, forming a cross. A golden halo surrounds his head, and his expression is calm and contemplative rather than distressed.",
  },
  {
    id: "death",
    name: "Death",
    arcana: "major",
    number: 13,
    numeral: "XIII",
    keywords: {
      upright: ["transformation", "endings", "transition", "release"],
      reversed: ["resistance to change", "stagnation", "fear of endings", "decay"],
    },
    meaning: {
      upright:
        "Death marks a profound transformation: the necessary ending of one chapter so that a new one can begin. Release what no longer serves you; this closure, though painful, clears the way for renewal.",
      reversed:
        "You are clinging to something that has already run its course, and this resistance is causing stagnation. The fear of letting go is prolonging your suffering; accept the transition that awaits.",
    },
    description:
      "A skeleton in black armor rides a white horse through a landscape where a king has fallen. A bishop approaches with clasped hands, a maiden turns away, and a child offers flowers. A river flows in the background toward two towers, and the sun rises between them.",
  },
  {
    id: "temperance",
    name: "Temperance",
    arcana: "major",
    number: 14,
    numeral: "XIV",
    keywords: {
      upright: ["balance", "moderation", "patience", "harmony"],
      reversed: ["excess", "imbalance", "impatience", "discord"],
    },
    meaning: {
      upright:
        "Temperance calls for balance, patience, and the blending of opposites into a harmonious whole. Take the middle path and allow things to unfold in their own time; moderation brings healing.",
      reversed:
        "Your life is out of balance, pulled toward excess or extremes. Impatience and lack of moderation are creating discord; step back and find the calm center before pushing forward.",
    },
    description:
      "A winged angel stands with one foot on land and one in a pool of water, pouring liquid between two cups in a continuous flow. A path winds from the water toward distant mountains where a golden crown of light shines. Irises bloom at the water's edge.",
  },
  {
    id: "the-devil",
    name: "The Devil",
    arcana: "major",
    number: 15,
    numeral: "XV",
    keywords: {
      upright: ["bondage", "shadow self", "attachment", "materialism"],
      reversed: ["liberation", "release", "reclaiming power", "detachment"],
    },
    meaning: {
      upright:
        "The Devil reveals the chains of addiction, unhealthy attachment, or materialism that hold you captive. Look honestly at what controls you; these bonds are often more self-imposed than they appear.",
      reversed:
        "You are breaking free from a pattern of bondage, whether an addiction, toxic relationship, or limiting belief. The chains are loosening, and you are reclaiming your personal power.",
    },
    description:
      "A great horned, bat-winged devil crouches on a dark pedestal. A nude man and woman stand chained loosely to the pedestal, each bearing small horns and tails. An inverted pentagram blazes above the devil's head, and he raises one hand with an open palm.",
  },
  {
    id: "the-tower",
    name: "The Tower",
    arcana: "major",
    number: 16,
    numeral: "XVI",
    keywords: {
      upright: ["upheaval", "sudden change", "revelation", "awakening"],
      reversed: ["avoidance", "fear of change", "delayed disaster", "resistance"],
    },
    meaning: {
      upright:
        "The Tower brings sudden, often shocking upheaval that shatters false structures and illusions. Though the destruction feels devastating, it clears away what was built on unstable ground so that truth can emerge.",
      reversed:
        "You sense that a collapse is coming but are desperately trying to hold things together. Avoiding the inevitable only delays the reckoning; sometimes you must let the old structure fall.",
    },
    description:
      "A tall stone tower perched on a rocky peak is struck by a bolt of lightning, blowing off its golden crown. Flames burst from the windows, and two figures tumble headlong from the tower against a dark sky. Twenty-two drops of flame rain down around them.",
  },
  {
    id: "the-star",
    name: "The Star",
    arcana: "major",
    number: 17,
    numeral: "XVII",
    keywords: {
      upright: ["hope", "inspiration", "renewal", "serenity"],
      reversed: ["despair", "disconnection", "lack of faith", "discouragement"],
    },
    meaning: {
      upright:
        "After the storm of the Tower, the Star shines with gentle hope and healing. Trust that you are being guided toward renewal; pour your energy freely and have faith that the universe is replenishing you.",
      reversed:
        "You have lost touch with hope and feel disconnected from your sense of purpose. Faith has wavered, but the light has not gone out; you must look within to rediscover it.",
    },
    description:
      "A nude woman kneels at the edge of a pool, pouring water from two jugs: one onto the land and one into the water. Above her shines one great eight-pointed star surrounded by seven smaller stars. A bird perches in a tree in the distance, and the landscape is green and open.",
  },
  {
    id: "the-moon",
    name: "The Moon",
    arcana: "major",
    number: 18,
    numeral: "XVIII",
    keywords: {
      upright: ["illusion", "fear", "the unconscious", "anxiety"],
      reversed: ["clarity", "release of fear", "truth revealed", "overcoming anxiety"],
    },
    meaning: {
      upright:
        "The Moon warns that things are not as they seem. Illusions, fears, and projections from the subconscious cloud your perception. Navigate carefully through this uncertain terrain and do not trust appearances.",
      reversed:
        "The fog of confusion is lifting and hidden truths are coming to light. Anxiety and fear begin to release their grip as you see through the illusions that once deceived you.",
    },
    description:
      "A full moon with a serene face hangs in the night sky between two towers. A winding path leads from a pool of water into distant mountains. A crayfish emerges from the pool, and a dog and a wolf howl on either side of the path. Drops of light fall from the moon.",
  },
  {
    id: "the-sun",
    name: "The Sun",
    arcana: "major",
    number: 19,
    numeral: "XIX",
    keywords: {
      upright: ["joy", "success", "vitality", "clarity"],
      reversed: ["dampened enthusiasm", "temporary setback", "overconfidence", "burnout"],
    },
    meaning: {
      upright:
        "The Sun radiates warmth, joy, and brilliant clarity. Success and fulfillment are at hand; step into the light with confidence and celebrate the vitality and abundance flowing through your life.",
      reversed:
        "The inner spark has dimmed, and joy feels muted or just out of reach. A temporary setback or overconfidence may be blocking the full expression of your light; reconnect with what genuinely brings you happiness.",
    },
    description:
      "A radiant sun with a benevolent face blazes in a bright sky. A joyful, naked child rides a calm white horse, arms outstretched in celebration. Four sunflowers grow tall behind a low grey wall, and the scene is bathed in golden light.",
  },
  {
    id: "judgement",
    name: "Judgement",
    arcana: "major",
    number: 20,
    numeral: "XX",
    keywords: {
      upright: ["rebirth", "reckoning", "absolution", "calling"],
      reversed: ["self-doubt", "avoidance", "harsh self-judgment", "stagnation"],
    },
    meaning: {
      upright:
        "Judgement sounds the trumpet of awakening and calls you to rise to a higher version of yourself. Reflect honestly on your past, release guilt and regret, and answer the call to your true purpose.",
      reversed:
        "You are avoiding a necessary reckoning with yourself or judging yourself too harshly to move forward. Self-doubt and refusal to learn from the past keep you from the transformation that awaits.",
    },
    description:
      "The archangel Gabriel blows a great trumpet from a bank of clouds, a red cross emblazoned on a white banner. Below, grey-skinned figures rise from open coffins with arms outstretched, men, women, and children awakening. Mountains of water and ice stretch across the horizon.",
  },
  {
    id: "the-world",
    name: "The World",
    arcana: "major",
    number: 21,
    numeral: "XXI",
    keywords: {
      upright: ["completion", "integration", "fulfillment", "wholeness"],
      reversed: ["incompletion", "stagnation", "lack of closure", "emptiness"],
    },
    meaning: {
      upright:
        "The World marks the triumphant completion of a great cycle. You have integrated life's lessons into wisdom and achieved a sense of wholeness. Celebrate this accomplishment before the next journey begins.",
      reversed:
        "A chapter remains unfinished, and true closure eludes you. Something is preventing the sense of completion you seek; identify what loose ends need tying before you can fully move on.",
    },
    description:
      "A dancing figure wrapped in a purple sash floats within a great laurel wreath, holding a wand in each hand. In the four corners of the card appear the same winged creatures from the Wheel of Fortune: a lion, bull, eagle, and angel, each surrounded by clouds.",
  },
];
