# Server sent events and a food delivery example

Server-sent events, or SSE, let a server stream text events to a browser over an open HTTP response. The browser starts the connection; subsequent application updates travel from server to browser.

Memory rule: SSE is a live announcement channel, not a two-way conversation.

## Real life example

Imagine a food delivery tracking page:

1. The browser opens a connection to receive events for your order.
2. The server sends Order accepted.
3. When the restaurant updates the order, the server sends Preparing.
4. When the rider collects it, the server sends Out for delivery.
5. The browser updates the status without repeatedly asking for it.

If you cancel the order, the browser sends a separate HTTP request, such as POST to a cancellation endpoint. The cancellation action does not travel through EventSource.

## Browser code

This illustrative snippet requires a real backend streaming endpoint; opening the HTML alone will not create one.

```html
<p id="orderStatus">Waiting for updates...</p>

<script>
  const statusElement = document.querySelector("#orderStatus");
  const stream = new EventSource("/orders/42/events");

  stream.addEventListener("order-status", (event) => {
    const update = JSON.parse(event.data);
    statusElement.textContent = update.status;
  });

  // Call stream.close() when this component or page no longer needs updates.
</script>
```

For production, validate the incoming payload and handle connection status in the UI.

## What the backend sends

The response uses Content-Type: text/event-stream and stays open. A named event can look like this:

```text
id: 17
event: order-status
data: {"status":"Out for delivery"}

```

The final blank line ends that event. A later status is another event in the same response.

## Reconnecting

EventSource normally reconnects after a recoverable disconnection. An event ID can be sent back in Last-Event-ID when reconnecting. The server must implement history retention and replay; automatic reconnection alone does not guarantee recovery of missed updates.

## SSE versus WebSocket

| Feature | SSE through EventSource | WebSocket |
| --- | --- | --- |
| Update direction | Server to browser | Both directions |
| Connection | Streaming HTTP response | Persistent message connection |
| Application data | UTF-8 text, often JSON | Text or binary |
| Native reconnection | Normally automatic | Application must implement it |
| Example | Order status announcements | Interactive two-way collaboration |

A food delivery application could choose SSE for status announcements and normal HTTP requests for user actions. That is an example design, not a claim about any named company's implementation.

## Related interview questions

- [WebSocket questions](../Questions/SystemDesign/websockets.md)
- [WebSocket answer cues](websockets.md)

## References

- [WHATWG server-sent events standard](https://html.spec.whatwg.org/multipage/server-sent-events.html)
- [MDN using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
