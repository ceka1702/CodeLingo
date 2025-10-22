
"use client";

import Image from "next/image";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Flame, Heart, InfinityIcon } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { userProgress } from "@/lib/data";
import { cn } from "@/lib/utils";

export function AppHeader() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar-1');

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1" />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-semibold">
          <Flame className="h-5 w-5 text-orange-400" />
          <span>Sequência de {userProgress.streak} Dias</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-semibold">
          <Heart className={cn(
            "h-5 w-5",
            userProgress.isPremium ? "animate-rainbow text-red-500" : "text-red-500"
          )} />
          {userProgress.isPremium ? (
            <InfinityIcon className="h-4 w-4" />
          ) : (
            <span>{userProgress.lives}</span>
          )}
        </div>
        <Avatar className="h-9 w-9">
          {userAvatar && (
            <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} />
          )}
          <AvatarFallback>{userProgress.name.charAt(0)}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
