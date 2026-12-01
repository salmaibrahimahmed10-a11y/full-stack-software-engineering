
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Salma Ibrahim Ahmed",
    location: "Kenya",
    goals: [
        "Learn TypeScript",
        "Become a full-stack software engineer",
        "Build real-world applications"
    ],
    githubUrl: "https://github.com/salmaibrahimahmed10-a11y"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
// Introduce a cohort member.