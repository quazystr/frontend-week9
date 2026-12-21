# Входной барьер недели 9. Исправления недели 8

Проверка 20 декабря 2026 года в Google Chrome 159.0.8154.112 на macOS. Все ссылки на демо и тесты ведут на GitHub Pages недели 8.

## 1. Задание 2.3. Создание Task из JSON

**Что было.** Демо оставалось пустым, а тесты показывали только заголовок. В консоли обеих страниц появилась ошибка `SyntaxError: Identifier 'Task' has already been declared`. Модуль `main.js` импортировал Task и повторно объявлял класс с тем же именем.

**Что изменилось.** Оставил единственное определение в `task.js`. В `main.js` сохранил импорт, экспорт для тестов и демонстрацию. Результат теперь виден и на странице. [Исправление 5a576d7](https://github.com/quazystr/frontend-week8/commit/5a576d7dc9a766267601e2926dfb14e9c18fa0fd).

**Проверка.** [Демо](https://quazystr.github.io/frontend-week8/day2/task-2-3/) показывает исходный экземпляр, обычный объект после разбора JSON и восстановленную задачу. Результаты `instanceof Task` по порядку — `true`, `false`, `true`. [Тесты 2.3](https://quazystr.github.io/frontend-week8/day2/task-2-3/tests.html) прошли 14 из 14.

## 2. Проверка объяснений

**4.4. Наследование и композиция.** Раньше в README утверждалось, что немедленная запись темы требует нового наследника. Передал `immediate` третьим аргументом в `LoggedDebouncedValidatedStore`. Значение `dark` сохранилось без ожидания, а `blue` вызвало `RangeError` и не изменило запись. Новый наследник не нужен. В журнале цепочки осталось «Запланировано», хотя запись уже завершена. [Тесты 4.4](https://quazystr.github.io/frontend-week8/day4/task-4-4/tests.html) прошли 24 из 24.

**5.1. Свойство error.stack.** В README был только прогноз. На [странице 5.1](https://quazystr.github.io/frontend-week8/day5/task-5-1/) нажал «Проверить свойства». В Chrome 159.0.8154.112 получил `Object.hasOwn: true`, расположение «Собственное свойство», тип `string`. Записал наблюдение и версию браузера. [Тесты 5.1](https://quazystr.github.io/frontend-week8/day5/task-5-1/tests.html) прошли 29 из 29.

[Исправление объяснений и новые проверки 0cd1526](https://github.com/quazystr/frontend-week8/commit/0cd15268612efcd20d6fb3d20bccbc4f834f484c).

## 3. Оглавление и повторная проверка магазина

**Что было.** В корневом README была только ссылка на магазин. Отчёт от 16 декабря относился к версии до исправлений дня 7.

**Что изменилось.** Добавил [оглавление](https://github.com/quazystr/frontend-week8#readme) и [ссылку на отчёт недели 7](https://github.com/quazystr/frontend-week7/blob/main/week7-fixes.md). [Изменения 8359bfb](https://github.com/quazystr/frontend-week8/commit/8359bfb346ad0c3fed672828f55668ab13fb00b2).

**Проверка.** 20 декабря повторно прошёл в [магазине](https://quazystr.github.io/frontend-week8/shop/?debug) все 17 сценариев на [версии 509b866](https://github.com/quazystr/frontend-week8/commit/509b866ee373722b4285066a5409a47c56209e4b). Проверил совпадение загруженных HTML, модулей JavaScript и JSON каталога с файлами этой версии. Все 17 сценариев пройдены, в том числе восстановление после ошибки сети, фокус после удаления, одна запись после десяти изменений и повторное подключение компонента. [Результаты по каждому сценарию в разделе 6.7](https://github.com/quazystr/frontend-week8/blob/8359bfb346ad0c3fed672828f55668ab13fb00b2/shop/README.md). Отдельно прошла [31 из 31 автоматической проверки магазина](https://quazystr.github.io/frontend-week8/shop/tests.html).
