import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icons } from "./icons";
import { languages } from "@/lib/data";

type LanguageCardProps = {
  language: (typeof languages)[number];
};

export function LanguageCard({ language }: LanguageCardProps) {
  const LanguageIcon = Icons[language.id as keyof typeof Icons];

  return (
    <Card className="hover:border-accent transition-colors">
      <CardHeader>
        <div className="flex items-center gap-4 mb-4">
          <LanguageIcon className="h-12 w-12" />
          <div>
            <CardTitle>{language.name}</CardTitle>
            <CardDescription className="line-clamp-2">{language.description}</CardDescription>
          </div>
        </div>
        <Button asChild className="w-full">
          <Link href={`/learn/${language.id}`}>Começar a Aprender</Link>
        </Button>
      </CardHeader>
    </Card>
  );
}
