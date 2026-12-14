function LinhaServico({ tipoLavagem, prazo, preco }) {
  return (
    <tr>
      <td>{tipoLavagem}</td>
      <td>{prazo}</td>
      <td>R$ {Number(preco).toFixed(2)}</td>
    </tr>
  )
}

export default LinhaServico