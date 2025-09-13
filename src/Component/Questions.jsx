import React, { useState } from "react";

function Questions() {
  const [activeIndex, setActiveIndex] = useState(null);
  const handleToggle = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };
  const questionsAns = [
    {
      questions: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
    },
    {
      questions: "How mush does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts.",
    },
    {
      questions: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles. You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.",
    },
    {
      questions: "How do i cancel?",
      answer:
        "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
    },
  ];
  return (
    <div className="py-10 ">
      <div className="text-2xl font-bold">Frequently Asked Questions</div>
      {questionsAns.map((item, index) => {
        return (
          <div>
            <div
              onClick={() => handleToggle(index)}
              className="cursor-pointer text-2xl bg-gray-800 p-5 flex items-center justify-between px-10 mt-3"
            >
              <div className="">{item.questions}</div>
              <div className="text-5xl duration-500">
                {activeIndex === index ? "x" : "+"}
              </div>
            </div>
            <div
              className={`bg-gray-800   overflow-hidden text-xl  ${
                activeIndex === index ? "max-h-[500px]" : "max-h-0"
              } duration-500 px-5 mt-2  `}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Questions;
