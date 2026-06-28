'use client';
import { useEffect, useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
 import {  toast } from 'react-toastify';
 import { mutate } from "swr";

interface IProps {
    showModalUpdate: boolean;
    setShowModalUpdate: (v: boolean) => void;
    blog: IBlog | null;
    setBlog: (blog: IBlog | null) => void;
}

function UpdateModal(props: IProps) {
    const { showModalUpdate, setShowModalUpdate, blog, setBlog } = props;

    const [id, setId] = useState<number>(0);
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [content, setContent] = useState<string>("");

    useEffect(() => {
        if (blog && blog.id){
            setId(blog.id);
            setTitle(blog.title);
            setAuthor(blog.author);
            setContent(blog.content);
        }
    }, [blog])

    const handleSubmit = () => {

      if(!title){
        toast.error("ko dc de trong");
        return;
      }
      if(!author){
        toast.error("ko dc de trong");
        return;
      }

      if(!content){
        toast.error("ko dc de trong");
        return;
      }

     fetch(`http://localhost:8000/blogs/${id}`, {
  
        method: 'PUT',
  
        headers: {
    
            'Accept': 'application/json, text/plain, */*',
    
            'Content-Type': 'application/json'
  
        },
    
    
    
        body: JSON.stringify({title, author, content})
    
    
      }).then(res => res.json())
  
     .then(res =>{
        if(res){
          toast.warning("Cap nhat blog thanh cong");
          handleCloseModal();
          // Revalidate the data in the parent component
          mutate("http://localhost:8000/blogs");
        }
        }     );



      
    };
    const handleCloseModal = () => {
        setTitle("");
        setAuthor("");
        setContent("");
        setBlog(null);
        setShowModalUpdate(false);
    }

  return (
    <>
    

      <Modal
        show={showModalUpdate}
        onHide= {() => handleCloseModal()}
        backdrop="static"
        keyboard={false}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Update blog</Modal.Title>
        </Modal.Header>
        <Modal.Body>
             <Form>
            <Form.Group className="mb-3" >
            <Form.Label>Title</Form.Label>
            <Form.Control type="text" placeholder="Enter blog title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            </Form.Group>

            <Form.Group className="mb-3" >
            <Form.Label>Author</Form.Label>
            <Form.Control type="text" placeholder="Enter blog author" 
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
            />        
                

        </Form.Group>
        <Form.Group className="mb-3" >
            <Form.Label>Content</Form.Label>
            <Form.Control as="textarea" rows={3} 
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
        </Form.Group>
    </Form>

        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleCloseModal()}>
            Close
          </Button>
          <Button variant="primary" onClick={()=> handleSubmit()}>update</Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default UpdateModal;
