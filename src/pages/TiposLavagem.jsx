import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import FormularioServico from '../components/FormularioServico'
import TabelaServicos from '../components/TabelaServicos'

function TiposLavagem() {
  const [servicos, setServicos] = useState([])

  async function buscarServicos() {
    const { data, error } = await supabase
      .from('servicos_lavagem')
      .select('*')
      .order('id', { ascending: false })

    if (!error && data) {
      setServicos(data)
    }
  }

  useEffect(() => {
    buscarServicos()
  }, [])

  return (
    <PaginaLayout>
      <h1 className="titulo-pagina">Tipos de Lavagem e Serviços</h1>

      <div className="secao-grade">
        <FormularioServico aoSalvar={buscarServicos} />
        <TabelaServicos servicos={servicos} />
      </div>
    </PaginaLayout>
  )
}

export default TiposLavagem