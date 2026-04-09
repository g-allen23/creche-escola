function enviarWhatsApp() {
  const nome = document.getElementById("f-nome").value.trim();
  const tel = document.getElementById("f-tel").value.trim();
  const crianca = document.getElementById("f-crianca").value.trim();
  const idade = document.getElementById("f-idade").value;
  const modalidade = document.getElementById("f-modalidade").value;
  const periodo = document.getElementById("f-periodo").value;
  const msg = document.getElementById("f-msg").value.trim();

  if (!nome) {
    alert("Por favor, informe seu nome.");
    document.getElementById("f-nome").focus();
    return;
  }
  if (!tel) {
    alert("Por favor, informe seu WhatsApp.");
    document.getElementById("f-tel").focus();
    return;
  }
  if (!crianca) {
    alert("Por favor, informe o nome da criança.");
    document.getElementById("f-crianca").focus();
    return;
  }
  if (!idade) {
    alert("Por favor, selecione a idade da criança.");
    document.getElementById("f-idade").focus();
    return;
  }
  if (!modalidade) {
    alert("Por favor, selecione a modalidade de interesse.");
    document.getElementById("f-modalidade").focus();
    return;
  }
  if (!periodo) {
    alert("Por favor, selecione o período desejado.");
    document.getElementById("f-periodo").focus();
    return;
  }

  const texto = [
    `👋 *Olá! Tenho interesse na Creche Escola Tia Ávyla!*`,
    ``,
    `👤 *Responsável:* ${nome}`,
    `📱 *WhatsApp:* ${tel}`,
    `👶 *Nome da criança:* ${crianca}`,
    `🎂 *Idade:* ${idade}`,
    `📚 *Modalidade:* ${modalidade}`,
    `⏰ *Período:* ${periodo}`,
    msg ? `💬 *Mensagem:* ${msg}` : null,
    ``,
    `Gostaria de agendar uma visita! 😊`,
  ]
    .filter(Boolean)
    .join("\n");

  // ⚠️ Substitua pelo número real da escola (apenas dígitos com DDI+DDD)
  const numero = "5585999999999";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}

// Máscara de telefone
document.getElementById("f-tel").addEventListener("input", function (e) {
  let v = e.target.value.replace(/\D/g, "");
  if (v.length > 11) v = v.slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  e.target.value = v;
});

// 🎇 Scroll reveal: elementos com a classe .reveal vão ficando visíveis
// à medida que o usuário rola a página para baixo. Basta dar a eles
// a classe .reveal no HTML e, no CSS (styles.css), definir as
// animações correspondentes:
//
// .reveal { opacity: 0; transform: translateY(20px); transition: 0.6s; }
// .reveal.active { opacity: 1; transform: translateY(0); }
//
// Exemplo de uso no HTML:
// <section class="reveal">Conteúdo</section>

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;

  reveals.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("DOMContentLoaded", revealOnScroll);
