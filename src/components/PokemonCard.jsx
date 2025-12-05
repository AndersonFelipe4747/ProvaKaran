import "./PokemonCard.css"; 
// OBS.: caso o arquivo esteja em outra pasta (ex: ./components/PokemonCard.css),
// esse caminho precisa ser ajustado — erro comum em projetos React estruturados.

function PokemonCard({ pokemon }) {
	// Caso os dados não tenham carregado ainda, evita renderização problemática.
	if (!pokemon) {
		return null;
	}

	/* 
	   Extração de tipos e habilidades com fallback (para evitar erros caso a API retorne algo inesperado).
	   Vantagem: deixa o componente à prova de falhas em requisições parciais.
	*/
	const tipos = pokemon.types?.map((tipo) => tipo.type.name) || [];
	const habilidades = pokemon.abilities?.map((ab) => ab.ability.name) || [];

	// Peso convertido para kg. Caso a API falhe, retorna "N/A".
	const peso = pokemon.weight ? pokemon.weight / 10 : null;

	// Altura em metros. Mesmo esquema de fallback para evitar NaN.
	const altura = pokemon.height ? pokemon.height / 10 : null;

	// Busca da imagem "oficial". Caso falhe, cai para um sprite mais simples.
	const imagemOficial =
		pokemon.sprites.other?.["official-artwork"]?.front_default ||
		pokemon.sprites.front_default ||
		"/assets/placeholder-pokemon.png"; // fallback definitivo

	return (
		<div className="pokemon-card">
			{/* ===== CABEÇALHO: nome + número ===== */}
			<div className="pokemon-header">
				<h2 className="pokemon-nome">{pokemon.name}</h2>
				<span className="pokemon-id">#{pokemon.id}</span>
			</div>

			{/* ===== IMAGEM PRINCIPAL ===== */}
			<div className="pokemon-imagem-container">
				<img
					src={imagemOficial}
					alt={`Imagem do Pokémon ${pokemon.name}`}
					className="pokemon-imagem"
					onError={(e) => {
						// Caso a imagem falhe, substitui por um placeholder local.
						e.target.onerror = null; // evita loop infinito
						e.target.src = "/assets/placeholder-pokemon.png";
					}}
				/>
			</div>

			{/* ===== INFORMAÇÕES GERAIS ===== */}
			<div className="pokemon-info">

				{/* ----- TIPOS ----- */}
				<div className="info-section">
					<h3>Tipos</h3>
					<div className="tipos-container">
						{tipos.length > 0 ? (
							tipos.map((tipo) => (
								<span key={tipo} className={`tipo-badge tipo-${tipo}`}>
									{tipo}
								</span>
							))
						) : (
							<p>Não informado</p>
						)}
					</div>
				</div>

				{/* ----- ESTATÍSTICAS ----- */}
				<div className="info-section">
					<h3>Estatísticas</h3>
					<div className="stats-container">
						{pokemon.stats?.map((stat) => (
							<div key={stat.stat.name} className="stat-item">
								<span className="stat-name">{stat.stat.name}:</span>
								<span className="stat-value">{stat.base_stat}</span>
							</div>
						))}
					</div>
				</div>

				{/* ----- HABILIDADES ----- */}
				<div className="info-section">
					<h3>Habilidades</h3>
					<div className="habilidades-container">
						{habilidades.length > 0 ? (
							habilidades.map((habilidade) => (
								<span key={habilidade} className="habilidade-badge">
									{habilidade}
								</span>
							))
						) : (
							<p>Nenhuma habilidade encontrada</p>
						)}
					</div>
				</div>

				{/* ----- PESO E ALTURA ----- */}
				<div className="info-section">
					<h3>Peso e Altura</h3>
					<div className="peso-altura">
						<p>Peso: {peso ? `${peso.toFixed(1)} kg` : "N/A"}</p>
						<p>Altura: {altura ? `${altura.toFixed(1)} m` : "N/A"}</p>
					</div>
				</div>

			</div>
		</div>
	);
}

export default PokemonCard;
