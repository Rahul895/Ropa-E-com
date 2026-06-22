import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const savedOrders =
      JSON.parse(localStorage.getItem('orders')) || [];

    console.log('Orders Loaded:', savedOrders);

    setOrders(savedOrders);
    setLoading(false);
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const containerStyle = {
    maxWidth: '1000px',
    margin: '40px auto',
    padding: '30px',
    background: '#18181b',
    borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.05)',
    color: '#fafafa'
  };

  const badgeStyle = {
    background: 'rgba(249,115,22,0.1)',
    color: '#f97316',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    display: 'inline-block'
  };

  if (!user) return null;

  return (
    <div style={containerStyle}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '30px',
          marginBottom: '30px'
        }}
      >
        <div>
          <h2
            style={{
              color: '#fff',
              fontSize: '2.2rem',
              marginBottom: '10px'
            }}
          >
            My Profile
          </h2>

          <p
            style={{
              color: '#a1a1aa',
              fontSize: '1.2rem',
              marginBottom: '5px'
            }}
          >
            <strong>Name:</strong> {user.name}
          </p>

          <p
            style={{
              color: '#a1a1aa',
              fontSize: '1.2rem',
              marginBottom: '15px'
            }}
          >
            <strong>Email:</strong> {user.email}
          </p>

          <span style={badgeStyle}>
            Account Type: {user.role?.toUpperCase()}
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="btn"
          style={{
            background: '#ef4444',
            boxShadow: 'none'
          }}
        >
          Logout
        </button>
      </div>

      <h3
        style={{
          color: '#f97316',
          marginBottom: '20px',
          fontSize: '1.5rem'
        }}
      >
        Order History
      </h3>

      {loading ? (
        <p style={{ color: '#a1a1aa' }}>
          Fetching your orders...
        </p>
      ) : orders.length === 0 ? (
        <div
          style={{
            background: '#09090b',
            padding: '30px',
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid #27272a'
          }}
        >
          <p
            style={{
              color: '#a1a1aa',
              marginBottom: '15px'
            }}
          >
            You haven't placed any orders yet.
          </p>

          <Link to="/" className="btn">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gap: '20px'
          }}
        >
          {orders.map((order) => (
            <div
              key={order._id || order.id}
              style={{
                background: '#09090b',
                padding: '20px',
                borderRadius: '12px',
                border: '1px solid #27272a'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '15px'
                }}
              >
                <div>
                  <p style={{ color: '#a1a1aa' }}>
                    Order ID:{' '}
                    <span style={{ color: '#fff' }}>
                      {order._id || order.id}
                    </span>
                  </p>

                  <p style={{ color: '#a1a1aa' }}>
                    Date:{' '}
                    <span style={{ color: '#fff' }}>
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleString()
                        : order.date}
                    </span>
                  </p>

                  <p style={{ color: '#10b981' }}>
                    Total: ₹{order.totalAmount}
                  </p>
                </div>

                <div>
                  <span
                    style={{
                      background: 'rgba(16,185,129,0.1)',
                      color: '#10b981',
                      padding: '8px 16px',
                      borderRadius: '20px',
                      fontWeight: 'bold'
                    }}
                  >
                    {order.status || 'Placed'}
                  </span>
                </div>
              </div>

              <h4
                style={{
                  marginBottom: '10px',
                  color: '#fff'
                }}
              >
                Ordered Items
              </h4>

              {order.items?.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom:
                      '1px solid rgba(255,255,255,0.05)'
                  }}
                >
                  <span>{item.name}</span>
                  <span>
                    {item.qty} × ₹{item.price}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;