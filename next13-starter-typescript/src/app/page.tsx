
import Link from 'next/link';
import x from'@/style/app.module.css';
import styles from '@/style/Styles.module.css';
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'home page',
  description: 'toi de tien',
}


export function Home() {

  

  return (
    <div>
      



      <ul>
        <li  className={x.blue}>
          <Link href={"/facebook"}>
          <span className={styles.blue}>facebook</span>
          </Link>
        </li>
        <li style={{margin:"10px"}}>
          <Link href={"/youtobe"}>
            YouTube
          </Link>
        </li>    
      </ul>
 
      
      
      
    </div>
    

  )
  
  
}
export default Home;

