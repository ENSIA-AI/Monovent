<?php
session_start();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Password - Monovent</title>
    <link rel="stylesheet" href="../css/reset_password.css">
</head>
<body>
    <div class="page-container">
        <div class="resetPassword-form">
            <div class="form-header">
                <h1 class="form-title">Reset Password</h1>
            </div>
            
            <?php
            // Display errors
            if (isset($_SESSION['errors']) && count($_SESSION['errors']) > 0) {
                echo '<div class="error-message show">' . implode('<br>', $_SESSION['errors']) . '</div>';
                unset($_SESSION['errors']);
            }
            // Display success
            if (isset($_SESSION['success'])) {
                echo '<div class="success-message show">' . $_SESSION['success'] . '</div>';
                unset($_SESSION['success']);
            }
            ?>

            <form class="form-inputs" action="../php/reset_password_process.php" method="POST">
                <input type="hidden" name="email" value="<?php echo isset($_GET['email']) ? htmlspecialchars($_GET['email']) : ''; ?>">
                <input type="password" name="newPassword" class="input-field" placeholder="New Password" required>
                <input type="password" name="confirmPassword" class="input-field" placeholder="Confirm Password" required>
                <button type="submit" class="btn-submit">Reset Password</button>
            </form>
            
            <div class="redirect-text">
                Remember your password? <a href="../html/signin.html">Sign In</a>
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
        
        <div class="mini-icon icon-1 bounce-animation">🔍</div>
        <div class="mini-icon icon-2 fade-animation">💡</div>
        <div class="mini-icon icon-3 bounce-animation delay-2">📱</div>
        <div class="mini-icon icon-4 fade-animation delay-3">🌐</div>
    </div>
</body>
</html>
