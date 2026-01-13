import { useState } from "react";
import { useEffect } from "react";
import React from "react";

function FetchUsers() {
  const [data, setData] = useState(null);
  const [count, setCount] = useState(0);
  const [id , setId] = useState(1)

  function increment() {
    setCount(count + 1);
  }


  function changeId(){
    if(id<10){
      setId(id+1)
    }
  }
  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );
      const result = await response.json();
      setData(result);
    }

    fetchData();
  }, [id]);
  return (
    <div>
      <h1>User Data</h1>
      {/* <ul>
        {data &&
          data.map((user) => {
            return <li>{user.name}</li>;
          })}
      </ul> */}

      <h1>{data && data.name}</h1>
      <button on onClick={increment}>
        increment
      </button>
      <p>{count}</p>

      <button onClick={changeId}>Change User</button>
      <p>{id}</p>
    </div>
  );
}

export default FetchUsers;
