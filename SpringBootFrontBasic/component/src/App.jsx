import { useState } from 'react'

function App() {
  const [message, setMessage] = useState("")

  const callApi = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/hello")
      const data = await response.text()
      setMessage(data)
    } catch (error) {
      console.error("API 호출 에러:", error)
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React → Spring Boot 테스트</h1>
      <button onClick={callApi}>API 요청 보내기</button>
      <p>응답: {message}</p>
    </div>
  )
}

export default App