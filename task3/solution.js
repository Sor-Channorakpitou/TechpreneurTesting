function flattenDeep(obj, prefix = '') {
    let result = {};

    if ((Array.isArray(obj) && obj.length === 0) || 
    (!Array.isArray(obj) && typeof obj === 'object' && obj !== null 
    && Object.keys(obj).length === 0)) {
        result[prefix] = null;
        return result;
    }

    for(let key in obj) {
        let value = obj[key];
        let newKey = Array.isArray(obj) 
        ? `${prefix}[${key}]`: prefix 
        ? `${prefix}.${key}` : key;

        if (typeof value === 'object' && value !== null) {
            Object.assign(result, flattenDeep(value, newKey));
        } else {
            result[newKey] = value;
        }
    }

    return result;
}

module.exports = flattenDeep;