import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { messageService } from '../services/messageService'
import './ChatBox.css'

export default function ChatBox({ otherUser }) {
  const { user } = useAuth()
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (!otherUser?.id) return
    let active = true
    setLoading(true)
    messageService.getConversation(otherUser.id)
      .then((data) => { if (active) setMessages(data) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [otherUser?.id])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (e) => {
    e.preventDefault()
    if (!text.trim() || !otherUser?.id) return
    setSending(true)
    try {
      const sent = await messageService.send({ receiverId: otherUser.id, message: text.trim() })
      setMessages((prev) => [...prev, sent])
      setText('')
    } finally {
      setSending(false)
    }
  }

  if (!otherUser) {
    return (
      <div className="chat-box chat-box--empty">
        <p>Choose someone from the directory to start a conversation.</p>
      </div>
    )
  }

  return (
    <div className="chat-box">
      <header className="chat-box__header">
        <div className="chat-box__avatar">{otherUser.name?.charAt(0) ?? '?'}</div>
        <h4>{otherUser.name}</h4>
      </header>

      <div className="chat-box__thread">
        {loading ? (
          <p className="chat-box__hint">Loading conversation...</p>
        ) : messages.length === 0 ? (
          <p className="chat-box__hint">No messages yet. Say hello.</p>
        ) : (
          messages.map((m) => {
            const isMine = m.senderId === user?.userId || m.senderId === user?.id
            return (
              <div key={m.id} className={`chat-box__bubble-row ${isMine ? 'chat-box__bubble-row--mine' : ''}`}>
                <div className={`chat-box__bubble ${isMine ? 'chat-box__bubble--mine' : ''}`}>
                  {m.message}
                  <span className="chat-box__time">
                    {new Date(m.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            )
          })
        )}
        <div ref={bottomRef} />
      </div>

      <form className="chat-box__form" onSubmit={handleSend}>
        <input
          className="chat-box__input"
          placeholder={`Message ${otherUser.name}...`}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="chat-box__send" type="submit" disabled={sending || !text.trim()}>
          Send
        </button>
      </form>
    </div>
  )
}
