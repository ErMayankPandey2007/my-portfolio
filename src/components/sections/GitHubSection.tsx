"use client";

import BrandIcon from "@/components/BrandIcon";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, GitFork, ExternalLink, AlertCircle } from "lucide-react";

import { personalInfo } from "@/data/portfolio";

interface GitHubUser {
  login: string;
  name: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

export default function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    async function fetchGitHub() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${personalInfo.githubUsername}`),
          fetch(`https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6`),
        ]);
        if (!uRes.ok || !rRes.ok) throw new Error("GitHub API error");
        const uData = await uRes.json();
        const rData = await rRes.json();
        if (active) {
          setUser(uData);
          setRepos(Array.isArray(rData) ? rData : []);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchGitHub();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="py-5 sm:py-7 relative">
      <div className="page-width">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-6"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Open Source &amp; Code
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl tracking-tight font-bold text-[var(--text)]">
            GitHub <span className="accent-text">Activity</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-card rounded-xl p-6 h-40 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="glass-card relative rounded-xl p-8 text-center max-w-xl mx-auto space-y-4">
            <AlertCircle className="w-10 h-10 text-primary mx-auto" />
            <p className="text-sm text-[var(--text-muted)]">
              Unable to load live GitHub statistics right now. You can view my repositories directly on GitHub.
            </p>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold solid"
            >
              <BrandIcon name="GitHub" className="w-4 h-4" />
              Visit GitHub Profile
            </a>
          </div>
        ) : (
          <div className="space-y-8">
            {user && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="glass-card rounded-xl p-5 text-center">
                  <p className="font-heading text-3xl font-bold accent-text">{user.public_repos}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Public Repositories</p>
                </div>
                <div className="glass-card rounded-xl p-5 text-center">
                  <p className="font-heading text-3xl font-bold accent-text">{user.followers}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Followers</p>
                </div>
                <div className="glass-card rounded-xl p-5 text-center">
                  <p className="font-heading text-3xl font-bold accent-text">{user.following}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">Following</p>
                </div>
                <div className="glass-card rounded-xl p-5 flex flex-col items-center justify-center">
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex max-w-full items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    <BrandIcon name="GitHub" className="w-5 h-5" />
                    @{user.login}
                  </a>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {repos.map((repo) => (
                <div key={repo.id} className="glass-card relative rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading font-bold text-base text-[var(--text)] truncate">
                        {repo.name}
                      </h3>
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="text-[var(--text-muted)] hover:text-primary"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-2 sm:line-clamp-2">
                      {repo.description || "Full stack / software engineering repository."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-2 border-t border-primary/15">
                    <span className="flex items-center gap-1">
                      <BrandIcon name={repo.language || "Code"} />
                      {repo.language || "Code"}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-primary" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-3.5 h-3.5 text-primary" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
