import { Routes, Route } from 'react-router-dom'
import Posts from '../pages/Posts'
import About from '../pages/About'
import NotFound from '../pages/NotFound'
import PostIdPage from '../pages/PostIdPage'

export function AppRouter() {
	return (
		<Routes>
			<Route path='/' element={<Posts />} />
			<Route path='/posts' element={<Posts />} />
			<Route path='/about' element={<About />} />
			<Route path='*' element={<NotFound />} />
			<Route path='/posts/:id' element={<PostIdPage />} />
		</Routes>
	)
}
