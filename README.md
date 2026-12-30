# QueueTrace

Simulate CPU scheduling and compare waiting times across three algorithms.

![Example screen](preview.png)

## Run locally

Download and extract this repository. Open `index.html` in a modern browser. No build step, server, API key or internet connection is needed. Inputs stay in the current tab.

## Scheduling rules

Enter arrival and CPU burst in integer ticks. Switch between first-come first-served, non-preemptive shortest job first, and round robin. Ties preserve arrival and input order. At a quantum boundary new arrivals join before the running job is requeued.

Turnaround = finish − arrival. Waiting = turnaround − burst. This single-core model omits I/O and context-switch time. Horizontal scrolling keeps long traces readable.

## Implementation

Vanilla JavaScript, semantic HTML and responsive CSS. The UI lives in `index.html`, the calculations and rendering in `app.js`, and the layout in `style.css`.

## Browser tests

With Python 3.10+ installed, run these commands from the project folder.

```sh
python -m pip install playwright
python -m playwright install chromium
python test_app.py
```

The tests use a local file URL and check example results, edge cases and mobile layout. Set the optional `CHROMIUM` environment variable to use an existing Chromium executable.
