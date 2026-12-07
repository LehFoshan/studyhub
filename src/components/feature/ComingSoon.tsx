import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

type Props = {
  title: string;
  description: string;
  icon: string;
};

export default function ComingSoon({ title, description, icon }: Props) {
  return (
    <div className="min-h-screen bg-background-50 flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-md">
          <span className="w-16 h-16 mx-auto rounded-lg bg-primary-100 text-primary-700 flex items-center justify-center">
            <i className={`${icon} text-3xl`}></i>
          </span>
          <h1 className="mt-6 font-heading text-2xl md:text-3xl font-bold text-foreground-950">
            {title}
          </h1>
          <p className="mt-3 text-foreground-600">{description}</p>
          <Link
            to="/dashboard"
            className="mt-7 inline-block px-5 py-2.5 rounded-full bg-primary-500 text-white text-sm font-semibold hover:bg-primary-600 whitespace-nowrap transition-colors"
          >
            Back to dashboard
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}