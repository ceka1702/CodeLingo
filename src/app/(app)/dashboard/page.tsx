import Image from "next/image";
import {
  languages,
  userProgress,
  achievements as userAchievements,
} from "@/lib/data";
import { LanguageCard } from "@/components/language-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Trophy, Star, Zap } from "lucide-react";

export default function DashboardPage() {
  const xpPercentage = (userProgress.xp / userProgress.xpForNextLevel) * 100;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Bem-vindo de volta, {userProgress.name}!
        </h1>
        <p className="text-muted-foreground">
          Vamos continuar sua jornada na programação. Mantenha o ótimo trabalho!
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nível</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Nível {userProgress.level}</div>
            <p className="text-xs text-muted-foreground">
              {userProgress.xp} / {userProgress.xpForNextLevel} XP
            </p>
            <Progress value={xpPercentage} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sequência</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userProgress.streak} Dias</div>
            <p className="text-xs text-muted-foreground">
              Continue assim para ganhar recompensas!
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conquistas</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {userAchievements.filter((a) => a.unlocked).length} /{" "}
              {userAchievements.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Emblemas ganhos
            </p>
          </CardContent>
        </Card>
      </div>

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4">
          Explorar Linguagens
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {languages.map((lang) => (
            <LanguageCard key={lang.id} language={lang} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold tracking-tight mb-4">Minhas Conquistas</h2>
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-6">
              {userAchievements.map((achievement) => {
                const achievementImage = PlaceHolderImages.find(
                  (p) => p.id === achievement.id
                );
                return (
                  <div
                    key={achievement.id}
                    className="flex flex-col items-center gap-2"
                  >
                    <div className="relative">
                      <Image
                        src={achievementImage?.imageUrl ?? `https://picsum.photos/seed/${achievement.id}/100/100`}
                        alt={achievement.title}
                        width={80}
                        height={80}
                        className={`rounded-full border-4 ${
                          achievement.unlocked ? "border-accent" : "border-primary"
                        } ${achievement.unlocked ? "" : "opacity-30"}`}
                        data-ai-hint={achievementImage?.imageHint}
                      />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {achievement.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
