import ErrorRepository from '../Classes/errorRepository';

test('Добавление', () => {
	const errorRepository = new ErrorRepository();
	errorRepository.add('1', 'error1');
	errorRepository.add('2', 'error2');
	expect(errorRepository.errors.size).toBe(2);
});

test('получение', () => {
	const errorRepository = new ErrorRepository();
	errorRepository.add('3', 'error3');
	expect(errorRepository.translate('3')).toBe('error3');
});
