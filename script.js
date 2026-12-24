// Personalize these values before publishing. The availability month uses the
// current month automatically unless an override such as "January" is set.
const AVAILABILITY_MONTH_OVERRIDE = "January & Q1";
const CONTACT_EMAIL = "mahin.nadir.sprinthub@gmail.com";
const GITHUB_URL = "https://github.com/";
const LINKEDIN_URL = "https://www.linkedin.com/";
const POLAR_CHECKOUT_URL = "";

const availabilityText = document.querySelector("#availability-text");
const copyEmailButton = document.querySelector("#copy-email");
const copyFeedback = document.querySelector("#copy-feedback");
const portalLink = document.querySelector("#portal-link");

if (availabilityText) {
  const month = AVAILABILITY_MONTH_OVERRIDE.trim()
    || new Intl.DateTimeFormat("en-US", { month: "long" }).format(new Date());
  availabilityText.textContent = `Booking ${month} Engineering Capacity`;
}

const socialUrls = { github: GITHUB_URL, linkedin: LINKEDIN_URL };
document.querySelectorAll("[data-social]").forEach((link) => {
  const url = socialUrls[link.dataset.social];
  if (url) link.href = url;
});

if (portalLink && POLAR_CHECKOUT_URL.trim()) {
  portalLink.href = POLAR_CHECKOUT_URL.trim();
  portalLink.hidden = false;
}

const year = document.querySelector("#copyright-year");
if (year) year.textContent = String(new Date().getFullYear());

if (copyEmailButton && copyFeedback) {
  copyEmailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copyFeedback.textContent = `Copied ${CONTACT_EMAIL}`;
    } catch (error) {
      copyFeedback.textContent = "Could not access the clipboard. Email: " + CONTACT_EMAIL;
    }
  });
}
