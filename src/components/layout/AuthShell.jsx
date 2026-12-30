import Image from "next/image";
import { unsplash } from "@/lib/ui";

export default function AuthShell({ title, intro, children }) {
  return (
    <div className="grid min-h-[calc(100svh-4.5rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
          <p className="mt-3 text-soft">{intro}</p>
          {children}
        </div>
      </div>
      <div className="relative hidden bg-ink lg:block">
        <Image src={unsplash("photo-1537996194471-e657df975ab4", 1400)} alt="Lakeside temple in Bali" fill preload sizes="50vw" className="object-cover object-[50%_35%]" />
      </div>
    </div>
  );
}
