function LinhaCliente({ nome, telefone, email }) {
  return (
    <tr>
      <td>{nome}</td>
      <td>{telefone}</td>
      <td>{email}</td>
    </tr>
  )
}

export default LinhaCliente