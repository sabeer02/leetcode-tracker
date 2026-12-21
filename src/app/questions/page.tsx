import { Suspense } from "react";
import { QuestionsManager } from "@/components/questions/questions-manager";

export default function QuestionsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading questions...
        </div>
      }
    >
      <QuestionsManager />
    </Suspense>
  );
}
