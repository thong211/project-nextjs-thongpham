'use client'
import { Button } from 'react-bootstrap';
import { useRouter } from 'next/navigation';
const Facebook = () => {
    const router = useRouter()    
    const handleBtn = () => {
        router.push('/');
    };

    return (
        <><p> 
            day la face
        </p>
        <div>
            <Button variant="danger">nút text</Button>

                <button onClick ={()=>handleBtn()}>back home</button>
         </div></>

    )
    }

export default Facebook;