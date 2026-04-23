import { Show, SignUpButton, UserButton, SignInButton } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"
import { Button } from "./ui/button"
import { LayoutDashboard, PenBox } from "lucide-react"
import { checkUser } from "@/lib/checkUser";

const Header = async() => {
    await checkUser();
    return (
        <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">

            <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link href="/">
                    <Image src={"/logo.png"} alt="Logo" height={60} width={200} className="object-contain h-12 w-auto" />
                </Link>
                <div className="flex items-center gap-4">
                    <Show when="signed-in" >
                        <Link href={"/dashboard"} className="text-grey-600 hover:text-blue-500 flex items-center gap-2" >
                            <Button variant={"outline"}>
                                <LayoutDashboard size={18} />
                                <span className="hidden md:inline">Dashboard</span>
                            </Button>
                        </Link>
                    </Show>

                    <Show when="signed-in">
                        <Link href={"/transaction/create"}>
                            <Button className="flex items-center gap-2">
                                <PenBox size={18} />
                                <span className="hidden md:inline">Add Transaction</span>
                            </Button>
                        </Link>
                    </Show>
                    <Show when="signed-out">
                        <SignInButton forceRedirectUrl={"/"}>
                            <Button variant={"outline"}> Login</Button>
                        </SignInButton>
                    </Show>
                    <Show when="signed-in">
                        <UserButton
                            appearance={{
                                elements: {
                                    avatarBox: "!w-9 !h-9",
                                }
                            }} />
                    </Show>
                </div>
            </nav>
        </header >
    )
}

export default Header