import React from "react";
import { Container } from "./codeStyles";
import { personalData } from "../../../utils/data/personal-data";

interface Props {
  yearExperience: number;
}

export function HeroCode({ yearExperience }: Props) {
  return (
    <Container>
      <section className="code-editor">
        <header className="window-header">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </header>
        <pre className="code-block">
          <code>
            <div>
              <span className="keyword">const</span> coder = {"{"}
            </div>
            <div className="indent-1">
              name: <span className="function">'{personalData.name}'</span>,
            </div>
            <div className="indent-1">
              skills:{" "}
              <span className="function">
                ['TypeScript', 'React', 'Next.js', 'React Native', 'Expo',
                'Tailwind CSS', 'Redux', 'React Query', 'Node.js', 'NestJS',
                'Express.js', 'GraphQL', 'Socket.IO', 'PostgreSQL', 'Prisma',
                'TypeORM', 'MongoDB', 'Supabase', 'Docker', 'AWS', 'CI/CD',
                'Jest', 'Playwright', 'Web3.js', 'Claude Code']
              </span>
              ,
            </div>
            <div className="indent-1">
              hardWorker: <span className="function">true</span>,
            </div>
            <div className="indent-1">
              quickLearner: <span className="function">true</span>,
            </div>
            <div className="indent-1">
              problemSolver: <span className="function">true</span>,
            </div>
            <div className="indent-1">
              <span className="boolean">hireable:</span>{" "}
              <span className="function">function</span>() {"{"}
            </div>
            <div className="indent-2">
              <span className="return">return</span>{" "}
              <span className="variable">this</span>.hardWorker &amp;&amp;{" "}
              <span className="variable">this</span>.problemSolver &amp;&amp;
              <span className="variable">this</span>.skills.length &gt;={" "}
              <span className="function">{yearExperience}</span>;
            </div>
            <div className="indent-1">{"}"},</div>
            <div className="indent-0">{"}"};</div>
          </code>
        </pre>
      </section>
    </Container>
  );
}
