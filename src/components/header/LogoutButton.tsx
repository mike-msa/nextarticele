"use client";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-toastify";
import { DOMAIN } from "@/utils/constant";

const LogoutButton = () => {
  const router = useRouter();
  const logoutHandler = async () => {
    try {
      await axios.get(`${DOMAIN}/api/users/logout`);
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("Error logging out");
    }
  };

  return (
    <button
      onClick={logoutHandler}
      className="bg-gray-600 p-1 text-white rounded-md hover:bg-gray-700"
    >
      Logot
    </button>
  );
};

export default LogoutButton;
