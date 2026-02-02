const Character = require("./Character");

class Mage extends Character {
  constructor(name, health, attack, armor, magic) {
    super(name, health, attack, armor);
    this.magic = magic;
  }
  attack(targetCharacter) {
    targetCharacter.health -= this.attack + this.magic - targetCharacter.armor;
  }
  heal(targetCharacter) {
    targetCharacter.health += this.magic * 2;
  }
}

module.exports = Mage;
