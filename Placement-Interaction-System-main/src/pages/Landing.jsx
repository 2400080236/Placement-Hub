import { useNavigate } from "react-router-dom";
import { Users, GraduationCap, Building2, ClipboardList, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import previewImg from "@/assets/preview.png";

const Landing = () => {
    const navigate = useNavigate();

    const roles = [
        {
            id: "student",
            label: "Student",
            icon: GraduationCap,
            description: "Access learning resources and placement opportunities",
            color: "from-blue-500 to-cyan-400",
        },
        {
            id: "employer",
            label: "Employer",
            icon: Building2,
            description: "Post jobs and find top talent",
            color: "from-purple-500 to-pink-400",
        },
        {
            id: "placement-officer",
            label: "Placement Officer",
            icon: ClipboardList,
            description: "Manage placement drives and student progress",
            color: "from-orange-500 to-red-400",
        },
        {
            id: "admin",
            label: "Admin",
            icon: Users,
            description: "System administration and configuration",
            color: "from-emerald-500 to-teal-400",
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="relative overflow-hidden pt-16 md:pt-20 lg:pt-32 pb-16 bg-muted/40">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-background to-background"></div>
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center space-y-4 text-center">
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                                Automate Your Placement Journey
                            </h1>
                            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                                A comprehensive platform connecting students, placement officers, and employers for seamless campus recruitment.
                            </p>
                        </div>
                        <div className="space-x-4">
                            <Button className="btn-gradient" size="lg" onClick={() => navigate('/login?role=student')}>
                                Get Started <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="lg" onClick={() => document.getElementById('roles').scrollIntoView({ behavior: 'smooth' })}>
                                Explore Roles
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Roles Section */}
            <section id="roles" className="py-12 md:py-24 lg:py-32 bg-secondary/5">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Choose Your Path</h2>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Tailored dashboards and tools for every stakeholder in the placement process.
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto w-full">
                        {roles.map((role) => {
                            const Icon = role.icon;
                            return (
                                <Card
                                    key={role.id}
                                    className="group hover:shadow-glow transition-all duration-300 cursor-pointer border-border/50 hover:border-primary/50 bg-card/50 backdrop-blur-sm"
                                    onClick={() => navigate(`/login?role=${role.id}`)}
                                >
                                    <CardHeader className="text-center space-y-4 pb-2">
                                        <div
                                            className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${role.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                                        >
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <CardTitle className="text-2xl">{role.label}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-center">
                                        <CardDescription className="text-sm">
                                            {role.description}
                                        </CardDescription>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-12 md:py-24 lg:py-32">
                <div className="container px-4 md:px-6">
                    <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                                Streamlining Campus Placements
                            </h2>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Our platform simplifies the entire recruitment lifecycle. From job posting to offer letter generation, we've got you covered.
                            </p>
                            <ul className="grid gap-2 py-4">
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground">Real-time application tracking</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground">Automated eligibility checks</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground">Seamless communication channels</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-primary" />
                                    <span className="text-muted-foreground">Comprehensive analytics & reports</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex items-center justify-center">
                            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-border">
                                <img
                                    src={previewImg}
                                    alt="Platform Dashboard Preview"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-12 md:py-24 lg:py-32 bg-secondary/5">
                <div className="container px-4 md:px-6">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="space-y-2">
                            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get in Touch</h2>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                Have questions? Reach out to our support team.
                            </p>
                        </div>
                        <div className="w-full max-w-sm space-y-2">
                            <Button className="w-full btn-gradient" size="lg">Contact Support</Button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Landing;
