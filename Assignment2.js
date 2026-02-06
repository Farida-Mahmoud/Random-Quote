var quotesList=[{
    quote:"“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.” ",
    quoteAuthor:"--Albert Einstien"
},
{
    quote:"“Without music, life would be a mistake.” ",
    quoteAuthor:"--Friedrich Nietzsche"
},
{
    quote:"“Insanity is doing the same thing, over and over again, but expecting different results.” ",
    quoteAuthor:"--Narcotics Anonymous "
},
{
    quote:"“It is our choices, Harry, that show what we truly are, far more than our abilities.” ",
    quoteAuthor:"--J.K. Rowling"
},
{
    quote:"“It does not do to dwell on dreams and forget to live.”  ",
    quoteAuthor:"--J.K. Rowling"
},
{
    quote:"“The fool doth think he is wise, but the wise man knows himself to be a fool.”  ",
    quoteAuthor:"--William Shakespeare"
},
{
    quote:"“Whenever you find yourself on the side of the majority, it is time to reform (or pause and reflect).”  ",
    quoteAuthor:"--Mark Twain"
},
{
    quote:"“A woman is like a tea bag; you never know how strong it is until it's in hot water.” ",
    quoteAuthor:"--Eleanor Roosevelt "
},
{
    quote:"“You miss 100% of the shots you don't take.” ",
    quoteAuthor:"--Wayne Gretzy "
}



]

function DisplayQuote()
{
var randomnumber = Math.floor(Math.random() * quotesList.length);
document.getElementById("quote").innerText=quotesList[randomnumber].quote;

document.getElementById("author").innerText=quotesList[randomnumber].quoteAuthor;
}
