const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const getquote = document.getElementById("getQuote");

getquote.addEventListener("click", callapi);

async function callapi() {
  quoteText.innerText = "Loading...";
  quoteAuthor.innerText = "";

  try {
    const response = await fetch("https://zenquotes.io/api/random");
    const data = await response.json();

    quoteText.innerText = data[0].q;
    quoteAuthor.innerText = "- " + data[0].a;

  } catch (error) {
    quoteText.innerText = "Something went wrong";
  }
}