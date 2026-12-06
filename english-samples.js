const ENGLISH_SAMPLES = [
  {
    id: "en-sea", keywords: ["sea","beach","summer","wave","sand","ocean","shore","coast","tide","sunshine"],
    topic: "Summer by the sea", title: "A Pocket Full of Tide",
    sections: {
      verse1: ["We left our shoes beside the stairs", "The tide came up and found them there", "Your lemonade was catching light", "The afternoon forgot the time"],
      pre: ["The water writes and takes away", "We have the whole of this small day"],
      chorus: ["Put a little ocean in my pocket", "Let it sing when I am far from shore", "When the city closes in around me", "I will hear this summer once more"],
      verse2: ["A paper kite above the pier", "A little braver every year", "We watched the shadows stretch and bend", "And let the daylight take its time"],
      bridge: ["Some things leave and still remain", "Like salt that stays after the rain"],
      finalChorus: ["Put a little ocean in my pocket", "Let it sing when I am far from shore", "When the city closes in around me", "I will hear this summer once more"],
    },
    rewrite: {
      chorus: ["Keep the ocean folded in my pocket", "For the days I cannot see the shore", "When the city crowds my open window", "I can hear this summer through the door"],
      bridge: ["The tide will take our footprints home", "But leave its music in my coat"],
    },
    critic: { score: 82, rows: [
      ["Theme", "17 / 20", "The beach details keep the summer setting present without naming it in every line."],
      ["Imagery", "17 / 20", "Wet sandals and lemonade offer a tangible opening; the pocket carries that place into the city."],
      ["Rhyme and rhythm", "16 / 20", "The short verse pairs sing naturally, while the long third chorus line needs a breath."],
      ["Chorus hook", "16 / 20", "The pocketful of ocean is easy to remember; the final line could be more specific."],
      ["Emotional arc", "16 / 20", "A carefree day becomes a memory worth carrying, though the departure could be sharper."],
    ], advice: ["Shorten the third chorus line for an easier breath.", "Give the bridge a physical detail that survives the trip home.", "Keep the opening grounded in small gestures."] },
    hooks: ["A little ocean in my pocket", "Let the tide come home with me", "The summer through the door", "Where the water writes our names", "Keep this shore inside a song"],
  },
  {
    id: "en-love", keywords: ["love","crush","like","affection","romance","heart","feelings","unspoken","secret","shy","quiet"],
    topic: "A quiet crush", title: "Half a Step Behind",
    sections: {
      verse1: ["You stir the ice around your glass", "And ask me how the morning passed", "I almost say what brought me here", "Then tell a story you can hear"],
      pre: ["The words arrive, then lose their nerve", "I let them wait around the curve"],
      chorus: ["Half a step behind you", "Trying not to rush", "Every little ordinary moment", "Says a little more than us"],
      verse2: ["We miss the turning by the park", "And let the long way meet the dark", "You lend your scarf against the cold", "I hold the end you do not hold"],
      bridge: ["If I could give this feeling room", "Maybe it would learn to bloom"],
      finalChorus: ["Half a step beside you", "No need now to rush", "Every little ordinary moment", "Makes a little room for us"],
    },
    rewrite: {
      chorus: ["Half a step behind you", "Your scarf against my hand", "All the things I have not told you", "Are the things you understand"],
      bridge: ["I leave a space beside your name", "And let tomorrow fill the page"],
    },
    critic: { score: 83, rows: [
      ["Theme", "18 / 20", "The hesitant conversation and measured distance keep the unspoken feeling clear."],
      ["Imagery", "17 / 20", "The shared scarf makes the closeness tangible without forcing a confession."],
      ["Rhyme and rhythm", "16 / 20", "The paired verse endings are easy to sing; the chorus could use a stronger landing."],
      ["Chorus hook", "15 / 20", "Half a step is memorable, but the last line is less concrete than the verses."],
      ["Emotional arc", "17 / 20", "The shift from behind to beside gives the ending a gentle sense of movement."],
    ], advice: ["Bring the scarf into the chorus so its feeling has a physical anchor.", "Leave a breath before the last chorus line.", "Let the bridge suggest possibility instead of explaining it."] },
    hooks: ["Half a step behind you", "Your scarf against my hand", "The long way home with you", "A little room for us", "Words waiting around the curve"],
  },
  {
    id: "en-trip", keywords: ["train","travel","travelling","traveling","trip","journey","solo","alone","railway","rail","station","platform","night"],
    topic: "A solo night train", title: "Window Seat for One",
    sections: {
      verse1: ["The platform clock is running slow", "A paper cup begins to glow", "The train arrives without a sound", "And lifts the sleeping town off the ground"],
      pre: ["I have a ticket and a name", "The window keeps the falling rain"],
      chorus: ["Window seat for one tonight", "Little towns are passing by", "I do not have to know the ending", "Just follow one more light"],
      verse2: ["A stranger folds a map away", "The dark gives back the edge of day", "I write a note I will not send", "Then watch the river take a bend"],
      bridge: ["The miles are not a way to hide", "They make a little room inside"],
      finalChorus: ["Window seat for one at dawn", "Little towns are waking up", "I do not have to know the ending", "There is coffee in my cup"],
    },
    rewrite: {
      chorus: ["Window seat for one tonight", "Rain turns every town to light", "I leave a space beside my suitcase", "For the morning to arrive"],
      bridge: ["I thought the miles would leave me new", "They only made the window wider"],
    },
    critic: { score: 84, rows: [
      ["Theme", "18 / 20", "The ticket, platform and solitary seat give the night journey a clear setting."],
      ["Imagery", "17 / 20", "Rain on the window and a folded map make the journey feel inhabited."],
      ["Rhyme and rhythm", "16 / 20", "The paired verse sounds hold the melody together; the final chorus changes its rhyme."],
      ["Chorus hook", "16 / 20", "Window seat for one is clear and singable; the passing lights could work harder."],
      ["Emotional arc", "17 / 20", "The shift from night to coffee at dawn lets the traveller arrive without a forced revelation."],
    ], advice: ["Give the chorus a stronger image of rain and passing lights.", "Make the bridge less abstract and return to the window.", "Keep the quiet dawn ending."] },
    hooks: ["Window seat for one tonight", "Rain turns every town to light", "A ticket and a name", "The morning through the window", "One more light along the line"],
  },
];
