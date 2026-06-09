// TODO: write your code here
import Team from './Classes/team';
import ErrorRepository from './Classes/errorRepository';
import Character from './Classes/character';

const ivan = new Character('Иван');
const vasya = new Character('Вася');
const oleg = new Character('Олег');
const igor = new Character('Игорь');

const team = new Team();
console.log(team);
team.add(oleg);
console.log('add', team);
team.add(ivan);
const array = team.toArray();
console.log('toArray', array);
console.log(team);
team.addAll(vasya, igor, igor);
console.log('addAll', team);



const errorRepository = new ErrorRepository();
errorRepository.add('1', 'error1');
errorRepository.add('2', 'error2');
errorRepository.add('3', 'error3');
console.log(errorRepository.translate('1'));
console.log(errorRepository.translate('3'));