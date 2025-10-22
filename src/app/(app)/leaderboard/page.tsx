
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { leaderboard, userProgress } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Trophy, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const profileFormSchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
  isPremium: z.boolean().default(false),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;


export default function LeaderboardPage() {
    const { toast } = useToast();
    const [currentUser, setCurrentUser] = useState({
        name: userProgress.name,
        isPremium: userProgress.isPremium
    });

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
        name: currentUser.name,
        isPremium: currentUser.isPremium
    },
  });

  function onSubmit(data: ProfileFormValues) {
    // In a real app, you'd update this data on your backend.
    setCurrentUser(data);
    userProgress.name = data.name;
    userProgress.isPremium = data.isPremium;

    // Update the leaderboard data if the user's name changed
    const userInLeaderboard = leaderboard.find(p => p.isCurrentUser);
    if (userInLeaderboard) {
        userInLeaderboard.name = `Você (${data.name})`;
    }

    toast({
      title: "Perfil Atualizado!",
      description: "Suas informações foram salvas com sucesso.",
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Placar de Líderes</h1>
        <p className="text-muted-foreground">
          Veja como você se compara a outros aprendizes.
        </p>
      </div>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Trophy className="h-10 w-10 text-yellow-500" />
            <div>
              <CardTitle>Melhores Alunos</CardTitle>
              <CardDescription>Rankings desta semana</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Posição</TableHead>
                <TableHead>Jogador</TableHead>
                <TableHead className="text-right">XP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboard.map((player) => (
                <TableRow
                  key={player.rank}
                  className={cn(player.isCurrentUser && "bg-accent/50")}
                >
                  <TableCell className="font-bold">{player.rank}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={player.avatar} alt={player.name} />
                        <AvatarFallback>
                          {player.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{player.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {player.xp}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <div className="flex items-center gap-4">
            <User className="h-10 w-10 text-accent" />
            <div>
          <CardTitle>Configurações do Perfil</CardTitle>
          <CardDescription>
            Gerencie as informações da sua conta.
          </CardDescription>
          </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome de Usuário</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu nome" {...field} />
                    </FormControl>
                    <FormDescription>
                      Este é o nome que será exibido no placar de líderes.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="isPremium"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">Plano Premium</FormLabel>
                      <FormDescription>
                        Vidas ilimitadas e acesso a conteúdo exclusivo.
                      </FormDescription>
                    </div>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit">Salvar Alterações</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
