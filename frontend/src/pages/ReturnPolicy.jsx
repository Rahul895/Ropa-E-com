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

const ReturnPolicy = () => {
return ( <div style={textualStyle}>
<h2
style={{
color: '#fff',
marginBottom: '20px',
borderBottom: '1px solid rgba(255,255,255,0.1)',
paddingBottom: '15px'
}}
>
Return & Refund Policy </h2>
  <p style={{ marginBottom: '20px' }}>
    At Ropa, customer satisfaction is our priority. If you are not fully
    satisfied with your purchase, you may request a return or refund
    according to the terms outlined below.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    1. Eligibility for Returns
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Items can be returned within 7 days of delivery. To qualify for a
    return, products must be unused, unwashed, undamaged, and returned in
    their original packaging with all tags intact.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    2. Refund Process
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Once the returned product is received and inspected, customers will be
    notified regarding the approval or rejection of their refund request.
    Approved refunds are typically processed within 5–7 business days to
    the original payment method.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    3. Non-Returnable Items
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Certain products may not be eligible for return, including damaged
    items caused by misuse, products without original tags, customized
    products, or items marked as final sale.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    4. Shipping Charges
  </h4>

  <p style={{ marginBottom: '15px' }}>
    Shipping charges are generally non-refundable. Customers may be
    responsible for return shipping costs unless the return is due to an
    incorrect or defective item delivered by Ropa.
  </p>

  <h4
    style={{
      color: '#f97316',
      marginTop: '25px',
      marginBottom: '10px'
    }}
  >
    5. Contact Information
  </h4>

  <p>
    For any return or refund-related queries, customers can contact the
    Ropa support team. We will do our best to resolve concerns quickly and
    fairly.
  </p>

  <p
    style={{
      marginTop: '30px',
      fontStyle: 'italic',
      fontSize: '0.9rem'
    }}
  >
    By placing an order on Ropa, you agree to this Return & Refund Policy.
  </p>
</div>

);
};

export default ReturnPolicy;
