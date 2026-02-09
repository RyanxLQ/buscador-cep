function mostrarMensagem(texto) {
  document.getElementById("mensagem").innerText = texto;
}

function limparCampos() {
  document.getElementById("rua").innerText = "";
  document.getElementById("bairro").innerText = "";
  document.getElementById("localidade").innerText = "";
  document.getElementById("estado").innerText = "";
  document.getElementById("mensagem").innerText = "";
}

async function searchCep() {
  const cep = document.getElementById("cep").value.trim();
  document.getElementById("mensagem").innerText = "";

  if (cep === "") {
    mostrarMensagem("Digite um CEP");
    return;
  }

  if (!/^\d{5}-?\d{3}$/.test(cep)) {
    mostrarMensagem("Formato de CEP inválido");
    return;
  }

  try {
    const response = await fetch(
      `https://viacep.com.br/ws/${cep}/json/`
    );
    const dados = await response.json();

    if (dados.erro) {
      mostrarMensagem("CEP não encontrado");
      limparCampos();
      return;
    }

    document.getElementById("rua").innerText = dados.logradouro || "—";
    document.getElementById("bairro").innerText = dados.bairro || "—";
    document.getElementById("localidade").innerText = dados.localidade;
    document.getElementById("estado").innerText = dados.uf;
  } catch {
    mostrarMensagem("Erro ao buscar o CEP");
  }
}

