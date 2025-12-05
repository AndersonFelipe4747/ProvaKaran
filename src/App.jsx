import { useState } from 'react'
import './App.css'
import PokemonCard from './components/PokemonCard.jsx'

function App() {
  // Estados principais da aplicação
  const [pokemon, setPokemon] = useState(null)
  const [termo, setTermo] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  // Função responsável por consultar a API (nome alterado e lógica reorganizada)
  const procurarPokemon = async (nomeDigitado) => {
    const nome = nomeDigitado.trim().toLowerCase()

    // Validação simples
    if (nome === '') {
      setErro('O campo de busca não pode estar vazio!')
      return
    }

    setCarregando(true)
    setErro(null)

    try {
      // Primeira tentativa: busca direta
      let resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)

      // Se não achou exatamente, tenta buscar por fragmento
      if (!resposta.ok) {
        const lista = await fetch('https://pokeapi.co/api/v2/pokemon?limit=1000')

        if (!lista.ok) {
          throw new Error('Falha ao carregar lista de Pokémons.')
        }

        const dadosLista = await lista.json()

        // Busca por nome parcial
        const semelhante = dadosLista.results.find(p =>
          p.name.toLowerCase().includes(nome)
        )

        if (!semelhante) {
          throw new Error('Nenhum Pokémon correspondente foi localizado.')
        }

        resposta = await fetch(semelhante.url)
      }

      const dadosPokemon = await resposta.json()
      setPokemon(dadosPokemon)

    } catch (err) {
      setErro(err.message || 'Ocorreu um erro inesperado.')
      setPokemon(null)
    } finally {
      setCarregando(false)
    }
  }

  // Controle do submit
  const enviarBusca = (e) => {
    e.preventDefault()
    procurarPokemon(termo)
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="titulo-principal">Procure seu Pokémon</h1>
        <p className="subtitulo">Pesquise utilizando nomes completos ou apenas parte deles.</p>
      </header>

      <section className="search-section">
        <form onSubmit={enviarBusca} className="search-form">
          <input
            type="text"
            className="search-input"
            placeholder="Ex: char, charizard, pika..."
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
          />

          {/* Botão com estado dinâmico */}
          <button type="submit" className="search-button" disabled={carregando}>
            {carregando ? 'Buscando...' : 'Pesquisar'}
          </button>
        </form>
      </section>

      {/* Exibição de erros (corrigido nome da classe) */}
      {erro && (
        <div className="error-message">
          <p>⚠️ {erro}</p>
        </div>
      )}

      {/* Loader simples */}
      {carregando && (
        <div className="loading">
          <p>Carregando dados...</p>
        </div>
      )}

      {/* Mostra o Pokémon encontrado */}
      {pokemon && !carregando && (
        <PokemonCard pokemon={pokemon} />
      )}

      {/* Mensagem inicial */}
      {!pokemon && !carregando && !erro && (
        <div className="welcome-message">
          <p>👋 Inicie digitando o nome de um Pokémon para visualizar suas informações.</p>
        </div>
      )}
    </div>
  )
}

export default App
