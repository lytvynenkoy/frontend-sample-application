// src/API/PostService.js
import axios from 'axios'

export default class PostService {
	static async getAll(limit = 10, page = 1) {
		return axios.get('https://jsonplaceholder.typicode.com/posts', {
			params: {
				_limit: limit,
				_page: page,
			},
		})
	}

	static async getById(id) {
		return axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
	}

	static async getCommentsByPostId(id) {
		return axios.get(
			`https://jsonplaceholder.typicode.com/posts/${id}/comments`
		)
	}
}
