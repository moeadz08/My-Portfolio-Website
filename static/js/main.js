const menuIcon = document.querySelector("#menu-icon");
const menuList = document.querySelector("#menu-list");
const body = document.querySelector("body");


const quotes = [{
        text: "Failure is the key to success. Just don't keep the door locked",
        author: "Bloody Hunter"
    },
    {
        text: "With great power comes great responsibility",
        author: "Uncle Ben"
    },
    {
        text: "Life goes on",
        author: "NumSkull"
    },
    {
        text: "I dare you to exhaust yourself",
        author: "Eric Thomas"
    },
    {
        text: "If you never try, you'll never know",
        author: "Coldplay"
    }
];

menuIcon.addEventListener("click", () => {
    menuList.classList.toggle("hidden");

    if (menuList.classList.contains("hidden")) {
        menuIcon.classList.remove("ph-x");
        menuIcon.classList.add("ph-list");
        body.classList.remove("no-scroll");
    } else {
        menuIcon.classList.remove("ph-list");
        menuIcon.classList.add("ph-x");
        body.classList.add("no-scroll");
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const alerts = document.querySelectorAll('.alert');

    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.opacity = '0';
            alert.style.transition = 'opacity 0.5s ease-out';

            setTimeout(() => {
                alert.remove();
            }, 500);
        }, 3000);
    });
});

let index = 0;

function changeQuote() {
    const quoteText = document.querySelector(".quote_text");
    const quoteAuthor = document.querySelector(".quote_author");

    quoteText.classList.add("hide");
    quoteAuthor.classList.add("hide");

    setTimeout(() => {
        index = (index + 1) % quotes.length;

        quoteText.textContent = quotes[index].text;
        quoteAuthor.textContent = quotes[index].author;

        quoteText.classList.remove("hide");
        quoteAuthor.classList.remove("hide");
    }, 600);
}

setInterval(changeQuote, 4000);