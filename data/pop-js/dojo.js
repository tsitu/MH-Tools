const utils = require("../_utils");

// attracted to all types of cheese
const baseMice = [
  "Archer",
  "Assassin",
  "Diamond",
  "Gold",
  "Kung Fu",
  "Monk",
  "Ninja",
  "Samurai",
  "Student of the Cheese Belt",
  "Student of the Cheese Claw",
  "Student of the Cheese Fang",
];

const standardMice = [
  ...baseMice,
  "Hapless",
];

const premiumMice = [
  ...baseMice,
  "Worker",
];

module.exports = {
  default: {
    location: utils.genVarField("location", "Dojo"),
  },
  series: [
    {
      cheese: utils.genOrField("cheese", [
        "Gouda",
        "Brie",
        "Swiss",
        "White Cheddar",
        "Marble",
        "Mozzarella",
        "Cheddar",
      ]),
      mice: utils.genInclude(standardMice)
    },
    {
      cheese: utils.genVarField("cheese", "Maki"),
      mice: utils.genInclude(premiumMice)
    },
    {
      cheese: utils.genOrField("cheese", [
        "SB+",
        "ESB+"
      ]),
      mice: utils.genInclude(premiumMice)
    },
  ]
};
