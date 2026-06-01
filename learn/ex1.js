const data = [
{ region: 'Asia', product: 'Widget A', revenue: 4200, orders: 14 },
{ region: 'Asia', product: 'Widget B', revenue: 1800, orders: 6 },
{ region: 'Asia', product: 'Widget C', revenue: 3300, orders: 11 },
{ region: 'EU', product: 'Widget A', revenue: 3100, orders: 10 },
{ region: 'EU', product: 'Widget C', revenue: 5400, orders: 18 },
{ region: 'EU', product: 'Widget D', revenue: 920, orders: 4 },
];

const groupAndAggregate = (data) => {
    if(!data || data.length === 0) return {};

    // Group the data in region
    const regions = {};
    for(const dt of data) {
        const { region, product, revenue, orders } = dt;

        if(!regions[region]) {
            regions[region] = {
            totalRevenue: 0,
            totalOrders: 0,
            products: {}
            }
        }

        regions[region].totalRevenue+= revenue;
        regions[region].totalOrders += orders;

        if(!regions[region].products[product]) {
            regions[region].products[product] = 0;
        };

        regions[region].products[product] += revenue;

    }

    // Find average, totalRevenue and the top product name
    const results = {};
    for(const region in regions) {
        const { totalRevenue, totalOrders, products } = regions[region];

        let topProduct = "";
        let maxRevenue = 0;

        for(const product in products){
            if(products[product] > maxRevenue) {
                maxRevenue = products[product];
                topProduct = product;
            }
        }

        results[region] = {
            totalRevenue: totalRevenue,
            avgOrderValue: Number((totalRevenue / totalOrders).toFixed(2)),
            topProduct
        }
    }
    return results;
}

// console.log(groupAndAggregate(data));
// const arr = [12,3,4,5,5,5];
// console.log(arr.reduce((sum,num) => { return (num%2===0)? sum+num: sum;}, 0));

const fetchWithRetry = async (url, maxRetries = 3) => {
    let attemp = 0;
    while(attemp < maxRetries)
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

            const data = await response.json();
            return data;
        } catch (err) 
        {
            attemp++;
            if (attemp === maxRetries) {
                throw new Error(`Failed to fetch ${url} after ${maxRetries+1} attemps`);
                    ``
            }

            const delay = 100 * Math.pow(2, attemp-1);
            await new Promise(resolve => setTimeout(resolve, delay));

        }
}
const data = await fetchWithRetry('https://api.example.com/users')
console.log(data);

const flattenDeep = (obj, prefix = '') => {
    const result = {};

    const isObj = (val) => {
        return val !== null && typeof val === 'object' && !Array.isArray(val);
    }

    const dfs = (value, path) => {
        if(isObj(value) && Object.keys(value).length === 0) {
            result[path] = null;
            return;
        }

        if(Array.isArray(value) && value.length === 0) {
            result[path] = null;
            return;
        }

        if(Array.isArray(value)) {
            for(let i=0;i < value.length; i++) {
                const newPath = `${path}[${i}]`;
                dfs(value[i], newPath);
            }
            return;
        }

        if(isObj(value)) {
            for(const key in value) {
                const newPath = path ? `${path}.${key}`: key;
                dfs(value[key], newPath);
            }
            return;
        }
        result[path] = value;
    }
        dfs(obj, prefix);
        return result;
}

console.log(flattenDeep({ user: { name: 'Ana', scores: [10, 20], meta: { active: true } } }));


