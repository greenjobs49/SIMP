import * as Accordion from "@radix-ui/react-accordion";
import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

const GREENJOBS_URL = "https://jobs.solarismypassion.com";
const YOUTUBE_URL = "https://www.youtube.com/@Solarismypassion/featured";

type FaqItem = {
  question: string;
  answer: ReactNode;
};

export const faqItems = [
  {
    question: "What is Solar Is My Passion?",
    answer:
      "A platform offering solar training, jobs and practical guides for India's solar professionals, businesses and homeowners.",
  },
  {
    question: "Which training programmes do you offer?",
    answer:
      "Our main programmes are Solar Business Training, MW Solar Training, BESS Training and Practical Solar Training.",
  },
  {
    question: "Which course should I choose?",
    answer:
      "Choose based on your goal: starting or growing a business, working on large solar plants, learning battery storage, or building practical skills. Contact us if you are unsure.",
  },
  {
    question: "Who teaches the courses?",
    answer:
      "Our courses are led by solar industry experts. See the Expert Solar Courses section for each course and instructor.",
  },
  {
    question: "How do I find upcoming courses and events?",
    answer:
      "See the Upcoming Solar Courses & Events section for dates, duration, level and total seats.",
  },
  {
    question: "How do I reserve a seat?",
    answer:
      'Click "Reserve Your Seat" on the course or event you want and follow the registration steps.',
  },
  {
    question: "What is the Solar Is My Passion community?",
    answer:
      "A place for solar learners, professionals and experts to discuss, collaborate and share knowledge.",
  },
  {
    question: "What is GreenJobs?",
    answer: (
      <>
        Our job portal for solar and renewable energy, where job seekers find roles, recruiters hire
        talent and businesses grow. Visit{" "}
        <a href={GREENJOBS_URL} target="_blank" rel="noreferrer">
          jobs.solarismypassion.com
        </a>
        .
      </>
    ),
  },
  {
    question: "Can I showcase my solar projects?",
    answer:
      "Yes. You can share your projects, achievements and learnings and get featured within the community.",
  },
  {
    question: "Where can I find free solar content and get help?",
    answer: (
      <>
        Watch expert podcasts, policy updates and project reviews on our{" "}
        <a href={YOUTUBE_URL} target="_blank" rel="noreferrer">
          YouTube channel
        </a>
        , or reach us through <Link to="/$" params={{ _splat: "contact-us" }}>Contact us</Link>.
      </>
    ),
  },
] satisfies readonly FaqItem[];

export function FaqSection() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return (
    <section
      aria-labelledby="faq-heading"
      id="faq"
      className="faq-section scroll-mt-20"
      data-testid="faq-section"
      data-ready={ready}
    >
      <div className="faq-container">
        <h2 id="faq-heading" className="faq-heading">
          Frequently <span>Asked Questions</span>
        </h2>
        <Accordion.Root
          type="single"
          defaultValue="faq-0"
          collapsible
          className="faq-list"
          aria-label="Frequently asked questions"
        >
          {faqItems.map((item, index) => (
            <Accordion.Item key={item.question} value={`faq-${index}`} className="faq-item">
              <Accordion.Header className="faq-header">
                <Accordion.Trigger className="faq-trigger">
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus className="faq-plus" size={22} strokeWidth={1.8} />
                    <Minus className="faq-minus" size={22} strokeWidth={1.8} />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="faq-content">
                <div className="faq-answer">{item.answer}</div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
