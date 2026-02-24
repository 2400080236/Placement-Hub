import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sun, Moon, Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    useEffect(() => {
        if (theme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    };

    const navLinks = [
        { label: "Home", href: "#" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
    ];

    const loginOptions = [
        { label: "Admin", role: "admin" },
        { label: "Faculty / Placement Officer", role: "placement-officer" },
        { label: "Student", role: "student" },
        { label: "Employer", role: "employer" },
    ];

    const signupOptions = [
        { label: "Student", role: "student" },
        { label: "Employer", role: "employer" },
        { label: "Placement Officer", role: "placement-officer" },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-border/60 bg-white dark:bg-background/95 shadow-md backdrop-blur supports-[backdrop-filter]:bg-white/90 dark:supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => {
                    navigate('/');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                        <span className="text-lg font-bold text-primary-foreground">P</span>
                    </div>
                    <span className="hidden font-bold sm:inline-block text-xl">
                        PlacementHub
                    </span>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium transition-colors hover:text-primary"
                            onClick={(e) => {
                                e.preventDefault();
                                if (link.href === "#" || link.href === "/") {
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                } else if (link.href.startsWith("#")) {
                                    const element = document.querySelector(link.href);
                                    if (element) {
                                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }
                                }
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="h-9 w-9 rounded-full"
                    >
                        {theme === "light" ? (
                            <Sun className="h-4 w-4" />
                        ) : (
                            <Moon className="h-4 w-4" />
                        )}
                        <span className="sr-only">Toggle theme</span>
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="gap-2">
                                Login <ChevronDown className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            {loginOptions.map((option) => (
                                <DropdownMenuItem
                                    key={option.role}
                                    onClick={() => navigate(`/login?role=${option.role}`)}
                                >
                                    {option.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button className="gap-2 btn-gradient">
                                Sign Up <ChevronDown className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            {signupOptions.map((option) => (
                                <DropdownMenuItem
                                    key={option.role}
                                    onClick={() => navigate(`/register?role=${option.role}`)}
                                >
                                    {option.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {/* Mobile Menu Toggle */}
                <Button
                    variant="ghost"
                    className="md:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? (
                        <X className="h-6 w-6" />
                    ) : (
                        <Menu className="h-6 w-6" />
                    )}
                </Button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t p-4 space-y-4 bg-background">
                    <div className="space-y-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="block py-2 text-sm font-medium hover:text-primary"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsMenuOpen(false);
                                    if (link.href === "#" || link.href === "/") {
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    } else if (link.href.startsWith("#")) {
                                        const element = document.querySelector(link.href);
                                        if (element) {
                                            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                        }
                                    }
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center justify-between py-2">
                        <span className="text-sm font-medium">Theme</span>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            className="h-9 w-9 rounded-full"
                        >
                            {theme === "light" ? (
                                <Sun className="h-4 w-4" />
                            ) : (
                                <Moon className="h-4 w-4" />
                            )}
                        </Button>
                    </div>

                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">Login</p>
                        {loginOptions.map((option) => (
                            <Button
                                key={option.role}
                                variant="outline"
                                className="w-full justify-start h-9"
                                onClick={() => {
                                    navigate(`/login?role=${option.role}`);
                                    setIsMenuOpen(false);
                                }}
                            >
                                {option.label}
                            </Button>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase">Sign Up</p>
                        {signupOptions.map((option) => (
                            <Button
                                key={option.role}
                                className="w-full justify-start h-9 btn-gradient"
                                onClick={() => {
                                    navigate(`/register?role=${option.role}`);
                                    setIsMenuOpen(false);
                                }}
                            >
                                {option.label}
                            </Button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
