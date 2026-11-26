import _ from 'lodash';

export function formatCurrency(amount: any) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function sortByDate(arr: any[]) {
  return _.sortBy(arr, 'createdAt');
}

export function getStatusName(status: any) {
  switch (status) {
    case 0:
      return 'New';
    case 1:
      return 'In progress';
    case 2:
      return 'In oven';
    case 3:
      return 'Done';
    case 4:
      return 'Delivered';
    case 5:
      return 'Canceled';
    default:
      return 'Unknown';
  }
}

export function isEmpty(obj: any) {
  return Object.keys(obj).length === 0;
}
