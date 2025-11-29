import { useEffect, useState } from 'react'
import '../styles/App.css'

import PostList from '../components/PostList'
import PostForm from '../components/PostForm'
import PostFilter from '../components/PostFilter'

import MyButton from '../components/UI/Button/MyButton'
import MyModal from '../components/UI/Modal/MyModal'
import MyLoader from '../components/UI/Loader/MyLoader'
import MyPagination from '../components/UI/Pagination/MyPagination'

import { usePosts } from '../hooks/usePosts'
import PostService from '../API/PostService'
import useFetching from '../hooks/useFetching'
import { getPageCount } from '../utils/pages'

export default function Posts() {
	const [posts, setPosts] = useState([])
	const [filter, setFilter] = useState({ sort: '', query: '' })
	const [modal, setModal] = useState(false)
	const sortedAndSearchedPosts = usePosts(posts, filter.sort, filter.query)

	const [totalPages, setTotalPages] = useState(0)
	const [limit, setLimit] = useState(10)
	const [page, setPage] = useState(1)

	const [fetchPosts, isPostLoading, postError] = useFetching(async () => {
		const response = await PostService.getAll(limit, page)
		setPosts(response.data)

		const totalCount = response.headers['x-total-count']
		setTotalPages(getPageCount(totalCount, limit))
	})

	useEffect(() => {
		fetchPosts()
	}, [page, limit])

	const createPost = newPost => {
		setPosts([...posts, newPost])
		setModal(false)
	}

	const removePost = post => {
		setPosts(posts.filter(p => p.id !== post.id))
	}

	const changePage = pageNumber => {
		setPage(pageNumber)
	}

	return (
		<div className='App'>
			<MyButton style={{ marginTop: 30 }} onClick={() => setModal(true)}>
				Create user
			</MyButton>

			<MyModal visible={modal} setVisible={setModal}>
				<PostForm create={createPost} />
			</MyModal>

			<hr style={{ margin: '15px 0' }} />

			<PostFilter filter={filter} setFilter={setFilter} />

			{postError && <h1>{`Error: ${postError}`}</h1>}

			{isPostLoading ? (
				<div
					style={{
						display: 'flex',
						justifyContent: 'center',
						marginTop: '50px',
					}}
				>
					<MyLoader />
				</div>
			) : (
				<PostList
					remove={removePost}
					posts={sortedAndSearchedPosts}
					title='List of posts'
				/>
			)}

			<MyPagination
				page={page}
				changePage={changePage}
				totalPages={totalPages}
			/>
		</div>
	)
}
