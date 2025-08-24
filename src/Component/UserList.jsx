import React, { useEffect, useState } from 'react'

const UserList = () => {

    const [user, setUser] = useState([]);
    const[search, setSearch] = useState("");
    const[page, setPage] = useState(1);
    
    const perpage = 3;

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")

        .then((res) => res.json())
        .then((data) => setUser(data))
        .then((err) => console.log("error fetching data ...", err))
    }, []);

    const filteredUsers = user.filter(abhi =>
    abhi.name.toLowerCase().includes(search.toLowerCase())
  );

  const start = (page-1)*perpage;
  const end = page*perpage;
    const paginatedUsers = filteredUsers.slice(start, end);
    const totalPages = Math.ceil(filteredUsers.length / perpage);


  return (
    <div className='bg-gray-600 min-h-screen pt-10 '>
      <h2 className='text-4xl text-center mb-4 text-red-400'> All Users Record</h2>

      <input
      type= "text"
      placeholder="Search here"
      value={search}
      onChange={(e) => {
        setPage(1);
        setSearch(e.target.value)}}
      className="border p-2  mb-4 rounded  w-1/3 mx-auto block"
      />
      <ul>
        {paginatedUsers.map(abhi => (
         <li key={abhi.id} className='text-center pt-2'> <strong>{abhi.name}</strong> - {abhi.address.zipcode}
         </li>
        ))}
      </ul>
         <div className="flex justify-center gap-4 mt-6">
            <button disabled={page===1}  onClick={() =>setPage(page - 1)}  className="px-8 py-2 rounded-lg bg-gray-300 hover:bg-blue-900 disabled:opacity-50">Previous </button>
       <button disabled={page === totalPages} onClick={() =>setPage(page + 1)}  className= "px-6 py-2  rounded-lg bg-gray-300 hover:bg-blue-900 disabled:opacity-50" >next</button>
       </div>
      
    </div>
  )
}

export default UserList
