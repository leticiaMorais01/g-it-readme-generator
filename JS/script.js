//botão gerar
function gerarReadme() {
  if (!validarFormulario()) {
    return;
  }

  const nomeProjeto = document.getElementById("nome").value.trim();

  const descricaoProjeto = document.getElementById("descricao").value.trim();

  const tecnologias = document.getElementById("tecnologias").value;

  const listaTecnologias = tecnologias
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item !== "")
    .map((item) => `- ${item}`)
    .join("\n");

  const funcionalidades = document.getElementById("funcionalidades").value;

  const listaFuncionalidades = funcionalidades
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item !== "")
    .map((item) => `- ${item}`)
    .join("\n");

  const instalacao = document.getElementById("instalacao").value.trim();

  const autor = document.getElementById("autor").value.trim();

  const repositorio = document.getElementById("repositorio").value.trim();

  const demonstracao = document.getElementById("demonstracao").value.trim();

  const licenca = document.getElementById("licenca").value;

  const screenshots = document.getElementById("screenshots").checked;

  const contribuicoes = document.getElementById("contribuicoes").checked;

  const textoContribuicoes = document
    .getElementById("textoContribuicoes")
    .value.trim();

  const contato = document.getElementById("contato").checked;

  const emailContato = document.getElementById("emailContato").value.trim();

  const githubContato = document.getElementById("githubContato").value.trim();

  const linkedinContato = document
    .getElementById("linkedinContato")
    .value.trim();

  const badges = document.getElementById("badges").checked;

  //feito para o arquivo .md
  let mensagem = `# ${nomeProjeto}`;

  if (badges) {
    mensagem += "\n\n" + gerarBadges(tecnologias);
  }

  mensagem += "\n\n" + descricaoProjeto;

  if (listaTecnologias !== "") {
    mensagem += "\n\n## Tecnologias" + "\n" + listaTecnologias;
  }

  if (listaFuncionalidades !== "") {
    mensagem += "\n\n## Funcionalidades" + "\n" + listaFuncionalidades;
  }

  if (instalacao !== "") {
    mensagem += "\n\n## Instalação\n" + instalacao;
  }

  if (autor !== "") {
    mensagem += "\n\n## Autor\n" + autor;
  }

  if (repositorio !== "") {
    mensagem += "\n\n## Repositório\n";
    mensagem += `[Acessar repositório](${repositorio})`;
  }

  if (demonstracao !== "") {
    mensagem += "\n\n## Demonstração\n";
    mensagem += `[Acessar demonstração](${demonstracao})`;
  }

  if (licenca !== "") {
    mensagem += "\n\n## Licença\n";
    mensagem += `Este projeto utiliza a licença ${licenca}.`;
  }

  if (screenshots) {
    mensagem += "\n\n## Screenshots\n";

    document.querySelectorAll(".screenshot-item").forEach((item) => {
      const url = item.querySelector(".imagem-url").value.trim();

      const descricao = item.querySelector(".imagem-descricao").value.trim();

      mensagem += `\n![${descricao || "Screenshot do projeto"}](<${url}>)\n`;
    });
  }

  if (contribuicoes) {
    mensagem += "\n\n## Contribuições\n";

    mensagem +=
      textoContribuicoes ||
      "Contribuições são bem-vindas! Faça um fork do projeto, realize suas alterações e abra um Pull Request.";
  }

  if (contato && (emailContato || githubContato || linkedinContato)) {
    mensagem += "\n\n## Contato\n";

    if (emailContato !== "") {
      mensagem += `\n- E-mail: [${emailContato}](mailto:${emailContato})`;
    }

    if (githubContato !== "") {
      mensagem += `\n- [GitHub](${githubContato})`;
    }

    if (linkedinContato !== "") {
      mensagem += `\n- [LinkedIn](${linkedinContato})`;
    }
  }

  document.getElementById("resultado").value = mensagem;

  const html = marked.parse(mensagem);
  document.getElementById("previa").innerHTML = DOMPurify.sanitize(html);
}
const coresBadges = {
  html: "E34F26",
  html5: "E34F26",
  css: "1572B6",
  css3: "1572B6",
  javascript: "F7DF1E",
  typescript: "3178C6",
  python: "3776AB",
  java: "ED8B00",
  php: "777BB4",
  mysql: "4479A1",
  react: "20232A",
  "node.js": "339933",
  spring: "6DB33F",
  bootstrap: "7952B3",
  godot: "478CBF",
  blender: "F5792A",
  git: "F05032",
  github: "181717",
};

function gerarBadges(tecnologias) {
  return tecnologias
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item !== "")
    .map((item) => {
      const cor = coresBadges[item.toLowerCase()] || "555555";

      const nome = encodeURIComponent(
        item.replace(/-/g, "--").replace(/_/g, "__"),
      );

      return `![${item}](https://img.shields.io/badge/${nome}-${cor}?style=for-the-badge)`;
    })
    .join(" ");
}

document.getElementById("btnGerar").addEventListener("click", gerarReadme);

//botão copiar
async function copiarReadme() {
  if (!validarResultado()) {
    return;
  }

  const texto = document.getElementById("resultado").value;

  try {
    await navigator.clipboard.writeText(texto);
    alert("README copiado com sucesso!");
  } catch (erro) {
    alert("Não foi possível copiar o README.");
  }
}

document.getElementById("btnCopiar").addEventListener("click", copiarReadme);

//botão baixar
function baixarReadme() {
  if (!validarResultado()) {
    return;
  }

  const texto = document.getElementById("resultado").value;

  const arquivo = new Blob([texto], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(arquivo);

  const link = document.createElement("a");

  link.href = url;
  link.download = "README.md";

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.getElementById("btnBaixar").addEventListener("click", baixarReadme);

//seleção dos itens opcionais
function controlarVisibilidade(idCheckbox, idCampos) {
  const checkbox = document.getElementById(idCheckbox);
  const campos = document.getElementById(idCampos);

  checkbox.addEventListener("change", function () {
    campos.hidden = !checkbox.checked;
  });
}

controlarVisibilidade("badges", "camposBadges");

controlarVisibilidade("screenshots", "camposScreenshots");

controlarVisibilidade("contribuicoes", "camposContribuicoes");

controlarVisibilidade("contato", "camposContato");

let contadorImagens = 1;

document
  .getElementById("btnAdicionarImagem")
  .addEventListener("click", function () {
    contadorImagens++;

    const item = document.createElement("div");

    item.className = "screenshot-item";

    item.innerHTML = `
            <div class="form-group">
                <label for="imagemUrl${contadorImagens}">
                    URL ou caminho da imagem
                </label>

                <input type="text"
                       id="imagemUrl${contadorImagens}"
                       class="imagem-url"
                       placeholder="./screenshots/home.png">
            </div>

            <div class="form-group">
                <label for="imagemDescricao${contadorImagens}">
                    Descrição da imagem
                </label>

                <input type="text"
                       id="imagemDescricao${contadorImagens}"
                       class="imagem-descricao"
                       placeholder="Ex.: Tela inicial">
            </div>

            <button type="button" class="btn-remover-imagem">
                Remover imagem
            </button>
        `;

    document.getElementById("listaScreenshots").appendChild(item);

    item
      .querySelector(".btn-remover-imagem")
      .addEventListener("click", function () {
        item.remove();
      });
  });
