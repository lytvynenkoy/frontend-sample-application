import { NavLink } from 'react-router-dom'

export default function MyNavbar() {
	return (
		<div className='navbar'>
			<div className='navbar__links'>
				<NavLink
					to='/about'
					className={({ isActive }) =>
						isActive ? 'navbar__link navbar__link_active' : 'navbar__link'
					}
				>
					About
				</NavLink>

				<NavLink
					to='/posts'
					className={({ isActive }) =>
						isActive ? 'navbar__link navbar__link_active' : 'navbar__link'
					}
				>
					Posts
				</NavLink>
			</div>
		</div>
	)
}
