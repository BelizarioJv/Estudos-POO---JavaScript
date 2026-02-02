const Character = require("./Character");

class Thief extends Character {
  attack(targetCharacter) {
    targetCharacter.health -= (this.attack - targetCharacter.armor) * 2;
  }
}

module.exports = Thief;
