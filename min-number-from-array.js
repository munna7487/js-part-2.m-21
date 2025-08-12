const num=[1,23,44,56,788,89,99,91,0,-55];
function big(number)
{let max=number[0];
    for(const num of number)
    {
        if(num<max)
        {
            max=num;
        }
    }
    return max;
}
 const value=big(num);
 console.log( "min ==", value);