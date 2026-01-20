'use client'

import { useState } from 'react'
import { updateConfig, logout } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'

interface DashboardProps {
  initialPricing: string
  initialUrl: string
}

export function Dashboard({ initialPricing, initialUrl }: DashboardProps) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null)

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setMessage(null)
    
    const result = await updateConfig(formData)
    
    if (result.error) {
      setMessage({ text: result.error, type: 'error' })
    } else if (result.success) {
      setMessage({ text: result.success, type: 'success' })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-zinc-950 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Painel Administrativo</h1>
            <p className="text-gray-600 dark:text-gray-400">Gerenciar configurações da Home Page</p>
          </div>
          <form action={logout}>
             <Button variant="outline" type="submit">Sair</Button>
          </form>
        </header>
        
        <Card>
          <CardHeader>
            <CardTitle>Configurações de Venda</CardTitle>
            <CardDescription>
              Edite o preço exibido e o link de redirecionamento do botão de compra.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="pricing">Preço (ex: R$ 27,00)</Label>
                <Input 
                  id="pricing" 
                  name="pricing" 
                  defaultValue={initialPricing} 
                  required 
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="url">URL do Botão de Compra</Label>
                <Input 
                  id="url" 
                  name="url" 
                  defaultValue={initialUrl} 
                  required 
                  placeholder="https://..."
                />
              </div>

              {message && (
                <div className={`p-3 rounded text-sm ${
                  message.type === 'success' 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {message.text}
                </div>
              )}

              <Button type="submit" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
