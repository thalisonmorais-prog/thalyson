let carrinho = [];

function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let lista = document.getElementById("lista-carrinho");
    let total = 0;

    lista.innerHTML = "";

    carrinho.forEach(item => {
        lista.innerHTML += `<li>${item.nome} — R$ ${item.preco}</li>`;
        total += item.preco;
    });

    document.getElementById("total").innerText = total;
}

function irParaPagamento() {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    window.location.href = "pagamento.html";
}





function fazerLogin() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("senha").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("logado", "sim");
        window.location.href = "index.html";
    } else {
        document.getElementById("msg").innerText = "Usuário ou senha incorretos!";
    }
}

function verificarLogin() {
    if (localStorage.getItem("logado") !== "sim") {
        alert("Você precisa fazer login!");
        window.location.href = "login.html";
    }
}




//---------------------------------------------
// SISTEMA DE CADASTRO
//---------------------------------------------
function cadastrar() {
    let nome = document.getElementById("nome").value;
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (!nome || !usuario || !senha) {
        document.getElementById("msg").innerText = "Preencha todos os campos!";
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Impede cadastro de usuário já existente
    if (usuarios.some(u => u.usuario === usuario)) {
        document.getElementById("msg").innerText = "Usuário já existe!";
        return;
    }

    usuarios.push({
        nome: nome,
        usuario: usuario,
        senha: senha,
        historico: []
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    document.getElementById("msg").innerText = "Cadastro realizado com sucesso!";
}



//---------------------------------------------
// LOGIN ATUALIZADO PARA USUÁRIOS CADASTRADOS
//---------------------------------------------
function fazerLogin() {
    let user = document.getElementById("usuario").value;
    let pass = document.getElementById("senha").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let encontrado = usuarios.find(u => u.usuario === user && u.senha === pass);

    if (encontrado) {
        localStorage.setItem("logado", user);
        window.location.href = "index.html";
    } else {
        document.getElementById("msg").innerText = "Usuário ou senha incorretos!";
    }
}



//---------------------------------------------
// SALVA PEDIDO NO HISTÓRICO APÓS PAGAMENTO
//---------------------------------------------
function finalizarPagamento() {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    let usuarioLogado = localStorage.getItem("logado");
    let usuarios = JSON.parse(localStorage.getItem("usuarios"));

    let usuario = usuarios.find(u => u.usuario === usuarioLogado);

    if (!usuario) return;

    usuario.historico.push({
        data: new Date().toLocaleString(),
        itens: carrinho
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Pagamento realizado com sucesso!");
    localStorage.removeItem("carrinho");

    window.location.href = "historico.html";
}



//---------------------------------------------
// EXIBE O HISTÓRICO DE PEDIDOS
//---------------------------------------------
function carregarHistorico() {
    let usuarioLogado = localStorage.getItem("logado");
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    let usuario = usuarios.find(u => u.usuario === usuarioLogado);

    let caixa = document.getElementById("historico");

    if (!usuario || usuario.historico.length === 0) {
        caixa.innerHTML = "<p>Você ainda não possui pedidos.</p>";
        return;
    }

    usuario.historico.forEach((pedido, index) => {
        caixa.innerHTML += `
            <div style="background:white;padding:15px;margin:10px;
                        border-radius:10px;box-shadow:0 0 10px #ccc">
                <h3>Pedido ${index + 1} — ${pedido.data}</h3>
                <ul>
                    ${pedido.itens.map(item => `<li>${item.nome} — R$ ${item.preco}</li>`).join("")}
                </ul>
            </div>
        `;
    });
}




function atualizarCarrinho() {
    let lista = document.getElementById("lista-carrinho");
    let total = 0;

    lista.innerHTML = "";

    carrinho.forEach((item, index) => {
        lista.innerHTML += `
            <li>
                ${item.nome} — R$ ${item.preco}
                <button style="background:red;padding:5px;margin-left:10px"
                        onclick="removerItem(${index})">❌</button>
            </li>
        `;
        total += item.preco;
    });

    document.getElementById("total").innerText = total;
}
function removerItem(index) {
    carrinho.splice(index, 1);  // Remove 1 item na posição "index"
    atualizarCarrinho();        // Atualiza a tela
}






