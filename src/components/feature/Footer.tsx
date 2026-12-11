import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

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
              {t('footer.tagline')}
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-background-50">
              <a href="#study" className="hover:underline">{t('footer.study')}</a>
            </h4>
            <ul className="space-y-2.5 text-sm text-background-50/70">
              <li><Link to="/calendar" className="hover:text-background-50 transition-colors">{t('footer.studyCalendar')}</Link></li>
              <li><Link to="/learn" className="hover:text-background-50 transition-colors">{t('footer.learn')}</Link></li>
              <li><Link to="/practice" className="hover:text-background-50 transition-colors">{t('footer.practice')}</Link></li>
              <li><Link to="/flashcards" className="hover:text-background-50 transition-colors">{t('footer.flashcards')}</Link></li>
              <li><Link to="/papers" className="hover:text-background-50 transition-colors">{t('footer.pastPapers')}</Link></li>
              <li><Link to="/resources" className="hover:text-background-50 transition-colors">{t('footer.books')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-background-50">
              <a href="#levels" className="hover:underline">{t('footer.levels')}</a>
            </h4>
            <ul className="space-y-2.5 text-sm text-background-50/70">
              <li><a href="#igcse" className="hover:text-background-50 transition-colors">{t('footer.igcse')}</a></li>
              <li><a href="#alevel" className="hover:text-background-50 transition-colors">{t('footer.aLevel')}</a></li>
              <li><a href="#boards" className="hover:text-background-50 transition-colors">{t('footer.examBoards')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm mb-4 text-background-50">{t('footer.getStarted')}</h4>
            <ul className="space-y-2.5 text-sm text-background-50/70">
              <li><Link to="/auth?mode=signup" className="hover:text-background-50 transition-colors">{t('footer.createAccount')}</Link></li>
              <li><Link to="/auth" className="hover:text-background-50 transition-colors">{t('footer.signIn')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-background-50/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background-50/50">
          <p>© {new Date().getFullYear()} StudyHub. {t('footer.copyright')}</p>
          <p>{t('footer.pastPapersNote')}</p>
        </div>
      </div>
    </footer>
  );
}