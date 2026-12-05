import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { CartContext } from "./CartContext";
import { API_URL } from "../lib/api";

const API = API_URL;

const StylistChat = () => {
  const { AddToCart } = useContext(CartContext);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your TrendzWear stylist. Tell me the occasion and your budget, and I'll suggest an outfit.",
    },
  ]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const next = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      // skip the greeting, send only the last few messages
      const history = next.slice(1).slice(-8).map((m) => ({ role: m.role, content: m.text }));
      const res = await axios.post(`${API}/ai/stylist`, { messages: history }, { withCredentials: true });
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: res.data.reply, products: res.data.products, total: res.data.total },
      ]);
    } catch (error) {
      if (error.response?.status === 401) {
        toast.info("Please log in to chat with the stylist");
        setTimeout(() => { window.location.href = "/Login"; }, 1200);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", text: "Sorry, I couldn't answer that right now. Please try again." },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
       <div className="text-white">
         <button
          onClick={() => setOpen(true)}
          className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-green-900  text-green-50 font-bold rounded-full px-4 py-3 shadow-xl hover:bg-green-800"
        >
          <span className="material-symbols-outlined !text-xl text-accent">auto_awesome</span>
          Stylist
        </button>
       </div>
      )}

      {open && (
        <div className="fixed bottom-4 right-4 z-50 w-88 max-w-[calc(100vw-2rem)] h-130 max-h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-green-900 text-green-50 px-4 py-3 font-bold flex justify-between items-center">
            <span>✨ Trendz Stylist</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3 bg-stone-50">
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.role === "user" ? "self-end max-w-[85%]" : "self-start max-w-[95%]"}
              >
                <div
                  className={
                    m.role === "user"
                      ? "bg-green-800 text-green-50 rounded-2xl rounded-br-sm px-3 py-2 text-sm"
                      : "bg-white border border-gray-200 rounded-2xl rounded-bl-sm px-3 py-2 text-sm"
                  }
                >
                  {m.text}
                </div>

                {m.products?.length > 0 && (
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {m.products.map((p) => (
                      <div key={p._id} className="bg-green-50 rounded-lg p-2 text-xs">
                        <img src={p.image} alt={p.name} className="w-full h-24 object-contain bg-white rounded" />
                        <div className="font-bold mt-1">{p.name}</div>
                        <div>Price: {p.price}</div>
                        <button
                          onClick={() => AddToCart(p)}
                          className="mt-1 w-full bg-green-800 text-green-50 rounded py-1 font-bold"
                        >
                          Add to Cart
                        </button>
                      </div>
                    ))}
                    <div className="col-span-2 text-xs font-bold">Total: {m.total}</div>
                  </div>
                )}
              </div>
            ))}
            {loading && <div className="self-start text-sm text-gray-500">Stylist is thinking…</div>}
            <div ref={bottomRef} />
          </div>

          <div className="flex gap-2 p-3 border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask the stylist…"
              maxLength={300}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              onClick={send}
              disabled={loading}
              className="bg-green-900 text-green-50 font-bold rounded-lg px-4 text-sm disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default StylistChat;