
import React from 'react';

const Guidance: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Card */}
      <div className="bg-emerald-800 text-white p-8 rounded-3xl text-center shadow-xl">
        <h2 className="text-2xl font-bold mb-4">রমাদান প্ল্যানার নির্দেশিকা</h2>
        <p className="max-w-2xl mx-auto leading-relaxed text-emerald-100">
          রমাদানকে ফলপ্রসূ করার জন্য এই প্ল্যানার তৈরি করা হয়েছে। এটি কুরআন-সুন্নাহ নির্ধারিত কোনো ফর্মুলা নয়। 
          যে কেউ রমাদানকে সার্থক করতে যেকোনোভাবে প্ল্যান করে আমল করতে পারেন।
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Rules Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-800 mb-6 flex items-center">
            <span className="mr-3 bg-emerald-100 p-2 rounded-lg">✨</span> কিছু নিয়মাবলী
          </h3>
          <ul className="space-y-4">
            {[
              "প্রতিদিনের জন্য একটি আয়াত, একটি হাদীস ও একটি দু'আ দেওয়া হয়েছে।",
              "প্রতিদিন এগুলো অনুবাদসহ মুখস্থ করার চেষ্টা করুন।",
              "পরের দিনের কাজের তালিকা আগের দিন দেখে নিন।",
              "কোনো আমল নির্দিষ্ট দিনে করতে না পারলে পরবর্তী দিনে হলেও করে নিন।",
              "দৈনিক চেকলিস্টের কাজগুলো নিয়মিত করার চেষ্টা করুন।"
            ].map((item, i) => (
              <li key={i} className="flex gap-3 text-slate-700">
                <span className="text-emerald-500 font-bold">•</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Core Purpose */}
        <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100">
           <h3 className="text-xl font-bold text-amber-800 mb-4">মূল উদ্দেশ্য</h3>
           <p className="text-amber-900 leading-relaxed font-medium text-lg mb-6">
             রমাদানের মূল উদ্দেশ্য তাকওয়া অর্জন করা। হারাম বর্জন করে যথাযথভাবে সিয়াম ও অন্যান্য ইবাদত করতে পারলে সার্থক রমাদান হিসেবে পরিগণিত হবে ইন-শা-আল্লাহ।
           </p>
           <div className="bg-white p-4 rounded-2xl border border-amber-200">
             <p className="text-sm font-bold text-amber-600 mb-2">আল্লাহ বলেন:</p>
             <p className="text-slate-700 italic">"হে ঈমানদারগণ! তোমাদের ওপর সিয়াম ফরয করা হয়েছে, যেভাবে ফরয করা হয়েছিল তোমাদের পূর্ববর্তীদের ওপর, যাতে তোমরা তাকওয়া অবলম্বন কর।" (সুরা বাকারা, আয়াত: ১৮৩)</p>
           </div>
        </div>
      </div>

      {/* Do's and Don'ts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100">
          <h3 className="text-xl font-bold text-emerald-600 mb-6">করণীয়</h3>
          <ul className="space-y-3">
            {[
              "আল্লাহ তা'আলার ওপর আস্থা রাখুন।",
              "সালাত সুন্দর করে ধীরস্থিরভাবে আদায় করুন।",
              "কুরআন পড়ুন যথাযথভাবে বুঝে পড়ার চেষ্টা করুন।",
              "গোপনে দান করুন।",
              "অভাবীদের জন্য ব্যয় করুন।",
              "চক্ষু অবনত রাখুন এবং পর্দা পালন করুন।"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 bg-emerald-50/50 p-3 rounded-xl">
                <span className="bg-emerald-500 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-rose-100">
          <h3 className="text-xl font-bold text-rose-600 mb-6">বর্জনীয়</h3>
          <ul className="space-y-3">
            {[
              "অর্থহীন ও অহেতুক কাজ পরিহার করুন।",
              "টিভি সিরিয়াল, মুভি, নাটক ও সিনেমা দেখা পরিহার করুন।",
              "মিউজিক শুনবেন না এবং গেমসে সময় নষ্ট করবেন না।",
              "ইউটিউব ও সামাজিক যোগাযোগ মাধ্যমে সময় কম দিন।",
              "হারাম উপার্জন বন্ধ রাখুন এবং মিথ্যা কথা পরিহার করুন।",
              "সাহরী, ইফতার বা ঈদের কেনাকাটায় অপচয় করবেন না।"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-700 bg-rose-50/50 p-3 rounded-xl">
                <span className="bg-rose-500 text-white w-5 h-5 flex items-center justify-center rounded-full text-xs">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Guidance;
