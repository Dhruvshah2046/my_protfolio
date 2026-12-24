import telegramArticles from "./telegram-articles.json";

const featuredArticles = [
  {
    slug: "building-trafix-with-edge-ai",
    title: "Building Trafix with Edge AI",
    description: "A look at how Trafix combines YOLOv8, Raspberry Pi and MQTT to explore demand-responsive traffic signals.",
    topic: "Computer vision",
    project: "trafix",
    sections: [
      { title: "The problem with fixed timing", body: "A timer-based traffic signal gives each direction a predetermined interval. Traffic demand can change throughout the day, so a quiet approach may receive time while another approach has a queue. Trafix explores using observed vehicle demand as an input to signal timing." },
      { title: "Detecting vehicles near the intersection", body: "Trafix uses YOLOv8 to identify vehicles in video frames. Detection results provide a way to count vehicles by approach and distinguish categories such as cars, buses and trucks. The counts can be combined with their positions to estimate demand for each direction." },
      { title: "Why use a Raspberry Pi?", body: "Processing video on a Raspberry Pi keeps the vision workload near the camera. The controller can work with compact measurements instead of sending every frame to a remote service. The hardware still has limited compute, so model size and frame processing rate matter." },
      { title: "Connecting vision to timing", body: "MQTT carries telemetry between the vision component and the signal controller. The timing logic can use the demand scores to adjust green intervals. A real deployment would also need validated safety constraints and extensive testing before any signal behavior changed." },
    ],
  },
  {
    slug: "building-sync-with-graphql",
    title: "Building a Collaborative Project Board with GraphQL",
    description: "Explore the data flow behind Sync, a TypeScript project management app using GraphQL, PostgreSQL and live updates.",
    topic: "Full-stack development",
    project: "sync-management",
    sections: [
      { title: "One workspace, several views", body: "Sync brings Kanban boards, sprint planning and roadmaps into a shared workspace. These views represent the same projects and tasks at different levels of detail. Keeping them connected makes a status change visible wherever the task appears." },
      { title: "Typing the frontend", body: "The frontend uses TypeScript to describe tasks, assignments and other entities. GraphQL queries select the fields each view needs. Shared schema definitions help keep the shape of the data consistent as components change." },
      { title: "Updating connected sessions", body: "GraphQL subscriptions over WebSockets deliver changes to connected clients. When a task moves between columns, other sessions can receive the updated state. This makes collaboration feel immediate without asking everyone to refresh the board." },
      { title: "Modeling the data", body: "PostgreSQL stores related entities such as projects, sprints, tasks and comments. A relational model makes those relationships explicit. The API connects the data model to the views so the interface can request the information it needs." },
    ],
  },
  {
    slug: "virtual-painter-with-mediapipe",
    title: "Creating a Virtual Painter with MediaPipe",
    description: "How a webcam, MediaPipe hand landmarks and OpenCV work together in a contactless drawing canvas.",
    topic: "Python and vision",
    project: "virtual-painter",
    sections: [
      { title: "Turning a webcam into a canvas", body: "Virtual Painter overlays a drawing layer on a live webcam feed. The user moves an index fingertip to draw without a stylus. Keeping the drawing layer separate from the camera frame lets the application preserve strokes as the background changes." },
      { title: "Tracking the fingertip", body: "MediaPipe Hands identifies landmarks on the hand, including the index and middle fingertips. The application uses their positions to distinguish drawing from selection gestures. Smoothing successive positions can reduce visible jitter in a stroke." },
      { title: "Rendering with OpenCV", body: "OpenCV handles camera frames and drawing operations. The application draws a line between consecutive fingertip positions on a separate canvas, then composites the canvas over the live frame. Connecting positions produces more continuous strokes." },
      { title: "Adding controls and exports", body: "A palette provides color selection, and an eraser clears a region of the drawing layer. Saving the canvas as a transparent image preserves the artwork independently of the camera background. A composite image can include both layers." },
    ],
  },
  {
    slug: "cinematic-web-with-threejs",
    title: "Creating a Cinematic Web Experience with Three.js",
    description: "A breakdown of the Three.js, GSAP and shader techniques behind the Roronoa Zoro interactive web experience.",
    topic: "Creative development",
    project: "zoro-legend",
    sections: [
      { title: "Planning the scene", body: "The Roronoa Zoro experience uses a dark visual direction and a 3D scene to tell a character-inspired story. Three.js provides the scene, camera and rendering tools. The composition gives the model room while keeping the story text readable." },
      { title: "Choreographing movement", body: "GSAP coordinates transitions as the visitor moves through the experience. Scroll-driven timelines can connect a section reveal to camera or object movement. Timing matters because the text and scene need to remain legible throughout the transition." },
      { title: "Working with shaders", body: "GLSL shaders offer control over how surfaces appear in the rendered scene. Their effects can support the dark atmosphere and help distinguish materials. Each effect needs to be considered alongside the cost of rendering it on different devices." },
      { title: "Connecting story and interaction", body: "The experience combines 3D interaction with text and motion. Keeping navigation and key information in ordinary page elements gives visitors a way to follow the story even when rendering capabilities vary." },
    ],
  },
];

export const articles = [...telegramArticles, ...featuredArticles];
