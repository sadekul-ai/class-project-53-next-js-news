import LatestNews from "../components/ui/LatestNews/LatestNews";
import Sidebar from "../components/ui/Sidebar/Sidebar";


export default function Home() {
  return (
    <div>
      <div className="flex justify-between p-5 gap-5">
      <div className="md:w-2/3"> <LatestNews/> </div>
      <div className="md:w-1/3"> <Sidebar></Sidebar> </div>
      
    </div>
    </div>
  );
}
