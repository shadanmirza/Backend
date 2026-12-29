import { createBrowserRouter } from 'react-router'
import BattleArenaPage from '../features/main/page/BattleArenaPage.jsx'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <BattleArenaPage />,
  },
])
