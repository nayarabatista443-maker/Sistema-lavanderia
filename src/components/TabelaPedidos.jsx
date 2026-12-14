import LinhaPedido from './LinhaPedido'

function TabelaPedidos({ pedidos }) {
  return (
    <div className="container-tabela">
      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Serviço</th>
            <th>Peças</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.length === 0 ? (
            <tr>
              <td colSpan="4">Nenhum pedido registrado.</td>
            </tr>
          ) : (
            pedidos.map((pedido) => (
              <LinhaPedido
                key={pedido.id}
                clienteNome={pedido.cliente_nome}
                servico={pedido.servico}
                quantidade={pedido.quantidade}
                status={pedido.status}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default TabelaPedidos