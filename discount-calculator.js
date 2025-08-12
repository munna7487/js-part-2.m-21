function layer_discount_totall(qunatity) {
    const first100price = 100;
    const second100price = 90;
    const above200price = 70;
    let totall;
    if (qunatity <= 100) {
        const totall = qunatity * first100price;
        return totall
    }
    else if (qunatity <= 200) {
        const fst100totall = 100 * first100price;
        const remain = qunatity - 100;
        const secnd100totall = remain * second100price;
        totall = fst100totall + secnd100totall;
        return totall;
    }
    else {
        const fst100totall = 100 * first100price;
        const secnd100totall = 100 * second100price;
         const remain = qunatity - 200;
            const lastotall = remain * above200price;
            totall=fst100totall+secnd100totall+lastotall;
            return totall;
    }
}
const finall=layer_discount_totall(130);
console.log(finall);