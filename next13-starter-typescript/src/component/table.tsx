'use client';
import { Button } from 'react-bootstrap';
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
      <Button variant="success"
        onClick={()=> setShowModalCreate(true)}
      >Add new</Button>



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
                  <Button  variant="warning" className="mx-3">
                    <Link href={`/blogs/${item.id}`} >
                      view
                    </Link>
                  </Button>
                  <Button variant="info" className="mx-3" onClick={()=>{
                    setBlog(item);
                    setShowModalUpdate(true);
                  }}
                >Edit</Button>
                  <Button variant="danger" onClick={()=>handelDelete(item.id)}>Delete</Button>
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