// Native CSS cursors, 32x32. Hotspots: arrow tip (3, 3), middle toe (13, 3).
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${body}</svg>`;
const edge = 'stroke="#ffb98f" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"';

// chunky arrow with a black cat riding on it
export const arrow = svg(`<path fill="#1c2440" ${edge} d="M3 3v19.5l5.2-4.6 7.6-.6L18.500 16z"/><path fill="#0b0e19" ${edge} d="M13.500 29.500c-2.300-2-2.700-5.300-2-8.200l-.3-5.800 4.500 2.700c1.700-.5 3.600-.5 5.300 0l4.500-2.700-.3 5.800c.7 2.900.3 6.200-2 8.200-2.800 1.700-6.900 1.700-9.700 0z"/><path stroke="#7fe0d2" stroke-width="2" stroke-linecap="round" d="M14.300 22.600l2.400.9M22.500 22.600l-2.400.9"/><path fill="none" stroke="#ffb98f" stroke-width="1.200" stroke-linecap="round" d="M16.700 27c1.300.5 2.600.2 3.700-.9"/>`);

// cat paw for links and buttons
export const paw = svg(`<path fill="#0b0e19" ${edge} d="M9.300 13.500V6.200a3.700 3.700 0 0 1 7.400 0v4.300c1-1.500 5.600-1.300 5.900 1.500 1.500-1.200 5.400-.4 5.400 3v5.500c0 6-3.700 9.800-9.700 9.800-5 0-7.500-2-9.700-5.600l-4.300-6.800c-1.500-2.800 2-5.300 4.200-3z"/><g fill="#7fe0d2"><ellipse cx="13" cy="6.800" rx="1.700" ry="2.100"/><ellipse cx="19.600" cy="13.300" rx="1.600" ry="1.800"/><ellipse cx="25" cy="16" rx="1.400" ry="1.700"/><path d="M13.500 23.500c0-2.600 2.300-4.700 4.900-4.700s4.800 2.100 4.800 4.500c0 2.800-2.600 1.900-4.800 1.900s-4.900 1.200-4.900-1.700z"/></g>`);
