import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import FormularioPedido from '../components/FormularioPedido'
import TabelaPedidos from '../components/TabelaPedidos'

function Pedidos() {
  const [pedidos, setPedidos] = useState([])

  async function buscarPedidos() {
    const { data, error } = await supabase
      .from('pedidos')
      .select('*')
      .order('id', { ascending: false })

    if (!error && data) {
      setPedidos(data)
    }
  }

  useEffect(() => {
    buscarPedidos()
  }, [])

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Gestão de Pedidos</h1>

      <div className="secao-grade">
        <FormularioPedido aoSalvar={buscarPedidos} />
        <TabelaPedidos pedidos={pedidos} />
      </div>
    </PaginaLayout>
  )
}

export default Pedidos