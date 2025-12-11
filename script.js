let tabela = document.getElementById("tabelaCadastros");
let btnSalvar = document.getElementById("btnSalvar");
let btnLimpar = document.getElementById("btnLimpar");
let btnGerarPDF = document.getElementById("btnGerarPDF");

let editIndex = null;

// Carregar dados salvos
let cadastros = JSON.parse(localStorage.getItem("cadastros")) || [];
renderTabela();
atualizarDashboard();

// SALVAR
btnSalvar.addEventListener("click", () => {
    const nomeV = nome.value;
    const cnpjV = cnpj.value;
    const respV = responsavel.value;
    const telV = telefone.value;
    const mailV = email.value;
    const termoV = document.getElementById("termo").value;

    const arquivoInput = document.getElementById("arquivo");

    let arquivoNome = "Nenhum arquivo";
    let arquivoURL = null;

    if (arquivoInput.files.length > 0) {
        const arquivo = arquivoInput.files[0];
        arquivoNome = arquivo.name;
        arquivoURL = URL.createObjectURL(arquivo);
    }

    if (!nomeV || !cnpjV) {
        alert("Nome e CNPJ são obrigatórios.");
        return;
    }

    const registro = { 
        nome: nomeV, 
        cnpj: cnpjV, 
        resp: respV, 
        tel: telV, 
        mail: mailV, 
        termo: termoV, 
        arquivoNome,
        arquivoURL 
    };

    if (editIndex === null) {
        cadastros.push(registro);
    } else {
        cadastros[editIndex] = registro;
        editIndex = null;
    }

    salvarLocal();
    renderTabela();
    atualizarDashboard();

    alert("Cadastro salvo!");
});

// LIMPAR
btnLimpar.addEventListener("click", () => {
    document.querySelectorAll("input").forEach(i => i.value = "");
    editIndex = null;
});

// TABELA
function renderTabela() {
    tabela.innerHTML = "";

    cadastros.forEach((c, i) => {
        tabela.innerHTML += `
            <tr>
                <td>${c.nome}</td>
                <td>${c.cnpj}</td>
                <td>${c.resp}</td>
                <td>${c.tel}</td>
                <td>${c.mail}</td>
                <td>${c.termo}</td>
                <td>
                    ${c.arquivoURL ? `<a href="${c.arquivoURL}" target="_blank">Abrir Documento</a>` : "Nenhum arquivo"}
                </td>
                <td>
                    <button class="action-btn edit" onclick="editar(${i})">Editar</button>
                    <button class="action-btn delete" onclick="apagar(${i})">Excluir</button>
                </td>
            </tr>
        `;
    });
}

// EDITAR
function editar(i) {
    let c = cadastros[i];
    nome.value = c.nome;
    cnpj.value = c.cnpj;
    responsavel.value = c.resp;
    telefone.value = c.tel;
    email.value = c.mail;
    termo.value = c.termo;

    editIndex = i;
}

// APAGAR
function apagar(i) {
    if (confirm("Deseja excluir este registro?")) {
        cadastros.splice(i, 1);
        salvarLocal();
        renderTabela();
        atualizarDashboard();
    }
}

// SALVAR LOCAL
function salvarLocal() {
    localStorage.setItem("cadastros", JSON.stringify(cadastros));
}

// DASHBOARD
function atualizarDashboard() {
    document.getElementById("totalCadastros").textContent = cadastros.length;

    let com = cadastros.filter(c => c.termo.trim() !== "").length;
    document.getElementById("comTermo").textContent = com;

    let sem = cadastros.length - com;
    document.getElementById("semTermo").textContent = sem;
}

// PDF
btnGerarPDF.addEventListener("click", () => {
    let conteudo = "Relatório de Cadastros:\n\n";

    cadastros.forEach(c => {
        conteudo += `
Empresa: ${c.nome}
CNPJ: ${c.cnpj}
Responsável: ${c.resp}
Telefone: ${c.tel}
Email: ${c.mail}
Termo: ${c.termo}
Arquivo: ${c.arquivoNome}
---------------------------\n`;
    });

    let blob = new Blob([conteudo], { type: "text/plain" });
    let url = URL.createObjectURL(blob);

    let link = document.createElement("a");
    link.href = url;
    link.download = "Relatorio_Cadastros.txt";
    link.click();
});
