export const Footer = () => {
  return (
    <footer className="bg-white/50 border-t border-gray-100 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🍬</span>
            <span className="font-display font-bold text-gradient">Sweet Shop</span>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Sweet Shop. Made with 💖 and lots of sugar.
          </p>

          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">
              Terms
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">
              Privacy
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
