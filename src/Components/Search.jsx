import {} from 'react'
import { CiSearch } from 'react-icons/ci'

const Search = ({setSearchTerm}) => {
function Search(event) {
  setSearchTerm(event.target.value);
}

  return (
    <div className="search border border-gray-300 rounded-md p-1 px-4 flex items-center gap-2">
      <CiSearch size={20} className="text-gray-500"/>
      <input 
      type="text" 
      onInput={Search}
      placeholder="Search..."
      className="bg-gray-200 text-gray-600 placeholder:text-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md p-1 px-4"/>
    </div>
  )
}

export default Search
