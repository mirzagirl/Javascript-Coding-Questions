# WebSocket interview answers

Short answer cues for the [17 practice questions](../Questions/SystemDesign/websockets.md). Explain the reasoning and trade-offs, rather than memorizing the sentences.

## Basics

### 1 What is a WebSocket

A protocol for two-way communication over a persistent connection. Client and server can send messages independently.

### 2 How is WebSocket different from normal HTTP requests

Normal HTTP uses request and response interactions; WebSocket supports ongoing message exchanges without a separate HTTP request for each message. HTTP can also stream responses.

### 3 When would you use WebSockets

Chat, collaborative editing, live games and other applications needing frequent two-way updates. Infrequent updates may not justify persistent-connection complexity.

### 4 How is a WebSocket connection established

Explain the handshake. The classic HTTP/1.1 flow requests an upgrade and accepts it with 101 Switching Protocols; this is not the handshake used for every HTTP version.

### 5 What is the difference between insecure and secure WebSocket URLs

wss:// protects the connection with TLS; ws:// does not. Encryption does not replace application authorization.

## Frontend implementation

### 6 What are the main browser WebSocket events

open, message, error and close. Handle incoming messages, failures and connection cleanup.

### 7 How do you know when it is safe to send a message

Check that readyState is OPEN. The states are CONNECTING, OPEN, CLOSING and CLOSED.

### 8 What happens if the internet disconnects

Detect loss and retry with capped exponential backoff plus jitter: progressively longer waits with randomness. Native WebSocket does not reconnect automatically. Restore subscriptions and recover state after reconnecting.

### 9 How do you prevent duplicate connections in React

Manage the connection in an effect or a shared connection owner. Avoid creating it on every render; remove listeners, close owned connections and cancel retry timers during cleanup.

### 10 What if messages arrive faster than the UI can process them

Use bounded queues, batching and server-side flow controls; combine or drop replaceable updates where valid. Backpressure means slowing the producer when the consumer cannot keep up. Traditional browser WebSocket has no automatic incoming backpressure; bufferedAmount concerns queued outgoing bytes.

## Reliability and system design

### 11 How do you detect a dead connection

Use heartbeats and timeouts. WebSocket defines ping and pong control frames, but browser JavaScript does not directly expose sending them; applications can define their own heartbeat messages.

### 12 Does sending a message guarantee that the application received it

No. Use application acknowledgements, message IDs, retries and deduplication for important operations. Ordered delivery within a live connection is not durable application processing or recovery across reconnects.

### 13 How do you recover messages missed during disconnection

Keep a last-seen event or sequence ID and request replay from retained history. If replay is unavailable, fetch a fresh snapshot and resume updates consistently.

### 14 How do you secure WebSocket communication

Use TLS, authenticate users, authorize subscriptions and actions, check allowed browser origins, validate messages and limit message size and rate. Do not treat the Origin header as authentication.

### 15 How do you scale across multiple servers

Each connection is attached to a server. Share relevant events through a broker or pub/sub system so users on different servers receive updates. Plan connection limits, graceful shutdowns and reconnect storms.

## Comparisons

### 16 WebSocket versus polling versus SSE

Polling makes repeated HTTP requests; SSE streams text events from server to browser over HTTP; WebSocket carries messages both ways. Choose based on direction, update frequency and operational complexity. See the SSE example linked below.

### 17 Is Socket.IO the same as WebSocket

No. Socket.IO is a separate library and protocol that can use WebSocket as a transport. It adds higher-level features, but delivery and recovery guarantees still need deliberate design.

## Scenario practice

Two users edit the same issue in a Jira-like application. Explain subscriptions, authorization, event IDs and replay, deduplication, and recovery from a snapshot. Conflict handling needs an explicit application policy; WebSocket does not decide which edit wins.

## Related notes

- [SSE definition and food delivery example](server-sent-events.md)
- [All System Design questions](../Questions/SystemDesign/README.md)

## References

- [WebSocket protocol](https://www.rfc-editor.org/rfc/rfc6455.html)
- [Browser WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
- [Writing WebSocket client applications](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API/Writing_WebSocket_client_applications)
- [Socket.IO introduction](https://socket.io/docs/v4/)
