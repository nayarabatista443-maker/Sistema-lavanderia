import LinhaCliente from './LinhaCliente'

function TabelaClientes({ clientes, carregando }) {
  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>E-mail</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="3">Carregando clientes...</td>
            </tr>
          ) : clientes.length === 0 ? (
            <tr>
              <td colSpan="3">Nenhum cliente cadastrado.</td>
            </tr>
          ) : (
            clientes.map((cliente) => (
              <LinhaCliente
                key={cliente.id}
                nome={cliente.nome}
                telefone={cliente.telefone}
                email={cliente.email}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaClientes