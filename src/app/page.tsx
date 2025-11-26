import { requireAuth } from "@/lib/auth-utils";
import { caller } from "@/trpc/server";

const Home = async ()=> {
  await requireAuth()
  const data = caller.getUsers()
  return (
      <div>Home  {JSON.stringify(data)}
      </div>
      
  );
}

export default Home
