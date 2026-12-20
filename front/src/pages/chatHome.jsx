import { useState, useEffect, useRef } from "react";

import {
  BookOpen, Sun, Map,
  GraduationCap, Users,  MessageSquare, Plus,  Globe, Moon, Settings, CircleHelp, Lock,
  UserRound, Paperclip, Mic, Send, ArrowRight, MoreHorizontal, Menu,
  X, MapPin, Navigation, Loader2, LocateFixed, ExternalLink, Church,
  AlertCircle,
  Languages
} from "lucide-react";

import "./ChatHome.css";





// ========================================
// SUGGESTED TOPICS
// ========================================

const topics = [
  {
    title: "The Sabbath",
    question: "How do Adventists observe the Sabbath?",
    icon: Sun
  },
  {
    title: "Adventist Beliefs",
    question: "What do Seventh-day Adventists believe?",
    icon: BookOpen
  },
  {
    title: "Visit a Church",
    question: "Find a Seventh-day Adventist church near me.",
    icon: Map
  },
  {
    title: "Bible Study",
    question: "How can I join a Bible study or Sabbath School?",
    icon: GraduationCap
  },
  {
    title: "Ministries & Service",
    question: "How can I volunteer in a church ministry?",
    icon: Users
  },
  {
    title: "Prayer & Pastoral Care",
    question: "How can I request prayer or speak with a pastor?",
    icon: MessageSquare
  }
];


// ========================================
// API CONFIGURATION
// ========================================

// Set VITE_API_BASE_URL in your .env file.
// Example: VITE_API_BASE_URL=http://localhost:8000



const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";


// ========================================
// MAIN COMPONENT
// ========================================

export default function ChatHome() {

  const [message, setMessage] = useState("");
  const [conversationId, setConversationId] = useState(null);
  const [conversation, setConversation] = useState([]);

  const [darkMode, setDarkMode] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [language, setLanguage] = useState("English");

  const [showLanguage, setShowLanguage] = useState(false);

  const [loading, setLoading] = useState(false);

  const [locationStatus, setLocationStatus] = useState("idle");

  const [manualLocation, setManualLocation] = useState("");

  const [showManualLocation, setShowManualLocation] = useState(false);

  const messagesEndRef = useRef(null);

  const fileInputRef = useRef(null);


  // ========================================
  // AUTO SCROLL
  // ========================================

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [conversation, loading]);


  // ========================================
  // ADD MESSAGE
  // ========================================

  const addMessage = (role, text, extra = {}) => {

    const newMessage = {
      id: Date.now() + Math.random(),
      role,
      text,
      ...extra
    };

    setConversation(previous => [
      ...previous,
      newMessage
    ]);

  };


  // ========================================
  // NEW CONVERSATION
  // ========================================

  const newConversation = () => {

    setConversation([]);

    setMessage("");

    setLoading(false);

    setLocationStatus("idle");

    setShowManualLocation(false);

    setManualLocation("");

    setSidebarOpen(false);

  };


  // ========================================
  // GENERAL AI CHAT
  // ========================================

    const sendMessage = async (question) => {
    if (!question.trim() || loading) return;

    const userMessage = {
        id: Date.now(),
        role: "user",
        text: question,
    };

    setConversation((previous) => [...previous, userMessage]);
    setLoading(true);

    try {
        const response = await fetch(
        `${API_BASE_URL}/api/chat/`,
        {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            message: question,
            language: language,
            conversation_id: conversationId,
            }),
        }
        );

        const data = await response.json();

        if (!response.ok) {
        throw new Error(data.detail || "Unable to get AI response.");
        }

        if (data.conversation_id) {
        setConversationId(data.conversation_id);
        }

        setConversation((previous) => [
        ...previous,
        {
            id: Date.now() + 1,
            role: "assistant",
            text: data.response || data.answer,
            sources: data.sources || [],
        },
        ]);

    } catch (error) {
        console.error("Chat API Error:", error);

        setConversation((previous) => [
        ...previous,
        {
            id: Date.now() + 1,
            role: "assistant",
            text: error.message || "Something went wrong. Please try again.",
        },
        ]);

    } finally {
        setLoading(false);
    }
    };

  // ========================================
  // SELECT SUGGESTED TOPIC
  // ========================================

  const selectTopic = (topic) => {

    setSidebarOpen(false);

    if (topic.title === "Visit a Church") {

      addMessage(
        "user",
        "I would like to find a Seventh-day Adventist church near me."
      );

      addMessage(
        "assistant",
        "I'd be happy to help you find a nearby Seventh-day Adventist church. You can share your current location or enter a town or area manually.",
        {
          type: "location-request"
        }
      );

      return;

    }

    sendMessage(topic.question);

  };


  // ========================================
  // LOCATION PERMISSION
  // ========================================

  const requestLocation = () => {

    if (!navigator.geolocation) {

      addMessage(
        "assistant",
        "Your browser does not support location services. Please enter your location manually.",
        {
          type: "manual-location"
        }
      );

      return;

    }

    setLocationStatus("loading");

    addMessage(
      "assistant",
      "Requesting your current location..."
    );

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const latitude = position.coords.latitude;

        const longitude = position.coords.longitude;

        addMessage(
          "assistant",
          "Your location has been received. Searching for nearby Adventist churches..."
        );

        await searchNearbyChurches(latitude, longitude);

      },

      (error) => {

        setLocationStatus("error");

        let errorMessage =
          "Unable to access your location. Please enter your location manually.";

        if (error.code === 1) {

          errorMessage =
            "Location permission was denied. You can still find churches by entering your town or area.";

        }

        addMessage(
          "assistant",
          errorMessage,
          {
            type: "manual-location"
          }
        );

      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000
      }

    );

  };


  // ========================================
  // SEARCH NEARBY CHURCHES
  // ========================================

  const searchNearbyChurches = async (latitude, longitude) => {

    setLocationStatus("loading");

    setLoading(true);

    try {

      /*
        BACKEND ENDPOINT TO IMPLEMENT:

        POST /api/churches/nearby/

        Request:
        {
          "latitude": -6.7924,
          "longitude": 39.2083
        }

        Expected response:
        {
          "churches": [
            {
              "id": 1,
              "name": "Church Name",
              "address": "Church Address",
              "distance_km": 2.5,
              "latitude": -6.80,
              "longitude": 39.21,
              "phone": "Optional phone number"
            }
          ]
        }
      */

      const response = await fetch(
        `${API_BASE_URL}/api/churches/nearby/`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            latitude,
            longitude
          })
        }
      );

      if (!response.ok) {

        throw new Error("Church search service unavailable.");

      }

      const data = await response.json();

      const churches = data.churches || [];

      setLocationStatus("success");

      if (churches.length === 0) {

        addMessage(
          "assistant",
          "I couldn't find any verified Adventist churches near your location. Try entering a nearby town or area."
        );

        return;

      }

      addMessage(
        "assistant",
        `I found ${churches.length} nearby Adventist church(es). Here are the results:`,
        {
          type: "church-results",
          churches
        }
      );

    } catch (error) {

      setLocationStatus("error");

      addMessage(
        "assistant",
        "I received your location, but the church directory service is not currently available. Please try again later or enter your location manually."
      );

      console.error("Church search error:", error);

    } finally {

      setLoading(false);

    }

  };


  // ========================================
  // MANUAL LOCATION SEARCH
  // ========================================

  const searchManualLocation = async () => {

    if (!manualLocation.trim() || loading) return;

    const location = manualLocation.trim();

    addMessage(
      "user",
      `Find Adventist churches in ${location}.`
    );

    setManualLocation("");

    setShowManualLocation(false);

    setLoading(true);

    try {

      /*
        Expected backend endpoint:

        GET /api/churches/search/?location=Dar es Salaam

        Expected response:
        {
          "churches": [...]
        }
      */

      const response = await fetch(
        `${API_BASE_URL}/api/churches/search/?location=${encodeURIComponent(location)}`
      );

      if (!response.ok) {

        throw new Error("Church search unavailable.");

      }

      const data = await response.json();

      const churches = data.churches || [];

      if (churches.length === 0) {

        addMessage(
          "assistant",
          `No verified Adventist churches were found for ${location}. Try another nearby area.`
        );

      } else {

        addMessage(
          "assistant",
          `Here are the Adventist churches I found in ${location}:`,
          {
            type: "church-results",
            churches
          }
        );

      }

    } catch (error) {

      addMessage(
        "assistant",
        "The church directory is currently unavailable. Please try again later."
      );

      console.error(error);

    } finally {

      setLoading(false);

    }

  };


  // ========================================
  // CHURCH RESULT CARD
  // ========================================

  const ChurchResults = ({ churches }) => {

    return (

      <div className="church-results">

        {churches.map((church, index) => {

          const directionsUrl =
            `https://www.google.com/maps/dir/?api=1&destination=${church.latitude},${church.longitude}`;

          return (

            <div className="church-result-card" key={church.id || index}>

              <div className="church-result-icon">
                <Church size={22} />
              </div>

              <div className="church-result-info">

                <h4>{church.name}</h4>

                <p>
                  <MapPin size={14} />
                  {church.address || "Address unavailable"}
                </p>

                {church.distance_km != null && (

                  <span className="church-distance">
                    <Navigation size={13} />
                    {church.distance_km} km away
                  </span>

                )}

                {church.phone && (

                  <p className="church-phone">
                    {church.phone}
                  </p>

                )}

                {church.latitude != null &&
                  church.longitude != null && (

                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="church-directions"
                    >
                      Get Directions
                      <ExternalLink size={15} />
                    </a>

                )}

              </div>

            </div>

          );

        })}

      </div>

    );

  };


  // ========================================
  // MESSAGE COMPONENT
  // ========================================

  const MessageItem = ({ item }) => {

    return (

      <div className={`message-row ${item.role}`}>

        {item.role === "assistant" && (

          <div className="message-avatar">
            <BookOpen size={18} />
          </div>

        )}

        <div className="message-content">

          <div className="message-bubble">
            {item.text}
          </div>

          {item.type === "location-request" && (

            <div className="location-actions">

              <button
                className="location-primary-btn"
                onClick={requestLocation}
                disabled={locationStatus === "loading"}
              >

                <LocateFixed size={17} />

                Share My Location

              </button>

              <button
                className="location-secondary-btn"
                onClick={() => setShowManualLocation(true)}
              >

                <MapPin size={17} />

                Enter Location Manually

              </button>

            </div>

          )}

          {item.type === "manual-location" && (

            <div className="location-actions">

              <button
                className="location-secondary-btn"
                onClick={() => setShowManualLocation(true)}
              >
                <MapPin size={17} />
                Enter Your Location
              </button>

            </div>

          )}

          {item.type === "church-results" && (

            <ChurchResults churches={item.churches} />

          )}

        </div>

      </div>

    );

  };


  // ========================================
  // FILE ATTACHMENT
  // ========================================

  const handleFile = (event) => {

    const file = event.target.files?.[0];

    if (!file) return;

    addMessage(
      "user",
      `Attached file: ${file.name}`
    );

    // File upload API integration will be added later.

  };
  


 

  // ========================================
  // RENDER
  // ========================================

  return (

    <div className={`chat-app ${darkMode ? "dark-mode" : ""}`}>

      {/* ==================================
          SIDEBAR
      ================================== */}

      {sidebarOpen && (

        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />

      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="sidebar-brand">

          <div className="brand-icon">
            <BookOpen size={23} />
          </div>

          <div className="brand-text">
            <h3>ADVENTIST SMART ASSIST</h3>
            <span>Seventh-day Adventist</span>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>

        </div>


        <button
          className="new-conversation"
          onClick={newConversation}
        >
          <Plus size={18} />
          New conversation
        </button>


        {/* SIDEBAR TOPICS */}

        <div className="sidebar-topics">

          <h4>Suggested topics</h4>

          {topics.slice(0, 3).map((topic, index) => (

            <button
              className="sidebar-topic"
              key={index}
              onClick={() => selectTopic(topic)}
            >
              <MessageSquare size={16} />
              {topic.title}
            </button>

          ))}

        </div>


        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <button onClick={() => setDarkMode(!darkMode)}>
            <Moon size={17} />
            {darkMode ? "Light theme" : "Dark theme"}
          </button>

          <button>
            <Settings size={17} />
            Settings
          </button>

          <button>
            <CircleHelp size={17} />
            Help & support
          </button>

          <button>
            <Lock size={17} />
            Administrator portal
          </button>


          <div className="user-profile">

            <div className="user-avatar">
              <UserRound size={19} />
            </div>

            <div className="user-details">
              <strong>Guest visitor</strong>
              <span>Public access</span>
            </div>

            <MoreHorizontal size={19} />

          </div>

        </div>

      </aside>


      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <main className="chat-main">


        {/* HEADER */}

        <header className="chat-header">

          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={21} />
          </button>

          <div className="header-title">
            <span></span>
            SDA Community guide
          </div>

          <div className="header-actions">

            <div className="language-wrapper">

              <button
                className="language-button"
                onClick={() => setShowLanguage(!showLanguage)}
              >
                <Globe size={16} />
                {language}
                <span>⌄</span>
              </button>

              {showLanguage && (

                <div className="language-dropdown">

                  <button onClick={() => {
                    setLanguage("English");
                    setShowLanguage(false);
                  }}>
                    English
                  </button>

                  <button onClick={() => {
                    setLanguage("Kiswahili");
                    setShowLanguage(false);
                  }}>
                    Kiswahili
                  </button>

                </div>

              )}

            </div>

            

          </div>

        </header>


        {/* CHAT CONTENT */}

        <section className={`chat-content ${conversation.length > 0 ? "has-conversation" : ""}`}>

          {conversation.length === 0 ? (

            <>

              {/* WELCOME */}

              <div className="welcome-section">

                <div className="welcome-icon">
                  <BookOpen size={27} />
                </div>

                <div className="welcome-label">
                  <span></span>
                  SEVENTH-DAY ADVENTIST
                </div>

                <h1>
                  Welcome to Adventist Smart Assist
                </h1>

                <p>
                  Explore Adventist beliefs, Sabbath worship,
                  and ways to connect with your local church.
                </p>

              </div>


              {/* TOPIC CARDS */}

              <div className="topic-grid">

                {topics.map((topic, index) => {

                  const Icon = topic.icon;

                  return (

                    <button
                      className="topic-card"
                      key={index}
                      onClick={() => selectTopic(topic)}
                    >

                      <div className="topic-card-top">

                        <div className="topic-icon">
                          <Icon size={19} />
                        </div>

                        <ArrowRight size={16} />

                      </div>

                      <h3>{topic.title}</h3>

                      <p>{topic.question}</p>

                    </button>

                  );

                })}

              </div>


              <div className="chat-disclaimer">

                Illustrative information only. Verify important details
                with official church publications or your local congregation.

              </div>

            </>

          ) : (

            /* CONVERSATION VIEW */

            <div className="conversation-area">

              <div className="conversation-header">

                <div className="conversation-welcome-icon">
                  <BookOpen size={20} />
                </div>

                <div>
                  <h2>Adventist Smart Assist</h2>
                  <span>Your faith and knowledge companion</span>
                </div>

              </div>


              {conversation.map((item) => (

                <MessageItem
                  key={item.id}
                  item={item}
                />

              ))}


              {/* MANUAL LOCATION INPUT */}

              {showManualLocation && (

                <div className="manual-location-box">

                  <h4>Enter your location</h4>

                  <p>
                    Enter your city, town or area to find nearby churches.
                  </p>

                  <div className="manual-location-input">

                    <MapPin size={18} />

                    <input
                      type="text"
                      placeholder="e.g. Dar es Salaam, Tanzania"
                      value={manualLocation}
                      onChange={(e) => setManualLocation(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          searchManualLocation();
                        }
                      }}
                    />

                    <button
                      onClick={searchManualLocation}
                      disabled={!manualLocation.trim() || loading}
                    >
                      Search
                    </button>

                  </div>

                </div>

              )}


              {/* LOADING INDICATOR */}

              {loading && (

                <div className="loading-message">

                  <Loader2 size={18} className="loading-spinner" />

                  <span>Smart Assist is thinking...</span>

                </div>

              )}

              <div ref={messagesEndRef} />

            </div>

          )}

        </section>


        {/* ==================================
            CHAT INPUT
        ================================== */}

        <div className="chat-input-wrapper">

          <div className="chat-input-box">

            <textarea
              placeholder="Ask about Adventist beliefs or church life..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {

                if (e.key === "Enter" && !e.shiftKey) {

                  e.preventDefault();

                  sendMessage();

                }

              }}
            />

            <div className="input-toolbar">

              <div className="input-tools">

                <input
                  type="file"
                  ref={fileInputRef}
                  hidden
                  onChange={handleFile}
                />

                <button
                  title="Attach file"
                  onClick={() => fileInputRef.current.click()}
                >
                  <Paperclip size={19} />
                </button>

                <button title="Voice input">
                  <Mic size={19} />
                </button>

                <button className="input-language">
                  <Languages size={15} />
                  {language} ⌄
                </button>

              </div>

              <button
                className="send-button"
                onClick={() => sendMessage()}
                disabled={!message.trim() || loading}
              >
                <Send size={18} />
              </button>

            </div>

          </div>

          <p className="input-disclaimer">
            Local prototype. AI responses and church directory
            require backend connectivity.
          </p>

        </div>

      </main>

    </div>

  );

}