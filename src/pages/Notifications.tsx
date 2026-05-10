import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppLayout } from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, AlertTriangle, Clock } from "lucide-react";
import { format, differenceInDays } from "date-fns";

const Notifications = () => {
  const { data: tasks = [] } = useQuery({
    queryKey: ["compliance-tasks"],
    queryFn: async () => {
      const { data, error } = await supabase.from("compliance_tasks").select("*").order("due_date", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  const today = new Date();
  const upcoming = tasks.filter((t) => {
    if (t.status === "completed") return false;
    const dueDate = new Date(t.due_date);
    const diff = differenceInDays(dueDate, today);
    return diff >= 0 && diff <= 7;
  });

  const overdue = tasks.filter((t) => {
    if (t.status === "completed") return false;
    return new Date(t.due_date) < today;
  });

  return (
    <AppLayout>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>

      {overdue.length > 0 && (
        <Card className="mb-6 border-destructive">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" /> Overdue Tasks ({overdue.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {overdue.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-red-50 dark:bg-red-950/20">
                <div>
                  <p className="font-medium text-sm">{t.regulation_name}</p>
                  <p className="text-xs text-muted-foreground">Due: {format(new Date(t.due_date), "MMM dd, yyyy")}</p>
                </div>
                <span className="text-xs font-medium text-destructive">
                  {Math.abs(differenceInDays(new Date(t.due_date), today))} days overdue
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Clock className="h-5 w-5 text-yellow-600" /> Upcoming Deadlines ({upcoming.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {upcoming.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4 text-center">No upcoming deadlines in the next 7 days</p>
          ) : (
            <div className="space-y-3">
              {upcoming.map((t) => {
                const daysLeft = differenceInDays(new Date(t.due_date), today);
                return (
                  <div key={t.id} className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                    <div>
                      <p className="font-medium text-sm">{t.regulation_name}</p>
                      <p className="text-xs text-muted-foreground">Due: {format(new Date(t.due_date), "MMM dd, yyyy")}</p>
                    </div>
                    <span className="text-xs font-medium text-yellow-700">
                      {daysLeft === 0 ? "Due today" : `${daysLeft} day${daysLeft > 1 ? "s" : ""} left`}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {overdue.length === 0 && upcoming.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Bell className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p>No notifications at this time</p>
        </div>
      )}
    </AppLayout>
  );
};

export default Notifications;
