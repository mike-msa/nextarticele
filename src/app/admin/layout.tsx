import AdminSidebar from "./AdminSidebar";

interface AdminDashbordProps {
  children: React.ReactNode;
}

const LayoutDashbord = ({ children }: AdminDashbordProps) => {
  return (
    <div className="overflow-height  flex justify-between items-start overflow-hidden">
      <div className="overflow-height  w-15 lg:w-1/5 bg-purple-600 text-white p-1 lg:p-5">
        <AdminSidebar />
      </div>
      <div className="overflow-height  w-full lg:w-4/5 overflow-y-scroll">
        {children}
      </div>
    </div>
  );
};

export default LayoutDashbord;
