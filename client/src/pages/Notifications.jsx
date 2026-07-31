import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import toast from "react-hot-toast";

import {
  FaBell,
  FaHeart,
  FaCommentDots,
  FaBookmark,
  FaFileUpload,
  FaTrash,
  FaCheckDouble,
  FaFilter,
} from "react-icons/fa";

const initialNotifications = [
  {
    id: 1,
    type: "upload",
    title: "New Note Uploaded",
    message:
      "Operating System Notes have been uploaded successfully.",
    time: "Just now",
    unread: true,
    icon: FaFileUpload,
    color: "from-blue-500 to-cyan-500",
  },

  {
    id: 2,
    type: "like",
    title: "Someone liked your note",
    message:
      "A student liked your DBMS Notes.",
    time: "5 min ago",
    unread: true,
    icon: FaHeart,
    color: "from-pink-500 to-red-500",
  },

  {
    id: 3,
    type: "comment",
    title: "New Comment",
    message:
      "Rahul commented on your uploaded note.",
    time: "20 min ago",
    unread: false,
    icon: FaCommentDots,
    color: "from-green-500 to-emerald-500",
  },

  {
    id: 4,
    type: "bookmark",
    title: "Bookmarked",
    message:
      "Your CN Notes were bookmarked.",
    time: "Yesterday",
    unread: false,
    icon: FaBookmark,
    color: "from-yellow-500 to-orange-500",
  },
];

const filters = [
  "All",
  "Uploads",
  "Likes",
  "Comments",
  "Bookmarks",
];

const Notifications = () => {

const [notifications,setNotifications] =
useState(initialNotifications);

const [filter,setFilter] =
useState("All");

const unreadCount =
useMemo(()=>

notifications.filter(n=>n.unread).length

,[notifications]);

useEffect(()=>{

toast.success("Notification Center Ready 🚀");

},[]);
const filteredNotifications =
filter === "All"
? notifications
: notifications.filter((item) => {

if(filter==="Uploads")
return item.type==="upload";

if(filter==="Likes")
return item.type==="like";

if(filter==="Comments")
return item.type==="comment";

if(filter==="Bookmarks")
return item.type==="bookmark";

return true;

});

const markAllRead = () => {

setNotifications((prev)=>

prev.map((item)=>({

...item,

unread:false,

}))

);

toast.success("All notifications marked as read");

};

const deleteNotification = (id) => {

setNotifications((prev)=>

prev.filter((item)=>item.id!==id)

);

toast.success("Notification deleted");

};

return (

<div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8 dark:from-[#020617] dark:via-[#0F172A] dark:to-[#111827]">

<motion.div

initial={{opacity:0,y:-40}}

animate={{opacity:1,y:0}}

transition={{duration:0.6}}

className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between"
>

<div>

<h1 className="flex items-center gap-3 text-4xl font-extrabold text-slate-900 dark:text-white">

<FaBell className="text-blue-600"/>

Notification Center

</h1>

<p className="mt-2 text-slate-500 dark:text-slate-400">

Stay updated with everything happening in CampusHub AI.

</p>

</div>

<div className="flex items-center gap-4">

<div className="rounded-2xl bg-white px-5 py-4 shadow-xl dark:bg-slate-900">

<p className="text-xs uppercase tracking-wider text-slate-400">

Unread

</p>

<h2 className="mt-1 text-3xl font-bold text-blue-600">

{unreadCount}

</h2>

</div>

<button

onClick={markAllRead}

className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
>

<FaCheckDouble/>

Mark All Read

</button>

</div>

</motion.div>

<motion.div

initial={{opacity:0}}

animate={{opacity:1}}

transition={{delay:0.2}}

className="mb-8 flex flex-wrap gap-3"
>

{filters.map((item)=>(

<button

key={item}

onClick={()=>setFilter(item)}

className={`rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300

${filter===item

?

"bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"

:

"bg-white text-slate-700 shadow hover:scale-105 dark:bg-slate-900 dark:text-slate-300"

}`}

>

<FaFilter className="mr-2 inline"/>

{item}

</button>

))}

</motion.div>
<AnimatePresence mode="popLayout">

{filteredNotifications.length > 0 ? (

<div className="space-y-6">

{filteredNotifications.map((item,index)=>{

const Icon = item.icon;

return(

<motion.div

key={item.id}

layout

initial={{opacity:0,x:80}}

animate={{opacity:1,x:0}}

exit={{opacity:0,x:-100,scale:0.9}}

transition={{
duration:0.35,
delay:index*0.08,
}}

className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-slate-700 dark:bg-slate-900"
>

<div
className={`absolute left-0 top-0 h-full w-2 bg-gradient-to-b ${item.color}`}
/>

<div className="flex items-start justify-between">

<div className="flex gap-5">

<div
className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-2xl text-white shadow-lg`}
>

<Icon/>

</div>

<div>

<div className="flex items-center gap-3">

<h2 className="text-xl font-bold text-slate-900 dark:text-white">

{item.title}

</h2>

{item.unread && (

<span className="h-3 w-3 animate-pulse rounded-full bg-blue-600"/>

)}

</div>

<p className="mt-2 text-slate-500 dark:text-slate-400">

{item.message}

</p>

<p className="mt-3 text-sm text-slate-400">

{item.time}

</p>

</div>

</div>

<button

onClick={()=>deleteNotification(item.id)}

className="rounded-xl p-3 text-slate-400 transition-all duration-300 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-900/30"

>

<FaTrash/>

</button>

</div>

</motion.div>

);

})}

</div>

) : (

<motion.div

initial={{scale:0.8,opacity:0}}

animate={{scale:1,opacity:1}}

className="mt-24 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-24 shadow-xl dark:border-slate-700 dark:bg-slate-900"
>

<div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-5xl text-white shadow-2xl">

<FaBell/>

</div>

<h2 className="text-3xl font-bold text-slate-900 dark:text-white">

No Notifications

</h2>

<p className="mt-3 text-slate-500 dark:text-slate-400">

You're all caught up 🎉

</p>

</motion.div>

)}

</AnimatePresence>

</div>

);

};

export default Notifications;