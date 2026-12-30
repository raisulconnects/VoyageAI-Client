"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineUser, HiOutlineMail } from "react-icons/hi";
import { useForm } from "react-hook-form";
import Avatar from "@/components/common/Avatar";
import { ThemeChoice } from "@/components/common/ThemeControls";
import Input from "@/components/common/Input";
import ImageUpload from "@/components/common/ImageUpload";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({
    defaultValues: {
      name: "",
      email: "",
      bio: ""
    }
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || "",
        email: user.email || "",
        bio: user.bio || ""
      });
      setAvatarUrl(user.avatarUrl || "");
    }
  }, [user, reset]);

  const onSubmit = async (data) => {
    try {
      const res = await api.patch("/auth/profile", {
        ...data,
        avatarUrl,
      });
      updateUser(res.data.data);
      toast.success("Profile updated successfully");
    } catch (e) {
      toast.error(e.response?.data?.message || "Failed to update profile");
    }
  };


  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="page-title">Your profile</h1>
        <p className="text-muted mt-1">Your name, photo and contact details.</p>
      </div>

      <section className="card p-6 md:p-8">
        <h2 className="text-xl font-bold">Appearance</h2>
        <p className="mb-4 mt-1 text-muted">System follows your device. Your choice is remembered in this browser.</p>
        <ThemeChoice />
      </section>

      <div className="">
        
        {/* Form Area */}
        <div >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card p-6 md:p-8"
          >
            
            {/* Avatar Section */}
            <div className="flex items-center space-x-6 mb-8">
              <Avatar user={user} src={avatarUrl} className="size-20 text-2xl" />
              <div className="flex-1">
                <ImageUpload
                  value={avatarUrl}
                  onChange={setAvatarUrl}
                  label=""
                />
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <Input
                  id="name"
                  label="Full Name"
                  icon={HiOutlineUser}
                  {...register("name", { required: "Name is required" })}
                />
                <Input
                  id="email"
                  label="Email Address"
                  type="email"
                  icon={HiOutlineMail}
                  {...register("email", { required: "Email is required" })}
                />
              </div>

              <div>
                <label htmlFor="bio" className="label">Bio</label>
                <textarea
                  id="bio"
                  rows={4}
                  className="field resize-none"
                  placeholder="Tell us a little bit about yourself..."
                  {...register("bio")}
                />
              </div>

              <div className="pt-4 border-t border-line flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                >
                  {isSubmitting ? (
                    <>
                      <div className="spinner"></div>
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
