import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import Botao from './Botao'

function MenuLateral() {
  const navegar = useNavigate()

  function irParaDashboard(e) {
    e.preventDefault()
    navegar('/dashboard')
  }

  function irParaTiposLavagem(e) {
    e.preventDefault()
    navegar('/tipos-lavagem')
  }

  function irParaClientes(e) {
    e.preventDefault()
    navegar('/clientes')
  }

  function irParaPedidos(e) {
    e.preventDefault()
    navegar('/pedidos')
  }

  async function sair() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert('Erro ao sair do sistema!')
      return
    }

    navegar('/login')
  }

  return (
    <aside className="menu-lateral">
      <div>
        <h2>Menu</h2>
        <ul>
          <li>
            <a href="#" onClick={irParaDashboard}>Dashboard</a>
          </li>
          <li>
            <a href="#" onClick={irParaTiposLavagem}>Tipos de Lavagem</a>
          </li>
          <li>
            <a href="#" onClick={irParaClientes}>Clientes</a>
          </li>
          <li>
            <a href="#" onClick={irParaPedidos}>Pedidos</a>
          </li>
        </ul>
      </div>

      <Botao texto="Sair" onClick={sair} classe="btn-sair" />
    </aside>
  )
}

export default MenuLateral