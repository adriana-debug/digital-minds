import {
  DownloadIcon,
  FilterIcon,
  MoreHorizontalIcon,
  PlusIcon,
  SearchIcon,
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const employees = [
  {
    name: "Mara Santos",
    role: "Operations Lead",
    team: "Operations",
    status: "Active",
    score: "94",
    nextReview: "Jun 18",
  },
  {
    name: "Eli Navarro",
    role: "Customer Success Manager",
    team: "Success",
    status: "Coaching",
    score: "87",
    nextReview: "Jun 21",
  },
  {
    name: "Jules Ramos",
    role: "Sales Associate",
    team: "Sales",
    status: "At risk",
    score: "71",
    nextReview: "Jun 24",
  },
  {
    name: "Nina Cruz",
    role: "People Analyst",
    team: "People",
    status: "Active",
    score: "91",
    nextReview: "Jul 02",
  },
];

export default function EmployeesPage() {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold leading-7">Employees</h2>
          <p className="text-sm text-muted-foreground">
            Search, review, and manage employee records across departments.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <DownloadIcon />
            Export
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <PlusIcon />
                Add employee
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add employee</DialogTitle>
                <DialogDescription>
                  Create a new employee record for the information management
                  workspace.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-3">
                <Input placeholder="Full name" />
                <Input placeholder="Role" />
                <Input placeholder="Team" />
              </div>
              <DialogFooter>
                <Button variant="outline">Save draft</Button>
                <Button>Create employee</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          ["Total employees", "128", "+8.2%"],
          ["In coaching", "22", "17%"],
          ["Reviews due", "14", "This week"],
        ].map(([label, value, detail]) => (
          <Card key={label}>
            <CardHeader className="pb-2">
              <CardDescription>{label}</CardDescription>
              <CardTitle className="text-2xl leading-8">{value}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{detail}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Employee directory</CardTitle>
              <CardDescription>
                Responsive table with status indicators and quick actions.
              </CardDescription>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="flex items-center gap-2 rounded-lg border bg-background px-3">
                <SearchIcon className="size-4 text-muted-foreground" />
                <Input
                  placeholder="Search employees..."
                  className="h-9 border-0 px-0 shadow-none focus-visible:ring-0"
                />
              </div>
              <Button variant="outline">
                <FilterIcon />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Team</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Next review</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.name}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{employee.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {employee.role}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{employee.team}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        employee.status === "Active"
                          ? "success"
                          : employee.status === "At risk"
                            ? "destructive"
                            : "warning"
                      }
                    >
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{employee.score}</TableCell>
                  <TableCell>{employee.nextReview}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontalIcon />
                          <span className="sr-only">Open row actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View profile</DropdownMenuItem>
                        <DropdownMenuItem>Schedule coaching</DropdownMenuItem>
                        <DropdownMenuItem>Update status</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
