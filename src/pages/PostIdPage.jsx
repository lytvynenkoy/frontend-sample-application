import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import PostService from '../API/PostService'
import useFetching from '../hooks/useFetching'
import MyLoader from '../components/UI/Loader/MyLoader'

export default function PostIdPage() {
	const params = useParams()

	const [post, setPost] = useState(null)
	const [comments, setComments] = useState([])

	const [fetchPostById, isPostLoading, postError] = useFetching(async () => {
		const response = await PostService.getById(params.id)
		setPost(response.data)
	})

	const [fetchComments, areCommentsLoading, commentsError] = useFetching(
		async () => {
			const response = await PostService.getCommentsByPostId(params.id)
			setComments(response.data)
		}
	)

	useEffect(() => {
		fetchPostById()
		fetchComments()
	}, [params.id])

	return (
		<div style={{ padding: '20px' }}>
			<h1>Post #{params.id}</h1>

			{postError && <h2>{`Error: ${postError}`}</h2>}

			{isPostLoading ? (
				<MyLoader />
			) : (
				post && (
					<div style={{ marginTop: '16px' }}>
						<h2>{post.title}</h2>
						<p>{post.body}</p>
					</div>
				)
			)}

			<h2 style={{ marginTop: '24px' }}>Comments</h2>

			{commentsError && <h3>{`Error: ${commentsError}`}</h3>}

			{areCommentsLoading ? (
				<MyLoader />
			) : (
				<div style={{ marginTop: '12px' }}>
					{comments.map(comment => (
						<div
							key={comment.id}
							style={{
								marginBottom: '12px',
								padding: '8px 12px',
								border: '1px solid #ddd',
								borderRadius: 4,
							}}
						>
							<strong>{comment.email}</strong>
							<div>{comment.body}</div>
						</div>
					))}
				</div>
			)}
		</div>
	)
}
