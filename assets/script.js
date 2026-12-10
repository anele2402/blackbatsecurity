
// Confirm this is the company's WhatsApp-enabled number before publishing.
const WHATSAPP_NUMBER = "27633720191";
const DEFAULT_MESSAGE = "Hello Black Bat Security. I would like to request a quotation for your security services. Please assist me.";
const wa = (message=DEFAULT_MESSAGE) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(a.dataset.message||DEFAULT_MESSAGE);a.target="_blank";a.rel="noopener noreferrer";});
const menu=document.querySelector(".menu"), links=document.querySelector(".links");
menu?.addEventListener("click",()=>{const opened=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));menu.textContent=opened?"×":"☰";});
document.querySelectorAll(".links a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");menu?.setAttribute("aria-expanded","false");if(menu)menu.textContent="☰";}));
const form=document.querySelector("#enquiry");
form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const message=`Hello Black Bat Security, I would like to make an enquiry.\n\nName: ${d.get("name")}\nCompany: ${d.get("company")||"Not supplied"}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\nService: ${d.get("service")}\nMessage: ${d.get("message")}`;window.open(wa(message),"_blank","noopener");});
document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
