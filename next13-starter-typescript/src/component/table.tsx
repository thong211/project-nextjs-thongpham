'use client';

// import { Button } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import BasicExample from './header';
import CreateModal from './create.modal';
import { useState } from 'react';
import UpdateModal from './update.modal';
import Link from 'next/link';
 import { mutate } from "swr";
  import {  toast } from 'react-toastify';
interface IProps{
  blogs: IBlog[]
}
const handelDelete =(id:number)=>{
      if (confirm(`Xac nhan xoa blog nay (id=${id})`)) {
        fetch('http://localhost:8000/blogs', {
    method: 'DELETE',
   headers: {
    'Accept': 'application/json, text/plain, */*',
    'Content-Type': 'application/json'
    },
        
      }).then(res => res.json())
        .then(res =>{
              if(res){
                toast.success("xoa thanh cong");
             
                // Revalidate the data in the parent component
                mutate("http://localhost:8000/blogs");
              }
        } );
       
      
      }}

    
const Tables = (props: IProps) => {
  const { blogs } = props;
  
  const [blog, setBlog] = useState<IBlog | null>(null);
 const  [showModalCreate, setShowModalCreate] = useState<boolean>(false);
 const  [showModalUpdate, setShowModalUpdate] = useState<boolean>(false);
  return (
    <><div className="mb-3"
      style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <h3>tables blogs</h3>
      <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        onClick={()=> setShowModalCreate(true)}
      >Add new</button>



    </div>
    
    <Table striped bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>title</th>
            <th>Author</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {blogs.map(item => {
            return (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>{item.author}</td>
                <td>
                  <button   >
                    <Link href={`/blogs/${item.id}`} 
                    className="bg-blue-500 active:bg-blue-600 text-black  px-4 py-2 rounded"
                    >
                      View
                    </Link>
                  </button>
                  <button className="bg-yellow-500 hover:bg-yellow-600  px-4 py-2 rounded" onClick={()=>{
                    setBlog(item);
                    setShowModalUpdate(true);
                  }}
                >Edit</button>
                  <button className=' bg-red-500 hover:bg-red-600 px-4 py-2 rounded' onClick={()=>handelDelete(item.id)}>Delete</button>
                </td>
              </tr>

            );
          })}


        </tbody>
      </Table>
        
          <CreateModal 
          showModalCreate={showModalCreate}
          setShowModalCreate={setShowModalCreate}
          />
          <UpdateModal 
          showModalUpdate={showModalUpdate}
          setShowModalUpdate={setShowModalUpdate}
          blog={blog}
          setBlog={setBlog}
          />  

      </>
      
  );
  
}


export default Tables;