import { useState, useEffect } from 'react'

import '@chatscope/chat-ui-kit-styles/dist/default/styles.min.css';
import {
  MainContainer,
  ChatContainer,
  ConversationHeader,
  Avatar,
  MessageList,
  Message,
  MessageInput,
  TypingIndicator
} from "@chatscope/chat-ui-kit-react";


export default function Chat() {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false);

  async function handleSend(text) {

    //display question
    const questionMessage = {
      message: text,
      direction: "outgoing",
    }
    setMessages(prev => [...prev, questionMessage]);

    //display answer
    setIsTyping(true)
    fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer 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",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{
            role: "user",
            content: text
          }]
      })
    })
    .then(response => {
      return response.json();
    })
    .then(async(data) => {

      //display answer from LLM
      const replyMessage = {
        //based on response data structure
        message: data.choices[0].message.content,
        direction: "incoming",
      }
      setMessages(prev => [...prev, replyMessage]);

      setIsTyping(false);      
    })
  }

  return (
    <div style={{ position: "relative", height: "500px" }}>
      <MainContainer>
        <ChatContainer>
          <ConversationHeader>
              <Avatar src="https://chatscope.io/storybook/react/assets/eliot-JNkqSAth.svg" />
              <ConversationHeader.Content userName={'Bihlal'} />
          </ConversationHeader>
          <MessageList
            typingIndicator={ isTyping ? <TypingIndicator content="Waiting for reply..." /> : null}
          >
            {messages.map((msg, index) => (
              <Message key={index} model={msg} />
            ))}
          </MessageList>

          <MessageInput 
            placeholder="Type message here" 
            attachButton={false} 
            onSend={handleSend}
          />
        </ChatContainer>
      </MainContainer>
    </div>
  )
}
