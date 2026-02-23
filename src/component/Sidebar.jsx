import { Link } from "react-router-dom";

export default function Sidebar(){
  return(
    <>
    <div className="w-64 bg-white h-[calc(100vh-56px)] shadow hidden md:block">
  <nav className="p-4 space-y-2">
    <Link to='/dashboard' className="block p-2 hover:bg-blue-100 rounded" >Dashboard</Link>
    <Link to='/mycomplain' className="block p-2 hover:bg-blue-100 rounded" >My Complain</Link>
    <Link to='/complain' className="block p-2 hover:bg-blue-100 rounded" >New Complain</Link>
    <Link to='/admin' className="block p-2 hover:bg-blue-100 rounded" >Admin</Link>
  </nav>
   </div>
    </>
  )
}