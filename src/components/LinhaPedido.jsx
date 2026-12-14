function LinhaPedido({ clienteNome, servico, quantidade, status }) {
  return (
    <tr>
      <td>{clienteNome}</td>
      <td>{servico}</td>
      <td>{quantidade}</td>
      <td>{status}</td>
    </tr>
  )
}

export default LinhaPedido