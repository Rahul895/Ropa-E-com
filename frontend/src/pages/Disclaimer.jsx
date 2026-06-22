import React from 'react';

const textualStyle = {
maxWidth: '900px',
margin: '0 auto',
padding: '40px',
background: '#18181b',
borderRadius: '16px',
border: '1px solid rgba(255, 255, 255, 0.05)',
lineHeight: '1.8',
color: '#a1a1aa'
};

const Disclaimer = () => {
return ( <div style={textualStyle}>
<h2
style={{
color: '#fff',
marginBottom: '20px',
borderBottom: '1px solid rgba(255,255,255,0.1)',
paddingBottom: '15px'
}}
>
Ropa - Disclaimer </h2>

```
  <p style={{ marginBottom: '20px' }}>
    Welcome to Ropa. This website is developed and maintained by Rahul
    Sangwan for educational, portfolio, and e-commerce development purposes.
    While we strive to provide accurate and up-to-date information, Ropa
    makes no guarantees regarding the completeness, reliability, or accuracy
    of the content displayed on this platform.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    1. Product Information
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Product descriptions, images, pricing, and availability displayed on
    Ropa are subject to change without prior notice. We make reasonable
    efforts to ensure accuracy but cannot guarantee that all information is
    completely error-free at all times.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    2. Educational Project Notice
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Certain sections of this website may be used for educational,
    demonstration, or portfolio purposes. Some products, images, or content
    may be sample data used for showcasing application functionality and
    user interface design.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    3. Third-Party Services
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Ropa may contain links to third-party websites and services. We are not
    responsible for the content, privacy policies, or practices of external
    websites. Users access third-party services at their own discretion.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    4. Limitation of Liability
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Rahul Sangwan and Ropa shall not be held liable for any direct,
    indirect, incidental, or consequential damages arising from the use of
    this website, its products, services, or information.
  </p>

  <p
    style={{
      marginTop: '30px',
      fontStyle: 'italic',
      fontSize: '0.9rem'
    }}
  >
    By using Ropa, you acknowledge and agree to the terms outlined in this
    disclaimer.
  </p>
</div>

);
};

export default Disclaimer;
