document.addEventListener("DOMContentLoaded", () => {
  const botaoMenu = document.querySelector(".botao-menu");
  const menu = document.querySelector(".menu");
  const linksMenu = document.querySelectorAll(".link-topo");
  const secoes = document.querySelectorAll("section[id]");
  const linksWhatsApp = document.querySelectorAll(".link-whatsapp");

  function fecharMenuMobile() {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
    botaoMenu.textContent = "☰";
  }

  function abrirMenuMobile() {
    menu.classList.add("aberto");
    botaoMenu.setAttribute("aria-expanded", "true");
    botaoMenu.setAttribute("aria-label", "Fechar menu de navegação");
    botaoMenu.textContent = "×";
  }

  botaoMenu.addEventListener("click", () => {
    const menuEstaAberto = menu.classList.contains("aberto");

    if (menuEstaAberto) {
      fecharMenuMobile();
    } else {
      abrirMenuMobile();
    }
  });

  linksMenu.forEach((link) => {
    link.addEventListener("click", (evento) => {
      const href = link.getAttribute("href");

      if (!href.startsWith("#")) {
        return;
      }

      evento.preventDefault();

      const destino = document.querySelector(href);

      if (destino) {
        destino.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      fecharMenuMobile();
    });
  });

  const botaoTopo = document.createElement("button");
  botaoTopo.className = "botao-topo";
  botaoTopo.type = "button";
  botaoTopo.textContent = "↑";
  botaoTopo.setAttribute("aria-label", "Voltar ao topo da página");

  document.body.appendChild(botaoTopo);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 450) {
      botaoTopo.classList.add("ativo");
    } else {
      botaoTopo.classList.remove("ativo");
    }
  });

  botaoTopo.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  const observadorLinks = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          const idSecao = entrada.target.getAttribute("id");

          linksMenu.forEach((link) => {
            link.classList.remove("ativo");

            if (link.getAttribute("href") === `#${idSecao}`) {
              link.classList.add("ativo");
            }
          });
        }
      });
    },
    {
      threshold: 0.45,
    }
  );

  secoes.forEach((secao) => {
    observadorLinks.observe(secao);
  });

  const elementosAnimados = document.querySelectorAll(
    ".secao, .card-servico, .imagem-destaque"
  );

  elementosAnimados.forEach((elemento) => {
    elemento.classList.add("animar-scroll");
  });

  const observadorAnimacao = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("aparecer");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  elementosAnimados.forEach((elemento) => {
    observadorAnimacao.observe(elemento);
  });

  linksWhatsApp.forEach((link) => {
    link.addEventListener("click", (evento) => {
      const confirmar = confirm(
        "Você será direcionado para o WhatsApp do Salão Bella Vida. Deseja continuar?"
      );

      if (!confirmar) {
        evento.preventDefault();
      }
    });
  });
});