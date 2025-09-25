// src/styles.js

// Import Bootstrap and Font Awesome CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

// Inject custom styles for forms and themes
const customStyles = `
.login-form {
  padding: 1.5rem;
  max-width: 400px;
  margin: auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}
.register-form {
  padding: 1.5rem;
  max-width: 400px;
  margin: auto;
  background: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}
.panda-animation {
  width: 80px;
  height: 80px;
  margin: auto;
}
/* You can add more theme-specific or animation styles here */
`;

const styleTag = document.createElement("style");
styleTag.innerHTML = customStyles;
document.head.appendChild(styleTag);
