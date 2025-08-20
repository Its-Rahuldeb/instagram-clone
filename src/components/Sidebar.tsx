import { navIiems } from "@/assets/data";
import { Menu } from "lucide-react"
import { Link } from "react-router";

const  Sidebar = () => {
  return (
    <nav className="w-52 border-r min-h-screen flex flex-col justify-between px-5 py-6">

        <div>
          <span className="text-xl font-semibold ">Instagram</span>


                <div className="flex flex-col gap-2 mt-5">
                    {navIiems.map((item, index) =>(
                        <Link
                            to ={item.href} key ={index} >
                                <item.icon />
                                {item.tittle}
                        </Link>    
                        
                    ))}

                </div>
            </div>


            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <Menu/>
                    More
            
            </div>

        </div>

    </nav>
  )
}

export default Sidebar