import { notFound } from "next/navigation";
import { getChallenge, getLanguageById } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeEditor } from "@/components/code-editor";
import { Icons } from "@/components/icons";

export default function ChallengePage({
  params,
}: {
  params: { language: string; challengeId: string };
}) {
  const challenge = getChallenge(params.challengeId);
  const language = getLanguageById(params.language);

  if (!challenge || !language || challenge.language !== language.id) {
    notFound();
  }
  
  const LanguageIcon = Icons[language.id as keyof typeof Icons];

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
       <div className="mb-4">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <LanguageIcon className="h-8 w-8" />
            <span>{language.name} Challenge</span>
        </h1>
        </div>
      <div className="grid md:grid-cols-2 gap-6 flex-1">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>{challenge.title}</CardTitle>
            <CardDescription>Lesson {challenge.lessonId}</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none text-muted-foreground">
            <p>{challenge.description}</p>
          </CardContent>
        </Card>
        <CodeEditor
          key={challenge.id}
          starterCode={challenge.starterCode}
        />
      </div>
    </div>
  );
}
