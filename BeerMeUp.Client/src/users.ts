import type { User } from './types/types'

// The app has no login, so the users from the seed data (02_data.sql)
// are listed here. Choosing one in the header simulates being logged in.
export const users: User[] = [
  { id: 1, name: 'HumleDumle' },
  { id: 2, name: 'SvartaPetter' },
  { id: 3, name: 'SurGurkan' },
  { id: 4, name: 'IPApappan' },
  { id: 5, name: 'MaltMalin' },
  { id: 6, name: 'BittraBirger' },
  { id: 7, name: 'LagerLisa' },
  { id: 8, name: 'PorterPelle' },
  { id: 9, name: 'CitronClara' },
  { id: 10, name: 'BryggarBosse' },
  { id: 11, name: 'NyfikenNisse' },
  { id: 12, name: 'TörstigaTova' },
  { id: 13, name: 'TåBira' },
]
