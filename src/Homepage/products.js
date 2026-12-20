// ==========================================
// SHARED PRODUCT CONTENT
// ==========================================

const commonContents = [
    "A FREE Parent Guide",
    "A laminated double-sided recipe board: ingredients and utensils on the front, recipe steps on the back",
    "Laminated ingredient cards: picture on the front, name on the back",
    "Laminated recipe step cards, written in Modern Standard Arabic",
    "Laminated step picture cards: a fill-in-the-blank sentence on the front, space for a full sentence on the back",
    "A laminated verb card with the verbs children will use in the fill-in-the-blank activity",
    "A laminated parent card, written in Lebanese Arabic, to help children turn spoken language into written Arabic"
];

export const productParentGuide = [
    "Clarity: Step-by-step instructions for using the materials",
    "Confidence: Practical tips to support your child's participation",
    "Better Interaction: Ways to encourage thinking and communication",
    "Support for Independence: How to help while letting your child try",
    "Flexibility: Ideas to adapt activities to your child's needs and abilities",
    "Quality Time: A shared holiday moment of cooking and learning"
];

// ==========================================
// PRODUCT COLLECTION
// ==========================================

export const products = [

    // ======================================
    // ESSENTIAL MEGHLI KIT
    // ======================================

    {
        id: "essential-meghli",
        name: "Essential Meghli Kit",
        season: "Christmas",
        theme: "Meghli",
        edition: "Essential",
        language: "Arabic",
        recommendedAge: "6–8 years",
        activityCount: 9,

        image: "images/essential-meghli.webp",
        contentsImages: [],

        description:
            "A Lebanese Christmas recipe and 9 playful Arabic learning activities.",

        overview: [
            "Turn a beloved Lebanese tradition into a family learning experience. Through 9 interactive activities and a hands-on Meghli recipe, children explore the connection between spoken Lebanese Arabic and Modern Standard Arabic (الفصحى) as they read, write, discover new words and follow instructions, with simple sentences adapted to their age. It's holiday learning that doesn't feel like another school lesson."
        ],

        educationalFocus:
            "Arabic vocabulary, reading, writing and sequencing.",

        contents: [
            ...commonContents,
            "A marker"
        ],

        extraActivities: [],

        reuse:
            "Write, wipe and play again! The board and all the cards are laminated and made to be used several times.",

        note:
            "Please note: Meghli ingredients and cooking utensils are not included in the box. Adult supervision is needed while cooking.",

        learningObjectives: [
            "Arabic vocabulary and reading comprehension",
            "Sentence construction and written expression",
            "Turning spoken Lebanese into written Arabic",
            "Spelling and word recognition",
            "Sequencing and logical reasoning",
            "Visual and auditory memory",
            "Attention and visual discrimination"
        ],

        price: "",
        availability: "",
        delivery: ""
    },

    // ======================================
    // EXTENDED MEGHLI KIT
    // ======================================

    {
        id: "extended-meghli",
        name: "Extended Meghli Kit",
        season: "Christmas",
        theme: "Meghli",
        edition: "Extended",
        language: "Arabic",
        recommendedAge: "6–8 years",
        activityCount: 13,

        image: "images/extended-meghli.webp",
        contentsImages: [],

        description:
            "All 9 Essential activities plus 4 extra challenges.",

        overview: [
            "Turn a beloved Lebanese tradition into a family learning experience. The Extended Meghli Kit includes all 9 activities from the Essential Kit, plus 4 additional activities targeting more skills. Through interactive challenges and a hands-on Meghli recipe, children explore the connection between spoken Lebanese Arabic and Modern Standard Arabic (الفصحى) as they read, write, discover new words and follow instructions, with simple sentences adapted to their age."
        ],

        educationalFocus:
            "Arabic language, phonological awareness, visual attention and planning.",

        contents: [
            ...commonContents,
            "Laminated A4 worksheets for the 4 extra activities",
            "A marker"
        ],

        extraActivities: [
            "Syllable Sorting: Break words into syllables, count them and write each word in the correct column. (Phonological awareness)",

            "Find the Twin: Search for the identical Christmas ball. (Visual attention)",

            "Same or Different?: Compare two images and decide whether they are identical or different. (Visual discrimination)",

            "Meghli Maze: Help take the Meghli bowl to Santa Claus! (Visual scanning and planning)"
        ],

        reuse:
            "Write, wipe and play again! The board, cards, and worksheets are laminated and made to be used several times.",

        note:
            "Please note: Meghli ingredients and cooking utensils are not included in the box. Adult supervision is needed while cooking.",

        learningObjectives: [
            "Arabic vocabulary and reading comprehension",
            "Sentence construction and written expression",
            "Turning spoken Lebanese into written Arabic",
            "Spelling and word recognition",
            "Phonological awareness: syllable segmentation and counting",
            "Sequencing and logical reasoning",
            "Visual and auditory memory",
            "Attention and visual discrimination",
            "Visual scanning and planning"
        ],

        price: "",
        availability: "",
        delivery: ""
    },

    // ======================================
    // ESSENTIAL BÛCHE KIT
    // ======================================

    {
        id: "essential-buche",
        name: "Essential Bûche Kit",
        season: "Christmas",
        theme: "Bûche",
        edition: "Essential",
        language: "Arabic",
        recommendedAge: "9–12 years",
        activityCount: 9,

        image: "images/essential-buche.webp",
        contentsImages: [],

        description:
            "A Bûche de Noël recipe and 9 activities for older Arabic learners.",

        overview: [
            "Designed for children aged 9 to 12, the Essential Bûche Kit takes the Christmas learning experience to the next level. Inspired by the Bûche de Noël (the traditional Christmas log cake), it invites children to explore Arabic through 9 interactive activities and a hands-on recipe with their parents.",

            "With longer sentences and more developed sentence structures, children read, write, discover new vocabulary and follow detailed instructions, while exploring the connection between spoken Lebanese Arabic and Modern Standard Arabic (الفصحى). It's holiday learning that feels like play, not like another school lesson."
        ],

        educationalFocus:
            "Arabic reading, longer sentences, written expression and reasoning.",

        contents: [
            ...commonContents,
            "A marker"
        ],

        extraActivities: [],

        reuse:
            "Write, wipe and play again! The board and all the cards are laminated and made to be used several times.",

        note:
            "Please note: Bûche de Noël ingredients and cooking utensils are not included in the box. Adult supervision is needed while cooking.",

        learningObjectives: [
            "Arabic vocabulary and reading comprehension",
            "Constructing longer, more developed sentences",
            "Written expression",
            "Turning spoken Lebanese into written Arabic",
            "Spelling and word recognition",
            "Sequencing and logical reasoning",
            "Visual and auditory memory",
            "Attention and visual discrimination"
        ],

        price: "",
        availability: "",
        delivery: ""
    },

    // ======================================
    // EXTENDED BÛCHE KIT
    // ======================================

    {
        id: "extended-buche",
        name: "Extended Bûche Kit",
        season: "Christmas",
        theme: "Bûche",
        edition: "Extended",
        language: "Arabic",
        recommendedAge: "9–12 years",
        activityCount: 14,

        image: "images/extended-buche.webp",
        contentsImages: [],

        description:
            "All 9 Essential activities plus 5 extra challenges.",

        overview: [
            "Designed for children aged 9 to 12, the Extended Bûche Kit includes all 9 activities from the Essential Kit, plus 5 additional activities targeting more skills. Inspired by the Bûche de Noël (the traditional Christmas log cake), it invites children to explore Arabic through interactive challenges and a hands-on recipe with their parents.",

            "With longer sentences and more developed sentence structures, children read, write, discover new vocabulary and follow detailed instructions, while exploring the connection between spoken Lebanese Arabic and Modern Standard Arabic (الفصحى)."
        ],

        educationalFocus:
            "Arabic language, phonemic awareness, visual attention and planning.",

        contents: [
            ...commonContents.slice(0, -1),
            "Laminated A4 worksheets for the extra activities",
            "Laminated bingo boards and sound cards",
            commonContents[commonContents.length - 1],
            "A marker"
        ],

        extraActivities: [
            "Spot the Differences: Find 5 differences between two images. (Visual discrimination)",

            "Hidden Christmas Objects: Search for objects hidden in a Christmas picture. (Visual attention)",

            "Bûche Maze: Help take the Bûche de Noël to Santa Claus! (Visual scanning and planning)",

            "Word Search: Find the listed words hidden in the letter grid. (Spelling and word recognition)",

            "Sound Bingo: Find the words that start or end with a given sound. (Phonemic awareness)"
        ],

        reuse:
            "Write, wipe and play again! The board, cards and worksheets are laminated and made to be used several times.",

        note:
            "Please note: Bûche de Noël ingredients and cooking utensils are not included in the box. Adult supervision is needed while cooking.",

        learningObjectives: [
            "Arabic vocabulary and reading comprehension",
            "Constructing longer, more developed sentences",
            "Written expression",
            "Turning spoken Lebanese into written Arabic",
            "Spelling and word recognition",
            "Phonemic awareness: identifying beginning and ending sounds",
            "Sequencing and logical reasoning",
            "Visual and auditory memory",
            "Attention and visual discrimination",
            "Visual scanning and planning"
        ],

        price: "",
        availability: "",
        delivery: ""
    }
];