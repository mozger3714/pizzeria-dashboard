import dayjs from 'dayjs';

export const formatDate = (d: any) => dayjs(d).format('MM/DD/YYYY');

export const isToday = (d: any) => dayjs(d).isSame(dayjs(), 'day');
