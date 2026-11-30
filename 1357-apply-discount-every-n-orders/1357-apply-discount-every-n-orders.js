/**
 * @param {number} n
 * @param {number} discount
 * @param {number[]} products
 * @param {number[]} prices
 */
var Cashier = function (n, discount, products, prices) {
    this.map = new Map();
    const m = prices.length;

    for (let i = 0; i < m; i++) {
        this.map.set(products[i], prices[i])
    }

    this.customer = 0;
    this.n = n;
    this.discount = discount;
};

/** 
 * @param {number[]} product 
 * @param {number[]} amount
 * @return {number}
 */
Cashier.prototype.getBill = function (product, amount) {
    this.customer++;
    let total = 0;

    const m = product.length;

    for (let i = 0; i < m; i++) {
        total += (this.map.get(product[i]) * amount[i]);
    }

    if (this.customer % this.n === 0) {
        total = (total * ((100 - this.discount) / 100))
    }

    return total
};

/** 
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */