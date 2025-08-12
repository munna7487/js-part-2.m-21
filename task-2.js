//Find the friend with the smallest name
const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];
function height(number)
{
let max=number[0];
for(const num of number)
{
    if(num.length<max.length)
    {
        max=num;
    }
   
} return max;
}
const h=  height( heights2);
console.log(h);