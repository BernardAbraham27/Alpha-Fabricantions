function buildMessage() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const location = document.getElementById("location").value.trim();
  const message = document.getElementById("message").value.trim();

  const lines = [
    "Hello Alpha Fabrication, I need a quote.",
    "",
    `Name: ${name || "-"}`,
    `Phone: ${phone || "-"}`,
    `Service: ${service || "-"}`,
    `Location: ${location || "-"}`,
    `Message: ${message || "-"}`,
  ];

  return lines.join("\n");
}

function sendWhatsApp() {
  const text = encodeURIComponent(buildMessage());
  const number = "919943422936"; // change if needed
  const url = `https://wa.me/${number}?text=${text}`;
  window.open(url, "_blank");
}

function sendEmail(e) {
  e.preventDefault();
  const subject = encodeURIComponent("New Enquiry - Alpha Fabrication Website");
  const body = encodeURIComponent(buildMessage());
  const to = "alphafabrication@example.com"; // replace with real email
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
}