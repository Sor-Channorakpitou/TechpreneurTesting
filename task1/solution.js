function groupAndAggregate(data) {
    if (!data || data.length === 0) {
        return {};
    }

    const result = {};

    for (const record of data) {
    const {region, product, revenue, orders} = record;

        if ( !result[region] ) {
            result[region] = {
                totalRevenue: 0,
                totalOrders: 0,
                productRevenue: {}
            };
        }

        result[region].totalRevenue += revenue;
        result[region].totalOrders += orders;

        
        if (!result[region].productRevenue[product]) {
            result[region].productRevenue[product] = 0;
        }
        result[region].productRevenue[product] += revenue;
    }

    const lastResult = {};

    for (const region in result) {
        const {totalRevenue, totalOrders, productRevenue} = result[region];

        let topProduct = null;
        let maxRevenue = 0;

        for( const product in productRevenue) {
            if (productRevenue[product] > maxRevenue) {
                maxRevenue = productRevenue[product];
                topProduct = product;
            }
        }

        lastResult[region] = {
            totalRevenue,
            totalOrderValue: Number((totalRevenue/totalOrders).toFixed(2)),
            topProduct
        };
    }

    return lastResult;
}

module.exports = groupAndAggregate;
