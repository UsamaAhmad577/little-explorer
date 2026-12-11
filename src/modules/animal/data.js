
export const animalData = {
  title: "Animal World",
  introduction: "Discover the amazing life of a hen!",

  stages: [
    {
      id: 1,
      name: "Egg",
      description: "A baby chick begins growing inside an egg.",
      voiceLine: "Look! A tiny chick is growing inside this egg."
    },
    {
      id: 2,
      name: "Chick",
      description: "A chick hatches from its egg.",
      voiceLine: "Peep peep! A little chick has hatched."
    },
    {
      id: 3,
      name: "Hen",
      description: "The chick grows into an adult chicken.",
      voiceLine: "Look how the little chick has grown into a hen!"
    }
  ],

  breeds: [
    {
      id: 1,
      name: "White Leghorn",
      color: "White",
      description: "A white chicken breed."
    },
    {
      id: 2,
      name: "Rhode Island Red",
      color: "Reddish brown",
      description: "A chicken breed with reddish-brown feathers."
    },
    {
      id: 3,
      name: "Silkie",
      color: "White or other colors",
      description: "A chicken known for its fluffy feathers."
    }
  ],

  eggTypes: [
    {
      id: 1,
      name: "White egg",
      shellColor: "White"
    },
    {
      id: 2,
      name: "Brown egg",
      shellColor: "Brown"
    },
    {
      id: 3,
      name: "Blue egg",
      shellColor: "Blue"
    }
  ],

  voiceLines: {
    welcome: "Welcome to Animal World!",
    explore: "Touch the egg and explore!",
    success: "Amazing! You got it right!"
  },

  quiz: [
    {
      id: 1,
      question: "What comes out of an egg?",
      options: ["A chick", "A fish", "A butterfly"],
      answer: "A chick"
    },
    {
      id: 2,
      question: "What does a chick grow into?",
      options: ["A hen", "A duckling", "A puppy"],
      answer: "A hen"
    },
    {
      id: 3,
      question: "Can eggs have different shell colors?",
      options: ["Yes", "No"],
      answer: "Yes"
    }
  ]
};
