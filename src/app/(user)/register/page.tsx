import SignUpForm from "./SignUpForm";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const RegisterPage = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  if (token) {
    redirect("/dashboard");
  }
  return (
    <section className="fix-height container m-auto px-7 flex justify-center items-center">
      <div className="m-auto bg-white rounded-lg p-5 w-full md:w-2/3">
        <h1 className="text-3xl font-bold text-gray-800 mb-5">
          Create New Account
        </h1>
        <SignUpForm />
      </div>
    </section>
  );
};

export default RegisterPage;
