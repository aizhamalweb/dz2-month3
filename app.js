const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.onclick = () => {

        cards.forEach(item => {
            item.classList.remove("active");
        });

        card.classList.add("active");
    };
});