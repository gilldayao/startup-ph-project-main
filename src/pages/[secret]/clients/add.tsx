import ClientForm from '@/components/Client/ClientForm'

export default function AddClientPage() {
  return <ClientForm />
}

AddClientPage.requiresAuthRole = 'staff'
