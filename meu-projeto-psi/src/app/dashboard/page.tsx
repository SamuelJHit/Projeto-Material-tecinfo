import Contador from './Contador'

export default function DashboardPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Bem-vindo ao painel do sistema.</p>
      <Contador />
    </main>
  )
}