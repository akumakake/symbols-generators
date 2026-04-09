export default class Team {
  constructor() {
    this.members = new Set();
  }

  add(character) {
    if (this.members.has(character)) {
      throw new Error('Персонаж уже добавлен в команду');
    }
    this.members.add(character);
  }

  addAll(...characters) {
    characters.forEach((char) => this.members.add(char));
  }

  toArray() {
    return Array.from(this.members);
  }

  // ← ГЕНЕРАТОР вместо ручного итератора
  * [Symbol.iterator]() {
    for (const member of this.members) {
      yield member;
    }
  }
}
