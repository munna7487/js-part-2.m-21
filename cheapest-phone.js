const phones=
[
    {name:'samsung',price:20000,camera:'20mp',color:'red'},
    {name:'sapple',price:25000,camera:'20mp',color:'red'},
    {name:'motor',price:28000,camera:'20mp',color:'red'},
    {name:'itel',price:50000,camera:'20mp',color:'red'},
    {name:'nokia',price:5000,camera:'20mp',color:'red'},
]
function getcheapestphone(phones)
{let min=phones[0]
    for( const phn of phones)
    {
       if(phn.price<min.price)
       {
        min=phn;
       }
    }
    return min;
}
  const cheap=   getcheapestphone(phones);
  console.log(cheap);