const C1 = '/favicon.ico'

type Transaction = {
  profile: string
  name: string
  transDesc: string
  price: number
}

const transactions: Transaction[] = [
  {
    profile: C1,
    name: 'Jane Doe',
    transDesc: 'Haircut, Manicure',
    price: 800,
  },
  {
    profile: C1,
    name: 'Mary Smith',
    transDesc: 'Haircut, Haircolor',
    price: 1200,
  },
  {
    profile: C1,
    name: 'Chad West',
    transDesc: 'Haircut',
    price: 300,
  },
  {
    profile: C1,
    name: 'Laura Tucker',
    transDesc: 'Makeup',
    price: 800,
  },
  {
    profile: C1,
    name: 'Laura Tucker',
    transDesc: 'Makeup',
    price: 800,
  },
]

export default transactions
