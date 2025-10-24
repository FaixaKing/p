import React, { useState } from "react";
import "./App.css";
import logo from "./assets/logo.png";
import picanhaImg from "./assets/picanha.png";
import alcatraImg from "./assets/alcatra.png";
import frangoImg from "./assets/frango.png";

function App() {
  const [produtos, setProdutos] = useState([
    {
      id: 1,
      nome: "Picanha",
      descricao: "Corte nobre e suculento, ideal para churrascos e grelhados.",
      preco: 69.99,
      imagem: picanhaImg,
      quantidade: 1,
    },
    {
      id: 2,
      nome: "Alcatra",
      descricao: "Carne macia e versátil, perfeita para bifes e assados.",
      preco: 49.99,
      imagem: alcatraImg,
      quantidade: 1,
    },
    {
      id: 3,
      nome: "Frango Assado",
      descricao: "Frango dourado e temperado, pronto para servir e saborear.",
      preco: 39.9,
      imagem: frangoImg,
      quantidade: 1,
    },
  ]);

  const [carrinho, setCarrinho] = useState([]);
  const [mensagem, setMensagem] = useState("");
  const [tela, setTela] = useState("inicio");
  const [usuario, setUsuario] = useState(null);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [loginData, setLoginData] = useState({ nome: "", senha: "" });

  const usuariosValidos = ["marcia", "kellisson", "teste"];

  const [dados, setDados] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    endereco: "",
    entrega: false,
  });

  const [novoProduto, setNovoProduto] = useState({
    nome: "",
    descricao: "",
    preco: "",
    imagem: "",
  });
  const [editando, setEditando] = useState(null);

  // LOGIN
  const handleLogin = () => {
    const nomeValido = usuariosValidos.includes(loginData.nome.toLowerCase());
    const senhaValida = loginData.senha === "123";

    if (nomeValido && senhaValida) {
      setUsuario(loginData.nome);
      setMostrarLogin(false);
      setLoginData({ nome: "", senha: "" });
      alert("Login realizado com sucesso!");
    } else {
      alert("Usuário ou senha incorretos!");
    }
  };

  const handleLogout = () => {
    setUsuario(null);
    setTela("inicio");
  };

  // QUANTIDADE
  const aumentarQuantidade = (id) => {
    setProdutos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantidade: p.quantidade + 1 } : p
      )
    );
  };

  const diminuirQuantidade = (id) => {
    setProdutos((prev) =>
      prev.map((p) =>
        p.id === id && p.quantidade > 1
          ? { ...p, quantidade: p.quantidade - 1 }
          : p
      )
    );
  };

  // CARRINHO
  const adicionarAoCarrinho = (produto) => {
    const existente = carrinho.find((item) => item.id === produto.id);
    let novoCarrinho;

    if (existente) {
      novoCarrinho = carrinho.map((item) =>
        item.id === produto.id
          ? { ...item, quantidade: item.quantidade + produto.quantidade }
          : item
      );
    } else {
      novoCarrinho = [...carrinho, { ...produto }];
    }

    setCarrinho(novoCarrinho);
    setMensagem(
      `${produto.quantidade} ${produto.nome}(s) adicionada(s) ao carrinho`
    );

    setProdutos((prev) =>
      prev.map((p) =>
        p.id === produto.id ? { ...p, quantidade: 1 } : p
      )
    );

    setTimeout(() => setMensagem(""), 3000);
  };

  const alterarQuantidadeCarrinho = (id, delta) => {
    setCarrinho((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: Math.max(1, item.quantidade + delta) }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const removerDoCarrinho = (id) => {
    setCarrinho(carrinho.filter((item) => item.id !== id));
  };

  const total = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  // REGISTRAR PRODUTO
  const handleRegistrarProduto = (e) => {
    e.preventDefault();
    if (!novoProduto.nome || !novoProduto.preco || !novoProduto.imagem) {
      alert("Preencha todos os campos!");
      return;
    }

    if (editando) {
      setProdutos((prev) =>
        prev.map((p) =>
          p.id === editando ? { ...p, ...novoProduto, preco: parseFloat(novoProduto.preco) } : p
        )
      );
      setEditando(null);
    } else {
      const novo = {
        id: produtos.length + 1,
        nome: novoProduto.nome,
        descricao: novoProduto.descricao,
        preco: parseFloat(novoProduto.preco),
        imagem: novoProduto.imagem,
        quantidade: 1,
      };
      setProdutos([...produtos, novo]);
    }

    setNovoProduto({ nome: "", descricao: "", preco: "", imagem: "" });
    alert("Produto salvo com sucesso!");
  };

  // UPLOAD LOCAL DE IMAGEM
  const handleImagemUpload = (e) => {
    const arquivo = e.target.files[0];
    if (arquivo) {
      const url = URL.createObjectURL(arquivo);
      setNovoProduto({ ...novoProduto, imagem: url });
    }
  };

  const handleEditarProduto = (id) => {
    const produto = produtos.find((p) => p.id === id);
    setNovoProduto({
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      imagem: produto.imagem,
    });
    setEditando(id);
  };

  const handleExcluirProduto = (id) => {
    if (window.confirm("Deseja realmente excluir este produto?")) {
      setProdutos(produtos.filter((p) => p.id !== id));
    }
  };

  // === TELAS ===

  const renderInicio = () => (
    <div className="container">
      <div className="produtos-grid">
        {produtos.map((produto) => {
          const noCarrinho = carrinho.find((item) => item.id === produto.id);
          return (
            <div className="produto" key={produto.id}>
              <img src={produto.imagem} alt={produto.nome} />
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>
              <p className="preco">R$ {produto.preco.toFixed(2)}</p>

              <div className="quantidade-controle">
                <button onClick={() => diminuirQuantidade(produto.id)}>-</button>
                <span>{produto.quantidade}</span>
                <button onClick={() => aumentarQuantidade(produto.id)}>+</button>
              </div>

              <button
                className="btn-adicionar"
                onClick={() => adicionarAoCarrinho(produto)}
              >
                Adicionar ao Carrinho
              </button>

              {noCarrinho && (
                <p className="no-carrinho">
                  🛒 {noCarrinho.quantidade} no carrinho
                </p>
              )}
            </div>
          );
        })}
      </div>

      {mensagem && <div className="mensagem-carrinho">{mensagem}</div>}

      {carrinho.length > 0 && (
        <button className="btn-carrinho" onClick={() => setTela("carrinho")}>
          Ver Carrinho ({carrinho.length})
        </button>
      )}
    </div>
  );

  const renderCarrinho = () => (
    <div className="carrinho">
      <h2>🛒 Seu Carrinho</h2>
      {carrinho.length === 0 ? (
        <p>O carrinho está vazio.</p>
      ) : (
        <>
          {carrinho.map((item) => (
            <div className="carrinho-item" key={item.id}>
              <img src={item.imagem} alt={item.nome} />
              <div className="carrinho-info">
                <h4>{item.nome}</h4>
                <p>R$ {item.preco.toFixed(2)}</p>
                <div className="quantidade-controle">
                  <button onClick={() => alterarQuantidadeCarrinho(item.id, -1)}>-</button>
                  <span>{item.quantidade}</span>
                  <button onClick={() => alterarQuantidadeCarrinho(item.id, +1)}>+</button>
                </div>
              </div>
              <button className="remover" onClick={() => removerDoCarrinho(item.id)}>✖</button>
            </div>
          ))}

          <div className="carrinho-total">
            Total: <strong>R$ {total.toFixed(2)}</strong>
          </div>

          <div className="botoes-carrinho">
            <button className="btn-voltar" onClick={() => setTela("inicio")}>
              Voltar
            </button>
            <button className="btn-finalizar" onClick={() => setTela("finalizar")}>
              Finalizar Pedido
            </button>
          </div>
        </>
      )}
    </div>
  );

  const renderFinalizar = () => (
    <div className="finalizar">
      <h2>Finalizar Pedido</h2>

      <label>Nome Completo:</label>
      <input
        type="text"
        value={dados.nome}
        onChange={(e) => setDados({ ...dados, nome: e.target.value })}
      />

      <label>CPF:</label>
      <input
        type="text"
        value={dados.cpf}
        onChange={(e) => setDados({ ...dados, cpf: e.target.value })}
      />

      <label>Telefone:</label>
      <input
        type="text"
        value={dados.telefone}
        onChange={(e) => setDados({ ...dados, telefone: e.target.value })}
      />

      <label>
        <input
          type="checkbox"
          checked={dados.entrega}
          onChange={(e) =>
            setDados({ ...dados, entrega: e.target.checked })
          }
        />
        Deseja entrega (R$ 10,00)
      </label>

      {dados.entrega && (
        <>
          <label>Endereço:</label>
          <input
            type="text"
            value={dados.endereco}
            onChange={(e) =>
              setDados({ ...dados, endereco: e.target.value })
            }
          />
        </>
      )}

      <h3>
        Total: R$ {(total + (dados.entrega ? 10 : 0)).toFixed(2)}
      </h3>

      <button
        className="btn-finalizar"
        onClick={() => alert("Pedido finalizado com sucesso!")}
      >
        Confirmar Pedido
      </button>

      <button className="btn-voltar" onClick={() => setTela("inicio")}>
        Voltar ao Início
      </button>
    </div>
  );

  const renderRegistrar = () => (
    <div className="finalizar">
      <h2>{editando ? "Editar Produto" : "Registrar Novo Produto"}</h2>
      <form onSubmit={handleRegistrarProduto}>
        <label>Nome:</label>
        <input
          type="text"
          value={novoProduto.nome}
          onChange={(e) =>
            setNovoProduto({ ...novoProduto, nome: e.target.value })
          }
        />

        <label>Descrição:</label>
        <input
          type="text"
          value={novoProduto.descricao}
          onChange={(e) =>
            setNovoProduto({ ...novoProduto, descricao: e.target.value })
          }
        />

        <label>Preço:</label>
        <input
          type="number"
          step="0.01"
          value={novoProduto.preco}
          onChange={(e) =>
            setNovoProduto({ ...novoProduto, preco: e.target.value })
          }
        />

        <label>Imagem:</label>
        <input type="file" accept="image/*" onChange={handleImagemUpload} />

        {novoProduto.imagem && (
          <img
            src={novoProduto.imagem}
            alt="Pré-visualização"
            className="preview-imagem"
          />
        )}

        <button type="submit" className="btn-finalizar">
          {editando ? "Salvar Alterações" : "Adicionar Produto"}
        </button>
      </form>

      <h3>Produtos Cadastrados:</h3>
      {produtos.map((p) => (
        <div key={p.id} className="carrinho-item">
          <img src={p.imagem} alt={p.nome} />
          <div className="carrinho-info">
            <h4>{p.nome}</h4>
            <p>R$ {p.preco.toFixed(2)}</p>
          </div>
          <div>
            <button onClick={() => handleEditarProduto(p.id)}>✏️</button>
            <button onClick={() => handleExcluirProduto(p.id)}>🗑️</button>
          </div>
        </div>
      ))}

      <button className="btn-voltar" onClick={() => setTela("inicio")}>
        Voltar
      </button>
    </div>
  );

  return (
    <div className="app">
      <header>
        <nav>
          <button onClick={() => setTela("inicio")}>Início</button>
          <button onClick={() => setTela("carrinho")}>Carrinho</button>
          {usuario && (
            <button onClick={() => setTela("registrar")}>
              Registrar Produto
            </button>
          )}
        </nav>
        <img src={logo} alt="Logo" className="logo-direita" />
      </header>

      <main>
        {tela === "inicio" && renderInicio()}
        {tela === "carrinho" && renderCarrinho()}
        {tela === "finalizar" && renderFinalizar()}
        {tela === "registrar" && renderRegistrar()}
      </main>

      <footer>
        {!usuario ? (
          <p className="login-text" onClick={() => setMostrarLogin(true)}>
            Login
          </p>
        ) : (
          <p className="login-text" onClick={handleLogout}>
            Sair ({usuario})
          </p>
        )}
      </footer>

      {mostrarLogin && (
        <div className="login-overlay">
          <div className="login-container">
            <h3>Fazer Login</h3>
            <input
              type="text"
              placeholder="Nome de usuário"
              value={loginData.nome}
              onChange={(e) =>
                setLoginData({ ...loginData, nome: e.target.value })
              }
            />
            <input
              type="password"
              placeholder="Senha"
              value={loginData.senha}
              onChange={(e) =>
                setLoginData({ ...loginData, senha: e.target.value })
              }
            />
            <div className="login-botoes">
              <button onClick={handleLogin}>Entrar</button>
              <button onClick={() => setMostrarLogin(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
