import { Link } from "react-router-dom";
import {
  BookOpen,
  Brain,
  Map,
  Cpu,
  Trophy,
  TrendingUp,
  User2,
} from "lucide-react";
import { selectUserName } from "../store/selectors/userStats";
import { useAppSelector } from "../store/hooks";
import { useEffect } from "react";

const Hub = () => {
  const userName = useAppSelector(selectUserName) || "";
  useEffect(() => { }, [userName]);

  const cards = [
    {
      to: "/ml-introduction",
      title: "ML Journey",
      description:
        "Begin your machine learning adventure with interactive lessons, projects, and challenges designed to build a strong foundation.",
      icon: <BookOpen className="h-6 w-6 color-white" style={{ color: "white" }} />,
      image: "./assets/ML-journey.jpg",
    },
    {
      to: "/practice",
      title: "Practical Journey",
      description:
        "Sharpen your skills with hands-on exercises and quizzes. Practice makes mastery in the world of AI and data science.",
      icon: <Cpu className="h-6 w-6 color-white" style={{ color: "white" }} />,
      image: "./assets/practical.png",
    },
    {
      to: "/roadmap",
      title: "Learning Path",
      description:
        "Follow a structured learning path tailored for beginners and advanced learners, helping you stay on track with your goals.",
      icon: <Map className="h-6 w-6 color-white" style={{ color: "white" }} />,
      image: "./assets/roadmap.jpg",
    },
    {
      to: "/achievements",
      title: "Achievements",
      description:
        "Track your milestones and celebrate achievements. Unlock trophies and badges as you progress.",
      icon: <Trophy className="h-6 w-6 color-white" style={{ color: "white" }} />,
      image: "./assets/Reward.png",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "hsl(20,0%,85%)",
          height: "5vh",
          padding: "0 2vw",
          margin: "2vh 3vw 2vh 3vw",
          borderRadius: "20px 20px 20px 20px",
        }}
      >
        <img src="./assets/Bedo_logo.png" alt="Header" style={{ width: "5vw" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "1vw" }}>
          <Link to="/" className="font-medium hover:underline" style={{ color: "black" }}>
            Home
          </Link>
          <Link to="/ml-introduction" className="font-medium hover:underline" style={{ color: "black" }}>
            Programs
          </Link>
          <Link to="/hub" className="font-medium hover:underline" style={{ color: "black" }}>
            How to Use
          </Link>
        </div>
        {userName !== "" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5vw",
              fontWeight: "500",
              fontSize: "1rem",
              color: "black",
            }}
          >
            <User2 className="inline-block h-6 w-6 mr-2" style={{ color: "black" }} />
            {userName}
          </div>)}
      </div>

      <div className=" mx-auto  mb-12 bg-[hsl(20,0%,85%)]" style={{ width: "95%", borderRadius: "20px 20px 20px 20px", marginTop: "8vh", marginBottom: "4vh", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundImage: "url('./assets/ai.png')" }}>
        <div style={{ padding: "4rem" }}>

          <p className="mt-2 text-4xl text-white ">
            Welcome to
          </p>
          <h1 className="text-5xl font-bold text-white" >
            Audio Noise Removal
          </h1>
        </div>
        <div className="p-3 rounded-lg bg-[hsl(20,90%,58%)]" style={{display:"flex" , justifyContent:"center", width:"50vw",height:"100%" }}>

          <img
            src="./assets/trainer.png"
            alt="Diabetes Trainer Illustration"
            style={{ width: "65%", height: "auto", objectFit: "cover" }}
          />
        </div>

      </div>

      <h1 className="text-3xl font-bold mb-4 text-center text-[hsl(20,90%,58%)]">Programs</h1>
      {/* Cards Container */}
      <div
        className="flex justify-center gap-6 sm:gap-8 overflow-x-auto pb-2"
        style={{
          flexDirection: "column",
          margin: "0 auto",
          width: "95vw", // The container width controls how much space it takes on the screen
          whiteSpace: "nowrap", // Prevents wrapping of cards so they stay in one row
        }}
      >
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-around", flexWrap: "wrap", gap: "2vw" }}>

          <Link
            key={cards[0].to}
            to={cards[0].to}
            className="rounded-xl overflow-hidden bg-[hsl(20,0%,85%)] hover:bg-white shadow-2xl transition-all duration-300 border border-[hsl(20,0%,85%)] hover:border-[hsl(20,90%,58%)]"
            style={{
              display: "flex",
              flexDirection: "column",
              height: "50vh",
              width: "35vw", // Card width, can be adjusted as needed
              flexShrink: 0, // Prevent shrinking of cards during scroll
            }}
          >
            <div  >
              <img
                src={cards[0].image}
                alt={cards[0].title}
                style={{ width: "100%", height: "30vh", objectFit: "cover" }}
              />
            </div>
            {/* Content */}
            <div className="p-6" style={{ width: "30vw" }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 rounded-lg bg-[hsl(20,90%,58%)] text-black color-white">
                  {cards[0].icon}
                </div>
                <h2 className="text-xl font-semibold">{cards[0].title}</h2>
              </div>
              <p className="text-sm whitespace-normal break-words">                {cards[0].description}
              </p>
            </div>

          </Link>
          <Link
            key={cards[1].to}
            to={cards[1].to}
            className="rounded-xl overflow-hidden bg-[hsl(20,0%,85%)] hover:bg-white shadow-2xl transition-all duration-300 border border-[hsl(20,0%,85%)] hover:border-[hsl(20,90%,58%)]"
            style={{
              display: "flex",
              flexDirection: "column",
              height: "50vh",
              width: "35vw", // Card width, can be adjusted as needed
              flexShrink: 0, // Prevent shrinking of cards during scroll
            }}
          >
            <div>
              <img
                src={cards[1].image}
                alt={cards[1].title}
                style={{ width: "100%", height: "30vh", objectFit: "cover" }}
              />
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 rounded-lg bg-[hsl(20,90%,58%)] text-black color-white">
                  {cards[1].icon}
                </div>
                <h2 className="text-xl font-semibold">{cards[1].title}</h2>
              </div>
              <p className="text-sm whitespace-normal break-words">                {cards[1].description}
              </p>
            </div>
          </Link>
          <Link
            key={cards[2].to}
            to={cards[2].to}
            className="rounded-xl overflow-hidden bg-[hsl(20,0%,85%)] hover:bg-white shadow-2xl transition-all duration-300 border border-[hsl(20,0%,85%)] hover:border-[hsl(20,90%,58%)]"
            style={{
              display: "flex",
              flexDirection: "column",
              height: "50vh",
              width: "35vw", // Card width, can be adjusted as needed
              flexShrink: 0, // Prevent shrinking of cards during scroll
            }}
          >
            <div>
              <img
                src={cards[2].image}
                alt={cards[2].title}
                style={{ width: "100%", height: "30vh", objectFit: "cover" }}
              />
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 rounded-lg bg-[hsl(20,90%,58%)] text-black color-white">
                  {cards[2].icon}
                </div>
                <h2 className="text-xl font-semibold">{cards[2].title}</h2>
              </div>
              <p className="text-sm whitespace-normal break-words">                {cards[2].description}
              </p>
            </div>
          </Link>
          <Link
            key={cards[3].to}
            to={cards[3].to}
            className="rounded-xl overflow-hidden bg-[hsl(20,0%,85%)] hover:bg-white shadow-2xl transition-all duration-300 border border-[hsl(20,0%,85%)] hover:border-[hsl(20,90%,58%)]"
            style={{
              display: "flex",
              flexDirection: "column",
              height: "50vh",
              width: "35vw", // Card width, can be adjusted as needed
              flexShrink: 0, // Prevent shrinking of cards during scroll
            }}
          >
            <div>
              <img
                src={cards[3].image}
                alt={cards[3].title}
                style={{ width: "100%", height: "30vh", objectFit: "cover" }}
              />
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-3 rounded-lg bg-[hsl(20,90%,58%)] text-black color-white">
                  {cards[3].icon}
                </div>
                <h2 className="text-xl font-semibold">{cards[3].title}</h2>
              </div>
              <p className="text-sm whitespace-normal break-words">                {cards[3].description}
              </p>
            </div>
          </Link>
        </div>
        {/* {cards.map((card) => (
    <Link
      key={card.to}
      to={card.to}
      className="rounded-xl overflow-hidden bg-[hsl(20,0%,85%)] hover:bg-gray-700 shadow-2xl transition-all duration-300 border border-[hsl(20,0%,85%)] hover:border-[hsl(20,90%,58%)]"
      style={{
        display: "flex",
        flexDirection: "column",
        height: "50vh",
        // width: "20vw", // Card width, can be adjusted as needed
        flexShrink: 0, // Prevent shrinking of cards during scroll
      }}
    >
      <div>
        <img
          src={card.image}
          alt={card.title}
          style={{ width: "100%", height: "30vh", objectFit: "cover" }}
        />
      </div>

      <div className="p-6">
        <h2 className="text-xl font-semibold text-[hsl(20,90%,58%)]">{card.title}</h2>
        <p className="text-sm" style={{textOverflow: "ellipsis"}}>{card.description}</p>
      </div>
    </Link>
  ))} */}
      </div>
      {/* 
      <div style={{ marginTop: "8vh", padding: "2rem", marginBottom: "4vh", }}>

        <h1 className="text-2xl font-bold mb-4  text-[hsl(20,90%,58%)]">Diabetes trainer</h1>

        <div className=" mx-auto  mb-12 bg-[hsl(20,0%,85%)]" style={{ height: "15vh", borderRadius: "20px 20px 20px 20px", padding: "2rem" }}>
          <p className="mt-2 text-lg text-gray-500">
            Jump back into your learning journey. Choose a module below.
          </p>
        </div>
      </div> */}






    </div>
  );
};

export default Hub;
