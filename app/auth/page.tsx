"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Badge, Button, HudCard } from "@/components/ui";

export default function AuthPage() {
	const [isSignUp, setIsSignUp] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [company, setCompany] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		window.location.href = "/dashboard";
	};

	return (
		<div className="relative min-h-screen bg-void flex items-center justify-center p-6 overflow-hidden">
			{/* Background glow and seam lines */}
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-strike/10 blur-[150px] rounded-full pointer-events-none" />

			<div className="relative z-10 w-full max-w-md space-y-6">
				<div className="text-center flex justify-center mb-6">
					<Link href="/" className="inline-block outline-none group">
						<div className="relative w-48 h-14 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 select-none mx-auto">
							<Image
								src="/assumptr-logo.png"
								alt="Assumptr Logo"
								fill
								sizes="192px"
								className="object-contain drop-shadow-[0_0_20px_rgba(222,13,15,0.6)]"
								priority
							/>
						</div>
					</Link>
				</div>

				<HudCard className="p-8 backdrop-blur-xl bg-deep/90 border-strike/30">
					<div className="flex border-b border-border mb-6">
						<button
							onClick={() => setIsSignUp(false)}
							className={`flex-1 py-2 text-xs font-mono font-bold border-b-2 transition-colors ${
								!isSignUp ?
									"border-strike text-strike"
								:	"border-transparent text-mist hover:text-chalk"
							}`}
						>
							SIGN IN
						</button>
						<button
							onClick={() => setIsSignUp(true)}
							className={`flex-1 py-2 text-xs font-mono font-bold border-b-2 transition-colors ${
								isSignUp ?
									"border-strike text-strike"
								:	"border-transparent text-mist hover:text-chalk"
							}`}
						>
							CREATE ACCOUNT
						</button>
					</div>

					<form onSubmit={handleSubmit} className="space-y-4">
						{isSignUp && (
							<div>
								<label className="block text-xs font-mono text-mist uppercase tracking-wider mb-1">
									Organization / Company
								</label>
								<input
									type="text"
									required
									value={company}
									onChange={(e) => setCompany(e.target.value)}
									placeholder="Acme Enterprise Inc"
									className="w-full bg-void border border-border rounded px-3.5 py-2.5 text-xs text-chalk focus:outline-none focus:border-strike transition-colors"
								/>
							</div>
						)}

						<div>
							<label className="block text-xs font-mono text-mist uppercase tracking-wider mb-1">
								Work Email
							</label>
							<input
								type="email"
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder="secops@company.com"
								className="w-full bg-void border border-border rounded px-3.5 py-2.5 text-xs text-chalk focus:outline-none focus:border-strike transition-colors"
							/>
						</div>

						<div>
							<label className="block text-xs font-mono text-mist uppercase tracking-wider mb-1">
								Password
							</label>
							<input
								type="password"
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								placeholder="••••••••••••"
								className="w-full bg-void border border-border rounded px-3.5 py-2.5 text-xs text-chalk focus:outline-none focus:border-strike transition-colors"
							/>
						</div>

						<Button
							type="submit"
							variant="primary"
							fullWidth
							className="py-3 shadow-[0_0_15px_rgba(222,13,15,0.4)]"
						>
							{isSignUp ?
								"Create Enterprise Account"
							:	"Authenticate to Console"}
						</Button>
					</form>

					<div className="mt-6 pt-6 border-t border-border/60 text-center space-y-3">
						<p className="text-[11px] text-fog">
							Or authenticate with Enterprise Single Sign-On (SSO)
						</p>
						<Button
							variant="ghost"
							small
							fullWidth
							className="text-[11px] flex items-center justify-center gap-1.5"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="1.2em"
								height="1.2em"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
								className="inline-block"
							>
								<rect
									width="18"
									height="11"
									x="3"
									y="11"
									rx="2"
									ry="2"
								/>
								<path d="M7 11V7a5 5 0 0 1 10 0v4" />
							</svg>
							Sign in with Okta / SAML 2.0
						</Button>
					</div>
				</HudCard>

				<div className="text-center text-[10px] font-mono text-fog space-y-1">
					<p>
						Assumptr Platform v1.0 &bull; Confidential & Internal
						Development
					</p>
					<p>
						Validation Paradigm: Security controls confirm & stop
						immediately.
					</p>
				</div>
			</div>
		</div>
	);
}
