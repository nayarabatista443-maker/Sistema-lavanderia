import { useState } from 'react'
import { supabase } from '../supabase'
import Botao from './Botao'

function FormularioServico({ aoSalvar }) {
  const [tipoLavagem, setTipoLavagem] = useState('')
  const [prazo, setPrazo] = useState('')
  const [preco, setPreco] = useState('')

  async function salvarServico(e) {
    e.preventDefault()

    if (!tipoLavagem || !prazo || !preco) {
      alert('Preencha todos os campos do serviço!')
      return
    }

    const { error } = await supabase
      .from('servicos_lavagem')
      .insert([
        {
          tipo_lavagem: tipoLavagem,
          prazo,
          preco: parseFloat(preco)
        }
      ])

    if (error) {
      alert('Erro ao cadastrar tipo de lavagem: ' + error.message)
      return
    }

    setTipoLavagem('')
    setPrazo('')
    setPreco('')
    aoSalvar()
  }

  return (
    <form className="card-formulario" onSubmit={salvarServico}>
      <h2>Novo Tipo de Lavagem</h2>

      <label>Tipo de Lavagem</label>
      <input
        type="text"
        placeholder="Ex: Lavagem a Seco"
        value={tipoLavagem}
        onChange={(e) => setTipoLavagem(e.target.value)}
      />

      <label>Prazo</label>
      <input
        type="text"
        placeholder="Ex: 24 horas"
        value={prazo}
        onChange={(e) => setPrazo(e.target.value)}
      />

      <label>Preço (R$)</label>
      <input
        type="number"
        step="0.01"
        placeholder="Ex: 25.00"
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
      />

      <Botao texto="Salvar serviço" tipo="submit" />
    </form>
  )
}

export default FormularioServico