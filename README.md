# SaúdeFácil — Pré-Agendamento e Triagem Comunitária

Protótipo web de pré-agendamento e triagem informativa voltado para Unidades Básicas de Saúde (UBS), ações comunitárias e clínicas-escola. O objetivo é reduzir a necessidade de deslocamentos presenciais apenas para agendar atendimentos, orientar previamente sobre a documentação necessária e gerar um protocolo digital simples para o cidadão.

> **Status do projeto:** Protótipo funcional em desenvolvimento (MVP de extensão universitária).

---

## Contexto e Proposta de Extensão

Em muitas comunidades, o agendamento de consultas e serviços básicos de saúde ainda exige filas presenciais, muitas vezes sem clareza prévia sobre os documentos exigidos ou sobre a organização do fluxo por turno.

Este projeto propõe uma interface web leve, acessível e *mobile-first* para:
- **Facilitar a pré-triagem:** o usuário seleciona o tipo de atendimento desejado e visualiza automaticamente os documentos recomendados/obrigatórios.
- **Organizar solicitações:** registra dados básicos da solicitação, indica prioridade legal (idosos 60+, gestantes, lactantes, PCD, crianças de colo) e gera um número de protocolo.
- **Permitir consulta rápida:** possibilita buscar o status de um protocolo gerado no navegador.
- **Apoiar ações extensionistas:** serve como base para oficinas de inclusão digital, atendimento assistido e parcerias com unidades ou projetos comunitários.

---

## Funcionalidades Atuais (MVP)

- **Formulário de pré-triagem:** coleta de nome, telefone/WhatsApp, bairro, unidade de atendimento, serviço desejado, data preferencial, turno, prioridade e observações.
- **Checklist dinâmico de documentos:** exibe os documentos de acordo com o serviço escolhido (Clínico Geral, Hipertensão/Diabetes, Pré-Natal, Vacinação, Curativos, Fisioterapia).
- **Geração de protocolo:** cria um código no formato `SF-2026-XXXX` com resumo da solicitação e opção de salvar/imprimir comprovante.
- **Consulta de protocolo:** busca solicitações salvas localmente no `localStorage` do navegador.
- **Layout responsivo e modo de impressão:** adaptação para telas menores e ocultação de elementos de navegação na impressão do comprovante.

---

## Tecnologias Utilizadas

- **HTML5** (`index.html`) — estrutura semântica e acessível.
- **CSS3** (`style.css`) — variáveis CSS, layout responsivo com Grid/Flexbox e regras de impressão (`@media print`).
- **JavaScript (ES6+)** (`script.js`) — manipulação do DOM, validação/envio de formulário, geração de protocolo e persistência local via `localStorage`.
- **Google Fonts (`Inter`)** — tipografia limpa para leitura em dispositivos móveis.

---

## Estrutura de Arquivos

```text
saudefacil/
├── index.html   # Estrutura da página, formulário, comprovante e consulta
├── style.css    # Estilos, responsividade e impressão
├── script.js    # Regras de documentos, geração e consulta de protocolos
└── README.md    # Documentação do projeto
