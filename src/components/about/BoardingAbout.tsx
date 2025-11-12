
// import React, { useState, useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const DayBoarding = () => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   const features = [
//     {
//       icon: "📚",
//       title: "Academic Excellence",
//       description: "Comprehensive curriculum with expert faculty guidance"
//     },
//     {
//       icon: "🍎",
//       title: "Nutritious Meals",
//       description: "Healthy and balanced meals for growing minds"
//     },
//     {
//       icon: "⚽",
//       title: "Sports & Activities",
//       description: "Diverse extracurricular programs for holistic development"
//     },
//     {
//       icon: "🎨",
//       title: "Creative Arts",
//       description: "Music, dance, art and theater programs"
//     },
//     {
//       icon: "📝",
//       title: "Homework Support",
//       description: "Dedicated time and guidance for academic work"
//     },
//     {
//       icon: "🚌",
//       title: "Transportation",
//       description: "Safe and reliable transportation services"
//     }
//   ];

//   const schedule = [
//     { time: "8:00 AM", activity: "Arrival & Morning Assembly" },
//     { time: "8:30 AM", activity: "Academic Sessions Begin" },
//     { time: "12:30 PM", activity: "Lunch Break" },
//     { time: "1:30 PM", activity: "Academic Sessions Continue" },
//     { time: "3:30 PM", activity: "Snacks & Recreation" },
//     { time: "4:00 PM", activity: "Extracurricular Activities" },
//     { time: "5:30 PM", activity: "Homework Support" },
//     { time: "6:00 PM", activity: "Departure" }
//   ];

//   return (
//     <div style={{
//       background: '#1fa6c6',
//       minHeight: '100vh',
//       padding: '50px 0',
//       fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
//     }}>
//       {/* Header Section */}
//       <div className={`container ${isVisible ? 'fade-in' : ''}`} style={{
//         opacity: isVisible ? 1 : 0,
//         transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
//         transition: 'all 0.8s ease'
//       }}>
//         <div className="text-center text-white mb-5">
//           <h1 style={{
//             fontSize: '3.5rem',
//             fontWeight: '700',
//             textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
//             marginBottom: '20px'
//           }}>
//             🌟 Day Boarding Program
//           </h1>
//           <p style={{
//             fontSize: '1.5rem',
//             fontWeight: '300',
//             marginBottom: '10px'
//           }}>
//             Sahyadri World School
//           </p>
//           <div style={{
//             background: 'rgba(255,255,255,0.2)',
//             padding: '15px 30px',
//             borderRadius: '50px',
//             display: 'inline-block',
//             backdropFilter: 'blur(10px)',
//             border: '1px solid rgba(255,255,255,0.3)'
//           }}>
//             <h3 style={{ margin: 0, fontWeight: '600' }}>
//               🕐 8:00 AM - 6:00 PM
//             </h3>
//           </div>
//         </div>

//         {/* Motivational Section */}
//         <div className="row justify-content-center mb-5">
//           <div className="col-md-10">
//             <div style={{
//               background: 'rgba(255,255,255,0.1)',
//               padding: '30px',
//               borderRadius: '20px',
//               border: '1px solid rgba(255,255,255,0.2)',
//               backdropFilter: 'blur(15px)',
//               textAlign: 'center',
//               color: 'white'
//             }}>
//               <h2 style={{ 
//                 fontSize: '2rem', 
//                 fontWeight: '600',
//                 marginBottom: '20px'
//               }}>
//                 "Where Every Child's Potential Blossoms into Excellence"
//               </h2>
//               <p style={{ 
//                 fontSize: '1.2rem',
//                 lineHeight: '1.6'
//               }}>
//                 At Sahyadri World School, our Day Boarding program combines academic rigor with 
//                 extended hours of care, offering a structured environment that nurtures both 
//                 intellectual growth and personal development.
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Features Grid */}
//         <div className="row mb-5">
//           <div className="col-12">
//             <h2 className="text-center text-white mb-4" style={{
//               fontSize: '2.5rem',
//               fontWeight: '600'
//             }}>
//               ✨ Program Features
//             </h2>
//           </div>
//           {features.map((feature, index) => (
//             <div key={index} className="col-md-4 mb-4">
//               <div style={{
//                 background: 'rgba(255,255,255,0.95)',
//                 padding: '30px 20px',
//                 borderRadius: '15px',
//                 textAlign: 'center',
//                 height: '100%',
//                 transition: 'all 0.3s ease',
//                 border: '1px solid rgba(255,255,255,0.3)',
//                 boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
//               }} 
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = 'translateY(-10px)';
//                 e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.2)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = 'translateY(0)';
//                 e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.1)';
//               }}>
//                 <div style={{
//                   fontSize: '3rem',
//                   marginBottom: '15px'
//                 }}>
//                   {feature.icon}
//                 </div>
//                 <h4 style={{
//                   color: '#333',
//                   fontWeight: '600',
//                   marginBottom: '15px'
//                 }}>
//                   {feature.title}
//                 </h4>
//                 <p style={{
//                   color: '#666',
//                   lineHeight: '1.6'
//                 }}>
//                   {feature.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

      

//         {/* Benefits Section */}
//         <div className="row">
//           <div className="col-md-6 mb-4">
//             <div style={{
//               background: 'rgba(255,255,255,0.95)',
//               padding: '30px',
//               borderRadius: '15px',
//               height: '100%',
//               boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
//             }}>
//               <h3 style={{
//                 color: '#333',
//                 fontWeight: '600',
//                 marginBottom: '20px',
//                 textAlign: 'center'
//               }}>
//                 🎯 Why Choose Day Boarding?
//               </h3>
//               <ul style={{
//                 color: '#666',
//                 lineHeight: '1.8',
//                 fontSize: '1.1rem',
//                 listStyle: 'none',
//                 padding: 0
//               }}>
//                 <li style={{ marginBottom: '15px', paddingLeft: '30px', position: 'relative' }}>
//                   <span style={{
//                     position: 'absolute',
//                     left: '0',
//                     color: '#667eea',
//                     fontWeight: 'bold'
//                   }}>✓</span>
//                   Structured learning environment with extended hours
//                 </li>
//                 <li style={{ marginBottom: '15px', paddingLeft: '30px', position: 'relative' }}>
//                   <span style={{
//                     position: 'absolute',
//                     left: '0',
//                     color: '#667eea',
//                     fontWeight: 'bold'
//                   }}>✓</span>
//                   Balanced approach to academics and extracurriculars
//                 </li>
//                 <li style={{ marginBottom: '15px', paddingLeft: '30px', position: 'relative' }}>
//                   <span style={{
//                     position: 'absolute',
//                     left: '0',
//                     color: '#667eea',
//                     fontWeight: 'bold'
//                   }}>✓</span>
//                   Professional guidance for homework and projects
//                 </li>
//                 <li style={{ marginBottom: '15px', paddingLeft: '30px', position: 'relative' }}>
//                   <span style={{
//                     position: 'absolute',
//                     left: '0',
//                     color: '#667eea',
//                     fontWeight: 'bold'
//                   }}>✓</span>
//                   Safe and nurturing environment
//                 </li>
//               </ul>
//             </div>
//           </div>
//           <div className="col-md-6 mb-4">
//             <div style={{
//               background: 'rgba(255,255,255,0.95)',
//               padding: '30px',
//               borderRadius: '15px',
//               height: '100%',
//               textAlign: 'center',
//               boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
//             }}>
//               <h3 style={{
//                 color: '#333',
//                 fontWeight: '600',
//                 marginBottom: '30px'
//               }}>
//                 🏆 Our Commitment
//               </h3>
//               <div style={{
//                 fontSize: '5rem',
//                 marginBottom: '20px'
//               }}>
//                 🌟
//               </div>
//               <p style={{
//                 color: '#666',
//                 lineHeight: '1.8',
//                 fontSize: '1.1rem',
//                 marginBottom: '25px'
//               }}>
//                 "We are committed to providing a home away from home where students 
//                 can thrive academically, socially, and emotionally under the guidance 
//                 of our dedicated faculty."
//               </p>
//              <div style={{
//                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                 color: 'white',
//                 padding: '15px 30px',
//                 borderRadius: '50px',
//                 display: 'inline-block',
//                 fontWeight: '600',
//                 fontSize: '1.1rem',
//                 cursor: 'pointer',
//                 transition: 'all 0.3s ease'
//               }}
//               onMouseEnter={(e) => {
//                 e.currentTarget.style.transform = 'scale(1.05)';
//                 e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
//               }}
//               onMouseLeave={(e) => {
//                 e.currentTarget.style.transform = 'scale(1)';
//                 e.currentTarget.style.boxShadow = 'none';
//               }}>
//                 Enroll Now →
//               </div> 
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
       
//       </div>

//       {/* Global Styles */}
//       <style >{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .fade-in {
//           animation: fadeIn 1s ease-out;
//         }
        
//         * {
//           box-sizing: border-box;
//         }
        
//         body {
//           margin: 0;
//           padding: 0;
//           font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default DayBoarding;








import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const DayBoarding = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: "📚",
      title: "Academic Excellence",
      description:
        "Comprehensive curriculum guided by experienced faculty ensuring academic success.",
    },
    {
      icon: "🍎",
      title: "Nutritious Meals",
      description:
        "Balanced and hygienic meals to energize young minds for learning and play.",
    },
    {
      icon: "⚽",
      title: "Sports & Activities",
      description:
        "A range of physical activities promoting fitness, teamwork, and discipline.",
    },
    {
      icon: "🎨",
      title: "Creative Arts",
      description:
        "Music, art, and drama to nurture imagination and self-expression.",
    },
    {
      icon: "📝",
      title: "Homework Support",
      description:
        "Dedicated time and personal attention to complete academic work effectively.",
    },
    {
      icon: "🚌",
      title: "Safe Transportation",
      description:
        "Comfortable and secure transport ensuring peace of mind for parents.",
    },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)",
        minHeight: "100vh",
        padding: "60px 0",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Header Section */}
      <div
        className={`container ${isVisible ? "fade-in" : ""}`}
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.8s ease",
        }}
      >
        <div className="text-center mb-5">
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "700",
              color: "#0C2E52",
              textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
            }}
          >
           Day Boarding Program
          </h1>
          <p
            style={{
              fontSize: "1.4rem",
              color: "#444",
              fontWeight: "500",
              marginBottom: "15px",
            }}
          >
            Sahyadri World School
          </p>
          <div
            style={{
              background: "#0C2E52",
              color: "white",
              padding: "12px 30px",
              borderRadius: "50px",
              display: "inline-block",
              fontWeight: "600",
              fontSize: "1.1rem",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            🕐 8:00 AM – 6:00 PM
          </div>
        </div>

        {/* Motivational Section */}
        <div className="row justify-content-center mb-5">
          <div className="col-md-10">
            <div
              style={{
                background: "rgba(255,255,255,0.9)",
                padding: "40px",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              <h2
                style={{
                  fontSize: "2rem",
                  fontWeight: "600",
                  color: "#0C2E52",
                  marginBottom: "20px",
                }}
              >
                "Where Every Child's Potential Blossoms into Excellence"
              </h2>
              <p
                style={{
                  fontSize: "1.1rem",
                  color: "#555",
                  lineHeight: "1.8",
                }}
              >
                Our Day Boarding program combines academic rigor with extended
                care — providing a nurturing environment that helps every child
                grow intellectually, emotionally, and socially throughout the
                day.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="row mb-5">
          <div className="col-12">
            <h2
              className="text-center mb-4"
              style={{
                fontSize: "2.4rem",
                fontWeight: "700",
                color: "#0C2E52",
              }}
            >
              Program Highlights
            </h2>
          </div>

          {features.map((feature, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div
                style={{
                  background: "white",
                  padding: "30px 20px",
                  borderRadius: "15px",
                  textAlign: "center",
                  height: "100%",
                  transition: "all 0.3s ease",
                  border: "1px solid #ddd",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 18px rgba(0,0,0,0.08)";
                }}
              >
                <div
                  style={{
                    fontSize: "3rem",
                    marginBottom: "15px",
                    border: "2px solid #ccc",
                    borderRadius: "50%",
                    width: "80px",
                    height: "80px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 15px",
                    background: "linear-gradient(135deg, #f7f7f7, #fff)",
                  }}
                >
                  {feature.icon}
                </div>
                <h4
                  style={{
                    color: "#0C2E52",
                    fontWeight: "600",
                    marginBottom: "10px",
                  }}
                >
                  {feature.title}
                </h4>
                <p style={{ color: "#666", lineHeight: "1.6" }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose / Commitment Section */}
        <div className="row">
          <div className="col-md-6 mb-4">
            <div
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "15px",
                height: "100%",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#0C2E52",
                  fontWeight: "600",
                  marginBottom: "20px",
                  textAlign: "center",
                }}
              >
                🎯 Why Choose Day Boarding?
              </h3>
              <ul
                style={{
                  color: "#555",
                  lineHeight: "1.8",
                  fontSize: "1.05rem",
                  listStyle: "none",
                  padding: 0,
                }}
              >
                {[
                  "Structured learning with extended hours",
                  "Balanced academics and extracurriculars",
                  "Professional guidance for homework",
                  "Safe and caring environment",
                ].map((text, i) => (
                  <li
                    key={i}
                    style={{
                      marginBottom: "15px",
                      paddingLeft: "30px",
                      position: "relative",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "0",
                        color: "#0C2E52",
                        fontWeight: "bold",
                      }}
                    >
                      ✓
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div
              style={{
                background: "white",
                padding: "30px",
                borderRadius: "15px",
                height: "100%",
                textAlign: "center",
                boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              }}
            >
              <h3
                style={{
                  color: "#0C2E52",
                  fontWeight: "600",
                  marginBottom: "25px",
                }}
              >
                🏆 Our Commitment
              </h3>
              <div style={{ fontSize: "4rem", marginBottom: "20px" }}></div>
              <p
                style={{
                  color: "#555",
                  lineHeight: "1.8",
                  fontSize: "1.1rem",
                  marginBottom: "25px",
                }}
              >
                “A home away from home — where learning meets care and every
                student discovers their best self.”
              </p>
              <div
                style={{
                  background:
                    "linear-gradient(135deg, #0C2E52 0%, #1976d2 100%)",
                  color: "white",
                  padding: "15px 30px",
                  borderRadius: "50px",
                  display: "inline-block",
                  fontWeight: "600",
                  fontSize: "1.1rem",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Enroll Now →
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Animation Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in { animation: fadeIn 1s ease-out; }
        * { box-sizing: border-box; }
      `}</style>
    </div>
  );
};

export default DayBoarding;
