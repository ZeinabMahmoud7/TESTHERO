import React from "react";
import nurseAM from '../src/assest/1.png';
import americanU from '../src/assest/2.png';
import cred from '../src/assest/3.png';
import halaqh from '../src/assest/4.png';

const Home = () => {
  return (
    <main className="w-full min-h-screen bg-[#F4F5F6] flex flex-col items-center justify-start p-6 sm:p-10 text-center overflow-x-hidden">
      
      {/* الشعار الصغير */}
      <section aria-label="Brand Slogan" className="mb-4">
        <p className="text-[#D80027] font-bold text-sm sm:text-base font-Aref">
          سابقون – التقنية برؤية عربية
        </p>
      </section>

      {/* العنوان الكبير مع المربع الداخلي */}
      <section aria-label="Hero Section" className="mb-6 max-w-[1200px]">
        <h1 dir="rtl" className="font-Tajawal font-extrabold text-3xl sm:text-5xl md:text-6xl text-[#4B4B4B] leading-snug">
          مستقبل علامتك التجارية يبدأ من هنا<br />
          بدعم تقني،{" "}
          <span className="inline-block relative">
            {/* المربع الكبير مع النص */}
            <svg
              width="337"
              height="125"
              viewBox="0 0 337 125"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="inline-block relative"
            >
              <rect
                x="11.48"
                y="9.48"
                width="316.04"
                height="104.04"
                fill="#0045E0"
                fillOpacity="0.04"
                stroke="#33C5FF"
                strokeWidth="2.96"
              />
              <rect x="1.11" y="1.11" width="17.81" height="15.22" fill="white" stroke="#33C5FF" strokeWidth="2.22" />
              <rect x="318.079" y="1.11" width="17.8123" height="15.2208" fill="white" stroke="#33C5FF" strokeWidth="2.22" />
              <rect x="318.079" y="108.247" width="17.8123" height="15.2208" fill="white" stroke="#33C5FF" strokeWidth="2.22" />
              <rect x="1.11" y="108.247" width="17.8123" height="15.2208" fill="white" stroke="#33C5FF" strokeWidth="2.22" />
              <text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fill="#33C5FF" fontSize="28" fontFamily="Tajawal, sans-serif" fontWeight="700">
                تفكير إبداعي
              </text>
            </svg>

            {/* السهم */}
            <svg width="57" height="57" className="hidden lg:block md:absolute" style={{ left: "314px", top: "114px" }} viewBox="0 0 57 57" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.249 51.6562C19.624 51.6562 19.0027 51.5617 18.406 51.376C17.2013 51.0154 16.1391 50.2881 15.3673 49.2953C14.5955 48.3026 14.1525 47.0939 14.1001 45.8375L12.4756 12.4379C12.4166 11.1266 12.7396 9.82635 13.4052 8.69501C14.0708 7.56366 15.0505 6.64984 16.2253 6.06443C17.4002 5.47901 18.7197 5.24719 20.0237 5.39708C21.3277 5.54698 22.5602 6.07215 23.5716 6.90886L49.4282 28.2625C50.398 29.0639 51.0964 30.1455 51.4279 31.3591C51.7594 32.5727 51.7077 33.8591 51.2801 35.0423C50.8524 36.2254 50.0696 37.2475 49.0388 37.9687C48.0079 38.6899 46.7794 39.0749 45.5213 39.0711H36.2351C35.1643 39.0732 34.1083 39.3222 33.1494 39.7988C32.1905 40.2754 31.3544 40.9667 30.7061 41.819L25.1082 49.2242C24.5433 49.9797 23.8098 50.5929 22.9663 51.015C22.1227 51.4372 21.1923 51.6568 20.249 51.6562ZM16.0333 12.2669L17.6578 45.6665C17.6748 46.1917 17.858 46.698 18.1811 47.1124C18.5042 47.5269 18.9505 47.8281 19.4557 47.9726C19.9595 48.1366 20.5021 48.1377 21.0065 47.9757C21.5108 47.8136 21.9513 47.4968 22.2653 47.0701L27.8632 39.6625C28.8451 38.3722 30.1111 37.3256 31.5631 36.604C33.015 35.8824 34.6137 35.5051 36.2351 35.5015H45.5213C46.0506 35.5106 46.5691 35.3522 47.0029 35.0489C47.4367 34.7456 47.7635 34.313 47.9367 33.8129C48.1228 33.3228 48.1478 32.7862 48.0082 32.281C47.8685 31.7757 47.5714 31.3282 47.1601 31.0032L21.3035 9.65436C20.8249 9.24692 20.2353 8.9919 19.6107 8.92207C18.986 8.85224 18.3547 8.97079 17.798 9.26248C17.2378 9.53092 16.7706 9.96053 16.4562 10.4962C16.1418 11.0319 15.9946 11.6469 16.0333 12.2669Z" fill="#45B26B"/>
            </svg>
          </span>
          ، وتنفيذ لا يرضى بأقل من التميز.
        </h1>
      </section>

      {/* الوصف */}
      <section aria-label="Description" className="mb-8">
        <p dir="rtl" className="text-gray-600 font-Cairo py-4 px-2 text-sm sm:text-base md:text-lg max-w-[900px]">
          سابقون، شركة تقنية ناشئة بأيدي عربية قوية تنافس الشركات العالمية في تحويل أفكارك لحلول رقمية متكاملة، لدينا فريق يعرف كيف يدمج بين الخبرة العالية والرؤية الاستراتيجية مع استخدام أدوات الذكاء الاصطناعي بذكاء دون الاعتماد الكلي عليه لنضمن إنك دايماً سابق بخطوة.
        </p>
      </section>

      {/* الأزرار */}
      <section aria-label="Call to Action" className="mb-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button className="bg-[#9757D7] font-Cairo text-white text-lg sm:text-xl px-6 py-2 rounded-md transition-transform duration-300 hover:scale-105">
          ابدأ مشروعك الآن
        </button>
        <button className="bg-[#33C5FF] font-Cairo text-white text-lg sm:text-xl px-6 py-2 rounded-md transition-transform duration-300 hover:scale-105">
          اطلب استشارة مجانية
        </button>
      </section>

      {/* المربع المائل السفلي */}
      <section aria-label="Brands Section" className="relative w-full max-w-[800px] p-4 flex flex-col items-center bg-transparent">
        <div className="absolute top-0 left-0 w-full h-full border border-[#DAE3E6] rounded-md"
             style={{ transform: 'matrix(0.9992, 0.0387, -0.0456, 0.9989, 0, 0)' }}></div>
        <div className="absolute top-0 left-0 w-full h-full border border-[#DDE1E3] rounded-md"
             style={{ transform: 'matrix(0.9998, -0.0174, 0.0205, 0.9997, 0, 0)' }}></div>

        <div className="relative z-30 flex flex-col items-center justify-center gap-4">
          <p className="text-center text-sm sm:text-base md:text-lg font-Cairo text-[#626262]">
            النجاح لا يحتاج تقنيات وأدوات بقدر ما يحتاج فريق يفهمك، يفكر معك ويأسس طموحك ويبني مشروعك على المدى البعيد
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-2 justify-items-center items-center">
            <img src={nurseAM} alt="nursecareercollege" loading="lazy" className="h-10 sm:h-12 md:h-14 object-contain" />
            <img src={americanU} alt="AmericanUniversity" loading="lazy" className="h-10 sm:h-12 md:h-14 object-contain" />
            <img src={cred} alt="CROW CREDAT" loading="lazy" className="h-10 sm:h-12 md:h-14 object-contain" />
            <img src={halaqh} alt="HALQAH" loading="lazy" className="h-10 sm:h-12 md:h-14 object-contain" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
