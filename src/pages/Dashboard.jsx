import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import TabelaPedidos from '../components/TabelaPedidos'

function Dashboard() {
  const [totalClientes, setTotalClientes] = useState(0)
  const [totalServicos, setTotalServicos] = useState(0)
  const [pedidos, setPedidos] = useState([])

  useEffect(() => {
    async function carregarResumo() {
      const { data: dadosClientes } = await supabase.from('clientes').select('id')
      const { data: dadosServicos } = await supabase.from('servicos_lavagem').select('id')
      const { data: dadosPedidos } = await supabase
        .from('pedidos')
        .select('*')
        .order('id', { ascending: false })

      if (dadosClientes) setTotalClientes(dadosClientes.length)
      if (dadosServicos) setTotalServicos(dadosServicos.length)
      if (dadosPedidos) setPedidos(dadosPedidos)
    }

    carregarResumo()
  }, [])

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Dashboard da Lavanderia</h1>

      <div className="grade-cartoes">
        <CartaoIndicador titulo="Clientes Cadastrados" valor={totalClientes} />
        <CartaoIndicador titulo="Tipos de Lavagem" valor={totalServicos} />
        <CartaoIndicador titulo="Pedidos Ativos" valor={pedidos.length} />
      </div>

      <h2 className="titulo-pagina">Pedidos Recentes</h2>
      <TabelaPedidos pedidos={pedidos} />
    </PaginaLayout>
  )
}

export default Dashboard