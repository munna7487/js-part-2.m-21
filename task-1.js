//Find the lowest number in the array below.
const heights2 = [167,876, 190, 120, 165, 137,666];
function height(number)
{
let max=number[0];
for(const num of number)
{
    if(num>max)
    {
        max=num;
    }
   
} return max;
}
const h=  height( heights2);
console.log(h);