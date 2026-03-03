import type { MinorArcanaCard } from "./types";

export const MINOR_ARCANA: MinorArcanaCard[] = [
  // ============================================================
  // WANDS (Fire)
  // ============================================================
  {
    id: "ace-of-wands",
    name: "Ace of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "ace",
    element: "fire",
    keywords: {
      upright: ["inspiration", "new beginnings", "creative spark", "potential"],
      reversed: ["delays", "lack of motivation", "hesitation", "missed opportunity"],
    },
    meaning: {
      upright:
        "A powerful surge of creative energy and inspiration signals the start of a new venture or passion project. This is the seed of enterprise, urging you to act on your vision with confidence.",
      reversed:
        "Creative blocks or delays may be frustrating your ambitions. You may be sitting on an idea without the motivation or courage to bring it to life.",
    },
    description:
      "A hand emerges from a cloud, holding a sprouting wand. Leaves drift through the air, and a distant castle sits atop a green hill beneath a bright sky.",
  },
  {
    id: "two-of-wands",
    name: "Two of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "2",
    element: "fire",
    keywords: {
      upright: ["planning", "future vision", "decisions", "discovery"],
      reversed: ["fear of change", "lack of planning", "playing it safe"],
    },
    meaning: {
      upright:
        "You stand at a crossroads with the world in your hands, contemplating your next move. Bold plans and long-range vision are favored now; step beyond the familiar.",
      reversed:
        "Fear of the unknown may keep you clinging to comfort and routine. A reluctance to plan ahead or take risks could cause stagnation.",
    },
    description:
      "A figure stands on a castle battlement holding a globe in one hand and a wand in the other, gazing out over a vast landscape toward the sea.",
  },
  {
    id: "three-of-wands",
    name: "Three of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "3",
    element: "fire",
    keywords: {
      upright: ["expansion", "foresight", "progress", "exploration"],
      reversed: ["setbacks", "delays", "frustration", "lack of foresight"],
    },
    meaning: {
      upright:
        "Your initial plans are bearing fruit, and opportunities for expansion lie on the horizon. Ships are coming in; continue to think big and broaden your reach.",
      reversed:
        "Anticipated progress may be delayed or fall short of expectations. Poor planning or a narrow perspective could be limiting your growth.",
    },
    description:
      "A cloaked figure stands on a cliff overlooking the sea, watching ships sail into the distance. Three wands are planted firmly in the ground beside them.",
  },
  {
    id: "four-of-wands",
    name: "Four of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "4",
    element: "fire",
    keywords: {
      upright: ["celebration", "harmony", "homecoming", "community"],
      reversed: ["instability", "conflict at home", "lack of support", "transition"],
    },
    meaning: {
      upright:
        "A time of joyful celebration, stability, and reunion. Whether a milestone, wedding, or homecoming, you are surrounded by warmth and communal support.",
      reversed:
        "Domestic tension or a sense of instability disrupts your peace. Celebrations may be postponed, or you feel disconnected from your community.",
    },
    description:
      "Four wands form a canopy decorated with flowers and garlands. Two figures dance joyfully beneath the structure, with a castle and welcoming crowd in the background.",
  },
  {
    id: "five-of-wands",
    name: "Five of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "5",
    element: "fire",
    keywords: {
      upright: ["conflict", "competition", "disagreement", "tension"],
      reversed: ["avoidance of conflict", "compromise", "resolution", "inner conflict"],
    },
    meaning: {
      upright:
        "Clashing egos and competing agendas create chaos and friction. This struggle, while uncomfortable, can sharpen your skills and clarify what you truly stand for.",
      reversed:
        "Conflict is being avoided rather than resolved, or an internal struggle drains your energy. Seek compromise and open dialogue to move forward.",
    },
    description:
      "Five figures brandish wands against one another in a chaotic scuffle. No one appears to be winning; the battle seems more about assertion than harm.",
  },
  {
    id: "six-of-wands",
    name: "Six of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "6",
    element: "fire",
    keywords: {
      upright: ["victory", "recognition", "success", "triumph"],
      reversed: ["ego", "fall from grace", "lack of recognition", "self-doubt"],
    },
    meaning: {
      upright:
        "Public recognition and triumph follow hard-won effort. You are celebrated for your achievements, and your confidence inspires those around you.",
      reversed:
        "Success may go unacknowledged, or inflated ego threatens to undermine your accomplishments. Beware of arrogance or seeking validation from others.",
    },
    description:
      "A rider on horseback carries a laurel-crowned wand through a cheering crowd. The horse is draped in green, and the people raise their wands in salute.",
  },
  {
    id: "seven-of-wands",
    name: "Seven of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "7",
    element: "fire",
    keywords: {
      upright: ["perseverance", "defense", "standing your ground", "courage"],
      reversed: ["overwhelm", "giving up", "exhaustion", "yielding"],
    },
    meaning: {
      upright:
        "You hold the high ground and must defend your position against challengers. Courage and determination will see you through this test of resolve.",
      reversed:
        "The pressure of constant opposition is wearing you down. You may feel overwhelmed or tempted to surrender ground you have rightfully earned.",
    },
    description:
      "A figure stands on a hilltop wielding a wand defensively against six wands rising from below. Their stance is firm despite being outnumbered.",
  },
  {
    id: "eight-of-wands",
    name: "Eight of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "8",
    element: "fire",
    keywords: {
      upright: ["swift action", "momentum", "movement", "rapid progress"],
      reversed: ["delays", "stagnation", "haste", "miscommunication"],
    },
    meaning: {
      upright:
        "Events accelerate and things fall into place with remarkable speed. Communication flows freely, travel is favored, and obstacles clear from your path.",
      reversed:
        "Momentum stalls and messages may be delayed or misunderstood. Impatience and hasty decisions could backfire; slow down and verify before acting.",
    },
    description:
      "Eight wands fly through a clear sky at great speed, angled downward toward a distant landscape of rolling green hills and a winding river.",
  },
  {
    id: "nine-of-wands",
    name: "Nine of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "9",
    element: "fire",
    keywords: {
      upright: ["resilience", "persistence", "grit", "last stand"],
      reversed: ["fatigue", "paranoia", "stubbornness", "burnout"],
    },
    meaning: {
      upright:
        "Though battle-worn and weary, you stand firm. One final challenge remains, and your hard-won experience gives you the strength to see it through.",
      reversed:
        "Exhaustion and hyper-vigilance take their toll. Stubbornness or paranoia may prevent you from accepting help or knowing when to rest.",
    },
    description:
      "A bandaged figure leans on a wand, looking warily over their shoulder. Eight wands stand in a row behind them like a defensive wall.",
  },
  {
    id: "ten-of-wands",
    name: "Ten of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "10",
    element: "fire",
    keywords: {
      upright: ["burden", "responsibility", "overcommitment", "hard work"],
      reversed: ["release", "delegation", "letting go", "breakdown"],
    },
    meaning: {
      upright:
        "You carry a heavy load of responsibilities and obligations. While your dedication is admirable, the weight threatens to crush your spirit if you do not delegate or set boundaries.",
      reversed:
        "Relief comes through releasing what no longer serves you. Learning to delegate and share burdens restores your energy and sense of purpose.",
    },
    description:
      "A figure struggles to carry ten heavy wands toward a distant town. Their back is bent under the weight, their face hidden behind the bundle.",
  },
  {
    id: "page-of-wands",
    name: "Page of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "page",
    element: "fire",
    keywords: {
      upright: ["enthusiasm", "exploration", "free spirit", "new ideas"],
      reversed: ["impatience", "lack of direction", "tantrums", "boredom"],
    },
    meaning: {
      upright:
        "A youthful burst of enthusiasm and curiosity propels you toward new adventures. Embrace the explorer within and let your passion guide you into uncharted territory.",
      reversed:
        "Restless energy without focus leads to scattered efforts and frustration. Impatience or a lack of follow-through may prevent promising ideas from taking root.",
    },
    description:
      "A young figure in a feathered cap stands in a desert landscape, holding a wand upright and gazing at it with wonder and excitement. Salamanders adorn their tunic.",
  },
  {
    id: "knight-of-wands",
    name: "Knight of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "knight",
    element: "fire",
    keywords: {
      upright: ["adventure", "energy", "boldness", "passion"],
      reversed: ["recklessness", "impulsiveness", "burnout", "arrogance"],
    },
    meaning: {
      upright:
        "Fearless and full of fire, you charge forward with passionate conviction. Adventure calls, and your boldness inspires others to follow your lead.",
      reversed:
        "Impulsive action without forethought leads to chaos and wasted energy. Recklessness or an inflated ego may alienate allies and derail your mission.",
    },
    description:
      "An armored knight on a rearing horse charges forward, wand held high. His cloak billows with flame-like energy, and pyramids dot the arid landscape behind him.",
  },
  {
    id: "queen-of-wands",
    name: "Queen of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "queen",
    element: "fire",
    keywords: {
      upright: ["confidence", "warmth", "determination", "charisma"],
      reversed: ["jealousy", "selfishness", "insecurity", "demanding"],
    },
    meaning: {
      upright:
        "Radiant confidence and magnetic charisma define this moment. You lead with warmth and determination, inspiring loyalty and admiration wherever you go.",
      reversed:
        "Insecurity masked by domineering behavior creates tension and jealousy. A demanding nature or selfishness may push others away rather than draw them near.",
    },
    description:
      "A queen sits on a throne adorned with lions and sunflowers, holding a wand in one hand and a sunflower in the other. A black cat sits at her feet.",
  },
  {
    id: "king-of-wands",
    name: "King of Wands",
    arcana: "minor",
    suit: "wands",
    rank: "king",
    element: "fire",
    keywords: {
      upright: ["leadership", "vision", "entrepreneurship", "honor"],
      reversed: ["tyranny", "ruthlessness", "impulsiveness", "overbearing"],
    },
    meaning: {
      upright:
        "A natural-born leader with grand vision and the will to manifest it. You command respect through integrity and inspire others to rally behind a shared purpose.",
      reversed:
        "Leadership warped by ego becomes tyranny. Ruthless ambition or an overbearing manner may achieve short-term gains but erode trust and loyalty.",
    },
    description:
      "A king sits on a throne carved with lions and salamanders, holding a living wand. His robes are fiery orange, and a small salamander rests at his feet.",
  },

  // ============================================================
  // CUPS (Water)
  // ============================================================
  {
    id: "ace-of-cups",
    name: "Ace of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "ace",
    element: "water",
    keywords: {
      upright: ["new love", "compassion", "emotional awakening", "intuition"],
      reversed: ["emotional loss", "blocked feelings", "emptiness", "repression"],
    },
    meaning: {
      upright:
        "An overflowing cup signals the beginning of deep emotional fulfillment, whether in love, creativity, or spiritual connection. Open your heart to receive this gift.",
      reversed:
        "Emotional numbness or repression blocks the flow of love and compassion. You may feel empty inside or struggle to connect with your own feelings.",
    },
    description:
      "A hand extends from a cloud, offering a golden chalice overflowing with five streams of water. A dove descends into the cup, and lotus blossoms float on the waters below.",
  },
  {
    id: "two-of-cups",
    name: "Two of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "2",
    element: "water",
    keywords: {
      upright: ["partnership", "mutual attraction", "unity", "connection"],
      reversed: ["imbalance", "broken trust", "separation", "disharmony"],
    },
    meaning: {
      upright:
        "A deep and reciprocal connection forms between two souls. Whether romantic or platonic, this bond is built on mutual respect, attraction, and shared understanding.",
      reversed:
        "An imbalance of feeling or trust threatens a close relationship. Miscommunication or unmet needs may lead to disconnection or painful separation.",
    },
    description:
      "Two figures face each other, exchanging cups in a gesture of mutual pledge. Above them, a winged lion's head hovers over a caduceus, symbolizing sacred union.",
  },
  {
    id: "three-of-cups",
    name: "Three of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "3",
    element: "water",
    keywords: {
      upright: ["celebration", "friendship", "joy", "community"],
      reversed: ["overindulgence", "gossip", "isolation", "exclusion"],
    },
    meaning: {
      upright:
        "Raise your cup in celebration with those you cherish. Friendship, creative collaboration, and shared joy bring abundance and emotional nourishment.",
      reversed:
        "Social excess or toxic group dynamics undermine genuine connection. Gossip, exclusion, or overindulgence in pleasure may leave you feeling hollow.",
    },
    description:
      "Three women dance in a circle, raising their cups high in a toast. Fruits and flowers surround them, evoking a harvest festival of abundance and merriment.",
  },
  {
    id: "four-of-cups",
    name: "Four of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "4",
    element: "water",
    keywords: {
      upright: ["apathy", "contemplation", "discontent", "meditation"],
      reversed: ["awareness", "acceptance", "new perspective", "motivation"],
    },
    meaning: {
      upright:
        "Boredom and emotional withdrawal cloud your vision, causing you to overlook the opportunities being offered. Introspection is needed, but do not let it become stagnation.",
      reversed:
        "A fresh perspective breaks through apathy and discontent. You begin to notice what was always there, finding renewed motivation and gratitude.",
    },
    description:
      "A figure sits beneath a tree with arms crossed, staring at three cups on the ground. A hand from a cloud offers a fourth cup, but the figure does not notice.",
  },
  {
    id: "five-of-cups",
    name: "Five of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "5",
    element: "water",
    keywords: {
      upright: ["grief", "loss", "regret", "disappointment"],
      reversed: ["acceptance", "moving on", "finding peace", "forgiveness"],
    },
    meaning: {
      upright:
        "Grief and regret consume your attention as you mourn what has been lost. While the pain is real, two cups still stand behind you, waiting to be noticed.",
      reversed:
        "Healing begins as you accept what cannot be changed and turn toward what remains. Forgiveness and emotional release allow you to move forward.",
    },
    description:
      "A cloaked figure stands with bowed head before three spilled cups. Behind them, two cups remain upright, and a bridge leads across a river to a distant home.",
  },
  {
    id: "six-of-cups",
    name: "Six of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "6",
    element: "water",
    keywords: {
      upright: ["nostalgia", "innocence", "reunion", "childhood memories"],
      reversed: ["living in the past", "naivety", "unrealistic expectations"],
    },
    meaning: {
      upright:
        "Warm memories and a spirit of innocence color this moment. A reunion with someone from your past or a return to simpler joys brings comfort and sweetness.",
      reversed:
        "Dwelling too long in the past prevents you from engaging with the present. Naivety or rose-tinted nostalgia may distort your perception of reality.",
    },
    description:
      "A young boy offers a cup filled with flowers to a smaller child in a garden courtyard. Six cups overflow with blossoms, and an old village stands in the background.",
  },
  {
    id: "seven-of-cups",
    name: "Seven of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "7",
    element: "water",
    keywords: {
      upright: ["illusion", "fantasy", "choices", "wishful thinking"],
      reversed: ["clarity", "decisiveness", "focus", "reality check"],
    },
    meaning: {
      upright:
        "A dazzling array of options and fantasies tempts you, but not all that glitters is real. Discernment is essential; ground your dreams in reality before committing.",
      reversed:
        "The fog of illusion lifts, revealing what is truly worthwhile. Clarity and focus help you cut through fantasy and commit to a realistic course of action.",
    },
    description:
      "A silhouetted figure gazes up at seven cups floating in the clouds. Each cup holds a different vision: a castle, jewels, a wreath, a dragon, a glowing figure, a snake, and a veiled mystery.",
  },
  {
    id: "eight-of-cups",
    name: "Eight of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "8",
    element: "water",
    keywords: {
      upright: ["departure", "withdrawal", "seeking deeper meaning", "letting go"],
      reversed: ["fear of change", "stagnation", "clinging", "aimless drifting"],
    },
    meaning: {
      upright:
        "You walk away from what no longer fulfills you in search of deeper meaning and truth. This departure, though painful, is an act of courage and spiritual growth.",
      reversed:
        "Fear of the unknown keeps you tethered to situations that have run their course. You may drift aimlessly rather than making the difficult choice to leave.",
    },
    description:
      "A cloaked figure walks away from eight neatly stacked cups under a crescent moon. They climb a rocky path toward distant mountains, leaving the cups behind.",
  },
  {
    id: "nine-of-cups",
    name: "Nine of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "9",
    element: "water",
    keywords: {
      upright: ["contentment", "satisfaction", "wish fulfillment", "gratitude"],
      reversed: ["greed", "dissatisfaction", "materialism", "superficiality"],
    },
    meaning: {
      upright:
        "Known as the wish card, this signals emotional satisfaction and the fulfillment of heartfelt desires. Enjoy this moment of abundance and be grateful for what you have achieved.",
      reversed:
        "Material comfort fails to bring inner happiness. Greed, smugness, or shallow pleasures may mask a deeper dissatisfaction that possessions cannot cure.",
    },
    description:
      "A well-fed figure sits contentedly on a wooden bench with arms folded, smiling. Behind them, nine golden cups are arranged in an arc on a draped blue cloth.",
  },
  {
    id: "ten-of-cups",
    name: "Ten of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "10",
    element: "water",
    keywords: {
      upright: ["happiness", "family harmony", "fulfillment", "emotional bliss"],
      reversed: ["broken family", "disharmony", "misalignment", "unmet expectations"],
    },
    meaning: {
      upright:
        "A vision of lasting happiness and emotional wholeness radiates through your life. Family harmony, deep love, and a sense of belonging create a true happily-ever-after.",
      reversed:
        "The ideal of domestic bliss feels out of reach. Family conflict, misaligned values, or shattered expectations challenge your sense of emotional security.",
    },
    description:
      "A joyful couple raises their arms toward a rainbow of ten cups in the sky. Two children play beside them, and a cozy home nestles in a green, sunlit landscape.",
  },
  {
    id: "page-of-cups",
    name: "Page of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "page",
    element: "water",
    keywords: {
      upright: ["creative beginnings", "curiosity", "intuitive messages", "sensitivity"],
      reversed: ["emotional immaturity", "creative block", "escapism", "insecurity"],
    },
    meaning: {
      upright:
        "A gentle, imaginative spirit delivers an unexpected message from the heart. Stay open to intuitive nudges and creative inspiration, even if they seem whimsical.",
      reversed:
        "Emotional immaturity or escapism into fantasy prevents genuine connection and growth. Creative blocks may arise from fear of vulnerability or rejection.",
    },
    description:
      "A young figure in a floral tunic stands by the sea, holding a cup from which a small fish emerges, surprising them. Their expression is one of gentle wonder.",
  },
  {
    id: "knight-of-cups",
    name: "Knight of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "knight",
    element: "water",
    keywords: {
      upright: ["romance", "charm", "idealism", "emotional pursuit"],
      reversed: ["moodiness", "unrealistic expectations", "jealousy", "manipulation"],
    },
    meaning: {
      upright:
        "A romantic and idealistic figure rides forth bearing an emotional offer or creative proposal. Follow your heart with grace and let your imagination lead the way.",
      reversed:
        "Charm conceals manipulation, or unrealistic expectations set the stage for disappointment. Moodiness and emotional volatility undermine your romantic or creative pursuits.",
    },
    description:
      "A knight in shining armor rides a white horse at a gentle pace, extending a golden cup as an offering. His winged helmet and cloak suggest a messenger of the heart.",
  },
  {
    id: "queen-of-cups",
    name: "Queen of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "queen",
    element: "water",
    keywords: {
      upright: ["compassion", "intuition", "emotional depth", "nurturing"],
      reversed: ["emotional manipulation", "codependency", "overwhelm", "martyrdom"],
    },
    meaning: {
      upright:
        "Deep intuition and compassionate wisdom guide you. You nurture others from a wellspring of emotional intelligence, offering empathy without losing yourself.",
      reversed:
        "Emotional overwhelm or codependency drains your inner resources. Martyrdom or subtle manipulation may replace genuine nurturing, harming you and those you care for.",
    },
    description:
      "A serene queen sits on a throne at the water's edge, gazing into an ornate, lidded chalice. Cherubs and sea creatures adorn her throne, and calm waters surround her.",
  },
  {
    id: "king-of-cups",
    name: "King of Cups",
    arcana: "minor",
    suit: "cups",
    rank: "king",
    element: "water",
    keywords: {
      upright: ["emotional balance", "diplomacy", "wisdom", "calm authority"],
      reversed: ["emotional repression", "volatility", "coldness", "manipulation"],
    },
    meaning: {
      upright:
        "Mastery over the emotional realm allows you to lead with compassion and calm authority. You balance heart and mind, offering wise counsel and steady guidance.",
      reversed:
        "Emotional suppression or volatility beneath a composed exterior creates inner turmoil. Coldness or manipulative control replaces genuine emotional leadership.",
    },
    description:
      "A king sits on a stone throne floating on turbulent seas, holding a cup in one hand and a scepter in the other. A fish leaps from the water and a ship sails behind him.",
  },

  // ============================================================
  // SWORDS (Air)
  // ============================================================
  {
    id: "ace-of-swords",
    name: "Ace of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "ace",
    element: "air",
    keywords: {
      upright: ["clarity", "breakthrough", "truth", "mental power"],
      reversed: ["confusion", "misinformation", "chaos", "clouded judgment"],
    },
    meaning: {
      upright:
        "A flash of mental clarity cuts through confusion, revealing the truth of a situation. This breakthrough moment empowers you to act with intellectual precision and conviction.",
      reversed:
        "Muddled thinking or deliberate misinformation clouds your judgment. Without clarity, decisions made now may be poorly founded or lead to unnecessary conflict.",
    },
    description:
      "A hand emerges from a cloud, gripping an upright sword crowned with a golden wreath and laurel branches. Rugged mountains rise in the background beneath a grey sky.",
  },
  {
    id: "two-of-swords",
    name: "Two of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "2",
    element: "air",
    keywords: {
      upright: ["indecision", "stalemate", "avoidance", "difficult choices"],
      reversed: ["information overload", "emotional turmoil", "tough decision made"],
    },
    meaning: {
      upright:
        "You sit blindfolded at a crossroads, unable or unwilling to face a difficult choice. Avoidance offers temporary peace, but the decision cannot be delayed forever.",
      reversed:
        "The blindfold is removed, and the full weight of a difficult truth hits you. Though painful, facing the information allows you to finally move forward.",
    },
    description:
      "A blindfolded woman sits before a calm sea, holding two crossed swords in perfect balance. A crescent moon hangs in the night sky above the still water.",
  },
  {
    id: "three-of-swords",
    name: "Three of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "3",
    element: "air",
    keywords: {
      upright: ["heartbreak", "sorrow", "grief", "painful truth"],
      reversed: ["healing", "forgiveness", "recovery", "releasing pain"],
    },
    meaning: {
      upright:
        "Piercing sorrow strikes the heart through betrayal, loss, or painful revelation. This wound, though deep, brings a necessary truth that must be faced before healing can begin.",
      reversed:
        "The worst of the pain begins to subside as you process grief and find forgiveness. Recovery is underway, though scars may linger as reminders of lessons learned.",
    },
    description:
      "Three swords pierce a bright red heart suspended against a backdrop of heavy rain clouds and grey skies. The image is stark and unmistakable in its sorrow.",
  },
  {
    id: "four-of-swords",
    name: "Four of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "4",
    element: "air",
    keywords: {
      upright: ["rest", "recovery", "contemplation", "solitude"],
      reversed: ["restlessness", "burnout", "forced activity", "anxiety"],
    },
    meaning: {
      upright:
        "A period of necessary rest and mental recuperation is at hand. Step back from conflict and stress to restore your energy through quiet contemplation and solitude.",
      reversed:
        "Restlessness prevents the rest you desperately need, or you are forced back into action before you have fully recovered. Anxiety disrupts your peace of mind.",
    },
    description:
      "A knight lies in repose on a stone tomb, hands folded in prayer. Three swords hang on the wall above, and one lies beneath the effigy. A stained-glass window glows softly.",
  },
  {
    id: "five-of-swords",
    name: "Five of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "5",
    element: "air",
    keywords: {
      upright: ["defeat", "betrayal", "conflict", "hollow victory"],
      reversed: ["reconciliation", "moving on", "forgiveness", "lingering resentment"],
    },
    meaning: {
      upright:
        "A battle has been won, but at great cost. The victor gloats while the defeated walk away in shame. Consider whether winning this fight was worth what you lost in the process.",
      reversed:
        "The aftermath of conflict begins to settle as parties seek reconciliation or simply walk away. Lingering resentment must be released for true peace to return.",
    },
    description:
      "A smirking figure holds three swords while two others lie on the ground. Two defeated figures walk away toward a stormy sea, heads bowed in dejection.",
  },
  {
    id: "six-of-swords",
    name: "Six of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "6",
    element: "air",
    keywords: {
      upright: ["transition", "moving on", "recovery", "leaving behind"],
      reversed: ["resistance to change", "unfinished business", "stagnation"],
    },
    meaning: {
      upright:
        "A quiet journey away from turbulence toward calmer waters. Though you carry the weight of past sorrows, each stroke of the oar brings you closer to peace and renewal.",
      reversed:
        "Resistance to necessary change keeps you trapped in troubled waters. Unfinished emotional business or an inability to let go prevents your passage to healing.",
    },
    description:
      "A cloaked figure and a child sit in a boat being ferried across water. Six swords stand upright in the bow. The water is rough on one side but calm on the other.",
  },
  {
    id: "seven-of-swords",
    name: "Seven of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "7",
    element: "air",
    keywords: {
      upright: ["deception", "strategy", "stealth", "cunning"],
      reversed: ["exposure", "confession", "conscience", "coming clean"],
    },
    meaning: {
      upright:
        "Someone acts with cunning and stealth, perhaps taking what does not belong to them. Whether this represents clever strategy or outright deception depends on the context and your intentions.",
      reversed:
        "Hidden truths come to light and deception is exposed. A guilty conscience may prompt confession, or someone's dishonest scheme unravels before their eyes.",
    },
    description:
      "A figure tiptoes away from a military camp, carrying five swords and leaving two behind. They glance back with a sly grin, hoping not to be caught.",
  },
  {
    id: "eight-of-swords",
    name: "Eight of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "8",
    element: "air",
    keywords: {
      upright: ["restriction", "imprisonment", "helplessness", "self-limiting beliefs"],
      reversed: ["liberation", "empowerment", "new perspective", "freedom"],
    },
    meaning: {
      upright:
        "You feel trapped and powerless, bound by circumstances or your own limiting beliefs. The prison, however, is largely of your own making; the bindings are looser than they appear.",
      reversed:
        "The mental shackles loosen as you recognize the power you hold over your own situation. A shift in perspective reveals the path to freedom was always within reach.",
    },
    description:
      "A blindfolded and loosely bound woman stands surrounded by eight swords planted in the muddy ground. A castle looms in the distance, and water pools at her feet.",
  },
  {
    id: "nine-of-swords",
    name: "Nine of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "9",
    element: "air",
    keywords: {
      upright: ["anxiety", "nightmares", "worry", "despair"],
      reversed: ["recovery", "learning to cope", "seeking help", "release of worry"],
    },
    meaning: {
      upright:
        "Dark thoughts and relentless worry rob you of sleep and peace of mind. Anxiety spirals into despair in the dead of night, but many of these fears are worse than reality.",
      reversed:
        "The grip of anxiety begins to loosen as you find healthy ways to cope. Reaching out for support or confronting your fears diminishes their power over you.",
    },
    description:
      "A figure sits upright in bed, face buried in their hands in anguish. Nine swords hang on the dark wall behind them. The quilt is decorated with roses and zodiac symbols.",
  },
  {
    id: "ten-of-swords",
    name: "Ten of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "10",
    element: "air",
    keywords: {
      upright: ["rock bottom", "painful ending", "betrayal", "crisis"],
      reversed: ["recovery", "regeneration", "resisting an ending", "lessons learned"],
    },
    meaning: {
      upright:
        "A devastating ending or betrayal brings you to your lowest point. Though this feels like total defeat, the darkest hour comes just before the dawn; this is the final blow, not an endless state.",
      reversed:
        "You begin to rise from rock bottom, carrying hard-won wisdom. Resisting the inevitable ending only prolongs suffering; accept it and allow regeneration to begin.",
    },
    description:
      "A figure lies face down on the ground with ten swords embedded in their back. A dark sky looms above, but a golden dawn begins to break on the distant horizon.",
  },
  {
    id: "page-of-swords",
    name: "Page of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "page",
    element: "air",
    keywords: {
      upright: ["curiosity", "mental agility", "vigilance", "new ideas"],
      reversed: ["gossip", "deception", "all talk no action", "hasty communication"],
    },
    meaning: {
      upright:
        "A sharp and curious mind hungers for knowledge and truth. Vigilant and quick-witted, you are ready to gather information and champion new ideas with intellectual zeal.",
      reversed:
        "Mental energy turns toward gossip, spying, or empty talk without follow-through. Hasty words spoken without thought may cause unintended harm.",
    },
    description:
      "A young figure stands on windswept ground, holding a sword aloft and looking over their shoulder. Turbulent clouds race across the sky, and birds scatter in the wind.",
  },
  {
    id: "knight-of-swords",
    name: "Knight of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "knight",
    element: "air",
    keywords: {
      upright: ["ambition", "action", "determination", "swift thought"],
      reversed: ["recklessness", "aggression", "no direction", "haste"],
    },
    meaning: {
      upright:
        "Charging forward with fierce determination and razor-sharp focus, nothing can stand in your way. Swift, decisive action driven by clear thought cuts through every obstacle.",
      reversed:
        "Reckless speed without strategy leads to collateral damage. Aggression and tactless communication alienate those around you and may cause your mission to fail.",
    },
    description:
      "A knight on a galloping horse charges through stormy winds, sword raised high. The horse's mane and the knight's plume stream violently backward, suggesting tremendous speed.",
  },
  {
    id: "queen-of-swords",
    name: "Queen of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "queen",
    element: "air",
    keywords: {
      upright: ["independence", "clear boundaries", "perceptive", "direct communication"],
      reversed: ["cold-heartedness", "bitterness", "cruelty", "isolation"],
    },
    meaning: {
      upright:
        "With a keen mind and uncompromising honesty, you see through pretense and speak the truth directly. Clear boundaries and independent judgment are your greatest strengths.",
      reversed:
        "Sharp intellect turns to cold cruelty when the heart is shut off. Bitterness from past pain may lead to harsh judgments and emotional isolation.",
    },
    description:
      "A stern queen sits on a stone throne high among the clouds, holding an upright sword in her right hand. Her left hand is extended in a gesture of acknowledgment. A single bird flies in the sky.",
  },
  {
    id: "king-of-swords",
    name: "King of Swords",
    arcana: "minor",
    suit: "swords",
    rank: "king",
    element: "air",
    keywords: {
      upright: ["authority", "intellect", "truth", "ethical leadership"],
      reversed: ["abuse of power", "manipulation", "tyranny", "dishonesty"],
    },
    meaning: {
      upright:
        "Supreme intellectual authority wielded with fairness and ethical conviction. You judge situations with razor clarity and communicate truth without fear or favor.",
      reversed:
        "Intellectual power becomes a weapon of manipulation and control. Dishonesty, abuse of authority, or tyrannical decision-making undermine justice and trust.",
    },
    description:
      "A king in blue robes sits on a throne adorned with butterflies and crescent moons, holding an upright sword. His expression is stern but fair. Trees bend in the wind behind him.",
  },

  // ============================================================
  // PENTACLES (Earth)
  // ============================================================
  {
    id: "ace-of-pentacles",
    name: "Ace of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "ace",
    element: "earth",
    keywords: {
      upright: ["new opportunity", "prosperity", "manifestation", "abundance"],
      reversed: ["missed opportunity", "scarcity mindset", "poor planning", "instability"],
    },
    meaning: {
      upright:
        "A golden opportunity for material and financial growth appears before you. This is the seed of prosperity; plant it wisely through disciplined effort and practical planning.",
      reversed:
        "A promising opportunity slips through your fingers due to poor planning or a scarcity mindset. Financial instability or missed chances demand a reassessment of your approach.",
    },
    description:
      "A hand emerges from a cloud, offering a golden pentacle above a lush garden. An archway of hedges leads to a path winding through green mountains.",
  },
  {
    id: "two-of-pentacles",
    name: "Two of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "2",
    element: "earth",
    keywords: {
      upright: ["balance", "adaptability", "juggling priorities", "flexibility"],
      reversed: ["imbalance", "overextension", "disorganization", "financial stress"],
    },
    meaning: {
      upright:
        "You skillfully juggle multiple responsibilities and financial demands. Adaptability and a lighthearted approach help you maintain balance amidst shifting circumstances.",
      reversed:
        "Too many demands pull you in different directions, and the balance tips. Overcommitment, disorganization, or financial strain threatens to overwhelm you.",
    },
    description:
      "A young figure dances while juggling two pentacles connected by an infinity loop. Behind them, two ships ride enormous waves on a turbulent sea.",
  },
  {
    id: "three-of-pentacles",
    name: "Three of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "3",
    element: "earth",
    keywords: {
      upright: ["teamwork", "craftsmanship", "collaboration", "skill"],
      reversed: ["lack of teamwork", "mediocrity", "misalignment", "poor quality"],
    },
    meaning: {
      upright:
        "Skilled collaboration produces work of exceptional quality. Each person brings unique expertise to the table, and the result far exceeds what any individual could achieve alone.",
      reversed:
        "Poor teamwork, misaligned goals, or a lack of skill undermine the quality of your work. Ego clashes or failure to communicate stall an important project.",
    },
    description:
      "A stonemason consults with a monk and an architect inside a cathedral, their plans in hand. Three pentacles are carved into an ornate stone archway above them.",
  },
  {
    id: "four-of-pentacles",
    name: "Four of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "4",
    element: "earth",
    keywords: {
      upright: ["security", "conservation", "control", "possessiveness"],
      reversed: ["generosity", "letting go", "financial insecurity", "greed overcome"],
    },
    meaning: {
      upright:
        "You cling tightly to what you have, prioritizing financial security and control. While saving is wise, an excessive grip on money or possessions may leave you isolated and rigid.",
      reversed:
        "The tight fist relaxes, allowing generosity and flow to return. Alternatively, financial insecurity forces you to release resources you were hoarding out of fear.",
    },
    description:
      "A figure sits on a stone bench, clutching a pentacle to their chest. One rests on their head, and two are beneath their feet. A city skyline sits in the background, but they are alone.",
  },
  {
    id: "five-of-pentacles",
    name: "Five of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "5",
    element: "earth",
    keywords: {
      upright: ["hardship", "poverty", "isolation", "struggle"],
      reversed: ["recovery", "charity", "improvement", "spiritual wealth"],
    },
    meaning: {
      upright:
        "Financial hardship or physical suffering leaves you feeling outcast and alone. Help may be closer than you realize; look up and notice the warm light shining from the window above.",
      reversed:
        "The worst of the hardship begins to ease. Charitable support, inner resilience, or a change of fortune marks the beginning of material and spiritual recovery.",
    },
    description:
      "Two ragged figures trudge through snow past a brightly lit stained-glass church window. One walks on crutches; the other is barefoot and wrapped in a thin shawl.",
  },
  {
    id: "six-of-pentacles",
    name: "Six of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "6",
    element: "earth",
    keywords: {
      upright: ["generosity", "charity", "sharing wealth", "fairness"],
      reversed: ["power imbalance", "strings attached", "debt", "selfishness"],
    },
    meaning: {
      upright:
        "Wealth flows freely as you give or receive with an open heart. Generosity, fairness, and the equitable sharing of resources create balance and goodwill.",
      reversed:
        "Generosity comes with hidden strings, or an imbalance of power taints the exchange. Debts, favoritism, or selfishness corrupt what should be a fair distribution.",
    },
    description:
      "A wealthy merchant holds a balanced scale while distributing coins to two kneeling figures. Six pentacles float in the air around the scene.",
  },
  {
    id: "seven-of-pentacles",
    name: "Seven of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "7",
    element: "earth",
    keywords: {
      upright: ["patience", "investment", "long-term results", "assessment"],
      reversed: ["impatience", "wasted effort", "poor returns", "lack of growth"],
    },
    meaning: {
      upright:
        "You pause to assess the fruits of your labor, weighing whether your long-term investment is paying off. Patience and perseverance will determine whether the harvest meets your hopes.",
      reversed:
        "Impatience with slow progress or disappointment at poor returns tempts you to abandon your efforts prematurely. Reassess your strategy before giving up entirely.",
    },
    description:
      "A farmer leans on a hoe, gazing thoughtfully at a bush bearing seven golden pentacles. The look on their face is one of contemplation, weighing effort against reward.",
  },
  {
    id: "eight-of-pentacles",
    name: "Eight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "8",
    element: "earth",
    keywords: {
      upright: ["diligence", "craftsmanship", "skill development", "dedication"],
      reversed: ["perfectionism", "lack of focus", "shortcuts", "uninspired work"],
    },
    meaning: {
      upright:
        "Devoted practice and meticulous attention to detail refine your craft. Through repetition and discipline, you build mastery that will serve as the foundation for lasting success.",
      reversed:
        "Perfectionism paralyzes progress, or a lack of passion turns work into drudgery. Cutting corners or losing focus undermines the quality of your output.",
    },
    description:
      "An artisan sits at a workbench, carefully carving a pentacle. Six completed pentacles hang on display, and one more awaits finishing. A small town lies in the distance.",
  },
  {
    id: "nine-of-pentacles",
    name: "Nine of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "9",
    element: "earth",
    keywords: {
      upright: ["luxury", "self-sufficiency", "independence", "refinement"],
      reversed: ["overreliance on others", "superficiality", "financial setback", "reckless spending"],
    },
    meaning: {
      upright:
        "You enjoy the rewards of your own hard work and discipline. Financial independence and refined taste allow you to savor life's pleasures with grace and self-assurance.",
      reversed:
        "Financial setbacks or dependence on others diminish your sense of independence. Reckless spending or placing too much value on appearances may undermine true security.",
    },
    description:
      "An elegant woman in fine robes strolls through a lush vineyard, a hooded falcon perched on her gloved hand. Nine golden pentacles hang from the abundant vines around her.",
  },
  {
    id: "ten-of-pentacles",
    name: "Ten of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "10",
    element: "earth",
    keywords: {
      upright: ["legacy", "inheritance", "family wealth", "long-term security"],
      reversed: ["financial failure", "family disputes", "loss of legacy", "instability"],
    },
    meaning: {
      upright:
        "Generational wealth, family legacy, and enduring stability mark this card of ultimate material fulfillment. What you build now will benefit those who come after you.",
      reversed:
        "Family disputes over money or inheritance threaten long-established security. Financial failure or the erosion of legacy may force a difficult reckoning with what truly matters.",
    },
    description:
      "An elderly patriarch sits beneath an archway decorated with ten pentacles, surrounded by family and dogs. A couple and a child pass through the arch of a grand estate.",
  },
  {
    id: "page-of-pentacles",
    name: "Page of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "page",
    element: "earth",
    keywords: {
      upright: ["ambition", "studiousness", "new venture", "practicality"],
      reversed: ["lack of progress", "procrastination", "unfocused", "missed lessons"],
    },
    meaning: {
      upright:
        "A diligent and ambitious student of life approaches a new opportunity with practical determination. Study your craft, lay solid groundwork, and invest in your future with patience.",
      reversed:
        "Procrastination, lack of focus, or an inability to turn plans into action stalls your progress. The lesson before you goes unlearned if you do not apply yourself.",
    },
    description:
      "A young figure stands in a green field, gazing intently at a single golden pentacle held aloft in both hands. Plowed earth and distant mountains frame the scene.",
  },
  {
    id: "knight-of-pentacles",
    name: "Knight of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "knight",
    element: "earth",
    keywords: {
      upright: ["reliability", "hard work", "patience", "methodical progress"],
      reversed: ["stubbornness", "laziness", "boredom", "stagnation"],
    },
    meaning: {
      upright:
        "Steady, reliable effort moves you slowly but surely toward your goal. This is not the path of flash and glory but of unwavering dedication and methodical progress.",
      reversed:
        "Stubbornness hardens into stagnation, or laziness derails your disciplined routine. Boredom with the slow pace may tempt you to abandon what you have patiently built.",
    },
    description:
      "A patient knight sits atop a heavy draft horse standing perfectly still in a plowed field. The knight holds a single pentacle, gazing at it with quiet determination.",
  },
  {
    id: "queen-of-pentacles",
    name: "Queen of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "queen",
    element: "earth",
    keywords: {
      upright: ["nurturing abundance", "practicality", "comfort", "financial security"],
      reversed: ["neglect", "smothering", "work-life imbalance", "financial dependence"],
    },
    meaning: {
      upright:
        "Warmth and practical wisdom create a haven of comfort and abundance. You nurture others through tangible acts of care while maintaining a secure and prosperous home.",
      reversed:
        "Neglect of home or loved ones, or smothering overprotection, disrupts domestic harmony. Work-life imbalance or financial dependence undermines your sense of self-worth.",
    },
    description:
      "A queen sits on a throne adorned with fruit, angels, and goats, cradling a golden pentacle in her lap. A lush garden surrounds her, and a rabbit hops nearby.",
  },
  {
    id: "king-of-pentacles",
    name: "King of Pentacles",
    arcana: "minor",
    suit: "pentacles",
    rank: "king",
    element: "earth",
    keywords: {
      upright: ["wealth", "business acumen", "stability", "discipline"],
      reversed: ["greed", "materialism", "financial mismanagement", "stubbornness"],
    },
    meaning: {
      upright:
        "Material mastery and sound business sense have built an empire of stability and abundance. Your disciplined approach to wealth creation provides security for yourself and those you lead.",
      reversed:
        "Greed and obsessive materialism corrupt your relationship with wealth. Financial mismanagement or stubborn refusal to adapt may threaten the empire you have worked so hard to build.",
    },
    description:
      "A prosperous king sits on a throne carved with bull heads, surrounded by grapevines and lush gardens. He holds a scepter in one hand and rests the other on a golden pentacle. His robes are richly embroidered with fruit and vine motifs.",
  },
];
