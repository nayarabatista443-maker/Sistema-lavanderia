import { useState } from 'react'
import { supabase } from '../supabase'
import Botao from './Botao'

function FormularioCliente({ aoSalvar }) {
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [email, setEmail] = useState('')

  async function salvarCliente(e) {
    e.preventDefault()

    if (!nome || !telefone || !email) {
      alert('Preencha todos os campos do cliente!')
      return
    }

    const { error } = await supabase
      .from('clientes')
      .insert([{ nome, telefone, email }])

    if (error) {
      alert('Erro ao cadastrar cliente: ' + error.message)
      return
    }

    setNome('')
    setTelefone('')
    setEmail('')
    aoSalvar()
  }

  return (
    <form className="card-formulario" onSubmit={salvarCliente}>
      <h2>Cadastrar Cliente</h2>

      <label>Nome</label>
      <input
        type="text"
        placeholder="Digite o nome ou empresa"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <label>Telefone</label>
      <input
        type="text"
        placeholder="(24) 99999-9999"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />

      <label>E-mail</label>
      <input
        type="email"
        placeholder="cliente@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Botao texto="Salvar cliente" tipo="submit" />
    </form>
  )
}

export default FormularioCliente