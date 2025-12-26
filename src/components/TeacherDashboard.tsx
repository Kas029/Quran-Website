import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Calendar, 
  BookOpen, 
  Clock, 
  Video, 
  Users,
  TrendingUp,
  User,
  Settings,
  LogOut,
  Bell,
  CheckCircle,
  XCircle
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const menuItems = [
  { title: "Dashboard", icon: TrendingUp, active: true },
  { title: "My Students", icon: Users },
  { title: "Schedule", icon: Calendar },
  { title: "Classes", icon: Video },
  { title: "Profile", icon: User },
  { title: "Settings", icon: Settings },
];

// todo: remove mock functionality
const students = [
  { id: 1, name: "Ahmed Hassan", course: "Hifz", progress: 45, lastClass: "Today", nextClass: "Tomorrow, 4 PM", avatar: "" },
  { id: 2, name: "Fatima Ali", course: "Tajweed", progress: 78, lastClass: "Yesterday", nextClass: "Today, 5 PM", avatar: "" },
  { id: 3, name: "Omar Sheikh", course: "Quran Reading", progress: 32, lastClass: "2 days ago", nextClass: "Dec 13, 3 PM", avatar: "" },
  { id: 4, name: "Aisha Rahman", course: "Noorani Qaida", progress: 65, lastClass: "Today", nextClass: "Dec 14, 10 AM", avatar: "" },
];

const todayClasses = [
  { id: 1, student: "Fatima Ali", time: "5:00 PM", subject: "Tajweed", duration: "30 min" },
  { id: 2, student: "New Student", time: "6:00 PM", subject: "Trial Class", duration: "30 min" },
  { id: 3, student: "Ahmed Hassan", time: "7:00 PM", subject: "Hifz Review", duration: "30 min" },
];

const attendanceData = [
  { id: 1, student: "Ahmed Hassan", date: "Dec 10", present: true },
  { id: 2, student: "Fatima Ali", date: "Dec 10", present: true },
  { id: 3, student: "Omar Sheikh", date: "Dec 10", present: false },
  { id: 4, student: "Aisha Rahman", date: "Dec 10", present: true },
];

function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-semibold">Quran Academy</p>
            <p className="text-xs text-muted-foreground">Teacher Portal</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton className={item.active ? "bg-sidebar-accent" : ""}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarMenuButton className="w-full text-destructive">
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}

export default function TeacherDashboard() {
  const [attendance, setAttendance] = useState(attendanceData);
  
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  const toggleAttendance = (id: number) => {
    setAttendance(prev => 
      prev.map(item => 
        item.id === id ? { ...item, present: !item.present } : item
      )
    );
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b bg-background">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-teacher-sidebar-toggle" />
              <h1 className="text-xl font-semibold">Welcome, Ustadh Ahmed!</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" data-testid="button-teacher-notifications">
                <Bell className="h-5 w-5" />
              </Button>
              <Avatar className="h-9 w-9">
                <AvatarImage src="" />
                <AvatarFallback>UA</AvatarFallback>
              </Avatar>
            </div>
          </header>
          
          <main className="flex-1 overflow-auto p-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">24</div>
                  <p className="text-xs text-muted-foreground">+3 this month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-sm font-medium">Classes Today</CardTitle>
                  <Video className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-muted-foreground">Next at 5:00 PM</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-sm font-medium">Hours This Week</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">On track</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.9</div>
                  <p className="text-xs text-muted-foreground">Excellent!</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 mt-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Today's Schedule</CardTitle>
                  <CardDescription>Your classes for today</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {todayClasses.map((cls) => (
                    <div key={cls.id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-muted">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                          <Video className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{cls.student}</p>
                          <p className="text-sm text-muted-foreground">{cls.subject}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{cls.time}</p>
                        <p className="text-xs text-muted-foreground">{cls.duration}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full" data-testid="button-view-full-schedule">
                    View Full Schedule
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Attendance - Dec 10</CardTitle>
                  <CardDescription>Mark student attendance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {attendance.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-muted">
                        <div className="flex items-center gap-3">
                          <Checkbox 
                            checked={item.present} 
                            onCheckedChange={() => toggleAttendance(item.id)}
                            data-testid={`checkbox-attendance-${item.id}`}
                          />
                          <span className="font-medium">{item.student}</span>
                        </div>
                        {item.present ? (
                          <Badge variant="default" className="gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Present
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <XCircle className="h-3 w-3" />
                            Absent
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" data-testid="button-save-attendance">
                    Save Attendance
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card className="mt-6">
              <CardHeader>
                <CardTitle>My Students</CardTitle>
                <CardDescription>Overview of all your students</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Last Class</TableHead>
                      <TableHead>Next Class</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={student.avatar} />
                              <AvatarFallback>{student.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium">{student.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{student.course}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-primary rounded-full" 
                                style={{ width: `${student.progress}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground">{student.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{student.lastClass}</TableCell>
                        <TableCell>{student.nextClass}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
