import { FaqAccordion } from "./ui/faq-chat-accordion";

const faqData: {
  id: number;
  question: string;
  answer: string;
  icon?: string;
  iconPosition?: "left" | "right";
}[] = [
  {
    id: 1,
    question: "Will Horizon slow down my system?",
    answer:
      "No. We've designed it to be memory-efficient, consuming less memory than a browser. It works extremely fast when using online models and the speed of offline models may vary according to your specs of your computer.",
    icon: "⚡",
    iconPosition: "right",
  },
  {
    id: 2,
    question: "How does Horizon chat with codebase?",
    answer:
      "We have implemented an agentic approach along with semantic and hybrid search through your codebase maps which lets us get to the correct context in 0.002 seconds and lets us get the best answer for you.",
    icon: "🔍",
    iconPosition: "left",
  },
  {
    id: 3,
    question: "Is my data safe with Horizon?",
    answer:
      "As stated above, our top priority has always been and always will be security. Every thing runs offline on your computer and none of the APIs are being trained on your sensitive code.",
    icon: "🔒",
    iconPosition: "right",
  },
  {
    id: 4,
    question: "Which frameworks does Horizon support?",
    answer:
      "Horizon currently works best with flutter, react, flask and streamlit based projects. But since it is powered by different LLM model, it can support all the langugaes.",
    icon: "🛠️",
    iconPosition: "left",
  },
  {
    id: 5,
    question: "Does Horizon work on windows?",
    answer:
      "Horizon works on macOS, windows and Linux. It works with windows 10, windows 11 and on macOS it works even faster on both apple silicon and intel chipset.",
    icon: "💻",
    iconPosition: "right",
  },
  {
    id: 6,
    question: "Does Horizon store history?",
    answer:
      "Horizon does store chat history but only on your computer which you can delete any time. Nothing is stored by us on our servers.",
    icon: "📝",
    iconPosition: "left",
  },
];

export default function FAQ() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-yellow-400">
      <div className="w-full max-w-2xl px-4 mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-black">
          Frequently Asked Questions
        </h2>
        <div className="bg-yellow-400 rounded-2xl">
          <FaqAccordion
            data={faqData}
            className="bg-yellow-400"
            questionClassName="bg-black text-white hover:bg-gray-900"
            answerClassName="bg-black text-white"
          />
        </div>
      </div>
    </div>
  );
}
