"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Terminal, CheckCircle, XCircle, Loader } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function CodeEditor({ starterCode }: { starterCode: string }) {
  const [code, setCode] = useState(starterCode);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async () => {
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
      toast({
        title: "Oops!",
        description: errorMessage,
        variant: "destructive",
      })
    }
    setIsLoading(false);
  };

  return (
    <Card className="flex flex-col h-full shadow-lg">
      <CardContent className="flex-1 p-0 relative">
        <Textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="font-mono text-base bg-card h-full w-full resize-none border-0 rounded-t-lg rounded-b-none focus-visible:ring-0 p-4"
          placeholder="Escreva seu código aqui..."
        />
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
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading && <Loader className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? "Executando..." : "Executar Código"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
