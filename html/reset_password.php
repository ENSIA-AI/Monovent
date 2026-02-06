<?php
session_start();
?><!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password - Monovent</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Amaranth:ital,wght@0,400;0,700;1,400;1,700&display=swap');

        /* === Reset Defaults === */
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: 'Amaranth', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body, html {
          height: 100%;
          background: black;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 80px;
          gap: 50px;
          background-image: url("/Monovent/img/backgroundmonovent4.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          background-attachment: fixed;
          background-blend-mode: overlay;
          background-color: rgba(0, 0, 0, 0.3);
        }

        /* === Main Container === */
        .page-container {
          padding: 30px;
          width: 100%;
          max-width: 450px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 15px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(8px);
        }

        /* === Form Styles === */
        .resetPassword-form {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }

        .form-header {
          margin-bottom: 20px;
        }

        .form-title {
          color: #fff;
          text-align: center;
          font-weight: 700;
          font-size: 1.8rem;
          letter-spacing: 1px;
        }

        /* === Input Fields === */
        .form-inputs {
          width: 100%;
        }

        .input-field {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.6);
          border-radius: 12px;
          padding: 12px 15px;
          width: 100%;
          margin-bottom: 15px;
          font-size: 1rem;
          color: #ffffff;
          outline: none;
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .input-field::placeholder {
          color: rgba(255, 255, 255, 0.7);
        }

        .input-field:focus {
          border-color: #39aaff;
          background: rgba(255, 255, 255, 0.25);
        }

        /* === Error Message === */
        .error-message {
          background: rgba(255, 107, 107, 0.15);
          color: #ff6b6b;
          padding: 12px 15px;
          border-radius: 10px;
          margin-bottom: 15px;
          border: 1px solid rgba(255, 107, 107, 0.3);
          font-size: 0.9rem;
          display: none;
        }

        .error-message.show {
          display: block;
          animation: slideIn 0.3s ease-out;
        }

        /* === Success Message === */
        .success-message {
          background: rgba(57, 170, 255, 0.15);
          color: #39aaff;
          padding: 12px 15px;
          border-radius: 10px;
          margin-bottom: 15px;
          border: 1px solid rgba(57, 170, 255, 0.3);
          font-size: 0.9rem;
          display: none;
        }

        .success-message.show {
          display: block;
          animation: slideIn 0.3s ease-out;
        }

        /* === Submit Button === */
        .btn-submit {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 15px;
          background: linear-gradient(45deg, #8a63d2, #39aaff);
          color: white;
          font-weight: 600;
          cursor: pointer;
          font-size: 1.1rem;
          box-shadow: 0 5px 15px rgba(138, 99, 210, 0.3);
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        .btn-submit:hover {
          background: linear-gradient(45deg, #8a63d2a9, #ff6b6b);
          box-shadow: 0 8px 25px rgba(255, 107, 107, 0.5);
          transform: scale(1.05);
        }

        .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: scale(1);
        }

        /* === Redirect to Sign In === */
        .redirect-text {
          text-align: center;
          margin-top: 15px;
          font-size: 0.9rem;
          color: #eee;
        }

        .redirect-text a {
          color: #39aaff;
          text-decoration: none;
          font-weight: 600;
        }

        .redirect-text a:hover {
          text-decoration: underline;
          color: #ff6b6b;
        }

        /* === Decorative elements container === */
        .decoration {
          position: fixed;
          right: 10%;
          top: 50%;
          transform: translateY(-50%);
          width: 350px;
          height: 80vh;
          pointer-events: none;
          z-index: 100;
        }

        /* === Base shape styles === */
        .shape {
          position: absolute;
          border-radius: 50%;
          background: rgba(227, 73, 73, 0.1);
        }

        .circle-1 {
          width: 120px;
          height: 120px;
          top: 15%;
          right: 65%;
          background: rgba(196, 140, 179, 0.546);
        }

        .circle-2 {
          width: 80px;
          height: 80px;
          top: 70%;
          right: 75%;
          background: rgba(131, 166, 206, 0.21);
        }

        .circle-3 {
          width: 150px;
          height: 150px;
          top: 45%;
          right: 30%;
          background: rgba(229, 201, 215, 0.253);
        }

        /* === Tech cards === */
        .tech-card {
          position: absolute;
          background: rgba(255, 255, 255, 0.367);
          backdrop-filter: blur(5px);
          border-radius: 12px;
          padding: 15px;
          width: 140px;
          text-align: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .tech-icon {
          font-size: 24px;
          margin-bottom: 8px;
          display: block;
        }

        .tech-text {
          color: white;
          font-size: 14px;
          font-weight: bold;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5);
        }

        .card-1 { top: 15%; right: 10%; }
        .card-2 { top: 35%; right: 50%; }
        .card-3 { top: 65%; right: 55%; }
        .card-4 { top: 85%; right: 8%; }

        /* === Mini icons === */
        .mini-icon {
          position: absolute;
          width: 30px;
          height: 30px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .icon-1 { top: 20%; right: 60%; }
        .icon-2 { top: 45%; right: 50%; }
        .icon-3 { top: 75%; right: 100%; }
        .icon-4 { top: 90%; right: 50%; }

        /* === Animations === */
        @keyframes float-up-down {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes rotate-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fade-in-out {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes slide-in-right {
          0% { transform: translateX(100px); opacity: 0; }
          100% { transform: translateX(0); opacity: 1; }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* === Apply animations === */
        .float-animation { animation: float-up-down 5s ease-in-out infinite; }
        .rotate-animation { animation: rotate-slow 20s linear infinite; }
        .pulse-animation { animation: pulse 3s ease-in-out infinite; }
        .bounce-animation { animation: bounce 4s ease-in-out infinite; }
        .fade-animation { animation: fade-in-out 6s ease-in-out infinite; }
        .slide-in-animation { animation: slide-in-right 2s ease-out; }

        /* === Animation delays === */
        .delay-1 { animation-delay: 1s; }
        .delay-2 { animation-delay: 2s; }
        .delay-3 { animation-delay: 3s; }

        /* === Responsive Design === */
        @media (max-width: 600px) {
          body, html {
            padding: 20px;
            flex-direction: column;
            justify-content: center;
            gap: 0;
          }

          .page-container {
            max-width: 100%;
            width: 90%;
            padding: 20px;
          }

          .decoration {
            display: none;
          }

          .form-title {
            font-size: 1.5rem;
          }

          .input-field {
            padding: 12px;
            font-size: 16px;
          }

          .btn-submit {
            padding: 14px;
            font-size: 1rem;
          }
        }

        @media (max-width: 900px) {
          body, html {
            padding: 0 40px;
          }

          .decoration {
            right: 5%;
            width: 300px;
          }
        }
    </style>
</head>
<body>
    <div class="page-container">
        <div class="resetPassword-form">
            <div class="form-header">
                <h1 class="form-title">Reset Password</h1>
            </div>
            
            <?php
            if (isset($_SESSION['errors'])) {
                echo '<div class="error-message show">' . implode('<br>', $_SESSION['errors']) . '</div>';
                unset($_SESSION['errors']);
            }
            if (isset($_SESSION['success'])) {
                echo '<div class="success-message show">' . $_SESSION['success'] . '</div>';
                unset($_SESSION['success']);
            }
            ?>
            
            <form class="form-inputs" action="/Monovent/reset_password_process.php" method="POST">
                <!-- Email Field -->
                <input type="email" name="email" class="input-field" placeholder="Enter your email" required>
                
                <!-- New Password Field -->
                <input type="password" name="newPassword" class="input-field" placeholder="New Password (minimum 8 characters)" required>
                
                <!-- Confirm Password Field -->
                <input type="password" name="confirmPassword" class="input-field" placeholder="Confirm Password" required>
                
                <!-- Submit Button -->
                <button type="submit" class="btn-submit">Reset Password</button>
            </form>
            
            <div class="redirect-text">
                Remember your password? <a href="/Monovent/html/signin.php">Sign In</a>
            </div>
        </div>
    </div>
    
    <!-- Decoration elements -->
    <div class="decoration">
        <div class="shape circle-1 float-animation"></div>
        <div class="shape circle-2 pulse-animation delay-1"></div>
        <div class="shape circle-3 rotate-animation delay-2"></div>
        
        <div class="tech-card card-1 slide-in-animation">
            <span class="tech-icon">💻</span>
            <span class="tech-text">Tech Event</span>
        </div>
        <div class="tech-card card-2 slide-in-animation delay-1">
            <span class="tech-icon">🚀</span>
            <span class="tech-text">Innovation</span>
        </div>
        <div class="tech-card card-3 slide-in-animation delay-2">
            <span class="tech-icon">🔬</span>
            <span class="tech-text">DNA Lab</span>
        </div>
        <div class="tech-card card-4 slide-in-animation delay-3">
            <span class="tech-icon">⚡</span>
            <span class="tech-text">Dev Summit</span>
        </div>
        
        <div class="mini-icon icon-1 bounce-animation">🔐</div>
        <div class="mini-icon icon-2 fade-animation">💡</div>
        <div class="mini-icon icon-3 bounce-animation delay-2">📱</div>
        <div class="mini-icon icon-4 fade-animation delay-3">🌐</div>
    </div>
</body>
</html>