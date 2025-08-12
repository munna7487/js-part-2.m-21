//Your task is to calculate the total budget required to buy electronic
function calculateElectronicsBudget(laptop,tablets,mobile)
{
    let   laptopprice = 35000 
   let  tabletprice = 15000 
  let  mobileprice = 20000 
  let totall=0;
  let laptopcost=laptop* laptopprice;
  let  tabletcost= tabletprice*tablets;
  let mobilecost=mobile*mobileprice;
  totall=laptopcost+tabletcost+mobilecost;
  return totall;

}
  let buget=calculateElectronicsBudget(1,1,1);
  console.log(buget);