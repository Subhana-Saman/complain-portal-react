import { signOut } from '@firebase/auth';
import {auth} from '../firebase';

export default function Navbar(){
 return(
  <>
  <div className="h-14 bg-white shadow flex justify-between px-6 items-center">
      <h1 className="font-bold text-blue-600">Complaint Portal</h1>
      <button
        onClick={() => signOut(auth)}
        className="bg-red-500 text-white px-3 py-1 rounded">
        Logout
      </button>
    </div>

  </>
 )
}