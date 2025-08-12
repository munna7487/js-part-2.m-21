const products=
[
    {name:'jama',price:24,quantity:7},
    {name:'sampu',price:21,quantity:2},
    {name:'pani',price:2,quantity:5},
    {name:'food',price:50,quantity:1},
    {name:'nokia',price:405,quantity:7},
]
function get_shoaping(products)
{ let totall=0;

for(const product of products)
{
    let pricecoast=product.price*product.quantity
    totall=totall+pricecoast;
}
return totall

}
let totall=get_shoaping(products);
console.log(totall);