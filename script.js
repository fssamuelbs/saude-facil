const documentosPorServico = {
  clinico: [
    "Documento oficial com foto (RG ou CNH)",
    "Cartão Nacional do SUS (CNS) ou CPF",
    "Comprovante de residência atualizado"
  ],
  cronicos: [
    "Documento oficial com foto e Cartão do SUS / CPF",
    "Receitas médicas anteriores e lista de medicamentos em uso",
    "Cartão de acompanhamento HIPERDIA (se já possuir)"
  ],
  prenatal: [
    "Documento oficial com foto e Cartão do SUS / CPF",
    "Comprovante de residência",
    "Exames laboratoriais ou ultrassonografias já realizados"
  ],
  vacina: [
    "Documento oficial com foto ou Certidão de Nascimento",
    "Cartão do SUS ou CPF",
    "Caderneta de Vacinação anterior"
  ],
  curativo: [
    "Documento oficial com foto e Cartão do SUS / CPF",
    "Encaminhamento ou receita médica (quando houver)"
  ],
  fisioterapia: [
    "Documento oficial com foto e Cartão do SUS / CPF",
    "Encaminhamento médico com diagnóstico/CID",
    "Exames de imagem recentes (Raio-X, Ressonância, etc.)"
  ]
};

const nomesServicos = {
  clinico: "Consulta Médica / Clínico Geral",
  cronicos: "Acompanhamento Hipertensão / Diabetes",
  prenatal: "Pré-Natal / Saúde da Mulher",
  vacina: "Vacinação / Atualização de Caderneta",
  curativo: "Curativos / Retirada de Pontos",
  fisioterapia: "Fisioterapia / Reabilitação"
};

document.addEventListener("DOMContentLoaded", () => {
  const selectServico = document.getElementById("servico");
  const boxDocumentos = document.getElementById("boxDocumentos");
  const listaDocumentos = document.getElementById("listaDocumentos");
  const form = document.getElementById("formAgendamento");
  const secaoAgendamento = document.getElementById("agendamento");
  const resultadoSection = document.getElementById("resultadoProtocolo");
  const inputData = document.getElementById("dataPreferencia");

  // Define data mínima como hoje
  const hoje = new Date().toISOString().split("T")[0];
  inputData.setAttribute("min", hoje);

  // Atualiza checklist de documentos ao selecionar o serviço
  selectServico.addEventListener("change", () => {
    const valor = selectServico.value;
    listaDocumentos.innerHTML = "";

    if (valor && documentosPorServico[valor]) {
      documentosPorServico[valor].forEach((doc) => {
        const li = document.createElement("li");
        li.textContent = doc;
        listaDocumentos.appendChild(li);
      });
      boxDocumentos.classList.remove("hidden");
    } else {
      boxDocumentos.classList.add("hidden");
    }
  });

  // Envio do formulário e geração do protocolo
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const numeroAleatorio = Math.floor(1000 + Math.random() * 9000);
    const protocolo = `SF-2026-${numeroAleatorio}`;

    const dados = {
      protocolo,
      nome: document.getElementById("nome").value.trim(),
      telefone: document.getElementById("telefone").value.trim(),
      bairro: document.getElementById("bairro").value.trim(),
      unidade: document.getElementById("unidade").value,
      servico: nomesServicos[selectServico.value],
      data: inputData.value.split("-").reverse().join("/"),
      turno: document.getElementById("turno").value,
      prioritario: document.getElementById("prioritario").checked ? "Sim" : "Não",
      observacao: document.getElementById("observacao").value.trim(),
      status: "Aguardando confirmação da recepção"
    };

    // Armazena no localStorage para permitir consulta local
    const registros = JSON.parse(localStorage.getItem("agendamentos_sf") || "{}");
    registros[protocolo] = dados;
    localStorage.setItem("agendamentos_sf", JSON.stringify(registros));

    // Preenche o comprovante na tela
    document.getElementById("codigoProtocolo").textContent = `#${protocolo}`;
    document.getElementById("detalhesProtocolo").innerHTML = `
      <p><strong>Paciente:</strong> ${dados.nome}</p>
      <p><strong>Telefone:</strong> ${dados.telefone}</p>
      <p><strong>Unidade:</strong> ${dados.unidade}</p>
      <p><strong>Atendimento:</strong> ${dados.servico}</p>
      <p><strong>Data / Turno:</strong> ${dados.data} • ${dados.turno}</p>
      <p><strong>Prioritário:</strong> ${dados.prioritario}</p>
    `;

    secaoAgendamento.classList.add("hidden");
    resultadoSection.classList.remove("hidden");
    resultadoSection.scrollIntoView({ behavior: "smooth" });
  });

  // Botão de impressão do comprovante
  document.getElementById("btnImprimir").addEventListener("click", () => {
    window.print();
  });

  // Botão para iniciar nova solicitação
  document.getElementById("btnNovo").addEventListener("click", () => {
    form.reset();
    boxDocumentos.classList.add("hidden");
    resultadoSection.classList.add("hidden");
    secaoAgendamento.classList.remove("hidden");
  });

  // Consulta de protocolo existente
  document.getElementById("btnBuscarProtocolo").addEventListener("click", () => {
    const codigo = document
      .getElementById("inputBuscaProtocolo")
      .value.trim()
      .toUpperCase()
      .replace("#", "");

    const retorno = document.getElementById("retornoBusca");
    const registros = JSON.parse(localStorage.getItem("agendamentos_sf") || "{}");

    if (!codigo) {
      retorno.innerHTML = `<p class="msg-warning">Digite um número de protocolo para consultar.</p>`;
      return;
    }

    if (registros[codigo]) {
      const item = registros[codigo];
      retorno.innerHTML = `
        <div class="result-card">
          <p><strong>${item.protocolo} — ${item.status}</strong></p>
          <p><strong>Paciente:</strong> ${item.nome} | <strong>Unidade:</strong> ${item.unidade}</p>
          <p><strong>Atendimento:</strong> ${item.servico} (${item.data} - ${item.turno})</p>
        </div>
      `;
    } else {
      retorno.innerHTML = `<p class="msg-error">Protocolo não encontrado neste dispositivo. Verifique o código digitado.</p>`;
    }
  });
});
