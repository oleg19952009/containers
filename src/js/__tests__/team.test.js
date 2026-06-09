import Team from '../Classes/team';
import Character from '../Classes/character';

const ivan = new Character('Иван');
const vasya = new Character('Вася');
const oleg = new Character('Олег');
const igor = new Character('Игорь');


test('Добавление', () => {
	const team = new Team();
	team.members.add(ivan);
	expect(team.members.has(ivan)).toBe(true);
});

test('Повторное добавление', () => {
	const team = new Team();
	expect(() => {
		team.add(ivan);
		team.add(ivan);
	}).toThrow();
});

test('Объект класса не Character не добавится', () => {
	const team = new Team();
	team.add({ '222': 'g', '444': 'ddd' });
	expect(team.members.size).toBe(0);
});

test('Добавление нескольких, другого инстанса и повторяющиеся - не добавятся', () => {
	const team = new Team();
	team.addAll(ivan, vasya, oleg, igor, {}, igor);
	expect(team.members.size).toBe(4);
});

test('toArray', () => {
	const team = new Team();
	team.addAll(ivan, vasya, oleg, igor);
	const testToArray = team.toArray();
	expect(Array.isArray(testToArray)).toBe(true);
});