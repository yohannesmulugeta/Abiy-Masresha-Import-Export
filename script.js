const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const inquiryForm = document.getElementById("inquiry-form");
if (inquiryForm) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;

    const data = new FormData(inquiryForm);
    const subject = encodeURIComponent("Website inquiry — " + data.get("interest"));
    const body = encodeURIComponent(
      "Name: " + data.get("name") + "\n" +
      "Company: " + (data.get("company") || "Not provided") + "\n" +
      "Email: " + data.get("email") + "\n" +
      "Interest: " + data.get("interest") + "\n\n" +
      "Message:\n" + data.get("message")
    );

    window.location.href = "mailto:info@abiymasresha-gishmar.com?subject=" + subject + "&body=" + body;
  });
}