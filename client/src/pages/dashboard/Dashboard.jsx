import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getCurrentUserApi } from "../../api/authApi.js";
import { getNotesApi } from "../../api/noteApi.js";

import Spinner from "../../components/common/Spinner.jsx";

import WelcomeCard from "./WelcomeCard.jsx";
import StatsCards from "./StatsCards.jsx";
import QuickActions from "./QuickActions.jsx";
import RecentNotes from "./RecentNotes.jsx";
const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);

  const {  isLoading: meLoading } = useQuery({
    queryKey: ["me"],
    queryFn: getCurrentUserApi
  });

  const { data: notesData, isLoading: notesLoading } = useQuery({
    queryKey: ["recent-notes"],
    queryFn: () => getNotesApi({ limit: 5, sort: "-createdAt" })
  });

  if (meLoading) return <Spinner />;


  return (
   <div
  className="
mx-auto

w-full
max-w-7xl

px-4
sm:px-6
lg:px-8
xl:px-10

py-6
lg:py-8
xl:py-10
"
>
      <div className="mb-6 lg:mb-8">
  <WelcomeCard user={user} />
</div>
   <div className="mt-6">
  <StatsCards notes={notesData?.data?.data?.notes} />
</div>
  <div className="mt-8">
  <QuickActions />
</div>
 <div className="mt-8">
  <RecentNotes
    notes={notesData?.data?.data?.notes}
    loading={notesLoading}
  />
</div>
      
    </div>
  );
};

export default Dashboard;
