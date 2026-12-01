# Accessibility interview questions

Questions from the accessibility discussion, normalized for revision. Answers and code are kept in the [accessibility notes](../../SystemDesign/accessibility/README.md).

## Questions covered in the chat

1. What do WCAG levels A, AA and AAA mean, and which points should an app cover?
2. What is a screen reader?
3. What is ARIA, and why was it introduced when semantic HTML already existed?
4. What are examples of ARIA roles, properties and states?
5. How does describing an element with ARIA actually help accessibility?
6. What might a screen reader communicate for these roles, properties and states?
7. What is an ARIA live region?
8. How do you implement and compare assertive, polite and off live-region examples?
9. How do aria-live and roles differ when both can produce announcements?
10. What is focus management?
11. What keyboard controls and custom shortcuts should an app support?
12. What are skip links, and how do you implement them?
13. What are contrast and contrast ratio?

## Follow up practice

14. Why is a native button preferable to a div with role="button"?
15. What is the difference between aria-label, aria-labelledby and aria-describedby?
16. Does aria-disabled prevent clicks automatically?
17. How do aria-expanded and the visual panel state stay synchronized?
18. Does aria-live="off" mean a screen reader cannot read the content?
19. How do role="status" and role="alert" differ?
20. What does aria-atomic do?
21. Why should a live region exist before its text changes?
22. Why can automated accessibility checks not prove WCAG conformance?
23. How would you test a complete app using a keyboard and screen reader?
24. How should focus behave when a modal opens and closes?
25. What do tabindex values 0 and -1 do, and why avoid positive values?
26. What accessibility options are required for character-only shortcuts?
27. How would you test that a skip link moves focus rather than only scrolling?
28. What are the AA and AAA text contrast thresholds, and how does non-text contrast differ?
