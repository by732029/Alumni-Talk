import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import AppLayout from '../components/AppLayout'
import ChatBox from '../components/ChatBox'
import { userService } from '../services/userService'
import './Messages.css'

const CONTACTS_KEY = 'alumniTalk.contacts'

function loadContacts() {
  try {
    return JSON.parse(localStorage.getItem(CONTACTS_KEY)) || []
  } catch {
    return []
  }
}

function saveContact(contact) {
  const existing = loadContacts().filter((c) => c.id !== contact.id)
  const updated = [contact, ...existing].slice(0, 20)
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(updated))
  return updated
}

export default function Messages() {
  const [searchParams] = useSearchParams()
  const toId = searchParams.get('to')

  const [contacts, setContacts] = useState(loadContacts())
  const [activeUser, setActiveUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!toId) return
    setLoading(true)
    userService.getById(toId)
      .then((data) => {
        setActiveUser(data)
        setContacts(saveContact({ id: data.id, name: data.name, role: data.role, graduationYear: data.graduationYear }))
      })
      .finally(() => setLoading(false))
  }, [toId])

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <h1>Messages</h1>
          <p>Direct conversations with students and alumni.</p>
        </div>
      </div>

      <div className="messages-page">
        <aside className="messages-page__contacts">
          <h4>Conversations</h4>
          {contacts.length === 0 ? (
            <p className="messages-page__empty-contacts">
              Message someone from the alumni or student directory to start a conversation.
            </p>
          ) : (
            <ul>
              {contacts.map((c) => (
                <li key={c.id}>
                  <button
                    className={`messages-page__contact ${activeUser?.id === c.id ? 'messages-page__contact--active' : ''}`}
                    onClick={() => setActiveUser(c)}
                  >
                    <span className="messages-page__contact-avatar">{c.name?.charAt(0)}</span>
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <div className="messages-page__chat">
          {loading ? (
            <div className="chat-box chat-box--empty"><p>Loading conversation...</p></div>
          ) : (
            <ChatBox otherUser={activeUser} />
          )}
        </div>
      </div>
    </AppLayout>
  )
}
