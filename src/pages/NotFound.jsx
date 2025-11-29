import { Link } from 'react-router-dom'

export default function NotFound() {
	return (
		<div style={{ padding: '40px', textAlign: 'center' }}>
			<h1>404</h1>
			<p>Сторінку не знайдено</p>

			<p style={{ marginTop: '16px' }}>
				<Link to='/posts'>Перейти до постів</Link>
			</p>
		</div>
	)
}
