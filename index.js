
function toggleMenu() {
  let menu = document.getElementById("mobileNav");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

const testimonials = {
  1: {
    name: "Aarav Sharma",
    role: "Student",
    text: "At Elearning, I found more than just a place to learn Korean; I found a community that fosters growth and success. The engaging classes and dedicated instructors not only improved my language skills but also boosted my confidence."
  },
  2: {
    name: "Riya Khadka",
    role: "Medical Aspirant",
    text: "The teachers are very supportive and the UI is super friendly!At Elearning, I found more than just a place to learn Korean; I found a community that fosters growth and success. The engaging classes and dedicated instructors not only improved my language skills but also boosted my confidence."
  },
  3: {
    name: "Sagar Bhattarai",
    role: "Banking Aspirant",
    text: "Highly recommended for all competitive exam aspirants!At Elearning, I found more than just a place to learn Korean; I found a community that fosters growth and success. The engaging classes and dedicated instructors not only improved my language skills but also boosted my confidence."
  }
};

const images = document.querySelectorAll(".t-img");
const textBox = document.getElementById("testimonialText");

images.forEach(img => {
  img.addEventListener("click", () => {

    images.forEach(i => i.classList.remove("active"));
    img.classList.add("active");

    const id = img.dataset.id;

    textBox.innerHTML = `
    <span class="quote"><i class="fa-solid fa-quote-left"></i></span>
      <p class="testimonial-message">${testimonials[id].text}</p>
      <p class="testimonial-name">— ${testimonials[id].name}</p>
      <p class="testimonial-role">${testimonials[id].role}</p>
    `;
  });
});
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});