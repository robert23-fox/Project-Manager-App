import { useClerk } from "@clerk/nextjs";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

export default function Logout() {
  const { signOut } = useClerk();

  return (
    <div className="bg-gray-100 h-screen w-full flex flex-col items-center justify-center  p-10 max-sm:p-8 max-sm:py-9">
      <p className="text-sm text-slate-600">You are about to sign out. </p>
      <p className="text-sm text-slate-600">
        Are you sure you want to sign out?
      </p>

      <button
        onClick={() => signOut({ redirectUrl: "/" })}
        className="bg-orange-500  mt-5 w-40 flex items-center justify-center rounded-full text-white cursor-pointer gap-2 hover:opacity-85"
      >
        <ExitToAppIcon />
        <span>Sign out</span>
      </button>
    </div>
  );
}
