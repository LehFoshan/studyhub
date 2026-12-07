import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-background-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-lg bg-primary-500 text-background-50 flex items-center justify-center font-heading font-bold text-lg">
                S
              </span>
              <span className="font-heading font-bold text-lg">StudyHub</span>
            </div>
            <p className="text-sm text-background-50/70 leading-relaxed">
              Your all-in-one study hub for IGCSE and A Level. Past papers, practice questions, and personalised study goals.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-background-50">
              <a href="#study" className="hover:underline">Study</a>
            </h4>
            <ul className="space-y-2.5 text-sm text-background-50/70">
              <li><Link to="/calendar" className="hover:text-background-50 transition-colors">Study Calendar</Link></li>
              <li><Link to="/learn" className="hover:text-background-50 transition-colors">Learn</Link></li>
              <li><Link to="/practice" className="hover:text-background-50 transition-colors">Cram & Practice</Link></li>
              <li><Link to="/flashcards" className="hover:text-background-50 transition-colors">Flashcards</Link></li>
              <li><Link to="/papers" className="hover:text-background-50 transition-colors">Past Papers</Link></li>
              <li><Link to="/resources" className="hover:text-background-50 transition-colors">Books & Resources</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-background-50">
              <a href="#levels" className="hover:underline">Levels</a>
            </h4>
            <ul className="space-y-2.5 text-sm text-background-50/70">
              <li><a href="#igcse" className="hover:text-background-50 transition-colors">IGCSE</a></li>
              <li><a href="#alevel" className="hover:text-background-50 transition-colors">A Level</a></li>
              <li><a href="#boards" className="hover:text-background-50 transition-colors">Exam Boards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-background-50">Get Started</h4>
            <ul className="space-y-2.5 text-sm text-background-50/70">
              <li><Link to="/auth?mode=signup" className="hover:text-background-50 transition-colors">Create account</Link></li>
              <li><Link to="/auth" className="hover:text-background-50 transition-colors">Sign in</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-background-50/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background-50/50">
          <p>© {new Date().getFullYear()} StudyHub. All rights reserved.</p>
          <p>Past papers are linked to official exam board sources.</p>
        </div>
      </div>
    </footer>
  );
}