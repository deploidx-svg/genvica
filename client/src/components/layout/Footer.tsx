export function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h5 className="text-lg font-bold font-display mb-1">Pharmaceutical Product Showcase</h5>
          <p className="text-slate-400 text-sm">Excellence in every formulation.</p>
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-slate-500 text-xs max-w-md">
            Disclaimer: All information presented on this website is for reference and informational purposes only. 
            This is not an e-commerce platform. Products are not for direct sale online. 
            Consult a healthcare professional for medical advice.
          </p>
          <p className="text-slate-600 text-xs mt-4">
            &copy; {new Date().getFullYear()} Genvica. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
