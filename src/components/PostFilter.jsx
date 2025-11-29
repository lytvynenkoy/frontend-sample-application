import MyInput from './UI/Input/MyInput'
import MySelect from './UI/Select/MySelect'


export default function PostFilter({ filter, setFilter }) {
	return (
		<div style={{ marginBottom: 15 }}>
			<MyInput
				placeholder='Search'
				value={filter.query}
				onChange={e => setFilter({...filter, query: e.target.value})}
			/>

			<MySelect
				value={filter.sort}
				onChange={selectedSort => setFilter({...filter, sort: selectedSort})}
				defaultValue='Filter'
				options={[
					{ value: 'title', name: 'Name' },
					{ value: 'body', name: 'Description' },
				]}
			/>
		</div>
	)
}
