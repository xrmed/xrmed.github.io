// Scraper-resistant email: the address never appears in the HTML source.
// Its parts are stored reversed in data attributes and only assembled into
// a mailto link when a visitor clicks "Reveal email address".
document.querySelectorAll(".obfuscated-email").forEach((el) => {
  const button = el.querySelector("button");
  button.addEventListener("click", () => {
    const flip = (s) => s.split("").reverse().join("");
    const address = `${flip(el.dataset.user)}@${flip(el.dataset.domain)}`;
    const link = document.createElement("a");
    link.href = `mailto:${address}`;
    link.textContent = address;
    el.replaceChildren(link);
    link.focus();
  });
});
