import React, { useState } from "react";
import {
  AccordionContainer,
  AccordionItem,
  AccordionHeader,
  AccordionContent,
  AccordionTitle,
  AccordionDescription,
  Container,
} from "./styles";
import ScrollAnimation from "react-animate-on-scroll";

const Services = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const services = [
    {
      id: "01",
      title: "Web Applications",
      description:
        "Web apps built with React, Next.js and TypeScript, from admin panels and dashboards to customer-facing sites. I care about clear structure, accessibility and code that the next developer can read.",
    },
    {
      id: "02",
      title: "Back-End and APIs",
      description:
        "REST and GraphQL APIs with Node.js, NestJS and Express, backed by PostgreSQL or MongoDB. I also build real-time features with WebSockets and Socket.IO.",
    },
    {
      id: "03",
      title: "Mobile Apps",
      description:
        "Cross-platform apps with React Native and Expo, including navigation, authentication, multiple languages and accessibility.",
    },
    {
      id: "04",
      title: "Modernising Existing Products",
      description:
        "Moving older codebases to newer tools step by step, improving performance and adding tests, while keeping the product working for its users.",
    },
    {
      id: "05",
      title: "Web3 Integration",
      description:
        "Connecting web interfaces to smart contracts with Ethers.js and Web3.js: wallets, NFT marketplaces and staking.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(index === activeIndex ? -1 : index);
  };

  return (
    <Container id="services">
      <div className="about-text">
        <h2>What I do</h2>
      </div>
      <ScrollAnimation animateIn="fadeInUp" animateOnce={true}>
        <AccordionContainer>
          {services.map((service, index) => (
            <AccordionItem key={index} className='service-box'>
              <AccordionHeader
                isActive={activeIndex === index}
                onClick={() => toggleAccordion(index)}
              >
                <AccordionTitle isActive={activeIndex === index}>
                  {service.id}
                </AccordionTitle>
                {service.title}
              </AccordionHeader>
              <AccordionContent isActive={activeIndex === index}>
                <AccordionDescription>
                  {service.description}
                </AccordionDescription>
              </AccordionContent>
            </AccordionItem>
          ))}
        </AccordionContainer>
      </ScrollAnimation>
    </Container>
  );
};

export default Services;
