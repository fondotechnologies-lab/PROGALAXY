import React, { useState } from "react";
import {
  ShieldCheck,
  Users,
  ShoppingBag,
  Settings,
  Clock,
  Lock,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Plus,
  Baby,
  Eye,
} from "lucide-react";
import { Link } from "react-router-dom";

function ParentZone() {
  const [children, setChildren] = useState([
    {
      id: 1,
      name: "Alex",
      age: 7,
      avatar: "👦",
      screenTime: "1 hour",
    },
    {
      id: 2,
      name: "Luna",
      age: 10,
      avatar: "👧",
      screenTime: "1 hour 30 mins",
    },
  ]);

  const [approvals, setApprovals] = useState([
    {
      id: 1,
      child: "Alex",
      product: "Space Adventure Activity Book",
      price: "$4.99",
    },
    {
      id: 2,
      child: "Luna",
      product: "Creative Drawing Pack",
      price: "$2.99",
    },
  ]);

  const [purchaseApproval, setPurchaseApproval] = useState(true);
  const [safeMode, setSafeMode] = useState(true);

  const handleApproval = (id, approved) => {
    setApprovals((previous) =>
      previous.filter((item) => item.id !== id)
    );

    alert(
      approved
        ? "Purchase approved! Backend integration is still required."
        : "Purchase request rejected."
    );
  };

  const addChild = () => {
    const name = prompt("Enter your child's name:");

    if (!name || !name.trim()) return;

    const ageInput = prompt("Enter your child's age:");
    const age = Number(ageInput);

    if (!Number.isInteger(age) || age < 2 || age > 15) {
      alert("Please enter an age between 2 and 15.");
      return;
    }

    setChildren((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: name.trim(),
        age,
        avatar: "🧒",
        screenTime: "Not available",
      },
    ]);
  };

  return (
    <div className="parent-page">
      <div className="parent-container">

        {/* HEADER */}
        <header className="parent-header">
          <Link to="/" className="parent-back">
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="parent-logo">
            <ShieldCheck size={27} />
            <span>PROGALAXY Parent Zone</span>
          </div>

          <span className="parent-secure">
            <Lock size={14} />
            Parent Area
          </span>
        </header>

        {/* WELCOME */}
        <section className="parent-welcome">
          <div>
            <span className="parent-label">PARENT CONTROL CENTRE</span>

            <h1>Welcome, Parent! 👋</h1>

            <p>
              Manage your children's PROGALAXY experience,
              discover their activities and keep their accounts safe.
            </p>
          </div>

          <div className="parent-welcome-icon">👨‍👩‍👧‍👦</div>
        </section>

        {/* SUMMARY CARDS */}
        <section className="parent-stats">

          <div className="parent-stat-card">
            <Users size={25} />
            <h2>{children.length}</h2>
            <p>Child Profiles</p>
          </div>

          <div className="parent-stat-card">
            <ShoppingBag size={25} />
            <h2>{approvals.length}</h2>
            <p>Pending Requests</p>
          </div>

          <div className="parent-stat-card">
            <ShieldCheck size={25} />
            <h2>{safeMode ? "ON" : "OFF"}</h2>
            <p>Safety Mode</p>
          </div>

        </section>

        {/* CHILD PROFILES */}
        <section className="parent-section">

          <div className="parent-section-heading">
            <div>
              <h2>
                <Users size={22} />
                Children's Profiles
              </h2>

              <p>Manage your children's profiles and age settings.</p>
            </div>

            <button className="parent-add-button" onClick={addChild}>
              <Plus size={17} />
              Add Child
            </button>
          </div>

          <div className="parent-children-grid">

            {children.map((child) => (
              <div className="parent-child-card" key={child.id}>

                <div className="parent-child-avatar">
                  {child.avatar}
                </div>

                <h3>{child.name}</h3>

                <p>{child.age} years old</p>

                <div className="parent-child-info">
                  <span>Screen time</span>
                  <strong>{child.screenTime}</strong>
                </div>

                <div className="parent-child-info">
                  <span>Recommended content</span>
                  <strong>Age {child.age}+</strong>
                </div>

                <button
                  className="parent-manage-button"
                  onClick={() =>
                    alert(
                      "Child profile editing will be connected to the backend."
                    )
                  }
                >
                  <Settings size={16} />
                  Manage Profile
                </button>

              </div>
            ))}

          </div>
        </section>

        {/* PURCHASE APPROVALS */}
        <section className="parent-section">

          <div className="parent-section-heading">
            <div>
              <h2>
                <ShoppingBag size={22} />
                Purchase Approvals
              </h2>

              <p>
                Review digital products your children want to purchase.
              </p>
            </div>
          </div>

          {approvals.length === 0 ? (
            <div className="parent-empty">
              <CheckCircle size={35} />
              <h3>No pending requests</h3>
              <p>You're all caught up!</p>
            </div>
          ) : (
            <div className="parent-approval-list">

              {approvals.map((item) => (
                <div className="parent-approval-card" key={item.id}>

                  <div className="parent-approval-icon">
                    📦
                  </div>

                  <div className="parent-approval-details">
                    <h3>{item.product}</h3>
                    <p>Requested by {item.child}</p>
                    <strong>{item.price}</strong>
                  </div>

                  <div className="parent-approval-actions">

                    <button
                      className="parent-approve"
                      onClick={() => handleApproval(item.id, true)}
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>

                    <button
                      className="parent-reject"
                      onClick={() => handleApproval(item.id, false)}
                    >
                      <XCircle size={16} />
                      Reject
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}
        </section>

        {/* SAFETY SETTINGS */}
        <section className="parent-section">

          <div className="parent-section-heading">
            <div>
              <h2>
                <ShieldCheck size={22} />
                Safety & Privacy
              </h2>

              <p>Control important settings for your family.</p>
            </div>
          </div>

          <div className="parent-settings-list">

            <div className="parent-setting">
              <div className="parent-setting-icon">
                <Lock size={21} />
              </div>

              <div className="parent-setting-info">
                <h3>Safe Browsing Mode</h3>
                <p>
                  Enable age-appropriate content recommendations.
                </p>
              </div>

              <label className="parent-switch">
                <input
                  type="checkbox"
                  checked={safeMode}
                  onChange={() => setSafeMode(!safeMode)}
                />
                <span></span>
              </label>
            </div>

            <div className="parent-setting">
              <div className="parent-setting-icon">
                <ShoppingBag size={21} />
              </div>

              <div className="parent-setting-info">
                <h3>Purchase Approval</h3>
                <p>
                  Require parental approval before children's purchases.
                </p>
              </div>

              <label className="parent-switch">
                <input
                  type="checkbox"
                  checked={purchaseApproval}
                  onChange={() =>
                    setPurchaseApproval(!purchaseApproval)
                  }
                />
                <span></span>
              </label>
            </div>

            <div className="parent-setting">
              <div className="parent-setting-icon">
                <Clock size={21} />
              </div>

              <div className="parent-setting-info">
                <h3>Screen Time Management</h3>
                <p>
                  Manage how much time children spend on the platform.
                </p>
              </div>

              <button
                className="parent-small-button"
                onClick={() =>
                  alert("Screen time controls will be connected to the backend.")
                }
              >
                Manage
              </button>
            </div>

            <div className="parent-setting">
              <div className="parent-setting-icon">
                <Eye size={21} />
              </div>

              <div className="parent-setting-info">
                <h3>Activity Overview</h3>
                <p>
                  Review games, videos and activities accessed by children.
                </p>
              </div>

              <button
                className="parent-small-button"
                onClick={() =>
                  alert("Activity reports will be connected to the backend.")
                }
              >
                View
              </button>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="parent-footer">
          <Baby size={20} />
          <p>
            PROGALAXY — A Universe of Fun, Learning & Creativity.
          </p>
          <span>Parent Zone</span>
        </footer>

      </div>

      {/* PAGE STYLES */}
      <style>{`

        .parent-page {
          min-height: 100vh;
          background: #f5f4ff;
          color: #171832;
          padding: 20px;
        }

        .parent-container {
          max-width: 1150px;
          margin: auto;
        }

        .parent-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 35px;
        }

        .parent-back {
          text-decoration: none;
          color: #555;
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 700;
        }

        .parent-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          font-weight: 900;
          color: #7928ca;
          font-size: 19px;
        }

        .parent-secure {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #168a61;
          font-size: 13px;
          font-weight: 800;
        }

        .parent-welcome {
          background: linear-gradient(120deg, #7928ca, #3869ed);
          color: white;
          padding: 40px;
          border-radius: 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 25px;
          animation: parentAppear 0.6s ease;
        }

        .parent-label {
          font-size: 11px;
          letter-spacing: 2px;
          font-weight: 900;
          opacity: 0.8;
        }

        .parent-welcome h1 {
          font-size: clamp(28px, 5vw, 42px);
          margin: 12px 0;
        }

        .parent-welcome p {
          max-width: 550px;
          line-height: 1.7;
          opacity: 0.9;
        }

        .parent-welcome-icon {
          font-size: 75px;
          animation: parentFloat 3s ease-in-out infinite;
        }

        .parent-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-bottom: 35px;
        }

        .parent-stat-card {
          background: white;
          padding: 23px;
          border-radius: 18px;
          box-shadow: 0 5px 20px #22222208;
        }

        .parent-stat-card svg {
          color: #7928ca;
        }

        .parent-stat-card h2 {
          font-size: 30px;
          margin: 10px 0 3px;
        }

        .parent-stat-card p {
          color: #777;
          margin: 0;
          font-size: 13px;
        }

        .parent-section {
          background: white;
          padding: 28px;
          border-radius: 22px;
          margin-bottom: 25px;
          box-shadow: 0 5px 20px #22222208;
        }

        .parent-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 23px;
        }

        .parent-section-heading h2 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 21px;
        }

        .parent-section-heading h2 svg {
          color: #7928ca;
        }

        .parent-section-heading p {
          color: #777;
          font-size: 13px;
        }

        .parent-add-button,
        .parent-manage-button,
        .parent-small-button {
          border: none;
          cursor: pointer;
          border-radius: 10px;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
        }

        .parent-add-button {
          background: #7928ca;
          color: white;
          padding: 12px 17px;
        }

        .parent-children-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .parent-child-card {
          border: 1px solid #eee;
          padding: 22px;
          border-radius: 17px;
          transition: 0.3s;
        }

        .parent-child-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px #7928ca12;
        }

        .parent-child-avatar {
          width: 65px;
          height: 65px;
          display: grid;
          place-items: center;
          background: #f0e7ff;
          border-radius: 50%;
          font-size: 35px;
        }

        .parent-child-card h3 {
          margin-bottom: 4px;
        }

        .parent-child-card > p {
          color: #777;
          font-size: 13px;
          margin-top: 0;
        }

        .parent-child-info {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 11px 0;
          border-top: 1px solid #eee;
          font-size: 12px;
        }

        .parent-child-info span {
          color: #777;
        }

        .parent-manage-button {
          width: 100%;
          margin-top: 15px;
          padding: 12px;
          color: #7928ca;
          background: #f1e9ff;
        }

        .parent-approval-list {
          display: grid;
          gap: 13px;
        }

        .parent-approval-card {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 17px;
          border: 1px solid #eee;
          border-radius: 15px;
          flex-wrap: wrap;
        }

        .parent-approval-icon {
          font-size: 30px;
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          background: #fff5d8;
          border-radius: 13px;
        }

        .parent-approval-details {
          flex: 1;
          min-width: 150px;
        }

        .parent-approval-details h3 {
          font-size: 15px;
          margin: 0 0 5px;
        }

        .parent-approval-details p {
          font-size: 12px;
          color: #777;
          margin: 0 0 5px;
        }

        .parent-approval-details strong {
          color: #7928ca;
        }

        .parent-approval-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .parent-approve,
        .parent-reject {
          border: none;
          padding: 10px 12px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
        }

        .parent-approve {
          background: #e2f8ed;
          color: #168a61;
        }

        .parent-reject {
          background: #ffe8e8;
          color: #d43e3e;
        }

        .parent-empty {
          text-align: center;
          padding: 35px;
          color: #168a61;
        }

        .parent-empty p {
          color: #777;
        }

        .parent-settings-list {
          display: grid;
          gap: 5px;
        }

        .parent-setting {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 18px 0;
          border-bottom: 1px solid #eee;
        }

        .parent-setting:last-child {
          border-bottom: none;
        }

        .parent-setting-icon {
          width: 45px;
          height: 45px;
          background: #f1e9ff;
          color: #7928ca;
          display: grid;
          place-items: center;
          border-radius: 12px;
          flex-shrink: 0;
        }

        .parent-setting-info {
          flex: 1;
        }

        .parent-setting-info h3 {
          font-size: 14px;
          margin: 0 0 5px;
        }

        .parent-setting-info p {
          color: #777;
          font-size: 12px;
          margin: 0;
          line-height: 1.5;
        }

        .parent-switch {
          position: relative;
          width: 48px;
          height: 26px;
          flex-shrink: 0;
        }

        .parent-switch input {
          display: none;
        }

        .parent-switch span {
          position: absolute;
          inset: 0;
          border-radius: 30px;
          background: #ccc;
          cursor: pointer;
          transition: 0.3s;
        }

        .parent-switch span::before {
          content: "";
          position: absolute;
          width: 20px;
          height: 20px;
          left: 3px;
          top: 3px;
          background: white;
          border-radius: 50%;
          transition: 0.3s;
        }

        .parent-switch input:checked + span {
          background: #7928ca;
        }

        .parent-switch input:checked + span::before {
          transform: translateX(22px);
        }

        .parent-small-button {
          background: #f1e9ff;
          color: #7928ca;
          padding: 10px 15px;
        }

        .parent-footer {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          padding: 25px 0;
          color: #777;
          font-size: 12px;
        }

        .parent-footer svg {
          color: #7928ca;
        }

        @keyframes parentFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes parentAppear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 650px) {
          .parent-page {
            padding: 12px;
          }

          .parent-welcome {
            padding: 25px;
          }

          .parent-welcome-icon {
            font-size: 48px;
          }

          .parent-stats {
            grid-template-columns: 1fr;
          }

          .parent-children-grid {
            grid-template-columns: 1fr;
          }

          .parent-section {
            padding: 19px;
          }

          .parent-approval-card {
            align-items: flex-start;
          }

          .parent-approval-actions {
            width: 100%;
          }

          .parent-approval-actions button {
            flex: 1;
          }
        }

      `}</style>
    </div>
  );
}

export default ParentZone;