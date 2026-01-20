"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import Image from "next/image"

import { Button } from "@/components/ui/button"

export function Header() {
  const { setTheme, theme } = useTheme()

  return (
    <header className="w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full flex h-16 items-center justify-between px-0 md:px-6">
        <div className="flex items-center gap-2">
            <div className="relative h-12 w-40"> 
                <Image
                    src="/logo-preta.png"
                    alt="Logo"
                    fill
                    className="object-contain dark:hidden"
                    priority
                />
                <Image
                    src="/logo-branca.png"
                    alt="Logo"
                    fill
                    className="object-contain hidden dark:block"
                    priority
                />
            </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all [.dark_&]:-rotate-90 [.dark_&]:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all [.dark_&]:rotate-0 [.dark_&]:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </header>
  )
}
