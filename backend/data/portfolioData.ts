import type { PortfolioPayload } from '../../shared/portfolio.ts';

export const PORTFOLIO_DATA: PortfolioPayload = {
  profile: {
    name: 'Keerthi G',
    brandWordmark: 'Keerthi.',
    role: 'Full Stack Software Engineer',
    rotatingRoles: [
      'Full Stack Developer',
      'Java & Spring Boot Engineer',
      'React & TypeScript Builder',
      'NLP & ML Developer',
    ],
    location: 'Karnataka, India',
    email: 'keerthiganekal02@gmail.com',
    phone: '+91 6361746842',
    linkedin: 'https://www.linkedin.com/in/keerthi-ganekal',
    github: 'https://github.com/Keerthig002',
    resumeUrl: '/assets/aistudio/Keerthi_resume__2__ef1d9de2.pdf',
    portraitPrimary: '/assets/aistudio/profile_cutout_refined.png',
    portraitFallback: '/frontend/assets/images/keerthi_original_waist_up_1797610820390.jpg',
    headline: 'Engineering reliable full-stack systems from API to interface.',
    summary:
      'Computer Science graduate (B.E., 2026) and Full Stack Developer Intern building end-to-end web applications with Java, Spring Boot, React.js, TypeScript, REST APIs, and relational SQL databases.',
    aboutExtended:
      'I specialize in translating complex multi-role workflows into clean, maintainable full-stack architectures. From JWT-secured Spring Boot microservices and Razorpay checkout flows to NLP-powered machine learning APIs, I focus on writing predictable backend logic paired with responsive, accessible user interfaces.',
  },

  workflowSteps: [
    {
      id: 'design',
      stepNumber: '01',
      title: 'Database & Domain Modeling',
      subtitle: 'Schema normalization & entity relationships',
      description:
        'Start by mapping user roles, relational constraints, and indexing strategies in MySQL or PostgreSQL so queries remain fast as catalog and order tables grow.',
      tools: ['MySQL', 'PostgreSQL', 'ER Modeling', 'Query Optimization'],
    },
    {
      id: 'backend',
      stepNumber: '02',
      title: 'REST API & Security Layer',
      subtitle: 'Stateless JWT RBAC & clean controllers',
      description:
        'Build modular Spring Boot or Flask REST endpoints protected by JWT role-based access control, request validation, and predictable HTTP error handling.',
      tools: ['Java', 'Spring Boot', 'Hibernate / JPA', 'JWT Auth', 'Flask'],
    },
    {
      id: 'frontend',
      stepNumber: '03',
      title: 'Interactive Client Interfaces',
      subtitle: 'Type-safe React components & Tailwind CSS',
      description:
        'Deliver responsive, accessible interfaces in React and TypeScript with smooth state transitions, payment gateway integration, and intuitive role-specific views.',
      tools: ['React.js', 'TypeScript', 'Tailwind CSS', 'Razorpay SDK'],
    },
    {
      id: 'quality',
      stepNumber: '04',
      title: 'Debugging, Testing & Delivery',
      subtitle: 'SDLC collaboration & reliable releases',
      description:
        'Verify edge cases across API payloads, preprocessing pipelines, and runtime transactions with structured debugging and Git version control.',
      tools: ['Git & GitHub', 'Maven', 'Scikit-learn', 'SDLC'],
    },
  ],

  keyMetrics: [
    { value: '03', label: 'Flagship Full-Stack & ML Systems' },
    { value: '9 Mos', label: 'Full Stack Internship Experience' },
    { value: '8.2 / 10', label: 'B.E. Computer Science CGPA' },
    { value: '4+', label: 'Core Stacks Shipped to GitHub' },
  ],

  codePreviews: [
    {
      id: 'bitezy-api',
      label: 'Bitezy API',
      filename: 'OrderController.java',
      stack: 'Java · Spring Boot · JWT RBAC',
      snippet: `@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

  private final OrderService orderService;

  @PostMapping("/checkout")
  @PreAuthorize("hasRole('CUSTOMER')")
  public ResponseEntity<OrderResponse> placeOrder(
      @Valid @RequestBody CheckoutRequest request,
      Authentication auth) {
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(orderService.createVerifiedOrder(request, auth.getName()));
  }
}`,
    },
    {
      id: 'bitezy-ui',
      label: 'Client UI',
      filename: 'CheckoutFlow.tsx',
      stack: 'React · TypeScript · Razorpay',
      snippet: `export function useOrderCheckout() {
  const [status, setStatus] = useState<CheckoutState>('idle');

  const initiatePayment = async (orderId: string, amount: number) => {
    setStatus('processing');
    const session = await api.post('/payments/razorpay-order', { orderId });
    return openRazorpayGateway({
      key: session.publicKey,
      amount: amount * 100,
      order_id: session.gatewayOrderId,
      handler: () => setStatus('confirmed'),
    });
  };

  return { status, initiatePayment };
}`,
    },
    {
      id: 'spamshield-ml',
      label: 'SpamShield ML',
      filename: 'classifier.py',
      stack: 'Python · Scikit-learn · Flask NLP',
      snippet: `def analyze_comment(raw_text: str) -> dict:
    cleaned = preprocess_nlp_tokens(raw_text)
    features = tfidf_vectorizer.transform([cleaned])

    is_spam = bool(svm_spam_model.predict(features)[0])
    sentiment = nb_sentiment_model.predict(features)[0]

    return {
        "classification": "Spam" if is_spam else "Clean",
        "sentiment": sentiment,
        "confidence": round(float(svm_spam_model.decision_function(features)[0]), 3)
    }`,
    },
  ],

  experience: [
    {
      id: 'tap-academy',
      role: 'Full Stack Developer Intern',
      company: 'Tap Academy',
      period: 'Jan 2026 – Sep 2026',
      location: 'India',
      highlights: [
        'Develop and maintain backend and full-stack web applications using Java and Spring Boot following clean, scalable architecture.',
        'Design and integrate RESTful APIs enabling secure communication between frontend interfaces and backend services.',
        'Work across SQL databases and frontend web technologies (HTML, CSS, JavaScript) to ship complete end-to-end features.',
        'Collaborate within agile engineering teams following the Software Development Life Cycle (SDLC) and modern coding standards.',
      ],
    },
  ],

  education: [
    {
      id: 'nit-raichur',
      degree: 'Bachelor of Engineering (B.E.) in Computer Science',
      institution: 'Navodaya Institute of Technology',
      location: 'Raichur, Karnataka, India',
      period: '2022 – 2026',
      score: 'CGPA: 8.2 / 10',
    },
    {
      id: 'shri-chaitanya',
      degree: 'Pre-University Certificate (PUC)',
      institution: 'Shri Chaitanya Girls PU College',
      location: 'Bellary, Karnataka, India',
      period: '2020 – 2022',
      score: 'Percentage: 89%',
    },
  ],

  projects: [
    {
      id: 'bitezy',
      index: '01',
      title: 'Bitezy — Full-Stack Food Delivery Platform',
      subtitle: 'Multi-role ordering, JWT security, and Razorpay checkout',
      category: 'Full Stack',
      year: '2026',
      role: 'Full-Stack Architecture & Implementation',
      tags: [
        'Java',
        'Spring Boot',
        'React.js',
        'TypeScript',
        'MySQL',
        'Hibernate',
        'Spring Data JPA',
        'Tailwind CSS',
        'JWT',
        'Razorpay',
      ],
      summary:
        'Engineered a complete multi-role food delivery platform supporting Customer, Admin, and Delivery Partner workflows from restaurant discovery to live order fulfillment.',
      highlights: [
        'Built three dedicated role-based user interfaces (Customer, Admin, Delivery Partner) covering browsing, menu control, cart checkout, and delivery dispatch.',
        'Designed RESTful APIs with Java, Spring Boot, and Maven for authentication, restaurant management, cart state, orders, and delivery status updates.',
        'Implemented stateless JWT authentication and role-based access control (RBAC) backed by MySQL persistence via Spring Data JPA and Hibernate.',
        'Crafted a responsive React + TypeScript frontend with Tailwind CSS and integrated Razorpay online payments for smooth end-to-end checkout.',
      ],
      architecture: [
        { title: 'React + TypeScript SPA', detail: 'Role-aware UI for Customer, Admin & Rider' },
        { title: 'JWT Auth Filter', detail: 'Stateless RBAC & request validation' },
        { title: 'Spring Boot REST API', detail: 'Order, Cart, Menu & Dispatch services' },
        { title: 'MySQL + Razorpay', detail: 'JPA/Hibernate ORM & payment webhooks' },
      ],
      links: [
        {
          label: 'Frontend Repository',
          url: 'https://github.com/Keerthig002/Bitezy-food-delivery--Frontend',
        },
        {
          label: 'Backend Repository',
          url: 'https://github.com/Keerthig002/Bitezy-food-delivery--backend',
        },
      ],
    },
    {
      id: 'spamshield',
      index: '02',
      title: 'SpamShield — YouTube Comment Sentiment & Spam Analysis',
      subtitle: 'NLP preprocessing pipeline, Naive Bayes & SVM classification, Flask API',
      category: 'Machine Learning',
      year: '2025',
      role: 'ML Modeling & Flask API Integration',
      tags: ['Python', 'Scikit-learn', 'NLP', 'Naive Bayes', 'SVM', 'TF-IDF', 'Flask'],
      summary:
        'Built an automated NLP system that detects spam in YouTube comments and evaluates audience sentiment, served through a Flask REST API and interactive visualization dashboard.',
      highlights: [
        'Engineered an NLP text preprocessing pipeline (tokenization, stop-word filtering, normalization) paired with TF-IDF feature extraction.',
        'Trained and evaluated Naive Bayes and Support Vector Machine (SVM) classifiers for accurate spam detection and sentiment polarity.',
        'Exposed model inference endpoints via Flask REST APIs for real-time comment scoring.',
        'Designed an interactive analytics dashboard to visualize spam trends, sentiment ratios, and support structured data export.',
      ],
      architecture: [
        { title: 'Text Ingestion', detail: 'Comment preprocessing & noise filtering' },
        { title: 'TF-IDF Vectorizer', detail: 'Sparse n-gram feature matrix extraction' },
        { title: 'Naive Bayes & SVM', detail: 'Dual spam & sentiment classification' },
        { title: 'Flask REST + Dashboard', detail: 'Prediction endpoints & CSV export' },
      ],
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/Keerthig002/SpamShield_sentimentalAnalysis',
        },
      ],
    },
    {
      id: 'online-bookstore',
      index: '03',
      title: 'Online Book Store Management System',
      subtitle: 'Full-stack e-commerce catalog, optimized MySQL CRUD, and REST APIs',
      category: 'Backend & APIs',
      year: '2025',
      role: 'Full-Stack & Database Developer',
      tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'REST APIs'],
      summary:
        'Developed a responsive full-stack bookstore platform enabling users to search titles, manage shopping carts, and complete book orders with optimized database queries.',
      highlights: [
        'Created REST APIs handling user authentication, book catalog search, inventory updates, and transactional order processing.',
        'Implemented complete CRUD workflows in MySQL for book catalog records, stock tracking, and customer order histories.',
        'Optimized SQL queries and indexing to lower response latency during search filtering and checkout transactions.',
        'Added rigorous server-side input validation and structured error handling for malformed requests and runtime edge cases.',
      ],
      architecture: [
        { title: 'Responsive Storefront', detail: 'Search, filtering & interactive cart UI' },
        { title: 'PHP REST Endpoints', detail: 'Auth, catalog & order processing routes' },
        { title: 'Validation Layer', detail: 'Sanitized inputs & graceful API errors' },
        { title: 'Optimized MySQL', detail: 'Indexed queries & transactional CRUD' },
      ],
      links: [
        {
          label: 'GitHub Repository',
          url: 'https://github.com/Keerthig002/OnlineBook_Store',
        },
      ],
    },
  ],

  skillGroups: [
    {
      id: 'languages',
      category: 'Programming Languages',
      items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'PHP', 'SQL'],
    },
    {
      id: 'backend',
      category: 'Backend & API Architecture',
      items: [
        'Spring Boot',
        'Spring Framework',
        'Spring Data JPA',
        'Hibernate',
        'RESTful APIs',
        'JWT Authentication',
        'Flask',
        'Maven',
      ],
    },
    {
      id: 'frontend',
      category: 'Frontend Engineering',
      items: ['React.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive UI'],
    },
    {
      id: 'databases',
      category: 'Databases & Data Layer',
      items: ['MySQL', 'PostgreSQL', 'DBMS', 'CRUD Architecture', 'Query Optimization'],
    },
    {
      id: 'ml-cs',
      category: 'Machine Learning & Fundamentals',
      items: [
        'Scikit-learn',
        'NLP & TF-IDF',
        'Naive Bayes & SVM',
        'OOPs & SDLC',
        'Operating Systems',
        'Computer Networks',
        'Git & GitHub',
        'Razorpay Integration',
      ],
    },
  ],
};
