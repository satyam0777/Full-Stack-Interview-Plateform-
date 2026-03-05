// ══════════════════════════════════════════════════════════════
// MERN + SQL INTERVIEW MINDMAP DATA
// 57 Core Topics · 320+ Interview Questions
// ══════════════════════════════════════════════════════════════

export const DATA = {
  mongo: {
    label: "MongoDB",
    color: "#00ed64",
    icon: "🍃",
    x: 210,
    y: 200,
    overview: "Document-oriented NoSQL DB. Schema-less, horizontally scalable, JSON-like BSON storage. Core of most Node.js backends.",
    nodes: [
      {
        label: "Schema & Models",
        concept: "Mongoose Schema defines the structure and validation rules. Model is the compiled version used to interact with the DB. Schema types: String, Number, Boolean, Date, ObjectId, Array, Mixed.",
        code: `const userSchema = new Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['admin','user'] },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);`,
        level: "Easy",
        docsLink: "https://mongoosejs.com/docs/guide.html",
        practiceLinks: [
          { title: "Schema Design Practice", url: "https://www.interviewbit.com/mongodb-interview-questions/" },
          { title: "Mongoose Exercises", url: "https://github.com/FreeCodeCamp/100DaysOfCode-twitter-bot" },
        ],
        questions: [
          {
            q: "What is the difference between Schema and Model in Mongoose?",
            l: "easy",
            hint: "Schema is a blueprint/structure definition, while Model is the compiled constructor created from Schema that interacts with the database collection."
          },
          {
            q: "How do you add custom validation in a Mongoose Schema?",
            l: "med",
            hint: "Use the 'validate' property with a validator function: { type: String, validate: { validator: (v) => v.length > 5, message: 'Too short' } }"
          },
          {
            q: "What is the difference between .save() vs .create() vs insertMany()?",
            l: "med",
            hint: ".save() is instance method (triggers middleware), .create() is Model method (also triggers middleware), insertMany() is bulk operation (faster, skips some middleware)."
          },
          {
            q: "What are virtuals in Mongoose? Give a use case.",
            l: "hard",
            hint: "Virtuals are document properties that are NOT stored in DB but computed from other fields. Example: fullName virtual from firstName + lastName."
          },
          {
            q: "How does Mongoose middleware (pre/post hooks) work?",
            l: "hard",
            hint: "Middleware functions execute before/after certain operations. pre('save') runs before saving, post('save') runs after. Use: validation, logging, cascading deletes."
          },
        ]
      },
      {
        label: "CRUD + Query",
        concept: "find() returns cursor. findOne() returns first match. Use projection to limit fields. lean() returns plain JS object (faster, no Mongoose overhead). Always paginate — never return unlimited results.",
        code: `// Efficient query with projection + lean
User.find({ role:'user' }, 'name email')
  .lean().limit(20).skip(page*20);

// findOneAndUpdate with options
User.findOneAndUpdate(
  { _id: id },
  { $set: { name: 'New' } },
  { new: true, runValidators: true }
);`,
        level: "Easy",
        docsLink: "https://mongoosejs.com/docs/queries.html",
        practiceLinks: [
          { title: "MongoDB CRUD Operations", url: "https://www.mongodb.com/docs/manual/crud/" },
          { title: "Query Practice", url: "https://github.com/ozlerhakan/mongodb-json-files" },
        ],
        questions: [
          { q: "What is the difference between find() and findOne()?", l: "easy" },
          { q: "When and why would you use .lean() in Mongoose?", l: "med" },
          { q: "Explain $set, $push, $pull, $inc operators with examples.", l: "med" },
          { q: "How do you perform a case-insensitive search in MongoDB?", l: "med" },
          { q: "What is the difference between updateOne, updateMany, findOneAndUpdate?", l: "med" },
        ]
      },
      {
        label: "Indexes",
        concept: "Indexes are B-tree data structures that speed up reads. Without index, MongoDB does a full collection scan (COLLSCAN). With index: IXSCAN. Compound indexes: order matters. Use explain('executionStats') to audit.",
        code: `// Single field index
userSchema.index({ email: 1 }, { unique: true });

// Compound index (order matters!)
userSchema.index({ role: 1, createdAt: -1 });

// Text search index
postSchema.index({ title: 'text', body: 'text' });

// Check execution plan
db.users.find({email:'x'}).explain('executionStats');`,
        level: "Medium",
        docsLink: "https://www.mongodb.com/docs/manual/indexes/",
        videoLink: "https://www.youtube.com/watch?v=3WKqVOLGGfY",
        practiceLinks: [
          { title: "Index Optimization Problems", url: "https://university.mongodb.com/courses/M201/about" },
          { title: "Performance Tuning", url: "https://www.hackerrank.com/domains/databases" },
        ],
        questions: [
          {
            q: "What is the difference between COLLSCAN and IXSCAN?",
            l: "med",
            hint: "COLLSCAN = Collection Scan (scans all documents, slow). IXSCAN = Index Scan (uses B-tree index, fast). Check with .explain('executionStats')"
          },
          {
            q: "When would a compound index hurt performance instead of helping?",
            l: "hard",
            hint: "When query doesn't use index prefix (violates ESR rule), or index is too large causing memory issues, or during high write workloads (index maintenance overhead)."
          },
          {
            q: "What is a covered query in MongoDB?",
            l: "hard",
            hint: "A query where ALL fields are in the index itself - MongoDB never touches actual documents. Super fast! Must use projection to only query indexed fields."
          },
          {
            q: "How does a text index differ from a regular index?",
            l: "med",
            hint: "Text index: for full-text search, tokenizes words, stems (running→run), handles stop words. Regular index: exact/range matches only. Use $text operator for text indexes."
          },
          {
            q: "What is the ESR rule for compound indexes?",
            l: "hard",
            hint: "ESR = Equality, Sort, Range. Order matters! Put equality filters first, then sort fields, then range filters last for optimal compound index design."
          },
        ]
      },
      {
        label: "Aggregation Pipeline",
        concept: "Processes documents through stages sequentially. Key stages: $match (filter early!), $group (aggregate), $project (reshape), $lookup (join), $unwind (flatten array), $sort, $limit, $facet (multiple pipelines).",
        code: `// Orders per user with total spend
Order.aggregate([
  { $match: { status: 'paid' } },
  { $group: {
      _id: '$userId',
      total: { $sum: '$amount' },
      count: { $sum: 1 }
  }},
  { $sort: { total: -1 } },
  { $limit: 10 }
]);`,
        level: "Medium",
        docsLink: "https://www.mongodb.com/docs/manual/aggregation/",
        videoLink: "https://www.youtube.com/watch?v=A3jvoE0jGdE",
        practiceLinks: [
          { title: "Aggregation Challenges", url: "https://www.hackerrank.com/domains/sql?filters%5Bsubdomains%5D%5B%5D=aggregation" },
          { title: "MongoDB University", url: "https://university.mongodb.com/courses/M121/about" },
        ],
        questions: [
          {
            q: "Why should $match always come before $group in a pipeline?",
            l: "med",
            hint: "$match filters data EARLY, reducing documents processed by $group. Think: filter first, then aggregate. Much faster, less memory usage."
          },
          {
            q: "What is $facet and when is it useful?",
            l: "hard",
            hint: "$facet runs MULTIPLE pipelines on same data in parallel. Use case: get results + counts + averages in single query (e.g., products list + filters + pagination)."
          },
          {
            q: "How does $unwind work? What problem does it solve?",
            l: "med",
            hint: "$unwind deconstructs array fields into separate documents. [1,2,3] → 3 docs. Needed before $group on array elements or to JOIN array values."
          },
          {
            q: "Explain $bucket vs $group for data binning.",
            l: "hard",
            hint: "$bucket: auto-creates ranges/bins (age: 0-20, 20-40, etc.). $group: manual grouping by field value. Use $bucket for histogram/analytics."
          },
          {
            q: "How would you get total revenue per month using aggregation?",
            l: "med",
            hint: "Use $group with { _id: { $month: '$date' }, total: { $sum: '$amount' } }. Can also use $dateToString to format dates."
          },
        ]
      },
      {
        label: "$lookup / Relations",
        concept: "$lookup performs a LEFT OUTER JOIN between collections. localField matches foreignField. Can be slow on large collections — always ensure foreignField is indexed. Prefer embedding for frequently read together data.",
        code: `// Join orders with user details
Order.aggregate([
  { $lookup: {
      from: 'users',
      localField: 'userId',
      foreignField: '_id',
      as: 'user'
  }},
  { $unwind: '$user' },
  { $project: { amount:1, 'user.name':1 } }
]);`,
        level: "Medium",
        questions: [
          { q: "What type of SQL JOIN does $lookup replicate?", l: "easy" },
          { q: "Why is it important to index the foreignField in $lookup?", l: "med" },
          { q: "When should you use $lookup vs embedding data in the same document?", l: "hard" },
          { q: "How do you do a $lookup with conditions (pipeline lookup)?", l: "hard" },
          { q: "What is the N+1 problem and how does $lookup solve it?", l: "hard" },
        ]
      },
      {
        label: "Transactions",
        concept: "Multi-document ACID transactions (MongoDB 4.0+, replica set required). Use session object across operations. Performance cost — use only when atomicity is critical (e.g., debit + credit, order + inventory).",
        code: `const session = await mongoose.startSession();
session.startTransaction();
try {
  await Account.updateOne({_id:from},{$inc:{bal:-amt}},{session});
  await Account.updateOne({_id:to},{$inc:{bal:+amt}},{session});
  await session.commitTransaction();
} catch(e) {
  await session.abortTransaction();
} finally {
  session.endSession();
}`,
        level: "Hard",
        docsLink: "https://www.mongodb.com/docs/manual/core/transactions/",
        videoLink: "https://www.youtube.com/watch?v=bdS03nsmlG4",
        practiceLinks: [
          { title: "Transaction Patterns", url: "https://www.mongodb.com/docs/manual/core/transactions-in-applications/" },
        ],
        questions: [
          { q: "What are ACID properties? Does MongoDB fully support them?", l: "med" },
          { q: "Why do MongoDB transactions require a replica set?", l: "hard" },
          { q: "What happens if commitTransaction() fails — is data rolled back?", l: "hard" },
          { q: "When would you NOT use a transaction even for related writes?", l: "hard" },
          { q: "What is the performance overhead of transactions vs regular writes?", l: "hard" },
        ]
      },
      {
        label: "Embed vs Reference",
        concept: "Embedding: store related data inside the document. Best for data always read/written together (e.g., address in user). Reference: store ObjectId and $lookup. Best for large/shared/independently queried data (e.g., posts by user).",
        code: `// Embedded (address inside user)
{ _id, name, address: { city, zip } }

// Referenced (post references user)
{ _id, title, userId: ObjectId('...') }
// then populate or $lookup

Post.find().populate('userId','name email');`,
        level: "Medium",
        questions: [
          { q: "What are the trade-offs between embedding and referencing?", l: "med" },
          { q: "What is the 16MB document size limit and how does it affect schema design?", l: "hard" },
          { q: "How does .populate() work internally? What are its performance implications?", l: "hard" },
          { q: "When would you use a hybrid approach (partially embedded)?", l: "hard" },
          { q: "Design a schema for a blog with posts, comments, and users.", l: "hard" },
        ]
      },
      {
        label: "Pagination",
        concept: "Offset pagination: skip(n).limit(k) — simple but O(n) skip is slow on large collections. Cursor-based: use _id > lastSeenId + limit — O(1), scalable. Always index the cursor field. Best practice for production APIs.",
        code: `// ❌ Offset (slow at large pages)
Post.find().skip(page*10).limit(10);

// ✅ Cursor-based (fast)
Post.find({ _id: { $gt: lastId } })
  .sort({ _id: 1 }).limit(10).lean();

// Return lastId to client for next page`,
        level: "Medium",
        questions: [
          { q: "Why is skip() inefficient for large collections?", l: "med" },
          { q: "How does cursor-based pagination work?", l: "med" },
          { q: "How do you implement reverse/bidirectional cursor pagination?", l: "hard" },
          { q: "How do you handle pagination when results can be deleted between pages?", l: "hard" },
          { q: "What is keyset pagination and when is it better?", l: "hard" },
        ]
      }
    ]
  },

  express: {
    label: "Express.js",
    color: "#ff6b35",
    icon: "⚡",
    x: 1190,
    y: 200,
    overview: "Minimal Node.js web framework. Request → Middleware chain → Route handler → Response. Foundation of most Node.js REST APIs.",
    nodes: [
      {
        label: "Middleware Chain",
        concept: "Middleware = function(req, res, next). Executes in order of registration. next() passes control. next(err) skips to error middleware. Types: Application, Router, Error, Built-in, Third-party.",
        code: `// Logger middleware
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next(); // MUST call next or request hangs
});

// Error middleware (4 params!)
app.use((err, req, res, next) => {
  res.status(err.status||500).json({error:err.message});
});`,
        level: "Easy",
        docsLink: "https://expressjs.com/en/guide/using-middleware.html",
        practiceLinks: [
          { title: "Middleware Examples", url: "https://github.com/expressjs/express/tree/master/examples" },
        ],
        questions: [
          { q: "What happens if you forget to call next() in middleware?", l: "easy" },
          { q: "What is the difference between app.use() and app.get()?", l: "easy" },
          { q: "Why must error handling middleware have exactly 4 parameters?", l: "med" },
          { q: "How would you build a request timing middleware?", l: "med" },
          { q: "What is the difference between app-level and router-level middleware?", l: "med" },
        ]
      },
      {
        label: "REST API Design",
        concept: "Stateless: each request self-contained. Resource-based URLs (nouns not verbs). HTTP verbs: GET=read, POST=create, PUT=replace, PATCH=partial update, DELETE=remove. Status codes matter. Version your API: /api/v1/.",
        code: `// ✅ Good REST design
GET    /api/v1/users          // list
GET    /api/v1/users/:id      // single
POST   /api/v1/users          // create
PUT    /api/v1/users/:id      // replace
PATCH  /api/v1/users/:id      // partial update
DELETE /api/v1/users/:id      // delete

// ❌ Bad (verbs in URL)
GET /getUser
POST /deleteUser`,
        level: "Easy",
        questions: [
          { q: "What is the difference between PUT and PATCH?", l: "easy" },
          { q: "Which HTTP status codes should you know for interviews?", l: "med" },
          { q: "What makes an API RESTful vs just HTTP-based?", l: "med" },
          { q: "How do you version a REST API? Compare URL vs header versioning.", l: "hard" },
          { q: "What is HATEOAS and do you need it?", l: "hard" },
        ]
      },
      {
        label: "JWT Auth",
        concept: "JSON Web Token: Header.Payload.Signature (Base64URL encoded). Stateless — no DB lookup needed. Store in httpOnly cookie (not localStorage). Implement refresh token rotation. Verify with middleware before protected routes.",
        code: `// Sign
const token = jwt.sign(
  { userId: user._id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '15m' }
);
res.cookie('token', token, { httpOnly:true, secure:true });

// Middleware verify
const auth = (req,res,next)=>{
  const token = req.cookies.token;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = decoded; next();
};`,
        level: "Medium",
        docsLink: "https://jwt.io/introduction",
        videoLink: "https://www.youtube.com/watch?v=mbsmsi7l3r4",
        practiceLinks: [
          { title: "Build JWT Auth System", url: "https://github.com/hagopj13/node-express-boilerplate" },
          { title: "Auth Practice Questions", url: "https://www.freecodecamp.org/news/how-to-authenticate-users-and-implement-cors-in-nodejs-applications/" },
        ],
        questions: [
          {
            q: "What are the three parts of a JWT token?",
            l: "easy",
            hint: "Header (algorithm + type), Payload (claims/data), Signature (verify integrity). All Base64URL encoded, separated by dots."
          },
          {
            q: "Why is storing JWT in localStorage dangerous?",
            l: "med",
            hint: "XSS attacks! Malicious JS can read localStorage. Use httpOnly cookies instead - JavaScript CANNOT access them, only server can."
          },
          {
            q: "How do you invalidate a JWT before it expires?",
            l: "hard",
            hint: "JWT is stateless, so: 1) Maintain blacklist in Redis, 2) Include token version in DB, 3) Use short expiry + refresh tokens, 4) Change JWT secret (nukes all)."
          },
          {
            q: "What is the difference between access token and refresh token?",
            l: "med",
            hint: "Access token: short-lived (15min), used for API calls. Refresh token: long-lived (7days), stored securely, used only to get new access tokens."
          },
          {
            q: "How does refresh token rotation prevent token theft?",
            l: "hard",
            hint: "Each refresh generates NEW refresh token, old one becomes invalid. If stolen token is used, server detects (old token used), revokes entire session."
          },
        ]
      },
      {
        label: "Validation",
        concept: "Always validate and sanitize input before touching DB. Joi: schema-based validation (powerful, readable). express-validator: middleware chains. Return 400 with descriptive errors. Never trust client data.",
        code: `// Joi validation
const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  age: Joi.number().min(18).max(100)
});
const { error, value } = schema.validate(req.body);
if (error) return res.status(400).json({
  error: error.details[0].message
});`,
        level: "Medium",
        docsLink: "https://joi.dev/api/",
        practiceLinks: [
          { title: "Validation Patterns", url: "https://github.com/express-validator/express-validator" },
          { title: "Input Sanitization", url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html" },
        ],
        questions: [
          { q: "What is the difference between validation and sanitization?", l: "easy" },
          { q: "Compare Joi vs express-validator — which do you prefer and why?", l: "med" },
          { q: "How do you validate nested objects and arrays with Joi?", l: "med" },
          { q: "At what layer should validation happen (route, controller, model)?", l: "med" },
          { q: "How do you handle file upload validation (type, size)?", l: "hard" },
        ]
      },
      {
        label: "Error Handling",
        concept: "Create a custom AppError class with statusCode and message. All async route handlers should use try/catch or asyncHandler wrapper. Central error middleware catches all. Never expose stack traces in production.",
        code: `// Custom error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

// asyncHandler wrapper
const asyncHandler = fn =>
  (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);

// Usage
router.get('/:id', asyncHandler(async(req,res)=>{
  const user = await User.findById(req.params.id);
  if(!user) throw new AppError('Not found', 404);
  res.json(user);
}));`,
        level: "Medium",
        questions: [
          { q: "What is the problem with not having a global error handler?", l: "easy" },
          { q: "How does asyncHandler prevent unhandled promise rejections?", l: "med" },
          { q: "What information should NOT be in an error response in production?", l: "med" },
          { q: "How do you differentiate operational errors from programming errors?", l: "hard" },
          { q: "How do you handle errors in middleware that runs before your routes?", l: "hard" },
        ]
      },
      {
        label: "Security",
        concept: "helmet: sets secure HTTP headers. cors: control cross-origin access. express-rate-limit: prevent brute force. mongoSanitize: prevent NoSQL injection. xss-clean: sanitize HTML. hpp: prevent HTTP param pollution.",
        code: `app.use(helmet()); // security headers
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(mongoSanitize()); // NoSQL injection
app.use(xss());           // XSS
app.use(hpp());           // param pollution
app.use(rateLimit({
  windowMs: 15*60*1000,
  max: 100,
  message: 'Too many requests'
}));`,
        level: "Medium",
        docsLink: "https://expressjs.com/en/advanced/best-practice-security.html",
        practiceLinks: [
          { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
          { title: "Security Checklist", url: "https://github.com/goldbergyoni/nodebestpractices#6-security-best-practices" },
        ],
        questions: [
          { q: "What HTTP headers does helmet() set and why are they important?", l: "hard" },
          { q: "What is NoSQL injection and how does mongoSanitize prevent it?", l: "hard" },
          { q: "How does HTTP parameter pollution work?", l: "hard" },
          { q: "What is the difference between CORS and CSRF?", l: "med" },
          { q: "How would you implement login attempt limiting?", l: "med" },
        ]
      },
      {
        label: "File Upload",
        concept: "multer handles multipart/form-data. fileFilter validates type. limits object caps size. Store locally for dev, stream to S3/Cloudinary for production. Always validate on server side, never trust client file type.",
        code: `const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg','image/png'];
    cb(null, allowed.includes(file.mimetype));
  }
});

router.post('/avatar',
  upload.single('file'),
  async(req,res) => {
    // stream to S3: s3.upload({Body: req.file.buffer})
  }
);`,
        level: "Medium",
        questions: [
          { q: "What is multipart/form-data and why is it needed for files?", l: "easy" },
          { q: "How do you prevent malicious file uploads?", l: "med" },
          { q: "What is the difference between disk storage and memory storage in multer?", l: "med" },
          { q: "How would you stream a large file upload directly to S3?", l: "hard" },
          { q: "How do you handle multiple file uploads with different field names?", l: "med" },
        ]
      },
      {
        label: "RBAC / Authorization",
        concept: "Role-Based Access Control. Store role in JWT and DB. Middleware checks role before route handler. Principle of least privilege. Resource-level authorization: user can only edit their OWN resources.",
        code: `// Role check middleware
const permit = (...roles) => (req,res,next) => {
  if(!roles.includes(req.user.role))
    throw new AppError('Forbidden', 403);
  next();
};

// Resource ownership check
const checkOwner = async(req,res,next) => {
  const post = await Post.findById(req.params.id);
  if(post.userId.toString() !== req.user.id)
    throw new AppError('Not your resource',403);
  next();
};`,
        level: "Hard",
        docsLink: "https://auth0.com/docs/manage-users/access-control/rbac",
        practiceLinks: [
          { title: "RBAC Implementation", url: "https://github.com/onury/accesscontrol" },
          { title: "Auth Best Practices", url: "https://www.freecodecamp.org/news/authentication-vs-authorization/" },
        ],
        questions: [
          { q: "What is the difference between authentication and authorization?", l: "easy" },
          { q: "How do you implement resource-level authorization (user owns post)?", l: "hard" },
          { q: "What is the difference between RBAC and ABAC?", l: "hard" },
          { q: "How do you handle role changes without logging the user out?", l: "hard" },
          { q: "Should you store the role in the JWT or fetch from DB on every request?", l: "hard" },
        ]
      }
    ]
  },

  react: {
    label: "React.js",
    color: "#61dafb",
    icon: "⚛️",
    x: 210,
    y: 540,
    overview: "UI library for building component-based interfaces. Virtual DOM diffing, unidirectional data flow, hooks for state and side effects. Most asked in frontend interviews.",
    nodes: [
      {
        label: "Virtual DOM",
        concept: "React creates a lightweight JS copy of the DOM. On state change, React creates a new VDom, diffs it against the old (reconciliation with Fiber), calculates minimal operations, then patches only changed real DOM nodes.",
        code: `// React batches updates automatically
// Each setState doesn't cause immediate re-render

// key prop helps reconciler track list items
{items.map(item => (
  <Item key={item.id} data={item} />
))}
// Without key: React can't tell which item changed
// With stable key: minimal DOM updates`,
        level: "Medium",
        docsLink: "https://react.dev/learn/preserving-and-resetting-state",
        videoLink: "https://www.youtube.com/watch?v=BYbgopx44vo",
        practiceLinks: [
          { title: "React Reconciliation Deep Dive", url: "https://react.dev/learn/render-and-commit" },
          { title: "Virtual DOM Practice", url: "https://www.frontendmentor.io/challenges" },
        ],
        questions: [
          {
            q: "Explain how React's reconciliation algorithm works.",
            l: "hard",
            hint: "React diffs old VirtualDOM vs new VirtualDOM. Uses key prop to identify elements. With React Fiber: can pause/resume work, prioritize updates (urgent vs non-urgent)."
          },
          {
            q: "What is React Fiber and how is it different from the old reconciler?",
            l: "hard",
            hint: "Fiber breaks rendering into chunks (time-slicing). Can pause expensive work, handle high-priority updates first (typing > animation). Old reconciler was blocking/synchronous."
          },
          {
            q: "Why is using array index as key a bad practice?",
            l: "med",
            hint: "Index changes when array order changes. React thinks it's same element, causes bugs (wrong state, no re-render). Use stable unique ID instead."
          },
          {
            q: "When does React batch state updates? (React 18 automatic batching)",
            l: "hard",
            hint: "React 18: ALL updates are batched (even in promises, setTimeout). React 17: only in event handlers. Batching = multiple setState calls → single re-render."
          },
          {
            q: "What triggers a re-render in React?",
            l: "easy",
            hint: "1) State change (setState), 2) Props change, 3) Parent re-renders (unless memo), 4) Context value change, 5) forceUpdate (avoid!)."
          },
        ]
      },
      {
        label: "useState & useReducer",
        concept: "useState for simple independent values. useReducer for complex state with multiple sub-values or when next state depends on previous. useReducer centralizes state transitions — easier to test and debug.",
        code: `// useReducer pattern
const reducer = (state, action) => {
  switch(action.type) {
    case 'INCREMENT': return {...state, count: state.count+1};
    case 'RESET':     return initialState;
    default: return state;
  }
};

const [state, dispatch] = useReducer(reducer, {count:0});
dispatch({ type: 'INCREMENT' });`,
        level: "Easy",
        questions: [
          { q: "When would you choose useReducer over useState?", l: "med" },
          { q: "What does the functional updater form of useState do?", l: "med" },
          { q: "How do you share state between sibling components?", l: "easy" },
          { q: "What is state batching? Does it apply inside setTimeout?", l: "hard" },
          { q: "How do you derive state instead of duplicating it?", l: "med" },
        ]
      },
      {
        label: "useEffect Deep",
        concept: "Handles side effects: data fetching, subscriptions, DOM mutations. Dependencies control when it runs. Return function = cleanup (runs before next effect and on unmount). Common mistake: missing deps or causing infinite loops.",
        code: `useEffect(() => {
  let cancelled = false; // prevent stale closures

  const fetchData = async () => {
    const data = await api.get('/posts');
    if (!cancelled) setData(data);
  };
  fetchData();

  return () => { cancelled = true; }; // cleanup
}, [userId]); // re-runs when userId changes`,
        level: "Medium",
        docsLink: "https://react.dev/reference/react/useEffect",
        videoLink: "https://www.youtube.com/watch?v=0ZJgIjIuY7U",
        practiceLinks: [
          { title: "useEffect Challenges", url: "https://react.dev/learn/you-might-not-need-an-effect" },
          { title: "React Hooks Practice", url: "https://www.greatfrontend.com/questions/react" },
        ],
        questions: [
          {
            q: "What is a stale closure in useEffect and how do you fix it?",
            l: "hard",
            hint: "Closure captures old state value. Fix: add to deps array OR use functional setState: setState(prev => prev + 1) instead of setState(count + 1)."
          },
          {
            q: "How do you prevent a memory leak in useEffect?",
            l: "med",
            hint: "Return cleanup function! Cancel subscriptions, clear timers, abort fetch. Use flag: let cancelled = false; cleanup: () => cancelled = true."
          },
          {
            q: "Why can't you make useEffect's callback function async directly?",
            l: "med",
            hint: "useEffect expects cleanup function OR nothing. async returns Promise. Create async inside: useEffect(() => { async function fetch() {...}; fetch(); }, [])"
          },
          {
            q: "What is the difference between useEffect and useLayoutEffect?",
            l: "hard",
            hint: "useEffect: runs AFTER paint (async). useLayoutEffect: runs BEFORE paint (blocking). Use Layout for DOM measurements to avoid flicker."
          },
          {
            q: "How does the cleanup function work in practice (subscription example)?",
            l: "med",
            hint: "Cleanup runs: 1) Before next effect run, 2) On unmount. Perfect for socket.on() + socket.off(), addEventListener + removeEventListener."
          },
        ]
      },
      {
        label: "Custom Hooks",
        concept: "Extract and reuse stateful logic. Must start with 'use'. Each component using a custom hook gets its own isolated state. Common: useFetch, useDebounce, useLocalStorage, useOnClickOutside, useIntersectionObserver.",
        code: `const useFetch = (url) => {
  const [state, setState] = useState({
    data: null, loading: true, error: null
  });

  useEffect(() => {
    let cancelled = false;
    fetch(url).then(r=>r.json())
      .then(data => !cancelled && setState({data,loading:false,error:null}))
      .catch(error => !cancelled && setState({data:null,loading:false,error}));
    return () => { cancelled = true; };
  }, [url]);

  return state;
};`,
        level: "Medium",
        docsLink: "https://react.dev/learn/reusing-logic-with-custom-hooks",
        practiceLinks: [
          { title: "Custom Hooks Examples", url: "https://usehooks.com/" },
          { title: "React Hooks Collection", url: "https://github.com/streamich/react-use" },
        ],
        questions: [
          { q: "What rules must a custom hook follow?", l: "easy" },
          { q: "How is a custom hook different from a helper function?", l: "med" },
          { q: "Build a useDebounce hook from scratch.", l: "hard" },
          { q: "How do you test a custom hook?", l: "hard" },
          { q: "How do you share state between components using custom hooks?", l: "med" },
        ]
      },
      {
        label: "Performance",
        concept: "React.memo: skips re-render if props unchanged (shallow compare). useMemo: memoizes computed value. useCallback: memoizes function reference (prevents child re-renders). Don't over-optimize — profile first with DevTools.",
        code: `// React.memo — wrap expensive child
const ExpensiveList = React.memo(({ items }) => {
  return items.map(i => <Item key={i.id} {...i}/>);
});

// useMemo — expensive calculation
const sorted = useMemo(() =>
  [...items].sort((a,b)=>b.price-a.price)
, [items]);

// useCallback — stable fn reference
const handleClick = useCallback((id) => {
  dispatch({ type:'SELECT', id });
}, [dispatch]);`,
        level: "Hard",
        docsLink: "https://react.dev/reference/react/memo",
        videoLink: "https://www.youtube.com/watch?v=DEPwA3mv_R8",
        practiceLinks: [
          { title: "React Performance", url: "https://github.com/GoogleChromeLabs/react-adaptive-hooks" },
          { title: "Optimization Patterns", url: "https://www.patterns.dev/react" },
        ],
        questions: [
          { q: "What is the difference between React.memo, useMemo, and useCallback?", l: "hard" },
          { q: "When does React.memo NOT prevent a re-render?", l: "hard" },
          { q: "What is the React Profiler and how do you use it?", l: "med" },
          { q: "What is code splitting and how does React.lazy work?", l: "hard" },
          { q: "How does windowing/virtualization help with large lists?", l: "hard" },
        ]
      },
      {
        label: "State Management",
        concept: "Context API: good for low-frequency updates (auth, theme). Redux Toolkit: predictable state, DevTools, best for complex apps. Zustand: lightweight, no boilerplate. React Query/TanStack: server state (cache, sync, background refetch).",
        code: `// Context for auth
const AuthContext = createContext();
export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const login = async(creds) => { /* ... */ };
  const logout = () => setUser(null);
  return (
    <AuthContext.Provider value={{user,login,logout}}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);`,
        level: "Medium",
        docsLink: "https://redux-toolkit.js.org/introduction/getting-started",
        practiceLinks: [
          { title: "Redux Toolkit Tutorial", url: "https://redux.js.org/tutorials/essentials/part-1-overview-concepts" },
          { title: "State Management Patterns", url: "https://www.patterns.dev/react/state-management" },
        ],
        questions: [
          { q: "What is prop drilling and how do you solve it?", l: "easy" },
          { q: "When is Context API NOT a good solution for state?", l: "hard" },
          { q: "What problem does React Query solve that Redux doesn't?", l: "hard" },
          { q: "Explain Redux's unidirectional data flow.", l: "med" },
          { q: "What is the difference between client state and server state?", l: "hard" },
        ]
      },
      {
        label: "Forms & Refs",
        concept: "Controlled: React state is the source of truth. Uncontrolled: DOM handles it via ref (useRef). React Hook Form: performant, minimal re-renders, built-in validation. useRef also persists mutable values without re-render.",
        code: `// React Hook Form
const { register, handleSubmit, formState:{ errors } } =
  useForm({ resolver: zodResolver(schema) });

// useRef: 3 main uses
const inputRef = useRef();   // 1. DOM access
const timerRef = useRef();   // 2. Store timer without re-render
const prevCount = useRef();  // 3. Track previous value
useEffect(() => {
  prevCount.current = count;  // doesn't trigger re-render
});`,
        level: "Medium",
        questions: [
          { q: "What is the difference between controlled and uncontrolled components?", l: "easy" },
          { q: "Why does useRef not trigger a re-render when its value changes?", l: "med" },
          { q: "How does React Hook Form improve performance over controlled forms?", l: "hard" },
          { q: "How do you integrate Zod/Yup validation with React Hook Form?", l: "med" },
          { q: "How do you handle dynamic form fields (add/remove rows)?", l: "hard" },
        ]
      },
      {
        label: "Routing (RRD v6)",
        concept: "React Router v6: nested routes with <Outlet />, loader/action for data. useNavigate, useParams, useSearchParams. Protected routes using wrapper component. Lazy loading routes for code splitting.",
        code: `// Protected route pattern
const ProtectedRoute = () => {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to='/login' replace />;
};

// Lazy load route
const Dashboard = lazy(() => import('./Dashboard'));

<Routes>
  <Route element={<ProtectedRoute/>}>
    <Route path='/dashboard'
      element={<Suspense fallback={<Loader/>}><Dashboard/></Suspense>}/>
  </Route>
</Routes>`,
        level: "Medium",
        questions: [
          { q: "How do you implement protected routes in React Router v6?", l: "med" },
          { q: "What is the difference between useNavigate and <Navigate />?", l: "easy" },
          { q: "How does <Outlet /> work in nested routing?", l: "med" },
          { q: "How do you pass data between routes?", l: "med" },
          { q: "How do you implement a 404 page in React Router v6?", l: "easy" },
        ]
      }
    ]
  },

  node: {
    label: "Node.js",
    color: "#a3e635",
    icon: "🟢",
    x: 1190,
    y: 540,
    overview: "JavaScript runtime built on V8 engine. Single-threaded event-driven non-blocking I/O model. Perfect for I/O-heavy apps. Not ideal for CPU-intensive tasks.",
    nodes: [
      {
        label: "Event Loop",
        concept: "Single thread delegates async I/O to libuv thread pool/OS. Loop phases: timers (setTimeout/setInterval) → pending I/O callbacks → idle/prepare → poll (wait for I/O) → check (setImmediate) → close callbacks. process.nextTick() runs between EVERY phase.",
        code: `console.log('1 - sync');

setTimeout(() => console.log('2 - timer'), 0);

Promise.resolve().then(() => console.log('3 - microtask'));

process.nextTick(() => console.log('4 - nextTick'));

console.log('5 - sync');

// Output: 1, 5, 4, 3, 2
// nextTick > Promises > setTimeout`,
        level: "Hard",
        docsLink: "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
        videoLink: "https://www.youtube.com/watch?v=8aGhZQkoFbQ",
        practiceLinks: [
          { title: "Event Loop Quiz", url: "https://github.com/lydiahallie/javascript-questions" },
          { title: "Node.js Best Practices", url: "https://github.com/goldbergyoni/nodebestpractices" },
        ],
        questions: [
          {
            q: "What are the phases of the Node.js event loop in order?",
            l: "hard",
            hint: "1) Timers (setTimeout/Interval), 2) Pending callbacks, 3) Idle/prepare, 4) Poll (I/O), 5) Check (setImmediate), 6) Close callbacks. Microtasks between each!"
          },
          {
            q: "What is the difference between process.nextTick() and setImmediate()?",
            l: "hard",
            hint: "nextTick: runs BEFORE event loop continues (highest priority, can starve I/O). setImmediate: runs in Check phase (after I/O). Use setImmediate usually."
          },
          {
            q: "Why is Node.js good for I/O but bad for CPU-intensive tasks?",
            l: "med",
            hint: "Single thread! I/O is non-blocking (delegated to OS/libuv). CPU work blocks event loop → everything freezes. Use worker threads for CPU tasks."
          },
          {
            q: "What is the microtask queue and where does it fit in the event loop?",
            l: "hard",
            hint: "Microtasks (Promises, nextTick) run BETWEEN every event loop phase. Process.nextTick > Promises > Event loop phase. Can cause starvation!"
          },
          {
            q: "What is the output of this code? (event loop ordering)",
            l: "hard",
            hint: "Order: 1) Sync code, 2) process.nextTick, 3) Promises (microtasks), 4) setTimeout/setImmediate. Remember: microtasks drain completely before next phase!"
          },
        ]
      },
      {
        label: "Async Patterns",
        concept: "Callbacks → Callback Hell. Promises: .then/.catch/.finally chain. async/await: syntactic sugar over Promises. Promise.all: parallel (fails fast). Promise.allSettled: wait for all. Promise.race: first to settle wins.",
        code: `// Promise.all vs allSettled
const [user, posts, comments] = await Promise.all([
  fetchUser(id),
  fetchPosts(id),
  fetchComments(id)
]); // Parallel — FAST. Fails if ANY rejects.

const results = await Promise.allSettled([p1, p2, p3]);
// Never throws — gives {status, value/reason}

// Promise.race for timeout pattern
const withTimeout = (promise, ms) =>
  Promise.race([promise, rejectAfter(ms)]);`,
        level: "Medium",
        docsLink: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
        practiceLinks: [
          { title: "Async JavaScript Exercises", url: "https://github.com/lydiahallie/javascript-questions#async--await" },
          { title: "Promise Challenges", url: "https://www.codewars.com/kata/search/javascript?q=promises" },
        ],
        questions: [
          { q: "What is the difference between Promise.all and Promise.allSettled?", l: "med" },
          { q: "How does async/await handle errors vs .catch()?", l: "med" },
          { q: "How would you implement a timeout wrapper for a Promise?", l: "hard" },
          { q: "What is callback hell and how do Promises solve it?", l: "easy" },
          { q: "How do you run 100 async tasks with a concurrency limit of 5?", l: "hard" },
        ]
      },
      {
        label: "Streams",
        concept: "Handle large data in chunks without loading all into memory. Types: Readable (fs.createReadStream), Writable (res), Duplex (TCP socket), Transform (zlib.createGzip). pipe() chains them. Back-pressure prevents memory overflow.",
        code: `// Stream a large file without OOM
const fs = require('fs');
const zlib = require('zlib');

// Read → Compress → Write (streaming)
fs.createReadStream('large.log')
  .pipe(zlib.createGzip())
  .pipe(fs.createWriteStream('large.log.gz'));

// Stream file to HTTP response
app.get('/download', (req,res) => {
  res.setHeader('Content-Type','application/octet-stream');
  fs.createReadStream('./bigfile.csv').pipe(res);
});`,
        level: "Medium",
        docsLink: "https://nodejs.org/api/stream.html",
        videoLink: "https://www.youtube.com/watch?v=GlybFFMXXmQ",
        practiceLinks: [
          { title: "Stream Handbook", url: "https://github.com/substack/stream-handbook" },
          { title: "Node Streams Practice", url: "https://www.freecodecamp.org/news/node-js-streams-everything-you-need-to-know-c9141306be93/" },
        ],
        questions: [
          { q: "What are the 4 types of streams in Node.js?", l: "med" },
          { q: "What is back-pressure in streams and why does it matter?", l: "hard" },
          { q: "How would you use streams to process a 10GB CSV file?", l: "hard" },
          { q: "What is the difference between pipe() and pipeline()?", l: "hard" },
          { q: "How do Transform streams work? Give an example.", l: "med" },
        ]
      },
      {
        label: "Clustering & PM2",
        concept: "Node is single-threaded — can't use multi-core by default. cluster module forks child processes (workers), each with own memory. Master distributes connections via IPC. PM2 manages clustering in production + auto-restart + logging.",
        code: `const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  const cpus = os.cpus().length;
  for (let i = 0; i < cpus; i++)
    cluster.fork();
  cluster.on('exit', () => cluster.fork()); // auto-restart
} else {
  // Each worker runs the Express app
  require('./server');
}

// PM2 equivalent: pm2 start app.js -i max`,
        level: "Hard",
        docsLink: "https://pm2.keymetrics.io/docs/usage/cluster-mode/",
        videoLink: "https://www.youtube.com/watch?v=5W5zEfvxG-A",
        practiceLinks: [
          { title: "PM2 Guide", url: "https://pm2.keymetrics.io/docs/usage/quick-start/" },
          { title: "Cluster Module", url: "https://nodejs.org/api/cluster.html" },
        ],
        questions: [
          { q: "How does Node.js clustering differ from multi-threading?", l: "hard" },
          { q: "How does PM2 cluster mode work?", l: "med" },
          { q: "How do you share state between cluster workers?", l: "hard" },
          { q: "What is the difference between Worker Threads and clustering?", l: "hard" },
          { q: "How do you do zero-downtime restarts with PM2?", l: "hard" },
        ]
      },
      {
        label: "Security",
        concept: "Passwords: bcrypt (salted hash, never plain text, never MD5/SHA1). JWT secrets: strong random strings, in env vars. Parameterize queries (prevent injection). Rate limit login routes. Log out = delete cookie/token.",
        code: `// Password hashing
const SALT_ROUNDS = 12;
const hash = await bcrypt.hash(password, SALT_ROUNDS);
const match = await bcrypt.compare(input, hash);

// Never store:
// MD5: too fast, rainbow table attacks
// SHA1: same problem
// bcrypt: slow by design, salted, resistant

// Env secrets
require('dotenv').config();
const secret = process.env.JWT_SECRET;
// Never: const secret = 'mysecret'`,
        level: "Medium",
        docsLink: "https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html",
        practiceLinks: [
          { title: "Security Best Practices", url: "https://github.com/goldbergyoni/nodebestpractices#6-security-best-practices" },
          { title: "OWASP Node.js Guide", url: "https://owasp.org/www-project-top-ten/" },
        ],
        questions: [
          { q: "Why is bcrypt considered secure for password hashing?", l: "med" },
          { q: "What is a rainbow table attack and how does salting prevent it?", l: "hard" },
          { q: "What are the risks of storing JWT in localStorage vs httpOnly cookie?", l: "med" },
          { q: "How do you securely manage secrets in Node.js in production?", l: "med" },
          { q: "How would you implement account lockout after failed login attempts?", l: "hard" },
        ]
      },
      {
        label: "Error Handling",
        concept: "Distinguish operational errors (expected: DB down, 404) from programmer errors (bugs). Handle unhandledRejection and uncaughtException — log and gracefully shutdown (let PM2 restart). Never silently swallow errors.",
        code: `// Global handlers
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
  server.close(() => process.exit(1)); // graceful
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1); // MUST exit after this
});

// Graceful shutdown
process.on('SIGTERM', () => {
  server.close(() => {
    mongoose.connection.close();
    process.exit(0);
  });
});`,
        level: "Hard",
        questions: [
          { q: "What is the difference between operational and programmer errors?", l: "hard" },
          { q: "Why must you exit the process after an uncaughtException?", l: "hard" },
          { q: "How do you implement graceful shutdown in Node.js?", l: "hard" },
          { q: "What is the difference between unhandledRejection and uncaughtException?", l: "med" },
          { q: "How do you implement centralized logging in a Node.js app?", l: "med" },
        ]
      },
      {
        label: "Environment & Config",
        concept: "12-factor app: config in environment, not code. dotenv loads .env locally. Never commit .env (add to .gitignore). Use .env.example as template. Config module or custom config.js centralizes access. Different .env per environment.",
        code: `// config.js — centralized config
require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES: process.env.JWT_EXPIRES || '15m',
  NODE_ENV: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production'
};

// .env.example (commit this)
// MONGO_URI=
// JWT_SECRET=`,
        level: "Easy",
        questions: [
          { q: "What is the 12-factor app methodology for configuration?", l: "hard" },
          { q: "How do you manage different configs for dev/staging/production?", l: "med" },
          { q: "What happens if an environment variable is missing — how do you handle it?", l: "med" },
          { q: "Why should you never commit .env files?", l: "easy" },
          { q: "How do you validate that all required env vars are present at startup?", l: "hard" },
        ]
      },
      {
        label: "Performance",
        concept: "Connection pooling: mongoose manages a pool (default 5 connections). Caching: Redis for DB results, avoid redundant queries. Compression: gzip responses. Profile with clinic.js. Avoid blocking the event loop with sync operations.",
        code: `// Connection pool
mongoose.connect(URI, {
  maxPoolSize: 10,  // concurrent connections
  minPoolSize: 2
});

// Redis cache pattern
const cached = await redis.get(\`user:\${id}\`);
if (cached) return JSON.parse(cached);

const user = await User.findById(id).lean();
await redis.setex(\`user:\${id}\`, 3600, JSON.stringify(user));
return user;

// Compress responses
app.use(compression());`,
        level: "Hard",
        questions: [
          { q: "What is connection pooling and why is it important?", l: "med" },
          { q: "How do you implement a cache-aside pattern with Redis?", l: "hard" },
          { q: "How do you avoid blocking the event loop?", l: "hard" },
          { q: "What is the difference between gzip and brotli compression?", l: "hard" },
          { q: "How would you profile and find performance bottlenecks in Node.js?", l: "hard" },
        ]
      }
    ]
  },

  sql: {
    label: "SQL",
    color: "#f59e0b",
    icon: "🗄️",
    x: 210,
    y: 370,
    overview: "Structured Query Language for relational databases. Must-know for backend roles — MySQL, PostgreSQL heavily used in production. Master JOINs, indexing, normalization.",
    nodes: [
      {
        label: "SQL Basics & Queries",
        concept: "SELECT retrieves data. WHERE filters rows. ORDER BY sorts. LIMIT/OFFSET for pagination. DISTINCT removes duplicates. Comparison: =, !=, <, >, IN, LIKE, BETWEEN. Logical: AND, OR, NOT.",
        code: `-- Basic SELECT with filtering
SELECT first_name, last_name, salary 
FROM employees 
WHERE department = 'Engineering' 
  AND salary > 50000 
ORDER BY salary DESC 
LIMIT 10;

-- DISTINCT to remove duplicates
SELECT DISTINCT department FROM employees;

-- LIKE for pattern matching
SELECT * FROM users WHERE email LIKE '%@gmail.com';

-- BETWEEN for ranges
SELECT * FROM orders WHERE created_at BETWEEN '2024-01-01' AND '2024-12-31';`,
        level: "Easy",
        docsLink: "https://www.postgresql.org/docs/current/sql-select.html",
        practiceLinks: [
          { title: "SQL Basics on LeetCode", url: "https://leetcode.com/problemset/database/" },
          { title: "HackerRank SQL Practice", url: "https://www.hackerrank.com/domains/sql" },
          { title: "SQLZoo Tutorial", url: "https://sqlzoo.net/" },
        ],
        questions: [
          {
            q: "What is the difference between WHERE and HAVING?",
            l: "easy",
            hint: "WHERE filters BEFORE grouping (filters rows). HAVING filters AFTER grouping (filters groups). Use WHERE with columns, HAVING with aggregate functions."
          },
          {
            q: "How does LIKE pattern matching work? Give examples.",
            l: "easy",
            hint: "% = any chars, _ = single char. '%gmail.com' ends with gmail.com. 'A%' starts with A. 'A_B' = A + any char + B."
          },
          {
            q: "What is the difference between DISTINCT and GROUP BY?",
            l: "med",
            hint: "DISTINCT removes duplicate rows (SELECT DISTINCT col). GROUP BY groups rows + allows aggregation (COUNT, SUM, etc). Use GROUP BY when you need aggregates."
          },
          {
            q: "How do you implement pagination in SQL?",
            l: "med",
            hint: "Use LIMIT + OFFSET: LIMIT 10 OFFSET 20 (page 3). Better: keyset/cursor based with WHERE id > last_id ORDER BY id LIMIT 10 (O(1), no offset scan)."
          },
          {
            q: "What are the different wildcard characters in SQL?",
            l: "easy",
            hint: "% (zero or more chars), _ (exactly one char). Example: 'A%' = starts with A, '%tion' = ends with tion, 'A__%' = starts with A + at least 2 more chars."
          },
        ]
      },
      {
        label: "JOINs",
        concept: "INNER JOIN: only matching rows from both tables. LEFT JOIN: all from left + matches from right (nulls if no match). RIGHT JOIN: all from right. FULL OUTER JOIN: all from both. CROSS JOIN: Cartesian product. SELF JOIN: table joined with itself.",
        code: `-- INNER JOIN (only matching records)
SELECT users.name, orders.total 
FROM users 
INNER JOIN orders ON users.id = orders.user_id;

-- LEFT JOIN (all users, even without orders)
SELECT users.name, COALESCE(COUNT(orders.id), 0) as order_count
FROM users 
LEFT JOIN orders ON users.id = orders.user_id
GROUP BY users.id, users.name;

-- SELF JOIN (find employees with same manager)
SELECT e1.name AS employee, e2.name AS coworker
FROM employees e1
JOIN employees e2 ON e1.manager_id = e2.manager_id
WHERE e1.id != e2.id;`,
        level: "Medium",
        docsLink: "https://www.postgresql.org/docs/current/tutorial-join.html",
        videoLink: "https://www.youtube.com/watch?v=9yeOJ0ZMUYw",
        practiceLinks: [
          { title: "LeetCode SQL JOIN Problems", url: "https://leetcode.com/problemset/database/?topicSlugs=database&difficulty=MEDIUM" },
          { title: "SQL JOIN Exercises", url: "https://www.w3resource.com/sql-exercises/joins-hr/" },
        ],
        questions: [
          {
            q: "What is the difference between INNER JOIN and LEFT JOIN?",
            l: "easy",
            hint: "INNER: only matching rows. LEFT: all from left table + matches from right (NULL if no match). Use LEFT to find 'users with NO orders'."
          },
          {
            q: "When would you use a SELF JOIN? Give a real example.",
            l: "med",
            hint: "Join table to itself. Example: employee-manager relationship (both in same table), find duplicate emails, hierarchical data like org charts or category trees."
          },
          {
            q: "What is a CROSS JOIN and when is it useful?",
            l: "med",
            hint: "Cartesian product: every row from table1 × every row from table2. Rarely used. Use case: generate all combinations (sizes × colors for products)."
          },
          {
            q: "How do you find users who have never placed an order?",
            l: "med",
            hint: "LEFT JOIN + WHERE orders.id IS NULL. SELECT users.* FROM users LEFT JOIN orders ON users.id = orders.user_id WHERE orders.id IS NULL;"
          },
          {
            q: "What is the difference between ON and WHERE in JOINs?",
            l: "hard",
            hint: "ON: join condition (which rows to match). WHERE: filters AFTER join. For INNER JOIN, same result. For LEFT JOIN, WHERE can turn it into INNER (removes unmatched rows)."
          },
        ]
      },
      {
        label: "Aggregate Functions",
        concept: "Aggregate functions: COUNT(), SUM(), AVG(), MIN(), MAX(). GROUP BY groups rows with same values. HAVING filters groups (use after GROUP BY). Always put non-aggregated columns in GROUP BY.",
        code: `-- Count orders per user
SELECT user_id, COUNT(*) as order_count, SUM(total) as total_spent
FROM orders
GROUP BY user_id
HAVING COUNT(*) > 5
ORDER BY total_spent DESC;

-- Average salary by department
SELECT department, AVG(salary) as avg_salary, COUNT(*) as emp_count
FROM employees
GROUP BY department;

-- Multiple aggregates
SELECT 
  DATE_TRUNC('month', created_at) as month,
  COUNT(*) as total_orders,
  SUM(amount) as revenue,
  AVG(amount) as avg_order_value
FROM orders
GROUP BY month
ORDER BY month DESC;`,
        level: "Medium",
        docsLink: "https://www.postgresql.org/docs/current/functions-aggregate.html",
        practiceLinks: [
          { title: "Aggregation Problems", url: "https://leetcode.com/tag/database/" },
          { title: "HackerRank Aggregation", url: "https://www.hackerrank.com/domains/sql?filters%5Bsubdomains%5D%5B%5D=aggregation" },
        ],
        questions: [
          {
            q: "What is the difference between COUNT(*) and COUNT(column)?",
            l: "easy",
            hint: "COUNT(*) counts ALL rows including NULLs. COUNT(column) counts NON-NULL values only. COUNT(DISTINCT col) counts unique non-null values."
          },
          {
            q: "Why must non-aggregated columns be in GROUP BY?",
            l: "med",
            hint: "SQL needs to know how to group rows. Non-aggregated columns define groups. Without GROUP BY, database doesn't know which row to pick (ambiguous)."
          },
          {
            q: "Can you use aggregate functions in WHERE clause? Why/why not?",
            l: "med",
            hint: "NO! WHERE filters BEFORE grouping (individual rows). Use HAVING to filter aggregates AFTER grouping. Example: HAVING COUNT(*) > 5, not WHERE COUNT(*) > 5."
          },
          {
            q: "How do you get the top 3 highest-paid employees per department?",
            l: "hard",
            hint: "Use window functions: ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) as rn, then WHERE rn <= 3. Or use subquery with LIMIT."
          },
          {
            q: "What does GROUP BY NULL do?",
            l: "hard",
            hint: "Treats all NULLs as one group (NULLs are considered equal in GROUP BY). Useful when grouping by nullable columns. All NULL values go into same group."
          },
        ]
      },
      {
        label: "Subqueries & CTEs",
        concept: "Subquery: query inside another query. Can be in SELECT, FROM (derived table), WHERE. Correlated subquery: references outer query. CTE (WITH): named temporary result set, more readable. Recursive CTEs for hierarchical data.",
        code: `-- Subquery in WHERE (scalar subquery)
SELECT name, salary 
FROM employees 
WHERE salary > (SELECT AVG(salary) FROM employees);

-- Subquery in FROM (derived table)
SELECT dept, MAX(avg_salary) 
FROM (
  SELECT department as dept, AVG(salary) as avg_salary
  FROM employees GROUP BY department
) AS dept_avg
GROUP BY dept;

-- CTE (WITH clause) - more readable!
WITH dept_salaries AS (
  SELECT department, AVG(salary) as avg_sal
  FROM employees GROUP BY department
)
SELECT * FROM dept_salaries WHERE avg_sal > 60000;

-- Recursive CTE (organizational hierarchy)
WITH RECURSIVE org_chart AS (
  SELECT id, name, manager_id, 1 as level
  FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, e.manager_id, oc.level + 1
  FROM employees e
  JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT * FROM org_chart;`,
        level: "Hard",
        docsLink: "https://www.postgresql.org/docs/current/queries-with.html",
        videoLink: "https://www.youtube.com/watch?v=m1CcJr8RXqI",
        practiceLinks: [
          { title: "Advanced SQL on LeetCode", url: "https://leetcode.com/problemset/database/?difficulty=HARD" },
          { title: "CTE Practice Problems", url: "https://mode.com/sql-tutorial/sql-sub-queries/" },
        ],
        questions: [
          {
            q: "What is a correlated subquery? How does it differ from non-correlated?",
            l: "med",
            hint: "Correlated: subquery references outer query (runs per row of outer query, SLOW). Non-correlated: independent subquery (runs once). Example: WHERE salary > (SELECT AVG(salary) FROM employees WHERE dept = outer.dept)"
          },
          {
            q: "When should you use a CTE instead of a subquery?",
            l: "med",
            hint: "CTEs are more readable, can be referenced multiple times, better for debugging. Use for: complex queries, recursive queries, when subquery is used >1 time. Performance: usually same."
          },
          {
            q: "What is a recursive CTE and when would you use it?",
            l: "hard",
            hint: "CTE that references itself. Use for: hierarchical data (org charts, file trees, graphs), finding paths, bill of materials. Base case + recursive union."
          },
          {
            q: "Can you use a subquery in a SELECT clause? Give an example.",
            l: "med",
            hint: "YES! Scalar subquery (returns single value): SELECT name, (SELECT COUNT(*) FROM orders WHERE user_id = users.id) as order_count FROM users;"
          },
          {
            q: "What is the N+1 problem in SQL and how do subqueries solve it?",
            l: "hard",
            hint: "N+1: 1 query + N queries per row (in code loop). Solution: JOIN or subquery in SELECT to fetch all data in 1-2 queries instead of N+1."
          },
        ]
      },
      {
        label: "Indexes & Performance",
        concept: "Index is a data structure (usually B-tree) that speeds up SELECT by avoiding full table scans. Create on columns used in WHERE, JOIN, ORDER BY. Downsides: slower INSERTs/UPDATEs, uses storage. Use EXPLAIN to analyze query performance.",
        code: `-- Create single-column index
CREATE INDEX idx_users_email ON users(email);

-- Composite index (order matters!)
CREATE INDEX idx_emp_dept_salary ON employees(department, salary DESC);

-- Unique index
CREATE UNIQUE INDEX idx_users_username ON users(username);

-- Partial index (PostgreSQL)
CREATE INDEX idx_active_users ON users(last_login) WHERE active = true;

-- Check query plan
EXPLAIN ANALYZE
SELECT * FROM users WHERE email = 'test@example.com';
-- Look for 'Index Scan' (good) vs 'Seq Scan' (bad for large tables)`,
        level: "Hard",
        docsLink: "https://www.postgresql.org/docs/current/indexes.html",
        videoLink: "https://www.youtube.com/watch?v=HubezKbFL7E",
        practiceLinks: [
          { title: "Database Performance Tuning", url: "https://use-the-index-luke.com/" },
          { title: "PostgreSQL Indexing", url: "https://www.postgresql.org/docs/current/sql-createindex.html" },
        ],
        questions: [
          {
            q: "What is the difference between Seq Scan and Index Scan?",
            l: "med",
            hint: "Seq Scan (Sequential) = full table scan, reads ALL rows (slow on large tables). Index Scan = uses B-tree index, reads only needed rows (fast). Check with EXPLAIN."
          },
          {
            q: "Why do indexes slow down INSERT/UPDATE/DELETE?",
            l: "med",
            hint: "Every write must UPDATE all indexes on that table. More indexes = more overhead. Trade-off: faster reads, slower writes. Don't over-index!"
          },
          {
            q: "What is a composite index and when is it better than multiple single indexes?",
            l: "hard",
            hint: "Multi-column index. Order matters (leftmost prefix rule)! Covers queries with: dept, or dept+salary. NOT just salary. Better than separate indexes for combined filters."
          },
          {
            q: "How does EXPLAIN ANALYZE help optimize queries?",
            l: "med",
            hint: "Shows query execution plan: which indexes used, estimated vs actual rows, execution time, join methods. Look for: Seq Scan on large tables, high cost, nested loops."
          },
          {
            q: "What is a covering index and why is it faster?",
            l: "hard",
            hint: "Index contains ALL columns needed by query (Index-Only Scan). Database never touches table. Super fast! Example: index on (dept, salary) covers SELECT salary WHERE dept='IT'."
          },
        ]
      },
      {
        label: "Transactions & ACID",
        concept: "Transaction: group of SQL operations as single unit. ACID: Atomicity (all or nothing), Consistency (valid state), Isolation (concurrent txns don't interfere), Durability (committed = permanent). BEGIN/COMMIT/ROLLBACK.",
        code: `-- Basic transaction
BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;  -- Both updates happen, or none (ROLLBACK on error)

-- With error handling (PostgreSQL)
BEGIN;
  INSERT INTO orders (user_id, total) VALUES (1, 100);
  UPDATE inventory SET stock = stock - 1 WHERE product_id = 5;
  -- If error occurs, automatically ROLLBACK
COMMIT;

-- Savepoints (partial rollback)
BEGIN;
  INSERT INTO users VALUES (1, 'Alice');
  SAVEPOINT sp1;
  INSERT INTO users VALUES (2, 'Bob');
  ROLLBACK TO sp1;  -- Undo Bob, keep Alice
COMMIT;`,
        level: "Hard",
        docsLink: "https://www.postgresql.org/docs/current/tutorial-transactions.html",
        videoLink: "https://www.youtube.com/watch?v=P80Js_qClUE",
        practiceLinks: [
          { title: "Transaction Isolation Levels", url: "https://www.postgresql.org/docs/current/transaction-iso.html" },
        ],
        questions: [
          {
            q: "What does ACID stand for? Explain each property.",
            l: "med",
            hint: "Atomicity: all or nothing. Consistency: valid state (constraints satisfied). Isolation: concurrent txns don't interfere. Durability: committed data survives crashes (written to disk)."
          },
          {
            q: "What happens if COMMIT fails during a transaction?",
            l: "hard",
            hint: "Entire transaction is ROLLED BACK (atomicity). Data returns to state before BEGIN. Common causes: constraint violations, disk full, network issues."
          },
          {
            q: "What is the difference between READ COMMITTED and SERIALIZABLE?",
            l: "hard",
            hint: "READ COMMITTED: sees committed data (default, allows non-repeatable reads). SERIALIZABLE: strictest, prevents all anomalies (as if txns ran serially, can cause rollbacks)."
          },
          {
            q: "When would you use SAVEPOINT in a transaction?",
            l: "med",
            hint: "Partial rollback within transaction. Use case: insert order + items, if item fails, rollback item only (not entire order). Complex multi-step operations."
          },
          {
            q: "What is the cost of using transactions? When NOT to use them?",
            l: "hard",
            hint: "Cost: locks, slower (waits for COMMIT), can deadlock. Don't use for: single operation (implicit txn), read-only, long-running (blocks others). Use for: multi-table writes needing atomicity."
          },
        ]
      },
      {
        label: "Normalization",
        concept: "Normalization removes redundancy. 1NF: atomic values, unique rows. 2NF: no partial dependencies (all columns depend on whole key). 3NF: no transitive dependencies. BCNF. Denormalization: sometimes duplicate data for read performance.",
        code: `-- ❌ NOT normalized (redundant city/country per order)
orders: id, user_name, user_email, user_city, user_country, product_name, price

-- ✅ Normalized (3NF)
users: id, name, email, city, country
products: id, name, price
orders: id, user_id, product_id, quantity

-- Example: Fix 1NF violation (comma-separated tags)
-- ❌ Bad: posts(id, title, tags) where tags = 'nodejs,react,js'
-- ✅ Good: 
--   posts(id, title)
--   tags(id, name)
--   post_tags(post_id, tag_id)  -- junction table

-- Denormalization for performance (calculated column)
ALTER TABLE users ADD COLUMN total_orders INT DEFAULT 0;
-- Update with trigger when orders inserted`,
        level: "Medium",
        docsLink: "https://en.wikipedia.org/wiki/Database_normalization",
        practiceLinks: [
          { title: "Database Design Course", url: "https://www.youtube.com/watch?v=ztHopE5Wnpc" },
          { title: "Normalization Examples", url: "https://www.guru99.com/database-normalization.html" },
        ],
        questions: [
          {
            q: "What is 1NF, 2NF, and 3NF? Give examples of violations.",
            l: "med",
            hint: "1NF: atomic values (no arrays/CSV). 2NF: no partial dependencies on composite key. 3NF: no transitive dependencies (A→B→C, C should be separate table)."
          },
          {
            q: "What is denormalization and when would you use it?",
            l: "med",
            hint: "Intentionally duplicate data to avoid JOINs (faster reads). Use for: read-heavy systems, analytics, caching calculated values (total_orders). Trade-off: data consistency, slower writes."
          },
          {
            q: "How do you handle many-to-many relationships?",
            l: "easy",
            hint: "Junction/bridge table with two foreign keys. Example: students ↔ courses needs student_courses(student_id, course_id). Composite primary key or separate id."
          },
          {
            q: "Design a database schema for a blog with users, posts, comments, and tags.",
            l: "hard",
            hint: "users(id), posts(id, user_id, title, content), comments(id, post_id, user_id, text), tags(id, name), post_tags(post_id, tag_id). Consider: timestamps, soft deletes, indexes on FKs."
          },
          {
            q: "What are the trade-offs between normalization and denormalization?",
            l: "hard",
            hint: "Normalized: no redundancy, data integrity, slower reads (JOINs). Denormalized: faster reads, redundancy, consistency issues, slower writes. Choose based on read/write ratio."
          },
        ]
      },
      {
        label: "Window Functions",
        concept: "Perform calculations across rows related to current row WITHOUT grouping. ROW_NUMBER, RANK, DENSE_RANK, NTILE. Aggregate window: SUM() OVER. PARTITION BY = group. ORDER BY = sequence. ROWS/RANGE for frame.",
        code: `-- Rank employees by salary per department
SELECT 
  name, department, salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) as rank
FROM employees;

-- Running total
SELECT 
  date, amount,
  SUM(amount) OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) as running_total
FROM sales;

-- Compare with previous row
SELECT 
  date, revenue,
  LAG(revenue, 1) OVER (ORDER BY date) as prev_revenue,
  revenue - LAG(revenue) OVER (ORDER BY date) as growth
FROM monthly_revenue;

-- Top N per group (better than subquery!)
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) as rn
  FROM products
)
SELECT * FROM ranked WHERE rn <= 3;`,
        level: "Hard",
        docsLink: "https://www.postgresql.org/docs/current/tutorial-window.html",
        videoLink: "https://www.youtube.com/watch?v=Ww71knvhQ-s",
        practiceLinks: [
          { title: "Window Functions on LeetCode", url: "https://leetcode.com/tag/window-function/" },
          { title: "Advanced SQL Problems", url: "https://www.windowfunctions.com/" },
        ],
        questions: [
          {
            q: "What is the difference between ROW_NUMBER, RANK, and DENSE_RANK?",
            l: "med",
            hint: "ROW_NUMBER: 1,2,3,4 (unique). RANK: 1,2,2,4 (skip after tie). DENSE_RANK: 1,2,2,3 (no skip). Use for: pagination, rankings, top-N per group."
          },
          {
            q: "How do window functions differ from GROUP BY?",
            l: "med",
            hint: "GROUP BY collapses rows into groups. Window functions keep ALL rows + add calculated column. No grouping! Can use aggregates: SUM() OVER (PARTITION BY dept)."
          },
          {
            q: "What does PARTITION BY do in window functions?",
            l: "easy",
            hint: "Divides rows into groups (like GROUP BY) but doesn't collapse. Calculation resets per partition. Example: RANK() OVER (PARTITION BY dept) ranks within each dept separately."
          },
          {
            q: "How do you get the top 3 products per category using window functions?",
            l: "hard",
            hint: "ROW_NUMBER() OVER (PARTITION BY category ORDER BY sales DESC) as rn, then WHERE rn <= 3. Better than correlated subquery! Use in CTE for readability."
          },
          {
            q: "What is the difference between ROWS and RANGE in window frames?",
            l: "hard",
            hint: "ROWS: physical rows (1 preceding = 1 row before). RANGE: logical range based on ORDER BY value (peers with same value). RANGE handles ties, ROWS doesn't."
          },
        ]
      }
    ]
  },

  full: {
    label: "Full-Stack",
    color: "#c084fc",
    icon: "🚀",
    x: 700,
    y: 600,
    overview: "Where everything connects. System design, real-time features, deployment, security across the stack. These questions separate 5 LPA from 10 LPA candidates.",
    nodes: [
      {
        label: "Projects Portfolio",
        concept: "Build 3-4 production-grade projects showing FULL STACK skills. Must have: Auth, CRUD, real-time features, deployment. Quality > Quantity. GitHub README matters! Deploy everything.",
        code: `// Must-have projects for 5-10 LPA:

1. E-Commerce (MERN)
   - Auth (JWT), Product CRUD, Cart, Orders
   - Payment (Razorpay/Stripe), Admin dashboard
   - Deploy: Vercel + Railway + MongoDB Atlas

2. Real-time Chat App
   - Socket.io, rooms, typing indicators
   - File sharing, message history
   - Online/offline status

3. Social Media Clone
   - Posts, comments, likes, follow system
   - Image upload (Cloudinary), infinite scroll
   - Notifications (Socket.io + MongoDB)

4. Task/Project Management Tool
   - Drag-drop (react-beautiful-dnd)
   - Teams, roles, permissions (RBAC)
   - Real-time collaboration`,
        level: "Hard",
        docsLink: "https://github.com/practical-tutorials/project-based-learning#javascript",
        practiceLinks: [
          { title: "Full-Stack Project Ideas", url: "https://github.com/florinpop17/app-ideas" },
          { title: "MERN Project Examples", url: "https://github.com/topics/mern-stack" },
          { title: "Portfolio Inspiration", url: "https://github.com/codedamn/codedamn-projects" },
        ],
        questions: [
          {
            q: "Walk me through your most complex project.",
            l: "hard",
            hint: "Follow: Problem → Tech choices (why?) → Challenges faced → How you solved → Results/learnings. Show system design thinking!"
          },
          {
            q: "How did you handle authentication in your project?",
            l: "med",
            hint: "JWT with httpOnly cookies, refresh tokens, bcrypt for passwords. Explain WHY each choice (security). Mention what you'd improve."
          },
          {
            q: "What was the biggest technical challenge you faced?",
            l: "hard",
            hint: "Pick something impressive: N+1 queries → aggregation, scaling → Redis caching, race conditions → transactions. Show problem-solving!"
          },
          {
            q: "How did you deploy and scale your application?",
            l: "med",
            hint: "CI/CD pipeline, Docker containers, load balancing, CDN for static assets, MongoDB Atlas, PM2 clustering. Mention monitoring."
          },
          {
            q: "Show me your GitHub. What's your best code?",
            l: "easy",
            hint: "Have clean README, good commit messages, organized folder structure. Point to complex logic: custom hooks, middleware, aggregation pipelines."
          },
        ]
      },
      {
        label: "System Design",
        concept: "For MERN roles: design scalable APIs. Key concepts: horizontal scaling, load balancing, database sharding/replication, CDN for static assets, message queues for async jobs, microservices vs monolith trade-offs.",
        code: `// Scalable MERN architecture:
// Client → CDN (static)
//        → Load Balancer (Nginx)
//          → Node.js instances (cluster/multiple)
//            → MongoDB Atlas (replica set)
//            → Redis (cache + sessions)
//            → S3 (file storage)
//            → Bull Queue (email, notifications)
//
// Rate limit at Nginx level
// JWT + httpOnly cookies
// PM2 for process management`,
        level: "Hard",
        docsLink: "https://github.com/donnemartin/system-design-primer",
        videoLink: "https://www.youtube.com/watch?v=0163cssUxLA",
        practiceLinks: [
          { title: "System Design Interview", url: "https://github.com/checkcheckzz/system-design-interview" },
          { title: "Grokking System Design", url: "https://www.educative.io/courses/grokking-modern-system-design-interview-for-engineers-managers" },
          { title: "ByteByteGo", url: "https://bytebytego.com/" },
        ],
        questions: [
          {
            q: "How would you design a URL shortener with MERN?",
            l: "hard",
            hint: "Generate short code (base62 of counter/hash). Store: {shortCode: longURL, clicks, createdAt}. Index shortCode. Redirect: 301/302. Scale: cache hot URLs in Redis."
          },
          {
            q: "How would you handle 1 million users on your Node.js API?",
            l: "hard",
            hint: "1) Load balancer (Nginx), 2) Horizontal scaling (PM2 cluster), 3) DB indexing + caching (Redis), 4) CDN for static, 5) Rate limiting, 6) Async processing (queues)."
          },
          {
            q: "When would you use a message queue (Bull/RabbitMQ) in MERN?",
            l: "hard",
            hint: "Background jobs: emails, image processing, reports, webhooks. Decouple services, handle spikes, retry failures. Don't block API response!"
          },
          {
            q: "What is the difference between horizontal and vertical scaling?",
            l: "med",
            hint: "Vertical: bigger server (more CPU/RAM). Limited, expensive. Horizontal: more servers. Unlimited, cheaper, needs load balancer. Always prefer horizontal!"
          },
          {
            q: "How do you design a notification system in a MERN app?",
            l: "hard",
            hint: "1) Store notifications in DB, 2) Real-time: Socket.io to push, 3) Queue for email/SMS (Bull), 4) Read/unread status, 5) Pagination for old notifs."
          },
        ]
      },
      {
        label: "WebSocket & Socket.io",
        concept: "HTTP: request-response, stateless. WebSocket: persistent bidirectional connection. Socket.io: rooms (group channels), namespaces (separate concerns), broadcasts. Use for chat, live dashboards, notifications, collaborative editing.",
        code: `// Server
const io = require('socket.io')(server);
io.on('connection', socket => {
  socket.join(socket.handshake.auth.room);
  socket.on('message', (data) => {
    io.to(data.room).emit('message', data); // broadcast
  });
  socket.on('disconnect', () => {
    console.log('user left:', socket.id);
  });
});

// Client
const socket = io({ auth: { room: 'room1', token } });
socket.emit('message', { room:'room1', text:'hi' });`,
        level: "Hard",
        docsLink: "https://socket.io/docs/v4/",
        videoLink: "https://www.youtube.com/watch?v=1BfCnjr_Vjg",
        practiceLinks: [
          { title: "Build Real-time Chat", url: "https://github.com/naltun/awesome-real-time-communications" },
          { title: "Socket.io Examples", url: "https://socket.io/get-started/chat" },
        ],
        questions: [
          {
            q: "What is the difference between WebSocket and HTTP long polling?",
            l: "med",
            hint: "WebSocket: bidirectional, persistent connection, real-time. Long polling: client repeatedly asks server, high latency, more overhead. WebSocket >> long polling."
          },
          {
            q: "How does Socket.io fall back when WebSocket is not supported?",
            l: "hard",
            hint: "Tries: 1) WebSocket, 2) HTTP long-polling, 3) HTTP short-polling. Automatic fallback. Old browsers/proxies may block WS, Socket.io handles it gracefully."
          },
          {
            q: "How do you authenticate a WebSocket connection?",
            l: "hard",
            hint: "Send JWT in: 1) Connection handshake query params, 2) Auth header (custom), 3) Cookie. Verify in io.use() middleware before connection accepted."
          },
          {
            q: "How do Socket.io rooms work? Build a chat room.",
            l: "hard",
            hint: "socket.join('room1'). Broadcast: io.to('room1').emit('msg', data). User can be in multiple rooms. Perfect for chat channels, game lobbies."
          },
          {
            q: "How do you scale Socket.io across multiple Node processes?",
            l: "hard",
            hint: "Use Redis adapter! socket.io-redis syncs events across servers. Client connects to any server, messages broadcast to all via Redis pub/sub."
          },
        ]
      },
      {
        label: "Redis Caching",
        concept: "In-memory key-value store. Use cases: session storage, caching DB results, rate limiting counters, pub/sub messaging, job queues. SET/GET/SETEX (with TTL). Highly available with Redis Sentinel. Cluster for sharding.",
        code: `// Cache DB query result
await redis.setex(\`posts:\${userId}\`, 300, JSON.stringify(posts));

// Rate limiting with Redis
const key = \`ratelimit:\${ip}\`;
const count = await redis.incr(key);
if (count === 1) await redis.expire(key, 60);
if (count > 100) return res.status(429).json({error:'Too many requests'});

// Pub/Sub for notifications
pub.publish('notifications', JSON.stringify({userId, message}));
sub.subscribe('notifications', (msg) => { /* push to socket */ });`,
        level: "Hard",
        docsLink: "https://redis.io/docs/latest/develop/",
        videoLink: "https://www.youtube.com/watch?v=jgpVdJB2sKQ",
        practiceLinks: [
          { title: "Redis University", url: "https://university.redis.com/" },
          { title: "Caching Strategies", url: "https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Strategies.html" },
        ],
        questions: [
          {
            q: "What are the main use cases for Redis in a MERN app?",
            l: "med",
            hint: "1) Cache DB queries, 2) Session storage, 3) Rate limiting, 4) Pub/Sub messaging, 5) Job queues (Bull), 6) Real-time leaderboards/counters."
          },
          {
            q: "What is cache invalidation and why is it hard?",
            l: "hard",
            hint: "Hardest problem in CS! When to delete/update cache? Strategies: TTL (time), event-based (on DB write), lazy (check on read). Stale data vs performance tradeoff."
          },
          {
            q: "How would you implement rate limiting using Redis?",
            l: "hard",
            hint: "Use INCR + EXPIRE. Key: ratelimit:IP. INCR increments, EXPIRE sets TTL on first hit. If count > limit, reject. Fast, distributed, accurate."
          },
          {
            q: "What is the difference between Redis pub/sub and a message queue (Bull)?",
            l: "hard",
            hint: "Pub/sub: fire-and-forget, no persistence, all subscribers get msg. Queue: persistent, one consumer processes, retries on failure. Use queue for jobs!"
          },
          {
            q: "How does Redis handle data persistence?",
            l: "hard",
            hint: "RDB: periodic snapshots (fast, data loss possible). AOF: append-only file, logs every write (slower, more durable). Can use both!"
          },
        ]
      },
      {
        label: "Deployment",
        concept: "Frontend: Vercel/Netlify (automatic CI/CD, CDN). Backend: Railway/Render/EC2. DB: MongoDB Atlas. Reverse proxy: Nginx (SSL termination, rate limiting, serve static). Process manager: PM2. HTTPS everywhere. Environment separation.",
        code: `# Nginx config (simplified)
server {
  listen 443 ssl;
  server_name api.example.com;

  location /api {
    proxy_pass http://localhost:5000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
  }

  location / {
    root /var/www/dist;
    try_files $uri /index.html; # SPA routing
  }
}

# PM2
pm2 start app.js -i max --name api
pm2 save && pm2 startup`,
        level: "Medium",
        questions: [
          { q: "What does Nginx do as a reverse proxy for Node.js?", l: "med" },
          { q: "How do you set up CI/CD for a MERN app?", l: "hard" },
          { q: "How do you handle environment variables in production deployment?", l: "med" },
          { q: "What is zero-downtime deployment and how do you achieve it?", l: "hard" },
          { q: "How do you configure Nginx to serve a React SPA + Node API?", l: "hard" },
        ]
      },
      {
        label: "Security Full-Stack",
        concept: "XSS: inject malicious scripts. Prevent with CSP headers + sanitization. CSRF: forged cross-site requests. Prevent with SameSite cookies + CSRF tokens. SQL/NoSQL injection: sanitize inputs. HTTPS: encrypt in transit. Security headers: helmet.",
        code: `// Content Security Policy
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'"],
    styleSrc: ["'self'", 'https://fonts.googleapis.com'],
    imgSrc: ["'self'", 'data:', 'https:'],
  }
}));

// SameSite cookie prevents CSRF
res.cookie('token', jwt, {
  httpOnly: true,  // no JS access (XSS safe)
  secure: true,    // HTTPS only
  sameSite: 'strict' // CSRF safe
});`,
        level: "Hard",
        docsLink: "https://cheatsheetseries.owasp.org/",
        practiceLinks: [
          { title: "Web Security Academy", url: "https://portswigger.net/web-security" },
          { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
        ],
        questions: [
          { q: "What is the difference between XSS and CSRF attacks?", l: "med" },
          { q: "How does Content Security Policy (CSP) prevent XSS?", l: "hard" },
          { q: "Why does httpOnly prevent XSS but not CSRF?", l: "hard" },
          { q: "How does SameSite=strict prevent CSRF attacks?", l: "hard" },
          { q: "What is a timing attack on authentication and how do you prevent it?", l: "hard" },
        ]
      },
      {
        label: "HR & Behavioral",
        concept: "Technical skills get you interview. Soft skills get you job. STAR method: Situation, Task, Action, Result. Be honest, show growth mindset, culture fit matters!",
        code: `// Common HR Questions - Prepare answers:

1. Tell me about yourself
   → 2-min pitch: Education → Skills → Projects → Why this company
   ❌ Don't: life story, irrelevant details
   ✅ Do: confident, concise, enthusiastic

2. Why should we hire you?
   → Match your skills to their needs
   → Mention specific projects/achievements
   → Show passion for learning

3. What's your biggest weakness?
   → Real weakness + how you're improving
   Example: "Public speaking - joined Toastmasters"
   ❌ Don't: "I'm too perfect" or "I work too hard"

4. Where do you see yourself in 5 years?
   → Growth in tech skills, leadership
   → Align with company growth path
   ❌ Don't: "Own my startup" (they want retention)

5. Tell me about a time you failed
   → STAR method, focus on LEARNING
   → Show resilience, problem-solving`,
        level: "Easy",
        docsLink: "https://www.themuse.com/advice/behavioral-interview-questions-answers-examples",
        practiceLinks: [
          { title: "50 HR Questions", url: "https://www.indeed.com/career-advice/interviewing/top-interview-questions-and-answers" },
          { title: "STAR Method Guide", url: "https://www.indeed.com/career-advice/interviewing/how-to-use-the-star-interview-response-technique" },
        ],
        questions: [
          {
            q: "Tell me about yourself (2-minute pitch)",
            l: "easy",
            hint: "Education → Key skills (MERN) → Best 1-2 projects → Why this role/company. Practice until natural!"
          },
          {
            q: "Why do you want to work here?",
            l: "easy",
            hint: "Research company! Mention: their tech stack, products, culture, growth opportunities. Show genuine interest, not just 'need job'."
          },
          {
            q: "Describe a time you worked in a team and had conflict",
            l: "med",
            hint: "STAR: situation → your role → how you resolved (communication, compromise) → positive outcome. Show maturity!"
          },
          {
            q: "What's your salary expectation?",
            l: "med",
            hint: "Research market rate. Say range: '5-7 LPA based on market & responsibilities'. Let them offer first if possible. Show flexibility."
          },
          {
            q: "Do you have any questions for us?",
            l: "easy",
            hint: "ALWAYS ask! 1) Team structure? 2) Day-to-day work? 3) Tech stack/tools? 4) Growth path? 5) Next steps? Shows interest!"
          },
        ]
      },
      {
        label: "Salary Negotiation",
        concept: "Never give number first. Research market rates (Glassdoor, AmbitionBox). Know your worth. 5-7 LPA for good fresher, 7-10 LPA with good projects/internship. Negotiate total package, not just base.",
        code: `// NEGOTIATION STRATEGY:

1. DELAY THE QUESTION
   Recruiter: 'Expected salary?'
   You: 'I'm flexible. What's the range for this role?'
   → Let them say first!
   → Shows you value role over just money

2. GIVE RANGE (if forced)
   → Research: Glassdoor, AmbitionBox, Levels.fyi
   → Fresher MERN: 4-8 LPA (varies by city/company)
   → Say: '5-7 LPA based on industry standards'
   → Anchor high, but reasonable

3. NEGOTIATION TACTICS
   If offer is low:
   → Don't say yes immediately (seems desperate)
   → 'Thank you! Can I think over the weekend?'
   → Ask: 'Is there flexibility in base/bonus/stocks?'
   → Mention other offers (if true): 'I have another at X'
   
   If offer is good:
   → Still ask! 'This is great. Any chance for 0.5L more?'
   → Worst case: they say no. Best: free money!

4. WHAT TO NEGOTIATE
   → Base salary (most important)
   → Joining bonus
   → Performance bonus %
   → Work from home days
   → Learning budget
   → Notice period

5. RED FLAGS
   ❌ No offer letter
   ❌ Unpaid 'training period'
   ❌ Salary paid in cash
   ❌ No EPF/insurance`,
        level: "Medium",
        practiceLinks: [
          { title: "Salary Data India", url: "https://www.ambitionbox.com/salaries" },
          { title: "Negotiation Guide", url: "https://www.levels.fyi/blog/how-to-negotiate.html" },
        ],
        questions: [
          {
            q: "What are your salary expectations?",
            l: "med",
            hint: "Deflect: 'What's the range for this role?' OR give range: '5-7 LPA based on market research & my skills'. Research AmbitionBox first!"
          },
          {
            q: "This is our final offer, take it or leave it",
            l: "hard",
            hint: "Usually bluff! Pause, say: 'I really want to work here. Any flexibility on [X]?' OR 'Can we revisit after 6 months?' OR accept if truly good."
          },
          {
            q: "Why do you think you deserve this salary?",
            l: "med",
            hint: "Match skills to value: 'Full-stack MERN, 3 production projects deployed, X users, solved Y problem. Market rate for my skills is Z.' Confidence!"
          },
          {
            q: "We can only offer you 4 LPA for now",
            l: "med",
            hint: "If too low: 'Based on market & my skills, I was expecting 5-6. Is there room?' Mention: projects, skills, other offers. Be ready to walk away respectfully."
          },
          {
            q: "When can you join?",
            l: "easy",
            hint: "Don't say 'immediately' (seems desperate). Say: '2-3 weeks' (shows you'll give current/college proper notice - professional!)"
          },
        ]
      }
    ]
  }
};

// Ticker data for recap section
export const TICKS = [
  { t: "Event Loop Phases", c: "#a3e635" },
  { t: "Virtual DOM Diffing", c: "#61dafb" },
  { t: "JWT httpOnly Cookie", c: "#ff6b35" },
  { t: "Aggregation $match first", c: "#00ed64" },
  { t: "useReducer vs useState", c: "#61dafb" },
  { t: "bcrypt Salt Rounds", c: "#a3e635" },
  { t: "$lookup = LEFT JOIN", c: "#00ed64" },
  { t: "Redis Cache-Aside Pattern", c: "#c084fc" },
  { t: "process.nextTick() priority", c: "#a3e635" },
  { t: "N+1 → $lookup fix", c: "#c084fc" },
  { t: "Cursor-based Pagination", c: "#00ed64" },
  { t: "React.memo shallow compare", c: "#61dafb" },
  { t: "Middleware 4 params = Error", c: "#ff6b35" },
  { t: "STUN vs TURN servers", c: "#c084fc" },
  { t: "Embed vs Reference tradeoff", c: "#00ed64" },
  { t: "Refresh Token Rotation", c: "#ff6b35" },
  { t: "useEffect cleanup fn", c: "#61dafb" },
  { t: "Clustering = one per CPU", c: "#a3e635" },
  { t: "XSS → httpOnly cookie", c: "#c084fc" },
  { t: "CSRF → SameSite=strict", c: "#c084fc" },
  { t: "Compound Index ESR rule", c: "#00ed64" },
  { t: "Promise.all vs allSettled", c: "#a3e635" },
  { t: "Stream pipe() back-pressure", c: "#a3e635" },
  { t: "RBAC least privilege", c: "#ff6b35" },
  { t: "Code Splitting lazy()+Suspense", c: "#61dafb" },
  { t: "MongoSanitize NoSQL injection", c: "#ff6b35" },
  { t: "useMemo memoize value", c: "#61dafb" },
  { t: "Graceful shutdown SIGTERM", c: "#a3e635" },
  { t: "WebSocket persistent bidirectional", c: "#c084fc" },
  { t: "Socket.io Rooms broadcast", c: "#c084fc" },
  { t: "INNER JOIN → only matches", c: "#f59e0b" },
  { t: "LEFT JOIN → all from left", c: "#f59e0b" },
  { t: "WHERE before GROUP BY", c: "#f59e0b" },
  { t: "HAVING after GROUP BY", c: "#f59e0b" },
  { t: "Index Scan vs Seq Scan", c: "#f59e0b" },
  { t: "Window Functions keep rows", c: "#f59e0b" },
  { t: "ACID: Atomicity Consistency Isolation Durability", c: "#f59e0b" },
  { t: "3NF: No transitive dependencies", c: "#f59e0b" },
  { t: "COUNT(*) vs COUNT(column)", c: "#f59e0b" },
  { t: "Composite Index leftmost prefix", c: "#f59e0b" },
  { t: "Cursor pagination > OFFSET", c: "#f59e0b" },
  { t: "CTE = WITH clause readability", c: "#f59e0b" },
  { t: "💡 Build 3-4 real projects", c: "#c084fc" },
  { t: "💡 Deploy everything publicly", c: "#c084fc" },
  { t: "💡 Think aloud during coding", c: "#c084fc" },
  { t: "💡 Ask questions before solving", c: "#c084fc" },
  { t: "💡 STAR method for HR questions", c: "#c084fc" },
  { t: "💡 Research company before interview", c: "#c084fc" },
  { t: "💡 Never give salary first", c: "#c084fc" },
  { t: "💡 Send thank-you email after", c: "#c084fc" },
  { t: "💡 Confidence > Perfection", c: "#c084fc" },
  { t: "💡 Every interview is practice", c: "#c084fc" },
];
