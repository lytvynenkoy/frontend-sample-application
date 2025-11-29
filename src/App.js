import './styles/App.css'
import { BrowserRouter } from 'react-router-dom'
import MyNavBar from './components/NavBar/MyNavBar'
import { AppRouter } from './components/AppRouter'

export default function App() {
	return (
		<BrowserRouter>
			<MyNavBar />
			<AppRouter />
		</BrowserRouter>
	)
}
