
function Sidebar({
  contacts,
  selectedContact,
  setSelectedContact,
  searchContact,
  setSearchContact,
  getLastMessage
}) {

  // Filter contacts using search
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(
      searchContact.toLowerCase()
    )
  );

  return (
    <div className="sidebar">

      <div className="sidebar-header">
        <h2>WhatsApp</h2>
        <span>💬</span>
      </div>

      <input
        type="text"
        placeholder="Search contacts..."
        value={searchContact}
        onChange={(e) => setSearchContact(e.target.value)}
        className="search-input"
      />

      <div className="contact-list">

        {filteredContacts.map(contact => (

          <div
            key={contact.id}
            className={`contact ${
              selectedContact === contact.id ? "active" : ""
            }`}
            onClick={() => setSelectedContact(contact.id)}
          >

            <div className="avatar">
              {contact.avatar}
              <span className={
                contact.online ? "online" : "offline"
              }></span>
            </div>

            <div className="contact-info">
              <h4>{contact.name}</h4>
              <p>{getLastMessage(contact.id)}</p>
            </div>

          </div>

        ))}

        {filteredContacts.length === 0 && (
          <p className="no-result">No contacts found</p>
        )}

      </div>

    </div>
  );
}

export default Sidebar;
