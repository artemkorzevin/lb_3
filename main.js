
/**
 * Коэффициент конвертации л.с в кВт
 * @const {number}
 */
const HP_TO_KW = 0.7355;

/**
 * Коэффициент конвертации кВт в л.с
 * @const {number}
 */
const KW_TO_HP = 1 / HP_TO_KW;

/**
 * Массив для хранения результатов конвертации
 * @type {Array<Object>}
 */
let results = [];

/**
 * Инициализирует приложение при загрузке страницы
 * @function init
 */
function init() {
    const valueInput = document.getElementById('valueInput');
    const modeSelect = document.getElementById('modeSelect');
    const convertBtn = document.getElementById('convertBtn');

    // Обработчик события для реального времени предпросмотра
    valueInput.addEventListener('input', updatePreview);
    modeSelect.addEventListener('change', updatePreview);

    // Обработчик клика на кнопку добавления
    convertBtn.addEventListener('click', addResult);

    // Обработчик Enter для быстрого добавления
    valueInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addResult();
        }
    });
}

/**
 * Конвертирует мощность из л.с в кВт
 * @param {number} value - Значение в лошадиных силах
 * @returns {number} Результат в киловаттах
 */
function hpToKw(value) {
    return value * HP_TO_KW;
}

/**
 * Конвертирует мощность из кВт в л.с
 * @param {number} value - Значение в киловаттах
 * @returns {number} Результат в лошадиных силах
 */
function kwToHp(value) {
    return value * KW_TO_HP;
}

/**
 * Получает текущие значения из полей ввода
 * @returns {Object} Объект с полями value и mode
 */
function getInputValues() {
    const valueInput = document.getElementById('valueInput');
    const modeSelect = document.getElementById('modeSelect');

    return {
        value: parseFloat(valueInput.value),
        mode: modeSelect.value
    };
}

/**
 * Проверяет наличие дубликата по значению и режиму конвертации
 * @param {number} value - Исходное значение
 * @param {string} mode - Режим конвертации (hp-to-kw или kw-to-hp)
 * @returns {boolean} true если дубликат найден
 */
function checkDuplicate(value, mode) {
    return results.some(result => 
        result.originalValue === value && result.mode === (mode === 'hp-to-kw' ? 'л.с → кВт' : 'кВт → л.с')
    );
}

/**
 * Обновляет блок предпросмотра с результатом конвертации
 * @function updatePreview
 */
function updatePreview() {
    const previewContent = document.getElementById('previewContent');
    const { value, mode } = getInputValues();

    if (isNaN(value) || value === '') {
        previewContent.textContent = 'Введите значение для предпросмотра';
        return;
    }

    if (value < 0) {
        previewContent.textContent = 'Значение должно быть положительным';
        return;
    }

    let result;
    let modeText;

    if (mode === 'hp-to-kw') {
        result = hpToKw(value);
        modeText = 'л.с → кВт';
    } else {
        result = kwToHp(value);
        modeText = 'кВт → л.с';
    }

    result = Math.round(result * 10000) / 10000;

    previewContent.innerHTML = `
        <strong>${value}</strong> ${mode === 'hp-to-kw' ? 'л.с' : 'кВт'} = 
        <strong>${result}</strong> ${mode === 'hp-to-kw' ? 'кВт' : 'л.с'}
    `;
}

/**
 * Добавляет новую строку результата в таблицу
 * @function addResult
 */
function addResult() {
    const { value, mode } = getInputValues();

    if (isNaN(value) || value === '') {
        alert('Пожалуйста, введите корректное значение');
        return;
    }

    if (value < 0) {
        alert('Значение должно быть положительным');
        return;
    }

    if (checkDuplicate(value, mode)) {
        alert(`Значение ${value} ${mode === 'hp-to-kw' ? 'л.с' : 'кВт'} уже добавлено в таблицу!`);
        return;
    }

    let convertedValue;
    let modeText;
    let fromUnit;
    let toUnit;

    if (mode === 'hp-to-kw') {
        convertedValue = hpToKw(value);
        modeText = 'л.с → кВт';
        fromUnit = 'л.с';
        toUnit = 'кВт';
    } else {
        convertedValue = kwToHp(value);
        modeText = 'кВт → л.с';
        fromUnit = 'кВт';
        toUnit = 'л.с';
    }

    convertedValue = Math.round(convertedValue * 10000) / 10000;

    const result = {
        id: Date.now(),
        originalValue: value,
        originalUnit: fromUnit,
        convertedValue: convertedValue,
        convertedUnit: toUnit,
        mode: modeText
    };

    results.push(result);

    renderTable();

    document.getElementById('valueInput').value = '';
    document.getElementById('valueInput').focus();

    updatePreview();
}

/**
 * Отображает результаты в виде таблицы
 * @function renderTable
 */
function renderTable() {
    const tableBody = document.getElementById('tableBody');

    if (results.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" class="empty-message">Результаты отсутствуют. Добавьте результат конвертации.</td></tr>`;
        return;
    }

    tableBody.innerHTML = '';

    results.forEach((result, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${result.originalValue} ${result.originalUnit}</td>
            <td>${result.mode}</td>
            <td>${result.convertedValue} ${result.convertedUnit}</td>
        `;
        tableBody.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', init);
