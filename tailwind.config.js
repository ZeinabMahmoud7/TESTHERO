// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        Aref: ["Aref Ruqaa Ink", "serif"],
       Tajawal:["Tajawal", "serif"],
       Cairo:["Cairo","serif"]
      },
      colors: {
       lightRed:'#EF466F',
       brownPro:'#626262',
       grayS:'#777777',
      },
      borderRadius: {
 
},
      
    },
  },
  plugins: [],
}
