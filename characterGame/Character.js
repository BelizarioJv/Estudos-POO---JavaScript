class Character {
  constructor(name, health, attack, armor) {
    this.name = name;
    this.health = health;
    this.attack = attack;
    this.armor = armor;
  }

  attack(targetCharacter) {
    targetCharacter.health -= this.attack - targetCharacter.health;
  }
}

module.exports = Character;
