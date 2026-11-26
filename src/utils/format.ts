export const formatPrice = (value: number) => value.toFixed(2) + ' $';

export const formatMoney = (value: number) => 'USD ' + Math.round(value * 100) / 100;

export const formatPercent = (value: number) => value * 100 + '%';
