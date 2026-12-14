import { useState } from 'react'
import { supabase } from '../supabase'
import Botao from './Botao'

function FormularioPedido({ aoSalvar }) {
  const [clienteNome, setClienteNome] = useState('')
  const [servico, setServico] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [status, setStatus] = useState('Em lavagem')

  async function salvarPedido(e) {
    e.preventDefault()

    if (!clienteNome || !servico || !quantidade) {
      alert('Preencha todos os campos do pedido!')
      return
    }

    const { error } = await supabase
      .from('pedidos')
      .insert([
        {
          cliente_nome: clienteNome,
          servico,
          quantidade: parseInt(quantidade, 10),
          status
        }
      ])

    if (error) {
      alert('Erro ao cadastrar pedido: ' + error.message)
      return
    }

    setClienteNome('')
    setServico('')
    setQuantidade('')
    setStatus('Em lavagem')
    aoSalvar()
  }

  return (
    <form className="card-formulario" onSubmit={salvarPedido}>
      <h2>Novo Pedido</h2>

      <label>Cliente</label>
      <input
        type="text"
        placeholder="Nome do cliente"
        value={clienteNome}
        onChange={(e) => setClienteNome(e.target.value)}
      />

      <label>Serviço</label>
      <input
        type="text"
        placeholder="Ex: Lavagem Comercial"
        value={servico}
        onChange={(e) => setServico(e.target.value)}
      />

      <label>Quantidade de Peças</label>
      <input
        type="number"
        placeholder="Ex: 15"
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
      />

      <label>Status</label>
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Em lavagem">Em lavagem</option>
        <option value="Passadoria">Passadoria</option>
        <option value="Pronto para retirada">Pronto para retirada</option>
        <option value="Entregue">Entregue</option>
      </select>

      <Botao texto="Registrar pedido" tipo="submit" />
    </form>
  )
}

export default FormularioPedido