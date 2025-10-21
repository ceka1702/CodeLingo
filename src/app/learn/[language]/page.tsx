import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getLanguageById, getLessonsForLanguage } from '@/lib/data';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { Icons } from '@/components/icons';

export default function LanguageLessonsPage({
  params,
}: {
  params: { language: string };
}) {
  const language = getLanguageById(params.language);
  const lessons = getLessonsForLanguage(params.language);

  if (!language) {
    notFound();
  }

  const LanguageIcon = Icons[language.id as keyof typeof Icons];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <LanguageIcon className="h-16 w-16" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {language.name} Path
          </h1>
          <p className="text-muted-foreground">{language.description}</p>
        </div>
      </div>

      <div className="relative space-y-4 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-border before:-translate-x-px md:before:mx-auto md:before:translate-x-0">
        {lessons.map((lesson, index) => {
          const isUnlocked = index === 0 || lessons[index - 1].completed;
          const firstChallengeId = lesson.challenges[0];

          return (
            <div
              key={lesson.id}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-border bg-card text-foreground shadow-md md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                {lesson.completed ? (
                  <CheckCircle2 className="h-6 w-6 text-green-500" />
                ) : isUnlocked ? (
                  <PlayCircle className="h-6 w-6 text-accent" />
                ) : (
                  <Lock className="h-5 w-5" />
                )}
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)]">
                <Card
                  className={`transition-all ${
                    !isUnlocked && 'bg-primary/30'
                  }`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle
                          className={`${
                            !isUnlocked && 'text-muted-foreground'
                          }`}
                        >
                          {lesson.title}
                        </CardTitle>
                        <CardDescription>Lesson {lesson.id}</CardDescription>
                      </div>
                      {isUnlocked ? (
                        <Button asChild size="sm">
                          <Link
                            href={`/learn/${params.language}/${firstChallengeId}`}
                          >
                            {lesson.completed ? 'Review' : 'Start'}
                          </Link>
                        </Button>
                      ) : (
                        <Button size="sm" disabled>
                          Locked
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
