//Armstrong number
let original=153;
let sum=0;
let temp=original;
let digits=original.toString().length;
console.log(digits);
let i=0;
while(temp>0)
{
    let digit=temp % 10;
    sum=sum +digit**digits;
    temp=parseInt(temp/10);
}
console.log("Armstrong number:",sum);
if(original===sum)
{
    console.log(`${original} is Armstrong number`);
}
else
{
    console.log(`${original} is Not Armstrong number`);
}
