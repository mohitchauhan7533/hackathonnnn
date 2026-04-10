const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { email: "demo@mentorora.app" },
    update: {
      name: "Demo User",
      role: "placement-seeker",
      college: "State Tech University",
      department: "Computer Science",
      year: "3rd Year",
      skills: "React, TypeScript, Node.js, SQL, System Design",
      dreamCompanies: "Stripe, Linear, Vercel, Notion",
      readinessScore: 78,
      tasksCompleted: 42,
      streak: 12,
    },
    create: {
      email: "demo@mentorora.app",
      name: "Demo User",
      role: "placement-seeker",
      college: "State Tech University",
      department: "Computer Science",
      year: "3rd Year",
      skills: "React, TypeScript, Node.js, SQL, System Design",
      dreamCompanies: "Stripe, Linear, Vercel, Notion",
      readinessScore: 78,
      tasksCompleted: 42,
      streak: 12,
      readiness: {
        create: {
          score: 78,
          resumeScore: 84,
          streak: 12,
        },
      },
      tasks: {
        create: [
          {
            title: "Finish resume draft",
            description: "Update skills, projects, and work experience for the latest role.",
            completed: false,
          },
          {
            title: "Practice system design",
            description: "Run through two mock design questions with a peer.",
            completed: true,
          },
        ],
      },
      roadmapItems: {
        create: [
          {
            title: "Week 1: Resume polish",
            description: "Refine resume bullets and build a stronger projects section.",
            week: 1,
            status: "complete",
          },
          {
            title: "Week 2: Interview prep",
            description: "Practice coding and system design every other day.",
            week: 2,
            status: "active",
          },
          {
            title: "Week 3: Apply to 10 roles",
            description: "Target companies with matching skills and tracking status.",
            week: 3,
            status: "pending",
          },
        ],
      },
    },
  });

  console.log(`Seeded demo user: ${user.email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
