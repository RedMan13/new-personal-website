import { describe, it, expect } from 'vitest';
import { sufixNumber, textifyNumber } from './literacy-helpers.ts';

describe('numeric transforms', () => {
    it('adds english number sufixes', () => {
        expect(sufixNumber(Infinity)).toBe('+Infinity');
        expect(sufixNumber(-Infinity)).toBe('-Infinity');
        expect(sufixNumber(NaN)).toBe('NaN');
        expect(sufixNumber(0)).toBe('0th');
        expect(sufixNumber(1)).toBe('1st');
        expect(sufixNumber(2)).toBe('2nd');
        expect(sufixNumber(3)).toBe('3rd');
        expect(sufixNumber(10)).toBe('10th');
        expect(sufixNumber(14)).toBe('14th');
        expect(sufixNumber(20)).toBe('20th');
        expect(sufixNumber(21)).toBe('21st');
    });
    it('turns a number into its spoken words', () => {
        expect(textifyNumber(Infinity)).toBe('positive infinity');
        expect(textifyNumber(-Infinity)).toBe('negative infinity');
        expect(textifyNumber(NaN)).toBe('NaN');
        expect(textifyNumber(0)).toBe('zero');
        expect(textifyNumber(1)).toBe('one');
        expect(textifyNumber(10)).toBe('ten');
        expect(textifyNumber(11)).toBe('eleven');
        expect(textifyNumber(14)).toBe('fourteen');
        expect(textifyNumber(20)).toBe('twenty');
        expect(textifyNumber(21)).toBe('twenty one');
        expect(textifyNumber(100)).toBe('one hundred');
        expect(textifyNumber(101)).toBe('one hundred and one');
        expect(textifyNumber(110)).toBe('one hundred and ten');
        expect(textifyNumber(111)).toBe('one hundred and eleven');
        expect(textifyNumber(120)).toBe('one hundred and twenty');
        expect(textifyNumber(121)).toBe('one hundred and twenty one');
        expect(textifyNumber(1000)).toBe('one thousand');
        expect(textifyNumber(100000)).toBe('one hundred thousand');
        expect(textifyNumber(100001)).toBe('one hundred thousand and one');
        expect(textifyNumber(100100001)).toBe('one hundred million one hundred thousand and one');
    });
})