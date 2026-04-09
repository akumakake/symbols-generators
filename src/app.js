/* eslint-disable no-restricted-syntax */
import Character from './js/Character';
import Team from './js/Team';

const archer = new Character('Лучник', 'Bowman', 50, 1, 40, 10);
const mage = new Character('Маг', 'Magician', 40, 1, 30, 5);
const warrior = new Character('Воин', 'Warrior', 60, 1, 50, 15);
const zombie = new Character('Зомби', 'Zombie', 30, 1, 20, 5);
const daemon = new Character('Демон', 'Daemon', 45, 1, 35, 10);

const team = new Team();
team.addAll(archer, mage, warrior, zombie, daemon);

console.log('=== Перебор через for...of (генератор) ===');
for (const member of team) {
  console.log(`${member.name} (${member.type}): здоровье ${member.health}`);
}

console.log('\n=== Spread-оператор ===');
console.log([...team].map((m) => m.name).join(', '));

console.log('\n=== Ручной вызов next() ===');
const iterator = team[Symbol.iterator]();
console.log(iterator.next().value.name);
console.log(iterator.next().value.name);
console.log(iterator.next().value.name);
