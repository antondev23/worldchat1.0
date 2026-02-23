import { Chats } from "../components/chats";
import { ChatBox } from "../components/chatbox";
export function WorldChat() {
    return (
        <div className="world-chat">
            <h1>Bienvenido a WorldChat</h1>
            <div className="chat-container">
                <Chats />
                <ChatBox />
            </div>
        </div>

    )
}