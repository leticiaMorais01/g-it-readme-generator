// ========================================
// EXIBIÇÃO E REMOÇÃO DE ERROS
// ========================================

function exibirErro(id, mensagem) {
  const campo = document.getElementById(id);

  removerErro(id);

  campo.classList.add("campo-invalido");
  campo.setAttribute("aria-invalid", "true");

  const erro = document.createElement("span");

  erro.className = "mensagem-erro";
  erro.id = `erro-${id}`;
  erro.textContent = mensagem;

  campo.setAttribute("aria-describedby", erro.id);

  campo.insertAdjacentElement("afterend", erro);
}

function removerErro(id) {
  const campo = document.getElementById(id);
  const erro = document.getElementById(`erro-${id}`);

  campo.classList.remove("campo-invalido");
  campo.removeAttribute("aria-invalid");
  campo.removeAttribute("aria-describedby");

  if (erro) {
    erro.remove();
  }
}

function limparErros() {
  document
    .querySelectorAll(".campo-invalido")
    .forEach((campo) => removerErro(campo.id));
}

// ========================================
// VALIDAÇÃO DE TEXTOS
// ========================================

function validarTexto(id, minimo, maximo, obrigatorio = false) {
  const valor = document.getElementById(id).value.trim();

  if (valor === "") {
    if (obrigatorio) {
      exibirErro(id, "Este campo é obrigatório.");
      return false;
    }

    return true;
  }

  if (valor.length < minimo) {
    exibirErro(id, `Informe pelo menos ${minimo} caracteres.`);
    return false;
  }

  if (valor.length > maximo) {
    exibirErro(id, `Informe no máximo ${maximo} caracteres.`);
    return false;
  }

  return true;
}

// ========================================
// VALIDAÇÃO DE E-MAIL
// ========================================

function validarEmail(id) {
  const email = document.getElementById(id).value.trim();

  if (email === "") {
    return true;
  }

  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formatoEmail.test(email)) {
    exibirErro(id, "Informe um e-mail válido.");
    return false;
  }

  return true;
}

// ========================================
// VALIDAÇÃO DE LINKS
// ========================================

function validarLink(id, dominio = null) {
  const valor = document.getElementById(id).value.trim();

  if (valor === "") {
    return true;
  }

  try {
    const url = new URL(valor);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error();
    }

    if (!url.hostname.includes(".")) {
      throw new Error();
    }

    if (url.username || url.password) {
      throw new Error();
    }

    if (dominio) {
      const host = url.hostname.toLowerCase();

      if (host !== dominio && host !== `www.${dominio}`) {
        exibirErro(id, `Informe um link válido de ${dominio}.`);
        return false;
      }
    }

    return true;
  } catch {
    exibirErro(
      id,
      "Informe um link válido, começando com https:// ou http://.",
    );
    return false;
  }
}

// ========================================
// VALIDAÇÃO DE LISTAS
// ========================================

function validarLista(id, tecnologias = false) {
  const valor = document.getElementById(id).value.trim();

  if (valor === "") {
    return true;
  }

  const itens = valor
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item !== "");

  if (tecnologias && itens.some((item) => /[,;]/.test(item))) {
    exibirErro(
      id,
      "Informe uma tecnologia por linha, sem vírgulas ou ponto e vírgula.",
    );
    return false;
  }

  if (itens.some((item) => item.length > (tecnologias ? 80 : 300))) {
    exibirErro(
      id,
      "Existem itens muito extensos. Separe as informações por linha.",
    );
    return false;
  }

  const itensNormalizados = itens.map((item) => item.toLowerCase());

  if (new Set(itensNormalizados).size !== itens.length) {
    exibirErro(id, "Remova os itens duplicados.");
    return false;
  }

  return true;
}

// ========================================
// VALIDAÇÃO DE IMAGENS
// ========================================

function validarImagem(id) {
  const valor = document.getElementById(id).value.trim();

  if (valor === "") {
    exibirErro(id, "Informe a URL ou o caminho da imagem.");
    return false;
  }

  // Imagem hospedada na internet

  if (/^https?:\/\//i.test(valor)) {
    return validarLink(id);
  }

  // Imagem armazenada no repositório

  const formatoImagem =
    /^(?!\/)(?!.*[:\\?#\s])[^\r\n]+\.(png|jpg|jpeg|gif|webp|svg|avif|bmp)$/i;

  if (!formatoImagem.test(valor)) {
    exibirErro(id, "Informe uma URL ou um caminho relativo de imagem válido.");
    return false;
  }

  return true;
}

// ========================================
// VALIDAÇÃO DE LICENÇA
// ========================================

function validarLicenca() {
  const licenca = document.getElementById("licenca").value;

  const licencasPermitidas = ["", "MIT", "Apache 2.0", "GPL 3.0"];

  if (!licencasPermitidas.includes(licenca)) {
    exibirErro("licenca", "Selecione uma licença válida.");
    return false;
  }

  return true;
}

// ========================================
// VALIDAÇÃO COMPLETA DO FORMULÁRIO
// ========================================

function validarFormulario() {
  limparErros();

  const validacoes = [
    // Informações essenciais

    validarTexto("nome", 3, 80, true),
    validarTexto("descricao", 20, 2000, true),

    // Informações recomendadas

    validarLista("tecnologias", true),
    validarLista("funcionalidades"),
    validarTexto("instalacao", 10, 3000),

    // Informações complementares

    validarTexto("autor", 2, 100),
    validarLink("repositorio", "github.com"),
    validarLink("demonstracao"),
    validarLicenca(),
  ];

  // Screenshots

  if (document.getElementById("screenshots").checked) {
    document.querySelectorAll(".screenshot-item").forEach((item) => {
      const url = item.querySelector(".imagem-url");
      const descricao = item.querySelector(".imagem-descricao");

      validacoes.push(
        validarImagem(url.id),
        validarTexto(descricao.id, 3, 150),
      );
    });
  }

  // Contribuições

  if (document.getElementById("contribuicoes").checked) {
    validacoes.push(validarTexto("textoContribuicoes", 10, 2000));
  }

  // Contato

  if (document.getElementById("contato").checked) {
    validacoes.push(
      validarEmail("emailContato"),
      validarLink("githubContato", "github.com"),
      validarLink("linkedinContato", "linkedin.com"),
    );
  }

  // Badges

  if (document.getElementById("badges").checked) {
    const tecnologias = document.getElementById("tecnologias").value.trim();

    if (tecnologias === "") {
      exibirErro(
        "tecnologias",
        "Informe pelo menos uma tecnologia para gerar badges.",
      );

      validacoes.push(false);
    }
  }

  // Verificar se todas as validações foram aprovadas

  const formularioValido = validacoes.every((resultado) => resultado === true);

  if (!formularioValido) {
    const primeiroErro = document.querySelector(".campo-invalido");

    if (primeiroErro) {
      primeiroErro.focus();
    }
  }

  return formularioValido;
}

// ========================================
// REMOVER ERROS DURANTE A EDIÇÃO
// ========================================

document.getElementById("readmeForm")
    .addEventListener("input", function (event) {
        const campo = event.target;

        if (campo.matches("input, textarea, select") && campo.id) {
            removerErro(campo.id);
        }
    });

// ========================================
// REMOVER ERROS DE SEÇÕES DESMARCADAS
// ========================================

const secoesValidaveis = {

  contribuicoes: ["textoContribuicoes"],

  contato: ["emailContato", "githubContato", "linkedinContato"],

  badges: ["tecnologias"],
};

Object.entries(secoesValidaveis).forEach(([id, campos]) => {
  document.getElementById(id).addEventListener("change", function () {
    if (!this.checked) {
      campos.forEach((campo) => removerErro(campo));
    }
  });
});

// VALIDAÇÃO DO README GERADO

function validarResultado() {
  const texto = document.getElementById("resultado").value;

  if (texto.trim() === "") {
    alert("Gere um README primeiro!");
    return false;
  }

  return true;
}

document.getElementById("screenshots")
    .addEventListener("change", function () {
        if (!this.checked) {
            document.querySelectorAll(
                ".imagem-url, .imagem-descricao"
            ).forEach(campo => {
                removerErro(campo.id);
            });
        }
    });