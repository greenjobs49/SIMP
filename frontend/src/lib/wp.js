// WordPress stores titles with codes such as &amp; so turn them back into text
export const decode = (text = '') => new DOMParser().parseFromString(text, 'text/html').body.textContent;

// Temporary: images still come from the live site until they are moved to S3
export const upload = path => (/^(https?:|\/)/.test(path) ? path : `/uploads/wp/${path}`);
