var a=5;
document.write(typeof(a)+"<br>")
var a='hello world';
document.write(typeof(a)+"<br>")
var a={name:"Vir",age:10};
document.write(typeof(a)+"<br>")
var b=true;
document.write(typeof(b)+"<br><hr>")

function myfunction()
{
    var greeting;
    var time = new Date().getHours();

    if (time < 12)
    {
        greeting = "Good Morning"
    }
    else if (time >= 12)
    {
        greeting = "Good Afternoon"
    }
    else if (time > 16)
    {
        greeting = "Good Evening"
    }
    else
    {
        greeting = "Good Night!"
    }

    document.getElementById("hours").innerHTML="Current Time Is: " + time;
    document.getElementById("greet").innerHTML=greeting;
}
document.write("<hr><br>");

for (i=0;i<5;i++)
{
    var n=Math.round(Math.random()*100);
    document.write(n+"<br>");
}
var i=0;
while(i<5)
{
 var n=Math.round(Math.random()*100);
    document.write(n+"<br>");
    i++;
}