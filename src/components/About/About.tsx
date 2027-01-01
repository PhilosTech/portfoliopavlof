import { Container } from "./styles";
import PavloFilonenko from "../../assets/PavloFilonenko.png";
import ScrollAnimation from "react-animate-on-scroll";
import HardSkillsList from "./HardSkillsList/HardSkillsList";

export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <ScrollAnimation animateIn="fadeInLeft" animateOnce={true}>
          <h2>About me</h2>
        </ScrollAnimation>
        <ScrollAnimation
          animateIn="fadeInLeft"
          animateOnce={true}
          delay={0.1 * 1000}
        >
          <p>
            I'm a software developer based in Manchester, UK. I've been
            building for the web since 2017: I started with front-end, moved
            into senior React roles, and now work across the whole stack, from
            databases and APIs to web and mobile apps.
          </p>
        </ScrollAnimation>
        <ScrollAnimation
          animateIn="fadeInLeft"
          animateOnce={true}
          style={{ marginTop: "2rem", marginBottom: "2rem" }}
          delay={0.15 * 1000}
        >
          <p>What I work on:</p>
        </ScrollAnimation>
        <ul>
          <li>
            <ScrollAnimation
              animateIn="fadeInLeft"
              animateOnce={true}
              delay={0.2 * 1000}
              style={{ marginTop: "2rem", marginBottom: "2rem" }}
            >
              <p>
                &#128073; <span>Web applications: </span> React, Next.js and
                TypeScript are my main tools. I've used them for admin
                panels, dashboards, online shops and blockchain products.
              </p>
            </ScrollAnimation>
          </li>
          <li>
            <ScrollAnimation
              animateIn="fadeInLeft"
              animateOnce={true}
              delay={0.22 * 1000}
              style={{ marginTop: "2rem", marginBottom: "2rem" }}
            >
              <p>
                &#128073; <span>Back-end and data: </span> I build APIs with
                Node.js and NestJS, and work with PostgreSQL, MongoDB and
                real-time features over WebSockets.
              </p>
            </ScrollAnimation>
          </li>
          <li>
            <ScrollAnimation
              animateIn="fadeInLeft"
              animateOnce={true}
              delay={0.24 * 1000}
              style={{ marginTop: "2rem", marginBottom: "2rem" }}
            >
              <p>
                &#128073; <span>Mobile apps: </span>
                I build cross-platform apps with React Native and Expo, with
                accessibility and multiple languages in mind.
              </p>
            </ScrollAnimation>
          </li>
          <li>
            <ScrollAnimation
              animateIn="fadeInLeft"
              animateOnce={true}
              delay={0.26 * 1000}
              style={{ marginTop: "2rem", marginBottom: "2rem" }}
            >
              <p>
                &#128073; <span>Testing and delivery: </span>
                I write tests with Jest and Playwright, and use Docker, GitHub
                Actions and AWS to get work into production.
              </p>
            </ScrollAnimation>
          </li>
          <li>
            <ScrollAnimation
              animateIn="fadeInLeft"
              animateOnce={true}
              delay={0.28 * 1000}
              style={{ marginTop: "2rem", marginBottom: "2rem" }}
            >
              <p>
                &#128073; <span>AI-assisted development: </span>
                I wrote code by hand for years before AI agents came along.
                Now I use Claude Code as a tool: I plan the work, review the
                changes and answer for the result.
              </p>
            </ScrollAnimation>
          </li>
        </ul>
        <ScrollAnimation
          animateIn="fadeInLeft"
          animateOnce={true}
          delay={0.3 * 1000}
        >
          <p>
            In my own time I build personal projects. The latest one is Game
            Harbour, a portal for hosted party games.
          </p>
        </ScrollAnimation>
        <ScrollAnimation
          animateIn="fadeInLeft"
          animateOnce={true}
          delay={0.4 * 1000}
        >
          <h3>Here are my main skills:</h3>
        </ScrollAnimation>
        <HardSkillsList />
      </div>

      <ScrollAnimation
        animateIn="fadeInRight"
        delay={0.2 * 1000}
        animateOnce={true}
        style={{ display: "flex", justifyContent: "end" }}
      >
        <div className="about-image">
          <img src={PavloFilonenko} alt="Pavlo Filonenko" />
        </div>
      </ScrollAnimation>
    </Container>
  );
}
