import LinhaServico from './LinhaServico'

function TabelaServicos({ servicos }) {
  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Tipo de Lavagem</th>
            <th>Prazo</th>
            <th>Preço</th>
          </tr>
        </thead>
        <tbody>
          {servicos.length === 0 ? (
            <tr>
              <td colSpan="3">Nenhum serviço cadastrado.</td>
            </tr>
          ) : (
            servicos.map((servico) => (
              <LinhaServico
                key={servico.id}
                tipoLavagem={servico.tipo_lavagem}
                prazo={servico.prazo}
                preco={servico.preco}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaServicos