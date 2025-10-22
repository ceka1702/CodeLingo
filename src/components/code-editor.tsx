
"use client";

import { useState, useEffect } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Terminal, CheckCircle, XCircle, Loader, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { userProgress } from "@/lib/data";

export function CodeEditor({ starterCode }: { starterCode: string }) {
  const [code, setCode] = useState(starterCode);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [lives, setLives] = useState(userProgress.lives);
  const { toast } = useToast();

  useEffect(() => {
    setLives(userProgress.lives);
  }, []);

  const handleSubmit = async () => {
    if (lives <= 0 && !userProgress.isPremium) return;

    setIsLoading(true);
    setFeedback(null);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API call

    const isSuccess = Math.random() > 0.4;
    if (isSuccess) {
      const successMessage = "Correto! Muito bem. +50XP";
      setFeedback({ type: "success", message: successMessage });
      toast({
        title: "Desafio Concluído!",
        description: successMessage,
        variant: "default"
      })
    } else {
      const errorMessage = "Não está certo. Verifique a atribuição da sua variável.";
      setFeedback({ type: "error", message: errorMessage });
      if (!userProgress.isPremium) {
        setLives((prev) => Math.max(0, prev - 1));
      }
      toast({
        title: "Oops! Você perdeu uma vida.",
        description: errorMessage,
        variant: "destructive",
      })
    }
    setIsLoading(false);
  };

  const hasNoLives = lives <= 0 && !userProgress.isPremium;

  return (
    <Card className="flex flex-col h-full shadow-lg">
      <CardContent className="flex-1 p-0 relative">
        <Textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="font-mono text-base bg-card h-full w-full resize-none border-0 rounded-t-lg rounded-b-none focus-visible:ring-0 p-4"
          placeholder="Escreva seu código aqui..."
          disabled={hasNoLives}
        />
        {hasNoLives && (
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-4 p-4">
                <Heart className="h-16 w-16 text-red-500 animate-pulse" />
                <h2 className="text-2xl font-bold">Você ficou sem vidas!</h2>
                <p className="text-muted-foreground text-center">
                Atualize para o Premium para ter vidas ilimitadas ou tente novamente mais tarde.
                </p>
                <Button>Atualizar para Premium</Button>
            </div>
        )}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4 p-4 border-t bg-primary/20">
        {feedback && (
          <Alert
            variant={feedback.type === "error" ? "destructive" : "default"}
            className={feedback.type === 'success' ? 'bg-green-500/10 border-green-500/50 text-green-300' : ''}
          >
            {feedback.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
            <AlertTitle className="font-bold">
              {feedback.type === "success" ? "Sucesso!" : "Erro"}
            </AlertTitle>
            <AlertDescription>{feedback.message}</AlertDescription>
          </Alert>
        )}
        <div className="flex w-full justify-between items-center">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Terminal className="h-4 w-4" />
            <span>Saída</span>
          </div>
          <Button onClick={handleSubmit} disabled={isLoading || hasNoLives}>
            {isLoading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Executando..." : "Executar Código"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
