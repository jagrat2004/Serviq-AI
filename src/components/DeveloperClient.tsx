'use client'
import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import axios from 'axios'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

function DeveloperClient({ email }: { email: string }) {
    const [loading, setLoading] = useState(false)
    const [open, setOpen] = useState(false)
    const popupRef = useRef<HTMLDivElement>(null)
    const navigate = useRouter()
    
    const handleLogin = () => {
        setLoading(true)
        window.location.href = "/api/auth/login"
    }
    
    const firstLetter = email ? email[0].toUpperCase() : ""
    
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(e.target as Node))
                setOpen(false)
        }
        document.addEventListener("mousedown", handler)
        return () => document.removeEventListener("mousedown", handler)
    }, [])
    
    const handleLogOut = async () => {
        try {
            const result = await axios.get("/api/auth/logout")
            window.location.href = "/"
        } catch (error) {
            console.log(error)
        }
    }

    const skills = [
        "React/Next.js", "TypeScript", "Node.js", "Gen AI",
        "Tailwind CSS", "Python", "MongoDB",
        "AI/ML Integration", "REST APIs", "Firebase"
    ]

    return (
        <div className='min-h-screen bg-linear-to-br from-white to-zinc-50 text-zinc-900 overflow-x-hidden'>
            {/* Navigation Bar */}
            <motion.div
                initial={{ y: -50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className='fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-zinc-200'
            >
                <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-between'>
                    <div 
                        className='text-lg font-semibold tracking-tight cursor-pointer' 
                        onClick={() => navigate.push("/")}
                    >
                        Serviq <span className='text-zinc-400'>AI</span>
                    </div>
                    
                    <div className='flex items-center gap-4'>
                        <button 
                            className='px-4 py-2 rounded-lg border border-zinc-300 text-sm hover:bg-zinc-100 transition'
                            onClick={() => navigate.push("/")}
                        >
                            Home
                        </button>
                        
                        {email ? (
                            <div className='relative' ref={popupRef}>
                                <button 
                                    className='w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold hover:scale-105 transition'
                                    onClick={() => setOpen(!open)}
                                >
                                    {firstLetter}
                                </button>
                                <AnimatePresence>
                                    {open && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            className='absolute right-0 mt-3 w-44 bg-white rounded-xl shadow-xl border border-zinc-200 overflow-hidden'
                                        >
                                            <button 
                                                className='w-full text-left px-4 py-3 text-sm hover:bg-zinc-100'
                                                onClick={() => navigate.push("/dashboard")}
                                            >
                                                Dashboard
                                            </button>
                                            <button 
                                                className='block px-4 py-3 text-sm text-red-600 hover:bg-zinc-100 w-full text-left'
                                                onClick={handleLogOut}
                                            >
                                                Logout
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <button
                                className='px-5 py-2 rounded-full bg-black text-white text-sm font-medium hover:bg-zinc-800 transition disabled:opacity-60 flex items-center gap-2'
                                onClick={handleLogin}
                                disabled={loading}
                            >
                                {loading ? "Loading..." : "Login"}
                            </button>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Hero Section */}
            <section className='pt-36 pb-20 px-6'>
                <div className='max-w-6xl mx-auto'>
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className='text-center'
                    >
                        <div className='inline-block mb-6'>
                            {/* Photo Circle - Using jagrat.jpg from public folder */}
                            <div className='w-28 h-28 rounded-full mx-auto overflow-hidden border-4 border-white shadow-xl'>
                                <Image 
                                    src="/jagrat.jpg"  // Direct path since file is in public folder
                                    alt="Jagrat Agrawal"
                                    width={112}
                                    height={112}
                                    className="w-full h-full object-cover"
                                    priority
                                />
                            </div>
                        </div>
                        <h1 className='text-4xl md:text-5xl font-semibold leading-tight'>
                            Meet the Developer
                        </h1>
                        <p className='mt-4 text-xl text-zinc-600'>Jagrat Agrawal</p>
                        <p className='mt-6 text-lg text-zinc-600 max-w-2xl mx-auto'>
                            Full-stack Gen AI developer passionate about building intelligent web applications 
                            that solve real world problems. Creator of ServiqAI and other innovative projects.
                        </p>
                        {/* Removed GitHub and LinkedIn buttons from here */}
                    </motion.div>
                </div>
            </section>

            {/* Skills Section */}
            <section className='bg-zinc-50 py-20 px-6 border-t border-zinc-200'>
                <div className='max-w-6xl mx-auto'>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5 }}
                        className='text-3xl font-semibold text-center mb-4'
                    >
                        Skills & Technologies
                    </motion.h2>
                    <p className='text-center text-zinc-600 mb-12 max-w-2xl mx-auto'>
                        Technologies I work with to build modern, scalable applications
                    </p>
                    
                    <div className='flex flex-wrap justify-center gap-3 max-w-3xl mx-auto'>
                        {skills.map((skill, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: false }}
                                className='px-5 py-2.5 bg-white rounded-full border border-zinc-200 text-sm font-medium shadow-sm hover:shadow-md transition'
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section - Updated with GitHub and LinkedIn only */}
            <section className='bg-zinc-50 py-20 px-6 border-t border-zinc-200'>
                <div className='max-w-4xl mx-auto text-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className='text-3xl font-semibold mb-4'>Get in Touch</h2>
                        <p className='text-zinc-600 mb-10 max-w-2xl mx-auto'>
                            Interested in collaborating or have a project in mind? Feel free to reach out!
                        </p>
                        
                        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
                            <a 
                                href='https://github.com/jagrat2004' 
                                target='_blank'
                                rel='noopener noreferrer'
                                className='px-8 py-4 rounded-xl bg-black text-white font-medium hover:bg-zinc-800 transition flex items-center gap-2 w-full sm:w-auto justify-center'
                            >
                                <span>GitHub</span>
                                <span>→</span>
                            </a>
                            <a 
                                href='https://www.linkedin.com/in/jagrat-agrawal-b4411b298'
                                target='_blank'
                                rel='noopener noreferrer'
                                className='px-8 py-4 rounded-xl border border-zinc-300 text-zinc-700 hover:bg-zinc-100 transition w-full sm:w-auto'
                            >
                                LinkedIn
                            </a>
                        </div>
                        
                        <div className='mt-12 text-sm text-zinc-500'>
                            <p>Based in India • Available for freelance work</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className='py-10 text-center text-sm text-zinc-500 border-t border-zinc-200'>
                &copy; {new Date().getFullYear()} ServiqAI. Created with ❤️ by Jagrat Agrawal
            </footer>
        </div>
    )
}

export default DeveloperClient