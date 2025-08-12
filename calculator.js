function sum(a,b)
{
    return a+b;
}
function sub(a,b)
{
    return a-b;
}
function mul(a,b)
{
    return a*b;
}
function div(a,b)
{
    return a/b;
}
function calculaton(a,b,operation)
{
    if(operation==='sum')
    {
        return sum(a,b);
    }
  if(operation==='sub')
    {
        return sub(a,b);
    }
  else if(operation==='mul')
    {
        return mul(a,b);
    }

else if(operation==='div')
    {
        return div(a,b);
    }
else{
    console.log('you are wrong');
}
}
 let result=calculaton(4,7,'sum');
 console.log(result);