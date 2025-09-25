// src/styles.js

const addCSS = (href) => {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
};

// Inject Bootstrap & Font Awesome
addCSS("https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css");
addCSS("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");

// Custom library styles
const styleTag = document.createElement("style");
styleTag.innerHTML = `
.login-form { padding: 1.5rem; max-width: 400px; margin: auto; background: #fff; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
.register-form { padding: 1.5rem; max-width: 400px; margin: auto; background: #f8f9fa; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
.panda-animation { width: 80px; height: 80px; margin: auto; }
/* Add your other theme styles here */
`;
document.head.appendChild(styleTag);
