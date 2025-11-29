import React, { useRef } from 'react'
import PostItem from './PostItem'
import { TransitionGroup, CSSTransition } from 'react-transition-group'

export default function PostList({ posts, title, remove }) {
	const nodeRefs = useRef({})

	if (!posts.length) {
		return <h1 style={{ textAlign: 'center' }}>Empty</h1>
	}

	return (
		<div>
			<h1 style={{ textAlign: 'center' }}>{title}</h1>
			<TransitionGroup>
				{posts.map((post, index) => {
					if (!nodeRefs.current[post.id]) {
						nodeRefs.current[post.id] = React.createRef()
					}

					const nodeRef = nodeRefs.current[post.id]

					return (
						<CSSTransition
							key={post.id}
							timeout={500}
							classNames='post'
							nodeRef={nodeRef}
						>
							<div ref={nodeRef}>
								<PostItem number={index + 1} post={post} remove={remove} />
							</div>
						</CSSTransition>
					)
				})}
			</TransitionGroup>
		</div>
	)
}
