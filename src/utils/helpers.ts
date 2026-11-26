import moment from 'moment';

export function formatPrice(price: any) {
  return '$' + price;
}

export function formatDate(date: any) {
  return moment(date).format('DD.MM.YYYY HH:mm');
}

export function getUser() {
  return JSON.parse(localStorage.getItem('user'));
}

export function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
