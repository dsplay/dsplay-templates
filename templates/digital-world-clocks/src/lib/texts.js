// The English words (the i18n keys) of the short dates.
export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "Thu, Dec 31", "qui, 31 dez". */
export const shortDate = (lng, weekday, day, month) => (lng === 'en' ? `${weekday}, ${month} ${day}` : `${weekday}, ${day} ${month}`);
