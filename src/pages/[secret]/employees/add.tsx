import EmployeeForm from '@/components/Employee/EmployeeForm'

export default function AddEmployeePage() {
  return <EmployeeForm />
}

AddEmployeePage.requiresAuthRole = 'manager'
