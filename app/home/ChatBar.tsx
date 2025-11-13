import React from "react";

const toId = "hello"; // temp for line 15 (toId), means we can only send msgs to this user

function conversationUtil(id1: string, id2: string) {
    const ids = [id1, id2].sort();

    return ids[0] + "_" + ids[1];
}

interface Props {
    currentUser: string;
}

interface MessageDto {
  fromId: string;
  toId: string;
  message: string;
  timestamp: number;
}

export default function ChatBar(props: Props) {
    const conversationId = conversationUtil(toId, props.currentUser);
    const [text, setText] = React.useState<string>('');
    const [messages, setMessages] = React.useState<Array<MessageDto>>([]);

    async function loadConversations() {
        const httpRes = await fetch('/api/getConversations?conversationId=' + conversationId);
        const apiData = await httpRes.json(); // stock json parser
        console.log(apiData);
        setMessages(apiData.data);
    }

    React.useEffect(() => {
        loadConversations();
    }, []);

    async function send() {
        const messageDto = {
            message: text,
            toId: toId, //temp
        };
        console.log(messageDto);
        setText('');

        const httpSettings = {
            method: 'POST',
            body: JSON.stringify(messageDto),
        };

        const httpRes = await fetch ('/api/sendMessage', httpSettings);
        const apiData = await httpRes.json(); // stock json parser

        console.log(apiData);

        // refresh conversation list
        await loadConversations();
        }

    return (
    <div>
      <h2>Chat</h2>
      <div
        style={{
          height: 200,
          overflowY: 'auto',
          border: '1px solid gray',
          borderRadius: 5,
          padding: 10,
          background: 'gray'
        }}
      >

        {messages.map(message => (
          <div style={{ marginBottom: 10 }} key={message.timestamp}>
            <div style={{
              padding: 5,
              border: '1px white',
              borderRadius: 5,
              display: 'inline-block',
              background: message.fromId === props.currentUser ? '#9be097' : '#3b90eb',
            }}>

              <div> {message.message} </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <textarea
          style={{
            width: '100%',
            marginTop: '10px',
            minHeight: 80,
            padding: 10,
            boxSizing: 'border-box'
          }}
          value={text}
          onChange={e => setText(e.target.value)}
        />
      </div>

      <div>
        <button style={{ padding: 10 }} onClick={send}> Send </button>
      </div>
    </div>
  );
}