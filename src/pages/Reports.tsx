import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AppLayout } from "@/components/AppLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  in_progress: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  overdue: "bg-red-100 text-red-800",
};

const Reports = () => {
  const { data: tasks = [] } = useQuery({
    queryKey: ["compliance-tasks"],
    queryFn: async () => {
      const { data, error } = await supabase.from("compliance_tasks").select("*").order("due_date", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  const completed = tasks.filter((t) => t.status === "completed");
  const pending = tasks.filter((t) => t.status !== "completed");

  const TaskTable = ({ items }: { items: typeof tasks }) => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Regulation</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Due Date</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.length === 0 ? (
          <TableRow><TableCell colSpan={4} className="text-center py-8 text-muted-foreground">No records</TableCell></TableRow>
        ) : (
          items.map((task) => (
            <TableRow key={task.id}>
              <TableCell className="font-medium">{task.regulation_name}</TableCell>
              <TableCell className="max-w-xs truncate">{task.description}</TableCell>
              <TableCell>{format(new Date(task.due_date), "MMM dd, yyyy")}</TableCell>
              <TableCell>
                <Badge variant="secondary" className={statusColors[task.status] || ""}>
                  {task.status.replace("_", " ")}
                </Badge>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  return (
    <AppLayout>
      <h1 className="text-2xl font-bold mb-6">Reports</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Total</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{tasks.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Completed</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-600">{completed.length}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Pending/Overdue</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-yellow-600">{pending.length}</div></CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({tasks.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pending.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="all"><div className="border rounded-lg"><TaskTable items={tasks} /></div></TabsContent>
        <TabsContent value="completed"><div className="border rounded-lg"><TaskTable items={completed} /></div></TabsContent>
        <TabsContent value="pending"><div className="border rounded-lg"><TaskTable items={pending} /></div></TabsContent>
      </Tabs>
    </AppLayout>
  );
};

export default Reports;
