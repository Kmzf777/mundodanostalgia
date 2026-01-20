import { cookies } from 'next/headers'
import { LoginForm } from './login-form'
import { Dashboard } from './dashboard'
import { getConfig } from './actions'

export default async function AdminPage() {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin_session')

  if (!session) {
    return <LoginForm />
  }

  const config = await getConfig()

  // If no config found (maybe DB error or wrong ID), we should probably handle it.
  // But for now let's assume it exists or provide defaults.
  const initialPricing = config?.pricing || ''
  const initialUrl = config?.url || ''

  return <Dashboard initialPricing={initialPricing} initialUrl={initialUrl} />
}
