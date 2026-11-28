# WebSocket interview questions

Practice aloud without reading the answers. These are general frontend interview questions, not a verified question list from any particular company.

## Basics

1. What is a WebSocket?
2. How is WebSocket different from normal HTTP requests?
3. When would you use WebSockets?
4. How is a WebSocket connection established?
5. What is the difference between ws:// and wss://?

## Frontend implementation

6. What are the main browser WebSocket events?
7. How do you know when it is safe to send a message?
8. What happens if the internet disconnects?
9. How do you prevent duplicate connections in React?
10. What if messages arrive faster than the UI can process them?

## Reliability and system design

11. How do you detect a dead connection?
12. Does sending a message guarantee that the application received it?
13. How do you recover messages missed during disconnection?
14. How do you secure WebSocket communication?
15. How do you scale across multiple servers?

## Comparisons

16. WebSocket versus polling versus SSE—which would you choose?
17. Is Socket.IO the same as WebSocket?

## Scenario practice

Two users edit the same issue in a Jira-like application. How would you deliver updates, reconnect safely and resolve conflicting edits?

## Answer notes

- [WebSocket answer cues](../../SystemDesign/websockets.md)
- [SSE definition and food delivery example](../../SystemDesign/server-sent-events.md)
