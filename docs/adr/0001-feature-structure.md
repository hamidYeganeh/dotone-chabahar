# Feature structure

Accepted for the rider app.

Routes in src/app own URLs, metadata and HTTP handling. Feature views compose sections. Sections bind feature state and arrange widgets, forms and smaller components. Forms own validation and submission. Keep schemas and field-specific types alongside their form. Shared controls and navigation transitions belong in the component kit and common components respectively.

Follow auth and home when adding a section. Group its implementation and related files in a named folder. Keep static data, lifecycle rules and store subscriptions outside presentation components. Expose data and views through the public index of each feature. App routes consume that public API. Load infrequent, heavy views at their entry points. Keep the map mounted while trip panels transition.

Use the root Animate UI page transition for navigation and a local keyed transition for steps that share a URL. Respect reduced motion and scope timers to the component that displays the changing value.
