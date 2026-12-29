const numSuf = ['th', 'st', 'nd', 'rd', 'th', 'th', 'th', 'th', 'th', 'th'];
export function sufixNumber(num: number) {
    if (isNaN(num)) return 'NaN';
    if (!isFinite(num)) return `${num > 0 ? '+' : '-'}Infinity`;

    const lastChar = num.toString().slice(-1);
    let sufix = numSuf[lastChar as unknown as number];
    if (num > 9 && num < 20) sufix = 'th';

    return `${num}${sufix}`;
}

const numberNames = [
    '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen',
    'fifteen', 'sixteen', 'seventeen', 'eightteen', 'nineteen'
];
const tensNames = [,, 'twenty', 'thirty', 'fourty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const orderNames = [, 'thousand', 'million', 'billion', 'trillion', 'quadrillion'];
export function textifyNumber(num: number): string {
    if (isNaN(num)) return 'NaN';
    if (!isFinite(num)) return `${num < 0 ? 'negative' : 'positive'} infinity`;
    if (num === 0) return 'zero';

    const digits = num.toString().split('').reverse().map(Number);
    if (num >= 1000) {
        const sections = [];
        for (let i = 0; i < digits.length; i += 3) {
            const placeValue = Number(digits.slice(i, i +3).reverse().join(''));
            if (!placeValue) continue; 

            const text = textifyNumber(placeValue);
            if (i <= 0) { sections.push(text); continue; }

            sections.push(`${text} ${orderNames[i / 3]}`);
        }

        if ((digits[0] || digits[1])) sections.splice(1, 0, 'and');
        return sections.reverse().join(' ');
    }

    let finale = '';
    if (num < 0) finale += 'negative ';
    if (digits[2]) {
        finale += `${numberNames[digits[2] ?? 1]} hundred `;
        if ((digits[0] || digits[1])) finale += 'and ';
    }

    if (digits[1] >= 2) finale += tensNames[digits[1]] + ' ';
    if (digits[1] < 2 && digits[1]) finale += numberNames[num % 100] + ' ';
    else finale += numberNames[digits[0]] + ' ';
    return finale.trim();
}