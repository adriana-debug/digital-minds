import {
  CalendarClockIcon,
  CheckCircle2Icon,
  ClipboardListIcon,
  SendIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const coachingQueue = [
  { name: "Eli Navarro", focus: "Customer escalation handling", due: "Today" },
  { name: "Jules Ramos", focus: "Pipeline discipline", due: "Tomorrow" },
  { name: "Mara Santos", focus: "Leadership delegation", due: "Jun 18" },
];

export default function CoachingPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold leading-7">
            Coaching workspace
          </h2>
          <p className="text-sm text-muted-foreground">
            Capture session notes, actions, and follow-ups in a structured form.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Coaching form</CardTitle>
            <CardDescription>
              Designed for clear notes, consistent follow-through, and accessible
              keyboard navigation.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-5">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Employee
                  <Input placeholder="Select or enter employee name" />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Session date
                  <Input type="date" />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">
                  Coaching focus
                  <Input placeholder="e.g. Communication, sales process" />
                </label>
                <label className="grid gap-2 text-sm font-medium">
                  Outcome status
                  <Input placeholder="On track, needs support, blocked" />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-medium">
                Session notes
                <Textarea placeholder="Summarize the conversation, observations, and key context." />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Next actions
                <Textarea placeholder="Add commitments, owners, and expected completion dates." />
              </label>
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button variant="outline" type="button">
                  Save draft
                </Button>
                <Button type="button">
                  <SendIcon />
                  Submit session
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <aside className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s queue</CardTitle>
            <CardDescription>Upcoming coaching work and priorities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {coachingQueue.map((item) => (
              <div key={item.name} className="rounded-lg border p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.focus}
                    </p>
                  </div>
                  <Badge variant={item.due === "Today" ? "warning" : "secondary"}>
                    {item.due}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>States</CardTitle>
            <CardDescription>
              Clear feedback patterns for production workflows.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3">
              <CheckCircle2Icon className="mt-0.5 size-4 text-emerald-600" />
              <div>
                <p className="text-sm font-medium">Ready to submit</p>
                <p className="text-xs text-muted-foreground">
                  Required fields are organized for fast review.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border p-3">
              <CalendarClockIcon className="mt-0.5 size-4 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">No overdue sessions</p>
                <p className="text-xs text-muted-foreground">
                  Empty and success states stay visible without interrupting work.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/10 p-3">
              <ClipboardListIcon className="mt-0.5 size-4 text-amber-600" />
              <div>
                <p className="text-sm font-medium">Draft autosave pending</p>
                <p className="text-xs text-muted-foreground">
                  Error and loading messaging can sit in this same pattern.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
