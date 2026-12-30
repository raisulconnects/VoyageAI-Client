import {
  HiOutlineHome, HiOutlineMap, HiOutlineHeart, HiOutlinePlusCircle,
  HiOutlineCollection, HiOutlineSparkles, HiOutlineChatAlt, HiOutlineUser,
} from "react-icons/hi";

export const appNavigation = [
  { name: "Dashboard", href: "/dashboard", icon: HiOutlineHome },
  { name: "AI Planner", href: "/ai-planner", icon: HiOutlineSparkles },
  { name: "AI Chat", href: "/ai-chat", icon: HiOutlineChatAlt },
  { name: "My Trips", href: "/my-trips", icon: HiOutlineMap },
  { name: "Saved Trips", href: "/saved-trips", icon: HiOutlineHeart },
  { name: "Add Destination", href: "/add-destination", icon: HiOutlinePlusCircle },
  { name: "Manage Destinations", href: "/manage-destinations", icon: HiOutlineCollection },
  { name: "Profile", href: "/profile", icon: HiOutlineUser },
];
