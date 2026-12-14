import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import FormularioCliente from '../components/FormularioCliente'
import TabelaClientes from '../components/TabelaClientes'

function Clientes() {
  const [clientes, setClientes] = useState([])
  const [carregando, setCarregando] = useState(true)

  async function buscarClientes() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar clientes: ' + error.message)
    } else {
      setClientes(data || [])
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarClientes()
  }, [])

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Clientes da Lavanderia</h1>

      <div className="secao-grade">
        <FormularioCliente aoSalvar={buscarClientes} />
        <TabelaClientes clientes={clientes} carregando={carregando} />
      </div>
    </PaginaLayout>
  )
}

export default Clientes