import { useState, useEffect } from "react";
import { Send, MessageSquare, X, Bot } from "lucide-react";
import "./index.css";

const PEXELS_API_KEY = "h8CPzg4uUMLF64WIqddXBobxq6g2ZkqCJi6Ne2ajKcsyMY14HzWwILzg";

const getPlaceImage = async (placeName) => {
  try {
    const response = await fetch(
      `https://api.pexels.com/v1/search?query=${placeName}&per_page=1`,
      {
        headers: {
          Authorization: PEXELS_API_KEY,
        },
      }
    );

    const data = await response.json();

    return (
      data.photos?.[0]?.src?.large ||
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg"
    );
  } catch (error) {
    console.log(error);

    return "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg";
  }
};

const PlaceImage = ({ placeName }) => {
  const [imgSrc, setImgSrc] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchImg = async () => {
      const src = await getPlaceImage(placeName);
      if (isMounted) {
        setImgSrc(src);
      }
    };
    fetchImg();
    return () => {
      isMounted = false;
    };
  }, [placeName]);

  if (!imgSrc) {
    return <div className="travel-image" style={{ backgroundColor: "#e0e0e0", height: "200px" }}></div>;
  }

  return (
    <img
      src={imgSrc}
      alt={placeName}
      className="travel-image"
      onError={(e) => {
        e.target.src = "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg";
      }}
    />
  );
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello 👋 Ready for an adventure?",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch(
        "http://127.0.0.1:5678/webhook/travel-chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message,
          }),
        }
      );

      const data = await response.json();

      const botMessage = {
        sender: "bot",
        data: data,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Error connecting to AI server",
        },
      ]);
    }

    setMessage("");
  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          className="chat-toggle"
          onClick={() => setOpen(true)}
        >
          <MessageSquare size={30} color="white" />
        </button>
      )}

      {/* Chat Panel */}
      <div className={`chat-container ${open ? "open" : ""}`}>
        <div className="chat-header">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Bot size={24} color="white" />
            <span>Explorer AI Assistant</span>
          </div>
          <button className="close-chat" onClick={() => setOpen(false)}>
            <X size={24} color="white" />
          </button>
        </div>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} style={{ display: "flex", flexDirection: "column" }}>
              {msg.sender === "user" ? (
                <div className="message user-message">
                  {msg.text}
                </div>
              ) : (
                <div className="message bot-message">
                  {msg.text && <p>{msg.text}</p>}

                  {msg.data?.type === "chat" && (
                    <p>{msg.data.message}</p>
                  )}

                  {msg.data?.type === "travel" && (
                    <>
                      {msg.data?.title && <h2>{msg.data.title}</h2>}

                      {msg.data?.intro && <p>{msg.data.intro}</p>}

                      {msg.data?.places?.map((place, i) => (
                        <div key={i} className="travel-card">
                          <PlaceImage placeName={place.name} />

                          <h3>{place.name}</h3>

                          <p>{place.description}</p>

                          <p>⭐ {place.rating}</p>

                          <p>🗓️ {place.bestTime}</p>

                          <a href={place.maps} target="_blank" rel="noreferrer">
                            Open Maps
                          </a>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Ask anything..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />

          <button onClick={sendMessage} title="Send Message">
            <Send size={24} />
          </button>
        </div>
      </div>
    </>
  );
};

export default ChatBot;