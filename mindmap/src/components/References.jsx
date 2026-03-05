import React from 'react';
import './References.css';

export function References({ onClose }) {
  return (
    <div className="references-overlay">
      <div className="references-page">
        <div className="references-header">
          <button onClick={onClose} className="back-button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
            Back
          </button>
          <h2 className="references-main-title">📚 Learning Resources</h2>
        </div>

        <div className="references-body">
          <section className="resource-category">
            <h3 className="category-title">🌐 Official Documentation & Courses</h3>
            <div className="resource-grid">
              <a href="https://fullstackopen.com/en/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🎓</div>
                <div className="resource-info">
                  <h4 className="resource-name">Full Stack Open</h4>
                  <p className="resource-desc">Complete MERN stack course by University of Helsinki. Covers React, Node, Express, MongoDB, GraphQL, and TypeScript.</p>
                  <span className="resource-tag">Course</span>
                </div>
              </a>
              
              <a href="https://react.dev/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">⚛️</div>
                <div className="resource-info">
                  <h4 className="resource-name">React Official Docs</h4>
                  <p className="resource-desc">Official React documentation with interactive examples and best practices.</p>
                  <span className="resource-tag">Documentation</span>
                </div>
              </a>

              <a href="https://nodejs.org/docs/latest/api/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🟢</div>
                <div className="resource-info">
                  <h4 className="resource-name">Node.js Documentation</h4>
                  <p className="resource-desc">Official Node.js API reference and guides.</p>
                  <span className="resource-tag">Documentation</span>
                </div>
              </a>

              <a href="https://expressjs.com/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🚂</div>
                <div className="resource-info">
                  <h4 className="resource-name">Express.js</h4>
                  <p className="resource-desc">Fast, unopinionated web framework for Node.js.</p>
                  <span className="resource-tag">Documentation</span>
                </div>
              </a>

              <a href="https://www.mongodb.com/docs/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🍃</div>
                <div className="resource-info">
                  <h4 className="resource-name">MongoDB Documentation</h4>
                  <p className="resource-desc">Complete MongoDB docs including Atlas, queries, and aggregation.</p>
                  <span className="resource-tag">Documentation</span>
                </div>
              </a>

              <a href="https://www.postgresql.org/docs/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🐘</div>
                <div className="resource-info">
                  <h4 className="resource-name">PostgreSQL Docs</h4>
                  <p className="resource-desc">Advanced open-source relational database documentation.</p>
                  <span className="resource-tag">Documentation</span>
                </div>
              </a>

              <a href="https://javascript.info/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">📘</div>
                <div className="resource-info">
                  <h4 className="resource-name">JavaScript.info</h4>
                  <p className="resource-desc">Modern JavaScript tutorial from basics to advanced concepts.</p>
                  <span className="resource-tag">Tutorial</span>
                </div>
              </a>

              <a href="https://developer.mozilla.org/en-US/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🦊</div>
                <div className="resource-info">
                  <h4 className="resource-name">MDN Web Docs</h4>
                  <p className="resource-desc">Complete web development reference by Mozilla.</p>
                  <span className="resource-tag">Reference</span>
                </div>
              </a>
            </div>
          </section>

          <section className="resource-category">
            <h3 className="category-title">💻 MERN Practice Platforms</h3>
            <div className="resource-grid">
              <a href="https://www.frontendmentor.io/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🎯</div>
                <div className="resource-info">
                  <h4 className="resource-name">Frontend Mentor</h4>
                  <p className="resource-desc">Real-world frontend challenges with professional designs. Perfect for React practice.</p>
                  <span className="resource-tag practice">Practice</span>
                </div>
              </a>

              <a href="https://www.greatfrontend.com/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">⭐</div>
                <div className="resource-info">
                  <h4 className="resource-name">GreatFrontEnd</h4>
                  <p className="resource-desc">Frontend interview preparation with React, JavaScript, and system design.</p>
                  <span className="resource-tag practice">Practice</span>
                </div>
              </a>

              <a href="https://bigfrontend.dev/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🔥</div>
                <div className="resource-info">
                  <h4 className="resource-name">BigFrontEnd.dev</h4>
                  <p className="resource-desc">Frontend coding challenges, system design, and real interview questions.</p>
                  <span className="resource-tag practice">Practice</span>
                </div>
              </a>

              <a href="https://www.codedamn.com/projects" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🚀</div>
                <div className="resource-info">
                  <h4 className="resource-name">Codedamn Projects</h4>
                  <p className="resource-desc">Build real-world full-stack projects with MERN stack.</p>
                  <span className="resource-tag practice">Projects</span>
                </div>
              </a>

              <a href="https://www.freecodecamp.org/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🔰</div>
                <div className="resource-info">
                  <h4 className="resource-name">freeCodeCamp</h4>
                  <p className="resource-desc">Free certifications in frontend, backend, and full-stack development.</p>
                  <span className="resource-tag practice">Certification</span>
                </div>
              </a>

              <a href="https://github.com/sadanandpai/frontend-mini-challenges" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🎮</div>
                <div className="resource-info">
                  <h4 className="resource-name">Frontend Mini Challenges</h4>
                  <p className="resource-desc">Collection of frontend challenges to practice React and JavaScript.</p>
                  <span className="resource-tag practice">Challenges</span>
                </div>
              </a>
            </div>
          </section>

          <section className="resource-category">
            <h3 className="category-title">🎥 YouTube Channels</h3>
            <div className="resource-grid">
              <a href="https://www.youtube.com/@TraversyMedia" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">▶️</div>
                <div className="resource-info">
                  <h4 className="resource-name">Traversy Media</h4>
                  <p className="resource-desc">Full-stack web development tutorials and crash courses.</p>
                  <span className="resource-tag youtube">YouTube</span>
                </div>
              </a>

              <a href="https://www.youtube.com/@WebDevSimplified" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">▶️</div>
                <div className="resource-info">
                  <h4 className="resource-name">Web Dev Simplified</h4>
                  <p className="resource-desc">Simplified explanations of complex web development topics.</p>
                  <span className="resource-tag youtube">YouTube</span>
                </div>
              </a>

              <a href="https://www.youtube.com/@Fireship" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">▶️</div>
                <div className="resource-info">
                  <h4 className="resource-name">Fireship</h4>
                  <p className="resource-desc">Quick, high-quality tutorials in 100 seconds.</p>
                  <span className="resource-tag youtube">YouTube</span>
                </div>
              </a>

              <a href="https://www.youtube.com/@freecodecamp" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">▶️</div>
                <div className="resource-info">
                  <h4 className="resource-name">freeCodeCamp</h4>
                  <p className="resource-desc">Long-form comprehensive programming courses.</p>
                  <span className="resource-tag youtube">YouTube</span>
                </div>
              </a>

              <a href="https://www.youtube.com/@NetNinja" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">▶️</div>
                <div className="resource-info">
                  <h4 className="resource-name">The Net Ninja</h4>
                  <p className="resource-desc">In-depth tutorial series on MERN stack technologies.</p>
                  <span className="resource-tag youtube">YouTube</span>
                </div>
              </a>

              <a href="https://www.youtube.com/@academind" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">▶️</div>
                <div className="resource-info">
                  <h4 className="resource-name">Academind</h4>
                  <p className="resource-desc">Professional courses on React, Node.js, and more.</p>
                  <span className="resource-tag youtube">YouTube</span>
                </div>
              </a>
            </div>
          </section>

          <section className="resource-category">
            <h3 className="category-title">🗄️ SQL Resources</h3>
            <div className="resource-grid">
              <a href="https://www.sqltutorial.org/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">📖</div>
                <div className="resource-info">
                  <h4 className="resource-name">SQL Tutorial</h4>
                  <p className="resource-desc">Comprehensive SQL tutorial with practical examples and exercises.</p>
                  <span className="resource-tag">Tutorial</span>
                </div>
              </a>

              <a href="https://mode.com/sql-tutorial/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">📊</div>
                <div className="resource-info">
                  <h4 className="resource-name">Mode SQL Tutorial</h4>
                  <p className="resource-desc">Interactive SQL tutorial with real-world data analysis examples.</p>
                  <span className="resource-tag">Tutorial</span>
                </div>
              </a>

              <a href="https://www.hackerrank.com/domains/sql" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">💪</div>
                <div className="resource-info">
                  <h4 className="resource-name">HackerRank SQL</h4>
                  <p className="resource-desc">Practice SQL queries with progressive difficulty levels.</p>
                  <span className="resource-tag practice">Practice</span>
                </div>
              </a>

              <a href="https://leetcode.com/problemset/database/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🧩</div>
                <div className="resource-info">
                  <h4 className="resource-name">LeetCode SQL</h4>
                  <p className="resource-desc">SQL interview questions from real company interviews.</p>
                  <span className="resource-tag practice">Practice</span>
                </div>
              </a>

              <a href="https://www.sqlzoo.net/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🦁</div>
                <div className="resource-info">
                  <h4 className="resource-name">SQLZoo</h4>
                  <p className="resource-desc">Interactive SQL tutorials with instant feedback.</p>
                  <span className="resource-tag practice">Practice</span>
                </div>
              </a>

              <a href="https://www.w3schools.com/sql/" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🎯</div>
                <div className="resource-info">
                  <h4 className="resource-name">W3Schools SQL</h4>
                  <p className="resource-desc">Quick reference and examples for SQL commands.</p>
                  <span className="resource-tag">Reference</span>
                </div>
              </a>
            </div>
          </section>

          <section className="resource-category">
            <h3 className="category-title">⭐ Essential GitHub Repos for Placements</h3>
            <div className="resource-grid">
              <a href="https://github.com/jwasham/coding-interview-university" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🎓</div>
                <div className="resource-info">
                  <h4 className="resource-name">Coding Interview University</h4>
                  <p className="resource-desc">Complete computer science study plan for becoming a software engineer.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/trekhleb/javascript-algorithms" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">📚</div>
                <div className="resource-info">
                  <h4 className="resource-name">JavaScript Algorithms</h4>
                  <p className="resource-desc">Algorithms and data structures implemented in JavaScript with explanations.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/Chanda-Abdul/Several-Coding-Patterns-for-Solving-Data-Structures-and-Algorithms-Problems-during-Interviews" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🔍</div>
                <div className="resource-info">
                  <h4 className="resource-name">Coding Patterns</h4>
                  <p className="resource-desc">Common coding patterns for solving DSA problems in interviews.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/kdn251/interviews" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">💼</div>
                <div className="resource-info">
                  <h4 className="resource-name">Tech Interview Handbook</h4>
                  <p className="resource-desc">Everything you need to prepare for technical interviews.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/yangshun/tech-interview-handbook" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">📘</div>
                <div className="resource-info">
                  <h4 className="resource-name">Tech Interview Guide</h4>
                  <p className="resource-desc">Curated interview preparation materials for busy engineers.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/DopplerHQ/awesome-interview-questions" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🌟</div>
                <div className="resource-info">
                  <h4 className="resource-name">Awesome Interview Questions</h4>
                  <p className="resource-desc">Curated list of interview questions for various tech stacks.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/30-seconds/30-seconds-of-code" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">⚡</div>
                <div className="resource-info">
                  <h4 className="resource-name">30 Seconds of Code</h4>
                  <p className="resource-desc">Short JavaScript code snippets for common programming tasks.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/sudheerj/reactjs-interview-questions" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">⚛️</div>
                <div className="resource-info">
                  <h4 className="resource-name">React Interview Questions</h4>
                  <p className="resource-desc">500+ React interview questions with detailed answers.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/sudheerj/javascript-interview-questions" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">📝</div>
                <div className="resource-info">
                  <h4 className="resource-name">JavaScript Interview Questions</h4>
                  <p className="resource-desc">1000+ JavaScript interview questions from basic to advanced.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/learning-zone/nodejs-interview-questions" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🟢</div>
                <div className="resource-info">
                  <h4 className="resource-name">Node.js Interview Questions</h4>
                  <p className="resource-desc">Comprehensive Node.js interview preparation guide.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/kamranahmedse/developer-roadmap" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🗺️</div>
                <div className="resource-info">
                  <h4 className="resource-name">Developer Roadmap</h4>
                  <p className="resource-desc">Roadmaps, guides, and resources for developers.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>

              <a href="https://github.com/TheAlgorithms/JavaScript" target="_blank" rel="noopener noreferrer" className="resource-card">
                <div className="resource-icon">🧮</div>
                <div className="resource-info">
                  <h4 className="resource-name">The Algorithms - JavaScript</h4>
                  <p className="resource-desc">All algorithms implemented in JavaScript for education.</p>
                  <span className="resource-tag github">GitHub</span>
                </div>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
