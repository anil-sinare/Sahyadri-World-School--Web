import {
  FaLaptopCode,
  FaShieldAlt,
  FaUserGraduate,
  FaUniversity,
  FaHeart,
  FaBookOpen,
  FaFirstAid,
  FaBusAlt,
} from "react-icons/fa";

const SchoolEcoSystem = () => {
  const primaryColor = "#1FA6C6"; // Teal blue
  const darkColor = "#0C2E52"; // Deep navy

  const ecosystemFeatures = [
    { title: "Digital EcoSystem", description: "Advanced digital learning platform and tools.", icon: <FaLaptopCode />, image: "assets/img/cta/DSC09327_11zon_11zon.webp" },
    { title: "Certified Safe School", description: "Highest safety standards and certifications.", icon: <FaShieldAlt />, image: "assets/img/cta/DSC09137_11zon_11zon.webp" },
    { title: "Career Guidance", description: "Professional career counseling and mentorship.", icon: <FaUserGraduate />, image: "assets/img/cta/a2_11zon.webp" },
    { title: "Knowledge Hub", description: "Modern library with digital access and a wealth of learning resources.", icon: <FaUniversity />, image: "assets/img/cta/DSC08747_11zon_11zon.webp" },
    { title: "Centre of Well Being", description: "Comprehensive student wellness programs.", icon: <FaHeart />, image: "assets/img/cta/DSC09318_11zon_11zon.webp" },
    { title: "Library", description: "Modern library with vast resources.", icon: <FaBookOpen />, image: "assets/img/cta/homecom66_11zon_11zon.webp" },
    { title: "Professional Infirmary", description: "24/7 medical care and health services.", icon: <FaFirstAid />, image: "assets/img/cta/images_11zon_11zon.webp" },
    { title: "Transport", description: "Safe and reliable transportation services.", icon: <FaBusAlt />, image: "assets/img/cta/homecom68_11zon_11zon.webp" },
  ];

  return (
    <section
      style={{
        position: "relative",
        padding: "50px 20px",
        background: "linear-gradient(180deg, #f9fbff 0%, #e6f8fb 100%)", // lighter teal background
        overflow: "hidden",
      }}
    >
      {/* Keep your animation + hover styles */}
      <style>{`
        .ecosystem-card {
          transform: translateY(0);
          transition: transform 0.35s cubic-bezier(.2,.8,.2,1), box-shadow 0.35s;
          will-change: transform;
        }
        .ecosystem-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
        }
        .ecosystem-card .overlay {
          opacity: 0;
          transition: opacity 0.6s ease, transform 0.6s ease;
          transform: scale(1);
        }
        .ecosystem-card:hover .overlay {
          opacity: 1;
          transform: scale(1.03);
        }
        .ecosystem-card .overlay-gradient {
          opacity: 0;
          transition: opacity 0.6s ease;
        }
        .ecosystem-card:hover .overlay-gradient {
          opacity: 1;
          background: rgba(0,0,0,0.3);
        }
        .ecosystem-card .feature-title,
        .ecosystem-card .feature-desc {
          transition: color 0.35s ease;
        }
        .ecosystem-card:hover .feature-title {
          color: #fff !important;
        }
        .ecosystem-card:hover .feature-desc {
          color: #f1f1f1 !important;
        }
      `}</style>

      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          top: "50px",
          left: "50px",
          width: "250px",
          height: "250px",
          backgroundColor: primaryColor,
          borderRadius: "50%",
          filter: "blur(100px)",
          opacity: 0.15,
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "50px",
          right: "50px",
          width: "250px",
          height: "250px",
          backgroundColor: darkColor,
          borderRadius: "50%",
          filter: "blur(100px)",
          opacity: 0.15,
          zIndex: 0,
        }}
      />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* Header (unchanged) */}
        <div className="text-center mb-5">
          <h1 className="fw-bold mb-3" style={{ fontSize: "2.5rem", color: "#212529" }}>
            Sahyadri World School{" "}
            <span style={{ color: primaryColor }}>Growth Hub</span>
          </h1>
          <div
            style={{
              width: "80px",
              height: "4px",
              backgroundColor: primaryColor,
              margin: "0 auto 20px auto",
              borderRadius: "4px",
            }}
          ></div>
          <p
            className="mx-auto"
            style={{
              maxWidth: "700px",
              fontSize: "1.1rem",
              color: "#555",
            }}
          >
            A nurturing space where young minds discover their strengths, embrace challenges, and shape bright futures.
          </p>
        </div>

        {/* Features Grid */}
        <div className="row g-4">
          {ecosystemFeatures.map((feature, index) => (
            <div className="col-12 col-md-6 col-lg-3" key={index}>
              <div
                className="card h-100 border-0 shadow-sm position-relative overflow-hidden ecosystem-card"
                style={{
                  borderRadius: "20px",
                  background: "#fff",
                  cursor: "pointer",
                }}
              >
                {/* Hover background image */}
                <div
                  className="overlay"
                  style={{
                    backgroundImage: `url(${feature.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: "20px",
                    zIndex: 0,
                    filter: "brightness(0.9)",
                  }}
                />

                <div className="card-body position-relative" style={{ zIndex: 1 }}>
                  {/* Icon with new colors */}
                  <div
                    className="d-flex align-items-center justify-content-center mb-4"
                    style={{
                      width: "65px",
                      height: "65px",
                      borderRadius: "15px",
                      backgroundColor: primaryColor, // Updated color
                      color: "#fff",
                      fontSize: "26px",
                      margin: "0 auto",
                      transition: "all 0.3s ease",
                      boxShadow: `0 0 15px ${primaryColor}55`,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = darkColor)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = primaryColor)}
                  >
                    {feature.icon}
                  </div>

                  <h5 className="fw-bold text-center mb-3 feature-title" style={{ color: "#212529" }}>
                    {feature.title}
                  </h5>

                  <p className="text-center feature-desc" style={{ color: "#666", fontSize: "14px" }}>
                    {feature.description}
                  </p>
                </div>

                {/* Overlay gradient */}
                <div
                  className="overlay-gradient position-absolute"
                  style={{
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: "20px",
                    zIndex: 0,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
      `}</style>
    </section>
  );
};

export default SchoolEcoSystem;
