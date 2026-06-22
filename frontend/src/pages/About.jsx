import React from 'react';

const About = () => {
  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px',
    background: '#18181b',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
    textAlign: 'center'
  };

  const socialBtnStyle = {
    display: 'inline-block',
    margin: '10px',
    padding: '10px 20px',
    background: '#27272a',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  };

  return (
    <div style={containerStyle}>
      <img
        src="/dp.jpg"
        alt="Rahul Sangwan"
        style={{
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: '4px solid #f97316',
          marginBottom: '20px',
          boxShadow: '0 4px 20px rgba(249, 115, 22, 0.4)'
        }}
      />

      <h2
        style={{
          fontSize: '2.5rem',
          marginBottom: '10px',
          color: '#fff'
        }}
      >
        About Ropa
      </h2>

      <h3
        style={{
          fontSize: '1.5rem',
          color: '#f97316',
          marginBottom: '15px'
        }}
      >
        Rahul Sangwan (Developer)
      </h3>

      <p
        style={{
          color: '#a1a1aa',
          fontSize: '1.2rem',
          lineHeight: '1.8',
          maxWidth: '700px',
          margin: '0 auto 30px auto'
        }}
      >
        Welcome to Ropa, your one-stop destination for modern fashion and
        seamless online shopping. We are committed to delivering quality,
        comfort, and style while providing customers with a smooth and reliable
        shopping experience.
      </p>

      <p
        style={{
          color: '#a1a1aa',
          fontSize: '1.1rem',
          lineHeight: '1.8',
          maxWidth: '700px',
          margin: '0 auto 30px auto'
        }}
      >
        I am Rahul Sangwan, a B.Tech Computer Science student, aspiring Full
        Stack Developer, and creator of Ropa. Passionate about web development,
        e-commerce, and modern technologies, I enjoy building projects that
        solve real-world problems and enhance user experiences.
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          marginTop: '20px'
        }}
      >
        <a
          href="https://www.youtube.com/@rahulsangwan001"
          target="_blank"
          rel="noreferrer"
          style={{
            ...socialBtnStyle,
            background: 'rgba(239, 68, 68, 0.2)',
            borderColor: '#ef4444',
            color: '#ef4444'
          }}
        >
          📺 YouTube
        </a>

        <a
          href="https://instagram.com/instawithrahulsangwan"
          target="_blank"
          rel="noreferrer"
          style={{
            ...socialBtnStyle,
            background: 'rgba(236, 72, 153, 0.2)',
            borderColor: '#ec4899',
            color: '#ec4899'
          }}
        >
          📸 Instagram
        </a>

        <a
          href="https://www.linkedin.com/in/rahul-sangwan-976170306"
          target="_blank"
          rel="noreferrer"
          style={{
            ...socialBtnStyle,
            background: 'rgba(59, 130, 246, 0.2)',
            borderColor: '#3b82f6',
            color: '#3b82f6'
          }}
        >
          💼 LinkedIn
        </a>

        <a
          href="https://github.com/Rahul895"
          target="_blank"
          rel="noreferrer"
          style={{
            ...socialBtnStyle,
            background: 'rgba(107, 114, 128, 0.2)',
            borderColor: '#6b7280',
            color: '#d1d5db'
          }}
        >
          💻 GitHub
        </a>
      </div>
    </div>
  );
};

export default About;