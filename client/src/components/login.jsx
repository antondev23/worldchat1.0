export function Login() {
    return (
        <div className="login">
            <h1>Inicia el chat</h1>
            <input type="text" placeholder="Ingresa tu nombre" />
            <button onClick={() => {
                window.location.href = "/worldchat"
            }}>Login</button>
            
        </div>

    )
}
